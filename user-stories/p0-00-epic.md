Status: Accepted
Reviewed by: Jagel
Issue: #1

# Phase 0: Restructure the repo

- **Type:** epic
- **Plan section:** docs/implementation-plan.md, Phase 0
- **Labels:** epic, phase:0
- **Milestone:** 0.1.0

## Goal

The repo is a pnpm monorepo with empty package folders, working lint and format commands, the design export moved into `design/`, and docs that describe the new layout. The local model (qwen through Aider) is set up and tested on this repo, so later phases can delegate tasks to it.

## Stories

- [ ] p0-01-node-pnpm.md: Node LTS and pnpm on the PC (jagel or Claude)
- [ ] p0-02-move-design.md: move the design export into `design/` (Claude)
- [ ] p0-03-workspace-tooling.md: pnpm workspace, TypeScript, ESLint, Prettier, Changesets (Claude)
- [ ] p0-04-package-skeletons.md: empty `packages/` and `apps/` folders, copied from the first one (qwen)
- [ ] p0-05-readme-claude-md.md: update README.md and CLAUDE.md, add AGENTS.md (Claude, with a qwen draft possible)
- [ ] p0-06-local-model-setup.md: Aider + qwen config for this repo, plus a smoke test (Claude)

Order: p0-01 first, then p0-02 and p0-03 (either order), then p0-04 → p0-05. p0-06 can run any time after p0-01.

## Out of scope

- Any build output (Style Dictionary, Vite, ng-packagr): that's Phases 1, 4 and 5.
- CI workflows: Phase 8.
- Storybook apps: Phase 7 (only empty folders here).

## Notes / design

- The `.dc.html` pages load `./support.js` and `./_runtime/open-from-disk.js` by relative path. `open-from-disk.js` finds its frozen copies relative to its own folder, so moving the whole set together keeps both ways of opening working (served, and `file://`).
- `github.md` is the design tool's sync metadata. It moves into `design/` too.
