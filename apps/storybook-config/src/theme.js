import { defaultTheme, themes, values } from '@jagel/ui-tokens';
import { create } from 'storybook/theming';

export { defaultTheme, themes };

/** Messages between the docs site and the Storybooks it embeds (see manager.js). */
export const ASK = 'jgl:theme?';
export const TELL = 'jgl:theme';

/** @param {unknown} v @returns {v is import('@jagel/ui-tokens').Theme} */
export const isTheme = (v) => typeof v === 'string' && /** @type {readonly string[]} */ (themes).includes(v);

// Storybook's theming can't parse oklch(), so the browser converts the token values to rgb first.
/** @type {CanvasRenderingContext2D | null | undefined} */
let ctx;
/** @param {string} color */
function rgb(color) {
  ctx ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', {
    willReadFrequently: true,
  });
  if (!ctx) return color;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `rgb(${r}, ${g}, ${b})`;
}

/** @type {Map<string, import('storybook/theming').ThemeVars>} */
const cache = new Map();

/**
 * Storybook's own look (sidebar, toolbar, docs pages) in a Jagel theme, from the tokens.
 * @param {import('@jagel/ui-tokens').Theme} theme
 */
export function storybookTheme(theme) {
  const cached = cache.get(theme);
  if (cached) return cached;
  const v = /** @type {Record<string, string>} */ (values[theme]);
  const color = (/** @type {string} */ name) => rgb(v[`--jgl-${name}`]);
  const made = create({
    base: theme.endsWith('-light') ? 'light' : 'dark',
    brandTitle: 'Jagel-UI',
    brandUrl: './',
    fontBase: v['--jgl-font-sans'],
    fontCode: v['--jgl-font-mono'],
    colorPrimary: color('primary'),
    colorSecondary: color('primary'),
    appBg: color('surface'),
    appContentBg: color('bg'),
    appPreviewBg: color('bg'),
    appBorderColor: color('border'),
    appBorderRadius: parseInt(v['--jgl-radius-md'], 10),
    textColor: color('text'),
    textInverseColor: color('bg'),
    textMutedColor: color('muted'),
    barTextColor: color('muted'),
    barHoverColor: color('primary-text'),
    barSelectedColor: color('primary-text'),
    barBg: color('surface'),
    buttonBg: color('surface-2'),
    buttonBorder: color('border'),
    booleanBg: color('surface-2'),
    booleanSelectedBg: color('surface-3'),
    inputBg: color('surface'),
    inputBorder: color('border-strong'),
    inputTextColor: color('text'),
    inputBorderRadius: parseInt(v['--jgl-radius-sm'], 10),
  });
  cache.set(theme, made);
  return made;
}
