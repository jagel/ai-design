// Builds dist/ from tokens.json with Style Dictionary:
//   dist/tokens.css   base values and the default theme (jagel-dark) on :root, then one
//                     [data-theme="<name>"] block per theme with its family scales, colors and shadows
//   dist/tokens.scss  $jgl-* variables that point to the CSS variables, plus the theme list
//   dist/tokens.js    typed constants (themes, defaultTheme, cssVar, values) + dist/tokens.d.ts
// Usage: node scripts/build.mjs     (pnpm --filter @jagel/ui-tokens build)
//        import { buildTokens } from './build.mjs'   → { 'tokens.css': '…', … } without writing files
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import StyleDictionary from 'style-dictionary';

export const DEFAULT_THEME = 'jagel-dark';
const GENERIC_FONTS = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui', 'ui-monospace']);
const HEADER = 'Generated from tokens.json by @jagel/ui-tokens. Do not edit.';

/** CSS variable name for a token path (see docs/tokens-naming.md). */
export function cssName(path) {
  const [root, , group, key] = path;
  if (root === 'base') return `--jgl-${path[1]}-${path[2]}`; // base.duration.fast → --jgl-duration-fast
  if (root === 'theme' && group === 'color') return `--jgl-${key}`; // theme.x.color.bg → --jgl-bg
  return `--jgl-${group}-${key}`; // family.x.space.4, theme.x.shadow.md → --jgl-space-4, --jgl-shadow-md
}

const fontList = (fonts) => fonts.map((f) => (GENERIC_FONTS.has(f) ? f : `'${f}'`)).join(', ');
const aliasVar = (alias) => {
  const m = /^\{family\.[^.]+\.font\.([^}]+)\}$/.exec(alias);
  return m ? `var(--jgl-font-${m[1]})` : null;
};

/** [name, value] CSS declarations for one token (typography expands into several). */
function declarations(token) {
  const name = cssName(token.path);
  const v = token.$value;
  switch (token.$type) {
    case 'cubicBezier':
      return [[name, `cubic-bezier(${v.join(', ')})`]];
    case 'fontFamily':
      return [[name, fontList(v)]];
    case 'typography': {
      const family = aliasVar(token.original.$value.fontFamily) ?? fontList(v.fontFamily);
      return [
        [`${name}-font-family`, family],
        [`${name}-size`, v.fontSize],
        [`${name}-line-height`, String(v.lineHeight)],
        [`${name}-weight`, String(v.fontWeight)],
        [`${name}-letter-spacing`, v.letterSpacing],
        [`${name}-transform`, token.$extensions?.jgl?.textTransform ?? 'none'],
      ];
    }
    default:
      return [[name, String(v)]];
  }
}

/** Group the dictionary: base tokens, and for each theme the declarations of its family + theme. */
function collect(dictionary) {
  const base = [];
  const families = {};
  const themes = {};
  for (const t of dictionary.allTokens) {
    const [root, owner] = t.path;
    const decls = declarations(t);
    if (root === 'base') base.push(...decls);
    else if (root === 'family') (families[owner] ??= []).push(...decls);
    else if (root === 'theme') (themes[owner] ??= []).push(...decls);
  }
  const themeNames = Object.keys(themes);
  const blocks = Object.fromEntries(
    themeNames.map((name) => {
      const family = name.slice(0, name.lastIndexOf('-'));
      if (!families[family]) throw new Error(`theme ${name}: no family "${family}"`);
      return [name, [...families[family], ...themes[name]]];
    }),
  );
  if (!blocks[DEFAULT_THEME]) throw new Error(`default theme ${DEFAULT_THEME} missing`);
  return { base, themeNames, blocks };
}

const mode = (theme) => (theme.endsWith('-light') ? 'light' : 'dark');
const block = (selector, decls, scheme) =>
  `${selector} {\n` +
  (scheme ? `  color-scheme: ${scheme};\n` : '') +
  decls.map(([n, v]) => `  ${n}: ${v};`).join('\n') +
  '\n}\n';

StyleDictionary.registerFormat({
  name: 'jgl/css-themes',
  format: ({ dictionary }) => {
    const { base, themeNames, blocks } = collect(dictionary);
    const out = [`/* ${HEADER} */\n`];
    out.push(block(':root', [...base, ...blocks[DEFAULT_THEME]], mode(DEFAULT_THEME)));
    for (const name of themeNames) out.push(block(`[data-theme="${name}"]`, blocks[name], mode(name)));
    return out.join('\n');
  },
});

