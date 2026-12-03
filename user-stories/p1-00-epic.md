Status: Created
Reviewed by:

# Phase 1: `@jagel/ui-tokens`

- **Type:** epic
- **Plan section:** docs/implementation-plan.md, Phase 1
- **Labels:** epic, phase:1
- **Milestone:** 0.1.0

## Goal

`packages/tokens/tokens.json` (W3C DTCG format) holds every value from both guideline pages, renamed to `--jgl-*`, for four themes: `jagel-dark` (default), `jagel-light`, `halo-dark` and `halo-light`. A Style Dictionary build produces `tokens.css`, `tokens.scss` and `tokens.ts`. Tests fail the build if the output changes unexpectedly or a color pair loses contrast.

## Stories

- [ ] p1-01-token-naming.md: inventory of both pages and the `--jgl-*` naming map (Claude; jagel decides open points)
- [ ] p1-02-tokens-json-jagel.md: `tokens.json` base + Jagel themes, and a value-check script (Claude)
- [ ] p1-03-tokens-json-halo.md: Halo themes, copying the Jagel structure (qwen)
- [ ] p1-04-style-dictionary.md: Style Dictionary build to CSS, SCSS and TS (Claude)
- [ ] p1-05-token-tests.md: snapshot test and WCAG contrast check (Claude)
- [ ] p1-06-tokens-readme.md: package README with usage examples (qwen draft, Claude edits)

Order: p1-01 → p1-02 → p1-03 and p1-04 (in parallel) → p1-05 → p1-06.

## Out of scope

- Component CSS (Phase 2), icons (Phase 3), publishing (Phase 8).

## Notes / design

What the pages hold today (from the `<helmet>` styles):
- **Jagel:** about 30 color, shadow and scrim variables per mode (`--bg`, `--surface`…`--surface-3`, `--primary`, `--primary-soft`, `--primary-text`, secondary/warning/error/focus sets, `--shadow-sm|md|lg`, `--scrim`), mixing hex and `oklch()`. The space, radius and type scales are `--jg-*` names in the page's script data (`TYPE`, `RADII`…).
- **Halo:** the same color roles, but uppercase hex and `rgba()` soft colors, and **only one `--shadow`** (no sm, md or lg).
- So p1-01 has to decide how Halo fills in `shadow-sm`, `shadow-md` and `shadow-lg`, and whether Halo shares Jagel's space, radius and type scale.
