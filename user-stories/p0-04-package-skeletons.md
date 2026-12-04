Status: Accepted
Reviewed by: Jagel
Issue: #5

# Package and app skeletons

- **Type:** story
- **Epic:** p0-00-epic.md
- **Owner (recommended):** qwen (Claude builds `packages/tokens` first as the pattern)
- **Labels:** story, agent:qwen, phase:0
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p0-03)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | Good | Copies a finished folder (`packages/tokens`) to three more with new names. Small inputs, easy to check. A low-risk first task for qwen |
| Claude | Good | Builds the first skeleton (the pattern) and reviews the copies |
| Jagel | Possible | Simple, but it's exactly the repetitive work qwen is meant for |

## Goal

As a developer, I want every planned package and app folder to exist with a valid `package.json` so that the workspace, Changesets and later phases have somewhere to put code.

## Context

- Pattern (Claude, part of this story): `packages/tokens/` with `package.json` (`name: @jagel/ui-tokens`, `version: 0.0.0`, `license: MIT`, `publishConfig.access: public`, `repository` field with `directory`), `README.md` (one paragraph, from the plan's package table) and `src/index.ts` (`export {};`).
- qwen copies it to `packages/css` (`@jagel/ui-css`), `packages/react` (`@jagel/ui-react`) and `packages/angular` (`@jagel/ui-angular`). Each README sentence comes from the "Planned packages" table in README.md.
- Apps (private, not published): `apps/storybook-react`, `apps/storybook-angular`, `apps/docs`, each with only a `package.json` (`private: true`, name `@jagel/<folder>`).

## Task (Aider instruction for qwen)

- **Files to touch:** `packages/{css,react,angular}/{package.json,README.md,src/index.ts}`, `apps/{storybook-react,storybook-angular,docs}/package.json`
- **Copy the pattern from:** `packages/tokens/*`, plus the "Planned packages" table pasted into the task
- **Rules:** change only names, descriptions and `repository.directory`. Add no dependencies or scripts.

## Acceptance criteria

- [ ] `pnpm install` passes, and `pnpm -r ls --depth -1` lists 4 packages and 3 apps
- [ ] Every package has the same fields as `packages/tokens`, and only the names and descriptions differ (checked with a diff)
- [ ] `pnpm changeset` lists the four `@jagel/ui-*` packages

## Out of scope

- Dependencies, build scripts and framework config (Phases 1–7).
