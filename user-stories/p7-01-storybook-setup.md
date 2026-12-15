Status: Accepted
Reviewed by: jagel
Issue: #40

# Storybooks, theme switcher, composition, and the Button and Color patterns

- **Type:** story
- **Epic:** p7-00-epic.md
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:7
- **Milestone:** 0.1.0
- **Branch:** the epic branch `story/claude_qwen_<epic#>`, from `feature/beta`

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | New setup (two frameworks, composition, a toolbar addon) with no pattern to copy yet |
| Claude | Good | Builds the patterns that p7-02 copies; knows both packages' builds |
| Jagel | Possible | Could do the setup, but it's mostly configuration and checking |

## Goal

As a developer evaluating or using Jagel-UI, I want one Storybook site where I can see every component in React and Angular, in both themes, so that I can pick the right component and copy working code.

## Context

- `apps/storybook-react`, `apps/storybook-angular` and `apps/docs` exist as empty private packages (`package.json` only), already in `pnpm-workspace.yaml`.
- Packages: `@jagel/ui-react` (Button, Icon, IconButton, TextLine, ThemeProvider/useTheme), `@jagel/ui-angular` (`JglButton`, `JglIcon`, `JglIconButton`, `JglTextLine`, `JglThemeService`, icons from `@jagel/ui-angular/icons`), `@jagel/ui-css` (styles), `@jagel/ui-tokens` (`themes`, `values` per theme).
- Themes are the `data-theme` attribute on `<html>`: `jagel-dark` (default) and `jagel-light`.
- The AI guide's examples (`ai/jagel-ui/references/*.md`) show how each component is meant to be used: the stories should agree with them.
- Versions and site layout: see the epic's notes.

## Task

- **`apps/storybook-react`:** Storybook 11 with `@storybook/react-vite`. Loads `@jagel/ui-css` and the fonts. Addons: docs (autodocs from the prop types), a11y.
- **`apps/storybook-angular`:** Storybook 11 with `@storybook/angular`; `@angular-devkit/build-angular` and `zone.js` as dev dependencies of this app only. Same styles and addons.
- **Theme switcher:** a toolbar item in both (Storybook globals), with the theme list read from `@jagel/ui-tokens` (`themes`), that sets `data-theme` on `<html>` of the preview. The docs pages use the same switcher.
- **Button stories, the pattern for p7-02**, in both frameworks: Default (with controls), Variants, Sizes, Colors, With icon, Disabled, and Link (`<a>`; Angular `a[jgl-button]`, React `<a className="jgl-btn">`). Each story's description says when to use it, matching the AI guide's Button examples.
- **`apps/docs`:** a React Storybook that composes the two (`refs`). Dev: `pnpm docs:dev` starts all three. Build: `pnpm docs:build` builds both Storybooks into the docs output under `react/` and `angular/`, with relative ref URLs.
- **Foundations doc blocks** (React components in `apps/docs`): a color swatch table (name, use, value per theme, from `@jagel/ui-tokens` `values` and the role descriptions the AI guide's generator uses), and a token table for scales (name, value, a visual sample). Both read the tokens, so the pages can't drift.
- **Foundations/Color page** (MDX), the pattern for the other Foundations pages in p7-02: roles (surface, text, accent ramps), the contrast rules from `docs/theme-standard.md`, and the swatch table.
- **Root scripts:** `docs:dev`, `docs:build`; a short README in each app.

## Acceptance criteria

- [ ] `pnpm docs:build` builds one static site containing the docs, React and Angular Storybooks; opening it from a static server shows all three in one sidebar
- [ ] The theme switcher changes every story and page between `jagel-dark` and `jagel-light` (checked in a headless browser, screenshots in the PR)
- [ ] Button stories in both frameworks: all the listed stories, controls work, and the a11y panel reports no violations
- [ ] The Color page shows every color variable with its value in each theme, read from the tokens
- [ ] `pnpm install`, lint, format check, build and tests pass; `@jagel/ui-angular` has no new dependencies

## Out of scope

- Stories for the other components and the other Foundations pages (p7-02)
- Introduction, Themes, Design rules and Changelog pages (p7-03)
- Deploying (Phase 8)
