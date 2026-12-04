#!/usr/bin/env python3
"""Create GitHub issues from Accepted story drafts (jagel/ai-design), as jagelbot.

usage: python3 -I user-stories/create_issues.py <user-stories dir> <epic file> [--dry-run]
Creates missing labels and milestones, the epic, then each story listed in the epic,
links the stories as sub-issues, rewrites the epic's story list with issue numbers,
and writes `Issue: #N` under each draft's header.
"""
import json, os, re, sys, urllib.request, urllib.error

REPO = "jagel/ai-design"
TOKEN = open(os.path.expanduser("~/.config/jgl/jagelbot.token")).read().strip()
DRY = "--dry-run" in sys.argv
d, epic_file = sys.argv[1], sys.argv[2]

LABELS = {"epic": "5319e7", "story": "0e8a16", "agent:claude": "d97757", "agent:qwen": "1d76db",
          "agent:jagel": "fbca04", "phase:0": "c5def5", "phase:1": "c5def5"}


def api(method, path, body=None):
    if DRY and method != "GET":
        print(f"  [dry] {method} {path} {json.dumps(body)[:120] if body else ''}")
        return {"number": 0, "id": 0, "html_url": "(dry)"}
    req = urllib.request.Request(f"https://api.github.com/repos/{REPO}{path}", method=method,
                                 data=json.dumps(body).encode() if body is not None else None,
                                 headers={"Authorization": f"Bearer {TOKEN}", "Accept": "application/vnd.github+json",
                                          "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "jgl-issues"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r) if r.status != 204 else {}
    except urllib.error.HTTPError as e:
        sys.exit(f"{method} {path} -> {e.code} {e.read().decode()[:300]}")


def parse(path):
    text = open(path).read()
    lines = text.splitlines()
    status = lines[0].split(":", 1)[1].strip()
    reviewer = lines[1].split(":", 1)[1].strip()
    if any(l.startswith("Issue:") for l in lines[:4]):
        sys.exit(f"{path} already has an issue")
    if re.search(r"^> @(jagel|claude):", text, re.M):
        sys.exit(f"{path} still has review comments")
    title = next(l[2:].strip() for l in lines if l.startswith("# "))
    meta = dict(re.findall(r"^- \*\*(.+?):\*\* (.+)$", text, re.M))
    labels = [x.strip().split(" ")[0] for x in meta.get("Labels", "").split(",") if x.strip()]
    body = text.split("\n# ", 1)[1].split("\n", 1)[1].strip()  # everything after the title line
    return dict(path=path, status=status, reviewer=reviewer, title=title, meta=meta, labels=labels, body=body)


def ensure_labels_milestone(names, milestone):
    have = {l["name"] for l in api("GET", "/labels?per_page=100")}
    for n in names:
        if n not in have:
            api("POST", "/labels", {"name": n, "color": LABELS.get(n, "ededed")})
            print(f"label {n} created")
    ms = {m["title"]: m["number"] for m in api("GET", "/milestones?state=all")}
    if milestone not in ms:
        ms[milestone] = api("POST", "/milestones", {"title": milestone})["number"]
        print(f"milestone {milestone} created")
    return ms[milestone]


def add_issue_line(path, n):
    if DRY:
        return
    lines = open(path).read().split("\n")
    lines.insert(2, f"Issue: #{n}")
    open(path, "w").write("\n".join(lines))


epic = parse(os.path.join(d, epic_file))
story_files = re.findall(r"^- \[ \] (\S+\.md):", epic["body"], re.M)
stories = [parse(os.path.join(d, f)) for f in story_files]
for s in [epic] + stories:
    if s["status"] != "Accepted" or not s["reviewer"]:
        sys.exit(f"{s['path']} is not Accepted with a reviewer")

all_labels = sorted({l for s in [epic] + stories for l in s["labels"]})
ms = ensure_labels_milestone(all_labels, epic["meta"]["Milestone"])
reviewer = epic["reviewer"]
accepted = f"**Accepted by:** {reviewer} (reviewed as a draft in `user-stories/`)"

e = api("POST", "/issues", {"title": epic["title"], "labels": epic["labels"], "milestone": ms,
                            "body": f"{accepted}\n\n{epic['body']}"})
print(f"epic #{e['number']} {e['html_url']}")

numbers = {}
for s in stories:
    body = s["body"].replace(f"- **Epic:** p0-00-epic.md", f"- **Epic:** #{e['number']}")
    body = re.sub(r"- \*\*Epic:\*\* \S+-00-epic\.md", f"- **Epic:** #{e['number']}", body)
    i = api("POST", "/issues", {"title": s["title"], "labels": s["labels"], "milestone": ms,
                                "body": f"{accepted}\n\n{body}"})
    numbers[os.path.basename(s["path"])] = i["number"]
    api("POST", f"/issues/{e['number']}/sub_issues", {"sub_issue_id": i["id"]})
    add_issue_line(s["path"], i["number"])
    print(f"story #{i['number']} {s['title']}  [{', '.join(s['labels'])}]")

# epic story list → issue numbers
eb = epic["body"]
for f, n in numbers.items():
    eb = eb.replace(f"- [ ] {f}:", f"- [ ] #{n}:")
api("PATCH", f"/issues/{e['number']}", {"body": f"{accepted}\n\n{eb}"})
add_issue_line(epic["path"], e["number"])
print("done")
