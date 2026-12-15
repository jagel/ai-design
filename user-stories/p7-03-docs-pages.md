Status: Accepted
Reviewed by: jagel
Issue: #62

# Introduction, Themes, Design rules and Changelog pages; final site review

- **Type:** story
- **Epic:** p7-00-epic.md
- **Owner (recommended):** claude
- **Labels:** story, agent:claude, phase:7
- **Milestone:** 0.1.0
- **Branch:** the epic branch `story/claude_qwen_<epic#>`, after p7-02

## Who can work on it

| Who | Fit | Why |
|---|---|---|
| Qwen | No | Hand-written explanations and judgment on the design rules; no pattern to copy |
| Claude | Good | Wrote the AI guide's rules and the theme standard pages these build on |
| Jagel | Possible | Could write the Introduction; should review the Design rules page |

## Goal

As a developer new to Jagel-UI, I want pages that tell me what it is, how to install it, how themes work and which design rules to follow, so that I can start without reading the code.

## Context

- The rules already exist in three places that must agree: `AGENTS.md` (design rules), `docs/theme-standard.md` (what every theme meets) and `ai/jagel-ui/SKILL.md` (the ten rules and the do/don't table). The pages present the same rules for people, with live examples; they don't invent new ones.
- Install steps: the package READMEs and `SKILL.md` (CSS, React, Angular, fonts, and `npx jagel-ui-ai`).
- Changelog: Changesets writes `CHANGELOG.md` in each package at release time (Phase 8). Before the first release there is none.
- The original design reference is `design/Jagel UI Guidelines.dc.html` (read only, never sent to qwen).

## Task

- **Introduction and install** (`apps/docs`): what Jagel-UI is (the calm, dark-first look; tokens; React and Angular), the four packages, install and setup for CSS-only, React and Angular, fonts, and the AI guide command. Links to each framework's stories.
- **Themes:** how `data-theme` works, a live switcher on the page, `ThemeProvider` / `useTheme` and `JglThemeService`, the rule "never write per-theme CSS", and a summary of `docs/theme-standard.md` (contrast targets) with a link.
- **Design rules:** the do/don't list from `SKILL.md`, each rule with a live right/wrong example where it can be shown (outlined primary, one solid action, accent text step, focus state, heading weight).
- **Changelog:** shows each package's `CHANGELOG.md` when it exists, otherwise a short note and a link to GitHub Releases. It must not break the build before the first release.
- **Final review of the site:** sidebar order (Introduction, Themes, Foundations, Design rules, React, Angular, Changelog), every page in both themes, no broken links, no a11y violations; screenshots of each page in both themes in the PR.
- **Coverage note:** a short table in the PR (and in `design/README` or the plan) of what the Jagel page shows and whether the site covers it, for the later decision about retiring `design/`.

## Acceptance criteria

- [ ] The four pages exist and render in both themes; the Themes page switcher works
- [ ] The Design rules page agrees with `AGENTS.md`, `docs/theme-standard.md` and `SKILL.md` (no new or conflicting rules)
- [ ] The Changelog page builds with no `CHANGELOG.md` present
- [ ] `pnpm docs:build` passes, no broken links, no a11y violations; screenshots in the PR
- [ ] The coverage table is written

## Out of scope

- Deploying to GitHub Pages (Phase 8)
- Retiring `design/` (a later decision, informed by the coverage table)
