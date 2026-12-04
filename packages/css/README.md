# @jagel/ui-css

The component styles of [Jagel-UI](https://github.com/jagel/ai-design) as plain CSS: `.jgl-*` classes that read only the `--jgl-*` variables from [`@jagel/ui-tokens`](../tokens/README.md). They work with plain HTML, React or Angular.

## Install

```sh
pnpm add @jagel/ui-css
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

## Stylelint

The package lints its own CSS. It flags raw colors, classes without the `jgl-` prefix, and a px value that equals a token (for example, `border-radius: 14px` instead of `var(--jgl-radius-lg)`).

## License

MIT
