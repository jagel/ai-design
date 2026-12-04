// The automated part of docs/theme-standard.md. Every theme in tokens.json must pass.
//   node scripts/theme-standard.mjs     → prints violations (exit 1 if any)
//   import { checkStandard } from './theme-standard.mjs'
// Key parity and the page values are checked by check-values.mjs; contrast by contrast.mjs
// (used here). Component rules (outlined primary, focus ring, states, disabled) are checked
// with the components in Phase 2.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse, rgb, toGamut } from 'culori';
import { checkContrast, describe } from './contrast.mjs';

export const MODES = ['dark', 'light'];
export const HEADINGS = ['h1', 'h2', 'h3', 'h4', 'title'];
export const MAX_HEADING_WEIGHT = 500;

const knownFailures = JSON.parse(
  readFileSync(new URL('../contrast-known-failures.json', import.meta.url), 'utf8'),
).failures;
const known = (r) => knownFailures.some((k) => k.theme === r.theme && k.fg === r.fg && k.bg === r.bg);

/** Opaque pure black or pure white, after mapping into sRGB and rounding to 8 bits. */
function pureBlackOrWhite(css) {
  const c = parse(css);
  if (!c || (c.alpha ?? 1) < 1) return null;
  const { r, g, b } = rgb(toGamut('rgb')(c));
  const bytes = [r, g, b].map((v) => Math.round(v * 255));
  if (bytes.every((v) => v === 0)) return 'pure black';
  if (bytes.every((v) => v === 255)) return 'pure white';
  return null;
}

/** All violations, as readable strings. Empty = every theme meets the standard. */
export function checkStandard(tokens) {
  const v = [];
  const families = Object.keys(tokens.family ?? {});
  const themes = Object.keys(tokens.theme ?? {});

  // Every family has a dark and a light theme; every theme belongs to a family.
  for (const fam of families)
    for (const mode of MODES)
      if (!themes.includes(`${fam}-${mode}`)) v.push(`family ${fam}: missing theme ${fam}-${mode}`);
  for (const t of themes) {
    const mode = t.slice(t.lastIndexOf('-') + 1);
    if (!MODES.includes(mode)) v.push(`theme ${t}: name must end in -dark or -light`);
    if (!families.includes(t.slice(0, t.lastIndexOf('-')))) v.push(`theme ${t}: no family`);
  }

  // Headings weigh 500 or less.
  for (const fam of families)
    for (const h of HEADINGS) {
      const w = tokens.family[fam].text?.[h]?.$value?.fontWeight;
      if (w === undefined) v.push(`family ${fam}: text.${h} missing`);
      else if (w > MAX_HEADING_WEIGHT) v.push(`family ${fam}: text.${h} weighs ${w} (max ${MAX_HEADING_WEIGHT})`);
    }

  // No pure black or white colors (shadows may use translucent black for ambient darkness).
  for (const t of themes)
    for (const [key, tok] of Object.entries(tokens.theme[t].color ?? {})) {
      if (key.startsWith('$')) continue;
      const bad = pureBlackOrWhite(tok.$value);
      if (bad) v.push(`theme ${t}: color.${key} is ${bad} (${tok.$value})`);
    }

  // WCAG AA contrast, except pairs listed in contrast-known-failures.json (waiting for a decision).
  for (const r of checkContrast(tokens)) if (!r.pass && !known(r)) v.push(`contrast: ${describe(r)}`);

  return v;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const tokens = JSON.parse(readFileSync(new URL('../tokens.json', import.meta.url), 'utf8'));
  const violations = checkStandard(tokens);
  if (violations.length) {
    console.error(`theme standard: ${violations.length} violation(s)\n- ` + violations.join('\n- '));
    process.exit(1);
  }
  console.log(`theme standard: OK (${Object.keys(tokens.theme).join(', ')})`);
}
