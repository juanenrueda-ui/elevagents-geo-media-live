/* Elevate cookie-consent manager · first-party, no external dependencies.
   Implements the consent-banner-spec: prior/informed/granular opt-in (strict
   default, applied globally = most protective), GPC honoured as opt-out,
   durable first-party proof cookie, persistent re-entry, and a window.__consent
   API the analytics beacon gates on. Loaded BEFORE analytics.js (both defer, so
   document order is preserved). No PII leaves the browser from this file. */
(function () {
  "use strict";

  var VERSION = "v1";                       // bump to re-prompt on policy change
  var COOKIE = "cookie_consent";
  var MAXAGE = 60 * 60 * 24 * 365;          // 1 year
  var POLICY = "https://elevagents.com/cookie-policy/";
  var CATS = ["functional", "analytics", "marketing"]; // necessary is implicit + locked

  // ── i18n · banner must speak the page's language (Spanish ads -> Spanish
  //    banner). Keyed off <html lang> which i18n.js sets before we render. ──
  var I18N = {
    en: {
      label: "Cookie consent",
      banner: "<strong>We value your privacy.</strong> We use strictly necessary cookies to run this site. With your permission we also use analytics to understand how the page performs and marketing cookies to measure our ads. You choose. Read our <a href=\"{P}\">Cookie Policy</a>.",
      reject: "Reject all", manage: "Manage preferences", accept: "Accept all",
      prefsTitle: "Privacy preferences",
      prefsIntro: "Choose which cookies you allow. Strictly necessary cookies are always on because the site can't work without them. You can change this any time via “Cookie settings” in the footer. See our <a href=\"{P}\">Cookie Policy</a>.",
      save: "Save my choices",
      cats: {
        necessary: ["Strictly necessary", "Session, security and the record of your consent choice. Always active."],
        functional: ["Functional / preferences", "Remembers choices like language and UI preferences."],
        analytics: ["Analytics / performance", "First-party measurement of how this page performs. No third parties."],
        marketing: ["Marketing / advertising", "Lets us measure our advertising (e.g. ad conversion measurement)."]
      }
    },
    es: {
      label: "Consentimiento de cookies",
      banner: "<strong>Tu privacidad nos importa.</strong> Usamos cookies estrictamente necesarias para que la web funcione. Con tu permiso, también usamos analítica para entender cómo funciona la página y cookies de marketing para medir nuestros anuncios. Tú eliges. Lee nuestra <a href=\"{P}\">Política de cookies</a>.",
      reject: "Rechazar todo", manage: "Configurar", accept: "Aceptar todo",
      prefsTitle: "Preferencias de privacidad",
      prefsIntro: "Elige qué cookies permites. Las estrictamente necesarias están siempre activas porque la web no funciona sin ellas. Puedes cambiarlo cuando quieras desde “Configuración de cookies” en el pie de página. Consulta la <a href=\"{P}\">Política de cookies</a>.",
      save: "Guardar mis opciones",
      cats: {
        necessary: ["Estrictamente necesarias", "Sesión, seguridad y el registro de tu elección de consentimiento. Siempre activas."],
        functional: ["Funcionales / preferencias", "Recuerda elecciones como el idioma y preferencias de la interfaz."],
        analytics: ["Analítica / rendimiento", "Medición propia de cómo funciona esta página. Sin terceros."],
        marketing: ["Marketing / publicidad", "Nos permite medir nuestra publicidad (p. ej. conversiones de anuncios)."]
      }
    },
    pt: {
      label: "Consentimento de cookies",
      banner: "<strong>A sua privacidade importa.</strong> Usamos cookies estritamente necessários para o site funcionar. Com a sua permissão, também usamos análises para perceber o desempenho da página e cookies de marketing para medir os nossos anúncios. Você escolhe. Leia a nossa <a href=\"{P}\">Política de cookies</a>.",
      reject: "Rejeitar tudo", manage: "Configurar", accept: "Aceitar tudo",
      prefsTitle: "Preferências de privacidade",
      prefsIntro: "Escolha os cookies que permite. Os estritamente necessários estão sempre ativos porque o site não funciona sem eles. Pode alterar isto quando quiser em “Definições de cookies” no rodapé. Consulte a <a href=\"{P}\">Política de cookies</a>.",
      save: "Guardar as minhas escolhas",
      cats: {
        necessary: ["Estritamente necessários", "Sessão, segurança e o registo da sua escolha de consentimento. Sempre ativos."],
        functional: ["Funcionais / preferências", "Lembra escolhas como o idioma e preferências da interface."],
        analytics: ["Análises / desempenho", "Medição própria do desempenho desta página. Sem terceiros."],
        marketing: ["Marketing / publicidade", "Permite-nos medir a nossa publicidade (ex.: conversões de anúncios)."]
      }
    }
  };
  function pageLang() {
    var l = "";
    try { l = (document.documentElement.lang || (window.ELV && window.ELV.lang) || navigator.language || "en").toLowerCase().slice(0, 2); } catch (e) { l = "en"; }
    return I18N[l] ? l : "en";
  }
  function tr() { return I18N[pageLang()]; }
  function fill(s) { return s.replace(/\{P\}/g, POLICY); }

  // ── cookie helpers (first-party, SameSite=Lax) ────────────────────────────
  function readCookie() {
    try {
      var m = document.cookie.match(new RegExp("(?:^|; )" + COOKIE + "=([^;]*)"));
      if (!m) return null;
      var o = JSON.parse(decodeURIComponent(m[1]));
      return (o && o.v === VERSION) ? o : null;   // ignore stale policy versions
    } catch (e) { return null; }
  }
  function writeCookie(state) {
    try {
      var val = encodeURIComponent(JSON.stringify(state));
      document.cookie = COOKIE + "=" + val + "; Max-Age=" + MAXAGE + "; Path=/; SameSite=Lax; Secure";
    } catch (e) { /* ignore */ }
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  function gpcOn() {
    try { return navigator.globalPrivacyControl === true; } catch (e) { return false; }
  }

  // ── state ─────────────────────────────────────────────────────────────────
  var listeners = [];
  var state = null;   // {v, id, ts, region, method, gpc, necessary, functional, analytics, marketing}

  function emit() {
    var snap = current();
    for (var i = 0; i < listeners.length; i++) { try { listeners[i](snap); } catch (e) { } }
    try { document.dispatchEvent(new CustomEvent("elv:consent-change", { detail: snap })); } catch (e) { }
  }
  function current() {
    return state ? {
      necessary: true,
      functional: !!state.functional,
      analytics: !!state.analytics,
      marketing: !!state.marketing,
      ts: state.ts, version: state.v, region: state.region, method: state.method, gpc: !!state.gpc
    } : { necessary: true, functional: false, analytics: false, marketing: false };
  }

  function persist(choice, method) {
    state = {
      v: VERSION, id: (state && state.id) || ("c_" + uid()),
      ts: new Date().toISOString(),
      region: "global-strict",            // strict opt-in applied to all regions (most protective)
      method: method, gpc: gpcOn(),
      necessary: true,
      functional: !!choice.functional,
      analytics: !!choice.analytics,
      marketing: !!choice.marketing
    };
    writeCookie(state);
    emit();
  }

  // ── public API ────────────────────────────────────────────────────────────
  window.__consent = {
    get: function (cat) { var s = current(); return cat === "necessary" ? true : !!s[cat]; },
    all: function () { return current(); },
    onChange: function (cb) { if (typeof cb === "function") { listeners.push(cb); } },
    show: function () { openModal(); },          // open preferences center
    acceptAll: function () { persist({ functional: true, analytics: true, marketing: true }, "accept_all"); closeAll(); },
    rejectAll: function () { persist({ functional: false, analytics: false, marketing: false }, "reject_all"); closeAll(); }
  };

  // ── UI ────────────────────────────────────────────────────────────────────
  var root = null;
  var lastFocus = null;
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function ensureRoot() { if (!root) { root = el("div"); root.id = "elv-consent"; document.body.appendChild(root); } return root; }
  function closeAll() {
    document.removeEventListener("keydown", trapModal, true);
    if (root) root.innerHTML = "";
    if (lastFocus && document.contains(lastFocus)) {
      try { lastFocus.focus(); } catch (e) { }
    }
    lastFocus = null;
  }

  function banner() {
    document.removeEventListener("keydown", trapModal, true);
    lastFocus = null;
    ensureRoot();
    root.innerHTML = "";
    var t = tr();
    var bar = el("div", "elv-c-bar");
    bar.setAttribute("role", "dialog");
    bar.setAttribute("aria-label", t.label);
    bar.setAttribute("aria-describedby", "elv-c-banner-copy");
    var bannerCopy = el("div", "elv-c-text", fill(t.banner));
    bannerCopy.id = "elv-c-banner-copy";
    bar.appendChild(bannerCopy);
    var act = el("div", "elv-c-actions");
    var bReject = el("button", "elv-c-reject", t.reject);
    var bManage = el("button", "elv-c-manage", t.manage);
    var bAccept = el("button", "elv-c-accept", t.accept);
    bReject.addEventListener("click", function () { window.__consent.rejectAll(); });
    bManage.addEventListener("click", function () { openModal(); });
    bAccept.addEventListener("click", function () { window.__consent.acceptAll(); });
    // order: Reject and Accept equally prominent (no dark patterns)
    act.appendChild(bReject); act.appendChild(bManage); act.appendChild(bAccept);
    bar.appendChild(act);
    root.appendChild(bar);
  }

  function openModal() {
    lastFocus = document.activeElement;
    ensureRoot();
    root.innerHTML = "";
    var s = current();
    var t = tr();
    var bg = el("div", "elv-c-modal-bg");
    var mod = el("div", "elv-c-modal");
    mod.setAttribute("role", "dialog"); mod.setAttribute("aria-modal", "true");
    mod.setAttribute("aria-labelledby", "elv-c-prefs-title"); mod.setAttribute("aria-describedby", "elv-c-prefs-intro");
    var prefsTitle = el("h2", null, t.prefsTitle); prefsTitle.id = "elv-c-prefs-title";
    var prefsIntro = el("p", "intro", fill(t.prefsIntro)); prefsIntro.id = "elv-c-prefs-intro";
    mod.appendChild(prefsTitle);
    mod.appendChild(prefsIntro);

    var defs = [
      ["necessary", t.cats.necessary[0], t.cats.necessary[1], true, true],
      ["functional", t.cats.functional[0], t.cats.functional[1], false, s.functional],
      ["analytics", t.cats.analytics[0], t.cats.analytics[1], false, s.analytics],
      ["marketing", t.cats.marketing[0], t.cats.marketing[1], false, s.marketing]
    ];
    var inputs = {};
    defs.forEach(function (d) {
      var key = d[0], locked = d[3], on = d[4];
      var row = el("div", "elv-c-cat");
      var txt = el("div");
      txt.appendChild(el("h3", null, d[1]));
      txt.appendChild(el("p", null, d[2]));
      var sw = el("div", "elv-c-sw");
      var inp = document.createElement("input");
      inp.type = "checkbox"; inp.id = "elv-sw-" + key; inp.checked = !!on; if (locked) inp.disabled = true;
      inp.setAttribute("aria-label", d[1]);
      var lab = document.createElement("label"); lab.setAttribute("for", "elv-sw-" + key);
      sw.appendChild(inp); sw.appendChild(lab);
      inputs[key] = inp;
      row.appendChild(txt); row.appendChild(sw);
      mod.appendChild(row);
    });

    var actions = el("div", "elv-c-modal-actions");
    var bReject = el("button", "elv-c-reject", t.reject);
    var bSave = el("button", "elv-c-accept", t.save);
    bReject.addEventListener("click", function () { window.__consent.rejectAll(); });
    bSave.addEventListener("click", function () {
      persist({ functional: inputs.functional.checked, analytics: inputs.analytics.checked, marketing: inputs.marketing.checked }, "preferences");
      closeAll();
    });
    actions.appendChild(bReject); actions.appendChild(bSave);
    mod.appendChild(actions);
    bg.appendChild(mod);
    bg.addEventListener("click", function (e) { if (e.target === bg) { if (state) closeAll(); else banner(); } });
    root.appendChild(bg);
    document.addEventListener("keydown", trapModal, true);
    setTimeout(function () { try { mod.querySelector('input:not([disabled])').focus(); } catch (e) { } }, 30);
  }

  function trapModal(ev) {
    var mod = root && root.querySelector(".elv-c-modal");
    if (!mod) return;
    if (ev.key === "Escape") {
      ev.preventDefault();
      if (state) closeAll(); else banner();
      return;
    }
    if (ev.key !== "Tab") return;
    var items = mod.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
  }

  // ── init ──────────────────────────────────────────────────────────────────
  function injectCss() {
    try {
      if (document.querySelector('link[data-elv-consent-css]')) return;
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.href = "/assets/consent.css?v=20260821"; l.setAttribute("data-elv-consent-css", "1");
      document.head.appendChild(l);
    } catch (e) { }
  }
  function init() {
    injectCss();
    var stored = readCookie();
    if (stored) {
      state = stored;                       // already decided this policy version
    } else if (gpcOn()) {
      // Honour Global Privacy Control as a valid opt-out of non-essential storage.
      persist({ functional: false, analytics: false, marketing: false }, "gpc");
    } else {
      banner();                             // strict opt-in: nothing non-essential until a choice
    }
    // tell late-loading scripts (analytics.js) the API is ready
    try { document.dispatchEvent(new CustomEvent("elv:consent-ready", { detail: current() })); } catch (e) { }
    wireFooterLinks();
    // re-render the banner in the new language when the visitor switches (i18n pills)
    window.addEventListener("elvlang", function () {
      if (!state && root && root.querySelector(".elv-c-bar")) banner();
    });
  }

  // Footer re-entry: bind any element with [data-consent="settings"] or
  // [data-consent="dns"] (Do Not Sell or Share). Added to the funnel footers.
  function wireFooterLinks() {
    document.addEventListener("click", function (ev) {
      var t = ev.target.closest ? ev.target.closest("[data-consent]") : null;
      if (!t) return;
      ev.preventDefault();
      var k = t.getAttribute("data-consent");
      if (k === "dns") { window.__consent.rejectAll(); openModal(); }   // opt out then show state
      else { openModal(); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
