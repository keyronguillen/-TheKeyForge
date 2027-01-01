/* ============================================================
   The «Key» Forge — portfolio behaviour
   Vanilla JS: theme toggle, timezones, WhatsApp form, GDPR,
   mobile nav, hidden admin login. No dependencies.
   ============================================================ */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "35677012748"; // +356 77012748 (digits only for wa.me)

  /* ---------- Texts per page language (en in /, es in /es/) ---------- */
  var TEXTS = {
    en: {
      missing: "Please complete name, email and message.",
      badEmail: "Please enter a valid email address.",
      consent: "Please accept the Privacy Notice to continue.",
      intro: "Hi Keyron, I'd like to get in touch via The Key Forge.",
      name: "Name", email: "Email", company: "Company", message: "Message",
      admin: "Admin area — coming soon."
    },
    es: {
      missing: "Completa nombre, correo y mensaje.",
      badEmail: "Escribe un correo electrónico válido.",
      consent: "Acepta el aviso de privacidad para continuar.",
      intro: "Hola, Keyron. Te escribo desde The Key Forge.",
      name: "Nombre", email: "Correo", company: "Empresa", message: "Mensaje",
      admin: "Área de administración: próximamente."
    }
  };
  var t = TEXTS[document.documentElement.lang] || TEXTS.en;

  /* ---------- Year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Theme toggle (two colour versions) ---------- */
  var THEME_KEY = "kf-theme";
  var root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }

  // Restore saved theme, else respect OS preference
  try {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved) {
      applyTheme(saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      applyTheme("creme-light");
    }
  } catch (e) {}

  var themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = root.getAttribute("data-theme");
      applyTheme(current === "creme-light" ? "forge-dark" : "creme-light");
    });
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    mainNav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Live time zones ---------- */
  var clocks = Array.prototype.slice.call(document.querySelectorAll(".tz-clock"));
  function tickClocks() {
    var now = new Date();
    clocks.forEach(function (el) {
      var tz = el.getAttribute("data-tz");
      try {
        el.textContent = new Intl.DateTimeFormat("en-GB", {
          timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
        }).format(now);
      } catch (e) {
        el.textContent = "—";
      }
    });
  }
  if (clocks.length) {
    tickClocks();
    setInterval(tickClocks, 1000);
  }

  /* ---------- Contact form -> WhatsApp ---------- */
  var form = document.getElementById("contactForm");
  var formError = document.getElementById("formError");

  function showFormError(msg) {
    if (!formError) return;
    formError.textContent = msg;
    formError.hidden = false;
  }
  function clearFormError() {
    if (formError) formError.hidden = true;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      clearFormError();

      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var company = form.company.value.trim();
      var message = form.message.value.trim();
      var consent = form.consent.checked;

      if (!name || !email || !message) {
        showFormError(t.missing);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormError(t.badEmail);
        return;
      }
      if (!consent) {
        showFormError(t.consent);
        return;
      }

      var lines = [
        t.intro,
        "",
        t.name + ": " + name,
        t.email + ": " + email
      ];
      if (company) lines.push(t.company + ": " + company);
      lines.push("", t.message + ":", message);

      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  /* ---------- GDPR: privacy modal ---------- */
  var privacyModal = document.getElementById("privacyModal");

  function openModal() { if (privacyModal) privacyModal.hidden = false; }
  function closeModal() { if (privacyModal) privacyModal.hidden = true; }

  document.addEventListener("click", function (e) {
    var el = e.target;
    // Any link/anchor pointing at #privacy opens the modal
    var anchor = el.closest ? el.closest('a[href="#privacy"]') : null;
    if (anchor) { e.preventDefault(); openModal(); return; }
    if (el.hasAttribute && el.hasAttribute("data-close")) { closeModal(); }
    if (el === privacyModal) { closeModal(); } // click backdrop
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  /* ---------- Hidden admin login (future client-management system) ---------- */
  var adminLogin = document.getElementById("adminLogin");
  if (adminLogin) {
    adminLogin.addEventListener("click", function () {
      // Placeholder for the future private admin/client-management area.
      alert(t.admin);
    });
  }
})();
