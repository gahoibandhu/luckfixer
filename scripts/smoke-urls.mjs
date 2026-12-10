// scripts/smoke-urls.mjs — after a deploy (or against `next start`): do the old URLs still arrive, and do the new pages answer?
//   BASE=https://www.astrobharat.in node scripts/smoke-urls.mjs        (default http://localhost:3000)
const BASE = (process.env.BASE || 'http://localhost:3000').replace(/\/$/, '');
const REDIRECTS = [
  ['/chat', '/ai-astrologer'], ['/chat?kundliId=3', '/ai-astrologer?kundliId=3'], ['/profile', '/dashboard'], ['/milan', '/kundli/matching'],
  ['/kundli?addKundli=1', '/kundli/create'],
];
const PAGES = ['/', '/kundli', '/kundli/create', '/kundli/saved', '/kundli/matching', '/ai-astrologer', '/dashboard', '/contact', '/faq', '/disclaimer', '/search-index.json'];
let bad = 0;
for (const [from, to] of REDIRECTS) {
  const r = await fetch(BASE + from, { redirect: 'manual' });
  const loc = r.headers.get('location') || '';
  const path = loc.replace(/^https?:\/\/[^/]+/, '');
  const ok = r.status === 308 && path.startsWith(to);
  if (!ok) bad++;
  console.log(ok ? '✓' : '✗', from, '->', r.status, path || '(no location)');
}
for (const p of PAGES) {
  const r = await fetch(BASE + p, { redirect: 'manual' });
  const ok = r.status === 200;
  if (!ok) bad++;
  console.log(ok ? '✓' : '✗', p, r.status);
}
console.log(bad ? `\n${bad} problem(s)` : '\nall URLs answer as expected');
process.exit(bad ? 1 : 0);
