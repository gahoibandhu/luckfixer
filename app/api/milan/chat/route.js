// app/api/milan/chat/route.js
// Chat about ONE match (two saved kundlis + the Ashtakoot result).
//   POST   { kundliId1, kundliId2, messages, uiLang, langPref }  -> answer (and the exchange is SAVED, v19.13)
//   GET    ?kundliId1=&kundliId2=                                  -> the saved conversation of this pair
//   DELETE ?kundliId1=&kundliId2=                                  -> clear the saved conversation ("नई बातचीत")
//
// - Both kundlis must belong to the signed-in user (same ownership rule as /api/milan).
// - The Milan result is recomputed here from the saved charts — nothing numeric is trusted from the browser.
// - Same AI chain (getChatResponse) and the SAME daily free-chat allowance as the main chat (checkUsageAllowed / recordUsage).
// - Conversations are stored in milan_chats / milan_chat_messages (supabase/migration_029_milan_chat.sql, RLS: own rows only).
//   If those tables do not exist yet, everything still works — the chat just is not saved (`saved: false`).
//   When a saved conversation exists the AI gets ITS last messages, not what the browser says.
// - Needs maxDuration 60 in vercel.json (the AI chain can take up to ~48 s).
import { createClient } from '@/lib/supabase-server';
import { calcKundliMilan } from '@/lib/kundli-milan';
import { getChatResponse } from '@/lib/ai-engine';
import { checkUsageAllowed, recordUsage } from '@/lib/usage-guard';
import { getBotDisplayName } from '@/lib/app-config';
import { buildMilanContext, buildMilanSystemPrompt, cleanMilanReply, MILAN_LIMITS } from '@/lib/milan-chat';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SHOW_LAST = 60;   // how many saved messages the browser gets back

function capHistory(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MILAN_LIMITS.maxHistory)
    .map(m => ({ role: m.role, content: m.content.slice(0, MILAN_LIMITS.maxMsgChars) }));
}

// ── saved conversation helpers (all return { error } instead of throwing; a missing table is just "not saved") ──
async function findChat(supabase, userId, k1, k2) {
  const { data, error } = await supabase.from('milan_chats').select('id')
    .eq('user_id', userId).eq('kundli_id_1', k1).eq('kundli_id_2', k2).order('created_at', { ascending: false }).limit(1).maybeSingle();
  return error ? { error } : { chat: data || null };
}
async function loadMessages(supabase, chatId, limit) {
  const { data, error } = await supabase.from('milan_chat_messages').select('role, content')
    .eq('chat_id', chatId).order('created_at', { ascending: false }).limit(limit);
  return error ? { error } : { messages: (data || []).reverse().map(m => ({ role: m.role, content: m.content })) };
}
async function saveExchange(supabase, userId, k1, k2, chatId, userText, assistantText, model) {
  let id = chatId;
  if (!id) {
    const { data, error } = await supabase.from('milan_chats').insert({ user_id: userId, kundli_id_1: k1, kundli_id_2: k2 }).select('id').single();
    if (error || !data) return false; id = data.id;
  }
  const t = Date.now();   // explicit, strictly increasing times so that the question always sorts before its answer
  const { error } = await supabase.from('milan_chat_messages').insert([
    { chat_id: id, user_id: userId, role: 'user', content: userText, created_at: new Date(t).toISOString() },
    { chat_id: id, user_id: userId, role: 'assistant', content: assistantText, model: model || null, created_at: new Date(t + 1).toISOString() },
  ]);
  if (error) return false;
  await supabase.from('milan_chats').update({ updated_at: new Date(t + 1).toISOString() }).eq('id', id);
  return true;
}

async function authAndIds(req, useBody) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { res: Response.json({ error: 'Unauthorized' }, { status: 401 }) };
  let k1, k2, body = null;
  if (useBody) { try { body = await req.json(); } catch { return { res: Response.json({ error: 'Invalid request' }, { status: 400 }) }; } k1 = body?.kundliId1; k2 = body?.kundliId2; }
  else { const u = new URL(req.url); k1 = u.searchParams.get('kundliId1'); k2 = u.searchParams.get('kundliId2'); }
  if (!UUID.test(String(k1)) || !UUID.test(String(k2)) || k1 === k2) return { res: Response.json({ error: 'दो अलग-अलग कुंडली चुनें' }, { status: 400 }) };
  return { supabase, user, k1, k2, body };
}

export async function GET(req) {
  try {
    const a = await authAndIds(req, false); if (a.res) return a.res;
    const f = await findChat(a.supabase, a.user.id, a.k1, a.k2);
    if (f.error) return Response.json({ messages: [], saved: false });
    if (!f.chat) return Response.json({ messages: [], saved: true });
    const m = await loadMessages(a.supabase, f.chat.id, SHOW_LAST);
    if (m.error) return Response.json({ messages: [], saved: false });
    return Response.json({ messages: m.messages, saved: true });
  } catch (e) { console.error('[MilanChat GET]', e.message); return Response.json({ messages: [], saved: false }); }
}

export async function DELETE(req) {
  try {
    const a = await authAndIds(req, false); if (a.res) return a.res;
    const { error } = await a.supabase.from('milan_chats').delete().eq('user_id', a.user.id).eq('kundli_id_1', a.k1).eq('kundli_id_2', a.k2);
    if (error) return Response.json({ ok: false }, { status: 200 });
    return Response.json({ ok: true });
  } catch (e) { console.error('[MilanChat DELETE]', e.message); return Response.json({ ok: false }); }
}

