Status: Accepted
Reviewed by: Jagel
Issue: #13

# Phase 1: `@jagel/ui-tokens`

- **Type:** epic
- **Plan section:** docs/implementation-plan.md, Phase 1
- **Labels:** epic, phase:1
- **Milestone:** 0.1.0

## Goal

`packages/tokens/tokens.json` (W3C DTCG format) holds every value from both guideline pages, renamed to `--jgl-*`, for four themes: `jagel-dark` (default), `jagel-light`, `halo-dark` and `halo-light`. A Style Dictionary build produces `tokens.css`, `tokens.scss` and `tokens.ts`. Tests fail the build if the output changes unexpectedly or a color pair loses contrast. The package has a README.

## Stories

One story per run of work by the same worker:

- [ ] p1-01-tokens-source-jagel.md: extract the tokens from both pages, the `--jgl-*` naming map, `tokens.json` with base + Jagel themes, and the value-check script (Claude; jagel answers the design questions in it)
- [ ] p1-02-tokens-halo.md: Halo themes in `tokens.json`, copied from the Jagel structure (qwen)
- [ ] p1-03-tokens-build-tests.md: Style Dictionary build, snapshot test and WCAG contrast check (Claude)
- [ ] p1-04-tokens-readme.md: package README with usage examples (qwen; Claude reviews and fixes within the story)

They run in this order. Each one needs the one before it.

## Out of scope

- Component CSS (Phase 2), icons (Phase 3), publishing (Phase 8).

## Notes / design

What the pages hold today (from the `<helmet>` styles):
- **Jagel:** about 30 color, shadow and scrim variables per mode (`--bg`, `--surface`…`--surface-3`, `--primary`, `--primary-soft`, `--primary-text`, secondary/warning/error/focus sets, `--shadow-sm|md|lg`, `--scrim`), mixing hex and `oklch()`. The space, radius and type scales are `--jg-*` names in the page's script data (`TYPE`, `RADII`…).
- **Halo:** the same color roles, but uppercase hex and `rgba()` soft colors, **only one `--shadow`**, and its own type and shape scale (headings at weight 600, radius 8/12/16/full, spacing 4–48, control heights 32/40/48).
