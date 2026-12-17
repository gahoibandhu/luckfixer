// POST { boy, girl } birth details: free Ashtakoot Gun Milan. No login; nothing is stored.
import { rateLimit, clientIp } from '@/lib/rate-limit';
import { cleanBirth, skyFor } from '@/lib/public-birth';
import { calcKundliMilan } from '@/lib/kundli-milan';
export const dynamic = 'force-dynamic';
export async function POST(req) {
  if (!rateLimit('milan:' + clientIp(req), 10)) return Response.json({ error: 'थोड़ी देर बाद कोशिश करें।' }, { status: 429 });
  const body = await req.json().catch(() => null);
  const boy = cleanBirth(body?.boy), girl = cleanBirth(body?.girl);
  if (boy.error || girl.error) return Response.json({ error: 'दोनों की जन्म तिथि और जन्म स्थान भरें।' }, { status: 400 });
  try {
    const [a, b] = await Promise.all([skyFor(boy), skyFor(girl)]);
    const m = calcKundliMilan(a.factSheet, b.factSheet);
    return Response.json({ total: m.totalScore, approx: !boy.time || !girl.time,
      kootas: m.kootas.map(k => ({ hi: k.name, en: k.nameEn, score: k.score, max: k.max })),
      doshas: m.doshas.map(d => d.name).filter(n => !n.includes('मंगल')) });
  } catch (e) {
    console.warn('[public/milan]', e.message);
    return Response.json({ error: 'अभी गणना नहीं हो पाई। एक मिनट बाद कोशिश करें।' }, { status: 503 });
  }
}
