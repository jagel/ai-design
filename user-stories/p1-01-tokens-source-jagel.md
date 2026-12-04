Status: Accepted
Reviewed by: Jagel
Issue: #14

# Token source: naming map, tokens.json (base + Jagel) and value check

- **Type:** story
- **Epic:** p1-00-epic.md
- **Owner (recommended):** claude (jagel answers the design questions below during review)
- **Labels:** story, agent:claude, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta`

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | Naming and token structure are design decisions, and they set the pattern p1-02 copies. The source pages are too large for its context |
| Claude | Good | Extracts the values with a script, proposes the names and builds the DTCG structure |
| Jagel | Good (as decider) | The design questions below are your call |

## Goal

As the design-system owner, I want every value from both guideline pages mapped to a `--jgl-*` name, and the shared base plus both Jagel themes in `tokens.json`, so that the Halo themes, the build and the docs all start from one checked source.

## Context

- Sources: the `<helmet>` `<style>` blocks of `design/Jagel UI Guidelines.dc.html` and `design/Halo UI Guidelines.dc.html`, and the scale data in their scripts (`TYPE`, `RADII`, spacing, shadows). `design/` is read, never edited.
- Plan naming: `--jgl-bg`, `--jgl-surface`, `--jgl-primary`, `--jgl-primary-text`, `--jgl-space-4`, `--jgl-radius-md`, `--jgl-shadow-md`…
- Format: W3C design tokens (DTCG: `$value`, `$type`, groups). Split into `base` (only what both families share, such as motion), a scale group per theme family (space, radius, type, control sizes, fonts) and `theme.<name>` (colors and shadows per mode). The exact layout is part of this story.

## Design decisions (jagel, 2026-12-04)

1. **Halo shadows:** derive `shadow-sm`, `shadow-md` and `shadow-lg` from Halo's single `--shadow`.
2. **Halo scales:** Halo **keeps its own** type and shape scale (headings at weight 600, radius 8/12/16/full, spacing 4/8/12/16/24/32/48, control heights 32/40/48). So spacing, radius, type and control sizes are **per theme family** (Jagel and Halo), and only what both truly share (for example motion) stays in `base`.
3. **Fonts:** per theme family (`--jgl-font-sans` and `--jgl-font-mono`: Inter/JetBrains Mono for Jagel, Geist/Geist Mono for Halo).
4. **Color format:** keep `oklch()` as written.

## Task

1. `packages/tokens/scripts/extract.mjs`: pulls the variables and scales out of both pages into JSON (no hand copying).
2. `docs/tokens-naming.md`: old name → new name → base or theme → the value in each of the 4 themes, plus the gaps between the themes.
3. `packages/tokens/tokens.json` with `base`, `theme.jagel-dark` and `theme.jagel-light`, following the decisions above, including the Jagel family's scales and fonts.
4. `packages/tokens/scripts/check-values.mjs` (`pnpm --filter @jagel/ui-tokens check-values`): compares `tokens.json` with the values the extract script pulls from the pages and fails on any difference. qwen's work in p1-02 is checked with it.
5. Write the input file for p1-02: the two Halo `<style>` lines and the Halo rows of the naming map, in a small file (never the whole page).

## Acceptance criteria

- [ ] Every variable and scale on both pages appears in the naming map (the extract script's count matches the table)
- [ ] `check-values` passes for `jagel-dark` and `jagel-light`
- [ ] Every token has `$value` and `$type` (valid DTCG)
- [ ] The p1-02 input file is under about 3k tokens
- [ ] `pnpm lint` and `format:check` pass

## Out of scope

- Halo themes (p1-02), the build and tests (p1-03).
