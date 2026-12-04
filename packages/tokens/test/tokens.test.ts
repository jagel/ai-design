import { readFileSync } from 'node:fs';
import { describe as group, expect, it } from 'vitest';
import { buildTokens } from '../scripts/build.mjs';
import { checkContrast, describe } from '../scripts/contrast.mjs';

const tokens = JSON.parse(readFileSync(new URL('../tokens.json', import.meta.url), 'utf8'));
const known: { failures: { theme: string; fg: string; bg: string }[] } = JSON.parse(
  readFileSync(new URL('../contrast-known-failures.json', import.meta.url), 'utf8'),
);
const out = await buildTokens(tokens);
const css = out['tokens.css'];

/** { selector: [variable names] } for every block in tokens.css. */
function blocks(source: string): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  for (const m of source.matchAll(/^([:[][^{]*) \{\n([\s\S]*?)\n\}/gm))
    result[m[1]] = [...m[2].matchAll(/^\s+(--[\w-]+):/gm)].map((d) => d[1]);
  return result;
}

group('tokens.css', () => {
  it('matches the snapshot', () => {
    expect(css).toMatchSnapshot();
  });

  it('has :root plus one block per theme', () => {
    expect(Object.keys(blocks(css))).toEqual([
      ':root',
      '[data-theme="jagel-dark"]',
      '[data-theme="jagel-light"]',
      '[data-theme="halo-dark"]',
      '[data-theme="halo-light"]',
    ]);
  });

  it('only defines --jgl-* variables', () => {
    const names = Object.values(blocks(css)).flat();
    expect(names.length).toBeGreaterThan(0);
    expect(names.filter((n) => !n.startsWith('--jgl-'))).toEqual([]);
  });

  it('defines the same variables in every theme block', () => {
    const b = blocks(css);
    const themeVars = (sel: string) => [...b[sel]!].sort();
    const reference = themeVars('[data-theme="jagel-dark"]');
    for (const sel of Object.keys(b).filter((s) => s !== ':root')) expect(themeVars(sel), sel).toEqual(reference);
    // :root = base (motion) + the default theme
    expect(b[':root']!.filter((n) => !reference.includes(n)).every((n) => /^--jgl-(duration|easing)-/.test(n))).toBe(
      true,
    );
  });
});

group('tokens.js', () => {
  it('lists the four themes, jagel-dark first and default', () => {
    expect(out['tokens.js']).toContain('export const themes = ["jagel-dark","jagel-light","halo-dark","halo-light"];');
    expect(out['tokens.js']).toContain('export const defaultTheme = "jagel-dark";');
  });
});

group('contrast (WCAG)', () => {
  const results = checkContrast(tokens);
  const key = (r: { theme: string; fg: string; bg: string }) => `${r.theme}: ${r.fg} on ${r.bg}`;

  it('checks every pair in every theme', () => {
    expect(results.length).toBe(4 * 29);
  });

  it('has no failing pair except the known ones waiting for a decision', () => {
    const failing = results.filter((r) => !r.pass);
    const knownKeys = known.failures.map(key);
    const unexpected = failing.filter((r) => !knownKeys.includes(key(r))).map(describe);
    const nowPassing = knownKeys.filter((k) => !failing.some((r) => key(r) === k));
    expect(unexpected, 'new contrast failures').toEqual([]);
    expect(nowPassing, 'known failures that now pass: remove them from contrast-known-failures.json').toEqual([]);
  });

  it('fails with a clear message when a color gets worse', () => {
    const worse = structuredClone(tokens);
    worse.theme['jagel-dark'].color.muted.$value = '#5a5d70';
    const failing = checkContrast(worse).filter((r) => !r.pass && r.theme === 'jagel-dark');
    expect(failing.map(describe)).toContain('jagel-dark: muted on bg = 2.71:1 (needs 4.5:1, text)');
  });
});
