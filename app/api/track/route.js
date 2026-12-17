import { serviceClient } from '@/lib/supabase-service';
const ALLOWED = ['rashifal_day', 'rashifal_week', 'rashifal_month'];
export async function POST(req) {
  const name = (await req.text()).slice(0, 40);
  if (ALLOWED.includes(name)) { try { await serviceClient().from('analytics_events').insert({ name }); } catch {} }
  return new Response(null, { status: 204 });
}
