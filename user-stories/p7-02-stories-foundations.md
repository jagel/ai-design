Status: Accepted
Reviewed by: jagel
Issue: #41

# Component stories and Foundations pages, copied from the patterns

- **Type:** story
- **Epic:** p7-00-epic.md
- **Owner (recommended):** qwen
- **Labels:** story, agent:qwen, phase:7
- **Milestone:** 0.1.0
- **Branch:** the epic branch `story/claude_qwen_<epic#>`, after p7-01

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | Good | Copies the finished Button stories and the Color page from p7-01; the Storybook builds, TypeScript and the a11y checks verify the result |
| Claude | Possible | Could write them, but it's routine work; Claude reviews qwen's result instead |
| Jagel | Possible | Could write them by hand |

## Goal

As a developer using Jagel-UI, I want stories for every 0.1.0 component in both frameworks and a page for each foundation, so that the site covers everything the library offers.

## Context

- p7-01 created the Button stories in `apps/storybook-react` and `apps/storybook-angular`, and `Foundations/Color` in `apps/docs` with its doc blocks. Copy their structure exactly.
- What each component offers: its props table in `ai/jagel-ui/references/react.md` / `angular.md` (generated from the code), and the examples next to it. Stories use only those props and inputs.
- Values come from the tokens through the p7-01 doc blocks, never typed by hand.
- Claude writes the Aider tasks with the pattern files and the props tables as input, and the full path of every file to write. Lessons from p6-02 apply (`tools/aider/README.md`): no git-ignored work files, full paths, no fenced Markdown as an edit target.

## Task (Aider instruction, split into tasks by Claude)

- **React stories** (`apps/storybook-react/src/`), copied from the Button stories:
  - Icon: Default, Sizes, Weights (regular / fill), Labelled
  - IconButton: Default, Variants, Sizes, Colors, Badge, Tooltip placement
  - TextLine: Default, With helper, Error, Types (email, password, search, tel), Disabled
  - Theme: a story with `useTheme()` and a toggle, and the ThemeProvider options
- **Angular stories** (`apps/storybook-angular/src/`): the same list with the Angular components and `JglThemeService`.
- **Foundations pages** (`apps/docs/`), copied from `Foundations/Color`:
  - Typography: the type scale with the `.jgl-*` classes, sizes, line heights and weights, rendered live
  - Space and sizing: space steps, radii, control sizes, with visual samples
  - Elevation: the shadows per theme, on sample surfaces
  - Icons: the Phosphor defaults (size, weight, color, accessibility) from `docs/icons.md`, and how to import icons in each framework
- **Rules:** `jgl-` prefix, `--jgl-*` tokens only, no raw hex or px, Phosphor icons only, only props and inputs from the generated tables.

## Acceptance criteria

- [ ] Every story listed above exists in both frameworks; controls work; the a11y panel reports no violations
- [ ] The four Foundations pages render from the tokens (no values typed by hand) and follow the theme switcher
- [ ] Claude checked every story against the props tables and the AI guide examples; qwen's attempts and Claude's fixes are noted in the PR
- [ ] `pnpm docs:build`, lint, format check and tests pass

## Out of scope

- The Introduction, Themes, Design rules and Changelog pages (p7-03)
- Changes to the components themselves (a problem found in a component becomes a new issue)
