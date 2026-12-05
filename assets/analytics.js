/* Elevate marketing analytics · first-party funnel tracker.
   Beacons anonymous behavior events to the same-origin first-party tracker.
   The tracker tags events by page identity (site). No cookies, no PII before
   analytics consent.

   Consent model (2026-07-15): the tracker ALWAYS runs, but in two modes.
   - pre-consent "lite": zero terminal storage (no localStorage/sessionStorage),
     per-pageload in-memory ids prefixed "a_"; server already truncates IPs.
     ePrivacy applies to storage access, not to first-party, identifier-free
     aggregate measurement - this keeps the paid funnel visible in the admin
     dashboard for the ~80% of visitors who never touch the cookie banner.
   - consented: same events, durable ids (elv_vid/elv_sess/elv_acq persisted).
   Granting analytics consent mid-session upgrades in place (same session id,
   no duplicate page_view). */
function __elvStartTracking() {
  "use strict";
  var API = "/api/track";
  var SITE = location.pathname.indexOf("/free") > -1 ? "v7-free"
    : location.pathname.indexOf("/pricing") > -1 ? "v7-pricing" : "v7";
  var LS = window.localStorage, SS = window.sessionStorage;

  function canStore() {
    try { return !!(window.__consent && window.__consent.get("analytics")); }
    catch (e) { return false; }
  }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  function visitorId() {
    if (!canStore()) return "a_" + uid();      // in-memory only, new per pageload
    try { var v = LS.getItem("elv_vid"); if (!v) { v = "v_" + uid(); LS.setItem("elv_vid", v); } return v; }
    catch (e) { return "v_" + uid(); }
  }
  function sessionId() {
    if (!canStore()) return "s_" + uid();      // in-memory only
    try {
      var now = Date.now(), s = JSON.parse(SS.getItem("elv_sess") || "null");
      if (!s || now - s.t > 1800000) s = { id: "s_" + uid(), t: now };
      s.t = now; SS.setItem("elv_sess", JSON.stringify(s)); return s.id;
    } catch (e) { return "s_" + uid(); }
  }
  function lang() { try { return (window.ELV && window.ELV.lang) || document.documentElement.lang || "en"; } catch (e) { return "en"; } }
  var VID = visitorId(), SID = sessionId();
  var DEVICE = window.matchMedia && window.matchMedia("(max-width:760px)").matches ? "mobile" : "desktop";

  // Consent granted mid-session: keep the SAME ids for continuity, just make
  // them durable (so the next pageview joins this visitor/session).
  function upgradeStorage() {
    if (!canStore()) return;
    try { if (!LS.getItem("elv_vid")) LS.setItem("elv_vid", VID); } catch (e) { }
    try { SS.setItem("elv_sess", JSON.stringify({ id: SID, t: Date.now() })); } catch (e) { }
    try { SS.setItem("elv_started", "1"); } catch (e) { }
    try { if (!LS.getItem("elv_acq")) LS.setItem("elv_acq", JSON.stringify(ACQ)); } catch (e) { }
  }
  try {
    if (window.__consent && window.__consent.onChange) window.__consent.onChange(upgradeStorage);
  } catch (e) { }

  // ── first-touch acquisition source (utm / click-ids / referrer) ───────────
  // Classified ONCE per visitor and persisted, so a later same-site navigation
  // (which has no utm) keeps the original source. Exposed as window.ELV_SRC so
  // the offer page can attribute a lead, and stamped on every beacon.
  function parseQuery() {
    var q = {}, s = location.search.replace(/^\?/, "");
    if (!s) return q;
    s.split("&").forEach(function (kv) {
      var i = kv.indexOf("="); if (i < 0) { q[decodeURIComponent(kv).toLowerCase()] = ""; return; }
      try { q[decodeURIComponent(kv.slice(0, i).replace(/\+/g, " ")).toLowerCase()] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, " ")); }
      catch (e) { /* skip malformed pair */ }
    });
    return q;
  }
  function refHost() {
    try { return document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ""; }
    catch (e) { return ""; }
  }
  function safeHref(value) {
    if (!value) return "";
    try {
      var u = new URL(value, location.href);
      return u.origin === location.origin ? u.pathname : u.hostname;
    } catch (e) { return ""; }
  }
  function classify(q, host) {
    var us = (q.utm_source || "").toLowerCase(), um = (q.utm_medium || "").toLowerCase();
    var paid = /cpc|ppc|paid/.test(um);
    if (q.gclid || (us === "google" && paid)) return "google-ads";
    if (q.fbclid || (/facebook|meta|^fb$|instagram|^ig$/.test(us) && paid)) return "meta-ads";
    if (us === "instagram" && /bio|link_in_bio|linkinbio/.test(um)) return "instagram-bio";
    if (us === "instagram" || us === "ig") return "instagram";
    if (us) return us.slice(0, 40);
    if (/(^|\.)instagram\.com$/.test(host)) return "instagram";
    if (/(^|\.)facebook\.com$|(^|\.)fb\.com$/.test(host)) return "facebook";
    if (/(^|\.)t\.co$|(^|\.)twitter\.com$|(^|\.)x\.com$/.test(host)) return "twitter";
    if (/(^|\.)linkedin\.com$|(^|\.)lnkd\.in$/.test(host)) return "linkedin";
    if (/(^|\.)google\./.test(host)) return "google-organic";
    if (/(^|\.)bing\.com$|(^|\.)duckduckgo\.com$|search\.yahoo/.test(host)) return "organic-search";
    if (host) return host.replace(/^www\./, "").slice(0, 40);
    return "direct";
  }
  function acq() {
    if (canStore()) {
      try { var saved = JSON.parse(LS.getItem("elv_acq") || "null"); if (saved && saved.source) return saved; } catch (e) { }
    }
    var q = parseQuery(), host = refHost(), utm = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) { if (q[k]) utm[k] = ("" + q[k]).slice(0, 120); });
    if (q.gclid) utm.gclid = "1"; if (q.fbclid) utm.fbclid = "1";
    var a = { source: classify(q, host), utm: utm, ref: host, ts: Date.now() };
    if (canStore()) { try { LS.setItem("elv_acq", JSON.stringify(a)); } catch (e) { } }
    return a;
  }
  var ACQ = acq();
  try { window.ELV_SRC = ACQ.source; } catch (e) { }

  var queue = [], lastSection = "hero", maxScroll = 0, startTs = Date.now(), sentExit = false;

  function push(type, extra) {
    var e = { type: type }; if (extra) for (var k in extra) e[k] = extra[k];
    queue.push(e); if (queue.length >= 12) flush(false);
  }
  function body(item) {
    var payload = {
      event: item.type, sid: SID, ts: Date.now(), site: SITE,
      visitor_id: VID, lang: lang(), device: DEVICE,
      path: location.pathname, ref: refHost(), source: ACQ.source,
      utm_source: ACQ.utm.utm_source || "", utm_medium: ACQ.utm.utm_medium || "",
      utm_campaign: ACQ.utm.utm_campaign || ""
    };
    for (var k in item) if (k !== "type") payload[k] = item[k];
    return JSON.stringify(payload);
  }
  function flush(useBeacon) {
    if (!queue.length) return;
    var events = queue.splice(0, queue.length);
    events.forEach(function (item) {
      var b = body(item);
      try {
        if (useBeacon && navigator.sendBeacon) navigator.sendBeacon(API, new Blob([b], { type: "text/plain" }));
        else fetch(API, { method: "POST", body: b, headers: { "Content-Type": "text/plain" }, keepalive: true });
      } catch (e) { /* fire and forget */ }
    });
  }
  function throttle(fn, ms) { var t = 0; return function () { var n = Date.now(); if (n - t > ms) { t = n; fn(); } }; }

  // ── session_start (once) + page_view ──────────────────────────────────────
  if (canStore()) {
    try { if (!SS.getItem("elv_started")) { SS.setItem("elv_started", "1"); push("session_start"); } }
    catch (e) { push("session_start"); }
  } else {
    push("session_start");                    // lite mode: one per pageload
  }
  push("page_view", { referrer: refHost(), meta: { vw: innerWidth, vh: innerHeight } });

  // ── lead conversion tag (internal, pixel-independent) ─────────────────────
  // The /free claim flow dispatches elv:lead on a successful claim/waitlist;
  // this is the admin dashboard's ground-truth conversion event.
  document.addEventListener("elv:lead", function (ev) {
    var d = (ev && ev.detail) || {};
    push("lead", { tag: "offer." + (d.status || "claimed"), meta: { name: d.name || "free-offer", status: d.status || "claimed" } });
    flush(false);
  });

  // ── section_view (how far they scroll) ────────────────────────────────────
  function secKey(el) {
    var id = el.id || "", c = el.classList;
    var byId = { how: "demo", "console-sec": "demo", crew: "crew", pricing: "pricing", faq: "faq" };
    if (byId[id]) return byId[id];
    if (c.contains("hero") || c.contains("ph2")) return "hero";
    if (c.contains("crew2-sec")) return "crew";
    if (c.contains("console-sec")) return "demo";
    if (c.contains("caps")) return "capabilities";
    if (c.contains("icps")) return "icps";
    if (c.contains("steps") || c.contains("psteps")) return "steps";
    if (c.contains("compare")) return "compare";
    if (c.contains("tests") || c.contains("ptest")) return "testimonials";
    if (c.contains("pricing") || c.contains("pick-wrap") || c.contains("build")) return "pricing";
    if (c.contains("faq")) return "faq";
    if (c.contains("final")) return "final";
    return id || null;
  }
  var seen = {};
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (es) {
      for (var i = 0; i < es.length; i++) if (es[i].isIntersecting) {
        var k = secKey(es[i].target);
        if (k) { lastSection = k; if (!seen[k]) { seen[k] = 1; push("section_view", { meta: { section: k } }); } }
      }
    }, { threshold: 0.4 });
    [].forEach.call(document.querySelectorAll("section"), function (s) { io.observe(s); });
  }

  // ── scroll depth (25/50/75/100) ───────────────────────────────────────────
  var hitD = {};
  window.addEventListener("scroll", throttle(function () {
    var st = window.scrollY || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - innerHeight;
    var pct = h > 0 ? Math.round((st / h) * 100) : 100;
    if (pct > maxScroll) maxScroll = pct;
    [25, 50, 75, 100].forEach(function (d) { if (pct >= d && !hitD[d]) { hitD[d] = 1; push("scroll_depth", { meta: { pct: d } }); } });
  }, 400), { passive: true });

  // ── clicks (data-tag preferred; falls back to any link/button) ────────────
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var tagged = t.closest ? t.closest("[data-tag]") : null;
    var tag = tagged ? tagged.getAttribute("data-tag") : null, el = tagged;
    if (!tag) {
      var a = t.closest ? t.closest("a,button,[role=button],.pick,.cm") : null;
      if (!a) return; // ignore dead-space clicks
      el = a;
      var buy = a.getAttribute && a.getAttribute("data-buy");
      tag = buy ? "buy." + buy : "el." + ((a.textContent || a.getAttribute("aria-label") || a.tagName) || "").trim().toLowerCase().replace(/\s+/g, "_").slice(0, 40);
    }
    var isCta = /cta|start|buy|hire|get_the|checkout|build_my|put_them/.test(tag) ||
      (el && el.classList && (el.classList.contains("btn-acc") || el.classList.contains("cm-buy")));
    var href = el && el.getAttribute ? el.getAttribute("href") : null;
    var safe = safeHref(href);
    push(isCta ? "cta_click" : "click", { tag: tag, meta: safe ? { href: safe } : {} });
    flush(false);
  }, true);

  // ── language switch (from the i18n switcher) ──────────────────────────────
  window.addEventListener("elvlang", function (e) {
    var l = (e && e.detail) || lang();
    push("lang_switch", { tag: "lang." + l, meta: { lang: l } });
  });

  // ── exit (where they leave) ───────────────────────────────────────────────
  function exit() {
    if (sentExit) return; sentExit = true;
    push("page_exit", { meta: { last_section: lastSection, seconds: Math.round((Date.now() - startTs) / 1000), max_scroll: maxScroll } });
    flush(true);
  }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") exit(); });
  window.addEventListener("pagehide", exit);
  setInterval(function () { flush(false); }, 8000);
}

/* ── startup ───────────────────────────────────────────────────────────────
   The tracker always runs (see consent model in the header): identifier-free
   and storage-free until 'analytics' consent is granted, durable after.
   We wait briefly for consent.js (loaded just before us, both defer) so an
   already-stored grant is honoured from the first event; if the consent API
   never appears we still start in lite mode. */
(function () {
  var started = false;
  function start() { if (!started) { started = true; __elvStartTracking(); } }
  function ready() { return window.__consent && typeof window.__consent.get === "function"; }
  if (ready()) { start(); }
  else {
    document.addEventListener("elv:consent-ready", start);
    var n = 0, iv = setInterval(function () { n++; if (ready() || n > 20) { clearInterval(iv); start(); } }, 100);
  }
})();
