# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

An export of a Claude design project (synced to GitHub `jagel/ai-design`, see `github.md`). There is no build system, package manager, linter or test suite. The deliverables are two self-contained UI-guideline pages:

- `Jagel UI Guidelines.dc.html` — the main guidelines page, built from the Nocturne design system (Inter / JetBrains Mono, `--jg-*` tokens, EN/ES strings).
- `Halo UI Guidelines.dc.html` — a sibling guidelines page in the same format (Geist / Geist Mono).

## Viewing

Serve the folder and open a page through the server; this is required after editing:

```
python3 -m http.server
# then open http://localhost:8000/Jagel%20UI%20Guidelines.dc.html
```

Opening a page straight from disk (`file://`) works only through `_runtime/open-from-disk.js`, which reads the frozen copies in `_runtime/files/`. Those copies do **not** pick up edits, so a page opened from disk shows stale content.

## `.dc.html` page format

Each page is one HTML file that `support.js` (the generated dc-runtime, React-based, with React in `_runtime/`) parses and renders:

- `<x-dc>` holds the template. A `<helmet>` block at the top carries fonts, the Material Design Icons CDN stylesheet (`mdi-*` classes) and an inline `<style>` with the theme tokens for `:root,[data-theme="dark"]` and `[data-theme="light"]`.
- The template binds values with `{{ expr }}` and uses `<sc-for list="{{ items }}" as="x">` and `<sc-if>` for loops and conditionals.
- `<script type="text/x-dc" data-dc-script data-props="...">` holds the logic. It must define `class Component extends DCLogic`. `renderVals()` returns the object the template binds against, and state changes go through `this.setState`. `data-props` declares editor props (`theme`: dark|light, `showGuidelines`: boolean).
- Page content (docs tables, color roles, type scale, spacing, decisions, changelog, i18n strings `T`) lives in top-level `const` data at the start of the script. To change content, edit that data, not the markup.

## Files not to edit

- `support.js` is generated (`dc-runtime`, "do not edit").
- `_runtime/` is the viewer shim plus frozen export copies. It is not part of the design.
- `_ds/nocturne-*/` is the vendored Nocturne design system (`styles.css`, `_ds_bundle.js`, manifest). Treat it as reference. The pages don't link its stylesheet; they inline their own tokens derived from it.

## Design rules (from `_ds/nocturne-*/readme.md`)

Keep pages consistent with Nocturne:
- Dark blue-grey ground `#161826`, text `#e9e9ed`, a single blurple accent `#9184d9`. Low chroma everywhere except the accent.
- Take colors, spacing, radii and shadows from tokens/variables. Don't hard-code new hex or px values, and use no pure black or white.
- Primary buttons are outlined (accent border on transparent), not filled. Don't flood areas with the accent.
- Headings weigh at most 500. Hierarchy comes from size and space. Layouts are left-aligned and compact.
- Theme every interactive element's hover and pressed states from the accent ramp, and use a `:focus-visible` 2px accent outline. Never leave browser defaults.
- For paragraph-size accent text, use the light text step (`--primary-text` / `--color-accent-300`), not the base accent, which only reaches about 3:1 contrast.
