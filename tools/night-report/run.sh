#!/bin/bash
# run.sh DATA.json OUT_DIR: makes Davoni-Night-Report-<date>.xlsx and .pdf
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); data=$(realpath "$1"); mkdir -p "$2"; out=$(realpath "$2"); tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
day=$(python3 -c 'import json,sys;print(json.load(open(sys.argv[1]))["date"])' "$data"); x="$out/Davoni-Night-Report-$day"
(cd "$tmp" && npm pack --silent @expo-google-fonts/noto-sans-lao >/dev/null && tar xzf ./*.tgz)
pages=$(python3 -c 'import json,sys;print(3 if "arrivals" in json.load(open(sys.argv[1])) else 2)' "$data")
python3 "$here/build.py" "$data" "$x.xlsx"
# Work out the formulas on a copy, for the PDF; then keep the copy's values in the file people open.
recalc=$(ls -d /root/.claude/skills/synced/*/xlsx/scripts/recalc.py 2>/dev/null | head -1 || true)
[ -n "$recalc" ] || { echo "recalc.py of the xlsx skill not found" >&2; exit 1; }
python3 "$recalc" "$x.xlsx" 90 | tee "$tmp/r.json"; grep -q '"status": "success"' "$tmp/r.json"
python3 "$here/page.py" "$x.xlsx" "$tmp/p.html" "$tmp/package"
node "$here/pdf.js" "$tmp/p.html" "$x.pdf"
[ "$(pdfinfo "$x.pdf" | awk '/^Pages/{print $2}')" = "$pages" ] || { echo "PDF is not $pages pages" >&2; exit 1; }
ls -l "$x".*
