// scripts/validate-nav.mjs — checks lib/nav.js against the real routes. Run: npm run validate:nav
//  1. every href in the menus, pages, footer and tabs is a real page;
//  2. SHELL_PREFIXES / SHELL_EXACT match the pages that really draw the public shell (so no page gets two headers or none).
//  3. (v20.2) every tab / menu target that moved is the NEW url, and the redirects in next.config.js lead to real pages.
import fs from 'node:fs';
import path from 'node:path';
import { MENUS, PAGES, FOOTER, TABS, ALL_ITEMS, SHELL_PREFIXES, SHELL_EXACT, isShellPath } from '@/lib/nav';

import { APP, hasPage, routeExists } from './routes.mjs';

let bad = 0;
const fail = (m) => { bad++; console.log('✗', m); };

const hrefs = new Set([...ALL_ITEMS.map(i => i.href), ...FOOTER.flatMap(c => c.hrefs), ...TABS.filter(t => t.href).map(t => t.href)]);
for (const h of hrefs) if (!routeExists(h)) fail(`nav link has no page: ${h}`);
for (const c of FOOTER) for (const h of c.hrefs) if (!ALL_ITEMS.some(i => i.href === h)) fail(`footer link not in MENUS/PAGES: ${h}`);

// which components draw <PublicShell> (directly)
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const comps = walk('components').filter(f => /\.jsx?$/.test(f));
const src = new Map(comps.map(f => [path.basename(f).replace(/\.jsx?$/, ''), fs.readFileSync(f, 'utf8')]));
const shellComps = new Set([...src].filter(([, t]) => /<PublicShell[\s>]/.test(t)).map(([n]) => n));
// a view that is built on a shell component (e.g. HinduMonth -> a wrapper that renders <PublicShell>) counts too
for (let grew = true; grew;) { grew = false; for (const [n, t] of src) if (!shellComps.has(n) && [...shellComps].some(c => new RegExp(`from '@/components/${c}'`).test(t))) { shellComps.add(n); grew = true; } }
// every page, one by one (v20.2: /kundli is a shell page while /kundli/saved is an app page, so a folder is no longer one answer)
const pages = walk(APP).filter(f => /\/page\.(jsx|js|tsx)$/.test(f) && !f.includes('/api/'));
for (const f of pages) {
  const dir = path.dirname(f);
  const route = '/' + path.relative(APP, dir).split(path.sep).filter(Boolean).map(s => (/^\[.+\]$/.test(s) ? 'x' : s)).join('/');
  const local = fs.readdirSync(dir).filter(n => /\.(jsx?|tsx?)$/.test(n) && !/^layout\./.test(n)).map(n => fs.readFileSync(path.join(dir, n), 'utf8')).join('\n');
  if (/\bredirect\(/.test(local) && !/return\s*[(<]/.test(local)) continue;   // a page that only redirects draws nothing
  const usesShell = /<PublicShell[\s>]/.test(local) || [...shellComps].some(c => new RegExp(`from '@/components/${c}'`).test(local));
  const listed = isShellPath(route === '/' ? '/' : route);
  if (usesShell && !listed) fail(`${route} draws the public shell but is not in SHELL_PREFIXES / SHELL_EXACT (it would get a second header)`);
  if (!usesShell && listed) fail(`${route} is listed as a shell page but does not draw the public shell (it would get no header)`);
}
for (const p of SHELL_PREFIXES) if (!fs.existsSync(path.join(APP, p.slice(1)))) fail(`SHELL_PREFIXES lists a missing route: ${p}`);
for (const p of SHELL_EXACT) if (!routeExists(p)) fail(`SHELL_EXACT lists a missing route: ${p}`);
const root = fs.readFileSync(path.join(APP, 'page.jsx'), 'utf8');
if (!/<PublicShell/.test(root)) fail('home page does not draw the public shell');

// redirects: every destination must be a real page, and no redirect source may be a page that is still live
const cfg = fs.readFileSync('next.config.js', 'utf8');
for (const m of cfg.matchAll(/source: '([^']+)'(?:, has: \[[^\]]*\])?, destination: '([^']+)'/g)) {
  const [, src, dest] = m;
  const d = dest.replace(/\/:[a-z*]+\*?/g, '/x').replace(/:path\*/g, 'x');
  if (!dest.includes(':') && !routeExists(dest)) fail(`redirect ${src} -> ${dest}: destination is not a page`);
  if (!src.includes(':') && !/has:/.test(m[0]) && routeExists(src)) fail(`redirect ${src} -> ${dest}: the source is still a live page (the redirect would hide it)`);
}
console.log(bad ? `\n${bad} problem(s)` : `nav OK: ${hrefs.size} links checked, ${pages.length} pages matched against the shell lists`);
process.exit(bad ? 1 : 0);
