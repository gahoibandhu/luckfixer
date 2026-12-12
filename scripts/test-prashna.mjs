// scripts/test-prashna.mjs — rules of lib/prashna.js on hand-made charts. Run: npm run test:prashna
import { evaluatePrashna, houseTable, CATEGORIES } from '@/lib/prashna';
let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.log('✗', m); } };
const SIGNS = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const LORD = { Aries: 'Mars', Taurus: 'Venus', Gemini: 'Mercury', Cancer: 'Moon', Leo: 'Sun', Virgo: 'Mercury', Libra: 'Venus', Scorpio: 'Mars', Sagittarius: 'Jupiter', Capricorn: 'Saturn', Aquarius: 'Saturn', Pisces: 'Jupiter' };
function chart(lagna, pl) {   // pl: { Planet: [house, extras] }
  const li = SIGNS.indexOf(lagna);
  const houseLords = {}; for (let h = 1; h <= 12; h++) { const s = SIGNS[(li + h - 1) % 12]; houseLords[h] = { sign: s, lord: LORD[s] }; }
  const planets = Object.entries(pl).map(([name, [house, x = {}]]) => ({ name, house, sign: SIGNS[(li + house - 1) % 12], degree: x.degree ?? house * 30 - 10, ...x }));
  return { lagna: { sign: lagna }, houseLords, planets };
}
// Aries lagna: lagna lord Mars; 10th = Capricorn, lord Saturn
const good = chart('Aries', { Sun: [3, { degree: 70 }], Moon: [10, { degree: 200, dignity: 'neutral' }], Mars: [1], Mercury: [11], Jupiter: [9], Venus: [10], Saturn: [10], Rahu: [3], Ketu: [9] });
let r = evaluatePrashna(good, 'career');
ok(r.flags.some(f => f.id === 'lagna_lord_house' && f.polarity === 'good'), 'Mars in lagna should be good');
ok(r.flags.some(f => f.id === 'karya_lord_house' && f.polarity === 'good'), 'Saturn (10th lord) in the 10th should be good');
ok(r.flags.some(f => f.id === 'benefic_in_karya'), 'Venus in the 10th is a benefic in the house of the matter');
ok(r.flags.some(f => f.id === 'malefic_in_karya'), 'Saturn in the 10th is a malefic in the house of the matter');
ok(r.flags.some(f => f.id === 'moon_house' && f.polarity === 'good'), 'Moon in the 10th is supportive');
ok(r.flags.some(f => f.id === 'moon_company' && f.polarity === 'caution'), 'Moon with Saturn in one sign is clouded');
ok(r.flags.some(f => f.id === 'moon_phase' && f.polarity === 'good'), 'Sun 70, Moon 200: waxing');
ok(r.flags.some(f => f.id === 'lagna_nature'), 'lagna nature is always given');
ok(r.counts.good + r.counts.caution === r.flags.filter(f => f.polarity !== 'info').length, 'counts are plain counts of flags');
// a difficult chart: lagna lord in the 8th, moon in the 12th with Rahu, dark moon, retro karya lord
const hard = chart('Aries', { Sun: [5, { degree: 150 }], Moon: [12, { degree: 140 }], Mars: [8], Mercury: [2], Jupiter: [6], Venus: [4], Saturn: [7, { retro: true }], Rahu: [12], Ketu: [6] });
r = evaluatePrashna(hard, 'career');
ok(r.flags.some(f => f.id === 'lagna_lord_house' && f.polarity === 'caution'), 'Mars in the 8th is a caution');
ok(r.flags.some(f => f.id === 'moon_house' && f.polarity === 'caution'), 'Moon in the 12th is a caution');
ok(r.flags.some(f => f.id === 'moon_company' && f.polarity === 'caution'), 'Moon with Rahu is clouded');
ok(r.flags.some(f => f.id === 'karya_lord_state' && /retrograde/.test(f.en)), 'retrograde Saturn (10th lord)');
ok(!r.flags.some(f => f.id === 'moon_phase' && f.polarity === 'good'), 'waning moon is not "waxing"');
// the same chart read for another matter uses another house
const m = evaluatePrashna(good, 'marriage'); ok(m.karya.house === 7 && m.karya.lord === 'Venus', 'marriage = 7th house, Libra, Venus');
for (const c of CATEGORIES) { const x = evaluatePrashna(good, c.key); ok(x.karya.house === c.house, `category ${c.key}`); }
ok(houseTable(good).length === 12 && houseTable(good)[0].planets.some(p => p.name === 'Mars'), 'house table');
let threw = false; try { evaluatePrashna({ planets: [] }, 'career'); } catch { threw = true; } ok(threw, 'an incomplete chart is refused, not guessed');
console.log(bad ? `\n${bad} problem(s)` : `prashna rules OK (${CATEGORIES.length} categories)`);
process.exit(bad ? 1 : 0);
