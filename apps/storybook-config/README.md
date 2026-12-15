# @jagel/storybook-config

What the three Jagel-UI Storybooks share (private, never published to npm).

| Import | What it has |
|---|---|
| `@jagel/storybook-config/preview` | `jagelPreview`: the theme switcher, docs pages in the current theme, accessibility checks. `onTheme(listener)`: for the theme stories, which set the theme themselves. `setTheme(theme)`: changes the toolbar's theme, for a switcher on a docs page |
| `@jagel/storybook-config/manager` | `jagelManager()`: the sidebar in the current theme, and the theme for composed Storybooks |
| `@jagel/storybook-config/api` | `argTypesOf(framework, component)` and `docsOf(framework, component)`: the props table, controls and intro of a component; `fixed`: hides the controls of a story without args |

The props tables are read from the component source by the AI guide's extractor (`tools/ai-guide/api.mjs`), so they always agree with `ai/jagel-ui/`. `pnpm --filter @jagel/storybook-config api` writes them to `generated/api.json` (git-ignored); `docs:dev` and `docs:build` run it.

It's plain JavaScript with `.d.ts` files, because the Angular compiler would otherwise try to compile it.
