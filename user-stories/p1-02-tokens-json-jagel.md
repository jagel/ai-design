Status: Created
Reviewed by:

# tokens.json: base + Jagel themes, with a value check

- **Type:** story
- **Epic:** p1-00-epic.md
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p1-01)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | This sets the DTCG structure that p1-03 copies. qwen repeats patterns, it never sets one |
| Claude | Good | Token structure is kept with Claude in the plan |
| Jagel | Possible | Could write it by hand from the naming map, but it's slow and error-prone |

## Goal

As a package author, I want the shared base and both Jagel themes in DTCG format so that the build and the Halo themes have a pattern to follow.

## Context

- Names and values: `docs/tokens-naming.md` (p1-01).
- Format: W3C design tokens (`$value`, `$type`, groups). Split into `base` (space, radius, type scale, motion) and `theme.jagel-dark` / `theme.jagel-light` (colors, shadows, fonts).

## Task

- `packages/tokens/tokens.json` with `base`, `theme.jagel-dark` and `theme.jagel-light`.
- `packages/tokens/scripts/check-values.mjs`: compares tokens.json with the values the extract script (p1-01) pulls from the pages, and fails on any difference. qwen's Halo work in p1-03 is checked with this script.

## Acceptance criteria

- [ ] `check-values` passes for jagel-dark and jagel-light
- [ ] The JSON is valid DTCG (every token has `$value` and `$type`)

## Out of scope

- Halo themes (p1-03), the build (p1-04).
