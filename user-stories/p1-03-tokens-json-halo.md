Status: Created
Reviewed by:

# tokens.json: Halo themes

- **Type:** story
- **Epic:** p1-00-epic.md
- **Owner (recommended):** qwen
- **Labels:** story, agent:qwen, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p1-02)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | Good | Copies the finished `jagel-dark`/`jagel-light` blocks and fills in Halo values from two short input lines. `check-values` proves it right or wrong. A good real test of qwen |
| Claude | Good | Reviews it, and does it itself after two failed qwen attempts |
| Jagel | Possible | Doable by hand, but it's exactly qwen's kind of task |

## Goal

As a Halo user, I want `halo-dark` and `halo-light` in tokens.json so that `data-theme="halo-dark|light"` works like the Jagel themes.

## Context

- Pattern: `theme.jagel-dark` and `theme.jagel-light` in `packages/tokens/tokens.json`.
- Input for qwen: **only** the two Halo `<style>` lines (`:root,[data-theme="dark"]{…}` and `[data-theme="light"]{…}`), saved by Claude to a small file, plus the Halo rows of `docs/tokens-naming.md`. Never the full page (about 35k tokens).
- Shadows and fonts follow the p1-01 decisions.

## Task (Aider instruction for qwen)

- **Files to touch:** `packages/tokens/tokens.json` (add `theme.halo-dark` and `theme.halo-light` only)
- **Copy the pattern from:** `theme.jagel-dark` / `theme.jagel-light` in the same file
- **Rules:** same keys in the same order as the Jagel themes; copy values exactly (keep uppercase hex and `rgba()` as written); don't change any other part of the file

## Acceptance criteria

- [ ] `check-values` passes for all four themes
- [ ] The Halo themes have exactly the same keys as the Jagel themes (checked by script)
- [ ] The diff touches only the two new blocks

## Out of scope

- Changing Halo's design.
