# Google Business Profile — ready-to-paste content

Written from the demo site's existing copy (not invented for SEO) —
matches `docs/business-data.json`. Phone, founder name, and area are now
confirmed (2026-12-04); the description tone below still needs a final
nod from Denislav before pasting.

## 1. Categories

Go to **Edit profile → Business information → Categories**. Type into the
search box and use whatever Bulgarian label Google's own autosuggest
shows — don't translate the English category name yourself, and don't
invent a label that isn't offered:

- Primary candidate: search `погребал` / `funeral` — looking for the
  Bulgarian equivalent of **"Funeral home"** or **"Funeral director"**.
- Secondary candidates (pick what fits, don't overload with all of
  them): **Cremation service**, **Funeral celebrant service**, **Pre-need
  funeral planning** — the site's four packages map to these.
- Screenshot whatever strings the picker actually shows before saving —
  so there's a record of the real localized label, not a guess.

## 2. Description (draft — confirm tone with Denislav before pasting)

> [ПОТВЪРДИ С ДЕНИСЛАВ] Светъл Път е погребална агенция във Варна.
> Денонощно на телефона отговаря човек, не секретар — поемаме документи,
> транспорт, организация на погребение или кремация, и координация със
> свещеник при православен обред. Точната цена се казва по телефона,
> преди да започне работата — без скрити такси.
> Работим във Варна и практически цялата Варненска област.

Written in the site's own voice (matches `za-nas.html`/`index.html`
copy), not generic SEO copy — same discipline as the Doroteya pack's
description, confirmed with the client before it went live.

## 3. Services (one per package/offering, matches `uslugi.html`)

1. **Директна кремация** — Без поклонение и без свещеник. Транспорт,
   документи, организация, ковчег за кремация, хладилна камера, стандартна урна след кремацията.
2. **Кремация с поклонение** — Същото, плюс поклонение преди кремацията.
3. **Погребение с граждански ритуал** — Обикновен ковчег и драперия,
   обличане, хладилна камера, 3 скръбни вести, свещи. Без свещеник; съболезнователно слово от длъжностно лице.
4. **Православен обред** — Опело, извършено от свещеник в зала. Обикновен ковчег и драперия, обличане, хладилна камера, 3 скръбни вести, погача, вино и жито. Панихидата на 40-ия ден е включена.
5. **Предварително планиране** — Спокоен разговор без ангажимент, за да
   решите предварително какво искате.
6. **Некролози и панихидни бланки** — Скръбна вест без снимка, или бланка
   със снимка за панихида и помен.
7. **Траурни стоки** — Ковчези, кръстове, венци, драперии, фенери, рамки.

## 4. Service area

Варна (всички райони), Аксаково, Аврен, Белослав, Бяла, Ветрино, Вълчи
дол, Девня, Долни чифлик, Дългопол, Провадия, Суворово — matches
`areaServed` in `docs/business-data.json` (confirmed by Denislav
2026-12-04: Varna + practically all of Varna Province). Add or remove a
town only if Denislav says otherwise; don't invent one.

## 5. Phone

Public phone: **0896 800 368** — confirmed real number (2026-12-04),
already live throughout the site. Safe to paste as-is.

## What NOT to do

- Don't invent a Bulgarian category label.
- Don't paste the description above until Denislav confirms it.
- Don't add a star rating or review count — none of this data exists yet.
- See `google-business-profile.md` for the fuller "what NOT to do" list.
