Status: Created
Reviewed by:

# Style Dictionary build: CSS, SCSS, TS

- **Type:** story
- **Epic:** p1-00-epic.md
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p1-02)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | Build config with custom formats. There's nothing to copy, and the plan keeps Style Dictionary with Claude |
| Claude | Good | |
| Jagel | Possible | |

## Goal

As an app developer, I want ready-to-use token files so that I can load one CSS file and switch themes with `data-theme`.

## Context

- Plan Phase 1.4:
  - `dist/tokens.css`: base values on `:root`; one block per theme (`[data-theme="jagel-dark"]` …); `jagel-dark` also on `:root` as the default
  - `dist/tokens.scss`, and `dist/tokens.ts` (typed constants plus a `themes` list)
- Every CSS variable starts with `--jgl-`.

## Task

- Style Dictionary (current major) config in `packages/tokens/`, with a custom format for the per-theme CSS blocks.
- `package.json`: `build` script, `exports` for `./tokens.css`, `./tokens.scss` and `.` (TS), and `files: ["dist"]`.

## Acceptance criteria

- [ ] `pnpm --filter @jagel/ui-tokens build` creates the three files
- [ ] A test HTML page (not committed) switches all four themes by changing `data-theme`
- [ ] `import { themes } from '@jagel/ui-tokens'` type-checks and lists the four themes

## Out of scope

- Tests (p1-05).
