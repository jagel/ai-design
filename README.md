# Jagel-UI

A standard UI kit for React and Angular projects. Jagel-UI provides one set of design tokens, one stylesheet, and thin component libraries for each framework, so every project looks and behaves the same.

> **Status: in design.** No packages are published yet. This repo currently holds the design reference and the [implementation plan](docs/implementation-plan.md).

## What's here now

| Path | What it is |
|---|---|
| `Jagel UI Guidelines.dc.html` | The main design: tokens, foundations and components, in dark and light |
| `Halo UI Guidelines.dc.html` | The Halo theme, in dark and light |
| `_ds/` | The Nocturne design system the guidelines are based on |
| `support.js`, `_runtime/` | The runtime that renders the guideline pages. Not part of the design |
| `docs/implementation-plan.md` | How the libraries will be built and released |

The pages and their runtime move into `design/` when the library is set up (Phase 0 of the plan).

### Viewing the design

Double-click a guideline page to open it in a browser. This shows the page as it was exported. To see edits you've made, serve the folder and open the page through the server:

```bash
python3 -m http.server
# open http://localhost:8000/Jagel%20UI%20Guidelines.dc.html
```

## Planned packages

| Package | Purpose |
|---|---|
| `@jagel/ui-tokens` | Design tokens (colors, type, spacing, radii, shadows) as CSS variables, SCSS and TypeScript |
| `@jagel/ui-css` | Component styles (`.jgl-*` classes); also usable with plain HTML |
| `@jagel/ui-react` | React components |
| `@jagel/ui-angular` | Angular standalone components |

Planned usage, once published:

```bash
npm i @jagel/ui-react     # or @jagel/ui-angular
```

```html
<html data-theme="jagel-dark">   <!-- jagel-dark | jagel-light | halo-dark | halo-light -->
```

Also planned:
- Phosphor icons.
- Public Storybook docs at `https://jagel.github.io/ai-design/`.
- A tool-agnostic AI guide (`SKILL.md` format) that teaches coding assistants how to use the kit.

## Local model tasks

Routine tasks are delegated to a local model (qwen3-coder:30b through Aider) with `tools/qwen-task.sh`. See [tools/aider/README.md](tools/aider/README.md).

## License

[MIT](LICENSE) © 2026 jagel
