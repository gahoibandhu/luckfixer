// app/api/account/export/route.js — v20.8. GET: everything the signed-in person has stored with us, as one JSON file to download.
// Only their own rows (the same row-level security as the rest of the app). A table that does not exist yet (for example prashna_charts before its migration) is skipped, not an error.
import { createClient } from '@/lib/supabase-server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401, headers: { 'Cache-Control': 'private, no-store' } });

  const out = { exported_at: new Date().toISOString(), account: { id: user.id, email: user.email }, note: 'Everything AstroBharat has stored for this account. Questions or deletion: support@astrobharat.in' };
  const skipped = [];
  const grab = async (key, query) => { const { data, error } = await query; if (error) skipped.push(key); else out[key] = data || []; };

  await grab('profile', supabase.from('user_profiles').select('*').eq('id', user.id));
  await grab('kundlis', supabase.from('saved_kundlis').select('*').eq('user_id', user.id));
  await grab('remedies', supabase.from('user_remedies').select('*').eq('user_id', user.id));
  await grab('prashna', supabase.from('prashna_charts').select('*').eq('user_id', user.id));
  await grab('milan_chats', supabase.from('milan_chats').select('*').eq('user_id', user.id));
  const { data: sessions, error: sErr } = await supabase.from('chat_sessions').select('*').eq('user_id', user.id);
  if (sErr) skipped.push('chats'); else {
    const ids = (sessions || []).map(s => s.id);
    const messages = [];
    for (let i = 0; i < ids.length; i += 50) {                    // in groups of 50 chats so the query stays small
      const { data } = await supabase.from('chat_messages').select('*').in('session_id', ids.slice(i, i + 50)).limit(5000);
      if (data) messages.push(...data);
    }
    out.chats = (sessions || []).map(s => ({ ...s, messages: messages.filter(m => m.session_id === s.id) }));
  }
  if (skipped.length) out.skipped = skipped;

  const day = out.exported_at.slice(0, 10);
  return new Response(JSON.stringify(out, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Disposition': `attachment; filename="astrobharat-my-data-${day}.json"`, 'Cache-Control': 'private, no-store' } });
}
