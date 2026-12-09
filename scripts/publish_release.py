#!/usr/bin/env python3
"""Create/refresh a GitHub Release and attach the freshly built deb.

Artifacts need authentication to download; a release asset does not, which is
what makes "open this link on the iPhone and install with Sileo" possible.
"""
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

TAG = "latest-build"
RELEASE_NAME = "KuroCat Global - latest build"
BODY = """Floating KuroCat over every app (SpringBoard tweak, roothide / Relaxin).

Install
1. Open the .deb link on the iPhone (Safari).
2. Share -> open in Sileo (or Filza -> open with Sileo).
3. Install, then respring.

Requirements
- roothide jailbreak (Relaxin) with ElleKit + PreferenceLoader
- iOS 15 or newer

The whole web UI (121 assets, 4.4 MB) is embedded in the dylib's __DATA,__kcat
section, so the deb carries no external resource files.
"""


def api(method, url, token, data=None, ctype="application/json", raw=False):
    headers = {
        "Authorization": "Bearer " + token,
        "Accept": "application/vnd.github+json",
        "User-Agent": "kurocat-ci",
    }
    if data is not None:
        headers["Content-Type"] = ctype
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=60) as resp:
        payload = resp.read()
        return resp.status, (payload if raw else json.loads(payload or b"{}"))


def main():
    token = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
    repo = os.environ.get("GITHUB_REPOSITORY")
    path = sys.argv[1] if len(sys.argv) > 1 else "KuroCatGlobal.roothide.deb"
    if not token or not repo:
        print("missing GH_TOKEN / GITHUB_REPOSITORY", file=sys.stderr)
        return 1
    if not os.path.isfile(path):
        print("asset missing: " + path, file=sys.stderr)
        return 1

    base = "https://api.github.com/repos/" + repo
    asset_name = os.path.basename(path)

    try:
        _, rel = api("GET", "%s/releases/tags/%s" % (base, TAG), token)
    except urllib.error.HTTPError as exc:
        if exc.code != 404:
            raise
        _, rel = api(
            "POST",
            base + "/releases",
            token,
            json.dumps(
                {
                    "tag_name": TAG,
                    "name": RELEASE_NAME,
                    "body": BODY,
                    "draft": False,
                    "prerelease": False,
                }
            ).encode(),
        )
        print("release created:", rel["html_url"])

    rel_id = rel["id"]
    for old in rel.get("assets", []):
        if old["name"] == asset_name:
            api("DELETE", "%s/releases/assets/%d" % (base, old["id"]), token)
            print("replaced previous asset")

    upload_url = "https://uploads.github.com/repos/%s/releases/%d/assets?name=%s" % (
        repo,
        rel_id,
        urllib.parse.quote(asset_name),
    )
    with open(path, "rb") as fh:
        blob = fh.read()
    status, asset = api("POST", upload_url, token, blob, "application/octet-stream")
    print("uploaded:", status, asset.get("browser_download_url"))
    print("stable link: https://github.com/%s/releases/latest/download/%s" % (repo, asset_name))
    return 0


if __name__ == "__main__":
    sys.exit(main())
