// lib/search-registry.js — the list behind the header search: ONE builder, run at build time by scripts/build-search-index.mjs.
// Sources (nothing is typed in twice): the library (chalisa, aarti, mantra, stotra, vrat katha, pooja vidhi — only what the site publishes),
// lib/nav.js (every menu page, info page and tool, with its search words), the 12 rashis, and the Hanuman Prashnavali topics.
// Only PUBLIC content goes in: no kundli, no chat, nothing about a user.
// Entry: t type · h Hindi title · e English title · u address · k search words · s English sub-line · sh Hindi sub-line.
import { buildLibrary } from '@/lib/library';
import { ALL_ITEMS } from '@/lib/nav';
import { RASHIS } from '@/lib/public-content';
import hanuman from '@/data/hanuman-prashnavali.json';
import { GITA, gitaHref } from '@/lib/gita';

const cap = (s, n = 90) => (s && s.length > n ? s.slice(0, n - 1) + '…' : s || '');

export function buildRegistry() {
  const out = [];
  const seen = new Set();
  const push = (e) => { const key = `${e.u}|${e.h}`; if (!seen.has(key)) { seen.add(key); out.push(e); } };

  // pages and tools from the navigation
  for (const it of ALL_ITEMS) {
    push({ t: it.type, h: it.hi, e: it.en, u: it.href, k: it.kw || '', s: cap(it.tag || it.dEn || ''), sh: cap(it.tag || it.dHi || '') });
  }

  // the 12 rashis: guide + daily horoscope
  for (const r of RASHIS) {
    push({ t: 'rashi', h: `${r.hi} राशि`, e: `${r.en} (${r.hi}) rashi`, u: `/rashi/${r.slug}`, k: `${r.slug} ${r.en} ${r.hi} rashi guide zodiac`, s: cap(`${r.lord.en} · ${r.element.en}`), sh: cap(`${r.lord.hi} · ${r.element.hi}`) });
    push({ t: 'rashi', h: `${r.hi} राशि गोचर`, e: `${r.en} transits (Saturn, Jupiter, Mars)`, u: `/rashifal/${r.slug}/gochar`, k: `${r.slug} ${r.en} ${r.hi} gochar transit shani guru mangal saturn jupiter mars rashi gochar गोचर शनि गुरु मंगल`, s: 'Saturn, Jupiter and Mars from this Moon sign', sh: 'शनि, गुरु, मंगल का गोचर इस राशि से' });
    push({ t: 'rashi', h: `${r.hi} राशिफल`, e: `${r.en} horoscope today`, u: `/rashifal/${r.slug}`, k: `${r.slug} ${r.en} ${r.hi} rashifal horoscope aaj ka daily`, s: '', sh: '' });
  }

  // Hanuman Prashnavali: the page listing all 49 answers, and each topic of it
  push({ t: 'guidance', h: 'हनुमान प्रश्नावली: सभी 49 उत्तर', e: 'Hanuman Prashnavali: all 49 answers', u: '/hanuman-prashnavali/all-guidance',
    k: 'hanuman prashnavali all answers sabhi 49 uttar list guidance hanuman ji se margdarshan हनुमान प्रश्नावली सभी उत्तर', s: 'Every answer with its meaning, searchable', sh: 'हर उत्तर अर्थ सहित, खोजने की सुविधा' });
  for (const [key, c] of Object.entries(hanuman.categories)) {
    push({ t: 'guidance', h: `हनुमान प्रश्नावली: ${c.hi}`, e: `Hanuman Prashnavali: ${c.en}`, u: `/hanuman-prashnavali/all-guidance?category=${key}`,
      k: `hanuman prashnavali ${key} ${c.en} guidance हनुमान प्रश्नावली ${c.hi}`, s: 'All answers on this topic', sh: 'इस विषय के सभी उत्तर' });
  }

  // each Gita verse has its own page
  for (const v of GITA) {
    const first = v.sa.split('\n')[0].replace(/[।॥]+/g, '').trim();
    push({ t: 'bhakti', h: `गीता ${v.ref}: ${first}`, e: `Bhagavad Gita ${v.ref}`, u: gitaHref(v), k: `gita geeta bhagavad gita shlok sloka verse ${v.ref} ${v.ref.replace('.', ' ')} ${v.en} ${v.hi}`, s: cap(v.en), sh: cap(v.hi) });
  }

  // the library
  for (const it of buildLibrary()) {
    push({ t: it.type, h: it.title.hi, e: it.title.en, u: it.href, k: (it.aliases || []).filter(Boolean).join(' '), s: cap(it.sub?.en || it.sub?.hi || ''), sh: cap(it.sub?.hi || it.sub?.en || '') });
  }
  return out;
}
