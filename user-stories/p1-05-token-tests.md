Status: Created
Reviewed by:

# Token tests: snapshot and WCAG contrast check

- **Type:** story
- **Epic:** p1-00-epic.md
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p1-04)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | Possible | Could write the snapshot test. The contrast checker (oklch to sRGB math, choosing the pairs) needs care, so Claude does that |
| Claude | Good | Sets the first test pattern, which qwen copies in Phases 4 and 5 |
| Jagel | Possible (as decider) | Confirms which pairs must pass and at which level |

## Goal

As the design-system owner, I want the build to fail if a token change breaks the output or the contrast so that themes stay accessible.

## Context

- Plan Phase 1.5: snapshot the generated CSS; fail if a text/ground pair drops below WCAG AA (4.5:1), or an accent/ground pair below 3:1.
- Proposed pairs for each theme: `text`, `muted` and `subtle` on `bg`, `surface` and `surface-2`; each `*-text` on `bg` and `surface`; each `on-*` on its color; each accent (`primary`, `focus`…) on `bg` (3:1).
- Vitest, matching later phases.

## Acceptance criteria

- [ ] `pnpm --filter @jagel/ui-tokens test` runs the snapshot and contrast tests
- [ ] Making a color worse on purpose fails the test with a clear message (theme, pair, ratio)
- [ ] Any pair that fails today is reported to jagel, not hidden or skipped

## Out of scope

- Component contrast (axe tests in Phases 4 and 5).

> @claude: Note: `--subtle` on `--surface-2` may already be below 4.5:1 in some themes. If so, I'll list it for you to decide (change the token, or class it as non-text).
