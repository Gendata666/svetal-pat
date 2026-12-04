# Светъл Път — funeral agency website (Varna)

New funeral agency opening in Varna, Bulgaria. This repo holds the design
groundwork for the demo site, ahead of the real Next.js + Payload CMS build.

## Contents

- `docs/design-prompt.md` — the full, source-grounded build brief: visual
  direction, page inventory, trust/tone requirements, technical build notes.
  Read this before touching the design.
- `design/index.html` — the clickable demo (home, urgent help, services,
  pre-planning, obituaries, about, grief notes, FAQ, contact, blog).
  Shared styles in `design/styles.css`. `design/preview.html` redirects
  here. Open `index.html` in a browser — no build step.
- `design/en/` — full English mirror of every page (natural translation,
  not machine), with reciprocal hreflang tags back to the Bulgarian
  originals and an EN/BG switcher in the nav.
- `design/blog/`, `design/en/blog/` — two real blog posts per language,
  linked from `design/blog.html` / `design/en/blog.html`.
- `design/sitemap.xml`, `design/robots.txt`, `design/llms.txt`,
  `design/llm-info.html` (+ `en/` counterparts) — SEO/GEO infrastructure,
  still templates until the site actually launches (see Status below).
- `docs/business-data.json` — single source of truth for business facts;
  `docs/seo-keyword-plan.md` — keyword research mapped to pages.
- `client-intake/` — Google Business Profile, Apple Business, and
  Bulgarian directory citation package, ready to execute once the
  remaining facts below are confirmed.
- `design/fonts/` — self-hosted PT Serif / PT Sans (Cyrillic-complete),
  referenced by `preview.html` via relative `@font-face` paths.
- `design/video/hero-road.mp4` — 10s looping hero of an empty road into
  morning light. `hero-road.jpg` is the poster and the reduced-motion
  still. `hero-animation.mp4` is the earlier canvas-glow recording, kept.

## Status

Design/preview stage only — no app code yet. Confirmed by Denislav on
2026-12-04: founder name (Денислав Маринов), phone (0896 800 368), and
service area (Varna + all 12 Varna Province municipalities) — all live
throughout the site. Still open: legal entity name, office address,
founder photo, confirmed email domain, Facebook URL, and explicit
sign-off on keeping package prices public (see
`client-intake/viber-искане-на-данни.txt`). Testimonials remain
sample/disclosed until real ones exist.

## Why this repo exists

Spun out as its own project (separate from `decoration-by-doroteya`) so it
can be handed to Grok, or anyone else, as a self-contained reference without
pulling in the unrelated Doroteya client project.
