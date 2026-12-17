// scripts/validate-search-index.mjs — checks public/search-index.json. Run: npm run validate:search (after npm run build:search)
//  · every entry points at a real page   · every kind of content is present   · a list of real queries finds what a person expects
import fs from 'node:fs';
import { prepareIndex, quickSearch, SEARCH_TYPES } from '@/lib/site-search';
import { routeExists } from './routes.mjs';

const data = JSON.parse(fs.readFileSync('public/search-index.json', 'utf8'));
let bad = 0;
const fail = (m) => { bad++; console.log('✗', m); };

for (const e of data.items) {
  if (!routeExists(e.u)) fail(`entry points at no page: ${e.u} (${e.h})`);
  if (!SEARCH_TYPES[e.t]) fail(`unknown type "${e.t}" on ${e.u}`);
  if (!e.h || !e.e) fail(`entry without a title: ${e.u}`);
}
const have = new Set(data.items.map(e => e.t));
for (const t of ['kundli', 'panchang', 'tool', 'vrat', 'bhakti', 'guidance', 'page', 'rashi', 'chalisa', 'aarti', 'mantra', 'stotra', 'katha', 'vidhi']) if (!have.has(t)) fail(`no entries of type: ${t}`);

// [query, a href part that must be among the top 3]
const CASES = [
  ['hanuman chalisa', '/chalisa/hanuman-chalisa'], ['hanuman chaleesa', '/chalisa/hanuman-chalisa'], ['हनुमान चालीसा', '/chalisa/hanuman-chalisa'], ['chalisa', '/chalisa'], ['shiv chalisa', '/chalisa/shiv-chalisa'],
  ['shiv aarti', '/aarti/'], ['ganesh aarti', '/aarti/'],
  ['panchang', '/panchang'], ['rahu kal', '/rahu-kaal'], ['rahukaal', '/rahu-kaal'], ['राहुकाल', '/rahu-kaal'], ['choghadiya', '/choghadiya'], ['chaughadiya', '/choghadiya'], ['muhurat', '/muhurat'], ['shubh muhurat', '/muhurat'], ['abhijit muhurat', '/muhurat'], ['पंचांग', '/panchang'],
  ['ekadashi', '/ekadashi'], ['एकादशी', '/ekadashi'], ['purnima', '/purnima'], ['amavasya', '/amavasya'], ['pradosh', '/pradosh'], ['sankashti', '/sankashti'],
  ['rashifal', '/rashifal'], ['mesh rashi', '/rashi/mesh'], ['sade sati', '/sade-sati'], ['manglik', '/manglik'], ['numerology', '/moolank'], ['moolank', '/moolank'],
  ['kundli milan', '/kundli/matching'], ['ai astrologer', '/ai-astrologer'], ['create kundli', '/kundli/create'], ['my account', '/dashboard'], ['settings', '/dashboard/settings'], ['download my data', '/dashboard/settings'], ['vrat katha', '/vrat-katha'], ['karwa chauth katha', '/vrat-katha/karwa-chauth'], ['करवा चौथ', '/vrat-katha/karwa-chauth'], ['santoshi mata vrat', '/vrat-katha/santoshi-mata-vrat'], ['सोमवार व्रत कथा', '/vrat-katha/somvar-vrat'], ['satyanarayan katha', '/vrat-katha/satyanarayan-vrat'], ['वैभव लक्ष्मी', '/vrat-katha/vaibhav-lakshmi-vrat'], ['mauni amavasya', '/amavasya'], ['jivitputrika', '/vrat-katha/jivitputrika-jitiya'], ['gita 2.47', '/gita-shlok/2-47'], ['karmanye', '/gita-shlok/'], ['mesh gochar', '/rashifal/mesh/gochar'], ['मेष राशि गोचर', '/rashifal/mesh/gochar'], ['saturn transit aries', '/rashifal/mesh/gochar'], ['dasha', '/kundli/dasha'], ['prashna kundli', '/kundli/prashna'], ['प्रश्न कुंडली', '/kundli/prashna'], ['horary chart', '/kundli/prashna'], ['mahadasha', '/kundli/dasha'], ['गोचर', '/kundli/gochar'], ['gochar', '/kundli/gochar'], ['shani transit', '/kundli/gochar'], ['meri kundlian', '/kundli/saved'], ['kundli', '/kundli'], ['ram shalaka', '/ram-shalaka'], ['guidance from ramcharitmanas', '/ram-shalaka'], ['रामचरितमानस से मार्गदर्शन', '/ram-shalaka'], ['ramcharitmanas', '/ram-shalaka'], ['राम शलाका', '/ram-shalaka'], ['hanuman prashnavali', '/hanuman-prashnavali'], ['hanuman prashnawali', '/hanuman-prashnavali'], ['हनुमान प्रश्नावली', '/hanuman-prashnavali'], ['guidance from hanuman ji', '/hanuman-prashnavali'], ['hanuman prashnavali career', 'category=career'], ['prashnavali', '/hanuman-prashnavali'], ['gita', '/gita-shlok'],
  ['contact', '/contact'], ['faq', '/faq'], ['privacy', '/privacy'], ['mantra', '/mantra-stotra'],
];
const prepared = prepareIndex(data.items);
for (const [q, want] of CASES) {
  const top = quickSearch(prepared, q, 3).map(e => e.u);
  if (!top.some(u => u.includes(want))) fail(`"${q}" -> expected ${want} in top 3, got ${top.join(', ') || 'nothing'}`);
}
console.log(bad ? `\n${bad} problem(s)` : `search index OK: ${data.items.length} entries, ${CASES.length} sample queries`);
process.exit(bad ? 1 : 0);
