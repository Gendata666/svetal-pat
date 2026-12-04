(function () {
  document.documentElement.classList.add("js");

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
      var serviceSelect = document.getElementById("service-select");
      if (serviceSelect && serviceParam) serviceSelect.value = serviceParam;
      if (locationParam) {
        var matchingChip = document.querySelector('input[name="location"][value="' + locationParam + '"]');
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
})();
