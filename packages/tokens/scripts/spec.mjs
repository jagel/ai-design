// What tokens.json must contain, built from the guideline pages (extract.mjs) plus the few
// values the pages don't have, which are DERIVED and listed below. check-values.mjs and
// naming-doc.mjs both use this, so the checks and the naming map can't drift apart.
import { extract } from './extract.mjs';

export const FAMILIES = ['jagel'];
export const MODES = ['dark', 'light'];

/** Shared by every theme. From the transitions on the page. */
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
    const shadow = { sm: vars['shadow-sm'], md: vars['shadow-md'], lg: vars['shadow-lg'] };
    delete vars['shadow-sm'];
    delete vars['shadow-md'];
    delete vars['shadow-lg'];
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
