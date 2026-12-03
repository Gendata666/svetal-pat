# Светъл Път — funeral agency website (Varna)

New funeral agency opening in Varna, Bulgaria. This repo holds the design
groundwork for the demo site, ahead of the real Next.js + Payload CMS build.

## Contents

- `docs/design-prompt.md` — the full, source-grounded build brief: visual
  direction, page inventory, trust/tone requirements, technical build notes.
  Read this before touching the design.
- `design/index.html` — the clickable demo (home, urgent help, services,
  pre-planning, obituaries, about, grief notes, FAQ, contact). Shared
  styles in `design/styles.css`. `design/preview.html` redirects here.
  Open `index.html` in a browser — no build step.
- `design/fonts/` — self-hosted PT Serif / PT Sans (Cyrillic-complete),
  referenced by `preview.html` via relative `@font-face` paths.
- `design/video/hero-road.mp4` — 10s looping hero of an empty road into
  morning light. `hero-road.jpg` is the poster and the reduced-motion
  still. `hero-animation.mp4` is the earlier canvas-glow recording, kept.

## Status

Design/preview stage only — no app code yet. Known placeholders still to
fill before this becomes a real build: founder name/photo, real phone
number, real address, real testimonials (currently sample/disclosed).

## Why this repo exists

Spun out as its own project (separate from `decoration-by-doroteya`) so it
can be handed to Grok, or anyone else, as a self-contained reference without
pulling in the unrelated Doroteya client project.
