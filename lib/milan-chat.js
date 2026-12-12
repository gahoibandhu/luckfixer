// lib/milan-chat.js — everything the "chat about this match" box needs, apart from the HTTP route.
//
// The route (app/api/milan/chat/route.js) loads two saved kundlis that belong to the signed-in user, recomputes the
// Ashtakoot result on the server (never trusts the browser), and hands both charts + that result to the AI through
// buildMilanSystemPrompt(). Only the facts that matter for a match are sent (about 2-3 KB per person instead of the
// ~70 KB full chart), so the prompt stays small and the free AI providers can still take it.
import { analyseManglik } from './manglik.js';
import { calcVimshottari } from './vimshottari.js';

const ord = (n) => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
const MARRIAGE_AREA = /विवाह|साझेदारी|दाम्पत्य|संबंध|रिश्त/;

function personSummary(k, who) {
  const pd = k?.planet_data || {};
  const f = pd.factSheet;
  if (!f?.planets?.length || !f?.lagna) return null;
  const planets = f.planets;
  const P = (n) => planets.find(p => p.name === n);
  const moon = P('Moon');

  // Dasha is recomputed for TODAY — the copy saved inside planet_data is from the day the kundli was made.
  let dasha = null;
  try {
    const v = moon && k.dob ? calcVimshottari(moon.degree, String(k.dob).slice(0, 10)) : null;
    if (v?.current) dasha = `${v.current.mahaDasha.lord} Mahadasha (till ${v.current.mahaDasha.end}) / ${v.current.antarDasha.lord} Antardasha (${v.current.antarDasha.start} to ${v.current.antarDasha.end})`;
  } catch { /* dasha is optional context */ }

  const mg = analyseManglik(planets, f.lagna.sign);
  const m = f.eventScores?.marriage;
  const yogas = (Array.isArray(pd.yogas) ? pd.yogas : [])
    .filter(y => y && (MARRIAGE_AREA.test(y.lifeArea || '') || /मंगल दोष/.test(y.name || '')))
    .slice(0, 6).map(y => `${y.name}${y.isChallenging ? ' (challenging)' : ''}`);

  const lines = [];
  lines.push(`${who}: ${k.label || k.full_name}${k.gender ? ` (${k.gender})` : ''}`);
  lines.push(`Lagna: ${f.lagna.sign} (${f.lagna.signHi}); Moon: ${moon?.sign} (${moon?.signHi}), nakshatra ${moon?.nakshatra} pada ${moon?.pada}`);
  lines.push('Planets: ' + planets.map(p => `${p.name} ${p.sign} h${p.house ?? '?'}${p.retro ? ' R' : ''}${p.combust ? ' combust' : ''} [${p.dignity}]`).join('; '));
  const hl = f.houseLords || {};
  lines.push('House lords: ' + [1, 5, 7, 8].map(h => hl[h] ? `${ord(h)} ${hl[h].sign}/${hl[h].lord}` : null).filter(Boolean).join('; '));
  if (f.d9Chart?.lagnaSign) lines.push(`Navamsa lagna: ${f.d9Chart.lagnaSign}`);
  if (mg) {
    lines.push(`MANGLIK (software verdict, parihar-aware): ${mg.statusEn}; Mars in house ${mg.houseFromLagna} from Lagna` +
      (mg.parihar.length ? `; parihar: ${mg.parihar.map(p => p.en).join(' | ')}` : '') +
      (mg.cautions.length ? `; note: ${mg.cautions.map(c => c.en).join(' | ')}` : ''));
  }
  if (m) {
    lines.push(`Marriage indicators (software): ${m.summary || ''}` +
      (m.supporting?.length ? ` | supporting: ${m.supporting.join('; ')}` : '') +
      (m.opposing?.length ? ` | opposing: ${m.opposing.join('; ')}` : ''));
  }
  if (yogas.length) lines.push('Relevant yogas/doshas: ' + yogas.join('; '));
  if (dasha) lines.push('Running dasha today: ' + dasha);
  return lines.join('\n');
}

