import { MetadataRoute } from 'next';
import { msAllPaths } from '@/lib/devotional';
import { RASHIS } from '@/lib/public-content';
import { GITA, gitaHref } from '@/lib/gita';
import { KATHAS, kathaHref } from '@/lib/vrat-kathas';
import { BRAND } from '@/lib/brand';
import { AARTIS, aartiHref } from '@/lib/aarti';

// Every public (no-login) page. Daily pages change every day; guides rarely.
// Rebuilt once a day so the rolling "next 90 days" of day pages stays current without a redeploy.
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BRAND.site;
  const now = new Date();   // v19.9: used only for the pages that really change daily; other entries carry no <lastmod> (Google ignores a lastmod that is always "now")
  const daily = ['/', '/panchang', '/rashifal', '/gita-shlok', '/aaj-ka-upay'];
  const guides = ['/search', '/calendar', '/ekadashi', '/tyohar', '/vrat', '/aarti', '/chalisa'];
  const calendarMonths = [2026, 2027, 2028].flatMap(y => Array.from({ length: 12 }, (_, i) => `/calendar/${y}/${i + 1}`));
  const stable = ['/tyohar', '/vrat', '/vrat-katha', '/aarti', '/muhurat', '/rahu-kaal', '/choghadiya', '/tools', '/meri-rashi', '/moolank', '/sade-sati', '/manglik', '/kundli-milan', '/vrat-calendar', '/ram-shalaka', '/hanuman-prashnavali', '/hanuman-prashnavali/all-guidance', '/rashi', '/kundli', '/about', '/contact', '/faq', '/privacy', '/terms', '/disclaimer'];
  // the next 90 days of day pages (inside the generated 2026-2028 range)
  const dayPages = Array.from({ length: 90 }, (_, i) => new Date(now.getTime() + (i * 24 + 5.5) * 3600 * 1000).toISOString().slice(0, 10)).filter(d => d >= '2026-01-01' && d <= '2028-12-31');
  const ekadashiPages = ['kamada', 'papmochani', 'varuthini', 'mohini', 'apara', 'nirjala', 'yogini', 'devshayani', 'kamika', 'shravana-putrada', 'aja', 'parivartini', 'indira', 'papankusha', 'rama', 'devutthana', 'utpanna', 'mokshada', 'saphala', 'pausha-putrada', 'shattila', 'jaya', 'vijaya', 'amalaki', 'padmini', 'parama'].map(k => `/ekadashi/${k}`);
  const festivalPages = ['dussehra', 'karwa-chauth', 'ahoi-ashtami', 'dhanteras', 'choti-diwali', 'diwali', 'govardhan-puja', 'bhai-dooj', 'chhath', 'tulsi-vivah'].map(k => `/tyohar/${k}`);
  const seriesPages = ['/sankashti', '/pradosh', '/pradosh/som', '/pradosh/bhauma', '/pradosh/shani', '/purnima', '/amavasya', ...['chaitra', 'vaishakha', 'jyeshtha', 'ashadha', 'shravana', 'bhadrapada', 'ashwin', 'kartik', 'margashirsha', 'pausha', 'magha', 'phalguna', 'adhik'].map(k => `/purnima/${k}`)];
  const entries: MetadataRoute.Sitemap = [
    ...seriesPages.map(p => ({ url: base + p, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...festivalPages.map(p => ({ url: base + p, changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...ekadashiPages.map(p => ({ url: base + p, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...dayPages.map(d => ({ url: `${base}/panchang/${d}`, changeFrequency: 'weekly' as const, priority: 0.6 })),
    ...daily.map((p, i) => ({ url: base + (p === '/' ? '' : p), lastModified: now, changeFrequency: 'daily' as const, priority: p === '/' ? 1 : 0.9 - i * 0.02 })),
    ...stable.map(p => ({ url: base + p, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...calendarMonths.map(p => ({ url: base + p, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...guides.map(p => ({ url: base + p, changeFrequency: 'weekly' as const, priority: 0.8 })),
    ...['ekadashi', 'purnima', 'amavasya', 'pradosh', 'shraddh'].map(s => ({ url: `${base}/vrat/${s}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...AARTIS.map(a => ({ url: `${base}${aartiHref(a)}`, changeFrequency: 'monthly' as const, priority: 0.7 })),   // every aarti/chalisa, straight from the data
    ...RASHIS.map(r => ({ url: `${base}/rashi/${r.slug}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...RASHIS.map(r => ({ url: `${base}/rashifal/${r.slug}`, lastModified: now, changeFrequency: 'daily' as const, priority: 0.8 })),
    ...RASHIS.map(r => ({ url: `${base}/rashifal/${r.slug}/gochar`, changeFrequency: 'weekly' as const, priority: 0.6 })),
    ...RASHIS.flatMap(r => ['saptahik', 'masik'].map(p => ({ url: `${base}/rashifal/${r.slug}/${p}`, changeFrequency: (p === 'saptahik' ? 'weekly' : 'monthly') as 'weekly' | 'monthly', priority: 0.7 }))),
    ...KATHAS.map(k => ({ url: `${base}${kathaHref(k)}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
    ...GITA.map(v => ({ url: `${base}${gitaHref(v)}`, changeFrequency: 'monthly' as const, priority: 0.5 })),
    ...Array.from({ length: 9 }, (_, i) => ({ url: `${base}/moolank/${i + 1}`, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];
  // v19.13: hub, group and item pages of the mantra / stotra library (owner-supplied texts only)
  entries.push(...msAllPaths().map(p => ({ url: base + p, changeFrequency: 'monthly' as const, priority: p === '/mantra-stotra' ? 0.6 : 0.5 })));
  // v19.9: /tyohar, /vrat and /aarti were listed twice (in `guides` and in `stable`); a sitemap should hold each URL once.
  const seen = new Set<string>();
  return entries.filter(e => (seen.has(e.url) ? false : (seen.add(e.url), true)));
}