StyleDictionary.registerFormat({
  name: 'jgl/scss',
  format: ({ dictionary }) => {
    const { base, themeNames, blocks } = collect(dictionary);
    const names = [...new Set([...base, ...blocks[DEFAULT_THEME]].map(([n]) => n))];
    return (
      `// ${HEADER}\n// Each variable points to its CSS variable, so it follows data-theme. Load tokens.css too.\n\n` +
      names.map((n) => `$${n.slice(2)}: var(${n});`).join('\n') +
      `\n\n$jgl-themes: (${themeNames.join(', ')});\n$jgl-default-theme: ${DEFAULT_THEME};\n`
    );
  },
});

function jsData(dictionary) {
  const { base, themeNames, blocks } = collect(dictionary);
  const names = [...new Set([...base, ...blocks[DEFAULT_THEME]].map(([n]) => n))];
  const cssVar = Object.fromEntries(names.map((n) => [n.slice('--jgl-'.length), `var(${n})`]));
  const values = Object.fromEntries(themeNames.map((t) => [t, Object.fromEntries([...base, ...blocks[t]])]));
  return { themeNames, cssVar, values };
}

StyleDictionary.registerFormat({
  name: 'jgl/js',
  format: ({ dictionary }) => {
    const { themeNames, cssVar, values } = jsData(dictionary);
    return (
      `// ${HEADER}\n` +
      `export const themes = ${JSON.stringify(themeNames)};\n` +
      `export const defaultTheme = ${JSON.stringify(DEFAULT_THEME)};\n` +
      `/** \`var(--jgl-*)\` references, by name without the prefix: cssVar['space-4'] → 'var(--jgl-space-4)'. */\n` +
      `export const cssVar = ${JSON.stringify(cssVar, null, 2)};\n` +
      `/** The resolved value of every CSS variable, per theme. */\n` +
      `export const values = ${JSON.stringify(values, null, 2)};\n`
    );
  },
});

StyleDictionary.registerFormat({
  name: 'jgl/dts',
  format: ({ dictionary }) => {
    const { themeNames, cssVar } = jsData(dictionary);
    const names = Object.keys(cssVar);
    return (
      `// ${HEADER}\n` +
      `export type Theme = ${themeNames.map((t) => JSON.stringify(t)).join(' | ')};\n` +
      `export type TokenName =\n${names.map((n) => `  | ${JSON.stringify(n)}`).join('\n')};\n` +
      `export type CssVariable = \`--jgl-\${TokenName}\`;\n` +
      `export declare const themes: readonly Theme[];\n` +
      `export declare const defaultTheme: ${JSON.stringify(DEFAULT_THEME)};\n` +
      `export declare const cssVar: { readonly [K in TokenName]: \`var(--jgl-\${K})\` };\n` +
      `export declare const values: { readonly [T in Theme]: { readonly [V in CssVariable]: string } };\n`
    );
  },
});

// Unique Style Dictionary names (the full path). The CSS names come from cssName(), per theme block,
// so the same --jgl-bg in four themes is intended, not a collision.
StyleDictionary.registerTransform({
  name: 'jgl/name/path',
  type: 'name',
  transform: (token) => token.path.join('.'),
});

const FILES = [
  ['tokens.css', 'jgl/css-themes'],
  ['tokens.scss', 'jgl/scss'],
  ['tokens.js', 'jgl/js'],
  ['tokens.d.ts', 'jgl/dts'],
];

/** Build all outputs in memory: { 'tokens.css': string, … }. */
export async function buildTokens(
  tokens = JSON.parse(readFileSync(new URL('../tokens.json', import.meta.url), 'utf8')),
) {
  const sd = new StyleDictionary({
    tokens,
    usesDtcg: true,
    log: { verbosity: 'silent', warnings: 'error' },
    platforms: {
      jgl: { transforms: ['jgl/name/path'], files: FILES.map(([destination, format]) => ({ destination, format })) },
    },
  });
  const results = await sd.formatPlatform('jgl');
  return Object.fromEntries(results.map((r) => [r.destination, r.output]));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = await buildTokens();
  const dist = new URL('../dist/', import.meta.url);
  mkdirSync(dist, { recursive: true });
  for (const [file, content] of Object.entries(out)) writeFileSync(new URL(file, dist), content);
  console.log(
    `built ${Object.keys(out)
      .map((f) => 'dist/' + f)
      .join(', ')}`,
  );
}
