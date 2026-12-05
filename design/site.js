(function () {
  document.documentElement.classList.add("js");

  var SERVICE_INFO = {
    bg: {
      krematsia: {
        name: "Директна кремация", price: "1 200 €",
        blurb: "Без поклонение и без свещеник. Подхожда, когато семейството иска тих ритуал на по-късен ден.",
        items: ["Транспорт, документи, организация", "Хладилна камера", "Координация с крематориум", "Капсула след кремацията"],
        more: "uslugi.html#krematsia"
      },
      poklonenie: {
        name: "Кремация с поклонение", price: "1 400 €",
        blurb: "Същата грижа, с изпращане преди кремацията. Без свещеник, освен ако го поискате отделно.",
        items: ["Транспорт, документи, организация", "Хладилна камера", "Поклонение", "Капсула след кремацията"],
        more: "uslugi.html#poklonenie"
      },
      grazhdanski: {
        name: "Погребение с граждански ритуал", price: "1 400 €",
        blurb: "Гражданско погребение, без свещеник.",
        items: ["Обикновен ковчег и драперия", "Обличане и хладилна камера", "Една скръбна вест", "Три питки, вино, свещи, 10 подавки"],
        more: "uslugi.html#grazhdanski"
      },
      pravoslaven: {
        name: "Православен обред", price: "1 600 €",
        blurb: "Погребението от гражданския пакет, плюс свещеник. 40-ият ден е включен.",
        items: ["Свещеник и опело", "40-ият ден е включен", "По-късните панихиди са отделно", "3 месеца, 6, 9 и 12 месеца — ако ги поискате"],
        more: "uslugi.html#pravoslaven"
      },
      planirane: { name: "Консултация за предварително планиране", blurb: "Спокоен разговор за това какво искате, без спешност. Нищо не се подписва, докато не решите.", more: "planirane.html" },
      nekrolozi: { name: "Некролози / панихидни бланки", blurb: "Скръбна вест без снимка, или бланка със снимка за панихида.", more: "nekrolozi.html" },
      "nekrolog-vest-mono": { name: "Скръбна вест — черно-бяла", blurb: "Без снимка, само кръст. Печата се черно-бяло.", more: "nekrolozi.html#nekrolog-vest-mono" },
      "nekrolog-vest-color": { name: "Скръбна вест — цветна", blurb: "Без снимка, само кръст. Печата се цветно.", more: "nekrolozi.html#nekrolog-vest-color" },
      "nekrolog-panihida-mono": { name: "Бланка за панихида — черно-бяла", blurb: "Със снимка на човека. За 40 дни, 3, 6, 9 и 12 месеца. Печата се черно-бяло.", more: "nekrolozi.html#nekrolog-panihida-mono" },
      "nekrolog-panihida-color": { name: "Бланка за панихида — цветна", blurb: "Със снимка на човека. За 40 дни, 3, 6, 9 и 12 месеца. Печата се цветно.", more: "nekrolozi.html#nekrolog-panihida-color" },
      stoki: { name: "Траурни стоки", blurb: "Ковчези, кръстове, венци, драперии, фенери и рамки.", more: "traurni-stoki.html" },
      kovchezi: { name: "Ковчези", blurb: "Обикновеният ковчег е в пакета за погребение. Друг модел се избира отделно и се доплаща.", more: "traurni-stoki.html#kovchezi" },
      krastove: { name: "Кръстове", blurb: "За гроба. Моделът и цената се казват по телефона.", more: "traurni-stoki.html#krastove" },
      "venci-estestveni": { name: "Венци, естествени", blurb: "От живи цветя. Размерът се уговаря според изпращането.", more: "traurni-stoki.html#venci-estestveni" },
      "venci-izkustveni": { name: "Венци, изкуствени", blurb: "От изкуствени цветя. Стоят по-дълго на гроба.", more: "traurni-stoki.html#venci-izkustveni" },
      draperii: { name: "Драперии", blurb: "Драперията в погребалния пакет е включена. Друга се доплаща.", more: "traurni-stoki.html#draperii" },
      feneri: { name: "Фенери", blurb: "За гроба или за изпращането. Моделът се избира от наличните.", more: "traurni-stoki.html#feneri" },
      ramki: { name: "Рамки", blurb: "За снимката на човека. Размерът се казва, когато се поръчва некрологът.", more: "traurni-stoki.html#ramki" },
      grobove: { name: "Почистване на гробове", blurb: "Отделна услуга, извън четирите пакета. Цената се казва по телефона." },
      other: { name: "Все още не знам", blurb: "Няма проблем — кажете ни малко повече по телефона или във формата по-долу." }
    },
    en: {
      krematsia: {
        name: "Direct cremation", price: "€1,200",
        blurb: "No viewing and no clergy. Suits a family who wants a quiet, private farewell on a later day.",
        items: ["Transport, paperwork, coordination", "Refrigeration", "Crematorium coordination", "Capsule after cremation"],
        more: "services.html#krematsia"
      },
      poklonenie: {
        name: "Cremation with a viewing", price: "€1,400",
        blurb: "The same care, with a farewell before the cremation. No clergy, unless you request one separately.",
        items: ["Transport, paperwork, coordination", "Refrigeration", "Viewing", "Capsule after cremation"],
        more: "services.html#poklonenie"
      },
      grazhdanski: {
        name: "Burial with a civil ceremony", price: "€1,400",
        blurb: "A civil funeral, without clergy.",
        items: ["Simple coffin and draping", "Preparation and refrigeration", "One obituary notice", "Three loaves, wine, candles, 10 keepsakes"],
        more: "services.html#grazhdanski"
      },
      pravoslaven: {
        name: "Orthodox funeral service", price: "€1,600",
        blurb: "The civil-ceremony package, plus a priest. The 40th-day memorial is included.",
        items: ["Priest and funeral rite", "40th-day memorial included", "Later memorial services are billed separately", "3, 6, 9, and 12 months — if requested"],
        more: "services.html#pravoslaven"
      },
      planirane: { name: "Planning-ahead consultation", blurb: "An unhurried conversation about what you want. Nothing is signed until you decide to.", more: "planning-ahead.html" },
      nekrolozi: { name: "Obituaries / memorial cards", blurb: "An obituary without a photo, or a card with a photo for the memorial service.", more: "obituaries.html" },
      "nekrolog-vest-mono": { name: "Obituary notice — black & white", blurb: "No photo, cross only. Printed in black & white.", more: "obituaries.html#nekrolog-vest-mono" },
      "nekrolog-vest-color": { name: "Obituary notice — colour", blurb: "No photo, cross only. Printed in colour.", more: "obituaries.html#nekrolog-vest-color" },
      "nekrolog-panihida-mono": { name: "Memorial card — black & white", blurb: "With the person's photo. For the 40-day, 3-, 6-, 9-, and 12-month services. Printed in black & white.", more: "obituaries.html#nekrolog-panihida-mono" },
      "nekrolog-panihida-color": { name: "Memorial card — colour", blurb: "With the person's photo. For the 40-day, 3-, 6-, 9-, and 12-month services. Printed in colour.", more: "obituaries.html#nekrolog-panihida-color" },
      stoki: { name: "Funeral supplies", blurb: "Coffins, crosses, wreaths, draping, lanterns, and frames.", more: "funeral-supplies.html" },
      kovchezi: { name: "Coffins", blurb: "The standard coffin is included in the funeral package. A different model is chosen separately and billed extra.", more: "funeral-supplies.html#kovchezi" },
      krastove: { name: "Crosses", blurb: "For the grave. The model and price are given by phone.", more: "funeral-supplies.html#krastove" },
      "venci-estestveni": { name: "Wreaths, fresh", blurb: "Made of fresh flowers. Size is agreed based on the farewell.", more: "funeral-supplies.html#venci-estestveni" },
      "venci-izkustveni": { name: "Wreaths, artificial", blurb: "Made of artificial flowers. They last longer at the grave.", more: "funeral-supplies.html#venci-izkustveni" },
      draperii: { name: "Draping", blurb: "The draping in the funeral package is included. Another one is billed extra.", more: "funeral-supplies.html#draperii" },
      feneri: { name: "Lanterns", blurb: "For the grave or the farewell. The model is chosen from what's available.", more: "funeral-supplies.html#feneri" },
      ramki: { name: "Frames", blurb: "For the person's photo. The size is given when the obituary is ordered.", more: "funeral-supplies.html#ramki" },
      grobove: { name: "Grave cleaning", blurb: "A separate service, outside the four packages. The price is given by phone." },
      other: { name: "I'm not sure yet", blurb: "No problem — tell us a bit more by phone or in the form below." }
    }
  };

  var page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      if (link.getAttribute("data-nav") === page) link.setAttribute("aria-current", "page");
    });
  }

  var nav = document.getElementById("nav");
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var toggle = document.querySelector(".nav-toggle");
  var panel = document.getElementById("nav-panel");
  function closeMenu() {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", "false");
    panel.hidden = true;
  }
  function openMenu() {
    toggle.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    var first = panel.querySelector("a");
    if (first) first.focus();
  }
  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      if (toggle.getAttribute("aria-expanded") === "true") closeMenu();
      else openMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
    panel.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) closeMenu();
    });
  }

  var video = document.querySelector(".hero-video");
  if (video) {
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    var apply = function () {
      if (reduced.matches) {
        video.removeAttribute("autoplay");
        video.pause();
      }
    };
    apply();
    if (reduced.addEventListener) reduced.addEventListener("change", apply);
  }

  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var revealEls = document.querySelectorAll(".reveal");
  if (!motion.matches && "IntersectionObserver" in window) {
    revealEls.forEach(function (el) { el.classList.add("reveal-armed"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  var urgencyInputs = document.querySelectorAll('input[name="urgency"]');
  if (urgencyInputs.length) {
    var urgentNote = document.querySelector(".cf-urgent-note");
    var extraFields = document.querySelector(".cf-extra");
    var applyUrgency = function (value) {
      if (urgentNote) urgentNote.hidden = value !== "urgent";
      if (extraFields) extraFields.hidden = value !== "planning";
    };
    urgencyInputs.forEach(function (input) {
      input.addEventListener("change", function () {
        if (input.checked) applyUrgency(input.value);
      });
    });

    var serviceSummary = document.querySelector(".cf-service-summary");
    var renderServiceSummary = function (id) {
      if (!serviceSummary) return;
      var lang = document.documentElement.lang === "en" ? "en" : "bg";
      var info = id ? SERVICE_INFO[lang][id] : null;
      serviceSummary.innerHTML = "";
      if (!info) {
        serviceSummary.hidden = true;
        return;
      }
      var nameEl = document.createElement("p");
      nameEl.className = "cf-service-name";
      nameEl.textContent = info.name;
      if (info.price) {
        var priceEl = document.createElement("span");
        priceEl.className = "price-tag";
        priceEl.textContent = info.price;
        nameEl.appendChild(document.createTextNode(" "));
        nameEl.appendChild(priceEl);
      }
      serviceSummary.appendChild(nameEl);
      var blurbEl = document.createElement("p");
      blurbEl.className = "cf-service-blurb";
      blurbEl.textContent = info.blurb;
      serviceSummary.appendChild(blurbEl);
      if (info.items && info.items.length) {
        var ul = document.createElement("ul");
        ul.className = "plain-list cf-service-items";
        info.items.forEach(function (item) {
          var li = document.createElement("li");
          li.textContent = item;
          ul.appendChild(li);
        });
        serviceSummary.appendChild(ul);
      }
      if (info.more) {
        var moreEl = document.createElement("a");
        moreEl.className = "more";
        moreEl.href = info.more;
        moreEl.textContent = lang === "en" ? "See full package details" : "Вижте пълните подробности";
        serviceSummary.appendChild(moreEl);
      }
      serviceSummary.hidden = false;
    };

    var serviceSelect = document.getElementById("service-select");
    if (serviceSelect) {
      serviceSelect.addEventListener("change", function () {
        renderServiceSummary(serviceSelect.value);
      });
    }

    // Deep-link prefill, e.g. kontakti.html?service=krematsia&location=varna
    var params = new URLSearchParams(window.location.search);
    var serviceParam = params.get("service");
    var locationParam = params.get("location");
    if (serviceParam || locationParam) {
      var planningRadio = document.querySelector('input[name="urgency"][value="planning"]');
      if (planningRadio) {
        planningRadio.checked = true;
        applyUrgency("planning");
      }
      if (serviceSelect && serviceParam) {
        serviceSelect.value = serviceParam;
        renderServiceSummary(serviceSelect.value);
      }
      if (locationParam && window.CSS && CSS.escape) {
        var matchingChip = document.querySelector('input[name="location"][value="' + CSS.escape(locationParam) + '"]');
        if (matchingChip) matchingChip.checked = true;
      }
    }
  }

  document.querySelectorAll('input[type="tel"]').forEach(function (input) {
    input.addEventListener("input", function () {
      var cleaned = input.value.replace(/[^0-9+()\s-]/g, "");
      if (cleaned !== input.value) input.value = cleaned;
    });
  });

  document.querySelectorAll("[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var ok = form.nextElementSibling;
      var summaryEl = ok ? ok.querySelector(".cf-summary") : null;
      if (summaryEl) {
        // Echoes back exactly what was selected, including each field's
        // stable ID (e.g. "krematsia", "varna") -- once this form is wired
        // to a real inbox/CRM, that ID is what tells Denislav precisely
        // which service and town the inquiry is about, not just free text.
        var parts = [];
        var serviceSelect = form.querySelector("#service-select");
        if (serviceSelect && serviceSelect.value) {
          parts.push(serviceSelect.options[serviceSelect.selectedIndex].text + " (ID: " + serviceSelect.value + ")");
        }
        var locationChecked = form.querySelector('input[name="location"]:checked');
        if (locationChecked) {
          var locLabel = locationChecked.closest(".cf-location-chip").textContent.trim();
          parts.push(locLabel + " (ID: " + locationChecked.value + ")");
        }
        var timeframeSelect = form.querySelector('select[name="timeframe"]');
        if (timeframeSelect && timeframeSelect.value) {
          parts.push(timeframeSelect.options[timeframeSelect.selectedIndex].text);
        }
        summaryEl.textContent = parts.join(" · ");
        summaryEl.hidden = parts.length === 0;
      }
      form.hidden = true;
      if (ok) {
        ok.hidden = false;
        ok.focus();
      }
    });
  });

  function makeWholeCardClickable(card) {
    var link = card.querySelector("a.more");
    if (!link) return;
    card.classList.add("svc-card-clickable");
    card.addEventListener("click", function (event) {
      if (event.target.closest("a, button, input, textarea, select, label")) return;
      link.click();
    });
  }

  document.querySelectorAll(".svc-card, .labor > div, .info-card, .blank").forEach(makeWholeCardClickable);
})();
