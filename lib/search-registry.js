// lib/search-registry.js — the list behind the header search: ONE builder, run at build time by scripts/build-search-index.mjs.
// Sources (nothing is typed in twice): the library (chalisa, aarti, mantra, stotra, vrat katha, pooja vidhi — only what the site publishes),
// lib/nav.js (every menu page, info page and tool, with its search words), and the 12 rashis.
// Only PUBLIC content goes in: no kundli, no chat, nothing about a user.
import { buildLibrary } from '@/lib/library';
import { ALL_ITEMS } from '@/lib/nav';
import { RASHIS } from '@/lib/public-content';

const cap = (s, n = 70) => (s && s.length > n ? s.slice(0, n - 1) + '…' : s || '');

export function buildRegistry() {
  const out = [];
  const seen = new Set();
  const push = (e) => { const key = `${e.u}|${e.h}`; if (!seen.has(key)) { seen.add(key); out.push(e); } };

  // pages and tools from the navigation
  for (const it of ALL_ITEMS) {
    push({ t: it.type, h: it.hi, e: it.en, u: it.href, k: it.kw || '', s: cap(it.dEn || '') });
  }

  // the 12 rashis: guide + daily horoscope
  for (const r of RASHIS) {
    push({ t: 'rashi', h: `${r.hi} राशि`, e: `${r.en} (${r.hi}) rashi`, u: `/rashi/${r.slug}`, k: `${r.slug} ${r.en} ${r.hi} rashi guide zodiac`, s: cap(`${r.lord.en} · ${r.element.en}`) });
    push({ t: 'rashi', h: `${r.hi} राशिफल`, e: `${r.en} horoscope today`, u: `/rashifal/${r.slug}`, k: `${r.slug} ${r.en} ${r.hi} rashifal horoscope aaj ka daily`, s: '' });
  }

  // the library
  for (const it of buildLibrary()) {
    push({ t: it.type, h: it.title.hi, e: it.title.en, u: it.href, k: (it.aliases || []).filter(Boolean).join(' '), s: cap(it.sub?.en || it.sub?.hi || '') });
  }
  return out;
}
