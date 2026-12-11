Status: Accepted
Reviewed by: jagel
Issue: #59

# Ship the AI guide in the packages and add the `jagel-ui-ai` command

- **Type:** story
- **Epic:** p6-00-epic.md (#36 once updated)
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:6
- **Milestone:** 0.1.0
- **Branch:** the epic branch `story/claude_qwen_<epic#>`, after the previous story

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | Packaging and a CLI with a per-tool folder map; no existing pattern to copy |
| Claude | Good | Knows the package builds (tsc/Vite, ng-packagr, the CSS build) |
| Jagel | Possible | Should confirm the target folders for each tool |

## Goal

As a developer installing Jagel-UI, I want the guide inside the package and one command to put it where my AI assistant reads it, so that I don't have to download or copy it by hand.

## Context

- Packages and builds: `@jagel/ui-react` (Vite, `files: ["dist"]`), `@jagel/ui-angular` (ng-packagr, publishes `dist/`), `@jagel/ui-css` (`files: ["dist"]`).
- The guide is in `ai/jagel-ui/` after p6-01 and p6-02.
- Known release issue for Phase 9 (#45): built packages still list `workspace:*` dependencies. Not fixed here, but the dry-run below should show it doesn't affect the `ai/` folder.

## Task

- **Copy into the packages:** each package's build copies `ai/jagel-ui/` to `ai/` in its published output (`dist/ai/` or the package root, whichever the package's `files` publishes), after running `pnpm ai:generate --check`, so a stale guide fails the build.
- **`jagel-ui-ai` command:** a small Node bin (no dependencies), shipped in all three packages so it works whichever one is installed: `npx jagel-ui-ai --target <claude|copilot|agents|path>`.
  - One config map from target to folder (for example `claude` → `.claude/skills/jagel-ui/`, `copilot` → `.github/instructions/jagel-ui/`, `agents` → `.agents/jagel-ui/`; final folders confirmed with jagel at review), so it's easy to change when a tool moves its folder.
  - Any other value is used as a path.
  - Doesn't overwrite a newer guide without `--force`; prints what it copied.
- **Docs:** install section in each package README and in `SKILL.md`.

## Acceptance criteria

- [ ] `pnpm pack` of each package contains `ai/SKILL.md` and `ai/references/*.md` (listed in the PR)
- [ ] In a scratch project, installing a packed tarball and running `npx jagel-ui-ai --target claude` (and a custom path) copies the guide to the right place
- [ ] An out-of-date guide fails the package build
- [ ] Build, tests, lint and format check pass

## Out of scope

- Attaching the zip to the GitHub Release (Phase 8)
- Replacing `workspace:*` dependencies at publish time (Phase 9, #45)
