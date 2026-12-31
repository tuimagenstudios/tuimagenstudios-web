/* Página /tu-agente/: casilleros, copiar, descargar y el dibujo de la carpeta.
   Todo queda en el navegador: no se manda nada a ningún lado. */
(function () {
  'use strict';

  var KEY = 'tuimagen-tu-agente';
  var fields = Array.prototype.slice.call(document.querySelectorAll('[data-field]'));
  var slots = Array.prototype.slice.call(document.querySelectorAll('[data-slot]'));
  var checks = Array.prototype.slice.call(document.querySelectorAll('[data-check]'));
  var steps = Array.prototype.slice.call(document.querySelectorAll('.ta-paso'));
  var files = Array.prototype.slice.call(document.querySelectorAll('[data-file]'));
  var announcer = document.getElementById('anuncio');

  function announce(message) {
    announcer.textContent = '';
    window.setTimeout(function () { announcer.textContent = message; }, 50);
  }

  function fill() {
    var values = {};
    fields.forEach(function (input) { values[input.dataset.field] = input.value.trim(); });
    slots.forEach(function (slot) {
      var value = values[slot.dataset.slot];
      slot.textContent = value || '[' + slot.dataset.slot + ']';
      slot.classList.toggle('is-empty', !value);
    });
  }

  function save() {
    var data = { values: {}, checks: [] };
    fields.forEach(function (input) { data.values[input.dataset.field] = input.value; });
    checks.forEach(function (box) { if (box.checked) data.checks.push(box.dataset.check); });
    try { window.localStorage.setItem(KEY, JSON.stringify(data)); }
    catch (_) {
      document.getElementById('notaGuardado').textContent =
        'Este navegador no deja guardar: lo que escribís se pierde al cerrar la página.';
    }
  }

  function restore() {
    try {
      var data = JSON.parse(window.localStorage.getItem(KEY));
      if (!data) return;
      fields.forEach(function (input) { input.value = (data.values || {})[input.dataset.field] || ''; });
      checks.forEach(function (box) { box.checked = (data.checks || []).indexOf(box.dataset.check) !== -1; });
    } catch (_) {}
  }

  restore();
  fill();

  var form = document.getElementById('ficha');
  form.addEventListener('submit', function (event) { event.preventDefault(); });
  form.addEventListener('input', function () { fill(); save(); });
  checks.forEach(function (box) { box.addEventListener('change', save); });

  document.getElementById('usarEjemplo').addEventListener('click', function () {
    fields.forEach(function (input) { input.value = input.dataset.ejemplo; });
    fill();
    save();
    announce('Ejemplo cargado en todos los pedidos.');
  });

  document.getElementById('vaciar').addEventListener('click', function () {
    fields.forEach(function (input) { input.value = ''; });
    fill();
    save();
    announce('Ficha vacía.');
  });

  function selectText(node) {
    var range = document.createRange();
    range.selectNodeContents(node);
    var selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    node.focus({ preventScroll: true });
  }

  document.querySelectorAll('.ta-copiar').forEach(function (button) {
    var pre = button.closest('.ta-pedido').querySelector('pre');
    var timer;

    function result(label, message) {
      button.textContent = label;
      button.classList.add('is-done');
      announce(message);
      window.clearTimeout(timer);
      timer = window.setTimeout(function () {
        button.textContent = 'Copiar';
        button.classList.remove('is-done');
      }, 2500);
    }

    function fallback() {
      selectText(pre);
      result('Seleccionado', 'No se pudo copiar solo. El texto quedó seleccionado: copialo desde el menú o con Control más C.');
    }

    button.addEventListener('click', function () {
      if (!navigator.clipboard || !navigator.clipboard.writeText) return fallback();
      navigator.clipboard.writeText(pre.textContent).then(function () {
        result('Copiado', 'Copiado');
      }, fallback);
    });
  });

  function plainText() {
    var out = [];
    var tree = document.getElementById('carpetaTexto').content.textContent;
    var nodes = document.querySelectorAll('main [data-txt], main pre');
    Array.prototype.forEach.call(nodes, function (node) {
      // La carpeta va antes del primer paso, igual que en la página.
      if (node.closest('#paso-1') && tree) {
        out.push('', 'ASÍ QUEDA LA CARPETA', '', tree);
        tree = '';
      }
      var text = node.textContent.trim();
      if (node.tagName === 'PRE') out.push('', '----- copiar desde acá -----', text, '----- hasta acá -----', '');
      else if (node.tagName === 'H1' || node.tagName === 'H2') out.push('', '', text.toUpperCase(), '');
      else if (node.tagName === 'H3') out.push('', text);
      else if (node.tagName === 'LI') out.push('- ' + text);
      else out.push(text);
    });
    out.push('', '© Derechos reservados · TuimagenStudios · COFREP', 'https://tuimagenstudios.com/tu-agente/', '');
    return out.join('\n').replace(/\n{4,}/g, '\n\n\n').replace(/\n/g, '\r\n');
  }

  document.getElementById('descargar').addEventListener('click', function () {
    var blob = new Blob(['\ufeff' + plainText()], { type: 'text/plain;charset=utf-8' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'tu-agente-tuimagenstudios.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
    announce('Archivo descargado.');
  });

  // El dibujo de la carpeta sigue al paso que se está leyendo.
  var current = null;

  function setStep(index) {
    if (index === current) return;
    current = index;
    var step = steps[index];
    var now = step.dataset.now.split(' ');
    var done = step.dataset.done.split(' ');
    // Un archivo creado antes sigue en la carpeta aunque el paso no lo nombre.
    steps.slice(0, index).forEach(function (previous) {
      done = done.concat(previous.dataset.now.split(' '));
    });
    files.forEach(function (item) {
      var name = item.dataset.file;
      item.classList.toggle('is-now', now.indexOf(name) !== -1);
      item.classList.toggle('is-done', now.indexOf(name) === -1 && done.indexOf(name) !== -1);
    });
    steps.forEach(function (item, i) {
      item.classList.toggle('is-current', i === index);
      item.classList.toggle('is-past', i < index);
    });
    document.getElementById('franjaPaso').textContent = 'Paso ' + (index + 1);
    document.getElementById('franjaArchivo').textContent = step.dataset.label;
  }

  function followScroll() {
    var limit = window.innerHeight * 0.45;
    var index = 0;
    steps.forEach(function (step, i) {
      if (step.getBoundingClientRect().top < limit) index = i;
    });
    setStep(index);
  }

  var waiting = false;
  function onScroll() {
    if (waiting) return;
    waiting = true;
    window.requestAnimationFrame(function () {
      waiting = false;
      followScroll();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  followScroll();

  var video = document.getElementById('videoCard');
  var id = video.dataset.video.trim();
  if (id) {
    video.href = /^https:\/\//.test(id) ? id : 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
    video.hidden = false;
  }
})();
