#!/bin/sh
# Convert out/*.svg to PDF with macOS's SVG renderer, in the system font and with headings at regular weight,
# as rsvg-convert drew the paper's other figures, and write PNG previews next to them.
set -e
cd "$(dirname "$0")/out"
for svg in *.svg; do
  base="${svg%.svg}"
  sed -E "s/font-family=\"system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif\"/font-family=\"System Font, system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif\"/; s/ font-weight=\"600\"//g" "$svg" > "$base.render.svg"
  swift ../svg2pdf.swift "$base.render.svg" "$base.pdf" 2>/dev/null
  rm "$base.render.svg"
  sips -s format png -Z 1800 "$base.pdf" --out "$base.png" >/dev/null
  echo "$base.pdf"
done
