Status: Accepted
Reviewed by: jagel
Issue: #58

# AI guide examples for the remaining components and patterns

- **Type:** story
- **Epic:** p6-00-epic.md (#36 once updated)
- **Owner (recommended):** qwen
- **Labels:** story, agent:qwen, phase:6
- **Milestone:** 0.1.0
- **Branch:** the epic branch `story/claude_qwen_<epic#>`, after the previous story

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | Good | Copies the finished Button examples from p6-01; `pnpm ai:check-examples` checks the result |
| Claude | Possible | Could write them, but it's routine work; Claude reviews qwen's result instead |
| Jagel | Possible | Could write them by hand |

## Goal

As a developer using an AI assistant, I want a working example for every 0.1.0 component and the common page patterns, so that the assistant copies correct code instead of guessing.

## Context

- p6-01 created `ai/jagel-ui/references/react.md`, `angular.md` and `patterns.md` with one finished example of each kind (Button in React, Button in Angular, the sign-in form pattern). Copy their structure and style exactly.
- The generated props tables (between the `generated` markers) list the real props. Use only those; never edit inside the markers.
- Claude writes the Aider task with the props tables and the pattern examples as input (not the component source), and with the full path of every file to write.

## Task (Aider instruction)

- **Files to touch:** `ai/jagel-ui/references/react.md`, `ai/jagel-ui/references/angular.md`, `ai/jagel-ui/references/patterns.md`
- **Copy the pattern from:** the Button sections of `react.md` / `angular.md`, and the sign-in form in `patterns.md`
- **Add:**
  - `react.md` and `angular.md`: an examples section for Icon, IconButton, TextLine and the theme switch (`ThemeProvider`/`useTheme`, `JglThemeService`), each with basic use, sizes/variants, and the accessible-label case.
  - `patterns.md`, in React and Angular: a toolbar with IconButtons, a form with validation errors on TextLine, a dialog footer with primary/secondary Buttons, and a light/dark theme toggle.
- **Rules:** `jgl-` prefix, `--jgl-*` tokens only, no raw hex or px, Phosphor icons only, only props from the generated tables

## Acceptance criteria

- [ ] `pnpm ai:check-examples` passes
- [ ] Claude checked every example against the generated tables and the component tests (qwen's attempts and Claude's fixes noted in the PR)
- [ ] `pnpm ai:generate --check` passes (generated sections untouched)
- [ ] Lint and format check pass

## Out of scope

- Components that aren't in 0.1.0
- Changes to the generators or the checker (if a check is wrong, Claude fixes it in this story's review and notes it)
