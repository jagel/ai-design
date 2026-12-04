Status: Accepted
Reviewed by: Jagel
Issue: #6

# Update README.md and CLAUDE.md, add AGENTS.md

- **Type:** story
- **Epic:** p0-00-epic.md
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:0
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p0-02 to p0-04)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | Possible | Could draft the README layout table and commands from the folder tree. CLAUDE.md and AGENTS.md set the rules agents follow, so Claude writes those |
| Claude | Good | Knows the decisions and the rules qwen must follow |
| Jagel | Possible | You know the intent best. Reviewing is enough |

## Goal

As a contributor (person or agent), I want the docs to match the new layout so that I know where things live and which commands to run.

## Context

- README.md: replace "What's here now" with the new tree (`design/`, `packages/`, `apps/`, `ai/`), and add the commands (`pnpm install`, `build`, `test`, `lint`, `format`). Update the viewing instructions to `design/`.
- CLAUDE.md: keep the `.dc.html` format and the design rules, update the paths to `design/`, add the monorepo layout, commands and the `jgl-` naming rules.
- **AGENTS.md** (new, short): the tool-agnostic rules, which Aider and qwen also read: `jgl-` prefix, tokens only, Phosphor only, no raw hex or px, never send `design/*.dc.html` to the model, and stay within the files the task names. CLAUDE.md points to it.

## Acceptance criteria

- [ ] Every path and command in README.md, CLAUDE.md and AGENTS.md exists and works
- [ ] AGENTS.md is under about 1,500 tokens (it goes into every qwen prompt)

## Out of scope

- Package-level READMEs beyond the skeletons, and the Storybook docs (Phase 7).
