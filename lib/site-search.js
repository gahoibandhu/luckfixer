// lib/site-search.js — ranking for the header quick search (pure functions: used by the overlay and by scripts/validate-search-index.mjs).
// Same "sound skeleton" matching as the /search page (lib/search-normalize.js), so Devanagari, Roman and Hinglish spellings all meet:
// "hanuman chaleesa", "हनुमान चालीसा" and "hnmn cls" are the same key. The index is titles + search words only (no full text); full text stays on /search.
import { words } from '@/lib/search-normalize';
import { LIB_TYPES } from '@/lib/library-types';

export const SEARCH_TYPES = {
  ...LIB_TYPES,
  kundli:   { hi: 'कुंडली', en: 'Kundli', glyph: '🔮' },
  panchang: { hi: 'पंचांग', en: 'Panchang', glyph: '🗓' },
  tool:     { hi: 'टूल', en: 'Tool', glyph: '🧮' },
  rashi:    { hi: 'राशि', en: 'Rashi', glyph: '✨' },
  vrat:     { hi: 'व्रत-त्योहार', en: 'Vrat & festival', glyph: '🪔' },
  bhakti:   { hi: 'भक्ति', en: 'Bhakti', glyph: '🙏' },
  page:     { hi: 'जानकारी', en: 'Info', glyph: 'ℹ️' },
  guidance: { hi: 'मार्गदर्शन', en: 'Guidance', glyph: '🕉' },   // Ram Shalaka, Hanuman Prashnavali
};

/** entries: [{ t:type, h:hindi title, e:english title, u:href, k:search words, s:sub line }] */
export function prepareIndex(entries) {
  return entries.map(en => ({
    en,
    title: words(`${en.h} ${en.e}`),
    keys: words(en.k || ''),
    first: [words(en.h)[0], words(en.e)[0]].filter(Boolean),
  }));
}

const hit = (list, t) => list.some(w => w.startsWith(t) || (t.length >= 3 && w.includes(t)));

/** every word typed must match the title or the search words; title beats search words */
export function quickSearch(prepared, q, limit = 8) {
  const toks = words(q);
  if (!toks.length) return [];
  const raw = q.trim().toLowerCase();
  const scored = [];
  prepared.forEach((r, order) => {
    let score = 0;
    for (const t of toks) {
      let s = 0;
      if (r.title.includes(t)) s = 7; else if (hit(r.title, t)) s = 5; else if (r.keys.includes(t)) s = 4; else if (hit(r.keys, t)) s = 3;
      if (!s) return;
      score += s;
    }
    if (`${r.en.h} ${r.en.e}`.toLowerCase().includes(raw)) score += 6;   // typed it exactly
    if (r.first.includes(toks[0])) score += 4;                           // the title leads with what was typed
    if (r.en.u.includes('?')) score -= 2;                                // a page's sub-entry (e.g. one topic) ranks just below the page itself
    if (/^\/rashifal\/[^/]+\/gochar$/.test(r.en.u)) score -= 3;          // twelve look-alike pages: on a general word ("gochar") the main page leads; a rashi name in the query lifts its own page
    scored.push([score, order, r.en]);
  });
  return scored.sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, limit).map(x => x[2]);
}
