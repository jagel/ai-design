Status: Accepted
Reviewed by: Jagel
Issue: #16

# Token build (CSS, SCSS, TS) and tests (snapshot, WCAG contrast)

- **Type:** story
- **Epic:** p1-00-epic.md
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p1-02)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | Build config with custom formats, and the first test pattern (which qwen copies in later phases). The plan keeps Style Dictionary with Claude |
| Claude | Good | |
| Jagel | Possible (as decider) | Confirms which color pairs must pass, and decides on any pair that fails today |

## Goal

As an app developer, I want ready-to-use token files so that I can load one CSS file and switch themes with `data-theme`. As the design-system owner, I want the build to fail if a token change breaks the output or the contrast, so that the themes stay accessible.

## Context

- Plan Phase 1.4:
  - `dist/tokens.css`: base values on `:root`, then one block per theme (`[data-theme="jagel-dark"]` and so on); `jagel-dark` also applies on `:root` as the default
  - `dist/tokens.scss`, and `dist/tokens.ts` (typed constants plus a `themes` list)
- Plan Phase 1.5: snapshot the generated CSS, and fail if a text/ground pair drops below WCAG AA (4.5:1) or an accent/ground pair below 3:1.
- Proposed pairs for each theme:
  - `text`, `muted` and `subtle` on `bg`, `surface` and `surface-2`
  - each `*-text` on `bg` and `surface`
  - each `on-*` on its color
  - each accent (`primary`, `focus`…) on `bg`, at 3:1
- Vitest, matching later phases.

## Task

1. Style Dictionary (current major) config in `packages/tokens/`, with a custom format for the per-theme CSS blocks. Every variable starts with `--jgl-`.
2. `package.json`: a `build` script; `exports` for `./tokens.css`, `./tokens.scss` and `.` (TS); `files: ["dist"]`.
3. Tests (`pnpm --filter @jagel/ui-tokens test`): a snapshot of `tokens.css`, and the contrast check (oklch and rgba converted to sRGB).

## Acceptance criteria

- [ ] `pnpm build` creates the three files, and every variable starts with `--jgl-`
- [ ] A test page (not committed) switches all four themes by changing `data-theme`
- [ ] `import { themes } from '@jagel/ui-tokens'` type-checks and lists the four themes
- [ ] Making a color worse on purpose fails the test with a clear message (theme, pair, ratio)
- [ ] Any pair that fails today is reported to jagel to decide (change the token, or class it as non-text), not hidden or skipped. `--subtle` on `--surface-2` may be one
- [ ] `pnpm lint`, `format:check`, `build` and `test` pass

## Out of scope

- Component contrast (axe tests in Phases 4 and 5), the README (p1-04).
