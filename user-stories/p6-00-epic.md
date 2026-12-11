Status: Accepted
Reviewed by: jagel
Issue: #55

# Phase 6: AI guide (`ai/jagel-ui/`)

- **Type:** epic
- **Plan section:** docs/implementation-plan.md, Phase 6
- **Labels:** epic, phase:6
- **Milestone:** 0.1.0

## Goal

Any AI assistant (Claude, Copilot, or any tool that reads an `AGENTS.md`-style folder) can build pages with Jagel-UI correctly from a guide that ships with the packages. The API reference parts are generated from the code and the tokens, so they can't drift. The hand-written examples are checked by a script, so they can't use props or imports that don't exist.

When this epic is done:

```
ai/jagel-ui/
  SKILL.md                 hand-written: purpose, install, core rules, theme switch
  references/
    react.md  angular.md   generated props tables + hand-written examples
    tokens.md  themes.md   generated from tokens.json
    patterns.md            hand-written: layouts, forms, dialogs (with 0.1.0 components only)
```

It ships inside `@jagel/ui-react`, `@jagel/ui-angular` and `@jagel/ui-css` under `ai/`, and `npx jagel-ui-ai --target <claude|copilot|agents|path>` copies it into a project.

## Stories

The work runs Claude → qwen → Claude, so it's three stories (one per run of work by the same worker):

- [ ] p6-01-guide-core.md: `SKILL.md`, the generators, the example checker, and one example of each kind as the pattern (claude)
- [ ] p6-02-guide-examples.md: the rest of the examples in `react.md`, `angular.md` and `patterns.md`, copied from the pattern (qwen)
- [ ] p6-03-guide-distribution.md: copy the guide into the packages and the `jagel-ui-ai` command (claude)

## Out of scope

- The release zip (`jagel-ui-ai-vX.Y.Z.zip` on the GitHub Release): that's part of `release.yml` in Phase 8.
- The CI check that the generated files are up to date: also Phase 8 (`ci.yml`). This epic provides the `--check` mode it will call.
- Components that aren't in 0.1.0 (Dropdown, Table, Navbar, Tag, Card). `patterns.md` only uses Button, IconButton, TextLine and Icon.

## Notes / design

- **Existing issues:** release mode created #36–#38 as jagelbot; they're hidden while the account is flagged and are replaced by the issues created from these drafts (under jagel's account). Close #36–#38 as superseded once jagelbot is back.
- **Branch:** one branch and one PR for the whole epic, `story/claude_qwen_<epic#>` from `feature/beta`; every commit says which story it's for (`Refs #N`), and qwen-written work is marked.
- **Version header:** every file starts with `<!-- Jagel-UI vX.Y.Z -->` and a `Jagel-UI vX.Y.Z` line, taken from the packages' version (all four are versioned together).
- **Generator tooling (decided):** the TypeScript compiler API, not react-docgen-typescript. TypeScript is already a dependency, it reads the same types, and it also covers the Angular `input()` signals: one tool, no new dependency.
