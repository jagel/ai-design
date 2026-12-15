// WCAG contrast check for every theme in tokens.json.
//   node scripts/contrast.mjs        → prints every pair and its ratio
//   import { checkContrast } from './contrast.mjs'
// Text pairs need 4.5:1 (WCAG AA); accent/ground pairs need 3:1. Colors with transparency are
// composited over the ground first. oklch() colors are mapped into the sRGB gamut.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse, rgb, toGamut, wcagContrast } from 'culori';

const TEXT = 4.5;
const ACCENT = 3;
const ROLES = ['primary', 'secondary', 'warning', 'error', 'focus'];

/** The pairs to check: [foreground, background, minimum ratio, kind]. */
export function pairs() {
  const list = [];
  for (const fg of ['text', 'muted', 'subtle'])
    for (const bg of ['bg', 'surface', 'surface-2']) list.push([fg, bg, TEXT, 'text']);
  for (const role of ROLES) for (const bg of ['bg', 'surface']) list.push([`${role}-text`, bg, TEXT, 'accent text']);
  for (const role of ROLES) list.push([`on-${role}`, role, TEXT, 'text on color']);
  for (const role of ROLES) list.push([role, 'bg', ACCENT, 'accent on ground']);
  return list;
}

const toRgb = (css, what) => {
  const c = parse(css);
  if (!c) throw new Error(`can't parse color ${what}: ${css}`);
  return toGamut('rgb')(c);
};

/** Composite a possibly transparent color over an opaque one. */
function over(fg, bg) {
  const a = fg.alpha ?? 1;
  const f = rgb(fg);
  const b = rgb(bg);
  return { mode: 'rgb', r: f.r * a + b.r * (1 - a), g: f.g * a + b.g * (1 - a), b: f.b * a + b.b * (1 - a) };
}

/** Every pair in every theme: [{ theme, fg, bg, ratio, min, kind, pass }]. */
export function checkContrast(tokens) {
  const results = [];
  for (const [theme, t] of Object.entries(tokens.theme)) {
    const color = (k) => toRgb(t.color?.[k]?.$value, `${theme}.${k}`);
    for (const [fg, bg, min, kind] of pairs()) {
      const ground = color(bg);
      if ((ground.alpha ?? 1) < 1) throw new Error(`${theme}.${bg} is transparent; can't be a ground`);
      const ratio = wcagContrast(over(color(fg), ground), ground);
      results.push({ theme, fg, bg, ratio: Math.round(ratio * 100) / 100, min, kind, pass: ratio >= min });
    }
  }
  return results;
}

export const describe = (r) => `${r.theme}: ${r.fg} on ${r.bg} = ${r.ratio.toFixed(2)}:1 (needs ${r.min}:1, ${r.kind})`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const tokens = JSON.parse(readFileSync(new URL('../tokens.json', import.meta.url), 'utf8'));
  for (const r of checkContrast(tokens)) console.log(`${r.pass ? 'ok  ' : 'FAIL'} ${describe(r)}`);
}
