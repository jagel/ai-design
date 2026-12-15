# @jagel/ui-react

React components for [Jagel-UI](https://github.com/jagel/ai-design). They render the `.jgl-*` classes from [`@jagel/ui-css`](https://www.npmjs.com/package/@jagel/ui-css) and add no styling of their own.

[Documentation](https://jagel.github.io/ai-design/) · [Changelog](https://github.com/jagel/ai-design/releases)

## Install

```sh
npm install @jagel/ui-css @jagel/ui-react @phosphor-icons/react
```

React 18.3 or later. Load the styles once, in your entry file and before your own:

```ts
import '@jagel/ui-css';
import '@jagel/ui-css/fonts.css'; // Inter and JetBrains Mono, from Google Fonts
```

## Use

```tsx
import { PencilIcon, PlusIcon } from '@phosphor-icons/react';
import { Button, Icon, IconButton, TextLine, ThemeProvider } from '@jagel/ui-react';

export function App() {
  return (
    <ThemeProvider>
      <Button variant="solid">
        <Icon icon={PlusIcon} size="sm" />
        Create
      </Button>
      <IconButton label="Edit">
        <Icon icon={PencilIcon} />
      </IconButton>
      <TextLine label="Email" type="email" helper="We never share it" />
    </ThemeProvider>
  );
}
```

## Components

| Component | Props (plus the native element's props) |
|---|---|
| `Button` | `size` (`sm`, `md`, `lg`), `color` (`primary`, `secondary`, `warning`, `error`), `variant` (`outline`, `solid`, `soft`, `ghost`), `block`. `type` defaults to `button` |
| `IconButton` | `label` (required: the tooltip and `aria-label`), `size`, `color` (`neutral` or a role), `variant` (`ghost`, `soft`, `outline`, `solid`), `tooltipPlacement` (`top`, `bottom`), `badge` (a count, hidden when 0) |
| `TextLine` | `label` (required), `helper`, `error` (`true`, or a message that replaces the helper), `id` (generated when missing). Other props go to the `<input>`; `className` goes to the wrapper |
| `Icon` | `icon` (a Phosphor component), `size` (`sm` 17, `md` 20, `lg` 23, or px), `weight` (default `regular`), `label` (makes it an image; otherwise it's hidden from screen readers) |

Defaults match the design: an outline primary Button, a ghost neutral IconButton, and 20px regular icons. Set `error` on a TextLine after blur or submit, not on the first keystroke.

## Themes

`ThemeProvider` sets `data-theme` on `<html>` and remembers the choice in `localStorage` (`jgl-theme`). `useTheme()` returns `{ theme, setTheme, themes }`.

```tsx
import { Button, useTheme } from '@jagel/ui-react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <Button variant="ghost" onClick={() => setTheme(theme === 'jagel-dark' ? 'jagel-light' : 'jagel-dark')}>
      Switch theme
    </Button>
  );
}
```

Props: `defaultTheme` (default `jagel-dark`), and `storageKey` (default `jgl-theme`; pass `null` to not store it).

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
