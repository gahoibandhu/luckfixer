// node scripts/validate-hanuman-prashnavali.mjs
import { readFileSync } from 'node:fs';
const d = JSON.parse(readFileSync(new URL('../data/hanuman-prashnavali.json', import.meta.url), 'utf8'));
const errs = [];
const ns = d.answers.map((a) => a.n);
if (d.answers.length !== 49) errs.push(`expected 49 answers, found ${d.answers.length}`);
for (let i = 1; i <= 49; i++) if (!ns.includes(i)) errs.push(`missing answer ${i}`);
if (new Set(ns).size !== ns.length) errs.push('duplicate answer numbers');
for (const a of d.answers) {
  if (!a.hi || !a.en) errs.push(`answer ${a.n}: missing hi/en text`);
  if (!d.outcomes[a.outcome]) errs.push(`answer ${a.n}: unknown outcome ${a.outcome}`);
  if (!!a.upay_hi !== !!a.upay_en) errs.push(`answer ${a.n}: upay_hi/upay_en must come together`);
}
const sizes = d.layout.rows.map((r) => r.length);
if (JSON.stringify(sizes) !== JSON.stringify([1, 3, 5, 7, 9, 11, 13])) errs.push(`row sizes ${sizes}`);
const flat = d.layout.rows.flat().sort((x, y) => x - y);
if (flat.length !== 49 || flat.some((v, i) => v !== i + 1)) errs.push('layout is not a permutation of 1..49');
if (d.invocation.steps.length !== 2) errs.push('invocation needs 2 steps');
for (const a of d.answers) {
  if (!d.categories[a.category]) errs.push(`answer ${a.n}: unknown category ${a.category}`);
  if (!d.chaupais[a.chaupai]) errs.push(`answer ${a.n}: unknown chaupai ${a.chaupai}`);
  for (const k of ['title_hi', 'title_en', 'detail_hi', 'detail_en']) if (!a[k]) errs.push(`answer ${a.n}: missing ${k}`);
}
for (const [k, c] of Object.entries(d.categories)) if (!c.hi || !c.en || c.guidance_hi.length === 0 || c.guidance_hi.length !== c.guidance_en.length) errs.push(`category ${k}: incomplete`);
for (const [k, c] of Object.entries(d.chaupais)) if (!c.text || !c.meaning_hi || !c.meaning_en) errs.push(`chaupai ${k}: incomplete`);
if (errs.length) { console.error('FAIL\n' + errs.join('\n')); process.exit(1); }
console.log('OK: 49 answers, triangle rows', sizes.join('+'), '= 49 cells, invocation steps', d.invocation.steps.map((s) => s.count).join('/'));
