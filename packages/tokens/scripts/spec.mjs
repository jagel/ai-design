// What tokens.json must contain, built from the guideline pages (extract.mjs) plus the few
// values the pages don't have, which are DERIVED and listed below. check-values.mjs and
// naming-doc.mjs both use this, so the checks and the naming map can't drift apart.
import { extract } from './extract.mjs';

export const FAMILIES = ['jagel', 'halo'];
export const MODES = ['dark', 'light'];

/** Shared by every theme. From the transitions on both pages (identical). */
export const BASE = {
  duration: { fast: '150ms', base: '200ms', slow: '300ms' },
  easing: { standard: [0.2, 0, 0, 1], ease: [0.25, 0.1, 0.25, 1] },
};

/** Values the pages don't provide. Each one is marked `derived` in tokens.json. */
export const DERIVED = {
  jagel: {
    'text.overline.lineHeight': { value: 1.2, why: 'The page sets no line-height (CSS "normal", about 1.2)' },
    'text.mono.lineHeight': { value: 1.5, why: 'The page sets no line-height for inline code; same as small text' },
  },
  halo: {
    'space.16': { value: '64px', why: "Halo's scale stops at 48; 16 × 4px, following its 4px scale" },
    'text.h3': {
      value: { fontSize: '22px', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-.015em' },
      why: "Halo shows no h3; h2 × 0.78, Jagel's h3/h2 ratio",
    },
    'text.h4': {
      value: { fontSize: '18px', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-.01em' },
      why: "Halo shows no h4; h2 × 0.63, Jagel's h4/h2 ratio",
    },
    'text.overline.lineHeight': { value: 1.2, why: 'The page sets no line-height (CSS "normal", about 1.2)' },
    'text.mono.lineHeight': { value: 1.5, why: 'The page sets no line-height for inline code; same as small text' },
    'shadow.sm': {
      value: { dark: '0 0 0 1px #2B2439', light: '0 0 0 1px #E6E1F0' },
      why: "Halo has one --shadow (decision: derive three). sm = a hairline in Halo's --border color, which is what Halo cards use",
    },
    'shadow.md': {
      value: {
        dark: '0 0 0 1px #2B2439,0 6px 18px rgba(0,0,0,.45)',
        light: '0 0 0 1px #E6E1F0,0 6px 18px rgba(45,20,90,.09)',
      },
      why: "Jagel's md geometry with Halo's shadow color, at Jagel's md/lg strength ratio. (lg is Halo's own --shadow, unchanged)",
    },
  },
};

const TEXT_KEYS = ['h1', 'h2', 'h3', 'h4', 'title', 'body', 'small', 'overline', 'mono', 'code'];

/** Expected values for one family: { family: {...}, themes: { '<family>-dark': {...}, ... } } (plain values). */
export function expected(familyName, source = extract()) {
  const src = source[familyName];
  const derived = DERIVED[familyName];
  const d = (path) => derived[path]?.value;

  const text = {};
  for (const key of TEXT_KEYS) {
    const t = src.text[key] ?? { fontFamily: src.font.sans, textTransform: 'none', ...d(`text.${key}`) };
    text[key] = {
      fontFamily: t.fontFamily === src.font.mono ? 'mono' : 'sans',
      fontSize: t.fontSize,
      fontWeight: t.fontWeight,
      lineHeight: t.lineHeight ?? d(`text.${key}.lineHeight`),
      letterSpacing: t.letterSpacing,
      textTransform: t.textTransform,
    };
  }
  const space = { ...src.space };
  if (d('space.16')) space['16'] = d('space.16');

  const family = { font: src.font, space, radius: src.radius, control: src.control, text };

  const themes = {};
  for (const mode of MODES) {
    const vars = { ...src.themes[mode] };
    let shadow;
    if (vars.shadow !== undefined) {
      shadow = { sm: d('shadow.sm')[mode], md: d('shadow.md')[mode], lg: vars.shadow };
      delete vars.shadow;
    } else {
      shadow = { sm: vars['shadow-sm'], md: vars['shadow-md'], lg: vars['shadow-lg'] };
      delete vars['shadow-sm'];
      delete vars['shadow-md'];
      delete vars['shadow-lg'];
    }
    themes[`${familyName}-${mode}`] = { color: vars, shadow };
  }
  return { family, themes };
}

/** Old page variable → new CSS variable, for the naming map. */
export function cssName(group, key) {
  if (group === 'color') return `--jgl-${key}`;
  if (group === 'font') return `--jgl-font-${key}`;
  return `--jgl-${group}-${key}`;
}
