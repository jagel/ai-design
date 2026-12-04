Status: Accepted
Reviewed by: Jagel
Issue: #17

# `@jagel/ui-tokens` README

- **Type:** story
- **Epic:** p1-00-epic.md
- **Owner (recommended):** qwen (Claude runs it, then reviews and edits the draft within this story)
- **Labels:** story, agent:qwen, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p1-03)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | Good | The plan gives qwen first drafts of docs. The inputs are small: the package exports, the `themes` list and the token-group headings |
| Claude | Good | Checks every path and name against the built package, and fixes the wording |
| Jagel | Possible | |

## Goal

As an app developer, I want a short README in the tokens package so that I can install it and switch themes without reading the source.

## Context

- Inputs for qwen: `packages/tokens/package.json` (exports), the `themes` list from `dist/tokens.ts`, and the token-group headings from `docs/tokens-naming.md`.

## Task (qwen instruction, run with `tools/qwen-task.sh`)

- **Files to touch:** `packages/tokens/README.md`
- **Read:** the three inputs above
- **Sections:**
  - Install
  - Use in CSS (`@import`)
  - Use in SCSS
  - Use in TS
  - Switch themes (`<html data-theme="halo-light">`)
  - Token groups (one line each)
  - License (MIT)
- **Rules:** examples use only real export paths and real `--jgl-*` names from the inputs. Invent nothing.

## Acceptance criteria

- [ ] Every import path and variable name in the README exists in the built package (checked by Claude)
- [ ] The examples are copy-paste correct
- [ ] The PR notes how many qwen attempts it took and what Claude changed

## Out of scope

- Storybook docs pages (Phase 7).
