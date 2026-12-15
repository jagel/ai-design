// Extracts the design values from the Jagel guideline page in design/ (read-only).
// Usage: node scripts/extract.mjs            → prints JSON
//        import { extract } from './extract.mjs'
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const DESIGN = new URL('../../../design/', import.meta.url);
const read = (name) => readFileSync(new URL(`${name} UI Guidelines.dc.html`, DESIGN), 'utf8');

/** The CSS variables in the page's <helmet> style, for dark and light. */
function themeVars(html) {
  const block = (selector) => {
    const i = html.indexOf(selector + '{');
    if (i < 0) throw new Error(`theme block not found: ${selector}`);
    const body = html.slice(i + selector.length + 1, html.indexOf('}', i));
    const vars = {};
    // split on ";" that start a new "--name:" so values with commas or parens stay whole
    for (const m of body.matchAll(/--([a-z0-9-]+):(.*?)(?=;--|$)/g)) vars[m[1]] = m[2].trim();
    return vars;
  };
  return { dark: block(':root,[data-theme="dark"]'), light: block('[data-theme="light"]') };
}

/** An array literal assigned to `const NAME = [...]` in the page script (before any .map). */
function constArray(html, name) {
  const start = html.indexOf(`const ${name} = [`);
  if (start < 0) throw new Error(`const ${name} not found`);
  let i = html.indexOf('[', start);
  let depth = 0;
  let quote = null;
  for (let j = i; j < html.length; j++) {
    const c = html[j];
    if (quote) {
      if (c === '\\') j++;
      else if (c === quote) quote = null;
    } else if (c === "'" || c === '"' || c === '`') quote = c;
    else if (c === '[') depth++;
    else if (c === ']' && --depth === 0) return runInNewContext('(' + html.slice(i, j + 1) + ')', {});
  }
  throw new Error(`const ${name}: unbalanced brackets`);
}

/** Durations and easing curves used in transitions. */
function motion(html) {
  const durations = new Set();
  const easings = new Set();
  for (const [, decl] of html.matchAll(/transition:([^;"}]*)/g)) {
    for (const m of decl.matchAll(/(\d*\.\d+|\d+)s\b/g)) durations.add(Number(m[1]));
    for (const m of decl.matchAll(/cubic-bezier\([^)]*\)/g)) easings.add(m[0]);
  }
  return { durations: [...durations].sort((a, b) => a - b), easings: [...easings].sort() };
}

const px = (n) => `${n}px`;

/** The code-block text style: `font:12.5px/1.75 '<mono>',monospace` on <pre> blocks. */
function codeStyle(html, family) {
  const m = /<pre[^>]*style="[^"]*font:([\d.]+)px\/([\d.]+) /.exec(html);
  if (!m) throw new Error('code block style not found');
  return {
    fontFamily: family,
    fontSize: px(m[1]),
    fontWeight: 400,
    lineHeight: Number(m[2]),
    letterSpacing: '0',
    textTransform: 'none',
  };
}

function jagel() {
  const html = read('Jagel');
  const type = Object.fromEntries(
    constArray(html, 'TYPE').map(([, token, spec, size, weight, tracking, transform, family]) => {
      const lh = /\/\s*([\d.]+)/.exec(spec);
      return [
        token.replace(/^--jg-(text|font)-/, ''),
        {
          fontFamily: family ?? "'Inter',sans-serif",
          fontSize: size,
          fontWeight: weight,
          lineHeight: lh ? Number(lh[1]) : null,
          letterSpacing: tracking,
          textTransform: transform ?? 'none',
        },
      ];
    }),
  );
  const space = Object.fromEntries(
    constArray(html, 'SPACING').map(([token, v]) => [token.replace('--jg-space-', ''), px(v)]),
  );
  const radius = Object.fromEntries(
    constArray(html, 'RADII').map(([token, r]) => [token.replace('--jg-radius-', ''), r]),
  );
  const ctl = /CONTROL HEIGHTS<\/span>\s*<div[^>]*>(.*?)<\/div>/s.exec(html)[1];
  const nums = Object.fromEntries(
    [...ctl.matchAll(/<span>([a-z]+) (\d+)(?: \/ (\d+))?<\/span>/g)].map((m) => [m[1], m]),
  );
  const control = {
    sm: px(nums.sm[2]),
    md: px(nums.md[2]),
    lg: px(nums.lg[2]),
    field: px(nums.field[2]),
    navbar: px(nums.navbar[2]),
    'navbar-narrow': px(nums.navbar[3]),
  };
  type.code = codeStyle(html, type.mono.fontFamily);
  return {
    themes: themeVars(html),
    font: { sans: "'Inter',sans-serif", mono: type.mono.fontFamily },
    space,
    radius,
    control,
    text: type,
    motion: motion(html),
  };
}

export function extract() {
  return { jagel: jagel() };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.stdout.write(JSON.stringify(extract(), null, 2) + '\n');
}
