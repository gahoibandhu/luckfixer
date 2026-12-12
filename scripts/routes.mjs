// scripts/routes.mjs — does a URL path correspond to a page in /app? (shared by the validators)
import fs from 'node:fs';
import path from 'node:path';

export const APP = path.resolve('app');
export const hasPage = (d) => ['page.jsx', 'page.js', 'page.tsx'].some(f => fs.existsSync(path.join(d, f)));
export function routeExists(href) {
  const segs = href.split(/[?#]/)[0].split('/').filter(Boolean);
  let dir = APP;
  for (const s of segs) {
    const direct = path.join(dir, s);
    if (fs.existsSync(direct) && fs.statSync(direct).isDirectory()) { dir = direct; continue; }
    const dyn = fs.readdirSync(dir).find(n => /^\[[^\]]+\]$/.test(n) && fs.statSync(path.join(dir, n)).isDirectory());
    if (!dyn) return false;
    dir = path.join(dir, dyn);
  }
  return hasPage(dir);
}

