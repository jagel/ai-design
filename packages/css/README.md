# @jagel/ui-css

The component styles of [Jagel-UI](https://github.com/jagel/ai-design) as plain CSS: `.jgl-*` classes that read only the `--jgl-*` variables from [`@jagel/ui-tokens`](https://www.npmjs.com/package/@jagel/ui-tokens). They work with plain HTML, React or Angular.

[Documentation](https://jagel.github.io/ai-design/) · [Changelog](https://github.com/jagel/ai-design/releases)

## Install

```sh
npm install @jagel/ui-css
```

## Use

Load everything at once (tokens, base styles and every component):

```css
@import '@jagel/ui-css';
```

Or load only what you need. Tokens and base come first:

```css
@import '@jagel/ui-css/tokens.css';
@import '@jagel/ui-css/base.css';
@import '@jagel/ui-css/components/button.css';
```

| Import path | What it is |
|---|---|
| `@jagel/ui-css` (or `/jagel-ui.css`) | Tokens, base and every component |
| `@jagel/ui-css/tokens.css` | The tokens (a copy of `@jagel/ui-tokens/tokens.css`) |
| `@jagel/ui-css/base.css` | Reset, page base, focus fallback, type classes, layout helpers |
| `@jagel/ui-css/components/<name>.css` | One component |
| `@jagel/ui-css/fonts.css` | Optional: loads the fonts from Google Fonts |
| `@jagel/ui-css/report.css` | Optional: styles for reports (see [Reports](#reports)) |

## Fonts

Jagel uses Inter and JetBrains Mono. Add this to your `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap">
```

Or import `@jagel/ui-css/fonts.css` before the other styles.

## Themes

Set `data-theme` on `<html>`: `jagel-dark` (the default) or `jagel-light`.

```html
<html data-theme="jagel-light">
```

## Base

- **Type classes:** `.jgl-h1`, `.jgl-h2`, `.jgl-h3`, `.jgl-h4`, `.jgl-title`, `.jgl-body`, `.jgl-small`, `.jgl-overline`, `.jgl-mono`, `.jgl-code`. Colors: `.jgl-muted` and `.jgl-subtle`
- **Layout:** `.jgl-stack` (a column) and `.jgl-cluster` (a wrapping row), with `data-gap="1|2|3|6|8|12|16"` (a space step; the default is 4)
- `.jgl-visually-hidden`

## Button

```html
<button class="jgl-btn" type="button">Save changes</button>
<button class="jgl-btn" type="button" data-size="sm" data-variant="ghost">Cancel</button>
<button class="jgl-btn" type="button" data-size="lg" data-variant="solid" data-color="error">Delete project</button>
```

| Attribute | Values | Default |
|---|---|---|
| `data-size` | `sm`, `md`, `lg` (30, 36 and 44px high) | `md` |
| `data-color` | `primary`, `secondary`, `warning`, `error` | `primary` |
| `data-variant` | `outline`, `solid`, `soft`, `ghost` | `outline` |
| `data-block` | Stretches to the container width | |
| `disabled` or `aria-disabled="true"` | 45% opacity, no pointer events | |

Rules from the design:
- The default is outline. Use solid for at most one emphasis action per view.
- Use `error` only for destructive actions, and `warning` for reversible risk.
- Labels are 1–3 words, in sentence case, starting with a verb. An icon goes before the label.

## IconButton

```html
<button class="jgl-icon-btn" type="button" aria-label="Edit" data-tooltip="Edit">
  <svg><!-- icon --></svg>
</button>
<button class="jgl-icon-btn" type="button" aria-label="Alerts" data-tooltip="Alerts" data-badge="3">…</button>
```

| Attribute | Values | Default |
|---|---|---|
| `data-size` | `sm`, `md`, `lg` (30, 36 and 44px wide) | `md` |
| `data-color` | `neutral`, `primary`, `secondary`, `warning`, `error` | `neutral` |
| `data-variant` | `ghost`, `soft`, `outline`, `solid` | `ghost` |
| `data-tooltip` | Text shown on hover and keyboard focus. Required, and the same as `aria-label` | |
| `data-tooltip-placement` | `top`, `bottom` | `top` |
| `data-badge` | A count in the top-right corner, hidden when `0` | |

Toolbars use ghost and neutral. Use soft, outline or solid only for emphasis.

## TextLine

```html
<div class="jgl-textline" data-has-errors="true">
  <input class="jgl-textline-input" id="email" type="email" placeholder=" " aria-invalid="true" aria-describedby="email-help">
  <label class="jgl-textline-label" for="email">Email</label>
  <small class="jgl-textline-helper" id="email-help">Enter a valid email address</small>
</div>
```

- `placeholder=" "` (one space) is required: the label floats when the field is focused or has a value. The label goes **after** the input.
- `data-has-errors="true"` on the wrapper switches the border, label and helper to the error colors. Set it, and `aria-invalid`, after blur or submit, not on the first keystroke.
- `disabled` and `required` go on the input.

## Reports

Reports in plain HTML or Markdown, with no Node and nothing to install. The files come from the CDN:

```sh
CDN=https://cdn.jsdelivr.net/npm/@jagel/ui-css@latest/dist/reports
curl -O $CDN/issues-found.html     # template: issues found in a repository
curl -O $CDN/stories-status.html   # template: status of the stories
curl -O $CDN/jgl-report.py         # needs only Python 3
```

- **HTML:** fill in a template, following the comment at its top. To send it or keep it, put the CSS inside: `python3 jgl-report.py filled.html -o report.html`.
- **Markdown:** `python3 jgl-report.py report.md` writes `report.html`, with the CSS inside.

Each published template uses the CSS of its exact version, so a finished report keeps its look after later releases. The fonts come from Google Fonts; offline, the report uses a system font.

`report.css` styles plain elements inside `<main class="jgl-report">`, and adds `.jgl-report-meta` and `.jgl-report-stats` (a `<dl>`), `.jgl-report-table` (a scrolling box for a wide table), `.jgl-report-progress` and `.jgl-report-tag` (`data-color="neutral|primary|secondary|info|warning|error"`).

The sources are in `packages/css/reports/`. They use `../dist/`, so run `pnpm build` before you open one.

## Stylelint

The package lints its own CSS. It flags raw colors, classes without the `jgl-` prefix, and a px value that equals a token (for example, `border-radius: 14px` instead of `var(--jgl-radius-lg)`).

## AI guide

This package includes a guide that teaches AI assistants (Claude, Copilot, or any agent) how to build UI with Jagel-UI: the rules, every component's props, the tokens, and checked examples. Copy it into your project, where your assistant reads it:

```sh
npx jagel-ui-ai --target claude    # .claude/skills/jagel-ui/
npx jagel-ui-ai --target copilot   # .github/skills/jagel-ui/
npx jagel-ui-ai --target agents    # .agents/jagel-ui/
npx jagel-ui-ai --target docs/ai   # any other folder
```

Run it again after upgrading Jagel-UI. It won't replace a guide from a newer version unless you add `--force`. The guide is also in the package, under `dist/ai/`.

## License

MIT
