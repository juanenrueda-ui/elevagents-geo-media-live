/* Demo booking card. Intercepts every "Book a demo" and every WhatsApp click, asks for name and
   company first, then shows a handoff notice inside the same card before the founding team's
   calendar or WhatsApp opens in a new tab. A floating WhatsApp button stays in the bottom-right
   corner of every page. Language follows the page URL, details are remembered. */
(function(){
  "use strict";
  var CAL = "calendar.google.com/calendar/appointments";
  var WA_NUM = "34662914464";
  var WA_BASE = "https://wa.me/" + WA_NUM;
  var KEY = "elv.demo.details";
  var DETAILS_MAX_AGE = 30 * 24 * 60 * 60 * 1000;

  var T = {
    en:{
      eyebrow:"Book a demo", title:"Before we connect you",
      sub:"Two quick fields so the founding team knows who they are meeting.",
      name:"Your name", namePh:"Davide Rossi",
      company:"Company", companyPh:"Acme Studio",
      cont:"Continue", privacy:"Saved in this browser for 30 days. If you request a live call, we send these details to our team.", privacyLink:"Privacy Policy",
      errName:"Please tell us your name.", errCompany:"Please tell us your company.",
      calTitle:"You're about to be directed to the founding team's calendar",
      calSub:"Pick the slot that works for you. We'll already have your details in hand.",
      calBtn:"Open the calendar",
      nowOr:"or", nowBtn:"Speak now with a specialist", nowHint:"Live, today until 22:00",
      waitTitle:"Calling a specialist", waitSub:"Hold on, we've just pinged the founding team. Give us up to 2 minutes.",
      okTitle:"A specialist is joining", okSub:"Jump into the video call, they're on their way.", okBtn:"Join Google Meet",
      noTitle:"Nobody could join right now", noSub:"Sorry for the wait. Pick a time in the calendar and we'll be there.",
      errSub:"We couldn't reach the team right now. Pick a time in the calendar instead.", cancel:"Cancel",
      waTitle:"You're about to be directed to the founding team's WhatsApp",
      waSub:"Your message is ready to send. We'll reply from there.",
      waBtn:"Open WhatsApp",
      handNote:"Opens in a new tab.",
      edit:"Edit my details", close:"Close", fab:"WhatsApp",
      msg:"Hi Juan, my name is {n} from {c}. I would like to know more about Elevate."
    },
    es:{
      eyebrow:"Reserva una demo", title:"Antes de conectarte",
      sub:"Dos campos rápidos para que el equipo fundador sepa con quién habla.",
      name:"Tu nombre", namePh:"Davide Rossi",
      company:"Empresa", companyPh:"Acme Studio",
      cont:"Continuar", privacy:"Se guarda en este navegador durante 30 días. Si solicitas una llamada en directo, enviamos estos datos a nuestro equipo.", privacyLink:"Política de privacidad",
      errName:"Dinos tu nombre, por favor.", errCompany:"Dinos tu empresa, por favor.",
      calTitle:"Vas a ser dirigido al calendario del equipo fundador",
      calSub:"Elige el horario que te venga bien. Ya tendremos tus datos listos.",
      calBtn:"Abrir el calendario",
      nowOr:"o", nowBtn:"Hablar ahora con un especialista", nowHint:"En directo, hoy hasta las 22:00",
      waitTitle:"Llamando a un especialista", waitSub:"Un momento, ya hemos avisado al equipo fundador. Danos hasta 2 minutos.",
      okTitle:"Un especialista se está uniendo", okSub:"Entra en la videollamada, ya va de camino.", okBtn:"Entrar en Google Meet",
      noTitle:"Nadie ha podido unirse ahora", noSub:"Perdona la espera. Elige un horario en el calendario y allí estaremos.",
      errSub:"No hemos podido avisar al equipo ahora. Elige un horario en el calendario.", cancel:"Cancelar",
      waTitle:"Vas a ser dirigido al WhatsApp del equipo fundador",
      waSub:"Tu mensaje ya está escrito, solo tienes que enviarlo. Te respondemos desde ahí.",
      waBtn:"Abrir WhatsApp",
      handNote:"Se abre en una pestaña nueva.",
      edit:"Editar mis datos", close:"Cerrar", fab:"WhatsApp",
      msg:"Hola Juan, me llamo {n} de {c}. Me gustaría saber más sobre Elevate."
    },
    pt:{
      eyebrow:"Agende uma demo", title:"Antes de conectar você",
      sub:"Dois campos rápidos para que a equipe fundadora saiba com quem vai falar.",
      name:"Seu nome", namePh:"Davide Rossi",
      company:"Empresa", companyPh:"Acme Studio",
      cont:"Continuar", privacy:"Guardado neste navegador durante 30 dias. Se pedir uma chamada ao vivo, enviamos estes dados à nossa equipa.", privacyLink:"Política de privacidade",
      errName:"Diga o seu nome, por favor.", errCompany:"Diga a sua empresa, por favor.",
      calTitle:"Você vai ser encaminhado ao calendário da equipe fundadora",
      calSub:"Escolha o horário que funcionar melhor. Já teremos os seus dados.",
      calBtn:"Abrir o calendário",
      nowOr:"ou", nowBtn:"Falar agora com um especialista", nowHint:"Ao vivo, hoje até às 22:00",
      waitTitle:"Chamando um especialista", waitSub:"Um momento, já avisamos a equipe fundadora. Dê-nos até 2 minutos.",
      okTitle:"Um especialista está entrando", okSub:"Entre na videochamada, ele já está a caminho.", okBtn:"Entrar no Google Meet",
      noTitle:"Ninguém conseguiu entrar agora", noSub:"Desculpe a espera. Escolha um horário no calendário e estaremos lá.",
      errSub:"Não conseguimos avisar a equipe agora. Escolha um horário no calendário.", cancel:"Cancelar",
      waTitle:"Você vai ser encaminhado ao WhatsApp da equipe fundadora",
      waSub:"A sua mensagem já está pronta, é só enviar. Respondemos de lá.",
      waBtn:"Abrir WhatsApp",
      handNote:"Abre em uma nova aba.",
      edit:"Editar os meus dados", close:"Fechar", fab:"WhatsApp",
      msg:"Olá Juan, meu nome é {n} da {c}. Gostaria de saber mais sobre a Elevate."
    }
  };

  function lang(){
    var p = location.pathname;
    if (p.indexOf("/es") === 0) return "es";
    if (p.indexOf("/pt") === 0) return "pt";
    try { if (window.ELV && window.ELV.lang && T[window.ELV.lang] && window.ELV.lang !== "en") return window.ELV.lang; } catch(e){}
    try { var s = localStorage.getItem("elv_lang"); if (s && T[s]) return s; } catch(e){}
    var n = (navigator.language || "en").slice(0,2).toLowerCase();
    return T[n] ? n : "en";
  }
  var L = T[lang()] || T.en;

  var ICON_CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M3 10h18M8 3v4M16 3v4"></path><path d="M8 15h3"></path></svg>';
  var ICON_CAM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="6" width="13" height="12" rx="3"></rect><path d="M15.5 10.5l6-3.5v10l-6-3.5"></path></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"></path></svg>';
  var ICON_AR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"></path></svg>';
  var ICON_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.84 9.84 0 0 0-8.46 14.86L2 22l5.28-1.55A9.96 9.96 0 1 0 12.04 2Zm0 17.9a8.05 8.05 0 0 1-4.1-1.12l-.3-.18-3.13.92.94-3.05-.2-.31a7.98 7.98 0 1 1 6.79 3.74Zm4.4-6c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2a7.3 7.3 0 0 1-1.34-1.67c-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>';

  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){
    return (c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;"); }); }

  var root = document.createElement("div");
  root.className = "elvd";
  root.setAttribute("role","dialog");
  root.setAttribute("aria-modal","true");
  root.setAttribute("aria-label", L.eyebrow);
  root.innerHTML =
    '<button class="elvd-bg" tabindex="-1" aria-hidden="true"></button>' +
    '<div class="elvd-card" data-step="1">' +
      '<button class="elvd-x" type="button" aria-label="' + esc(L.close) + '">' + ICON_X + '</button>' +
      '<div class="elvd-av" aria-hidden="true"><img src="/__l5e/assets-v1/feb1ace2-657f-429a-9355-53b6f478471b/patrona-avatar.webp" alt=""></div>' +
      '<div class="elvd-dots" aria-hidden="true"><i class="on"></i><i></i></div>' +
      '<div class="elvd-s1">' +
        '<div class="elvd-eyebrow">' + esc(L.eyebrow) + '</div>' +
        '<h2 class="elvd-h">' + esc(L.title) + '</h2>' +
        '<p class="elvd-p">' + esc(L.sub) + '</p>' +
        '<div class="elvd-field" data-f="name"><label for="elvd-name">' + esc(L.name) + '</label>' +
          '<input id="elvd-name" type="text" autocomplete="name" spellcheck="false" placeholder="' + esc(L.namePh) + '">' +
          '<div class="elvd-err">' + esc(L.errName) + '</div></div>' +
        '<div class="elvd-field" data-f="company"><label for="elvd-company">' + esc(L.company) + '</label>' +
          '<input id="elvd-company" type="text" autocomplete="organization" spellcheck="false" placeholder="' + esc(L.companyPh) + '">' +
          '<div class="elvd-err">' + esc(L.errCompany) + '</div></div>' +
        '<button class="elvd-btn" type="button" data-go style="margin-top:20px">' + esc(L.cont) + '</button>' +
        '<div class="elvd-note">' + esc(L.privacy) + ' <a href="/privacy-policy/">' + esc(L.privacyLink) + '</a></div>' +
      '</div>' +
      '<div class="elvd-s2" hidden>' +
        '<div class="elvd-badge" data-badge>' + ICON_CAL + '</div>' +
        '<h2 class="elvd-h" data-h2></h2>' +
        '<p class="elvd-p" data-p2></p>' +
        '<div class="elvd-who"><span></span><button class="elvd-link" type="button">' + esc(L.edit) + '</button></div>' +
        '<a class="elvd-btn" data-cal target="_blank" rel="noopener noreferrer" style="margin-top:20px"></a>' +
        '<div class="elvd-note">' + esc(L.handNote) + '</div>' +
        '<div class="elvd-now" data-nowwrap hidden><div class="elvd-or"><span>' + esc(L.nowOr) + '</span></div>' +
          '<button class="elvd-btn elvd-btn-soft" type="button" data-now><i class="elvd-live"></i><span>' + esc(L.nowBtn) + '</span></button>' +
          '<div class="elvd-note">' + esc(L.nowHint) + '</div></div>' +
      '</div>' +
      '<div class="elvd-s3" hidden>' +
        '<div class="elvd-ring" data-ring><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"></circle><circle class="elvd-ring-p" cx="32" cy="32" r="28"></circle></svg><b data-clock>2:00</b></div>' +
        '<h2 class="elvd-h" data-h3></h2>' +
        '<p class="elvd-p" data-p3></p>' +
        '<a class="elvd-btn" data-out target="_blank" rel="noopener noreferrer" style="margin-top:20px" hidden></a>' +
        '<button class="elvd-link" type="button" data-cancel style="margin-top:14px">' + esc(L.cancel) + '</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(root);
  window.addEventListener("elvlang", function(ev){
    var NL = T[ev.detail]; if (!NL || NL === L) return;
    var old = L; L = NL;
    var w = document.createTreeWalker(root, 4), n;
    while ((n = w.nextNode())) { for (var k in old) { if (typeof old[k] === "string" && n.nodeValue === old[k] && typeof NL[k] === "string") { n.nodeValue = NL[k]; break; } } }
    root.querySelectorAll("input[placeholder]").forEach(function(i){ for (var k in old) if (i.placeholder === old[k] && NL[k]) i.placeholder = NL[k]; });
    try { fab.setAttribute("aria-label", L.fab); } catch(e){}
  });

  // Floating WhatsApp button, bottom-right, always present.
  var fab = document.createElement("a");
  fab.className = "elvd-fab";
  fab.href = WA_BASE;
  fab.target = "_blank";
  fab.rel = "noopener noreferrer";
  fab.setAttribute("aria-label", L.fab);
  fab.title = L.fab;
  fab.innerHTML = ICON_WA;
  document.body.appendChild(fab);

  // Bottom safe-area inset in px, re-read on every resize or rotation; the right inset is applied in the stylesheet.
  var safeProbe = document.createElement("div");
  safeProbe.setAttribute("aria-hidden", "true");
  safeProbe.style.cssText =
    "position:fixed;bottom:0;left:0;width:0;height:0;visibility:hidden;pointer-events:none;" +
    "padding-bottom:env(safe-area-inset-bottom,0px)";
  document.body.appendChild(safeProbe);
  var SAFE = 0;
  function readSafe() {
    SAFE = parseFloat(getComputedStyle(safeProbe).paddingBottom) || 0;
  }
  readSafe();

  function bannerGap(){
    var b = document.getElementById("elv-consent");
    var bar = b && b.querySelector ? b.querySelector(".elv-c-bar") : null;
    if (!bar) return 0;
    var r = bar.getBoundingClientRect();
    if (r.height <= 0) return 0;
    return Math.max(0, window.innerHeight - r.top) + 12;
  }

  function setStyle(el, prop, v){ if (el.style[prop] !== v) el.style[prop] = v; }

  function layout(){
    var g = bannerGap();
    var base = (window.innerWidth <= 480 ? 14 : 18) + SAFE;
    var bottom = Math.max(base, g);
    setStyle(fab, "bottom", bottom + "px");
    // The page ending has its own WhatsApp link, so step aside instead of covering its links or wordmark.
    // From 1240px up the button sits in the margin outside the ending's content and can stay.
    var end = document.querySelector("footer .end-foot, footer .end-mark");
    var foot = end && end.closest ? end.closest("footer") : null;
    var away = false;
    if (foot && window.innerWidth < 1240) {
      var fabTop = window.innerHeight - bottom - fab.offsetHeight;
      away = foot.getBoundingClientRect().top < fabTop + fab.offsetHeight + 8;
    }
    if (away !== fab.classList.contains("elvd-fab-away")) {
      fab.classList.toggle("elvd-fab-away", away);
      if (away) fab.setAttribute("tabindex", "-1");
      else fab.removeAttribute("tabindex");
    }
    if (g) {
      setStyle(root, "bottom", g + "px");
      var h = root.clientHeight - 20;
      if (h > 0) setStyle(card, "maxHeight", h + "px");
    } else {
      setStyle(root, "bottom", "");
      setStyle(card, "maxHeight", "");
    }
  }

  var card = root.querySelector(".elvd-card");
  var s1 = root.querySelector(".elvd-s1");
  var s2 = root.querySelector(".elvd-s2");
  var s3 = root.querySelector(".elvd-s3");
  var nowWrap = root.querySelector("[data-nowwrap]");
  var ring = root.querySelector("[data-ring]");
  var clock = root.querySelector("[data-clock]");
  var h3 = root.querySelector("[data-h3]");
  var p3 = root.querySelector("[data-p3]");
  var outA = root.querySelector("[data-out]");
  var cancelB = root.querySelector("[data-cancel]");
  var dots = root.querySelectorAll(".elvd-dots i");
  var nameI = root.querySelector("#elvd-name");
  var compI = root.querySelector("#elvd-company");
  var whoS = root.querySelector(".elvd-who span");
  var calA = root.querySelector("[data-cal]");
  var badge = root.querySelector("[data-badge]");
  var h2 = root.querySelector("[data-h2]");
  var p2 = root.querySelector("[data-p2]");
  var target = "";
  var kind = "cal";
  var lastFocus = null;

  layout();
  function relayout() {
    readSafe();
    layout();
  }
  window.addEventListener("resize", relayout);
  window.addEventListener("orientationchange", relayout);
  window.addEventListener("scroll", layout, true);

  // The banner's size settles after fonts and styles land, so watch its box, not just the DOM.
  var ro = window.ResizeObserver ? new ResizeObserver(function(){ layout(); }) : null;
  var roBar = null;
  function watch(){
    var b = document.getElementById("elv-consent");
    var bar = b && b.querySelector ? b.querySelector(".elv-c-bar") : null;
    if (bar !== roBar) {
      if (ro) { if (roBar) ro.unobserve(roBar); if (bar) ro.observe(bar); }
      roBar = bar;
    }
    layout();
  }
  if (window.MutationObserver) {
    new MutationObserver(watch).observe(document.body, { childList:true, subtree:true });
  }
  watch();
  try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(watch); } catch(e){}
  window.addEventListener("load", watch);
  setTimeout(watch, 250); setTimeout(watch, 900); setTimeout(watch, 2000);

  function load(){
    try {
      var d = JSON.parse(localStorage.getItem(KEY) || "{}") || {};
      if (!d.savedAt || Date.now() - d.savedAt > DETAILS_MAX_AGE) {
        localStorage.removeItem(KEY);
        return {};
      }
      return d;
    } catch(e){ return {}; }
  }
  function save(o){
    try {
      o.savedAt = Date.now();
      localStorage.setItem(KEY, JSON.stringify(o));
    } catch(e){}
  }

  function step(n){
    card.setAttribute("data-step", String(n));
    s1.hidden = n !== 1;
    s2.hidden = n !== 2;
    s3.hidden = n !== 3;
    dots[0].className = n === 1 ? "on" : "";
    dots[1].className = n >= 2 ? "on" : "";
    if (n === 2) { var b = root.querySelector(".elvd-btn"); if (b) b.focus({ preventScroll:true }); }
  }

  function lock(on){
    var h = document.documentElement;
    if (on) {
      h.style.overflow = "hidden";
      try { if (window.lenis && window.lenis.stop) window.lenis.stop(); } catch(e){}
    } else {
      h.style.overflow = "";
      try { if (window.lenis && window.lenis.start) window.lenis.start(); } catch(e){}
    }
  }

  function open(url, k){
    target = url; kind = k;
    var d = load();
    if (!nameI.value) nameI.value = d.name || "";
    if (!compI.value) compI.value = d.company || "";
    lastFocus = document.activeElement;
    step(1);
    root.classList.add("elvd-open");
    layout();
    lock(true);
    requestAnimationFrame(function(){ root.classList.add("elvd-in"); });
    setTimeout(function(){ (nameI.value ? compI : nameI).focus({ preventScroll:true }); }, 60);
  }

  function close(){
    stopWait();
    root.classList.remove("elvd-in");
    lock(false);
    setTimeout(function(){ root.classList.remove("elvd-open"); step(1); }, 260);
    try { if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll:true }); } catch(e){}
  }

  function bad(field, on){
    var el = root.querySelector('[data-f="' + field + '"]');
    el.classList[on ? "add" : "remove"]("elvd-bad");
  }

  function next(){
    var n = nameI.value.trim(), c = compI.value.trim();
    bad("name", n.length < 2);
    bad("company", c.length < 1);
    if (n.length < 2) { nameI.focus(); return; }
    if (c.length < 1) { compI.focus(); return; }
    save({ name:n, company:c });
    whoS.innerHTML = esc(n) + ' <i>·</i> ' + esc(c);
    if (kind === "wa") {
      var msg = (L.msg || "{n} {c}").replace("{n}", n).replace("{c}", c);
      calA.href = WA_BASE + "?text=" + encodeURIComponent(msg);
      calA.className = "elvd-btn elvd-btn-wa";
      badge.className = "elvd-badge elvd-badge-wa";
      badge.innerHTML = ICON_WA;
      h2.textContent = L.waTitle;
      p2.textContent = L.waSub;
      calA.innerHTML = ICON_WA + '<span>' + esc(L.waBtn) + '</span>' + ICON_AR;
    } else {
      calA.href = target;
      calA.className = "elvd-btn";
      badge.className = "elvd-badge";
      badge.innerHTML = ICON_CAL;
      h2.textContent = L.calTitle;
      p2.textContent = L.calSub;
      calA.innerHTML = ICON_CAL + '<span>' + esc(L.calBtn) + '</span>' + ICON_AR;
    }
    nowWrap.hidden = !(kind === "cal" && liveOpen());
    step(2);
  }


  // ---- Speak now with a specialist (live call, 09:00-22:00 Madrid) ----
  var WAIT = 120000, poll = null, tick = null, reqId = null, waitStart = 0, settled = false;
  function liveOpen(){
    try {
      var h = Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Madrid",hour:"2-digit",hour12:false}).format(new Date())) % 24;
      return h >= 9 && h < 22;
    } catch(e){ return false; }
  }
  function stopWait(){ clearInterval(poll); clearInterval(tick); poll = tick = null; reqId = null; }
  function showOut(href, label, cls, icon){
    outA.href = href; outA.className = "elvd-btn" + (cls ? " " + cls : "");
    outA.innerHTML = icon + '<span>' + esc(label) + '</span>' + ICON_AR; outA.hidden = false;
    cancelB.hidden = true; ring.classList.add("elvd-ring-done");
    setTimeout(function(){ try { outA.focus({ preventScroll:true }); } catch(e){} }, 40);
  }
  function toCalendar(sub){
    if (settled) return; settled = true; stopWait();
    h3.textContent = L.noTitle; p3.textContent = sub || L.noSub;
    ring.classList.add("elvd-ring-no");
    showOut(target, L.calBtn, "", ICON_CAL);
  }
  function toMeet(url){
    if (settled) return; settled = true; stopWait();
    h3.textContent = L.okTitle; p3.textContent = L.okSub;
    ring.classList.add("elvd-ring-ok"); clock.textContent = "";
    showOut(url, L.okBtn, "elvd-btn-meet", ICON_CAM);
  }
  function startWait(){
    var d = load(); settled = false;
    h3.textContent = L.waitTitle; p3.textContent = L.waitSub;
    outA.hidden = true; cancelB.hidden = false;
    ring.className = "elvd-ring"; ring.style.setProperty("--p", "0");
    clock.textContent = "2:00";
    step(3);
    waitStart = Date.now();
    tick = setInterval(function(){
      var left = Math.max(0, WAIT - (Date.now() - waitStart));
      var sec = Math.ceil(left / 1000);
      clock.textContent = Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2);
      ring.style.setProperty("--p", String(1 - left / WAIT));
      if (left <= 0 && !reqId) toCalendar();
    }, 250);
    fetch("/api/public/talk-now/request", { method:"POST", headers:{ "content-type":"application/json" },
      body: JSON.stringify({ name:d.name, company:d.company, lang:lang(), page:location.pathname }) })
      .then(function(r){ return r.json().then(function(j){ return { ok:r.ok, j:j }; }); })
      .then(function(res){
        if (settled) return;
        if (!res.ok || !res.j.id) { toCalendar(L.errSub); return; }
        reqId = res.j.id;
        var id = reqId;
        poll = setInterval(function(){
          fetch("/api/public/talk-now/status?id=" + encodeURIComponent(id), { cache:"no-store" })
            .then(function(r){ return r.json(); })
            .then(function(j){
              if (settled || reqId !== id) return;
              if (j.status === "accepted" && j.meet) toMeet(j.meet);
              else if (j.status === "expired" || j.status === "failed") toCalendar();
            }).catch(function(){});
        }, 3000);
      })
      .catch(function(){ toCalendar(L.errSub); });
  }

  root.addEventListener("click", function(e){
    var t = e.target;
    if (t.closest && t.closest("[data-go]")) { next(); return; }
    if (t.closest && t.closest(".elvd-x")) { close(); return; }
    if (t.closest && t.closest(".elvd-link")) { step(1); setTimeout(function(){ nameI.focus(); }, 40); return; }
    if (t.closest && t.closest(".elvd-bg")) { close(); return; }
    if (t.closest && t.closest("[data-cal]")) { setTimeout(close, 120); return; }
    if (t.closest && t.closest("[data-now]")) { startWait(); return; }
    if (t.closest && t.closest("[data-cancel]")) { stopWait(); step(2); return; }
    if (t.closest && t.closest("[data-out]")) { setTimeout(close, 120); return; }
  });

  [nameI, compI].forEach(function(inp){
    inp.addEventListener("input", function(){ bad(inp === nameI ? "name" : "company", false); });
    inp.addEventListener("keydown", function(e){ if (e.key === "Enter") { e.preventDefault(); next(); } });
  });

  document.addEventListener("keydown", function(e){
    if (!root.classList.contains("elvd-open")) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key === "Tab") {
      var f = card.querySelectorAll('button,input,a[href]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  function isWa(href){ return href.indexOf("wa.me") > -1 || href.indexOf("api.whatsapp.com") > -1; }

  document.addEventListener("click", function(e){
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    if (root.contains(a)) return;
    var href = a.getAttribute("href") || "";
    if (isWa(href)) { e.preventDefault(); e.stopPropagation(); open(WA_BASE, "wa"); return; }
    if (href.indexOf(CAL) === -1) return;
    e.preventDefault();
    e.stopPropagation();
    open(a.href, "cal");
  }, true);
})();

/* Sliding pill for segmented switches (styled in tactile.css) */
(function(){
  var SEL='.hub-toggle,.modes-tabs,.lang-switch';
  function on(t){return t.querySelector('button[aria-pressed="true"],button[aria-selected="true"],button.on')}
  function place(t){var b=on(t);if(!b||!b.offsetWidth){t.style.setProperty('--pill-o','0');return}
    t.style.setProperty('--pill-x',b.offsetLeft+'px');t.style.setProperty('--pill-w',b.offsetWidth+'px');
    t.style.setProperty('--pill-y',b.offsetTop+'px');t.style.setProperty('--pill-h',b.offsetHeight+'px');t.style.setProperty('--pill-o','1')}
  function init(){document.querySelectorAll(SEL).forEach(function(t){
    if(t.__pill)return;t.__pill=1;t.classList.add('tk-still');place(t);
    requestAnimationFrame(function(){requestAnimationFrame(function(){t.classList.remove('tk-still')})});
    new MutationObserver(function(){place(t)}).observe(t,{subtree:true,attributes:true,attributeFilter:['class','aria-pressed','aria-selected']});
    if(window.ResizeObserver)new ResizeObserver(function(){place(t)}).observe(t);
  })}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  window.addEventListener('load',init);if(document.fonts)document.fonts.ready.then(function(){document.querySelectorAll(SEL).forEach(place)});
})();