export async function POST(req) {
  try {
    const a = await authAndIds(req, true); if (a.res) return a.res;
    const { supabase, user, k1: kundliId1, k2: kundliId2, body } = a;
    const { messages: raw, uiLang, langPref: langPrefRaw } = body || {};
    const messages = capHistory(raw);
    if (!messages.length || messages[messages.length - 1].role !== 'user') {
      return Response.json({ error: 'No message provided' }, { status: 400 });
    }
    const latest = messages[messages.length - 1].content;
    if (latest.length > MILAN_LIMITS.maxUserInput) {
      return Response.json({
        error: uiLang === 'en' ? 'Please ask in a shorter message (under 800 characters).' : 'कृपया सवाल थोड़े छोटे में पूछें (800 अक्षरों से कम)।',
        inputTooLong: true,
      }, { status: 400 });
    }

    // Ownership + saved charts (the browser never sends chart data)
    const cols = 'id, label, full_name, dob, gender, planet_data';
    const [{ data: k1 }, { data: k2 }] = await Promise.all([
      supabase.from('saved_kundlis').select(cols).eq('id', kundliId1).eq('user_id', user.id).maybeSingle(),
      supabase.from('saved_kundlis').select(cols).eq('id', kundliId2).eq('user_id', user.id).maybeSingle(),
    ]);
    if (!k1 || !k2) return Response.json({ error: 'एक या दोनों कुंडली नहीं मिलीं, या आपकी नहीं हैं' }, { status: 404 });

    const milan = calcKundliMilan(k1.planet_data?.factSheet, k2.planet_data?.factSheet);
    const context = milan ? buildMilanContext(k1, k2, milan) : null;
    if (!context) return Response.json({ error: 'मिलान के लिए कुंडली का डेटा अधूरा है — कुंडली migrate करें' }, { status: 422 });

    // Same daily allowance as the main chat
    let guard;
    try { guard = await checkUsageAllowed(user.id); }
    catch (e) { console.error('[MilanChat] usage guard error (non-fatal):', e.message); guard = { allowed: true, freeChatsLeft: 99, freeMinsLeft: 99 }; }
    if (!guard.allowed) {
      return Response.json({ error: guard.reason, limitReached: true, usage: guard.usage, plan: guard.plan }, { status: 429 });
    }

    // Saved conversation (if the tables exist): the AI sees what is stored, plus the new question
    let canSave = false, chatId = null, aiMessages = messages;
    const f = await findChat(supabase, user.id, kundliId1, kundliId2);
    if (!f.error) {
      canSave = true; chatId = f.chat?.id || null;
      if (chatId) {
        const m = await loadMessages(supabase, chatId, MILAN_LIMITS.maxHistory);
        if (m.error) canSave = false;
        else {
          const hist = m.messages.map(x => ({ role: x.role, content: x.content.slice(0, MILAN_LIMITS.maxMsgChars) }));
          while (hist.length && hist[0].role !== 'user') hist.shift();
          aiMessages = [...hist, { role: 'user', content: latest }];
        }
      }   // no saved conversation yet: the browser's own (short) history is used, as before
    }

    const langPref = (langPrefRaw && langPrefRaw !== 'auto') ? langPrefRaw : (uiLang === 'hi' ? 'hi' : 'auto');
    const startTime = Date.now();
    const botName = await getBotDisplayName();
    const ai = await getChatResponse(buildMilanSystemPrompt(botName, context), aiMessages, langPref);
    ai.content = cleanMilanReply(ai.content);

    const durationMins = parseFloat(((Date.now() - startTime) / 60000).toFixed(4));
    const tokensEst = Math.ceil((ai.content?.length || 0) / 4);
    try { await recordUsage(user.id, durationMins, tokensEst); }
    catch (e) { console.error('[MilanChat] usage record error (non-fatal):', e.message); }
    try {
      await supabase.from('feature_usage_log').insert({ user_id: user.id, feature: 'milan_chat', meta: { total_score: milan.totalScore ?? null, model: ai.model || null } });
    } catch (e) { console.error('[MilanChat] usage log error (non-fatal):', e.message); }

    // save the exchange (never a canned fallback message); failure is not fatal
    let saved = false;
    if (canSave && !ai.fallback_used && ai.content) {
      try { saved = await saveExchange(supabase, user.id, kundliId1, kundliId2, chatId, latest, ai.content, ai.model); }
      catch (e) { console.error('[MilanChat] save error (non-fatal):', e.message); }
    }

    return Response.json({
      content: ai.content,
      model: ai.model,
      fallback: ai.fallback_used || false,
      saved,
      usage: {
        freeChatsLeft: (guard.freeChatsLeft || 0) - 1,
        freeMinsLeft: parseFloat(((guard.freeMinsLeft || 0) - durationMins).toFixed(2)),
      },
    });
  } catch (e) {
    console.error('[MilanChat] unexpected error:', e.message, e.stack);
    return Response.json({
      content: 'माफ़ करें, एक अस्थायी समस्या आई है। कृपया कुछ देर बाद पुनः प्रयास करें।',
      model: 'error-fallback',
    }, { status: 200 });
  }
}
