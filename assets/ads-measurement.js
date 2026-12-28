/* Google Ads basic consent mode. No Google resources load before acceptance. */
(function () {
  'use strict';
  if (window.location.pathname.startsWith('/coffee-republic/')) return;
  var tagId = 'AW-18537866471';
  var conversionId = tagId + '/HEUvCNqm5LEdEOfJxYdF';
  var preferenceKey = 'tuimagen-ads-consent-v1';
  var choice = null;
  var loaded = false;
  var converted = false;
  var url = new URL(window.location.href);
  var contactText = url.searchParams.get('texto') || '';
  var origin = url.searchParams.get('origen');
  var origins = ['portafolio', 'inicio', 'ads', 'casos', 'servicios'];
  var safeToLoad = true;

  // Keep the contact message only in this closure, never in Google's URL fields.
  if (url.searchParams.has('texto')) {
    url.searchParams.delete('texto');
    try { window.history.replaceState(window.history.state, '', url.href); }
    catch (_) { safeToLoad = false; }
  }

  function measurementUrl(value, keepClickIds) {
    try {
      var clean = new URL(value);
      if (clean.protocol !== 'https:' && clean.protocol !== 'http:') return '';
      var params = new URLSearchParams();
      if (keepClickIds) ['gclid', 'wbraid', 'gbraid'].forEach(function (key) {
        var id = clean.searchParams.get(key);
        if (id && /^[A-Za-z0-9_-]{1,512}$/.test(id)) params.set(key, id);
      });
      clean.search = params.toString();
      clean.hash = '';
      clean.username = '';
      clean.password = '';
      return clean.href;
    } catch (_) { return ''; }
  }

  function consentState(granted) {
    return { ad_storage: granted ? 'granted' : 'denied', ad_user_data: 'denied',
      ad_personalization: 'denied', analytics_storage: 'denied' };
  }

  function loadGoogle() {
    if (loaded || !safeToLoad || choice !== 'granted') return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', consentState(false));
    window.gtag('consent', 'update', consentState(true));
    window.gtag('set', 'ads_data_redaction', true);
    window.gtag('set', { page_location: measurementUrl(window.location.href, true),
      page_referrer: measurementUrl(document.referrer, false),
      allow_ad_personalization_signals: false });
    window.gtag('js', new Date());
    window.gtag('config', tagId, { allow_enhanced_conversions: false });
    var script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'origin';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + tagId;
    document.head.appendChild(script);
  }

  try { choice = window.localStorage.getItem(preferenceKey); } catch (_) {}
  loadGoogle();

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (tag === 'button') node.type = 'button';
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function ready() {
    if (contactText && /^\/(hablemos|whatsapp)\/(?:index\.html)?$/.test(window.location.pathname)) {
      var wa = document.querySelector('.btn-wa');
      var chat = document.querySelector('.btn-web');
      if (wa) wa.href = 'https://wa.me/5492281375390?text=' + encodeURIComponent(contactText);
      if (chat) chat.href = 'https://bot-tuimagen.tuimagenstudio.workers.dev/?texto=' + encodeURIComponent(contactText);
    }
    contactText = '';

    var opener = null;
    var panel = element('section', 'ads-consent-panel');
    panel.id = 'ads-measurement-preferences';
    panel.setAttribute('aria-label', 'Preferencias de medición publicitaria');
    panel.setAttribute('tabindex', '-1');
    panel.hidden = choice === 'granted' || choice === 'denied';

    var head = element('div', 'ads-consent-head');
    head.appendChild(element('p', '', '¿Nos permitís medir el uso de la web?'));
    var more = element('button', 'ads-consent-more', 'Qué se mide');
    more.setAttribute('aria-controls', 'ads-measurement-detail');
    more.setAttribute('aria-expanded', 'false');
    head.appendChild(more);
    panel.appendChild(head);

    var actions = element('div', 'ads-consent-actions');
    var reject = element('button', '', 'Rechazar medición');
    reject.addEventListener('click', function () { choose('denied'); });
    var accept = element('button', '', 'Aceptar medición');
    accept.addEventListener('click', function () { choose('granted'); });
    actions.appendChild(reject);
    actions.appendChild(accept);
    panel.appendChild(actions);

    var detail = element('p', 'ads-consent-detail', 'Usamos Microsoft Clarity para ver cómo se navega (con los formularios ocultos) y Google Ads para saber si los anuncios generan clics a WhatsApp, sin personalizar anuncios ni enviar lo que escribas. Ambos usan cookies y solo se activan si aceptás. Podés cambiar tu elección cuando quieras desde «Configurar cookies» al pie. ');
    detail.id = 'ads-measurement-detail';
    detail.hidden = true;
    var privacy = element('a', '', 'Más detalle en Privacidad');
    privacy.href = '/privacidad.html';
    detail.appendChild(privacy);
    panel.appendChild(detail);
    more.addEventListener('click', function () {
      detail.hidden = !detail.hidden;
      more.setAttribute('aria-expanded', String(!detail.hidden));
      reserveSpace();
    });

    // Leaves room under the page for the panel, so nothing stays hidden behind it.
    function reserveSpace() {
      var root = document.documentElement;
      if (panel.hidden) {
        root.classList.remove('ads-consent-open');
        root.style.removeProperty('--ads-consent-space');
        return;
      }
      root.style.setProperty('--ads-consent-space', (panel.offsetHeight + 24) + 'px');
      root.classList.add('ads-consent-open');
    }

    function show() {
      if (panel.hidden) opener = document.activeElement;
      panel.hidden = false;
      reserveSpace();
      panel.focus({ preventScroll: true });
    }

    function close() {
      panel.hidden = true;
      reserveSpace();
      var target = opener;
      if (!target || target === document.body) {
        target = document.querySelector('main') || document.body;
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
    }

    function choose(value) {
      choice = value;
      try { window.localStorage.setItem(preferenceKey, value); } catch (_) {}
      if (loaded) window.gtag('consent', 'update', consentState(value === 'granted'));
      else loadGoogle();
      try { window.dispatchEvent(new CustomEvent('ti-consent', { detail: value })); } catch (_) {}
      close();
    }

    panel.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && (choice === 'granted' || choice === 'denied')) close();
    });
    window.tiAbrirMedicion = show;
    document.body.appendChild(panel);
    // Pages with the legal footer already have their own «Configurar cookies».
    if (!document.querySelector('script[src*="assets/legal.js"]')) {
      var settings = element('button', 'ads-consent-settings', 'Configurar cookies');
      settings.setAttribute('aria-controls', panel.id);
      settings.addEventListener('click', show);
      document.body.appendChild(settings);
    }
    reserveSpace();
    window.addEventListener('load', reserveSpace);
    if (window.ResizeObserver) new window.ResizeObserver(reserveSpace).observe(panel);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();

  // Contact channel chosen on /hablemos/, only with consent and with Clarity loaded.
  document.addEventListener('click', function (event) {
    if (!event.isTrusted || choice !== 'granted' || typeof window.clarity !== 'function') return;
    if (!/^\/hablemos\/(?:index\.html)?$/.test(window.location.pathname)) return;
    var target = event.target;
    if (!target.closest) return;
    var name = target.closest('.btn-wa') ? 'contacto_whatsapp' : target.closest('.btn-web') ? 'contacto_chat' : '';
    if (!name) return;
    window.clarity('event', name);
    if (origins.indexOf(origin) !== -1) window.clarity('set', 'origen', origin);
  });

  document.addEventListener('click', function (event) {
    if (!event.isTrusted || event.defaultPrevented || choice !== 'granted' || !loaded || converted) return;
    if (!/^\/hablemos\/(?:index\.html)?$/.test(window.location.pathname)) return;
    var link = event.target.closest && event.target.closest('a.btn-wa');
    if (!link) return;
    var destination;
    try { destination = new URL(link.href); } catch (_) { return; }
    if (destination.origin !== 'https://wa.me' || destination.pathname !== '/5492281375390') return;
    converted = true;
    var sameTab = !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey &&
      (!link.target || link.target === '_self') && !link.hasAttribute('download');
    var navigated = false;
    function navigate() {
      if (sameTab && !navigated) { navigated = true; window.location.assign(destination.href); }
    }
    if (sameTab) {
      event.preventDefault();
      window.setTimeout(navigate, 1200);
    }
    window.gtag('event', 'conversion', { send_to: conversionId, value: 0, currency: 'USD',
      page_location: measurementUrl(window.location.href, true),
      page_referrer: measurementUrl(document.referrer, false),
      event_callback: navigate, event_timeout: 1000 });
  });
})();
