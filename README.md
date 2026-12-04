# Jagel-UI

A standard UI kit for React and Angular projects. Jagel-UI provides one set of design tokens, one stylesheet, and thin component libraries for each framework, so every project looks and behaves the same.

> **Status: in development.** No packages are published yet. See the [implementation plan](docs/implementation-plan.md).

## Repo layout

| Path | What it is |
|---|---|
| `packages/tokens` | `@jagel/ui-tokens`: design tokens (colors, type, spacing, radii, shadows) as CSS variables, SCSS and TypeScript |
| `packages/css` | `@jagel/ui-css`: component styles (`.jgl-*` classes); also usable with plain HTML |
| `packages/react` | `@jagel/ui-react`: React components |
| `packages/angular` | `@jagel/ui-angular`: Angular standalone components |
| `apps/storybook-react`, `apps/storybook-angular` | Storybook for each framework |
| `apps/docs` | The public docs site, combining both Storybooks |
| `design/` | The original design reference: the Jagel guideline page (and the Halo example page), the Nocturne design system they're based on, and their viewer runtime. Never edited |
| `docs/` | The implementation plan, the [theme standard](docs/theme-standard.md) and other design documents |
| `tools/` | Repo tooling, such as the local-model task runner |
| `user-stories/` | Story drafts, reviewed before they become GitHub issues |

The packages are empty skeletons for now; Phase 1 of the plan starts with the tokens.

## Commands

Needs Node 26 (see `.nvmrc`) and pnpm 12.

```bash
pnpm install        # install all workspace packages
pnpm build          # build every package
pnpm test           # test every package
pnpm lint           # ESLint
pnpm format         # Prettier (format:check to only check)
pnpm changeset      # describe a change to a published package, for the changelog
```

The four `@jagel/ui-*` packages are versioned together. Changes are compared against `development`; releases are published from `master`.

## Viewing the design

Serve the folder and open a page through the server:

```bash
cd design && python3 -m http.server
# open http://localhost:8000/Jagel%20UI%20Guidelines.dc.html
```

Double-clicking a page also works, but it shows the page as it was exported and doesn't pick up edits.

## Planned usage

```bash
npm i @jagel/ui-react     # or @jagel/ui-angular
```

```html
<html data-theme="jagel-dark">   <!-- jagel-dark | jagel-light -->
```

Also planned:
- Phosphor icons.
- Public Storybook docs at `https://jagel.github.io/ai-design/`.
- A tool-agnostic AI guide (`SKILL.md` format) that teaches coding assistants how to use the kit.

## How work is done

- **Stories:** drafted in `user-stories/`, then created as GitHub issues once accepted. See [user-stories/README.md](user-stories/README.md).
- **Branches:** `story/<issue#>_<model>` from `feature/beta`, merged by pull request.
- **Agents:** every coding agent follows [AGENTS.md](AGENTS.md).
- **Local model:** routine tasks are delegated to qwen3-coder:30b through Aider with `tools/qwen-task.sh`. See [tools/aider/README.md](tools/aider/README.md).

## License

[MIT](LICENSE) © 2026 jagel
