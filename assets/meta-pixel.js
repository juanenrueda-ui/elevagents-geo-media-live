/* Elevate Meta pixel loader · consent-gated (marketing category).
   Follows the consent-banner-spec: nothing loads until window.__consent grants
   "marketing"; honours later grants via elv:consent-change. Pages report leads
   by dispatching  document.dispatchEvent(new CustomEvent("elv:lead",{detail:{...}}))
   — this file is the only place that talks to fbq. */
(function () {
  "use strict";

  var PIXEL_ID = "27538782559052942";
  var loaded = false;
  var pendingLeads = [];

  function granted() {
    try { return window.__consent && window.__consent.get("marketing") === true; }
    catch (e) { return false; }
  }

  function loadPixel() {
    if (loaded) return;
    loaded = true;
    /* stock Meta base snippet, unmodified */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0";
      n.queue = []; t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
    while (pendingLeads.length) track(pendingLeads.shift());
  }

  function track(detail) {
    if (!granted()) return;                    // revoked between queue and fire
    if (!loaded) { pendingLeads.push(detail); loadPixel(); return; }
    try {
      /* eventID = signup id so Meta dedups this browser event against the
         server-side CAPI Lead sent by the claim endpoint. */
      var opts = (detail && detail.event_id) ? { eventID: String(detail.event_id) } : undefined;
      window.fbq("track", "Lead", {
        content_name: (detail && detail.name) || "free-offer",
        status: (detail && detail.status) || "claimed"
      }, opts);
    } catch (e) { /* never break the page for tracking */ }
  }

  function maybe() { if (granted()) loadPixel(); }

  function init() {
    maybe();
    if (window.__consent && window.__consent.onChange) window.__consent.onChange(maybe);
    document.addEventListener("elv:consent-ready", maybe);
    document.addEventListener("elv:lead", function (ev) { track(ev && ev.detail); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
