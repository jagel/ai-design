# @jagel/ui-tokens

The design tokens of [Jagel-UI](https://github.com/jagel/ai-design) (colors, spacing, radius, control heights, type, shadows and motion) as CSS variables, with SCSS and TypeScript access. Every variable starts with `--jgl-`.

[Documentation](https://jagel.github.io/ai-design/) · [Changelog](https://github.com/jagel/ai-design/releases)

## Install

```sh
npm install @jagel/ui-tokens
```

Using [`@jagel/ui-css`](https://www.npmjs.com/package/@jagel/ui-css)? It already includes these tokens, so you don't need to install them too.

| Import path | What it is |
|---|---|
| `@jagel/ui-tokens` | JS and TypeScript: `themes`, `defaultTheme`, `cssVar`, `values` |
| `@jagel/ui-tokens/tokens.css` | All CSS variables, one block per theme |
| `@jagel/ui-tokens/tokens.scss` | SCSS variables that point to the CSS variables |
| `@jagel/ui-tokens/tokens.json` | The token source (W3C design-tokens format) |

## Use in CSS

Import the stylesheet once, then use the variables:

```css
@import '@jagel/ui-tokens/tokens.css';

.card {
  background: var(--jgl-surface);
  color: var(--jgl-text);
  padding: var(--jgl-space-4);
  border-radius: var(--jgl-radius-lg);
  box-shadow: var(--jgl-shadow-md);
}
```

## Use in SCSS

Each `$jgl-*` variable is `var(--jgl-*)`, so it follows the theme. Load `tokens.css` too, since it defines the values.

```scss
@use '@jagel/ui-tokens/tokens.scss' as *;

.card {
  padding: $jgl-space-4;
  color: $jgl-text;
}
```

The file also has `$jgl-themes` (`jagel-dark, jagel-light`) and `$jgl-default-theme` (`jagel-dark`).

## Use in TypeScript

```ts
import { themes, defaultTheme, cssVar, values, type Theme } from '@jagel/ui-tokens';

const theme: Theme = 'jagel-light';
document.documentElement.dataset.theme = theme;

const style = { padding: cssVar['space-4'] }; // 'var(--jgl-space-4)'
values['jagel-dark']['--jgl-duration-fast']; // '150ms'
```

- `themes`: `['jagel-dark', 'jagel-light']`
- `defaultTheme`: `'jagel-dark'`
- `cssVar`: `var()` references by name without the prefix
- `values`: the resolved value of every variable in each theme
- Types: `Theme`, `TokenName` (such as `'space-4'`) and `CssVariable` (such as `'--jgl-space-4'`)

## Switch themes

Set `data-theme` on the `html` element. The themes are `jagel-dark` (the default) and `jagel-light`. Without `data-theme`, `jagel-dark` applies.

```html
<html data-theme="jagel-light">
```

## Token groups

- **Colors:** `--jgl-bg`, `--jgl-surface`, `--jgl-surface-2`, `--jgl-surface-3`, `--jgl-border`, `--jgl-border-strong`, `--jgl-text`, `--jgl-muted`, `--jgl-subtle`, `--jgl-scrim`. For each role (`primary`, `secondary`, `warning`, `error`, `focus`): `--jgl-<role>`, `--jgl-on-<role>`, `--jgl-<role>-soft` and `--jgl-<role>-text`. Use `--jgl-<role>-text` for paragraph-size accent text.
- **Shadows:** `--jgl-shadow-sm`, `--jgl-shadow-md`, `--jgl-shadow-lg`
- **Space:** `--jgl-space-1`, `-2`, `-3`, `-4`, `-6`, `-8`, `-12`, `-16`
- **Radius:** `--jgl-radius-sm`, `--jgl-radius-md`, `--jgl-radius-lg`, `--jgl-radius-full`
- **Control heights:** `--jgl-control-sm`, `--jgl-control-md`, `--jgl-control-lg`, `--jgl-control-field`, `--jgl-control-navbar`, `--jgl-control-navbar-narrow`
- **Fonts:** `--jgl-font-sans`, `--jgl-font-mono`
- **Type:** `--jgl-text-<style>-font-family`, `-size`, `-line-height`, `-weight`, `-letter-spacing` and `-transform`, for the styles `h1`, `h2`, `h3`, `h4`, `title`, `body`, `small`, `overline`, `mono` and `code`
- **Motion:** `--jgl-duration-fast`, `--jgl-duration-base`, `--jgl-duration-slow`, `--jgl-easing-standard`, `--jgl-easing-ease`

## More

- [Token naming map](https://github.com/jagel/ai-design/blob/master/docs/tokens-naming.md): every token, its CSS variable and its value
- [Theme standard](https://github.com/jagel/ai-design/blob/master/docs/theme-standard.md): the rules every theme must meet

## License

MIT
