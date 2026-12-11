Status: Accepted
Reviewed by: jagel
Issue: #56

# AI guide core: SKILL.md, generators, example checker and the pattern examples

- **Type:** story
- **Epic:** p6-00-epic.md (#36 once updated)
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:6
- **Milestone:** 0.1.0
- **Branch:** the epic branch `story/claude_qwen_<epic#>`, from `feature/beta`

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | It sets the pattern and the tooling that qwen's story copies; it also needs judgment on what the core rules are |
| Claude | Good | Knows the components, the theme standard and the decisions behind them |
| Jagel | Possible | Could write `SKILL.md`, but the generators and checker are tooling work |

## Goal

As a developer using an AI assistant, I want a guide that tells the assistant how to use Jagel-UI and lists the real props and tokens, so that the code it writes works on the first try and follows the design rules.

## Context

- Packages: `@jagel/ui-tokens` (`packages/tokens/tokens.json`, W3C format, themes `jagel-dark` / `jagel-light`), `@jagel/ui-css`, `@jagel/ui-react` (Button, Icon, IconButton, TextLine, ThemeProvider/useTheme), `@jagel/ui-angular` (`button[jgl-button]`, `jgl-icon`, `jgl-icon-button`, `jgl-text-line`, `JglThemeService`).
- Rules the guide must state come from `AGENTS.md`, `docs/theme-standard.md`, `docs/tokens-naming.md` and `docs/icons.md`: `jgl-` prefix, `--jgl-*` tokens only (no raw hex or px), Phosphor icons only, `data-theme="jagel-dark|jagel-light"` on the root, component options are the `data-*` attributes.
- `packages/tokens/scripts/naming-doc.mjs` already turns tokens into a doc; reuse its reading code where it fits.
- The guide is written for any assistant: no tool-specific instructions.

## Task

- **Files to create:**
  - `ai/jagel-ui/SKILL.md`: purpose, install (CSS only, React, Angular), the core rules above, the theme switch (CSS attribute, `ThemeProvider`/`useTheme`, `JglThemeService`), a short do/don't list, and pointers to each reference file.
  - `tools/ai-guide/generate.mjs` (`pnpm ai:generate`): writes the generated sections of `references/react.md` and `references/angular.md` (one props/inputs table per component: name, type, default, description from the JSDoc), and all of `references/tokens.md` and `references/themes.md` (every token per group, and each theme's values). Uses the TypeScript compiler API (decided in the epic). Generated sections sit between `<!-- generated:start -->` / `<!-- generated:end -->` markers, so hand-written examples around them are kept.
  - `pnpm ai:generate --check`: exits non-zero when a generated file is out of date (Phase 8 CI will call it).
  - `tools/ai-guide/check-examples.mjs` (`pnpm ai:check-examples`): extracts the fenced code blocks from `react.md`, `angular.md` and `patterns.md` and checks them:
    - ```` ```tsx ```` blocks are type-checked against `@jagel/ui-react`'s source.
    - ```` ```ts ```` / ```` ```html ```` Angular blocks: every `jgl-*` selector, input name and import must exist in `@jagel/ui-angular`'s public API (checked against the same metadata the generator reads).
    - Every block: no raw hex colors, no `px` values, no non-Phosphor icon names, only `--jgl-*` custom properties.
  - **Pattern examples** (one of each kind, for qwen to copy in p6-02): the Button section of `react.md`, the Button section of `angular.md`, and one pattern in `patterns.md` (a sign-in form with TextLine + Button, in React and Angular).
- **Root `package.json`:** add the `ai:generate` and `ai:check-examples` scripts.
- **Docs:** a short `tools/ai-guide/README.md`, and a line in `CLAUDE.md`/`AGENTS.md` saying to run `pnpm ai:generate` after changing a component's props or the tokens.

## Acceptance criteria

- [ ] `pnpm ai:generate` creates the four reference files; running it twice gives no diff
- [ ] Changing a prop's JSDoc or a token value and running `pnpm ai:generate --check` fails until it's regenerated
- [ ] `pnpm ai:check-examples` passes on the pattern examples, and fails on a deliberately wrong prop name, a raw hex color and an unknown icon (shown in the PR)
- [ ] Every file has the `Jagel-UI vX.Y.Z` header
- [ ] Build, tests, lint and format check pass

## Out of scope

- Examples for IconButton, TextLine, Icon and the other patterns (p6-02)
- Copying into the packages and the `jagel-ui-ai` command (p6-03)
