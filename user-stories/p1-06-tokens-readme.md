Status: Created
Reviewed by:

# `@jagel/ui-tokens` README

- **Type:** story
- **Epic:** p1-00-epic.md
- **Owner (recommended):** qwen (Claude edits)
- **Labels:** story, agent:qwen, phase:1
- **Milestone:** 0.1.0
- **Branch from:** `feature/beta` (after p1-04)

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | Good | The plan puts first drafts of docs with qwen. Inputs are small: `dist/tokens.css` headings, the `themes` list and the naming map |
| Claude | Good | Edits the draft for accuracy and style |
| Jagel | Possible | |

## Goal

As an app developer, I want a short README in the tokens package so that I can install it and switch themes without reading the source.

## Context

- Inputs for qwen: `packages/tokens/package.json` (exports), the `themes` list from `dist/tokens.ts`, the token-group headings from `docs/tokens-naming.md`.

## Task (Aider instruction for qwen)

- **Files to touch:** `packages/tokens/README.md`
- **Sections:** Install · Use in CSS (`@import`) · Use in SCSS · Use in TS · Switch themes (`<html data-theme="halo-light">`) · Token groups (one line each) · License (MIT)
- **Rules:** examples use only real export paths and real `--jgl-*` names from the inputs; invent nothing

## Acceptance criteria

- [ ] Every import path and variable name in the README exists in the built package (checked by Claude)
- [ ] The examples are copy-paste correct

## Out of scope

- Storybook docs pages (Phase 7).
