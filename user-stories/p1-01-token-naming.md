Status: Created
Reviewed by:

# Token inventory and `--jgl-*` naming map

- **Type:** story
- **Epic:** p1-00-epic.md
- **Owner (recommended):** claude (jagel decides the open points)
- **Labels:** story, agent:claude, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta`

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | Naming and theme structure are design decisions (plan: kept with Claude), and the source pages are too large for its context |
| Claude | Good | Extracts everything with a script and proposes names |
| Jagel | Good (as decider) | The open points below are your call, not a technical one |

## Goal

As the design-system owner, I want one table that maps every value on both pages to its new `--jgl-*` name so that tokens.json, the CSS and the docs all use the same names.

## Context

- Sources: the `<helmet>` `<style>` blocks of `design/Jagel UI Guidelines.dc.html` and `design/Halo UI Guidelines.dc.html`, and the scale data in their scripts (`TYPE`, `RADII`, spacing, shadows).
- Plan naming: `--jgl-bg`, `--jgl-surface`, `--jgl-primary`, `--jgl-primary-text`, `--jgl-space-4`, `--jgl-radius-md`, `--jgl-shadow-md`…

## Task

- A script (`scripts/extract-tokens.mjs`) that pulls the variables and scales out of both pages into JSON. It's reused by the value check in p1-02.
- `docs/tokens-naming.md`: old name → new name → base or theme → the value in each of the 4 themes, plus a list of gaps.

## Open points (need your decision)

1. Halo has one `--shadow`. Should it get `shadow-sm|md|lg` derived from it (recommended), or keep one shadow?
2. Should Halo use Jagel's space, radius and type scales (shared **base**), or its own? Note: the Halo page has its **own** scale today: headings at weight **600** (the Nocturne rule says 500 or less), radius 8/12/16/full, spacing 4/8/12/16/24/32/48, and control heights 32/40/48. Sharing the base would change how Halo looks; keeping its own means part of the "base" becomes per theme.
3. Fonts: should `--jgl-font-sans` and `--jgl-font-mono` be per theme (Inter/JetBrains Mono vs. Geist/Geist Mono)? I recommend per theme.
4. Should we keep `oklch()` as authored, or convert to hex for older browsers? I recommend keeping oklch, which is supported by all current browsers.

## Acceptance criteria

- [ ] Every variable and scale on both pages appears in the table (the script's count matches the table)
- [ ] The open points are answered here before p1-02 starts

## Out of scope

- Writing tokens.json (p1-02).
