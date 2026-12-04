Status: Accepted
Reviewed by: Jagel

# Theme standard, and remove Halo

- **Type:** story
- **Epic:** #13 (Phase 1)
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (before #17)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | Writing the standard is a design decision, and removing Halo touches the build, tests, generators and docs together |
| Claude | Good | Knows where Halo is wired in (tokens, spec, extract, naming map, tests, docs) |
| Jagel | Good (as decider) | Confirms the rules in the standard |

## Goal

As the design-system owner, I want one written, tested standard that every theme must meet, and only the themes that meet it in the package, so that `@jagel/ui-tokens` ships Jagel (dark and light) and anyone adding a theme later knows exactly what "done" means.

## Context

- Decision (jagel, 2026-12-04): Halo was only an example, not a brand we need. **Remove it.** Jagel is the theme in use.
- Halo failed: 7 WCAG contrast pairs, heading weight 600, filled primary buttons, pure white, an incomplete scale (7 derived values).
- The multi-theme setup stays (the `family` layer and one `[data-theme]` block per theme), so a future theme only needs to add tokens that pass the standard.

## Task

1. **`docs/theme-standard.md`**: what every theme must have and pass:
   - **Tokens:** the full set, with the same keys as Jagel (colors, shadows sm/md/lg, fonts, space, radius, control, text), in dark **and** light.
   - **Contrast (WCAG AA):** body, muted and subtle text 4.5:1 on bg, surface and surface-2; `*-text` 4.5:1; `on-*` 4.5:1 on its color; accents 3:1 on bg.
   - **Design rules (from Nocturne):**
     - headings (h1–h4, title) weigh 500 or less
     - no pure black or white
     - primary buttons outlined, not filled
     - a 2px `:focus-visible` accent ring
     - hover and pressed states from the accent ramp
     - disabled at 45% opacity
     - paragraph-size accent text uses `*-text`
   - **Source:** every value comes from a design reference or is listed as derived, with a reason.
   - **How to add a theme:** a checklist.
2. **Automated checks** (`pnpm test`) for the parts that tokens can prove:
   - key parity (exists)
   - contrast (exists)
   - heading weight 500 or less
   - no pure black or white (`#000`, `#fff`, `rgb(0,0,0)`, `oklch(0 0 0)`, `oklch(1 0 0)` and similar)
   - every theme has dark and light

   The component rules (outlined primary, focus ring, states, disabled) are checked in Phase 2, and the standard says so.
3. **Remove Halo:**
   - `tokens.json`: delete `family.halo`, `theme.halo-dark` and `theme.halo-light`
   - `scripts/extract.mjs`, `spec.mjs`, `naming-doc.mjs`: delete the Halo parts and its derived values; regenerate `docs/tokens-naming.md` with Jagel only
   - delete `tools/aider/tasks/p1-02-halo-input.md`
   - `contrast-known-failures.json` becomes empty. Keep the file and the mechanism for future themes
   - update the tests and the snapshot (two theme blocks plus `:root`)
4. **Docs:**
   - update `docs/implementation-plan.md` (themes: `jagel-dark` and `jagel-light`; the decision recorded), README.md, AGENTS.md and CLAUDE.md
   - comment on #17 that its "Switch themes" example uses `data-theme="jagel-light"`

## Acceptance criteria

- [ ] `docs/theme-standard.md` exists, and every automated rule in it has a test
- [ ] No Halo in `packages/`, `docs/` (except the decision record), `tools/`, README, AGENTS.md or CLAUDE.md
- [ ] `dist/tokens.css` has `:root`, `jagel-dark` and `jagel-light` only, and Jagel passes every standard check with no known failures
- [ ] A test theme that breaks each automated rule fails with a clear message (checked once, not committed)
- [ ] `pnpm lint`, `format:check`, `build` and `test` pass

## Out of scope

- Component styles that follow the rules (Phase 2).
- Changing Jagel's design.

## Question for review

- **`design/Halo UI Guidelines.dc.html`:** keep it in `design/` as an untouched reference (my recommendation: `design/` is never edited, and the page shows a theme that **doesn't** meet the standard), or delete it?
