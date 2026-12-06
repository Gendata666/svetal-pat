(function () {
  document.documentElement.classList.add("js");

  var SERVICE_INFO = {
    bg: {
      krematsia: {
        name: "Директна кремация",
        blurb: "Без поклонение и без свещеник. Подхожда, когато семейството иска тих ритуал на по-късен ден.",
        items: ["Транспорт, документи, организация", "Ковчег за кремация", "Хладилна камера", "Координация с крематориум", "Стандартна урна след кремацията"],
        more: "uslugi.html#krematsia"
      },
      poklonenie: {
        name: "Кремация с поклонение",
        blurb: "Същата грижа, с изпращане преди кремацията. Без свещеник, освен ако го поискате отделно.",
        items: ["Транспорт, документи, организация", "Ковчег за кремация", "Хладилна камера", "Поклонение", "Стандартна урна след кремацията"],
        more: "uslugi.html#poklonenie"
      },
      grazhdanski: {
        name: "Погребение с граждански ритуал",
        blurb: "Гражданско погребение, без свещеник. Гражданският ритуал представлява съболезнователно слово и се изпълнява от длъжностно лице.",
        items: ["Обикновен ковчег и драперия", "Обличане и хладилна камера", "3 скръбни вести", "Свещи"],
        more: "uslugi.html#grazhdanski"
      },
      pravoslaven: {
        name: "Православен обред",
        blurb: "Опело, извършено от свещеник в зала. Панихидата на 40-ия ден е включена. Допълнителни панихиди се уреждат отделно.",
        items: ["Обикновен ковчег и драперия", "Обличане и хладилна камера", "3 скръбни вести", "Погача, вино и жито", "Свещеник и опело", "Панихида на 40-ия ден"],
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
      krastove: { name: "Кръстове", blurb: "Кръстът е включен в погребалния пакет. Другите видове обикновено се съчетават с ковчега според цвета и вида му.", more: "traurni-stoki.html#krastove" },
      "venci-estestveni": { name: "Венци, естествени", blurb: "Естествени венци от живи цветя. Предлагаме различни аранжировки на цветята.", more: "traurni-stoki.html#venci-estestveni" },
      "venci-izkustveni": { name: "Венци, изкуствени", blurb: "От изкуствени цветя — издържат по-дълго на гроба. Предлагаме различни аранжировки и размери.", more: "traurni-stoki.html#venci-izkustveni" },
      draperii: { name: "Драперии", blurb: "Драперията в погребалния пакет е бяла. Предлагаме и луксозни драперии в различни цветове и с различна бродерия.", more: "traurni-stoki.html#draperii" },
      feneri: { name: "Фенери", blurb: "За гроба или за изпращането. Моделът се избира от наличните.", more: "traurni-stoki.html#feneri" },
      ramki: { name: "Рамки", blurb: "Рамките за снимки са формат А4 и са предназначени за вкопаване.", more: "traurni-stoki.html#ramki" },
      grobove: { name: "Почистване на гробове", blurb: "Отделна услуга, извън четирите пакета. Цената се казва по телефона." },
      other: { name: "Все още не знам", blurb: "Няма проблем — кажете ни малко повече по телефона или във формата по-долу." }
    },
    en: {
      krematsia: {
        name: "Direct cremation",
        blurb: "No viewing and no clergy. Suits a family who wants a quiet, private farewell on a later day.",
        items: ["Transport, paperwork, coordination", "Cremation coffin", "Refrigeration", "Crematorium coordination", "Standard urn after cremation"],
        more: "services.html#krematsia"
      },
      poklonenie: {
        name: "Cremation with a viewing",
        blurb: "The same care, with a farewell before the cremation. No clergy, unless you request one separately.",
        items: ["Transport, paperwork, coordination", "Cremation coffin", "Refrigeration", "Viewing", "Standard urn after cremation"],
        more: "services.html#poklonenie"
      },
      grazhdanski: {
        name: "Burial with a civil ceremony",
        blurb: "A civil funeral, without clergy. The civil ceremony consists of a eulogy delivered by a civil officiant.",
        items: ["Simple coffin and draping", "Preparation and refrigeration", "3 obituary notices", "Candles"],
        more: "services.html#grazhdanski"
      },
      pravoslaven: {
        name: "Orthodox funeral service",
        blurb: "Funeral rite performed by a priest in a ceremony hall. The 40th-day memorial service is included. Additional memorial services are arranged separately.",
        items: ["Simple coffin and draping", "Preparation and refrigeration", "3 obituary notices", "Ritual bread, wine, and boiled wheat", "Priest and funeral rite", "40th-day memorial service"],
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
      krastove: { name: "Crosses", blurb: "A standard cross is included in the funeral package. Other models are usually matched to the coffin by its colour and style.", more: "funeral-supplies.html#krastove" },
      "venci-estestveni": { name: "Wreaths, fresh", blurb: "Natural wreaths made from fresh flowers. Various floral arrangements are available.", more: "funeral-supplies.html#venci-estestveni" },
      "venci-izkustveni": { name: "Wreaths, artificial", blurb: "Made from artificial flowers — they last longer at the grave. Available in various arrangements and sizes.", more: "funeral-supplies.html#venci-izkustveni" },
      draperii: { name: "Draping", blurb: "The draping included in the funeral package is white. Luxury draping is also available in different colours and embroidery styles.", more: "funeral-supplies.html#draperii" },
      feneri: { name: "Lanterns", blurb: "For the grave or the farewell. The model is chosen from what's available.", more: "funeral-supplies.html#feneri" },
      ramki: { name: "Frames", blurb: "A4 photo frames designed to be set into the ground at the grave.", more: "funeral-supplies.html#ramki" },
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
      if (info.items && info.items.length || info.more) {
        var actionsEl = document.createElement("div");
        actionsEl.className = "card-actions";
        if (info.items && info.items.length) {
          var callEl = document.createElement("a");
          callEl.className = "btn-call btn-call-sm";
          callEl.href = "tel:+359896800368";
          callEl.setAttribute("aria-label", lang === "en" ? ("Call for " + info.name + " pricing: 0896 800 368") : ("Обадете се за цена за " + info.name + ": 0896 800 368"));
          callEl.innerHTML = '<svg class="btn-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>';
          callEl.appendChild(document.createTextNode(lang === "en" ? "Call for price" : "Обадете се за цена"));
          actionsEl.appendChild(callEl);
        }
        if (info.more) {
          var moreEl = document.createElement("a");
          moreEl.className = "more";
          moreEl.href = info.more;
          moreEl.textContent = lang === "en" ? "See full package details" : "Вижте пълните подробности";
          actionsEl.appendChild(moreEl);
        }
        serviceSummary.appendChild(actionsEl);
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
