# Keyword plan — Светъл Път (Varna funeral agency)

Built with the seed → expand → qualify → map pipeline: start from what the
business actually does, expand into real phrasing variants, qualify by
intent, then map every cluster to exactly **one** page so no two pages
compete for the same query (keyword cannibalization). Bulgarian funeral
search has no public keyword-volume tool with reliable BG-market data —
these are evidence-informed estimates from search behavior patterns and
competitor terms, not a paid-tool export. Validate/refine with real
Search Console query data once the site is live (first 60–90 days).

## 1. Urgent-need cluster — highest priority, transactional/local intent
**Maps to:** `sega.html` (primary), `index.html` (secondary, hero copy)

| Bulgarian phrase | Intent | Notes |
|---|---|---|
| погребална агенция Варна | transactional/local | head term, high competition |
| денонощна погребална агенция Варна | transactional | matches the real 24/7 promise on-site |
| погребална агенция до мен | transactional/local | "near me" variant, map-pack driven |
| какво да направим при смърт на близък | informational→transactional | matches `sega.html` content almost verbatim |
| погребение цена Варна | commercial investigation | matches the already-public pricing (rare in this vertical, a real edge) |

## 2. Service clusters — one cluster per package card
**Maps to:** `uslugi.html` (hub) + a dedicated anchor per package (`#krematsia`, `#poklonenie`, `#grazhdanski`, `#pravoslaven`)

| Phrase | Package |
|---|---|
| директна кремация Варна, цена кремация без ритуал | Директна кремация |
| кремация с поклонение Варна | Кремация с поклонение |
| граждански ритуал погребение | Погребение с граждански ритуал |
| православен обред погребение, опело Варна, погребение със свещеник | Православен обред |

## 3. Pre-planning cluster — commercial investigation, no urgency
**Maps to:** `planirane.html`

- планиране на погребение предварително
- предварителен договор за погребение
- как да планирам собственото си погребение

## 4. Obituaries / necrology cluster
**Maps to:** `nekrolozi.html`

- некролог бланка, скръбна вест образец, некролог Варна

Note: once the real build has a live, CMS-editable obituary feed (per the
design brief), each published obituary becomes its own indexable page —
that's the single strongest recurring-freshness signal available to this
site, stronger than any blog cadence, because it's inherently tied to real
local events search engines can't get anywhere else.

## 5. Mourning goods cluster
**Maps to:** `traurni-stoki.html`

- траурни венци Варна, ковчези цена, траурна украса

## 6. Informational / grief-resource cluster — kept OFF the core service pages
**Maps to:** `resursi.html` (hub) + new blog posts (see below) — deliberately
separated from the transactional clusters above so neither competes with
the other for the same query (ch03/ch05 cannibalization rule).

Blog post → cluster mapping (each post owns one cluster, no overlap):

| Planned post | Cluster it owns |
|---|---|
| „Какво да направите в първите 24 часа след загуба“ | какво да направим след смърт, първи стъпки след кончина |
| „Традиции на православния помен: 40 дни, 6 месеца, 1 година“ | помен 40 дни традиция, православен помен, панихида кога се прави |
| *(future)* „Какви документи са нужни за погребение в България“ | документи за погребение, смъртен акт, издаване на документи |
| *(future)* „Кремация или традиционно погребение — разликите“ | кремация или погребение разлика, избор на обред |
| *(future)* „Как да говорите с дете за смъртта на близък“ | деца и загуба, как да обясня смъртта на дете |

## 7. FAQ cluster — already well-covered on-page
**Maps to:** `vaprosi.html`, marked up as `FAQPage` JSON-LD so eligible
questions can surface directly in search results. No separate page needed;
this is schema work, not new content (see task #3).

## 8. Branded cluster — track separately from the above
- светъл път варна, светъл път погребална агенция

Keep branded and non-branded reporting separate once Search Console data
exists — branded volume answers "do people already know us," non-branded
answers "are we winning category visibility" (ch05).

---

## What was deliberately NOT done here
- No 1,000-row keyword export — this is a short, action-mapped set per
  ch05's own anti-pattern warning; expand only once real query data from
  Search Console justifies it.
- No keyword stuffing in any page copy — the existing demo copy already
  reads naturally in plain Bulgarian; metadata work (task #3) carries the
  keyword mapping, not forced repetition in the visible text.
- No meta-keywords tag — Google Search does not use it, confirmed in
  seo-mastery ch03.

## Sources (fact-check trail for this session's research)
- [schema.org FuneralHome is not an official type — use LocalBusiness](https://independentfuneralmarketing.com/blog/schema-markup-funeral-home-json-ld-guide/)
- [GBP category convention: Funeral Director/Funeral Home primary, Cremation Service/Grief Counseling/Pre-need Planning secondary](https://www.gmbeverywhere.com/categories/funeral-home-google-business-profile)
- [Local SEO keyword pattern: service + city combinations dominate funeral search](https://4spotconsulting.com/seo-for-funeral-homes/)
- [Bulgarian local-citation directories: Yell.bg, Firmeni.bg, Goldenpages.bg, business.bg, Zlatnistranici](http://inbound.bg/resources/bulgarski-direktorii-katalozi-local-seo_4279/)
- [Facebook embed widgets don't transfer SEO value to the host domain (iframe content indexes to facebook.com)](https://curator.io/blog/facebook-widget) — confirms the on-site-blog-first decision for this project.
- Internal: `~/.claude/skills/seo-mastery` chapters 03 (on-page), 05 (keyword research), 06 (local SEO), 11 (new-business playbook).