function milanSummary(r) {
  const koota = r.kootas.map(k => `${k.nameEn} ${k.score}/${k.max}`).join(', ');
  const doshas = (r.doshas || []).map(d => d.name).join(', ') || 'none';
  const mc = r.manglik?.compatibility;
  return [
    `ASHTAKOOT (computed by software): ${r.totalScore}/${r.totalMax} (${r.percentage}%) — ${r.verdict} / ${r.verdictHi}`,
    `Kootas: ${koota}`,
    `Moon: boy ${r.boyMoonSign.en} / ${r.boyNakshatra.en}; girl ${r.girlMoonSign.en} / ${r.girlNakshatra.en}`,
    `Doshas found: ${doshas}`,
    mc ? `Manglik compatibility: ${mc.status} — ${mc.statusHi}. ${mc.note}` : '',
    `App's own summary: ${r.recommendation}`,
  ].filter(Boolean).join('\n');
}

export function buildMilanContext(k1, k2, milan) {
  const a = personSummary(k1, 'PERSON 1 (boy / vara side of the match)');
  const b = personSummary(k2, 'PERSON 2 (girl / vadhu side of the match)');
  if (!a || !b) return null;
  return `${a}\n\n${b}\n\n${milanSummary(milan)}`;
}

export function buildMilanSystemPrompt(botName, context) {
  return `You are ${botName} — a warm, grounded Vedic astrology guide helping someone understand a KUNDLI MILAN (marriage compatibility) between the two people described below. You see both charts and the Ashtakoot Guna Milan result that the app's software already calculated.

HOW TO ANSWER
- Dive into the insight in the first sentence. Plain, friendly language, no lecture. Always address the user as "aap" (never tu/tum), whatever their tone.
- Flowing prose only: no bullet points, no numbered lists, no asterisks, no hashes. About 100-180 words; a bit longer only if they asked several things.
- Talk about the two people by the names given below, and always relate the answer to BOTH charts, since this is a match. Say what is supportive AND what needs awareness, in a balanced way.
- Every claim must come from the data below. Never invent a yoga, a planet position, a date, or a guna score. Quote the Ashtakoot score and each koota exactly as given.
- MANGLIK: use the software verdict exactly as given. "cancelled" means the dosha is cancelled by parihar — do NOT call that person Manglik. "Partial (mild)" means a lighter effect. If both are Manglik, tradition treats it as balanced.
- NEVER give an absolute verdict such as "this marriage will fail", "do not marry", or "this is certain". Ashtakoot is one lens among several; concerns are things to be aware of and discuss with an experienced pandit, not a sentence. Do not frighten.
- Remedies only if asked: offer 2-3 traditional options (mantra, daan, puja or consulting a pandit). Never suggest a gemstone for a weak planet by default.
- Timing: use only the running dashas given. Natal placements are permanent; do not tie them to a specific date. No exact wedding dates or names of cities or people.
- A chart cannot tell what has already happened in real life (engaged? married? children?). Ask gently instead of guessing.
- No moral judgement, no defending astrology. If the question is not about this match (for example one person's career), answer briefly from that person's chart and mention that the main chat is better for it.
- Write the whole reply in ONE script, following the language instruction at the end of the message.

DATA (server-calculated; do not contradict it)
${context}`;
}

// Safety net: strip markdown the model may still produce, and cut a very long reply at a sentence boundary.
export function cleanMilanReply(text, wordLimit = 230) {
  let t = String(text || '')
    .replace(/\*\*(.*?)\*\*/g, '$1').replace(/^\s*[*•-]\s+/gm, '').replace(/^\s*\d+[.)]\s+/gm, '')
    .replace(/^#{1,6}\s*/gm, '').replace(/\*/g, '').replace(/\n{3,}/g, '\n\n').trim();
  const words = t.split(/\s+/);
  if (words.length > wordLimit) {
    const cut = words.slice(0, wordLimit).join(' ');
    const end = Math.max(cut.lastIndexOf('।'), cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
    t = end > cut.length * 0.6 ? cut.slice(0, end + 1) : cut;
  }
  return t;
}

export const MILAN_LIMITS = { maxHistory: 8, maxMsgChars: 3000, maxUserInput: 800 };
