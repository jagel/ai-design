// Checks tokens.json against the guideline pages (through spec.mjs). Fails on any difference.
//   node scripts/check-values.mjs [file]     (pnpm --filter @jagel/ui-tokens check-values)
// Checks: every value matches the page (or the listed derived value); derived values, and only
// those, carry $extensions.jgl.derived; every token has a $type (its own or its group's); all
// families and all themes have the same keys; aliases resolve.
import { readFileSync } from 'node:fs';
import { BASE, DERIVED, MODES, expected } from './spec.mjs';
import { extract } from './extract.mjs';

const file = process.argv[2] ?? new URL('../tokens.json', import.meta.url);
const tokens = JSON.parse(readFileSync(file, 'utf8'));
const errors = [];
const fail = (msg) => errors.push(msg);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** Walk a DTCG tree: calls fn(path, token, inheritedType) for every token (an object with $value). */
function walk(node, fn, path = [], type = undefined) {
  const t = node.$type ?? type;
  if ('$value' in node) return fn(path, node, t);
  for (const [k, v] of Object.entries(node)) if (!k.startsWith('$')) walk(v, fn, [...path, k], t);
}

/** Resolve "{a.b.c}" aliases against the whole file. */
function resolve(value) {
  if (typeof value === 'string' && /^\{[^}]+\}$/.test(value)) {
    const target = value
      .slice(1, -1)
      .split('.')
      .reduce((n, k) => n?.[k], tokens);
    if (!target || !('$value' in target)) return (fail(`alias doesn't resolve: ${value}`), undefined);
    return resolve(target.$value);
  }
  if (value && typeof value === 'object' && !Array.isArray(value))
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v)]));
  return value;
}

const fontList = (css) => css.split(',').map((f) => f.trim().replace(/^'|'$/g, ''));

// 1. Every token has a type
walk(tokens, (path, _t, type) => {
  if (!type) fail(`no $type: ${path.join('.')}`);
});

// 2. Base
for (const [group, values] of Object.entries(BASE))
  for (const [key, v] of Object.entries(values)) {
    const got = tokens.base?.[group]?.[key]?.$value;
    if (!same(got, v)) fail(`base.${group}.${key}: expected ${JSON.stringify(v)}, got ${JSON.stringify(got)}`);
  }

// 3. Families and themes
const source = extract();
const families = Object.keys(tokens.family ?? {});
const themesInFile = Object.keys(tokens.theme ?? {});
for (const fam of families) {
  if (!DERIVED[fam]) {
    fail(`unknown family: ${fam}`);
    continue;
  }
  const exp = expected(fam, source);
  const f = tokens.family[fam];
  const derivedPaths = new Set(Object.keys(DERIVED[fam]).filter((p) => !p.startsWith('shadow.')));

  for (const [key, css] of Object.entries(exp.family.font))
    if (!same(f.font?.[key]?.$value, fontList(css)))
      fail(
        `family.${fam}.font.${key}: expected ${JSON.stringify(fontList(css))}, got ${JSON.stringify(f.font?.[key]?.$value)}`,
      );
  for (const group of ['space', 'radius', 'control'])
    for (const [key, v] of Object.entries(exp.family[group])) {
      const tok = f[group]?.[key];
      if (tok?.$value !== v) fail(`family.${fam}.${group}.${key}: expected ${v}, got ${tok?.$value}`);
    }
  for (const [key, e] of Object.entries(exp.family.text)) {
    const tok = f.text?.[key];
    if (!tok) {
      fail(`family.${fam}.text.${key}: missing`);
      continue;
    }
    const got = resolve(tok.$value);
    const want = {
      fontFamily: fontList(exp.family.font[e.fontFamily]),
      fontSize: e.fontSize,
      fontWeight: e.fontWeight,
      lineHeight: e.lineHeight,
      letterSpacing: e.letterSpacing,
    };
    if (!same(got, want))
      fail(`family.${fam}.text.${key}: expected ${JSON.stringify(want)}, got ${JSON.stringify(got)}`);
    const tt = tok.$extensions?.jgl?.textTransform ?? 'none';
    if (tt !== e.textTransform) fail(`family.${fam}.text.${key}: textTransform expected ${e.textTransform}, got ${tt}`);
  }
  // derived marks: exactly the listed paths (a partial path like text.mono.lineHeight marks text.mono)
  walk(f, (path, tok) => {
    const p = path.join('.');
    const listed = [...derivedPaths].some((d) => d === p || d.startsWith(p + '.'));
    const marked = Boolean(tok.$extensions?.jgl?.derived);
    if (listed && !marked) fail(`family.${fam}.${p}: derived value must be marked $extensions.jgl.derived`);
    if (!listed && marked) fail(`family.${fam}.${p}: marked derived but it comes from the page`);
  });

  for (const mode of MODES) {
    const name = `${fam}-${mode}`;
    const t = tokens.theme?.[name];
    if (!t) {
      fail(`theme ${name}: missing (family ${fam} exists)`);
      continue;
    }
    const want = exp.themes[name];
    for (const [key, v] of Object.entries(want.color))
      if (t.color?.[key]?.$value !== v)
        fail(`theme.${name}.color.${key}: expected ${v}, got ${t.color?.[key]?.$value}`);
    for (const [key, v] of Object.entries(want.shadow)) {
      const tok = t.shadow?.[key];
      if (tok?.$value !== v) fail(`theme.${name}.shadow.${key}: expected ${v}, got ${tok?.$value}`);
      const listed = Boolean(DERIVED[fam][`shadow.${key}`]?.value);
      const marked = Boolean(tok?.$extensions?.jgl?.derived);
      if (listed !== marked) fail(`theme.${name}.shadow.${key}: derived mark ${marked ? 'not expected' : 'missing'}`);
    }
    for (const group of ['color', 'shadow'])
      for (const key of Object.keys(t[group] ?? {}).filter((k) => !k.startsWith('$')))
        if (!(key in want[group])) fail(`theme.${name}.${group}.${key}: not on the page`);
  }
}
for (const name of themesInFile)
  if (!families.some((f) => name.startsWith(f + '-'))) fail(`theme ${name}: no matching family`);

// 4. Same keys everywhere
const keysOf = (node) => {
  const out = [];
  walk(node, (path) => out.push(path.join('.')));
  return out.sort().join(' ');
};
const famKeys = families.map((f) => keysOf(tokens.family[f]));
if (new Set(famKeys).size > 1) fail(`families don't have the same keys: ${families.join(', ')}`);
const themeKeys = themesInFile.map((t) => keysOf(tokens.theme[t]));
if (new Set(themeKeys).size > 1) fail(`themes don't have the same keys: ${themesInFile.join(', ')}`);

if (errors.length) {
  console.error(`check-values: ${errors.length} problem(s)\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`check-values: OK (families: ${families.join(', ')}; themes: ${themesInFile.join(', ')})`);
