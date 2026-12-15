import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import stylelint from 'stylelint';
import { describe, expect, it } from 'vitest';
import { build, components } from '../scripts/build.mjs';

const require = createRequire(import.meta.url);
const tokens = readFileSync(require.resolve('@jagel/ui-tokens/tokens.css'), 'utf8');
const defined = new Set([...tokens.matchAll(/^\s+(--jgl-[\w-]+):/gm)].map((m) => m[1]));
const files = build();

describe('@jagel/ui-css build', () => {
  it('writes the bundle, foundations and one file per component', () => {
    expect(Object.keys(files)).toEqual(
      expect.arrayContaining(['jagel-ui.css', 'base.css', 'fonts.css', 'tokens.css', 'components/button.css']),
    );
    expect(components()).toContain('button.css');
  });

  it('bundles tokens first, then base, then every component', () => {
    const css = files['jagel-ui.css'];
    // each component's first rule, as written in its own file
    const firstRule = (c: string) => files[`components/${c}`].match(/^\.jgl-[\w-]+[^{]*\{/m)![0];
    const order = ['--jgl-bg:', 'body {', ...components().map(firstRule)];
    const at = order.map((s) => css.indexOf(s));
    expect(at.every((i) => i >= 0)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  it('uses only --jgl-* tokens that exist (and its own --_jgl-* private variables)', () => {
    for (const [name, css] of Object.entries(files)) {
      if (name === 'tokens.css') continue;
      const used = [...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]);
      const unknown = used.filter((v) => !v.startsWith('--_jgl-') && !defined.has(v));
      expect(unknown, name).toEqual([]);
    }
  });
});

describe('report.css', () => {
  it('keeps the report styles out of the bundle', () => {
    expect(files['report.css']).toContain('.jgl-report');
    expect(files['jagel-ui.css']).not.toContain('.jgl-report');
  });
});

describe('stylelint jgl rules', () => {
  const lint = async (code: string) =>
    (
      await stylelint.lint({ code, configFile: new URL('../stylelint.config.mjs', import.meta.url).pathname })
    ).results[0].warnings.map((w) => w.text);

  it('rejects a raw px value that equals a token', async () => {
    expect(await lint('.jgl-x { border-radius: 14px; }\n')).toContainEqual(
      expect.stringContaining('border-radius: 14px matches --jgl-radius-lg; use the token'),
    );
  });

  it('rejects raw colors and non-jgl classes', async () => {
    const w = await lint('.card { color: #fff; background: oklch(0.5 0.1 280); }\n');
    expect(w.some((t) => t.includes('Disallowed hex color'))).toBe(true);
    expect(w.some((t) => t.includes('oklch'))).toBe(true);
    expect(w.some((t) => t.includes('must start with jgl-'))).toBe(true);
  });

  it('allows px values that have no token', async () => {
    expect(await lint('.jgl-x { padding: 0 16px; border-radius: var(--jgl-radius-lg); }\n')).toEqual([]);
  });
});
