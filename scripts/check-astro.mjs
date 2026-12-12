// node scripts/check-astro.mjs
// Regression guard: compares the app's chart maths (lib/astro-facts.js) with Swiss Ephemeris reference values
// stored in scripts/fixtures/astro-reference.json — Lagna sign, every planet's sign, and the Manglik status.
// Run it before every deploy that touches lib/astro-facts.js, lib/manglik.js or lib/yogas.js.
// With EPHEMERIS_SERVICE_URL unset it tests the local fallback engine; with it set, it tests the live service.
import { execSync } from 'node:child_process';
import { readFileSync, rmSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = resolve(root, '.check-tmp');
mkdirSync(tmp, { recursive: true });
writeFileSync(resolve(tmp, 'entry.js'), `export { buildFactSheet } from '../lib/astro-facts.js';\nexport { analyseManglik } from '../lib/manglik.js';\n`);
try {
  execSync(`npx --yes esbuild "${resolve(tmp, 'entry.js')}" --bundle --platform=node --format=esm --external:astronomy-engine --outfile="${resolve(tmp, 'bundle.mjs')}" --log-level=error`, { cwd: root, stdio: 'inherit' });
  const { buildFactSheet, analyseManglik } = await import(pathToFileURL(resolve(tmp, 'bundle.mjs')).href);
  const { cases } = JSON.parse(readFileSync(resolve(root, 'scripts/fixtures/astro-reference.json'), 'utf8'));
  const S = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
  let bad = 0, engine = '';
  for (const c of cases) {
    const f = await buildFactSheet(c.dob, c.time, c.lat, c.lng, 'lahiri');
    engine = f.engineUsed || engine;
    const problems = [];
    if (f.lagna.sign !== c.lagna) problems.push(`lagna ${f.lagna.sign} != ${c.lagna}`);
    for (const [name, sign] of Object.entries(c.signs)) {
      const p = f.planets.find(x => x.name === name);
      if (!p || p.sign !== sign) problems.push(`${name} ${p?.sign} != ${sign}`);
    }
    const want = analyseManglik(Object.entries(c.signs).map(([name, sign]) => ({ name, sign })), c.lagna)?.status;
    const got = analyseManglik(f.planets, f.lagna.sign)?.status;
    if (want !== got) problems.push(`manglik ${got} != ${want}`);
    if (problems.length) { bad++; console.log('FAIL', c.dob, c.time, problems.join(' | ')); }
  }
  console.log(`${cases.length - bad}/${cases.length} charts match Swiss Ephemeris (engine: ${engine || 'n/a'})`);
  process.exitCode = bad ? 1 : 0;
} finally { rmSync(tmp, { recursive: true, force: true }); }
