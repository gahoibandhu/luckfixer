// node scripts/test-manglik.mjs   — checks lib/manglik.js on hand-made charts (no network, no deps).
import { analyseManglik } from '../lib/manglik.js';
let fail = 0;
const P = (o) => Object.entries(o).map(([name, sign]) => ({ name, sign }));
function t(label, planets, lagna, want) {
  const r = analyseManglik(P(planets), lagna);
  const ok = r.status === want.status && (want.house == null || r.houseFromLagna === want.house) && (want.n == null || r.parihar.length === want.n);
  if (!ok) fail++;
  console.log((ok ? 'ok   ' : 'FAIL ') + label.padEnd(58) + '→ ' + r.status + ' (house ' + r.houseFromLagna + ', parihar ' + r.parihar.map(p => p.key).join('+') + ')');
}
const base = { Sun: 'Taurus', Moon: 'Leo', Mercury: 'Gemini', Venus: 'Gemini', Jupiter: 'Cancer', Saturn: 'Virgo', Rahu: 'Gemini', Ketu: 'Sagittarius' };
// Lagna Aries: house N = Nth sign from Aries.
t('Mars 3rd house (Gemini) — not Manglik',            { ...base, Mars: 'Gemini' },     'Aries', { status: 'none', house: 3 });
t('Mars 7th (Libra), nothing else — full',            { ...base, Mars: 'Libra' },      'Aries', { status: 'full', house: 7, n: 0 });
t('Mars 1st in Aries — own sign cancels',             { ...base, Mars: 'Aries' },      'Aries', { status: 'cancelled', house: 1 });
t('Mars 10th Capricorn is not a Manglik house',       { ...base, Mars: 'Capricorn' },  'Aries', { status: 'none', house: 10 });
t('Lagna Libra: Mars in Capricorn = 4th house, exalted', { ...base, Mars: 'Capricorn' }, 'Libra', { status: 'cancelled', house: 4 });
t('Mars 7th Libra + Jupiter conjunct — cancelled',    { ...base, Mars: 'Libra', Jupiter: 'Libra' }, 'Aries', { status: 'cancelled', house: 7 });
t('Mars 7th Libra + Moon conjunct — cancelled',       { ...base, Mars: 'Libra', Moon: 'Libra' }, 'Aries', { status: 'cancelled', house: 7 });
t('Mars 7th Libra, Jupiter in Gemini (5th aspect)',   { ...base, Mars: 'Libra', Jupiter: 'Gemini' }, 'Aries', { status: 'cancelled', house: 7 });   // Gemini->Libra: Libra is the 5th sign from Gemini = Jupiter's 5th aspect
t('Mars 7th Libra + Venus only — reduced',            { ...base, Mars: 'Libra', Venus: 'Libra' }, 'Aries', { status: 'reduced', house: 7, n: 1 });
t('Mars 7th Libra + Venus + Mercury — cancelled',     { ...base, Mars: 'Libra', Venus: 'Libra', Mercury: 'Libra' }, 'Aries', { status: 'cancelled', house: 7 });
t('Mars 7th Libra + Mercury+Saturn+Venus (many) — cancelled', { ...base, Mars: 'Libra', Mercury: 'Libra', Saturn: 'Libra', Venus: 'Libra' }, 'Aries', { status: 'cancelled', house: 7 });
t('Mars 7th Libra + Rahu only — still full (Angarak)', { ...base, Mars: 'Libra', Rahu: 'Libra' }, 'Aries', { status: 'full', house: 7, n: 0 });
t('Mars 7th Libra + Sun only — Sun is no parihar',    { ...base, Mars: 'Libra', Sun: 'Libra' }, 'Aries', { status: 'full', house: 7, n: 0 });
t('Mars 2nd (Gemini, Lagna Taurus) house-sign exception — reduced', { ...base, Mars: 'Gemini', Venus: 'Leo', Mercury: 'Leo', Rahu: 'Leo' }, 'Taurus', { status: 'reduced', house: 2, n: 1 });
t('Mars 12th Pisces, no parihar — full',              { ...base, Mars: 'Pisces', Jupiter: 'Leo' },     'Aries', { status: 'full', house: 12 });
t('Mars 8th Scorpio — own sign cancels',              { ...base, Mars: 'Scorpio' },    'Aries', { status: 'cancelled', house: 8 });
// Rahu caution must be reported but not change status
const r = analyseManglik(P({ ...base, Mars: 'Libra', Rahu: 'Libra' }), 'Aries');
if (r.cautions.length !== 1) { fail++; console.log('FAIL angarak caution missing'); } else console.log('ok   Rahu+Mars gives an Angarak caution, status unchanged');
console.log(fail ? `\n${fail} FAILED` : '\nall passed'); process.exit(fail ? 1 : 0);
