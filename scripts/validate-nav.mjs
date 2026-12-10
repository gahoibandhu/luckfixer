// scripts/validate-nav.mjs — checks lib/nav.js against the real routes. Run: npm run validate:nav
//  1. every href in the menus, pages, footer and tabs is a real page;
//  2. SHELL_PREFIXES matches the pages that really draw the public shell (so no page gets two headers or none).
import fs from 'node:fs';
import path from 'node:path';
import { MENUS, PAGES, FOOTER, TABS, ALL_ITEMS, SHELL_PREFIXES, isShellPath } from '@/lib/nav';

import { APP, hasPage, routeExists } from './routes.mjs';

let bad = 0;
const fail = (m) => { bad++; console.log('✗', m); };

const hrefs = new Set([...ALL_ITEMS.map(i => i.href), ...FOOTER.flatMap(c => c.hrefs), ...TABS.filter(t => t.href).map(t => t.href)]);
for (const h of hrefs) if (!routeExists(h)) fail(`nav link has no page: ${h}`);
for (const c of FOOTER) for (const h of c.hrefs) if (!ALL_ITEMS.some(i => i.href === h)) fail(`footer link not in MENUS/PAGES: ${h}`);

// which components draw <PublicShell> (directly)
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const comps = walk('components').filter(f => /\.jsx?$/.test(f));
const shellComps = new Set(comps.filter(f => /<PublicShell[\s>]/.test(fs.readFileSync(f, 'utf8'))).map(f => path.basename(f).replace(/\.jsx?$/, '')));
const top = fs.readdirSync(APP, { withFileTypes: true }).filter(e => e.isDirectory() && e.name !== 'api' && hasPageDeep(path.join(APP, e.name)));
function hasPageDeep(d) { return walk(d).some(f => /\/page\.(jsx|js|tsx)$/.test(f)); }
for (const e of top) {
  const files = walk(path.join(APP, e.name)).filter(f => /\.(jsx?|tsx?)$/.test(f));
  const src = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
  const usesShell = /<PublicShell[\s>]/.test(src) || [...shellComps].some(c => new RegExp(`from '@/components/${c}'`).test(src));
  const listed = isShellPath('/' + e.name);
  if (usesShell && !listed) fail(`/${e.name} draws the public shell but is not in SHELL_PREFIXES (it would get a second header)`);
  if (!usesShell && listed) fail(`/${e.name} is in SHELL_PREFIXES but does not draw the public shell (it would get no header)`);
}
for (const p of SHELL_PREFIXES) if (!fs.existsSync(path.join(APP, p.slice(1)))) fail(`SHELL_PREFIXES lists a missing route: ${p}`);
const root = fs.readFileSync(path.join(APP, 'page.jsx'), 'utf8');
if (!/<PublicShell/.test(root)) fail('home page does not draw the public shell');

console.log(bad ? `\n${bad} problem(s)` : `nav OK: ${hrefs.size} links checked, ${top.length} route groups matched against SHELL_PREFIXES`);
process.exit(bad ? 1 : 0);
