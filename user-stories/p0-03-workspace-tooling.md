Status: Accepted
Reviewed by: Jagel

# pnpm workspace and root tooling

- **Type:** story
- **Epic:** p0-00-epic.md
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:0
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p0-01)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | Repo structure and build config stay with Claude (plan, "What goes where"). There's no pattern to copy yet |
| Claude | Good | Sets the conventions everything else follows |
| Jagel | Possible | Standard setup, but many small choices (ESLint flat config, Changesets fixed group) |

## Goal

As a developer, I want one workspace with shared TypeScript, lint, format and versioning so that every package is built and checked the same way.

## Context

- Plan Phase 0 tooling: pnpm workspaces, the current Node LTS, TypeScript, ESLint, Prettier, Changesets.
- Plan Phase 8: the four packages are versioned **together** (Changesets fixed group).
- npm org `@jagel`, public packages, MIT.

## Task

- Root `package.json`: `private: true`, `packageManager: pnpm@…`, `engines.node`, scripts `build`, `test`, `lint`, `format`, `format:check` that run across packages (`pnpm -r`).
- `pnpm-workspace.yaml`: `packages/*`, `apps/*`.
- `tsconfig.base.json`: strict, ES2022, `moduleResolution: bundler`.
- `eslint.config.js` (flat config, typescript-eslint), `.prettierrc`, `.prettierignore` (skips `design/`).
- `.nvmrc`, `.editorconfig`.
- `.changeset/config.json`: `fixed: [["@jagel/ui-tokens","@jagel/ui-css","@jagel/ui-react","@jagel/ui-angular"]]`, `access: public`, `baseBranch: development` (to be confirmed: which branch releases come from).
- Commit `pnpm-lock.yaml`.

## Acceptance criteria

- [ ] `pnpm install`, `pnpm lint` and `pnpm format:check` pass on a clean clone
- [ ] `pnpm changeset` works and lists the four package names (once p0-04 adds them)
- [ ] Nothing under `design/` is linted or reformatted

## Out of scope

- Per-package build configs (Phases 1, 4 and 5), Stylelint (Phase 2), CI (Phase 8).

> @claude: Question for you: should Changesets' `baseBranch` be `development` (the default branch now) or `master`? The plan's release workflow runs on pushes to `main`, which is now `master`.

> @jagel: the release branch is `master` for development purposes the `baseBranch` is `development`.