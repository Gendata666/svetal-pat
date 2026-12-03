# Google Business Profile — status

**Status (2026-12-03): Not created.** No listing exists. Blocked on real
NAP data from Denislav — send `viber-искане-на-данни.txt` first; nothing
here can go live before that comes back.

## Ownership

**Denislav owns the Organization. `0n31bg@gmail.com` is invited as
Manager** — not the reverse. Same pattern validated on the Doroteya
project: if the agency owned the listing directly, ending the engagement
would mean transferring an asset that's legally his. This is now the
standard, repeatable pattern for every DNA client, not a one-off call.

## Ready-to-paste content

All category/description/services/area text is pre-written in
`google-biznes-текстове-за-поставяне.md` — written and reviewed in one
sitting, so creating the listing becomes a copy-paste exercise once the
blocker above clears.

## Photos needed before launch

Per `docs/design-prompt.md`'s own "done" definition: a real founder
portrait, real office/chapel space photos if any exist. None of this
exists yet. Don't substitute generic funeral stock photography — the
brief flags this as one of the biggest trust risks on this specific site
("a generic stock hero on a funeral site undercuts trust more than almost
anything else on this list").

## What NOT to do

- Don't invent a Bulgarian category label — only use what the live
  picker's autosuggest shows.
- Don't publish any description text until Denislav confirms tone and
  the real phone/area details.
- Don't add a star rating or review count anywhere — the demo's
  testimonials are explicitly sample/placeholder (`docs/business-data.json`
  → `reviews`); fabricating a rating risks a Google manual action, on top
  of being dishonest to grieving families in the worst possible vertical
  for that mistake.
- Don't add `geo` coordinates to the site's JSON-LD until a real office
  address is confirmed (`docs/business-data.json` → `address._note`).
