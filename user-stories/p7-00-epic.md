Status: Accepted
Reviewed by: jagel
Issue: #39

# Phase 7: Storybook (public docs)

- **Type:** epic
- **Plan section:** docs/implementation-plan.md, Phase 7
- **Labels:** epic, phase:7
- **Milestone:** 0.1.0

## Goal

One docs site for Jagel-UI: a Storybook for React and one for Angular, combined with Storybook composition into `apps/docs`. Every 0.1.0 component has stories in both frameworks, every story has a theme switcher (`jagel-dark` / `jagel-light`), and the docs pages cover install, themes, foundations (color, type, space, elevation, icons), design rules and the changelog. `pnpm docs:build` produces one static site, ready for GitHub Pages.

## Stories

The work runs Claude → qwen → Claude, so it's three stories (one per run of work by the same worker):

- [ ] p7-01-storybook-setup.md: both Storybooks, the theme switcher, composition in `apps/docs`, the Button stories and the Color page as the patterns (claude)
- [ ] p7-02-stories-foundations.md: stories for Icon, IconButton, TextLine and the theme API in both frameworks, and first drafts of the other Foundations pages, copied from the patterns (qwen)
- [ ] p7-03-docs-pages.md: Introduction and install, Themes, Design rules and Changelog pages; final review of the whole site (claude)

## Out of scope

- **Deploying to GitHub Pages** and building Storybook in CI: Phase 8 (`ci.yml` and `release.yml`). This epic ends with `pnpm docs:build` producing the site locally.
- Visual regression tests (screenshot diffs).
- Components that aren't in 0.1.0 (Dropdown, Table, Navbar, Tag, Card).
- Retiring `design/`: p7-03 lists what the site covers compared with the Jagel page; the decision to retire it comes later.

## Notes / design

- **Versions (checked 2026-12-10):** Storybook 11.0.4. `@storybook/react-vite` supports React 19 and Vite 8 (the repo's versions). `@storybook/angular` supports Angular 21–22, but its builder needs `@angular-devkit/build-angular` and `zone.js`. Those go in `apps/storybook-angular` only, as dev dependencies; `@jagel/ui-angular` doesn't change.
- **Site layout** (proposed): the docs Storybook at the root, the React Storybook at `/react/` and the Angular one at `/angular/`. `apps/docs` refers to them with relative URLs, so the same build works locally and under `https://jagel.github.io/ai-design/`. In development, the refs point at the two dev servers.
- **Where the docs pages live** (proposed): in `apps/docs`, as MDX. It's a React Storybook, so the pages can show live React examples; framework-specific usage stays in each framework's stories. Say if you'd rather put the pages in the React Storybook and make `apps/docs` only a shell.
- **Stories read the components, not copies:** the apps import the packages through the workspace (`@jagel/ui-react`, `@jagel/ui-angular`, `@jagel/ui-css`), so a story always shows the current code.
- **Branch:** one branch and one PR for the whole epic, `story/claude_qwen_<epic#>` from `feature/beta`; every commit says which story it's for (`Refs #N`), and qwen-written work is marked. If the merged `story/claude_qwen_55` branch is deleted first, this branch starts clean.
- **Old issues:** release mode created #39–#41 as jagelbot; they're hidden and are replaced by the issues created from these drafts. Close them as superseded once jagelbot is back.
