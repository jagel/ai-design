# Jagel-UI — implementation plan

Status: **0.1.0 is released** (2026-12-15), and phases 0 to 9 are done. Next: the other components, in 0.x. Last updated 2026-12-15.

## Decisions

| Topic | Decision |
|---|---|
| Name | Jagel-UI |
| Architecture | Shared tokens and CSS, with thin React and Angular wrappers. Interactive parts use headless libraries: Radix or React Aria in React, Angular CDK in Angular |
| Packages (npm org `@jagel`, public) | `@jagel/ui-tokens`, `@jagel/ui-css`, `@jagel/ui-react`, `@jagel/ui-angular` |
| Prefix | `jgl-`: `--jgl-*` variables, `.jgl-*` classes, `<jgl-*>` Angular selectors |
| Themes | Jagel, in dark and light, selected with a single `data-theme="<theme>-<type>"`: `jagel-dark` (default) and `jagel-light`. Every theme must meet the [theme standard](theme-standard.md); more can be added in `tokens.json` |
| License | MIT |
| Icons | Phosphor only. MDI is removed everywhere |
| Framework support | Current React and Angular majors only (Angular: standalone components and signals) |
| Docs | Storybook, published publicly on GitHub Pages |
| Local model | Routine, pattern-following tasks go to a local model (Aider + Ollama + `qwen3-coder:30b`). Claude writes the task and reviews every result. See [Working with the local model](#working-with-the-local-model) |
| AI guide | Tool-agnostic Agent Skills format (`SKILL.md` + references), shipped three ways: inside the npm packages, through a copy command, and as a zip on each GitHub Release |

## Working with the local model

Some tasks are delegated to **qwen3-coder:30b**, running locally through Ollama and driven by Aider. Claude stays responsible for every result.

### Workflow

1. **Claude writes the task:** the exact files to touch, an existing file to copy the pattern from, the rules that apply (`jgl-` prefix, tokens only, Phosphor icons, no raw hex/px), and what "done" means (build, tests and lint pass).
2. **Claude runs Aider non-interactively**, in the background, on a separate branch:
   ```bash
   aider --model ollama_chat/qwen3-coder:30b \
         --message "<task spec>" \
         --yes-always --no-auto-commits \
         <only the files the task needs>
   ```
3. **Claude reviews:** reads the diff, runs build, test and lint, and checks the design rules. Then it keeps the result, fixes it, or re-runs it with corrections. After two failed attempts, Claude does the task itself.
4. **The user reviews** the phase as usual.

### What goes where

| Delegated to qwen | Kept with Claude |
|---|---|
| Copying a finished pattern to more files (Angular copy of a React component, one CSS component at a time) | Repo structure and build config (workspace, Vite, ng-packagr, Style Dictionary, Changesets, CI) |
| Storybook stories, from an existing story | Token extraction, naming and theme structure |
| Unit and axe tests, from an existing test | Interactive, accessibility-critical components (dropdown, menus, dialog, navbar drawer), in both frameworks |
| First drafts of docs pages and AI-guide examples | The AI guide's core rules and its generation scripts |
| | Reviewing all qwen output |

**Rule of thumb:** delegate only after Claude has built the **first** instance of a pattern (for example, React and Angular Button, with story and test). qwen then repeats that pattern; it never sets one.

### Setup and limits

- **Context window:** set Ollama to at least 32k tokens for qwen (in Aider's model settings or in an Ollama Modelfile). A context that's too small cuts input off silently.
- **Small inputs only:** send only the files the task needs. Never send the `.dc.html` pages, which run to about 35k tokens. Large mechanical edits (for example, the MDI → Phosphor swap) are done with scripts, not by an LLM.
- **Git hygiene:** `.aider*` is in `.gitignore`. Aider never commits (`--no-auto-commits`); Claude stages only reviewed changes.
- **Permissions:** the first time `aider` runs, Claude Code asks for permission. Allow it once or permanently.
- **Trial first:** before relying on qwen, run one trial (the Angular `<jgl-button>` with its story and test, copying the React version) to judge quality.

The phases below mark delegated tasks with **[qwen]**. Untagged tasks are done by Claude.

## Phase 0 — Restructure the repo

```
ai-design/
  design/                 ← current export moved here, unchanged in purpose
    Jagel UI Guidelines.dc.html, Halo UI Guidelines.dc.html, support.js, _ds/, _runtime/
  packages/
    tokens/  css/  react/  angular/
  ai/jagel-ui/            ← AI guide source
  apps/
    storybook-react/  storybook-angular/  docs/   ← docs/ composes the two Storybooks
  .changeset/  .github/workflows/
  package.json  pnpm-workspace.yaml  tsconfig.base.json
```

- Tooling: pnpm workspaces, the current Node LTS, TypeScript, ESLint, Prettier, Changesets.
- `LICENSE` (MIT) and the root `README.md` are already in place. Update the README with the new layout and commands.
- Update `CLAUDE.md` to describe the new layout and commands.
- Before moving `design/`, check that the `.dc.html` pages still open (they use relative paths to `support.js` and `_runtime/`).

## Phase 1 — `@jagel/ui-tokens`

1. Extract the token blocks from both guideline pages (the `<helmet>` styles, the `--jg-*` space, radius and shadow scales, and the type scale) into `packages/tokens/tokens.json`, in the W3C design-tokens (DTCG) format.
2. Structure:
   - **base:** spacing, radii, type scale, motion. Shared by all themes.
   - **theme:** colors, shadows and fonts for each brand and mode: `jagel-dark` and `jagel-light`.
3. Rename everything to `--jgl-*` with semantic names (`--jgl-bg`, `--jgl-surface`, `--jgl-primary`, `--jgl-primary-text`, `--jgl-space-4`, `--jgl-radius-md`, `--jgl-shadow-md`…).
4. Build with Style Dictionary into:
   - `dist/tokens.css`: base values on `:root`, and one block per theme, `[data-theme="jagel-dark"]` and so on. `jagel-dark` is also applied on `:root` as the default;
   - `dist/tokens.scss` and `dist/tokens.ts` (typed constants plus a `themes` list).
5. Tests: snapshot the generated CSS, and add a contrast check that fails the build if a text/ground pair drops below WCAG AA, or an accent/ground pair below 3:1.

## Phase 2 — `@jagel/ui-css`

1. Port the component styles from the Jagel page to plain CSS that reads only `--jgl-*` variables. Claude ports Button first to set the pattern. **[qwen]** ports the rest one component at a time, from extracted CSS snippets rather than the whole page; Claude ports Dropdown, DropdownButton and Navbar. Starting set, from what the pages already show:
   - **Foundations:** reset/base, typography, layout helpers, focus ring
   - **Components:** Button (primary outlined, secondary, ghost), IconButton, TextLine (text field), Dropdown (select), DropdownButton (menu button), Table, Navbar (with popover, drawer and menu pieces), Tag, Card
2. Follow the Nocturne rules: hover and pressed states from the accent ramp, a `:focus-visible` focus-colored border with a 3px `--jgl-focus-soft` ring (the page's pattern), headings at weight 500 or less, disabled at 45% opacity.
3. Output `dist/jagel-ui.css` (tokens + base + components) plus per-component files for projects that want to load only some.
4. Fonts: document the Google Fonts links (Inter, JetBrains Mono) and also offer an optional `fonts.css` that loads them.
5. Includes the `jagel-ui-ai` copy command (Phase 6).
6. Stylelint rule: no raw hex or px values where a token exists.

## Phase 3 — Icons (Phosphor)

- React: `@phosphor-icons/react`, wrapped in `<Icon icon={TrashIcon} size weight />` so the default sizes and weights match the design.
- Angular: a `<jgl-icon>` component that renders SVGs from `@phosphor-icons/core`. Only icons that are used get bundled.
- Guideline pages: done with a script and a reviewed MDI → Phosphor name-mapping table, not by an LLM. **[qwen]** may draft the mapping table; Claude reviews it. The mapping is `tools/icons/mdi-phosphor.json` (#28, checked by `pnpm icons:check`); defaults are in [icons.md](icons.md). **Converting the page itself is deferred** (#29): `design/` is never edited and the page isn't part of 0.1.0. The Halo example page is left as it is.

## Phase 4 — `@jagel/ui-react`

- Build: Vite library mode, ESM with `.d.ts` types, `react` and `react-dom` as peer dependencies, `"sideEffects": ["*.css"]`.
- The components render `.jgl-*` classes and add no extra styling.
- Dropdown, DropdownButton and the Navbar menus, popovers and drawer are built on Radix primitives, chosen per component (React Aria where Radix has no fit).
- `ThemeProvider` or a `useTheme()` hook that sets `data-theme` on `<html>` and stores the choice.
- Claude builds Button (component, story, test) as the pattern and all interactive components. **[qwen]**: IconButton, TextLine, Tag, Card and Table wrappers, copying Button.
- Tests: Vitest + Testing Library, plus an axe accessibility check for each component. **[qwen]** writes tests for the simple components, copying the Button test.

## Phase 5 — `@jagel/ui-angular`

- Build: ng-packagr (Angular Package Format), standalone components, signals inputs, `@angular/core` as a peer dependency. `@angular/cdk` becomes one too when the first component that uses it (Dropdown) arrives in 0.x.
- Selectors `<jgl-button>`, `<jgl-text-line>`, `<jgl-dropdown>`… with the same names and options as the React props.
- Form controls implement `ControlValueAccessor`, so they work with both reactive and template-driven forms.
- Overlays, menus and focus trapping use the Angular CDK (`overlay`, `menu`, `a11y`).
- `JglThemeService`, the counterpart of the React hook.
- Claude builds `<jgl-button>` as the pattern (this is also the qwen trial: Claude builds it independently and compares) and does the CDK-based interactive components. **[qwen]**: the simple components, each copied from its finished React version plus `<jgl-button>`, and their tests.
- Tests: Angular's built-in test runner, plus axe checks.

## Phase 6 — AI guide (`ai/jagel-ui/`)

```
ai/jagel-ui/
  SKILL.md                 hand-written: purpose, install, core rules, the theme switch
  references/
    react.md  angular.md   generated props tables + hand-written examples
    tokens.md  themes.md   generated from tokens.json
    patterns.md            hand-written: layouts, forms, tables, dialogs
```

- Claude writes `SKILL.md` and the generators. **[qwen]** drafts the hand-written examples in `react.md`, `angular.md` and `patterns.md`; Claude edits them.

- Written for any assistant, with no tool-specific instructions. Each file has a header with the version: `Jagel-UI vX.Y.Z`.
- Generated parts come from the source through the TypeScript compiler API, and from `tokens.json` (`pnpm ai:generate`). A stale guide fails the package build, so they can't drift from the code.
- Distribution:
  1. Copied into `@jagel/ui-react`, `@jagel/ui-angular` and `@jagel/ui-css` under `ai/`.
  2. `npx jagel-ui-ai --target <claude|copilot|agents|path>` copies the guide into that tool's folder. The folder for each tool is kept in one config map, so it's easy to change when a tool moves its folder.
  3. `jagel-ui-ai-vX.Y.Z.zip` attached to each GitHub Release.

## Phase 7 — Storybook (public docs)

- One Storybook can't run React and Angular together, so there are two (`apps/storybook-react`, `apps/storybook-angular`), combined with **Storybook composition** into one site (`apps/docs`).
- Docs pages: Introduction and install, Themes (with a live switcher), Foundations (color, type, space, elevation, icons), Design rules (the do and don't list), Changelog.
- A toolbar switcher for the themes (`jagel-dark`, `jagel-light`) on every story.
- **[qwen]**: stories for each component, copied from the Button story in each framework, and first drafts of the Foundations pages. Claude writes the Introduction, Themes and Design rules pages.
- Deployed to GitHub Pages at `https://jagel.github.io/ai-design/` (or a custom domain later).
- The `design/` `.dc.html` pages stay as the original reference. Once Storybook covers everything they show, they can be retired.

What the Jagel page shows, and where the docs site has it (2026-12-15):

| Jagel page | Docs site |
|---|---|
| Color, Typography, Spacing & radius, Elevation | Foundations |
| Button, IconButton, TextLine | Stories and props, in React and Angular |
| Icons (MDI on the page) | Foundations / Icons (Phosphor) |
| Usage rules | Design rules, and each component's docs |
| Dark and light | The switcher in the toolbar, and Themes |
| Dropdown, Dropdown button, NavBar, Table | **Missing:** planned for 0.x, with the components |
| Decision log | **Missing:** decisions are in this plan and in GitHub issues |
| Spanish text | **Missing:** the site is in English only |

So the page can't be retired yet: it's still the source for the four components that are missing.

## Phase 8 — CI and release

- **`ci.yml`** (on every PR): install, lint, build all packages, test, build Storybook, and check that the generated AI references are up to date.
- **`release.yml`** (on push to `master`): the Changesets action opens a "Version packages" PR. Merging it:
  1. publishes the four packages to npm with provenance (through npm trusted publishing from GitHub Actions, so no long-lived token is needed);
  2. creates a GitHub Release with the changelog and attaches the AI guide zip;
  3. deploys Storybook to GitHub Pages.
- How to release, and the settings to turn on first: [releasing.md](releasing.md).
- The four packages are versioned **together** (a fixed group), so `ui-react@1.4.0` always goes with `ui-css@1.4.0`.

## Phase 9 — First release

1. `0.1.0`: tokens, CSS, and Button, IconButton and TextLine in both frameworks, plus the AI guide and Storybook. This proves the whole pipeline end to end.
2. `0.x`: the rest of the components (Dropdown, DropdownButton, Table, Navbar, Tag, Card).
3. `1.0.0`: once a real project of yours uses it without workarounds.

## Resolved questions (2026-12-03)

1. Theme selector: a single combined value, `data-theme="jagel-light"`.
2. License: MIT.
3. The current export moves into `design/`.
4. Storybook is published on GitHub Pages.
5. Routine tasks are delegated to the local qwen3-coder:30b model through Aider; Claude reviews every result.
6. Halo removed (2026-12-04, #21): it was only an example and failed the [theme standard](theme-standard.md). Jagel is the theme in use. The Halo page stays in `design/` as a reference.
7. Release mode (2026-12-04, until 0.1.0 is published): epics and stories go straight to GitHub issues (since 2026-12-10, drafts are reviewed in `user-stories/` first again), one branch and one PR per epic (`story/claude_qwen_<epic#>`). 0.1.0 ships the CSS for the foundations, Button, IconButton and TextLine; the other components follow in 0.x.
8. Focus style (2026-12-04, #25): components follow the Jagel page (a focus-colored border with a 3px `--jgl-focus-soft` ring), not Nocturne's 2px outline, which stays as the base fallback.
9. Reports and mockups (2026-12-15, #72): plain HTML with the CSS of `@jagel/ui-css` from a CDN, never an npm install.
10. Scope (2026-12-15, #79): this repo has the UI design, and the skill and rules to use it. Stories, scripts for our process, the local-model runner and the report templates moved to `jgl-code-guideline`. Paths such as `user-stories/` and `tools/qwen-task.sh` in this plan are history.
