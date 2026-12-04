Status: Accepted
Reviewed by: Jagel

# tokens.json: Halo themes

- **Type:** story
- **Epic:** p1-00-epic.md
- **Owner (recommended):** qwen (Claude runs it, reviews it, and fixes or re-runs it within this story)
- **Labels:** story, agent:qwen, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p1-01)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | Good | Copies the finished `jagel-dark` and `jagel-light` blocks and fills in Halo values from a small input file. `check-values` proves it right or wrong. A good real test of qwen with exact values |
| Claude | Good | Reviews it, and does it itself after two failed qwen attempts |
| Jagel | Possible | Doable by hand, but it's exactly qwen's kind of task |

## Goal

As a Halo user, I want `halo-dark` and `halo-light` in `tokens.json` so that `data-theme="halo-dark"` and `"halo-light"` work like the Jagel themes.

## Context

- Pattern: `theme.jagel-dark` and `theme.jagel-light` in `packages/tokens/tokens.json` (p1-01).
- Input: the small Halo file Claude wrote in p1-01 (the two `<style>` lines and the Halo rows of the naming map). Never the full page.
- Shadows, scales and fonts follow the design answers in p1-01.

## Task (qwen instruction, run with `tools/qwen-task.sh`)

- **Files to touch:** `packages/tokens/tokens.json` (add `theme.halo-dark` and `theme.halo-light` only)
- **Read:** the Halo input file
- **Rules:** the same keys in the same order as the Jagel themes; copy the values exactly (keep uppercase hex and `rgba()` as written); change no other part of the file

## Acceptance criteria

- [ ] `check-values` passes for all four themes
- [ ] The Halo themes have exactly the same keys as the Jagel themes (checked by script)
- [ ] The diff touches only the two new blocks
- [ ] The PR notes how many qwen attempts it took and what Claude changed

## Out of scope

- Changing Halo's design.
