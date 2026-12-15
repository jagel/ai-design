# Task: theme stories for React (story #41)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Write 1 story file that shows how an app changes the theme. Copy the style of the read-only pattern file.

The file has two stories with these comments:
- `Toggle`: A switch for the header. Its label says what it will do, so it names the other theme.
- `AllThemes`: A setting with every theme as a button. The list comes from the theme API, so a new theme shows up without changing this code.

Both stories have `parameters: fixed`. No `style`, no colors, no px values. Import only what you use.

## File: apps/storybook-react/src/Theme.stories.tsx

- meta: title 'Components/Theme', component ThemeProvider, decorators [withThemeProvider], argTypes: argTypesOf('react', 'ThemeProvider'), parameters: docsOf('react', 'ThemeProvider'). `withThemeProvider` comes from '../.storybook/with-theme-provider'.
- function `ThemeToggle`: `const { theme, setTheme } = useTheme(); const dark = theme === 'jagel-dark';` returns an IconButton with label={dark ? 'Switch to light theme' : 'Switch to dark theme'}, onClick={() => setTheme(dark ? 'jagel-light' : 'jagel-dark')} and inside `<Icon icon={dark ? SunIcon : MoonIcon} />`.
- function `AppearanceSetting`: `const { theme, setTheme, themes } = useTheme();` returns a `<div className="jgl-cluster" data-gap="2">` with `themes.map((t) => ...)`: a Button per theme with key={t}, variant={t === theme ? 'soft' : 'outline'}, aria-pressed={t === theme}, onClick={() => setTheme(t)} and the text {LABELS[t]}. At the top of the file: `const LABELS: Record<Theme, string> = { 'jagel-dark': 'Dark', 'jagel-light': 'Light' };` (Theme is a type from '@jagel/ui-react').
- Toggle renders `<ThemeToggle />`, AllThemes renders `<AppearanceSetting />`.
- Button, Icon, IconButton, ThemeProvider, useTheme come from '@jagel/ui-react'; SunIcon and MoonIcon from '@phosphor-icons/react'.
