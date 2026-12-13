#!/bin/sh
# Legt Repo und Pages an, wenn noch nicht vorhanden, und schiebt den aktuellen Stand.
cd "$(dirname "$0")" || exit 1
NAME=cuteschein
[ -d .git ] || git init -q -b main
: > .nojekyll
sed -i -E "s#vouchers\.js\?v=[0-9]+#vouchers.js?v=$(date +%Y%m%d%H%M)#" index.html
git add -A && git commit -q -m "cuteschein: Stand $(date +%Y-%m-%d\ %H:%M)" || true
if ! git remote get-url origin >/dev/null 2>&1; then
  python3 ~/.hermes/skills/software-development/github-pages-app/scripts/github_pages.py create "$NAME" "Gutscheine als Box-Opening" || exit 1
  git remote add origin "https://github.com/suppwisegit/$NAME.git"
fi
git push -q -u origin main || exit 1
python3 ~/.hermes/skills/software-development/github-pages-app/scripts/github_pages.py pages "$NAME"
python3 ~/.hermes/skills/software-development/github-pages-app/scripts/github_pages.py status "$NAME"
