/* Tuimagenstudio · aviso de cookies y línea legal del pie.
   Clarity solo se carga si la persona acepta. La elección se guarda en el navegador. */
(function () {
  "use strict";
  var KEY = "ti_cookies_v1";
  var CLARITY_ID = "wqgq0f1nj1";

  function leer() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function cargarClarity() {
    if (window.clarity && window.clarity.cargado) return;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_ID);
    window.clarity("consent");
    window.clarity.cargado = true;
  }

  var css = "#ti-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:560px;margin:0 auto;background:#0b1633;color:#f2f8ff;border:1px solid rgba(0,224,255,.35);border-radius:14px;padding:16px;font:14px/1.5 Arial,Helvetica,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.5)}" +
    "#ti-cookies p{margin:0 0 12px}#ti-cookies a{color:#00e0ff}" +
    "#ti-cookies .b{display:flex;gap:10px;flex-wrap:wrap}#ti-cookies button{flex:1 1 140px;min-height:44px;border-radius:8px;font:700 14px Arial,Helvetica,sans-serif;cursor:pointer;border:2px solid #00e0ff}" +
    "#ti-cookies .si{background:#00e0ff;color:#02101f}#ti-cookies .no{background:transparent;color:#00e0ff}" +
    ".ti-legal{display:block;margin-top:10px;font-size:12px;line-height:1.6;color:#9ab0cd;text-align:center}.ti-legal a{color:#9ab0cd;text-decoration:underline;margin:0 4px}.ti-legal button{background:none;border:0;color:#9ab0cd;text-decoration:underline;font:inherit;cursor:pointer;padding:0;margin:0 4px}";

  function estilos() {
    if (document.getElementById("ti-legal-css")) return;
    var s = document.createElement("style"); s.id = "ti-legal-css"; s.textContent = css;
    document.head.appendChild(s);
  }

  function mostrarAviso() {
    estilos();
    var viejo = document.getElementById("ti-cookies"); if (viejo) viejo.remove();
    var d = document.createElement("div");
    d.id = "ti-cookies"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Aviso de cookies");
    d.innerHTML = '<p>Usamos <strong>Microsoft Clarity</strong> para ver cómo se usa la web y mejorarla. Usa cookies y solo se activa si aceptás. <a href="/privacidad.html">Más información</a></p>' +
      '<div class="b"><button type="button" class="no">Rechazar</button><button type="button" class="si">Aceptar</button></div>';
    d.querySelector(".si").addEventListener("click", function () { guardar("si"); d.remove(); cargarClarity(); });
    d.querySelector(".no").addEventListener("click", function () {
      var antes = leer(); guardar("no"); d.remove();
      if (antes === "si") location.reload();
    });
    document.body.appendChild(d);
  }
  window.tiConfigurarCookies = mostrarAviso;

  function lineaLegal() {
    if (document.querySelector(".ti-legal")) return;
    estilos();
    var pie = document.querySelector("footer") || document.body;
    var s = document.createElement("small");
    s.className = "ti-legal";
    s.innerHTML = "© Derechos reservados · TuimagenStudio · COFREP<br>Responsable: Natalia Valeria García · " +
      '<a href="mailto:tuimagenstudio@gmail.com">tuimagenstudio@gmail.com</a><br>' +
      '<a href="/terminos.html">Términos y condiciones</a>·<a href="/privacidad.html">Privacidad</a>·' +
      '<a href="/reembolsos.html">Botón de arrepentimiento</a>·<button type="button">Configurar cookies</button>';
    s.querySelector("button").addEventListener("click", mostrarAviso);
    pie.appendChild(s);
  }

  function iniciar() {
    lineaLegal();
    var v = leer();
    if (v === "si") cargarClarity();
    else if (v !== "no") mostrarAviso();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
