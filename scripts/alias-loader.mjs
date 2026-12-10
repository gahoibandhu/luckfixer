// scripts/alias-loader.mjs — lets plain Node load the project's own modules the way Next does: '@/…' paths, extension-less imports, JSON.
// Used only by the build/validate scripts: node --import ./scripts/register-alias.mjs scripts/….mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TRY = ['', '.js', '.mjs', '.json', '.jsx', '/index.js'];
const file = (p) => { for (const e of TRY) { try { if (fs.statSync(p + e).isFile()) return p + e; } catch { /* next */ } } return null; };

export async function resolve(spec, ctx, next) {
  let base = null;
  if (spec.startsWith('@/')) base = path.join(root, spec.slice(2));
  else if ((spec.startsWith('./') || spec.startsWith('../')) && ctx.parentURL?.startsWith('file:')) base = path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), spec);
  if (base) { const f = file(base); if (f) return { url: pathToFileURL(f).href, shortCircuit: true }; }
  return next(spec, ctx);
}

export async function load(url, ctx, next) {
  if (url.startsWith('file:') && !url.includes('/node_modules/')) {
    const f = fileURLToPath(url);
    if (f.startsWith(root)) {
      if (f.endsWith('.json')) return { format: 'module', source: `export default ${fs.readFileSync(f, 'utf8')};`, shortCircuit: true };
      if (f.endsWith('.js') || f.endsWith('.jsx')) return { format: 'module', source: fs.readFileSync(f, 'utf8'), shortCircuit: true };
    }
  }
  return next(url, ctx);
}
