# Local model tasks (qwen3-coder:30b through Aider)

Routine, pattern-following tasks go to the local model. Claude writes the task, runs it, reviews the diff and commits. See "Working with the local model" in `docs/implementation-plan.md`.

## Run a task

```bash
tools/qwen-task.sh --read packages/tokens/package.json \
  task.md packages/css/package.json packages/css/README.md
```

- `task.md`: the instructions (for a story, its Task section). Write it in `tools/aider/tasks/`, which is git-ignored: once the work is merged, nobody needs it. Name the exact files, the pattern to copy and the rules.
- The files after it are the **only** files qwen may create or change.
- `--read FILE` adds read-only context, such as the pattern. `AGENTS.md` is added automatically when it exists.
- `--edit-format whole` is the default. Try `diff` only for small edits in large files.

The script **fails (exit 1)** if no named file changed, a named file is empty, a file outside the list changed, or a commit was made. Don't trust Aider's own exit code: it returns 0 even when it applied nothing. Logs (output, chat, `ollama ps`) go to `tools/aider/logs/`, which is git-ignored.

After a run: review `git diff`, run `pnpm lint`, `pnpm format:check`, `pnpm build` and `pnpm test`, then keep the result, fix it, or re-run with corrections. After two failed attempts, Claude does the task.

## Settings

- `model-settings.yml`: `num_ctx: 32768` (the plan's minimum), `edit_format: whole`, no repo map.
- Never send `design/*.dc.html` (about 35k tokens each). Extract the part the task needs into a small file instead.
- Aider never commits (`--no-auto-commits`), but it may `git add` a new file it creates. The out-of-list check reports that.
- **No ``` fence lines in chat files.** If any file in the chat (edited or `--read`) has a line starting with ```, Aider asks the model to use a different fence. qwen answers with ``` anyway, and Aider silently applies nothing. Use indented code in task inputs. The script warns when a file has fence lines.
- **Never name a git-ignored file.** Aider skips edits to files that match `.gitignore` ("Skipping edits … that matches gitignore spec"), so the run changes nothing. A scratch folder for qwen's output must be untracked but not ignored (and deleted before committing).
- **Markdown with code fences:** to have qwen write examples for a Markdown file full of ``` blocks, let it write plain code files and put them into the Markdown yourself (see #58).
- **No web addresses in a task.** Aider downloads every URL it finds and asks again, and the second answer can replace a good file with an empty one (#72). Write the links yourself afterwards.
- **Ask for full paths when a task writes more than one file.** qwen sometimes labels a file with only its name (`IconButton.tsx`), and Aider then creates it at the repo root while the real target stays empty. Put this in the task: "put its FULL path from the repository root on the line before the code block". If it happens, move the files into place (the out-of-list check reports them).

## Measured on this PC (2026-12-04)

| Measure | Value |
|---|---|
| Load | about 3 s (model stays loaded for 30 min) |
| Generation | about 22 tokens/s, 97% on the GPU, 32k context |
| Small task (12 skeleton files, #5) | 43 s |
| One-line edit | 5 s |
| Whole `tokens.json` rewrite (10 KB in, about 5.8k tokens out, #15) | about 6.5 min |
- **One framework per task.** Given a React and an Angular file in one task, qwen left the second one empty (#41). Split it.
- **Angular Storybook templates are strings, so nothing checks them.** qwen left out icon `props` and required `label`s, and the build passed (#41). Check these stories in a browser.
