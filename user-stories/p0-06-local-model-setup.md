Status: Accepted
Reviewed by: Jagel
Issue: #7

# Aider + qwen setup for this repo

- **Type:** story
- **Epic:** p0-00-epic.md
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:0
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta`

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | It's the setup that qwen itself runs in |
| Claude | Good | Writes the config and runs the smoke test. No sudo needed if the context size goes in Aider's model settings |
| Jagel | Possible | Needed only if we choose a system-wide Ollama setting (sudo) instead |

## Goal

As Claude, I want Aider to run qwen3-coder:30b on this repo with enough context and the repo's rules so that delegated tasks are reliable and repeatable.

## Context

- The plan ("Setup and limits") asks for at least 32k context for qwen. A context that's too small cuts input off silently. qwen3-coder:30b supports 262k, but Ollama's default `num_ctx` is much smaller unless it's set.
- Aider 0.86.2 is installed. Commits by Aider are off (`--no-auto-commits`), and agents commit as jagelbot.
- `.aider*` is already git-ignored, so the shared config has to be named so that the ignore rule doesn't hide it, or be passed with flags.

## Task

- An Aider model-settings file in the repo (for example `tools/aider/model-settings.yml`), setting `num_ctx: 32768` for `ollama_chat/qwen3-coder:30b`, plus a wrapper script `tools/qwen-task.sh <task-file> <files…>` that runs Aider with the plan's flags, reads AGENTS.md (`--read`) and writes a log to `tools/aider/logs/` (ignored).
- Smoke test: a trivial task (add one line to a scratch file) shows the context setting is applied (checked with `ollama ps`) and that no commit was made.
- Measure and record tokens per second and the time a typical task takes, so we know how long qwen tasks will take.

## Acceptance criteria

- [ ] `tools/qwen-task.sh` runs non-interactively and leaves an uncommitted diff only in the files it was given
- [ ] `ollama ps` shows the 32k context while it runs
- [ ] The README or AGENTS.md says how to run a qwen task

## Out of scope

- Changing Ollama's system service (needs sudo; only if the Aider setting doesn't work).
