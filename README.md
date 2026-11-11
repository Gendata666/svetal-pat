# Светъл Път — funeral agency website (Varna)

New funeral agency opening in Varna, Bulgaria. This repo holds the design
groundwork for the demo site, ahead of the real Next.js + Payload CMS build.

## Contents

- `docs/design-prompt.md` — the full, source-grounded build brief: visual
  direction, page inventory, trust/tone requirements, technical build notes.
  Read this before touching the design.
- `design/preview.html` — a live, self-contained HTML/CSS/canvas mockup of
  the homepage (calm morning-light palette, rounded cards, animated hero).
  Open it directly in a browser — no build step needed.
- `design/fonts/` — self-hosted PT Serif / PT Sans (Cyrillic-complete),
  referenced by `preview.html` via relative `@font-face` paths.
- `design/video/hero-animation.mp4` — a 12s recording of the hero section's
  canvas animation (sun glow, light rays, bokeh particles), cropped from a
  real browser capture of `preview.html`.

## Status

Design/preview stage only — no app code yet. Known placeholders still to
fill before this becomes a real build: founder name/photo, real phone
number, real address, real testimonials (currently sample/disclosed).

## Why this repo exists

Spun out as its own project (separate from `decoration-by-doroteya`) so it
can be handed to Grok, or anyone else, as a self-contained reference without
pulling in the unrelated Doroteya client project.
