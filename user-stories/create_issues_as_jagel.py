#!/usr/bin/env python3
"""BACKUP: create GitHub issues from Accepted drafts under YOUR account (not jagelbot).

create_issues.py (as jagelbot) is the normal way. Use this one only if jagelbot can't create issues.

usage (from the repo root, in your own clone):
    python3 -I user-stories/create_issues_as_jagel.py user-stories/p6-00-epic.md [--dry-run]

Token, first one found:
    1. `gh auth token` (if the GitHub CLI is installed and logged in as you)
    2. the GITHUB_TOKEN environment variable
    3. a hidden prompt (fine-grained token with Issues: read and write on jagel/ai-design)

What it does (safe to run again; drafts that already have `Issue: #N` are skipped):
    - creates the epic issue if the epic draft has no `Issue:` line yet
    - creates an issue for every story in the epic's list that is Accepted and has no issue yet,
      and links it to the epic as a sub-issue (stories still Created/Rewrite are skipped)
    - replaces the story file names in the epic issue's list with the issue numbers
    - writes `Issue: #N` under the header of each draft it created an issue for
Afterwards, commit and push the changed drafts on feature/beta.
"""
import getpass, json, os, re, shutil, subprocess, sys, urllib.error, urllib.request

REPO = "jagel/ai-design"
DRY = "--dry-run" in sys.argv
args = [a for a in sys.argv[1:] if not a.startswith("--")]
if len(args) != 1:
    sys.exit(__doc__)
epic_path = args[0]
d = os.path.dirname(epic_path)

LABELS = {"epic": "5319e7", "story": "0e8a16", "agent:claude": "d97757", "agent:qwen": "1d76db",
          "agent:jagel": "fbca04"}


def get_token():
    if shutil.which("gh"):
        r = subprocess.run(["gh", "auth", "token"], capture_output=True, text=True)
        if r.returncode == 0 and r.stdout.strip():
            return r.stdout.strip()
    if os.environ.get("GITHUB_TOKEN"):
        return os.environ["GITHUB_TOKEN"]
    return getpass.getpass("GitHub token (input hidden): ").strip()


TOKEN = get_token()


def api(method, path, body=None, fatal=True):
    if DRY and method != "GET":
        print(f"  [dry] {method} {path} {json.dumps(body)[:100] if body else ''}")
        return {"number": 0, "id": 0, "html_url": "(dry)", "body": ""}
    url = path if path.startswith("https://") else f"https://api.github.com/repos/{REPO}{path}"
    req = urllib.request.Request(url, method=method,
                                 data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Authorization": f"Bearer {TOKEN}", "Accept": "application/vnd.github+json",
                                          "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "jgl-issues"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r) if r.status != 204 else {}
    except urllib.error.HTTPError as e:
        msg = f"{method} {path} -> {e.code} {e.read().decode()[:300]}"
        if fatal:
            sys.exit(msg)
        print(f"  warning: {msg}")
        return None


def parse(path):
    text = open(path).read()
    lines = text.splitlines()
    issue = next((int(l.split("#", 1)[1]) for l in lines[:4] if l.startswith("Issue:")), None)
    title = next(l[2:].strip() for l in lines if l.startswith("# "))
    meta = dict(re.findall(r"^- \*\*(.+?):\*\* (.+)$", text, re.M))
    labels = [x.strip().split(" ")[0] for x in meta.get("Labels", "").split(",") if x.strip()]
    return dict(path=path, file=os.path.basename(path), issue=issue,
                status=lines[0].split(":", 1)[1].strip(), reviewer=lines[1].split(":", 1)[1].strip(),
                comments=bool(re.search(r"^> @(jagel|claude):", text, re.M)),
                title=title, meta=meta, labels=labels,
                body=text.split("\n# ", 1)[1].split("\n", 1)[1].strip())


def ready(s):
    if s["issue"]:
        return False
    if s["status"] != "Accepted" or not s["reviewer"]:
        print(f"skip {s['file']}: status {s['status']}")
        return False
    if s["comments"]:
        print(f"skip {s['file']}: still has review comments")
        return False
    return True


def add_issue_line(path, n):
    if DRY:
        return
    lines = open(path).read().split("\n")
    lines.insert(2, f"Issue: #{n}")
    open(path, "w").write("\n".join(lines))


def ensure_labels(names):
    have = {l["name"] for l in api("GET", "/labels?per_page=100")}
    for n in names:
        if n not in have:
            api("POST", "/labels", {"name": n, "color": LABELS.get(n, "c5def5")})
            print(f"label {n} created")


def milestone_number(title):
    ms = {m["title"]: m["number"] for m in api("GET", "/milestones?state=all&per_page=100")}
    if title in ms:
        return ms[title]
    m = api("POST", "/milestones", {"title": title}, fatal=False)
    if m:
        print(f"milestone {title} created")
        return m["number"]
    print(f"  warning: milestone {title} not set (add it by hand)")
    return None


def create(s, ms, body):
    data = {"title": s["title"], "labels": s["labels"], "body": body}
    if ms:
        data["milestone"] = ms
    return api("POST", "/issues", data)


epic = parse(epic_path)
story_files = re.findall(r"^- \[ \] (\S+\.md):", epic["body"], re.M)
stories = [parse(os.path.join(d, f)) for f in story_files]
todo = [s for s in stories if ready(s)]
make_epic = ready(epic)
if not epic["issue"] and not make_epic:
    sys.exit("The epic must be Accepted (with a reviewer) before any story.")
if not make_epic and not todo:
    sys.exit("Nothing to create.")

ensure_labels(sorted({l for s in ([epic] if make_epic else []) + todo for l in s["labels"]}))
ms = milestone_number(epic["meta"].get("Milestone", "0.1.0"))
accepted = f"**Accepted by:** {epic['reviewer']} (reviewed as a draft in `user-stories/`)"

if make_epic:
    e = create(epic, ms, f"{accepted}\n\n{epic['body']}")
    epic_no, epic_body = e["number"], f"{accepted}\n\n{epic['body']}"
    add_issue_line(epic_path, epic_no)
    print(f"epic #{epic_no} {e['html_url']}")
else:
    epic_no = epic["issue"]
    epic_body = api("GET", f"/issues/{epic_no}")["body"] or ""
    print(f"epic #{epic_no} already exists")

for s in todo:
    body = re.sub(r"- \*\*Epic:\*\* \S+-00-epic\.md[^\n]*", f"- **Epic:** #{epic_no}", s["body"])
    i = create(s, ms, f"**Accepted by:** {s['reviewer']} (reviewed as a draft in `user-stories/`)\n\n{body}")
    api("POST", f"/issues/{epic_no}/sub_issues", {"sub_issue_id": i["id"]}, fatal=False)
    add_issue_line(s["path"], i["number"])
    epic_body = epic_body.replace(f"- [ ] {s['file']}:", f"- [ ] #{i['number']}:")
    print(f"story #{i['number']} {s['title']}  {i['html_url']}")

api("PATCH", f"/issues/{epic_no}", {"body": epic_body})
print("done: commit and push the changed drafts (git add user-stories && git commit && git push)")
