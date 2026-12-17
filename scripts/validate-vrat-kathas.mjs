// scripts/validate-vrat-kathas.mjs — checks data/vrat_katha_library.json against the owner's file. Run: npm run validate:kathas
//  · 51 kathas, unique slugs   · every katha has text   · NOTHING lost or altered: the facts + section headings + section texts, put back together, equal the owner's text for that katha (spaces and blank lines aside)
import fs from 'node:fs';

const src = fs.readFileSync('data/source/vrat_katha_sangrah.txt', 'utf8').replace(/\r/g, '');
const lib = JSON.parse(fs.readFileSync('data/vrat_katha_library.json', 'utf8'));
const SEP = '═'.repeat(60);
const marks = [...src.matchAll(new RegExp(`\\n${SEP}\\n(\\d+)\\. ([^\\n]+)\\n${SEP}\\n`, 'g'))].map(m => ({ no: +m[1], title: m[2].trim(), start: m.index, end: m.index + m[0].length }));
const norm = (s) => s.split('\n').map(l => l.trim()).filter(Boolean).join('\n');
let bad = 0; const fail = (m) => { bad++; console.log('✗', m); };

if (lib.items.length !== 51 || marks.length !== 51) fail(`expected 51 kathas, file has ${marks.length}, library has ${lib.items.length}`);
const slugs = new Set();
for (const it of lib.items) {
  if (slugs.has(it.slug)) fail(`duplicate slug ${it.slug}`); slugs.add(it.slug);
  const mk = marks.find(m => m.no === it.no); if (!mk) { fail(`katha ${it.no} not in the file`); continue; }
  if (mk.title !== it.title_hi) fail(`${it.no}: title differs`);
  const next = marks.find(m => m.no === it.no + 1);
  const body = src.slice(mk.end, next ? next.start : src.length);
  const rebuilt = [...Object.entries(it.facts).map(([k, v]) => `${k}: ${v}`), ...it.sections.flatMap(s => [s.h || '', s.text])].join('\n');
  if (norm(body) !== norm(rebuilt)) fail(`${it.no} ${it.title_hi}: the text differs from the owner's file`);
  const len = it.sections.reduce((n, s) => n + s.text.length, 0);
  if (len < 400) fail(`${it.no} ${it.title_hi}: very little text (${len} chars)`);
  if (!it.sections.some(s => /कथा/.test(s.h || '') || s.h === 'परिचय')) fail(`${it.no} ${it.title_hi}: no katha / introduction section found`);
}
console.log(bad ? `\n${bad} problem(s)` : `kathas OK: ${lib.items.length} kathas, text identical to the owner's file`);
process.exit(bad ? 1 : 0);
