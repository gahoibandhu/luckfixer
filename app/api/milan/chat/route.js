// app/api/milan/chat/route.js
// Chat about ONE match (two saved kundlis + the Ashtakoot result). POST { kundliId1, kundliId2, messages, uiLang, langPref }
//
// - Both kundlis must belong to the signed-in user (same ownership rule as /api/milan).
// - The Milan result is recomputed here from the saved charts — nothing numeric is trusted from the browser.
// - Same AI chain (getChatResponse) and the SAME daily free-chat allowance as the main chat (checkUsageAllowed / recordUsage).
// - The conversation is not stored in the database (it lives in the browser tab); each message is only counted in
//   feature_usage_log as 'milan_chat'. Needs maxDuration 60 in vercel.json (the AI chain can take up to ~48 s).
import { createClient } from '@/lib/supabase-server';
import { calcKundliMilan } from '@/lib/kundli-milan';
import { getChatResponse } from '@/lib/ai-engine';
import { checkUsageAllowed, recordUsage } from '@/lib/usage-guard';
import { getBotDisplayName } from '@/lib/app-config';
import { buildMilanContext, buildMilanSystemPrompt, cleanMilanReply, MILAN_LIMITS } from '@/lib/milan-chat';

export const dynamic = 'force-dynamic';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function capHistory(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MILAN_LIMITS.maxHistory)
    .map(m => ({ role: m.role, content: m.content.slice(0, MILAN_LIMITS.maxMsgChars) }));
}

export async function POST(req) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    let body; try { body = await req.json(); } catch { return Response.json({ error: 'Invalid request' }, { status: 400 }); }
    const { kundliId1, kundliId2, messages: raw, uiLang, langPref: langPrefRaw } = body || {};
    if (!UUID.test(String(kundliId1)) || !UUID.test(String(kundliId2)) || kundliId1 === kundliId2) {
      return Response.json({ error: 'दो अलग-अलग कुंडली चुनें' }, { status: 400 });
    }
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

    const langPref = (langPrefRaw && langPrefRaw !== 'auto') ? langPrefRaw : (uiLang === 'hi' ? 'hi' : 'auto');
    const startTime = Date.now();
    const botName = await getBotDisplayName();
    const ai = await getChatResponse(buildMilanSystemPrompt(botName, context), messages, langPref);
    ai.content = cleanMilanReply(ai.content);

    const durationMins = parseFloat(((Date.now() - startTime) / 60000).toFixed(4));
    const tokensEst = Math.ceil((ai.content?.length || 0) / 4);
    try { await recordUsage(user.id, durationMins, tokensEst); }
    catch (e) { console.error('[MilanChat] usage record error (non-fatal):', e.message); }
    try {
      await supabase.from('feature_usage_log').insert({ user_id: user.id, feature: 'milan_chat', meta: { total_score: milan.totalScore ?? null, model: ai.model || null } });
    } catch (e) { console.error('[MilanChat] usage log error (non-fatal):', e.message); }

    return Response.json({
      content: ai.content,
      model: ai.model,
      fallback: ai.fallback_used || false,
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
