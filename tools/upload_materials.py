#!/usr/bin/env python3
"""Upload course PDFs into the private `materials` bucket.

The object key is the file's path relative to the repo root, so
materials/geometry/ch01/Geo_1-2_Segment_Addition_Notes.pdf on disk becomes exactly
that key in the bucket — which is also what the links on the site already say.
Nothing has to be renamed or mapped.

Usage
-----
    export SUPABASE_SERVICE_ROLE_KEY='...'        # from Dashboard → Project Settings → API
    python3 tools/upload_materials.py materials/geometry            # dry run: lists what it would do
    python3 tools/upload_materials.py materials/geometry --go       # actually upload

The key is read from the environment, never passed as an argument — arguments show up
in shell history and in `ps` output for every other user on the machine.

Safe to re-run: existing objects are overwritten (x-upsert), so an interrupted run is
fixed by running it again.
"""

import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

PROJECT_URL = "https://zelwkxoefgywnktauyuq.supabase.co"
BUCKET = "materials"
RETRIES = 3


def iter_pdfs(root: Path):
    return sorted(p for p in root.rglob("*.pdf") if p.is_file())


def upload(path: Path, key: str, service_key: str) -> None:
    body = path.read_bytes()
    url = f"{PROJECT_URL}/storage/v1/object/{BUCKET}/{key}"
    for attempt in range(1, RETRIES + 1):
        req = urllib.request.Request(url, data=body, method="POST")
        req.add_header("Authorization", f"Bearer {service_key}")
        req.add_header("Content-Type", "application/pdf")
        req.add_header("x-upsert", "true")
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                if r.status in (200, 201):
                    return
                raise RuntimeError(f"HTTP {r.status}")
        except urllib.error.HTTPError as e:
            detail = e.read().decode("utf-8", "replace")[:200]
            if e.code in (400, 401, 403, 404):          # config error — retrying won't help
                raise RuntimeError(f"HTTP {e.code}: {detail}") from None
            if attempt == RETRIES:
                raise RuntimeError(f"HTTP {e.code}: {detail}") from None
        except Exception as e:                           # network wobble — worth another go
            if attempt == RETRIES:
                raise RuntimeError(str(e)) from None
        time.sleep(1.5 * attempt)


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    go = "--go" in sys.argv

    if not args:
        print(__doc__)
        return 2

    repo = Path(__file__).resolve().parent.parent
    root = (repo / args[0]).resolve()
    if not root.is_dir() or repo not in root.parents and root != repo:
        print(f"Not a directory inside the repo: {args[0]}")
        return 2

    files = iter_pdfs(root)
    if not files:
        print(f"No PDFs under {args[0]}")
        return 1

    total_mb = sum(f.stat().st_size for f in files) / 1e6
    print(f"{len(files)} PDFs, {total_mb:.1f} MB, from {args[0]}")

    if not go:
        for f in files[:5]:
            print(f"  would upload  {f.relative_to(repo)}")
        if len(files) > 5:
            print(f"  … and {len(files) - 5} more")
        print("\nDry run. Add --go to upload.")
        return 0

    service_key = os.environ.get("SUPABASE_SERVICE_ROLE_KEY", "").strip()
    if not service_key:
        print("SUPABASE_SERVICE_ROLE_KEY is not set in the environment.")
        return 2
    if service_key.startswith("sb_publishable_"):
        print("That is the publishable key. This needs the service_role key.")
        return 2

    failed = []
    for i, f in enumerate(files, 1):
        key = str(f.relative_to(repo)).replace(os.sep, "/")
        try:
            upload(f, key, service_key)
            print(f"[{i}/{len(files)}] ok   {key}")
        except RuntimeError as e:
            failed.append((key, str(e)))
            print(f"[{i}/{len(files)}] FAIL {key} — {e}")

    print(f"\nUploaded {len(files) - len(failed)} of {len(files)}.")
    if failed:
        print("Failed:")
        for key, err in failed:
            print(f"  {key} — {err}")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
