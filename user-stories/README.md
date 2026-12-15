# User stories (drafts)

Stories are drafted and reviewed here **before** they become GitHub issues. This folder is committed on `feature/beta`, and that branch is how we hand drafts back and forth:

- **Claude** works only in its own clone. It pulls `feature/beta` before reading or editing, and pushes after each change, as jagelbot.
- **jagel** works only in their own clone. They pull, review (Status, `Reviewed by`, `> @jagel:` comments) and push.
- Neither of us touches the other's folder. Pull before you edit, so we don't conflict.
- Commit messages say what changed, for example `stories: p0-03 Accepted` or `stories: p1-01 rewritten after review`.
No GitHub issue is created until a story is **Accepted**.

## Header

Every story starts with:

```
Status: Created
Reviewed by:
```

| Status | Who sets it | Meaning | What happens next |
|---|---|---|---|
| `Created` | Claude | First draft, or fixed after a Rewrite, and ready for review | jagel reviews |
| `Accepted` | jagel, adding `Reviewed by: @<github-user>` | Approved | Claude creates the GitHub issue, adds `Issue: #N` under the header, and Claude or qwen picks it up |
| `Declined` | jagel | Not wanted | Claude deletes the file |
| `Rewrite` | jagel or Claude | jagel left comments to fix, or the story is still being written and isn't ready for review | Claude fixes it and sets it back to `Created` |

## Comments

During review, jagel writes comments inside the story as quote lines starting with `> @jagel:`. Claude answers each one, either by changing the story or by replying `> @claude:` under it, and then sets the status back to `Created`. When the story is Accepted, the comment lines are removed before the issue is created.

## Files

- `_template-story.md`: one piece of work, finished in one PR
- `_template-epic.md`: a group of stories (for example, one phase of the plan)
- `_template-bug.md`: a defect

Name each story `<phase>-<nn>-<short-name>.md`, for example `p0-01-restructure-repo.md`. An epic is `<phase>-00-epic.md`.

## Who can work on it

Every story rates each possible worker:

- **Good:** a natural fit
- **Possible:** can do it, with extra review or setup
- **No:** shouldn't take it (for example, it needs sudo, a design decision, or a pattern that doesn't exist yet)

qwen is rated **Good** only when the story copies a finished pattern from small input files, and a script or test can check the result.

## After acceptance

1. Claude creates the issue from the story using the matching template in `.github/ISSUE_TEMPLATE/`, with the labels and milestone listed in the story.
2. The branch is one per epic, `story/claude_qwen_<epic#>` from `feature/beta`. Every commit says which story it's for (`Refs #N`).
3. For a qwen story, Claude runs Aider with the story as the task, reviews the result, and opens the PR with its review notes. jagel squash-merges.
4. From then on, **GitHub is the tracker**. Progress, comments and closing happen on the issue. The draft here is only a preview: it isn't updated anymore and gets no "done" status.
5. When an epic's issue is closed, Claude deletes that epic's drafts (`pN-*.md`).

Issues are created with `python3 -I user-stories/create_issues.py user-stories <pN-00-epic.md> [--dry-run]`. It refuses drafts that are not Accepted or still have review comments. If jagelbot can't create issues, jagel can run `create_issues_as_jagel.py` instead.
