(() => {
  'use strict';
  const dictionaries = window.siteTranslations;
  const localized = new Set(["/","/practice-areas/","/contact/","/civil-law/","/criminal-law/","/commercial-litigation/","/corporate-law/","/contract-drafting/","/dispute-resolution/","/real-estate-law/","/family-law/","/buying-property-lebanon-abroad/","/unpaid-invoices-lebanon/"]);
  const languageButtons = document.querySelectorAll('[data-lang]');
  const dialog = document.querySelector('#site-menu');
  const menuButton = document.querySelector('.menu-toggle');
  const closeButton = document.querySelector('.menu-close');
  const header = document.querySelector('.site-header');
  function changeLanguage(code) {
    const lang = dictionaries[code] ? code : 'en';
    if (!document.body.dataset.staticLang) {
      document.querySelectorAll('a[href]').forEach(a => {
        if (a.origin !== location.origin || a.hash) return;
        const path = a.pathname.replace(/^\/(ar|fr)\//, '/');
        if (localized.has(path)) a.pathname = (lang === 'en' ? '' : '/' + lang) + path;
      });
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    menuButton.setAttribute('aria-label', dictionaries[lang].menu);
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const value = dictionaries[lang][el.dataset.i18n];
      if (value) el.textContent = value;
    });
    languageButtons.forEach(button => {
      button.classList.toggle('active', button.dataset.lang === lang);
      button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
    });
    const title = dictionaries[lang][document.body.dataset.titleKey];
    // Preserve the page-specific English SEO title while keeping FR/AR translations.
    document.title = ((lang === 'en' || document.body.dataset.staticLang || !title) && document.body.dataset.seoTitle)
      || (title + ' | ' + dictionaries[lang].pageSuffix);
    const description = document.querySelector('meta[name="description"]');
    description.content = ((lang === 'en' || document.body.dataset.staticLang) && document.body.dataset.seoDescription)
      || dictionaries[lang][document.body.dataset.descriptionKey]
      || description.content;
    try { localStorage.setItem('preferredLanguage',lang); } catch (_) {}
  }
  languageButtons.forEach(button => button.addEventListener('click', () => changeLanguage(button.dataset.lang)));
  menuButton.addEventListener('click', () => {
    dialog.showModal();
    menuButton.setAttribute('aria-expanded','true');
    closeButton.focus();
  });
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    menuButton.setAttribute('aria-expanded','false');
    menuButton.focus();
  });
  dialog.querySelectorAll('nav a').forEach(a => {
    if (a.getAttribute('href') === location.pathname.split('/').pop() || (location.pathname.endsWith('/') && a.getAttribute('href') === 'index.html')) {
      a.setAttribute('aria-current','page');
    }
  });
  const updateHeader = () => header.classList.toggle('scrolled',scrollY > 40);
  addEventListener('scroll',updateHeader,{passive:true});
  updateHeader();
  document.querySelector('#current-year').textContent = new Date().getFullYear();
  let saved;
  try { saved = localStorage.getItem('preferredLanguage'); } catch (_) {}
  changeLanguage(document.body.dataset.staticLang || saved || 'en');
})();
// Remove decorative arrows throughout the website.
function removeArrows() {
  document.querySelectorAll("a span").forEach(function (span) {
    if (/^[↗↖↘↙→←↑↓\uFE0E\uFE0F\s]+$/.test(span.textContent)) {
      span.remove();
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", removeArrows);
} else {
  removeArrows();
}
// WhatsApp contact button
(function () {
  function addWhatsApp() {
    if (document.getElementById("whatsapp-contact")) return;

    const link = document.createElement("a");
    link.id = "whatsapp-contact";
    link.href = "https://wa.me/96171378653";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Chat on WhatsApp";
    link.setAttribute("aria-label", "Contact our office on WhatsApp");

    Object.assign(link.style, {
      position: "fixed",
      bottom: "20px",
      right: "20px",
      zIndex: "40",
      padding: "13px 20px",
      background: "#0f1822",
      color: "#f3f1ec",
      border: "1px solid #b7a17a",
      borderRadius: "4px",
      fontFamily: "inherit",
      fontSize: "14px",
      textDecoration: "none",
      boxShadow: "0 4px 18px rgba(0,0,0,0.15)"
    });

    document.body.appendChild(link);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addWhatsApp);
  } else {
    addWhatsApp();
  }
})();

// Aggregate contact intent only. No link targets, form values or identifiers.
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const method = link.protocol === 'tel:' ? 'phone' : link.protocol === 'mailto:' ? 'email' : link.hostname === 'wa.me' ? 'whatsapp' : null;
  if (method) (window.dataLayer = window.dataLayer || []).push({event:'contact_click',method,language:document.documentElement.lang});
});
