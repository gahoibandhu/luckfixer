// node scripts/test-manglik.mjs   — checks lib/manglik.js on hand-made charts (no network, no deps).
import { analyseManglik, GURU_PARIHAR_CANCELS } from '../lib/manglik.js';
let fail = 0;
const P = (o) => Object.entries(o).map(([name, sign]) => ({ name, sign }));
function t(label, planets, lagna, want) {
  const r = analyseManglik(P(planets), lagna);
  const ok = r.status === want.status && (want.house == null || r.houseFromLagna === want.house) && (want.weight == null || r.weight === want.weight) && (!want.label || r.statusHi.includes(want.label));
  if (!ok) fail++;
  console.log((ok ? 'ok   ' : 'FAIL ') + label.padEnd(60) + '→ ' + r.status + ' w' + r.weight + ' (house ' + r.houseFromLagna + ') ' + r.statusHi);
}
// Jupiter in Cancer: it does not aspect Libra, Gemini, Taurus, Pisces or Aries, so it is "neutral" unless a test moves it.
const base = { Sun: 'Taurus', Moon: 'Leo', Mercury: 'Gemini', Venus: 'Gemini', Jupiter: 'Cancer', Saturn: 'Virgo', Rahu: 'Gemini', Ketu: 'Sagittarius' };
t('Mars 3rd house — not Manglik',                       { ...base, Mars: 'Gemini' },    'Aries', { status: 'none', house: 3, weight: 0 });
t('Mars 7th (Libra), nothing else — full',              { ...base, Mars: 'Libra' },     'Aries', { status: 'full', house: 7, weight: 2 });
t('Mars 1st in Aries — own sign cancels',               { ...base, Mars: 'Aries' },     'Aries', { status: 'cancelled', house: 1, weight: 0 });
t('Mars 10th Capricorn is not a Manglik house',         { ...base, Mars: 'Capricorn' }, 'Aries', { status: 'none', house: 10 });
t('Lagna Libra: Mars exalted in Capricorn (4th) cancels',{ ...base, Mars: 'Capricorn' }, 'Libra', { status: 'cancelled', house: 4 });
t('Mars 7th + Jupiter conjunct — Guru-controlled flag', { ...base, Mars: 'Libra', Jupiter: 'Libra' }, 'Aries', { status: 'guru_controlled', house: 7, weight: 1, label: 'गुरु युति' });
t('Mars 7th, Jupiter aspects (5th) — Guru drishti flag', { ...base, Mars: 'Libra', Jupiter: 'Gemini' }, 'Aries', { status: 'guru_controlled', house: 7, weight: 1, label: 'गुरु दृष्टि' });
t('Mars 7th + Moon conjunct — cancelled',               { ...base, Mars: 'Libra', Moon: 'Libra' }, 'Aries', { status: 'cancelled', house: 7, weight: 0 });
t('Mars 7th + Moon + Jupiter — Moon cancels first',     { ...base, Mars: 'Libra', Moon: 'Libra', Jupiter: 'Libra' }, 'Aries', { status: 'cancelled', house: 7 });
t('Mars 7th + Venus only — partial (one moderate)',     { ...base, Mars: 'Libra', Venus: 'Libra' }, 'Aries', { status: 'partial', house: 7, weight: 1, label: 'Low Impact' });
t('Mars 7th + Venus + Mercury — cancelled',             { ...base, Mars: 'Libra', Venus: 'Libra', Mercury: 'Libra' }, 'Aries', { status: 'cancelled', house: 7 });
t('Mars 7th + Mercury+Saturn+Venus (many) — cancelled', { ...base, Mars: 'Libra', Mercury: 'Libra', Saturn: 'Libra', Venus: 'Libra' }, 'Aries', { status: 'cancelled', house: 7 });
t('Mars 7th + Rahu only — still full (Angarak)',        { ...base, Mars: 'Libra', Rahu: 'Libra' }, 'Aries', { status: 'full', house: 7 });
t('Mars 7th + Sun only — Sun is no parihar',            { ...base, Mars: 'Libra', Sun: 'Libra' }, 'Aries', { status: 'full', house: 7 });
t('Mars 2nd (Taurus), nothing else — only partial',     { ...base, Mars: 'Taurus', Sun: 'Leo' }, 'Aries', { status: 'partial', house: 2, weight: 1, label: 'Low Impact' });
t('Mars 2nd + Moon conjunct — cancelled',               { ...base, Mars: 'Taurus', Moon: 'Taurus', Sun: 'Leo' }, 'Aries', { status: 'cancelled', house: 2 });
t('Mars 2nd + Jupiter 9th aspect (from Virgo)', { ...base, Mars: 'Taurus', Jupiter: 'Virgo', Saturn: 'Leo', Sun: 'Leo' }, 'Aries', { status: 'guru_controlled', house: 2 });
t('Mars 2nd (Gemini, Lagna Taurus) house-sign exception — partial', { ...base, Mars: 'Gemini', Venus: 'Leo', Mercury: 'Leo', Rahu: 'Leo' }, 'Taurus', { status: 'partial', house: 2, weight: 1 });
t('Mars 12th Pisces, no parihar — full',                { ...base, Mars: 'Pisces', Jupiter: 'Leo' }, 'Aries', { status: 'full', house: 12, weight: 2 });
t('Mars 8th Scorpio — own sign cancels',                { ...base, Mars: 'Scorpio' },   'Aries', { status: 'cancelled', house: 8 });
const r = analyseManglik(P({ ...base, Mars: 'Libra', Rahu: 'Libra' }), 'Aries');
if (r.cautions.length !== 1) { fail++; console.log('FAIL angarak caution missing'); } else console.log('ok   Rahu+Mars gives an Angarak caution, status unchanged');
if (GURU_PARIHAR_CANCELS !== false) { fail++; console.log('FAIL GURU_PARIHAR_CANCELS should default to false'); } else console.log('ok   GURU_PARIHAR_CANCELS = false (Guru shows as its own named flag)');
console.log(fail ? `\n${fail} FAILED` : '\nall passed'); process.exit(fail ? 1 : 0);
