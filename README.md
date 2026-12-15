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
| `apps/storybook-config` | What the Storybooks share: theme switching and props tables |
| `ai/jagel-ui` | The AI guide: teaches coding assistants how to use the kit; shipped with the packages |
| `design/` | The original design reference: the Jagel guideline page (and the Halo example page), the Nocturne design system they're based on, and their viewer runtime. Never edited |
| `docs/` | The implementation plan, the [theme standard](docs/theme-standard.md) and other design documents |
| `tools/` | Repo tooling, such as the local-model task runner |
| `user-stories/` | Story drafts, reviewed before they become GitHub issues |

## Commands

Needs Node 26 (see `.nvmrc`) and pnpm 12.

```bash
pnpm install        # install all workspace packages
pnpm build          # build every package
pnpm test           # test every package
pnpm lint           # ESLint
pnpm format         # Prettier (format:check to only check)
pnpm docs:dev       # the docs site on http://localhost:6006
pnpm docs:build     # the docs site as static files, in apps/docs/storybook-static
pnpm changeset      # describe a change to a published package, for the changelog
```

The four `@jagel/ui-*` packages are versioned together. Changes are compared against `development`; releases are published from `master`. See [docs/releasing.md](docs/releasing.md).

## Viewing the design

Serve the folder and open a page through the server:

```bash
cd design && python3 -m http.server
# open http://localhost:8000/Jagel%20UI%20Guidelines.dc.html
```

Double-clicking a page also works, but it shows the page as it was exported and doesn't pick up edits.

## Usage

```bash
npm install @jagel/ui-css @jagel/ui-react @phosphor-icons/react   # React
npm install @jagel/ui-css @jagel/ui-angular                       # Angular
```

```html
<html data-theme="jagel-dark">   <!-- jagel-dark | jagel-light -->
```

Setup and examples are in each package's README and on the docs site, which will be public at `https://jagel.github.io/ai-design/` from the first release.

## How work is done

- **Stories:** drafted in `user-stories/`, then created as GitHub issues once accepted. See [user-stories/README.md](user-stories/README.md).
- **Branches:** one per epic, `story/claude_qwen_<epic#>` from `feature/beta`, merged by pull request.
- **Agents:** every coding agent follows [AGENTS.md](AGENTS.md).
- **Local model:** routine tasks are delegated to qwen3-coder:30b through Aider with `tools/qwen-task.sh`. See [tools/aider/README.md](tools/aider/README.md).

## License

[MIT](LICENSE) © 2026 jagel
