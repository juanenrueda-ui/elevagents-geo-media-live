(function () {
  "use strict";

  var BASE_CURRENCY = "EUR";
  var RATES_URL = "/assets/currency-rates.json";
  var COUNTRY_URL = "https://countries.dev/ip";
  var REQUEST_TIMEOUT_MS = 4500;
  var STORAGE_KEY = "elv_currency";
  var NUMBER_PATTERN = "(?:\\d{1,3}(?:[,.\\u00a0\\u202f ]\\d{3})+|\\d+)(?:[,.]\\d{1,2})?";
  var PRICE_PATTERN = new RegExp("\\u20ac[ \\u00a0\\u202f]*(" + NUMBER_PATTERN + ")(?!\\d|[,.]\\d)|(" + NUMBER_PATTERN + ")[ \\u00a0\\u202f]*\\u20ac", "g");
  var priceSources = new WeakMap();
  var availableRates = null;
  var api = {
    baseCurrency: BASE_CURRENCY,
    country: "",
    currency: BASE_CURRENCY,
    rate: 1,
    ratesDate: "",
    format: formatPrice
  };

  window.ELVCurrency = api;

  function isCurrencyCode(value) {
    return typeof value === "string" && /^[A-Z]{3}$/.test(value);
  }

  function queryCurrency() {
    try {
      var value = new URLSearchParams(window.location.search).get("currency");
      value = value && value.toUpperCase();
      return isCurrencyCode(value) ? value : "";
    } catch (error) {
      return "";
    }
  }

  function savedCurrency() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return isCurrencyCode(value) ? value : "";
    } catch (error) {
      return "";
    }
  }

  function saveCurrency(currency) {
    try { window.localStorage.setItem(STORAGE_KEY, currency); } catch (error) { }
  }

  function requestJson(url, options) {
    var controller = window.AbortController ? new AbortController() : null;
    var timer = controller ? window.setTimeout(function () {
      controller.abort();
    }, REQUEST_TIMEOUT_MS) : null;
    var settings = options || {};

    if (controller) settings.signal = controller.signal;

    return window.fetch(url, settings).then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    }).then(function (data) {
      if (timer) window.clearTimeout(timer);
      return data;
    }, function (error) {
      if (timer) window.clearTimeout(timer);
      throw error;
    });
  }

  function loadRates() {
    return requestJson(RATES_URL, {
      cache: "no-store",
      credentials: "same-origin"
    }).then(function (payload) {
      if (!payload || payload.base !== BASE_CURRENCY || !payload.rates) {
        throw new Error("Invalid exchange-rate payload");
      }
      payload.rates[BASE_CURRENCY] = 1;
      return payload;
    });
  }

  function localeCurrency() {
    var locale = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    var region = "";

    try {
      region = new Intl.Locale(locale).region || "";
    } catch (error) {
      var match = locale.match(/[-_]([A-Za-z]{2})\b/);
      region = match ? match[1].toUpperCase() : "";
    }

    var euroRegions = "AD,AT,BE,HR,CY,EE,FI,FR,DE,GR,IE,IT,LV,LT,LU,MT,MC,ME,NL,PT,SM,SK,SI,ES,VA";
    if (euroRegions.split(",").indexOf(region) !== -1) return BASE_CURRENCY;

    var common = {
      US: "USD", GB: "GBP", CA: "CAD", AU: "AUD", NZ: "NZD",
      CH: "CHF", LI: "CHF", JP: "JPY", BR: "BRL", MX: "MXN",
      IN: "INR", SG: "SGD", HK: "HKD", CN: "CNY", KR: "KRW",
      ZA: "ZAR", AE: "AED", PL: "PLN", SE: "SEK", NO: "NOK",
      DK: "DKK", CZ: "CZK", RO: "RON", HU: "HUF", TR: "TRY"
    };
    return common[region] || BASE_CURRENCY;
  }

  function detectCurrency() {
    var override = queryCurrency() || savedCurrency();
    if (override) return Promise.resolve({ country: "", currency: override });

    return requestJson(COUNTRY_URL, {
      cache: "no-store",
      credentials: "omit",
      referrerPolicy: "no-referrer"
    }).then(function (payload) {
      var currencies = payload && payload.country && payload.country.currencies;
      var currency = currencies && currencies[0] && currencies[0].code;
      currency = currency && currency.toUpperCase();
      if (!isCurrencyCode(currency)) throw new Error("Country currency unavailable");
      return {
        country: (payload.countryCode || "").toUpperCase(),
        currency: currency
      };
    }).catch(function () {
      return { country: "", currency: localeCurrency() };
    });
  }

  function currentLocale() {
    var lang = document.documentElement.lang || "en";
    return lang === "pt" ? "pt-PT" : lang === "es" ? "es-ES" : "en-GB";
  }

  function formatPrice(eurAmount, options) {
    if (api.currency === "BRL") {
      var brlAmount = Number(eurAmount) * 6;
      try {
        return new Intl.NumberFormat("pt-BR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        }).format(brlAmount) + " BRL";
      } catch (error) {
        return brlAmount.toFixed(2).replace(".", ",") + " BRL";
      }
    }

    var amount = Number(eurAmount) * api.rate;
    var fractionDigits = options && options.fractionDigits || 0;
    var factor = Math.pow(10, fractionDigits);
    var rounded = Math.round(amount * factor) / factor;
    var approximate = api.currency !== BASE_CURRENCY && (!options || options.approximate !== false);
    var prefix = approximate ? "\u2248\u00a0" : "";
    var settings = {
      style: "currency",
      currency: api.currency,
      currencyDisplay: "narrowSymbol",
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits
    };

    if (Math.abs(rounded) >= 1000000) {
      settings.notation = "compact";
      settings.minimumFractionDigits = 0;
      settings.maximumFractionDigits = 1;
    }

    try {
      return prefix + new Intl.NumberFormat(currentLocale(), settings).format(rounded);
    } catch (error) {
      return prefix + api.currency + " " + rounded.toLocaleString();
    }
  }

  function shouldSkip(node) {
    var parent = node.parentElement;
    if (!parent) return true;
    return !!parent.closest("script,style,noscript,textarea,select,.currency-disclosure,.currency-controls,[data-currency-fixed]");
  }

  function convertPrice(_, prefixAmount, suffixAmount) {
    var amount = (prefixAmount || suffixAmount).replace(/[ \u00a0\u202f]/g, "");
    var decimal = amount.match(/[,.](\d{1,2})$/);
    if (decimal) {
      amount = amount.slice(0, -decimal[0].length).replace(/[,.]/g, "") + "." + decimal[1];
    } else {
      amount = amount.replace(/[,.]/g, "");
    }
    return formatPrice(Number(amount), { fractionDigits: decimal ? decimal[1].length : 0 });
  }

  function renderPrices() {
    if (!document.body) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;

    while ((node = walker.nextNode())) {
      if (shouldSkip(node)) continue;
      var source = priceSources.get(node);
      // Language changes replace text in place. Keep that new euro source, while
      // currency changes always convert from the source rather than a prior result.
      if (!source || node.nodeValue !== source.rendered) {
        if (node.nodeValue.indexOf("\u20ac") === -1) continue;
        source = { original: node.nodeValue, rendered: node.nodeValue };
        priceSources.set(node, source);
      }
      var rendered = api.currency === BASE_CURRENCY ? source.original : source.original.replace(PRICE_PATTERN, convertPrice);
      source.rendered = rendered;
      if (rendered !== node.nodeValue) {
        node.nodeValue = rendered;
        if (node.parentElement) node.parentElement.classList.add("currency-localized");
      }
    }
  }

  function pricingAnchor() {
    return document.querySelector(".pricing-hero .sub2, #pricing .sub, #plans .sub2, .build .sub2, .hero .tiny, .offer .tiny, .hero .proof-line, .claim .tiny");
  }

  function renderSelector() {
    if (!availableRates) return;
    var control = document.getElementById("currency-controls");
    if (!control) {
      var anchor = pricingAnchor();
      if (!anchor) return;
      control = document.createElement("label");
      control.id = "currency-controls";
      control.className = "currency-controls no-i18n";
      control.htmlFor = "display-currency";
      control.appendChild(document.createElement("span"));
      var select = document.createElement("select");
      select.id = "display-currency";
      select.name = "currency";
      select.addEventListener("change", function () {
        saveCurrency(select.value);
        try {
          var url = new URL(window.location.href);
          url.searchParams.set("currency", select.value);
          window.history.replaceState(window.history.state, "", url.href);
        } catch (error) { }
        applyState(availableRates, { country: api.country, currency: select.value });
      });
      control.appendChild(select);
      anchor.insertAdjacentElement("afterend", control);
    }
    var lang = (document.documentElement.lang || "en").slice(0, 2);
    control.firstElementChild.textContent = lang === "es" ? "Moneda" : lang === "pt" ? "Moeda" : "Display currency";
    var select = control.querySelector("select");
    var names = null;
    try { names = new Intl.DisplayNames([currentLocale()], { type: "currency" }); } catch (error) { }
    select.textContent = "";
    Object.keys(availableRates.rates).filter(function (code) {
      var rate = availableRates.rates[code];
      return isCurrencyCode(code) && typeof rate === "number" && isFinite(rate) && rate > 0;
    }).sort().forEach(function (code) {
      var option = document.createElement("option");
      option.value = code;
      option.textContent = names ? code + " \u2014 " + names.of(code) : code;
      select.appendChild(option);
    });
    select.value = api.currency;
  }

  function disclosureCopy() {
    var lang = (document.documentElement.lang || "en").slice(0, 2);
    if (lang === "es") {
      return "Precio estimado en " + api.currency + " con el tipo de cambio de esta semana. El importe local final se confirma al pagar.";
    }
    if (lang === "pt") {
      return "Preço estimado em " + api.currency + " com a taxa de câmbio desta semana. O valor local final é confirmado no pagamento.";
    }
    return "Estimated in " + api.currency + " using this week's reference rate. The final local amount is confirmed at checkout.";
  }

  function renderDisclosure() {
    var note = document.getElementById("currency-disclosure");
    if (api.currency === BASE_CURRENCY || api.currency === "BRL") {
      if (note) note.remove();
      return;
    }

    if (!note) {
      var anchor = document.getElementById("currency-controls") || pricingAnchor();
      if (!anchor) return;
      note = document.createElement("p");
      note.id = "currency-disclosure";
      note.className = "currency-disclosure no-i18n";
      note.setAttribute("role", "status");
      note.setAttribute("aria-live", "polite");
      anchor.insertAdjacentElement("afterend", note);
    }
    note.textContent = disclosureCopy();
  }

  function injectStyles() {
    var style = document.createElement("style");
    style.textContent =
      ".currency-localized{font-variant-numeric:tabular-nums}" +
      ".btn.currency-localized{white-space:normal;line-height:1.25;text-wrap:balance}" +
      ".pprice.currency-localized{font-size:clamp(1.75rem,4vw,2.75rem);overflow-wrap:anywhere}" +
      ".ph2-price.currency-localized{font-size:clamp(1.15rem,3vw,1.875rem);max-width:min(82vw,18rem);text-align:center}" +
      ".ph2-price.currency-localized small:first-child{margin-inline-end:.3em}" +
      ".stot.currency-localized{overflow-wrap:anywhere}" +
      ".plan-price{flex-wrap:wrap}" +
      ".plan-price .amount.currency-localized{font-size:clamp(1.75rem,3.5vw,2.5rem);max-width:100%;overflow-wrap:anywhere}" +
      ".plan-name.currency-localized,.pname.currency-localized{overflow-wrap:anywhere}" +
      ".currency-controls{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;max-width:100%;margin:18px auto 0;color:var(--ink,#23282c);font-size:14px}" +
      ".currency-controls select{font:inherit;font-size:16px;min-height:44px;width:17rem;max-width:100%;padding:8px 12px;border:1px solid var(--line,#e2e5e9);border-radius:8px;background:var(--bg,#fff);color:var(--ink,#23282c);cursor:pointer}" +
      ".currency-controls select:focus-visible{outline:3px solid var(--acc,#7c3aed);outline-offset:3px}" +
      ".currency-disclosure{max-width:62ch;margin:10px auto 0;color:var(--muted,#6f707a);font-size:12px;line-height:1.5;text-align:center}";
    document.head.appendChild(style);
  }

  function applyState(ratesPayload, locationPayload) {
    var currency = locationPayload.currency;
    var rate = ratesPayload.rates[currency];
    if (!isCurrencyCode(currency) || typeof rate !== "number" || !isFinite(rate) || rate <= 0) {
      currency = BASE_CURRENCY;
      rate = 1;
    }

    if (currency === "BRL") rate = 6;

    api.country = locationPayload.country || "";
    api.currency = currency;
    api.rate = rate;
    api.ratesDate = ratesPayload.ratesDate || "";
    document.documentElement.setAttribute("data-currency", currency);

    renderPrices();
    renderSelector();
    renderDisclosure();
    try {
      window.dispatchEvent(new CustomEvent("elvcurrency", { detail: {
        country: api.country,
        currency: api.currency,
        rate: api.rate,
        ratesDate: api.ratesDate
      } }));
    } catch (error) { }
  }

  function init() {
    if (!window.fetch || !window.Intl) return;
    injectStyles();
    Promise.all([loadRates(), detectCurrency()]).then(function (results) {
      availableRates = results[0];
      applyState(results[0], results[1]);
      if (queryCurrency() === api.currency) saveCurrency(api.currency);
    }).catch(function () {
      document.documentElement.setAttribute("data-currency", BASE_CURRENCY);
    });
    window.addEventListener("elvlang", function () {
      window.setTimeout(function () {
        renderPrices();
        renderSelector();
        renderDisclosure();
      }, 0);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
