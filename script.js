/**
 * Ninefold - Site Script
 * ----------------------
 * Reads values from window.SITE_CONFIG (config.js) and applies them to the page.
 * Keeps personal/contact details out of the HTML source.
 */
(function () {
  "use strict";

  var config = window.SITE_CONFIG || {};

  function setText(id, value) {
    if (!value) return;
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function setHref(id, value) {
    if (!value) return;
    var el = document.getElementById(id);
    if (el) el.setAttribute("href", value);
  }

  function setPlaceholder(id, value) {
    if (!value) return;
    var el = document.getElementById(id);
    if (el) el.setAttribute("placeholder", value);
  }

  // Branding
  var siteName = config.siteName || "Ninefold";
  document.title = siteName + " | Lead Generation Solutions";
  setText("brand-name", siteName);
  setText("footer-name", siteName);
  setText("footer-name-2", siteName);

  // Logo hook
  var logo = config.logo || {};
  var logoEl = document.getElementById("brand-logo");
  var brandNameEl = document.getElementById("brand-name");
  if (logoEl && logo.src) {
    logoEl.src = logo.src;
    logoEl.alt = logo.alt || siteName + " logo";
    if (logo.width) logoEl.style.width = logo.width + "px";
    logoEl.hidden = false;
    // Keep name visible alongside logo; hide it if you prefer logo-only by uncommenting:
    // if (brandNameEl) brandNameEl.style.display = "none";
  } else if (logoEl) {
    logoEl.hidden = true;
  }

  // Favicon hook
  if (config.favicon) {
    var favicon = document.getElementById("favicon-link");
    if (favicon) {
      favicon.setAttribute("href", config.favicon);
      // best-effort type guess
      if (config.favicon.endsWith(".svg")) favicon.setAttribute("type", "image/svg+xml");
      else if (config.favicon.endsWith(".png")) favicon.setAttribute("type", "image/png");
      else if (config.favicon.endsWith(".ico")) favicon.setAttribute("type", "image/x-icon");
    }
  }

  // Hero
  var hero = config.hero || {};
  setText("hero-eyebrow", hero.eyebrow);
  setText("hero-headline", hero.headline);
  setText("hero-subheadline", hero.subheadline);
  setText("cta-primary-label", hero.primaryCtaLabel);
  setText("cta-secondary-label", hero.secondaryCtaLabel);

  // Contact
  var contact = config.contact || {};
  var phoneRaw = (contact.phone || "").toString().replace(/\s+/g, "");
  var phoneHref = phoneRaw ? "tel:" + phoneRaw : "#";
  var email = (contact.email || "").toString().trim();
  var mailHref = email ? "mailto:" + email : "#";

  // WhatsApp link (uses configured whatsapp number, or derives from phone)
  var waRaw = (contact.whatsapp || phoneRaw || "").toString().replace(/[^\d]/g, "");
  if (waRaw && waRaw.length === 10) {
    // If a local 10-digit number was provided, assume country code is missing.
    // Prefer setting contact.whatsapp in config.js for accuracy.
    waRaw = "91" + waRaw;
  }
  var waText = (contact.whatsappMessage || "Hi, I'm interested in your lead generation solutions.").toString();
  var waHref = waRaw ? "https://wa.me/" + waRaw + "?text=" + encodeURIComponent(waText) : "#";

  setText("contact-phone-text", contact.phoneDisplay || contact.phone);
  setText("contact-whatsapp-text", contact.phoneDisplay ? ("WhatsApp: " + contact.phoneDisplay) : "Chat on WhatsApp");
  setText("contact-email-text", email);
  setText("contact-heading", contact.ctaMessage);

  setHref("contact-phone", phoneHref);
  setHref("contact-whatsapp", waHref);
  setHref("contact-email", mailHref);

  // Contact menu options (primary CTA)
  setHref("contact-option-call", phoneHref);
  setHref("contact-option-whatsapp", waHref);
  setText("contact-option-call-meta", contact.phoneDisplay || "Speak with us");

  // Secondary CTA goes to email if label indicates email, otherwise keeps #contact
  var secondary = document.getElementById("cta-secondary");
  if (secondary && hero.secondaryCtaLabel && /email/i.test(hero.secondaryCtaLabel)) {
    secondary.setAttribute("href", mailHref);
  }

  // Primary CTA: toggle Call / WhatsApp menu
  var ctaPrimary = document.getElementById("cta-primary");
  var contactMenu = document.getElementById("contact-menu");
  var contactMenuWrap = document.getElementById("contact-menu-wrap");
  function closeContactMenu() {
    if (contactMenu) contactMenu.classList.remove("open");
    if (ctaPrimary) ctaPrimary.setAttribute("aria-expanded", "false");
  }
  function openContactMenu() {
    if (contactMenu) contactMenu.classList.add("open");
    if (ctaPrimary) ctaPrimary.setAttribute("aria-expanded", "true");
  }
  if (ctaPrimary && contactMenu) {
    ctaPrimary.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var isOpen = contactMenu.classList.contains("open");
      if (isOpen) closeContactMenu(); else openContactMenu();
    });

    // Close when an option is chosen
    contactMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeContactMenu();
      });
    });

    // Close on outside click
    document.addEventListener("click", function (e) {
      if (contactMenuWrap && !contactMenuWrap.contains(e.target)) {
        closeContactMenu();
      }
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeContactMenu();
    });
  }

  // Query form
  var qf = config.queryForm || {};
  var form = document.getElementById("query-form");
  var formWrap = document.getElementById("enquiry");
  if (qf.enabled === false && formWrap) {
    formWrap.style.display = "none";
  }
  setText("query-title", qf.title);
  setText("query-subtitle", qf.subtitle);
  setText("query-name-label", qf.nameLabel);
  setText("query-contact-label", qf.contactLabel);
  setText("query-message-label", qf.messageLabel);
  setText("query-submit", qf.submitLabel);
  setPlaceholder("query-name", qf.nameLabel || "Your name");
  setPlaceholder("query-contact", qf.contactLabel || "Phone or email");
  setPlaceholder("query-message", qf.messagePlaceholder || qf.messageLabel);

  function setStatus(message, type) {
    var status = document.getElementById("query-status");
    if (!status) return;
    status.textContent = message || "";
    status.className = "form-status" + (type ? " " + type : "");
  }

  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      setStatus("", "");

      var name = (document.getElementById("query-name") || {}).value || "";
      var contactInfo = (document.getElementById("query-contact") || {}).value || "";
      var message = (document.getElementById("query-message") || {}).value || "";
      var gotcha = (document.getElementById("query-gotcha") || {}).value || "";
      name = name.trim();
      contactInfo = contactInfo.trim();
      message = message.trim();

      if (!message) {
        setStatus("Please enter a short message so we can help.", "error");
        var msgEl = document.getElementById("query-message");
        if (msgEl) msgEl.focus();
        return;
      }

      var endpoint = (qf.endpoint || "").trim();
      var submitBtn = document.getElementById("query-submit");
      if (submitBtn) submitBtn.disabled = true;

      // If an endpoint is configured, POST as JSON (works with many static form services).
      if (endpoint) {
        try {
          var res = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify({
              name: name,
              contact: contactInfo,
              message: message,
              _subject: qf.mailSubject || "New lead enquiry",
              _gotcha: gotcha,
              source: "ninefold-website"
            })
          });
          if (res.ok) {
            form.reset();
            setStatus(qf.successMessage || "Thanks! We'll be in touch soon.", "success");
          } else {
            setStatus(qf.errorMessage || "Something went wrong. Please call or email us directly.", "error");
          }
        } catch (err) {
          setStatus(qf.errorMessage || "Something went wrong. Please call or email us directly.", "error");
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      // Static-site fallback: open the visitor's email client with prefilled details.
      if (!email) {
        setStatus("Email is not configured. Please call us directly.", "error");
        if (submitBtn) submitBtn.disabled = false;
        return;
      }

      var subject = qf.mailSubject || "New lead enquiry - Ninefold website";
      var bodyLines = [
        "Name: " + (name || "-"),
        "Contact: " + (contactInfo || "-"),
        "",
        "Message:",
        message
      ];
      var mailto = "mailto:" + encodeURIComponent(email) +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(bodyLines.join("\n"));

      setStatus("Opening your email app to send the enquiry...", "success");
      window.location.href = mailto;
      form.reset();
      if (submitBtn) submitBtn.disabled = false;
    });
  }

  // Services
  var services = config.services || [];
  var grid = document.getElementById("services-grid");
  var icons = ["&#9670;", "&#9634;", "&#9889;", "&#10022;"];
  if (grid && services.length) {
    grid.innerHTML = "";
    services.forEach(function (service, index) {
      var card = document.createElement("div");
      card.className = "service-card";

      var icon = document.createElement("div");
      icon.className = "service-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = icons[index % icons.length];

      var title = document.createElement("h3");
      title.textContent = service.title || "";

      var desc = document.createElement("p");
      desc.textContent = service.description || "";

      card.appendChild(icon);
      card.appendChild(title);
      card.appendChild(desc);
      grid.appendChild(card);
    });
  }

  // Footer
  var footer = config.footer || {};
  setText("footer-note", footer.note);
  var yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }
})();
