# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

**Read [AGENTS.md](AGENTS.md) first.** Its rules (scope, `jgl-` naming, design rules, code style) apply to Claude too.

## What this repo is

Jagel-UI: a UI kit for React and Angular. It's a pnpm monorepo with four published packages (`@jagel/ui-tokens`, `@jagel/ui-css`, `@jagel/ui-react`, `@jagel/ui-angular`), Storybook apps, and the original design reference in `design/`. The plan, its phases and its decisions are in `docs/implementation-plan.md`.

| Path | Contents |
|---|---|
| `packages/*` | The published packages. Each `package.json` has `publishConfig.access: public` and `repository.directory` |
| `apps/*` | Private apps: `storybook-react`, `storybook-angular`, `docs` |
| `design/` | Design reference. Never edited (see below) |
| `tools/qwen-task.sh`, `tools/aider/` | The local-model task runner and its settings |
| `user-stories/` | Story drafts and `create_issues.py` |
| `.changeset/` | Changesets config: the `@jagel/ui-*` packages are a fixed group, `baseBranch: development` |
| `docs/theme-standard.md` | What every theme must meet; tested by `packages/tokens/scripts/theme-standard.mjs`, `check-values.mjs` and `contrast.mjs` |

## Commands

```bash
pnpm install
pnpm build            # pnpm -r --if-present build
pnpm test             # pnpm -r --if-present test
pnpm lint             # eslint . (design/ is ignored)
pnpm format:check     # prettier --check . (design/ and *.md are ignored)
pnpm changeset
```

Toolchain: Node 26, pnpm 12, TypeScript 6.0 (pinned: typescript-eslint doesn't support 7.x yet), ESLint flat config, Prettier, Changesets v3. Packages extend `tsconfig.base.json`.

## Workflow

- **Stories:** drafts in `user-stories/` (Status: Created → Accepted / Declined / Rewrite). Only Accepted drafts become GitHub issues (`python3 -I user-stories/create_issues.py user-stories <pN-00-epic.md>`). After that, GitHub is the tracker; delete an epic's drafts when the epic closes. Details: `user-stories/README.md`.
- **One story per run of work by the same worker** (Claude, qwen or jagel). A new story starts when the worker changes.
- **Branches:** `story/<issue#>_<model>` from `feature/beta` (`cloud-claude-opus55`, `local-qwen3coder30b`, `human-jagel`). PRs go into `feature/beta`; jagel merges. `Closes #N` doesn't work outside the default branch (`development`), so close issues by hand after merge.
- **Git identity:** commit and push as jagelbot. jagel works in their own clone; sync only through `feature/beta`.

## Local model (qwen)

- Delegate only tasks that copy a finished pattern from small inputs, where a script or test can check the result. Claude builds the first instance of every pattern.
- Run: `tools/qwen-task.sh [--read PATTERN]... <task-file> <files…>`. It uses the whole-file edit format and a 32k context, adds `AGENTS.md` automatically, and fails if nothing changed, a file is empty, a file outside the list changed, or a commit was made.
- Then review the diff, run the checks, and keep, fix or re-run. After two failed attempts, do the task yourself. Note in the commit and PR what qwen wrote.
- Never send `design/*.dc.html` to qwen. Extract the part the task needs into a small file.

## `design/`: the original design reference

Two UI-guideline pages exported from a Claude design project (sync metadata in `design/github.md`):

- `Jagel UI Guidelines.dc.html`: the main guidelines page, built from the Nocturne design system (Inter / JetBrains Mono, `--jg-*` tokens, EN/ES strings).
- `Halo UI Guidelines.dc.html`: an example page in the same format (Geist / Geist Mono). **Not used:** Halo was removed from the packages because it fails the theme standard (`docs/theme-standard.md`). Don't extract from it.

The Jagel page is the **source** for the tokens and component styles. Read them, but don't edit them. They stay as the reference until Storybook covers everything they show.

### Viewing

Serve the folder and open a page through the server:

```
cd design && python3 -m http.server
# then open http://localhost:8000/Jagel%20UI%20Guidelines.dc.html
```

Opening a page straight from disk (`file://`) works only through `_runtime/open-from-disk.js`, which reads the frozen copies in `_runtime/files/`. Those copies do **not** pick up edits, so a page opened from disk shows stale content.

### `.dc.html` page format

Each page is one HTML file that `support.js` (the generated dc-runtime, React-based, with React in `_runtime/`) parses and renders:

- `<x-dc>` holds the template. A `<helmet>` block at the top carries fonts, the Material Design Icons CDN stylesheet (`mdi-*` classes) and an inline `<style>` with the theme tokens for `:root,[data-theme="dark"]` and `[data-theme="light"]`.
- The template binds values with `{{ expr }}` and uses `<sc-for list="{{ items }}" as="x">` and `<sc-if>` for loops and conditionals.
- `<script type="text/x-dc" data-dc-script data-props="...">` holds the logic. It must define `class Component extends DCLogic`. `renderVals()` returns the object the template binds against, and state changes go through `this.setState`. `data-props` declares editor props (`theme`: dark|light, `showGuidelines`: boolean).
- Page content (docs tables, color roles, type scale, spacing, decisions, changelog, i18n strings `T`) lives in top-level `const` data at the start of the script.

### Generated and vendored files

- `design/support.js` is generated (`dc-runtime`, "do not edit").
- `design/_runtime/` is the viewer shim plus frozen export copies. It is not part of the design.
- `design/_ds/nocturne-*/` is the vendored Nocturne design system (`styles.css`, `_ds_bundle.js`, manifest). The pages don't link its stylesheet; they inline their own tokens derived from it.

## Design rules (from `design/_ds/nocturne-*/readme.md`)

The packages must look like the pages. The rules in AGENTS.md come from Nocturne:
- Dark blue-grey ground `#161826`, text `#e9e9ed`, a single blurple accent `#9184d9`. Low chroma everywhere except the accent.
- Take colors, spacing, radii and shadows from tokens. Don't hard-code new hex or px values, and use no pure black or white.
- Primary buttons are outlined (accent border on transparent), not filled. Don't flood areas with the accent.
- Headings weigh at most 500. Hierarchy comes from size and space. Layouts are left-aligned and compact.
- Theme every interactive element's hover and pressed states from the accent ramp, and give it a `:focus-visible` state that switches the border (and label) to `--jgl-focus` with a 3px `--jgl-focus-soft` ring, as on the Jagel page (plain elements get a 2px `--jgl-focus` outline from the base styles). Never leave browser defaults.
- For paragraph-size accent text, use the light text step (`--jgl-primary-text`), not the base accent, which only reaches about 3:1 contrast.
