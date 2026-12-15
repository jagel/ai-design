// Checks tools/icons/mdi-phosphor.json: every MDI icon on the Jagel page has an entry, and every
// value is a real Phosphor icon name in @phosphor-icons/core.
//   node tools/icons/check.mjs
import { readFileSync } from 'node:fs';
import { icons } from '@phosphor-icons/core';

const root = new URL('../../', import.meta.url);
const page = readFileSync(new URL('design/Jagel UI Guidelines.dc.html', root), 'utf8');
const used = [...new Set(page.match(/mdi-[a-z0-9-]+/g))].filter((n) => n !== 'mdi-blank').sort();
const map = JSON.parse(readFileSync(new URL('mdi-phosphor.json', import.meta.url), 'utf8'));
const phosphor = new Set(icons.map((i) => i.name));

const problems = [
  ...used.filter((n) => !(n in map)).map((n) => `missing: ${n}`),
  ...Object.keys(map)
    .filter((n) => !used.includes(n))
    .map((n) => `not on the page: ${n}`),
  ...Object.entries(map)
    .filter(([, p]) => !phosphor.has(p))
    .map(([m, p]) => `not a Phosphor icon: ${m} -> ${p}`),
];
if (problems.length) {
  console.error(`mdi-phosphor: ${problems.length} problem(s)\n- ` + problems.join('\n- '));
  process.exit(1);
}
console.log(`mdi-phosphor: OK (${used.length} page icons, all mapped to Phosphor names)`);
