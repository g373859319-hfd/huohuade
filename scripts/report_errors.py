#!/usr/bin/env python3
"""Post the interesting parts of build.log to a public commit comment.

Job logs on GitHub require authenticated access, so on a private CI loop the
only readable channel is a commit comment on a public repo. This script is
invoked only from the failure path of the workflow.
"""
import json
import os
import re
import sys
import urllib.error
import urllib.request

LOG = "build.log"
MAX_BODY = 60000


def read_log():
    try:
        with open(LOG, "r", encoding="utf-8", errors="replace") as fh:
            return fh.read()
    except OSError as exc:
        return "build.log unreadable: %s" % exc


def build_body(text):
    lines = text.splitlines()
    pattern = re.compile(
        r"error:|Error:|fatal error|ld: |Undefined symbols|clang: error|"
        r"No such file|not found|cannot|make\[?\d*\]?: \*\*\*"
    )
    hits = [ln for ln in lines if pattern.search(ln)]
    tail = lines[-120:]

    parts = ["### build failure report", ""]
    parts.append("**%d log lines / %d error-ish hits**" % (len(lines), len(hits)))
    parts.append("")
    parts.append("#### environment")
    parts.append("```")
    try:
        with open("diag.txt", "r", encoding="utf-8", errors="replace") as fh:
            parts.extend(fh.read().splitlines()[:60])
    except OSError:
        parts.append("(diag.txt missing)")
    parts.append("```")
    parts.append("")
    parts.append("#### error-ish lines (last 60)")
    parts.append("```")
    parts.extend(hits[-60:] or ["(none matched)"])
    parts.append("```")
    parts.append("")
    parts.append("#### tail (last 120)")
    parts.append("```")
    parts.extend(tail or ["(empty)"])
    parts.append("```")
    for extra in ("release.txt",):
        try:
            with open(extra, "r", encoding="utf-8", errors="replace") as fh:
                parts.append("")
                parts.append("#### " + extra)
                parts.append("```")
                parts.extend(fh.read().splitlines()[-40:])
                parts.append("```")
        except OSError:
            pass
    return "\n".join(parts)[:MAX_BODY]


def main():
    token = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
    repo = os.environ.get("GITHUB_REPOSITORY")
    sha = os.environ.get("GITHUB_SHA")
    if not token or not repo or not sha:
        print("missing GH_TOKEN/GITHUB_REPOSITORY/GITHUB_SHA", file=sys.stderr)
        return 1

    body = build_body(read_log())
    payload = json.dumps({"body": body}).encode("utf-8")
    url = "https://api.github.com/repos/%s/commits/%s/comments" % (repo, sha)
    req = urllib.request.Request(
        url,
        data=payload,
        headers={
            "Authorization": "Bearer " + token,
            "Accept": "application/vnd.github+json",
            "Content-Type": "application/json",
            "User-Agent": "kurocat-ci",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            print("commit comment created:", resp.status)
            return 0
    except urllib.error.HTTPError as exc:
        print("HTTP %s: %s" % (exc.code, exc.read().decode("utf-8", "replace")))
        return 1
    except Exception as exc:  # noqa: BLE001 - CI best effort
        print("failed to post: %r" % (exc,))
        return 1


if __name__ == "__main__":
    sys.exit(main())
