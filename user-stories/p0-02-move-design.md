Status: Accepted
Reviewed by: Jagel
Issue: #3

# Move the design export into `design/`

- **Type:** story
- **Epic:** p0-00-epic.md
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:0
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta`

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | It's a `git mv` plus a check in a browser. Aider can't open pages, and the files are too large to send it |
| Claude | Good | Moves the files with `git mv`, then checks both ways of opening the pages |
| Jagel | Possible | Easy to do by hand. The check takes a few minutes in a browser |

## Goal

As a maintainer, I want the design reference in its own folder so that the repo root is free for the monorepo.

## Context

- Files to move: `Jagel UI Guidelines.dc.html`, `Halo UI Guidelines.dc.html`, `support.js`, `_ds/`, `_runtime/`, `github.md`.
- The pages load `./support.js` and `./_runtime/open-from-disk.js` relatively. `open-from-disk.js` reads `_runtime/files/<name>.js`, relative to its own folder. Moving everything together should keep both working.
- Don't edit any of these files (CLAUDE.md: "Files not to edit").

## Task

- `git mv` the files above into `design/`, keeping names and structure.
- Check: serve `design/` with `python3 -m http.server` and open both pages. Also open both from disk (`file://`). Theme switch, icons and fonts all load, with no console errors.

## Acceptance criteria

- [ ] Only renames in the diff (`git diff -M --stat` shows 100% similarity)
- [ ] Both pages render served and from disk, in dark and light, with no console errors
- [ ] Nothing at the root still points to the old paths (README and CLAUDE.md are fixed in p0-05)

## Out of scope

- Changing the pages (the MDI → Phosphor swap is Phase 3).
