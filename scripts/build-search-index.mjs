// scripts/build-search-index.mjs — writes public/search-index.json for the header search (titles + search words only; full text stays on /search).
// Run: npm run build:search   (it also runs before `next build`; if it fails the committed file is kept, see package.json).
import fs from 'node:fs';
import path from 'node:path';
import { buildRegistry } from '@/lib/search-registry';

const items = buildRegistry();
const byType = {};
for (const i of items) byType[i.t] = (byType[i.t] || 0) + 1;
const out = path.resolve('public/search-index.json');
fs.writeFileSync(out, JSON.stringify({ v: 1, n: items.length, items }));
const kb = (fs.statSync(out).size / 1024).toFixed(1);
console.log(`search-index.json: ${items.length} entries, ${kb} KB raw`, JSON.stringify(byType));
