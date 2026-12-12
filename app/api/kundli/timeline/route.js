// app/api/kundli/timeline/route.js — v20.3. GET ?kundli_id=…&view=dasha|gochar
// The data behind /kundli/dasha and /kundli/gochar for ONE of the signed-in user's own kundlis.
// Nothing is stored and no AI is called: the Vimshottari dasha is plain arithmetic from the Moon's longitude (lib/vimshottari.js) and the
// gochar timeline is Mars / Jupiter / Saturn by house from the natal Moon (lib/gochar-phal.js), exactly what the chat and the analysis already use.
import { createClient } from '@/lib/supabase-server';
import { calcVimshottari } from '@/lib/vimshottari';
import { buildGocharPhalTimeline } from '@/lib/gochar-phal';

export const dynamic = 'force-dynamic';
const NO_STORE = { 'Cache-Control': 'private, no-store' };

export async function GET(req) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401, headers: NO_STORE });

  const url = new URL(req.url);
  const id = url.searchParams.get('kundli_id');
  const view = url.searchParams.get('view');
  if (!id || (view !== 'dasha' && view !== 'gochar')) return Response.json({ error: 'kundli_id and view (dasha | gochar) required' }, { status: 400, headers: NO_STORE });

  const { data: row } = await supabase.from('saved_kundlis').select('id, user_id, full_name, dob, ayanamsa, planet_data').eq('id', id).maybeSingle();
  if (!row || row.user_id !== user.id) return Response.json({ error: 'Not found or not yours' }, { status: 403, headers: NO_STORE });

  const moon = row.planet_data?.factSheet?.planets?.find(p => p.name === 'Moon');
  if (!moon || typeof moon.degree !== 'number' || !row.dob) {
    return Response.json({ error: 'This kundli has no stored Moon position yet', code: 'no_moon' }, { status: 409, headers: NO_STORE });
  }
  const kundli = { id: row.id, name: row.full_name, dob: String(row.dob).slice(0, 10) };
  const moonOut = { sign: moon.sign, degree: moon.degree, nakshatra: moon.nakshatra || null };

  if (view === 'dasha') {
    const v = calcVimshottari(moon.degree, kundli.dob);
    return Response.json({ kundli, moon: moonOut, vimshottari: { moonNakshatra: v.moonNakshatra, mahadashas: v.mahadashas, current: v.current } }, { headers: NO_STORE });
  }
  const segments = buildGocharPhalTimeline(moon.sign, row.ayanamsa || 'lahiri');
  return Response.json({ kundli, moon: moonOut, segments, today: new Date().toISOString().slice(0, 10) }, { headers: NO_STORE });
}
