#!/bin/sh
# Screenshot the Learn tab preview locally: sh tools/notes/preview/shot.sh <scratch dir> [width]
# Copies the page and its images next to each other (the artifact publishes them under img/), then renders with headless Chrome.
set -e
T="$1"; W="${2:-1280}"; O=tools/notes/out
mkdir -p "$T/img"; cp tools/notes/preview/learn.html "$T/learn.html"
i=0
for v in A B C; do for t in ocean emerald plum saffron; do i=$((i+1)); cp "$O/covers-p-$(printf %02d $i).png" "$T/img/c-$v-$t.png"; done; done
cp "$O/subjects-p-1.png" "$T/img/s-phy.png"; cp "$O/subjects-p-2.png" "$T/img/s-chem.png"; cp "$O/subjects-p-3.png" "$T/img/s-math.png"
for n in 1 2 3; do cp "$O/kin-ocean-p-$n.png" "$T/img/kin-$n.png"; done
cp "$O/kin-ocean-p-2.png" "$T/img/k-ocean.png"; cp "$O/kin-teal-p-2.png" "$T/img/k-teal.png"; cp "$O/kin-plum-p-2.png" "$T/img/k-plum.png"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless --disable-gpu --hide-scrollbars --window-size="$W",2400 --virtual-time-budget=4000 --screenshot="$T/shot.png" "file://$(cd "$T" && pwd)/learn.html" 2>&1 | grep -iE "error|uncaught" || true
echo "$T/shot.png"
