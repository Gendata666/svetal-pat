# Client intake pack — Светъл Път

**Status (2026-12-04): Partially unblocked.** Denislav has confirmed his
name, phone number, and service area (see below) — the remaining blocker
is a smaller list now: legal entity name, office address, founder photo,
email domain, Facebook URL, and sign-off on keeping prices public. This
folder is the **ready-to-execute package**: the moment the rest lands
(see `viber-искане-на-данни.txt`), everything below can be entered in one
sitting with no further research needed.

## Confirmed so far (2026-12-04)

- **Founder:** Денислав Маринов (Denislav Marinov)
- **Phone:** 0896 800 368 (+359 89 680 0368)
- **Service area:** Varna and practically all of Varna Province — all 12
  municipalities (Varna, Aksakovo, Avren, Beloslav, Byala, Vetrino, Valchi
  Dol, Devnya, Dolni Chiflik, Dalgopol, Provadia, Suvorovo)

All three are now live on the demo site (`design/*.html` and the new
`design/en/*.html` English mirror) and in `docs/business-data.json`.

## What's still blocking full launch

Legal entity name/form (ЕООД/ЕТ/etc.), office address, founder photo,
confirmed email domain, Facebook URL, and explicit sign-off on keeping
the four package prices public. All tracked as placeholders in
`docs/business-data.json` at the project root. Send
`viber-искане-на-данни.txt` next; nothing in this folder can go fully
live before that comes back.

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

1. ~~Send `viber-искане-на-данни.txt` — get real NAP + founder + area data.~~
   Name, phone, and area confirmed 2026-12-04; address, legal entity,
   photo, email, and Facebook still open — see the updated ask below.
2. ~~Update `docs/business-data.json` with the real values.~~ Done for
   name/phone/area.
3. Create the GBP listing, paste the pre-written text, confirm category
   via the live autosuggest (don't invent a label).
4. Submit the six Bulgarian directory citations with identical NAP.
5. Set up Apple Business once the address is confirmed.
6. Only then remove the per-page `noindex` on the real build and submit
   the sitemap to Search Console (now covers bg + en, 28 URLs).

Site (pre-launch demo): design/index.html, no live domain yet. English
mirror at design/en/index.html, reciprocal hreflang wired both ways.
