Status: Accepted
Reviewed by: jagel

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

- **Existing issues:** release mode already created #36 (this epic), #37 and #38. They're hidden while jagelbot is flagged, and they split the work differently (Claude all in one, qwen examples). Once these drafts are Accepted, Claude will edit #36–#38 to match them and add a new issue for p6-03, instead of creating duplicates.
- **Branches:** one branch per story, as in `user-stories/README.md`, unless you want one per epic as in release mode.
- **Version header:** every file starts with `<!-- Jagel-UI vX.Y.Z -->` and a `Jagel-UI vX.Y.Z` line, taken from the packages' version (all four are versioned together).
- **Open question, generator tooling:** the plan names react-docgen-typescript for the React props. Claude proposes using the TypeScript compiler API directly instead (TypeScript is already a dependency, it reads the same types, and it also works for the Angular `input()` signals, so it's one tool and no new dependency). Say if you'd rather keep react-docgen-typescript.
