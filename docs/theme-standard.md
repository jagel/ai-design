# Theme standard

Every Jagel-UI theme must meet this standard before it ships in `@jagel/ui-tokens`. Today there is one theme family, **Jagel**, in dark and light (`jagel-dark`, the default, and `jagel-light`). It meets the standard.

The rules come from the Nocturne design system that Jagel is built on (`design/_ds/nocturne-*/readme.md`). The parts that tokens can prove are tested on every `pnpm test`. The rest are checked with the components (Phase 2) and in review.

## 1. Tokens

| Rule | Checked by |
|---|---|
| A theme family has a **dark and a light** theme, named `<family>-dark` and `<family>-light` | `scripts/theme-standard.mjs` |
| The family has the full scale: `font` (sans, mono), `space`, `radius`, `control` and `text` (h1–h4, title, body, small, overline, mono, code), with **the same keys as Jagel** | `scripts/check-values.mjs` (key parity) |
| Each theme has every color role and `shadow.sm`, `shadow.md` and `shadow.lg`, with the same keys as Jagel | `scripts/check-values.mjs` |
| Every value comes from a design reference, or is marked `$extensions.jgl.derived` with a reason | `scripts/check-values.mjs` |

Color roles: `bg`, `surface`, `surface-2`, `surface-3`, `border`, `border-strong`, `text`, `muted`, `subtle`, `scrim`, and for each of `primary`, `secondary`, `warning`, `error` and `focus`: the color itself, `on-<role>`, `<role>-soft` and `<role>-text`.

## 2. Contrast (WCAG 2.2 AA)

Tested for every theme by `scripts/contrast.mjs`. Colors with transparency are composited over the background first.

| Foreground | Background | Minimum |
|---|---|---|
| `text`, `muted`, `subtle` | `bg`, `surface`, `surface-2` | 4.5:1 |
| `<role>-text` (paragraph-size accent text) | `bg`, `surface` | 4.5:1 |
| `on-<role>` | `<role>` | 4.5:1 |
| `<role>` (accent: borders, icons, focus ring) | `bg` | 3:1 |

A pair that fails can only ship if it's listed in `packages/tokens/contrast-known-failures.json` while a decision is pending. The list is empty today.

## 3. Design rules

| Rule | Checked by |
|---|---|
| Headings (`text.h1`–`h4`, `text.title`) weigh **500 or less**. Hierarchy comes from size and space | `scripts/theme-standard.mjs` |
| **No pure black or white** colors. Translucent black is allowed for shadows and scrims | `scripts/theme-standard.mjs` |
| Low chroma everywhere except a single accent (`primary`). Don't flood areas with the accent | Review |
| **Primary buttons are outlined** (accent border on transparent), not filled | Components (Phase 2) |
| Every interactive element has hover and pressed states from the accent ramp, and a **visible `:focus-visible` state**: the border (and label) switch to `--jgl-focus` with a 3px `--jgl-focus-soft` ring, as on the Jagel page. Elements without their own style get a 2px `--jgl-focus` outline from the base styles. Never browser defaults | Components (Phase 2) |
| Disabled is 45% opacity | Components (Phase 2) |
| Paragraph-size accent text uses `--jgl-<role>-text`, not the base accent | Components (Phase 2) and review |
| Layouts are left-aligned and compact | Review |

## 4. Adding a theme

1. Add `family.<name>` and `theme.<name>-dark` / `theme.<name>-light` to `packages/tokens/tokens.json`, with the same keys as Jagel.
2. Teach `scripts/extract.mjs` and `scripts/spec.mjs` where the values come from (its design reference), and list any derived value with a reason.
3. Run `pnpm --filter @jagel/ui-tokens test`: `check-values`, the contrast check and the theme standard must all pass.
4. Run `pnpm --filter @jagel/ui-tokens naming-doc` and review `docs/tokens-naming.md`.
5. Update the snapshot (`vitest -u`) only after checking the diff of `tokens.css`.

## History

- **2026-12-04:** Halo, a second example theme, was removed (#21). It wasn't a brand in use, and it failed this standard: 7 contrast pairs, headings at 600, filled primary buttons, pure white, and 7 values the design didn't define. Its page stays in `design/` as a reference, an example of a theme that doesn't meet the standard.
