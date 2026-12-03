# Client intake pack — Светъл Път

**Status (2026-12-03): Not started.** Unlike Doroteya's pack, nothing here
can be submitted yet — Denislav hasn't paid, there's no real phone/address/
founder data, and no Google Business Profile exists. This folder is the
**ready-to-execute package**: the moment Denislav confirms the missing
facts (see `viber-искане-на-данни.txt`), everything below can be entered in
one sitting with no further research needed.

## What's blocking everything else

Real business facts — legal entity name, phone, office address, founder
name/photo, towns actually served, social handles. All currently
placeholders in `docs/business-data.json` at the project root. Send
`viber-искане-на-данни.txt` first; nothing in this folder can go live
before that comes back.

## Google Business Profile

Not created. Category, description, services, and service-area text are
pre-written in `google-biznes-текстове-за-поставяне.md` — ready to paste
the moment the profile exists and NAP data is confirmed. Ownership
pattern (same as Doroteya, now the repeatable standard for DNA clients):
**Denislav owns the listing, `0n31bg@gmail.com` is invited as Manager** —
never the other way around, so ending the engagement never means
transferring an asset that's legally his.

## Apple Business (Maps listing)

Not started — same ownership pattern, same blocker (needs the real
address first). Details in `apple-business-profile.md`.

## Bulgarian directory citations

Not submitted. Targets and the exact NAP block to paste are in
`директории-за-регистрация.md` — business.bg, firma.bg, bgbiznes.eu,
Zlatnistranici, Yell.bg, Goldenpages.bg.

## Sequencing (per seo-mastery ch06/ch11 — profile accuracy before any
other local tactic, and local setup runs in parallel with the site build,
not after it)

1. Send `viber-искане-на-данни.txt` — get real NAP + founder + area data.
2. Update `docs/business-data.json` with the real values.
3. Create the GBP listing, paste the pre-written text, confirm category
   via the live autosuggest (don't invent a label).
4. Submit the three Bulgarian directory citations with identical NAP.
5. Set up Apple Business once the address is confirmed.
6. Only then remove the per-page `noindex` on the real build and submit
   the sitemap to Search Console.

Site (pre-launch demo): design/index.html, no live domain yet.
