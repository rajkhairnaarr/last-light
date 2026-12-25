#!/bin/sh
# Copies dist-link into a checkout of branch main (the web address) and pushes it.
#   sh tools/publish-site.sh <folder of the main checkout> "message"
set -e
SRC="$(cd "$(dirname "$0")/.." && pwd)/dist-link"; cd "$1"
# Every script and style is a build output with a hash in its name, the lazily loaded chunks included.
rm -f assets/*.js assets/*.css
cp "$SRC"/assets/*.js "$SRC"/assets/*.css "$SRC"/assets/*.webp "$SRC"/assets/manifest.json assets/
for f in assets/*.webp; do [ -f "$SRC/$f" ] || rm "$f"; done
grep -v 'claude:search' "$SRC/index.html" > index.html
git add -A; git commit -q -m "$2"; git push origin HEAD:main 2>&1 | tail -1
