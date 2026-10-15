#!/bin/sh
# Print an HTML sheet to PDF with headless Chrome, then make PNG previews: tools/notes/build_pdf.sh tools/notes/out/sample.html
set -e
html="$1"; pdf="${html%.html}.pdf"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="$pdf" "file://$(cd "$(dirname "$html")" && pwd)/$(basename "$html")" 2>/dev/null
pdftoppm -r 70 -png "$pdf" "${html%.html}-p"
echo "$pdf"
