---
name: jagel-ui
description: Build user interfaces with Jagel-UI (@jagel/ui-css, @jagel/ui-react, @jagel/ui-angular). Use when writing or changing pages, forms or components in a project that uses Jagel-UI, when making an HTML report or mockup, or when asked to style something "the Jagel way".
---

<!-- Jagel-UI v0.0.0 -->

# Jagel-UI

Jagel-UI is a UI kit for React and Angular with a calm, dark-first look: a dark blue-grey ground, low-chroma colors and a single blurple accent. It has two themes, `jagel-dark` (the default) and `jagel-light`, and every value (color, space, radius, font, shadow) is a CSS variable `--jgl-*`.

Read this file first, then the reference for the framework you're working in.

This guide ships in `@jagel/ui-react`, `@jagel/ui-angular` and `@jagel/ui-css`. To put it where an assistant reads it, run `npx jagel-ui-ai --target <claude|copilot|agents|folder>` in the project; run it again after upgrading Jagel-UI.

| File | What's in it |
|---|---|
| `references/react.md` | Every React component and its props, with examples |
| `references/angular.md` | Every Angular component, its selector and inputs, with examples |
| `references/html.md` | Plain HTML with no Node or framework: reports (with templates) and mockups |
| `references/patterns.md` | Whole pieces of UI built from the components (forms, toolbars, dialog footers), in React and Angular |
| `references/tokens.md` | Every `--jgl-*` variable and what it's for |
| `references/themes.md` | The themes, how to switch them, and the values that change per theme |

## Packages

| Package | Use it for |
|---|---|
| `@jagel/ui-css` | The styles: tokens, base styles and the `.jgl-*` component classes. Every app needs it |
| `@jagel/ui-react` | React components (`<Button>`, `<TextLine>`, …). Needs `@jagel/ui-css` and `@phosphor-icons/react` |
| `@jagel/ui-angular` | Angular components (`<button jgl-button>`, `<jgl-text-line>`, …) and the icon set `@jagel/ui-angular/icons`. Needs `@jagel/ui-css` |
| `@jagel/ui-tokens` | The raw tokens (CSS, SCSS, JS, JSON). Included in `@jagel/ui-css`; install it alone only for non-CSS uses |

Install:

```sh
npm install @jagel/ui-css @jagel/ui-react @phosphor-icons/react   # React
npm install @jagel/ui-css @jagel/ui-angular                       # Angular
```

Load the styles once, at the app's entry, before your own styles: `import '@jagel/ui-css';` (React) or `"styles": ["@jagel/ui-css/jagel-ui.css", "src/styles.css"]` in `angular.json` (Angular). Then load the fonts, Inter and JetBrains Mono: import `@jagel/ui-css/fonts.css`, or add the Google Fonts `<link>` from the `@jagel/ui-css` README.

## Rules

Follow these in every piece of UI you write with Jagel-UI:

1. **Use the components first.** A Jagel-UI component exists for buttons, icon buttons, icons and text fields: use it instead of a plain element with your own styles. Check the reference for the props before you use one; don't invent props.
2. **Only `--jgl-*` variables for values.** Colors, spacing, radii, shadows, font sizes and fonts come from the variables in `references/tokens.md`. Never write a raw color (`#fff`, `rgb()`, `oklch()`, `black`, `white`) or a px value where a variable exists. If no variable fits, use the nearest one rather than a new value.
3. **Pick colors by role, not by look.** `--jgl-text` for body text, `--jgl-muted` for secondary text, `--jgl-surface` for cards, `--jgl-border` for dividers. Accent colors (`--jgl-primary`, `--jgl-error`, …) are for borders, icons and rings; paragraph-size accent text uses the `-text` step (`--jgl-primary-text`), which is the one with enough contrast.
4. **Never write per-theme CSS.** The variables change with the theme, so the same CSS works in both. Don't add `[data-theme=…]` rules or `prefers-color-scheme` queries.
5. **Primary actions are outlined.** The default Button is an outline. Use `variant="solid"` for at most one action per view, and `color="error"` only for destructive actions. Don't fill large areas with the accent.
6. **Icons are Phosphor**, through `<Icon>` (React) or `<jgl-icon>` (Angular), in the `regular` weight. Never Material Design Icons or another set. An icon-only button is an IconButton with a `label`, which becomes its accessible name and tooltip.
7. **Headings weigh 500 at most.** Use the type classes (`.jgl-h1` … `.jgl-h4`, `.jgl-title`, `.jgl-body`, `.jgl-small`) and build hierarchy from size and space, not weight. Layouts are left-aligned and compact.
8. **Keep the built-in states.** Components already have hover, pressed, disabled and `:focus-visible` styles. Don't remove outlines or override focus; if you build a custom interactive element, give it the same focus style (border to `--jgl-focus` and a 3px `--jgl-focus-soft` ring).
9. **Lay out with the helpers.** `.jgl-stack` (a column) and `.jgl-cluster` (a wrapping row), with `data-gap="1|2|3|6|8|12|16"` for the space step (default 4).
10. **Accessible by default.** Every field has a visible `label`; every icon-only control has a `label`; show errors with the field's `error` prop after blur or submit, not on the first keystroke.

## Themes

The theme is the `data-theme` attribute on `<html>`: `jagel-dark` or `jagel-light`.

- **HTML/CSS:** `<html data-theme="jagel-light">`.
- **React:** wrap the app in `<ThemeProvider>`, then `const { theme, setTheme } = useTheme()` anywhere inside it.
- **Angular:** inject `JglThemeService`: `theme()` is a signal and `setTheme('jagel-light')` changes it.

Both remember the user's choice in `localStorage`. Details and every per-theme value: `references/themes.md`.

## Do and don't

| Do | Don't |
|---|---|
| `color: var(--jgl-muted)` | `color: #b2b6ca` or `color: gray` |
| `gap: var(--jgl-space-4)` or `<div class="jgl-stack" data-gap="4">` | `gap: 12px` |
| `<Button variant="ghost">Cancel</Button>` | `<button style="background: none">Cancel</button>` |
| `<IconButton label="Delete"><Icon icon={TrashIcon} /></IconButton>` | `<button><i class="mdi mdi-delete"></i></button>` |
| `<TextLine label="Email" error={emailError} />` | `<input placeholder="Email">` with a red border of your own |
| One `variant="solid"` Button per view | Several solid or accent-filled buttons side by side |
| `font-weight: var(--jgl-text-h2-weight)` or `.jgl-h2` | `font-weight: 700` on headings |

## Components in this version

React: `Button`, `IconButton`, `Icon`, `TextLine`, `ThemeProvider` / `useTheme`. Angular: `JglButton`, `JglIconButton`, `JglIcon`, `JglTextLine`, `JglThemeService`. Dropdown, Table, Navbar, Tag and Card are planned for later versions: until then, build them from the tokens and the rules above, and keep them simple.
