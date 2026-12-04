# Task: write packages/tokens/README.md (story #17)

Create the file packages/tokens/README.md: a short README for app developers who install the package. Write plain, short sentences. Use ONLY the facts in this file. Invent nothing: no other import paths, no other variable names, no options or features that are not listed here.

IMPORTANT formatting rule: write every code example as an indented code block (each code line starts with 4 spaces). Do NOT use triple-backtick fences anywhere in the file.

## Facts

Package name: @jagel/ui-tokens. License: MIT. Install with pnpm (also works with npm):

    pnpm add @jagel/ui-tokens

What it is: the design tokens of Jagel-UI (colors, spacing, radius, control heights, type, shadows, motion) as CSS variables. Every variable starts with --jgl-. The source is tokens.json (W3C design-tokens format).

Export paths (these are the only ones):

| Import path | File | What it is |
|---|---|---|
| @jagel/ui-tokens | dist/tokens.js + dist/tokens.d.ts | JS and TypeScript: themes, defaultTheme, cssVar, values |
| @jagel/ui-tokens/tokens.css | dist/tokens.css | all CSS variables, one block per theme |
| @jagel/ui-tokens/tokens.scss | dist/tokens.scss | SCSS variables that point to the CSS variables |
| @jagel/ui-tokens/tokens.json | tokens.json | the token source |

Themes: jagel-dark (the default) and jagel-light. Pick one with the data-theme attribute on the html element. Without data-theme, jagel-dark applies (it is on :root).

    <html data-theme="jagel-light">

CSS: import the stylesheet once, then use the variables.

    @import '@jagel/ui-tokens/tokens.css';

    .card {
      background: var(--jgl-surface);
      color: var(--jgl-text);
      padding: var(--jgl-space-4);
      border-radius: var(--jgl-radius-lg);
      box-shadow: var(--jgl-shadow-md);
    }

SCSS: each $jgl- variable is var(--jgl-...), so it follows data-theme. tokens.css must be loaded too. The file also has $jgl-themes (a list: jagel-dark, jagel-light) and $jgl-default-theme (jagel-dark).

    @use '@jagel/ui-tokens/tokens.scss' as *;

    .card {
      padding: $jgl-space-4;
      color: $jgl-text;
    }

TypeScript / JavaScript exports:
- themes: the list of theme names, ["jagel-dark", "jagel-light"]
- defaultTheme: "jagel-dark"
- cssVar: var() references by name without the prefix, for example cssVar['space-4'] is 'var(--jgl-space-4)'
- values: the resolved value of every variable in each theme, for example values['jagel-dark']['--jgl-duration-fast'] is '150ms'
- types: Theme ('jagel-dark' | 'jagel-light'), TokenName (a name without the prefix, such as 'space-4'), CssVariable (such as '--jgl-space-4')

    import { themes, defaultTheme, cssVar, values, type Theme } from '@jagel/ui-tokens';

    const theme: Theme = 'jagel-light';
    document.documentElement.dataset.theme = theme;

    const style = { padding: cssVar['space-4'] };

Token groups (CSS variable names):
- Colors: --jgl-bg, --jgl-surface, --jgl-surface-2, --jgl-surface-3, --jgl-border, --jgl-border-strong, --jgl-text, --jgl-muted, --jgl-subtle, --jgl-scrim; for each role primary, secondary, warning, error, focus: --jgl-<role>, --jgl-on-<role>, --jgl-<role>-soft, --jgl-<role>-text (use --jgl-<role>-text for paragraph-size accent text)
- Shadows: --jgl-shadow-sm, --jgl-shadow-md, --jgl-shadow-lg
- Space: --jgl-space-1, -2, -3, -4, -6, -8, -12, -16
- Radius: --jgl-radius-sm, --jgl-radius-md, --jgl-radius-lg, --jgl-radius-full
- Control heights: --jgl-control-sm, --jgl-control-md, --jgl-control-lg, --jgl-control-field, --jgl-control-navbar, --jgl-control-navbar-narrow
- Fonts: --jgl-font-sans, --jgl-font-mono
- Type: --jgl-text-<style>-font-family, -size, -line-height, -weight, -letter-spacing, -transform, for the styles h1, h2, h3, h4, title, body, small, overline, mono, code
- Motion: --jgl-duration-fast, --jgl-duration-base, --jgl-duration-slow, --jgl-easing-standard, --jgl-easing-ease

More: the full naming map is docs/tokens-naming.md, and the rules every theme must meet are docs/theme-standard.md (both in the repository root, so link them as ../../docs/tokens-naming.md and ../../docs/theme-standard.md).

## Sections, in this order

1. Title "@jagel/ui-tokens" and one sentence on what it is
2. Install
3. Use in CSS
4. Use in SCSS
5. Use in TypeScript
6. Switch themes (the data-theme attribute, the two theme names, and the default)
7. Token groups (one line each, from the list above)
8. More (the two docs links)
9. License (MIT)
