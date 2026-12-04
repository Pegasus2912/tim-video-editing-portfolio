#!/bin/bash
# Mac/Linux: copies THIS folder (including all sub-folders) into a clone of your GitHub repository, commits and pushes.
# Old files that no longer exist in this project are removed from the repository, so nothing stale stays behind.
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"; TMP="$(mktemp -d)"
REPO="${1:-}"; [ -z "$REPO" ] && read -r -p "GitHub repository URL (https://github.com/USER/REPO.git): " REPO
git clone "$REPO" "$TMP/repo"
cd "$TMP/repo"; git rm -r -q --ignore-unmatch . >/dev/null 2>&1 || true
(cd "$SRC" && tar --exclude=.git --exclude=node_modules --exclude=.vercel -cf - .) | tar -xf - -C "$TMP/repo"
git add -A
if git diff --cached --quiet; then echo "Nothing changed: the repository already matches this folder."; else git commit -q -m "Update Pegasus2912 website"; git push origin HEAD; fi
echo "Done. Vercel deploys automatically. Then open YOUR-DOMAIN/deploy-check.html"
