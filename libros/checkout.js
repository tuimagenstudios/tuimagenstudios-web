(function () {
  "use strict";

  const CHECKOUT_ENDPOINT = "https://api.tuimagenstudios.com/api/checkout";

  function setButtonState(button, busy) {
    if (!button.dataset.originalLabel) {
      button.dataset.originalLabel = button.textContent;
    }
    button.disabled = busy;
    button.setAttribute("aria-busy", busy ? "true" : "false");
    button.style.pointerEvents = busy ? "none" : "";
    button.textContent = busy ? "Preparando pago…" : button.dataset.originalLabel;
  }

  async function startCheckout(event) {
    event.preventDefault();
    const button = event.currentTarget;
    const productId = button.dataset.productId;
    if (!productId || button.disabled) return;

    const acepta = document.getElementById("ti-acepta-compra");
    const privacidad = document.getElementById("ti-acepta-privacidad");
    if (acepta && privacidad && (!acepta.checked || !privacidad.checked)) {
      const caja = document.getElementById("ti-compra-legal");
      caja.classList.add("falta");
      caja.scrollIntoView({ behavior: "smooth", block: "center" });
      (acepta.checked ? privacidad : acepta).focus();
      return;
    }

    setButtonState(button, true);

    try {
      const response = await fetch(CHECKOUT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId })
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.checkoutUrl) {
        throw new Error(data.error || "No se recibió el enlace de pago");
      }
      window.location.assign(data.checkoutUrl);
    } catch (error) {
      console.error("checkout_error", error);
      setButtonState(button, false);
      window.alert("No pudimos iniciar el pago. Intentá nuevamente en unos segundos.");
    }
  }

  function agregarAvisoLegal() {
    const primero = document.querySelector("[data-product-id]");
    if (!primero || document.getElementById("ti-compra-legal")) return;
    const estilo = document.createElement("style");
    estilo.textContent = "#ti-compra-legal{margin:18px 0;padding:14px 16px;border:1px solid rgba(0,224,255,.35);border-radius:12px;background:rgba(9,22,52,.72);font:14px/1.5 Arial,Helvetica,sans-serif;color:#d9e4f2;max-width:640px}" +
      "#ti-compra-legal.falta{border-color:#ff6b6b;box-shadow:0 0 0 2px rgba(255,107,107,.35)}" +
      "#ti-compra-legal label{display:flex;gap:10px;align-items:flex-start;margin:6px 0;cursor:pointer}" +
      "#ti-compra-legal input{width:20px;height:20px;flex:0 0 20px;margin-top:1px}#ti-compra-legal a{color:#00e0ff}" +
      "#ti-compra-legal p{margin:0 0 8px;font-size:13px;color:#9ab0cd}";
    document.head.appendChild(estilo);
    const caja = document.createElement("div");
    caja.id = "ti-compra-legal";
    caja.innerHTML =
      '<p>Antes de pagar:</p>' +
      '<label><input type="checkbox" id="ti-acepta-compra"><span>Acepto los <a href="/terminos.html" target="_blank" rel="noopener">Términos y condiciones</a> y sé que, al ser un libro digital, <strong>una vez descargado no tiene arrepentimiento</strong> (art. 1116 del Código Civil y Comercial). Antes de descargarlo puedo arrepentirme dentro de los 10 días: <a href="/reembolsos.html" target="_blank" rel="noopener">ver cómo</a>.</span></label>' +
      '<label><input type="checkbox" id="ti-acepta-privacidad"><span>Acepto la <a href="/privacidad.html" target="_blank" rel="noopener">Política de privacidad</a>.</span></label>';
    caja.addEventListener("change", () => caja.classList.remove("falta"));
    const contenedor = primero.closest(".actions, .card-bottom, .card") || primero.parentElement;
    contenedor.parentNode.insertBefore(caja, contenedor.nextSibling);
  }
  agregarAvisoLegal();

  document.querySelectorAll("[data-product-id]").forEach((button) => {
    button.addEventListener("click", startCheckout);
  });
})();
