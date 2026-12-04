import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { checkStandard } from '../scripts/theme-standard.mjs';

const tokens = JSON.parse(readFileSync(new URL('../tokens.json', import.meta.url), 'utf8'));
const broken = (change: (t: typeof tokens) => void) => {
  const t = structuredClone(tokens);
  change(t);
  return checkStandard(t);
};

describe('theme standard (docs/theme-standard.md)', () => {
  it('every theme in tokens.json meets it', () => {
    expect(checkStandard(tokens)).toEqual([]);
  });

  it('rejects a family without a light theme', () => {
    expect(broken((t) => delete t.theme['jagel-light'])).toContain('family jagel: missing theme jagel-light');
  });

  it('rejects a theme without a family', () => {
    expect(broken((t) => (t.theme['nova-dark'] = structuredClone(t.theme['jagel-dark'])))).toContain(
      'theme nova-dark: no family',
    );
  });

  it('rejects headings heavier than 500', () => {
    expect(broken((t) => (t.family.jagel.text.h2.$value.fontWeight = 600))).toContain(
      'family jagel: text.h2 weighs 600 (max 500)',
    );
  });

  it('rejects pure black and pure white colors', () => {
    const v = broken((t) => {
      t.theme['jagel-dark'].color.bg.$value = '#000000';
      t.theme['jagel-light'].color.surface.$value = 'oklch(1 0 0)';
    });
    expect(v).toContain('theme jagel-dark: color.bg is pure black (#000000)');
    expect(v).toContain('theme jagel-light: color.surface is pure white (oklch(1 0 0))');
  });

  it('allows translucent black (ambient shadows and scrims)', () => {
    expect(broken((t) => (t.theme['jagel-dark'].color.scrim.$value = 'rgba(0,0,0,.6)'))).toEqual([]);
  });

  it('rejects a contrast failure that is not a known, pending one', () => {
    expect(broken((t) => (t.theme['jagel-light'].color.subtle.$value = 'oklch(.75 .02 280)'))).toContainEqual(
      expect.stringMatching(/^contrast: jagel-light: subtle on bg = \d\.\d\d:1 \(needs 4\.5:1, text\)$/),
    );
  });
});
