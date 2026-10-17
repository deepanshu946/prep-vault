#!/bin/sh
# Screenshot a page of the running dev server: sh tools/notes/preview/shot_app.sh <url> <out.png> [width] [height]
# (start the server with: cd web && npx vite --port 5199 --host 127.0.0.1)
#  - the app drops a first-time visitor into guest mode with one reload, hence the long virtual-time budget
#  - widths under 500: headless Chrome will not make its window that narrow, so the page is shown in an iframe of that width (media queries then see the phone width)
#  - SCHEME=0 asks for the light theme, SCHEME=1 dark (the machine's own setting is used otherwise)
set -e
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
W="${3:-1280}"; H="${4:-1500}"; URL="$1"; WIN="$W"
if [ "$W" -lt 500 ]; then
  WRAP="${CLAUDE_JOB_DIR:-/tmp}/tmp/phone-frame.html"; mkdir -p "$(dirname "$WRAP")"
  printf '<!doctype html><body style="margin:0;background:#777"><iframe src="%s" style="width:%spx;height:%spx;border:0;display:block"></iframe>' "$URL" "$W" "$H" > "$WRAP"
  URL="file://$WRAP"; WIN=500
fi
"$CHROME" --headless --disable-gpu --force-prefers-reduced-motion ${SCHEME:+--blink-settings=preferredColorScheme=$SCHEME} --hide-scrollbars --window-size="$WIN","$H" --virtual-time-budget="${BUDGET:-20000}" --screenshot="$2" "$URL" 2>&1 | grep -iE "uncaught|TypeError|ReferenceError" || true
echo "$2"
