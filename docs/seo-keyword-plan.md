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
| *(future)* „Какви документи са нужни за погребение в България“ | документи за погребение, акт за смърт, издаване на документи |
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

## 9. Secondary-synonym cluster — "траурна агенция"
Direct-fetched three real Varna competitors (pomen.bg, etraur.bg,
memorialvarna.com) to check actual local-market terminology rather than
guess. Finding: **"траурна агенция" is used at least as often as
"погребална агенция"** in this specific local market — one competitor's
own domain is literally "e-traur.bg." Added as a parenthetical synonym in
3 natural spots (homepage meta description, `llms.txt` tagline, one new
FAQ entry that directly answers "which term are you" — see
`vaprosi.html`) rather than a brand rename or keyword-stuffed repetition.

## Language QA pass (2026-12-04) — fact-checked against real Bulgarian sources
Prompted by two phrases the client flagged as "strange-sounding"
(`Кой вдига телефона`, `Какъв е хоризонтът?`) — both literal-translation
artifacts, both fixed. That prompted a full re-read of every page against
real sources rather than instinct alone:

- **БЕРОН** (beron.mon.bg — Institute for Bulgarian Language / BAS, the
  official spelling dictionary) confirmed "панихида" was already correct
  sitewide (not "панахида" — a real, documented confusion in this
  vertical).
- **Закон за гражданската регистрация** confirmed the legally correct
  term is **"акт за смърт"**, not "смъртен акт" — the law uses the former
  only. Fixed in the blog post `purvite-24-chasa-sled-zaguba.html` (H2,
  meta description, JSON-LD description) and here in this file.
- Caught one factual error in `pravoslaven-pomen-traditsii.html`: жито
  (the memorial-service dish) is **boiled wheat**, not "кус-кус"
  (couscous) — a mistranslation that crept in despite the English mirror
  already saying "boiled wheat" correctly. Fixed.
- Caught one real ambiguity, not just a style nit: "Работодателя на
  починалия и **неговия** собствен" — the pronoun could refer back to the
  deceased instead of the reader. Fixed to "и **вашия** собствен
  работодател."
- Caught one awkward English-structured compound noun:
  "доплащане-сума" (calque of "additional-payment amount") → "сума за
  доплащане," the natural Bulgarian phrase order.
- Confirmed via business-communication-style sources that Bulgarian
  business register is "moderately direct... stylistically neutral" and
  explicitly avoids colloquial/slang markers — **slang has no place on
  this site**; the target register is plain and warm, not casual.
- Confirmed via copywriting guidance that strong, conversational
  headlines matter far more than body copy, and that stacking "не"
  (negation) in headlines weakens them — used as the lens for the
  `Кой вдига телефона` → `Човекът зад Светъл Път` rewrite.
- **"Приживе"** confirmed as the natural, correct term for pre-death
  planning decisions, and that a notarized declaration during one's
  lifetime is the real legal mechanism for pre-choosing cremation —
  added to `planirane.html`. Explicitly did **not** mention pre-purchasing
  a grave plot while alive — confirmed that's legally restricted/
  prohibited in Bulgaria, a real pitfall worth actively avoiding.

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
- [БЕРОН — official Bulgarian spelling/pronunciation/grammar dictionary platform, Institute for Bulgarian Language / BAS](https://beron.mon.bg/) — "панихида" confirmed correct, not "панахида."
- [Панихида vs. панахида — confirmed in the Official Spelling Dictionary (2012)](https://kaksepishe.com/panihida/)
- [Закон за гражданската регистрация — "акт за смърт" is the legally defined term](https://asp.government.bg/uploaded/files/4390-Zakon-za-grazhdanskata-registratsiya.pdf), not "смъртен акт."
- Real Varna competitor terminology (direct-fetched, not copied):
  [pomen.bg/traurni-agencii/varna](https://pomen.bg/traurni-agencii/varna),
  [etraur.bg](https://etraur.bg/) — confirms "траурна агенция" as a
  common local synonym for "погребална агенция."
- [Official-business-style Bulgarian: neutral register, no colloquial markers](https://bgmateriali.com/%D0%BC%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%B0%D0%BB/%D0%BE%D1%84%D0%B8%D1%86%D0%B8%D0%B0%D0%BB%D0%BD%D0%BE-%D0%B4%D0%B5%D0%BB%D0%BE%D0%B2%D0%B8-%D1%81%D1%82%D0%B8%D0%BB-9-%D0%BA%D0%BB%D0%B0%D1%81) and [bgrech.eu on business-sphere communication](https://bgrech.eu/archiv-bg/godina-2015-xxi/broy-2-2015/kak-se-govori-v-delovata-sfera) — confirms slang is the wrong register for this vertical.
- [Bulgarian ad-copy best practice: conversational over corporate, headline strength over body copy](https://riscase.bg/2025/05/02/kak-da-napishesh-ubeditelen-reklamen-text-koito-prodava/)
- [Calque/loanword failure pattern in Bulgarian web text — "sounds like English with Bulgarian endings"](https://bglocalize.wordpress.com/%D0%B8%D0%B7%D0%BB%D0%B8%D1%88%D0%BD%D0%B8-%D1%87%D1%83%D0%B6%D0%B4%D0%B8-%D0%B4%D1%83%D0%BC%D0%B8-%D0%BF%D1%80%D0%B8-%D0%BD%D0%B0%D0%BB%D0%B8%D1%87%D0%BD%D0%B8-%D0%B1%D1%8A%D0%BB%D0%B3%D0%B0%D1%80/)
- [Grief-sensitive copywriting: avoid transactional phrasing, position as a resource not a vendor](https://www.ritnerdigital.com/blog/designing-for-the-worst-day-of-someones-life) — cross-check used for the English-side pass.
- [Приживе cremation declaration (notarized, during one's lifetime) vs. grave-plot pre-purchase being legally restricted](https://levit.bg/%D0%BA%D0%BE%D0%B9-%D0%B8%D0%BC%D0%B0-%D0%BF%D1%80%D0%B0%D0%B2%D0%BE-%D0%B4%D0%B0-%D0%BE%D1%80%D0%B3%D0%B0%D0%BD%D0%B8%D0%B7%D0%B8%D1%80%D0%B0-%D0%BF%D0%BE%D0%B3%D1%80%D0%B5%D0%B1%D0%B5%D0%BD%D0%B8/)
