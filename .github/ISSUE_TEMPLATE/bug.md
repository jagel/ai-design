---
name: Bug
about: Something doesn't work as expected
labels: bug
---

## What happens

<Actual behavior. Error messages and logs in code blocks (no secrets or personal data).>

## What should happen

<Expected behavior.>

## Steps to reproduce

1. <…>
2. <…>

## Where

- Environment: local | QA (`develop`) | production (`master`)
- Version / commit: <tag or sha>
- Suspected location: <file / component, if known>

## Acceptance criteria

- [ ] <fixed behavior>
- [ ] A test fails before the fix and passes after

## Found by

<human | reviewer agent (model slug) in PR #…>

## Branch

Fix on `bug/<this issue #>_<model>` from <`feature/…` | `release/…`>, or `hotfix/<#>_<model>` from `master` if production can't wait.

---
*Raised by an agent? It's labeled `proposed` and is fixed only after a human **approves** it.*
