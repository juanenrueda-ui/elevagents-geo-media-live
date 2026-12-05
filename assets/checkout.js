(function () {
    var path = location.pathname;
  var lang = /^\/es(\/|$)/.test(path) ? "es" : /^\/pt(\/|$)/.test(path) ? "pt" : "en";
  var T = {
    en: { eye: "Agency plan", h: "How many clients do you manage?", unit: "client accounts", per: "per month", vat: "VAT not included", go: "Continue to secure payment", wait: "Opening checkout…", fine: "Secure payment by Stripe. Cancel any time.", err: "Something went wrong, please try again.", ok: "Payment received. Welcome to ElevAgents!", close: "Close", minus: "Fewer clients", plus: "More clients" },
    es: { eye: "Plan agencia", h: "¿Cuántos clientes gestionas?", unit: "cuentas de clientes", per: "al mes", vat: "IVA no incluido", go: "Continuar al pago seguro", wait: "Abriendo el pago…", fine: "Pago seguro con Stripe. Cancela cuando quieras.", err: "Algo salió mal, inténtalo de nuevo.", ok: "Pago recibido. ¡Bienvenido a ElevAgents!", close: "Cerrar", minus: "Menos clientes", plus: "Más clientes" },
    pt: { eye: "Plano agência", h: "Quantos clientes você gerencia?", unit: "contas de clientes", per: "por mês", vat: "IVA não incluído", go: "Continuar para o pagamento seguro", wait: "Abrindo o pagamento…", fine: "Pagamento seguro pela Stripe. Cancele quando quiser.", err: "Algo deu errado, tente novamente.", ok: "Pagamento recebido. Bem-vindo à ElevAgents!", close: "Fechar", minus: "Menos clientes", plus: "Mais clientes" }
  }[lang];
  var fmt = function (n) { return "€" + n.toLocaleString(lang === "en" ? "en-GB" : lang === "es" ? "es-ES" : "pt-PT"); };

  function checkout(plan, clients, btn, errEl) {
    if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = T.wait; }
    return fetch("/api/public/checkout", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ plan: plan, clients: clients, lang: lang, back: path, currency: (window.ELVCurrency && window.ELVCurrency.currency) || "EUR" })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d.url) { location.href = d.url; return; }
      throw new Error(d.error || T.err);
    }).catch(function (e) {
      if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label; }
      if (errEl) errEl.textContent = e.message || T.err; else alert(e.message || T.err);
    });
  }

  function openAgency() {
    var l = document.createElement("a");
    l.href = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2lK3qOqilkWyy1ayJS7MS1LJmXaAESUOcX4qjp7MZ3jhHoeH0QVidbvoEQ75mukOQHjx9ohNOt";
    l.target = "_blank"; l.rel = "noopener noreferrer"; l.hidden = true;
    document.body.appendChild(l); l.click(); l.remove();
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-checkout]");
    if (!a) return;
    e.preventDefault(); e.stopPropagation();
    if (a.getAttribute("data-checkout") === "agency") openAgency();
    else checkout("business", 1, a, null);
  }, true);

  if (/[?&]checkout=success/.test(location.search)) {
    var t = document.createElement("div"); t.className = "elvc-ok"; t.textContent = T.ok;
    document.addEventListener("DOMContentLoaded", function () { document.body.appendChild(t); setTimeout(function () { t.remove(); }, 6000); });
  }
})();
