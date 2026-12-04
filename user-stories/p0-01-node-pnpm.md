Status: Accepted
Reviewed by: Jagel
Issue: #2

# Install Node LTS and pnpm on the worker PC

- **Type:** story
- **Epic:** p0-00-epic.md
- **Owner (recommended):** jagel (Claude writes the script)
- **Labels:** story, agent:jagel, phase:0
- **Milestone:** 0.1.0
- **Branch from:** none (machine setup; no repo change)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | Machine setup, not code. It can't run commands or make choices about the system |
| Claude | Possible | Can do a user-level install (fnm or nvm in `~/.local`) with no sudo. A system-wide install needs sudo |
| Jagel | Good | A system-wide install needs sudo. Claude writes `install-guide/scripts/node-lts.sh` and you run it with `!` |

## Goal

As a developer, I want the current Node LTS, npm and pnpm on the PC so that I can build the Jagel-UI packages.

## Context

- The PC has Node v22.22.1 from Ubuntu (`/usr/bin/node`) with **no npm and no pnpm**. Corepack is installed.
- The plan asks for "the current Node LTS". Node 22 is in maintenance now, so we move to the active LTS.
- Steps 7 (voice) and 8 (Remotion) in `install-guide/` also need Node. One install serves all of them.
- Native install, no containers (your preference).

## Task

Option **A** (recommended, accepted as written):

- **A. System-wide (sudo):** a script that adds the NodeSource repo for the active LTS, installs `nodejs` (which includes npm) with `DEBIAN_FRONTEND=noninteractive`, then runs `corepack enable pnpm`. Documented in `install-guide/OPTIONAL-TOOLS.md`.
- **B. User-level (no sudo):** Claude installs fnm into `~/.local/bin`, then the LTS and pnpm through corepack. This only covers jagel's account (not aiworker), so it wouldn't work for Steps 7 and 8 under ai-job.

## Acceptance criteria

- [ ] `node -v` shows the active LTS major, and `npm -v` and `pnpm -v` work in a new terminal
- [ ] The repo pins it: `"packageManager": "pnpm@<version>"` and `.nvmrc` are added in p0-03
- [ ] The install-guide docs say how to reinstall it

## Out of scope

- Global npm packages other than pnpm.
