// Extracts the design values from the two guideline pages in design/ (read-only).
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

function halo() {
  const html = read('Halo');
  const section = html.slice(html.indexOf('<section id="type"'), html.indexOf('<section id="button"'));
  const mono = "'Geist Mono',monospace";
  const sans = "'Geist',sans-serif";
  // "Heading … 600 · 28/1.2" rows (letter-spacing from the sample span, if any)
  const rows = {};
  for (const m of section.matchAll(
    /<span style="([^"]*)">([^<]+)<\/span><span style="font:12px 'Geist Mono',monospace;color:var\(--subtle\)">([^<]+)<\/span>/g,
  )) {
    const [, style, label, spec] = m;
    const s = /(\d+) · (\d+)\/([\d.]+)/.exec(spec);
    if (!s) continue;
    rows[label.trim()] = {
      fontFamily: sans,
      fontSize: px(s[2]),
      fontWeight: Number(s[1]),
      lineHeight: Number(s[3]),
      letterSpacing: /letter-spacing:([^;]+)/.exec(style)?.[1] ?? '0',
      textTransform: 'none',
    };
  }
  const h1 = /<h1 style="font-size:(\d+)px;line-height:([\d.]+);font-weight:(\d+);letter-spacing:([^;"]+)/.exec(
    html.replace(/<h1 style="margin:0;/, '<h1 style="'),
  );
  const monoSize = /code\.mono<\/span><span[^>]*>Geist Mono · (\d+)/.exec(section)[1];
  const label = /font:500 (\d+)px 'Geist Mono',monospace;letter-spacing:([^;"]+)/.exec(html);
  const text = {
    h1: {
      fontFamily: sans,
      fontSize: px(h1[1]),
      fontWeight: Number(h1[3]),
      lineHeight: Number(h1[2]),
      letterSpacing: h1[4],
      textTransform: 'none',
    },
    h2: rows.Heading,
    title: rows.Title,
    body: rows['Body text'],
    small: rows['Caption, helper'],
    overline: {
      fontFamily: mono,
      fontSize: px(label[1]),
      fontWeight: 500,
      lineHeight: null,
      letterSpacing: label[2],
      textTransform: 'uppercase',
    },
    mono: {
      fontFamily: mono,
      fontSize: px(monoSize),
      fontWeight: 400,
      lineHeight: null,
      letterSpacing: '0',
      textTransform: 'none',
    },
  };
  text.code = codeStyle(html, mono);
  const prose = /Radius 8:.*?Spacing scale: ([\d, ]+)\./s.exec(section);
  const radii = [...prose[0].matchAll(/(\d+|full): /g)].map((m) => m[1]);
  const radius = { sm: px(radii[0]), md: px(radii[1]), lg: px(radii[2]), full: '999px' };
  const ctl = /Control heights: (\d+) \/ (\d+) \/ (\d+) \(sm \/ md \/ lg\), fields (\d+)/.exec(prose[0]);
  const scale = prose[1].split(',').map((n) => Number(n.trim()));
  const space = Object.fromEntries(scale.map((n) => [String(n / 4), px(n)]));
  const nav = html.slice(html.indexOf('WIDE · ≥ 768PX'));
  const wide = /<header style="[^"]*height:(\d+)px/.exec(nav)[1];
  const narrow = /<header data-pop="m" style="[^"]*height:(\d+)px/.exec(nav)[1];
  return {
    themes: themeVars(html),
    font: { sans, mono },
    space,
    radius,
    control: {
      sm: px(ctl[1]),
      md: px(ctl[2]),
      lg: px(ctl[3]),
      field: px(ctl[4]),
      navbar: px(wide),
      'navbar-narrow': px(narrow),
    },
    text,
    motion: motion(html),
  };
}

export function extract() {
  return { jagel: jagel(), halo: halo() };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.stdout.write(JSON.stringify(extract(), null, 2) + '\n');
}
