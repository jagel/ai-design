#!/usr/bin/env bash
# Run one task with the local model (qwen3-coder:30b through Aider), then check the result.
#
#   tools/qwen-task.sh [--read FILE]... [--edit-format whole|diff|udiff] <task-file> <file>...
#
#   <task-file>  the instructions (for a story: its Task section, written by Claude)
#   <file>...    the ONLY files qwen may create or change
#   --read FILE  read-only context, such as the pattern to copy (repeatable)
#
# Aider never commits. Fails (exit 1) if no named file changed, a named file is
# empty, a file outside the list changed, or a commit was made. Claude reviews the
# diff and commits. Logs go to tools/aider/logs/ (git-ignored).
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"

MODEL=ollama_chat/qwen3-coder:30b
EDIT_FORMAT=whole
READS=()
while [[ $# -gt 0 ]]; do
  case $1 in
    --read) READS+=(--read "$2"); shift 2 ;;
    --edit-format) EDIT_FORMAT=$2; shift 2 ;;
    -h|--help) sed -n '2,13p' "$0"; exit 0 ;;
    *) break ;;
  esac
done
[[ $# -ge 2 ]] || { sed -n '2,13p' "$0"; exit 2; }
TASK=$1; shift
FILES=("$@")
[[ -f $TASK ]] || { echo "task file not found: $TASK"; exit 2; }
[[ -f AGENTS.md ]] && READS+=(--read AGENTS.md)

mkdir -p tools/aider/logs
STAMP=$(date +%Y%m%d-%H%M%S)
LOG=tools/aider/logs/$STAMP.log

hash_files() { for f in "${FILES[@]}"; do [[ -f $f ]] && sha1sum "$f" || echo "missing  $f"; done; }
others() { git status --porcelain --untracked-files=all | grep -v -F -f <(printf ' %s\n' "${FILES[@]}") | grep -v ' tools/aider/logs/' || true; }

# Aider picks a different code fence when any chat file has a line starting with ```, and the
# local model tends to answer with ``` anyway, so Aider applies nothing. Warn before running.
FENCED=()
for f in "${FILES[@]}" $(printf '%s\n' "${READS[@]}" | grep -v '^--read$'); do
  [[ -f $f ]] && grep -q '^```' "$f" && FENCED+=("$f")
done
[[ ${#FENCED[@]} -eq 0 ]] || echo "WARNING: these files contain \`\`\` fence lines, so Aider will use another fence and qwen may answer in the wrong one: ${FENCED[*]}"

BEFORE=$(hash_files); OTHERS_BEFORE=$(others); HEAD_BEFORE=$(git rev-parse HEAD)

# Record the model's context while it runs (ollama ps CONTEXT column)
( for _ in $(seq 1 600); do ollama ps 2>/dev/null | awk -v m="${MODEL#ollama_chat/}" '$1==m{print "ollama ps:", $0; exit 1}' && sleep 2 || exit 0; done ) > "$LOG.ps" &
PS_PID=$!

START=$(date +%s)
set +e
aider --model "$MODEL" --edit-format "$EDIT_FORMAT" \
  --model-settings-file tools/aider/model-settings.yml \
  --message-file "$TASK" "${READS[@]}" \
  --yes-always --no-auto-commits --no-dirty-commits --no-gitignore --no-check-update \
  --no-show-model-warnings --no-pretty --map-tokens 0 --analytics-disable \
  --chat-history-file "$LOG.chat.md" --input-history-file /dev/null \
  "${FILES[@]}" > "$LOG" 2>&1
RC=$?
set -e
SECS=$(( $(date +%s) - START ))
kill "$PS_PID" 2>/dev/null || true; wait "$PS_PID" 2>/dev/null || true

# Check the result: never trust Aider's exit code alone
FAIL=0
AFTER=$(hash_files)
CHANGED=$(diff <(echo "$BEFORE") <(echo "$AFTER") | grep -c '^>' || true)
[[ $RC -eq 0 ]] || { echo "FAIL: aider exited $RC"; FAIL=1; }
[[ $CHANGED -gt 0 ]] || { echo "FAIL: no named file changed"; FAIL=1; }
for f in "${FILES[@]}"; do [[ -f $f && ! -s $f ]] && { echo "FAIL: empty file $f"; FAIL=1; }; done
if [[ "$(others)" != "$OTHERS_BEFORE" ]]; then
  echo "FAIL: files outside the list changed (Aider may have staged them; undo with git restore --staged / rm):"
  diff <(echo "$OTHERS_BEFORE") <(others) | grep '^>' || true
  FAIL=1
fi
[[ "$(git rev-parse HEAD)" == "$HEAD_BEFORE" ]] || { echo "FAIL: a commit was made"; FAIL=1; }

echo "qwen task: ${SECS}s, $CHANGED of ${#FILES[@]} named files changed, edit format $EDIT_FORMAT"
grep -m1 '^Tokens:' "$LOG" || true
head -1 "$LOG.ps" 2>/dev/null || true
echo "log: $LOG"
exit $FAIL
