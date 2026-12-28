import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const site = readFileSync(new URL('../../site.js', import.meta.url), 'utf8');
const hablemos = readFileSync(new URL('../../hablemos/index.html', import.meta.url), 'utf8');
const hablemosScript = hablemos.match(/<script>([\s\S]*?)<\/script>/)[1];
const chatUrl = 'https://bot-tuimagen.tuimagenstudio.workers.dev/';

function element() {
  const classes = new Set();
  return { hidden: false, value: '', textContent: '', href: '', checked: false, attributes: {}, listeners: {},
    classList: { add: name => classes.add(name), remove: name => classes.delete(name), toggle: (name, on) => on ? classes.add(name) : classes.delete(name), contains: name => classes.has(name) },
    setAttribute(key, value) { this.attributes[key] = value; },
    addEventListener(type, fn) { this.listeners[type] = fn; },
    focus() { this.focused = true; },
    select() { this.selected = true; },
    querySelectorAll: () => []
  };
}

function home({ name = 'Ana Pérez', message = 'Necesito una web', storageFails = false } = {}) {
  const ids = {};
  const byId = id => (ids[id] ||= element());
  const fields = { name: element(), projectType: element(), message: element(), aceptaTerminos: element(), aceptaPrivacidad: element() };
  fields.name.value = name;
  fields.projectType.value = 'Diseño web';
  fields.message.value = message;
  for (const box of [fields.aceptaTerminos, fields.aceptaPrivacidad]) { box.value = 'v2026-11-27'; box.checked = true; }
  const form = byId('contactForm');
  form.elements = fields;
  form.reportValidity = () => {};
  byId('formFallback').hidden = true;
  const storage = new Map(), navigations = [], opened = [];
  const window = { matchMedia: () => ({ matches: true }), addEventListener() {}, scrollY: 0,
    open: url => opened.push(url), location: { assign: url => navigations.push(url) },
    sessionStorage: { setItem(key, value) { if (storageFails) throw Error('blocked'); storage.set(key, value); } } };
  const context = { window, Date, setTimeout: () => 0, clearTimeout() {},
    document: { getElementById: byId, querySelectorAll: () => [], addEventListener() {} },
    IntersectionObserver: class { observe() {} unobserve() {} } };
  vm.runInNewContext(site, context);
  const submit = () => form.listeners.submit({ preventDefault() {} });
  return { context, ids, fields, form, storage, navigations, opened, submit };
}

// Total length of the built message is exactly `total`, with accents and emoji.
function messageOfTotal(build, total) {
  const empty = build('').text.length;
  const left = total - empty;
  const block = 'ñá😀 ';
  const repeated = block.repeat(Math.floor((left - 1) / block.length));
  return repeated + 'é'.repeat(left - repeated.length);
}

test('999 and 1.000 characters pass, 1.001 does not, counting the whole message', () => {
  for (const [total, remaining] of [[999, 1], [1000, 0], [1001, -1]]) {
    const b = home();
    const build = message => b.context.buildContactMessage({ name: 'Ana Pérez', projectType: 'Diseño web', message,
      termsVersion: 'v2026-11-27', privacyVersion: 'v2026-11-27', date: new Date().toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' }) });
    const message = messageOfTotal(build, total);
    assert.equal(build(message).text.length, total);
    assert.equal(build(message).remaining, remaining);
    b.fields.message.value = message;
    b.submit();
    assert.equal(b.fields.message.value, message, 'what was written stays');
    if (remaining < 0) {
      assert.equal(b.storage.size, 0);
      assert.equal(b.navigations.length, 0);
      assert.equal(b.ids.messageCounter.textContent, 'Te pasaste por 1 carácter. Acortá el mensaje para seguir.');
    } else {
      assert.equal(b.storage.get('tuimagen-borrador').length, total);
      assert.ok(b.storage.get('tuimagen-borrador').includes(message));
      assert.equal(b.ids.messageCounter.textContent, remaining === 1 ? "Te queda 1 carácter" : `Te quedan ${remaining} caracteres`);
    }
  }
});

test('the consent record goes last, after a blank line, with version and date', () => {
  const b = home(); b.submit();
  assert.match(b.storage.get('tuimagen-borrador'), /\n\nAcepté Términos y Privacidad \(v2026-11-27, \d{2}\/\d{2}\/\d{4}\)$/);
});

test('submitting keeps name and message out of every address', () => {
  const b = home({ name: 'Nombre Secreto', message: 'Texto secreto' });
  b.submit();
  assert.deepEqual(b.navigations, ['/hablemos/#mensaje']);
  assert.deepEqual(b.opened, []);
  assert.match(b.storage.get('tuimagen-borrador'), /Nombre Secreto[\s\S]*Texto secreto/);
});

test('without session storage it does not navigate and offers direct links', () => {
  const b = home({ storageFails: true });
  b.submit();
  assert.equal(b.navigations.length, 0);
  assert.equal(b.ids.formFallback.hidden, false);
  assert.match(new URL(b.ids.formFallbackWhatsApp.href).searchParams.get('text'), /Necesito una web/);
});

function arrival({ draft, clipboard }) {
  const nodes = {};
  const node = key => (nodes[key] ||= element());
  const label = element();
  const chat = node('.btn-web');
  chat.href = chatUrl;
  chat.querySelector = () => label;
  const assigned = [];
  const location = { search: '', hash: '#mensaje', assign: url => assigned.push(url) };
  vm.runInNewContext(hablemosScript, { location, URLSearchParams, navigator: { clipboard },
    sessionStorage: { getItem: key => key === 'tuimagen-borrador' ? draft : null },
    document: { querySelector: node, getElementById: node } });
  const clickChat = () => {
    const event = { defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } };
    chat.listeners.click?.(event);
    return event;
  };
  return { nodes, label, chat, assigned, clickChat };
}

test('a long draft arrives whole, and the chat gets it only through the clipboard', async () => {
  const draft = 'Hola\n' + 'ñ😀'.repeat(330);
  const copied = [];
  const b = arrival({ draft, clipboard: { writeText: async text => { copied.push(text); } } });
  assert.equal(b.nodes.borrador.value, draft);
  assert.equal(new URL(b.nodes['.btn-wa'].href).searchParams.get('text'), draft);
  assert.equal(b.label.textContent, 'Copiar mensaje y abrir el chat');
  assert.equal(b.clickChat().defaultPrevented, true);
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(copied, [draft]);
  assert.deepEqual(b.assigned, [chatUrl]);
  assert.equal(b.chat.href, chatUrl);
});

test('when copying fails the chat does not open until asked again', async () => {
  const b = arrival({ draft: 'Hola', clipboard: { writeText: async () => { throw Error('denied'); } } });
  b.clickChat();
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(b.assigned, []);
  assert.equal(b.nodes['aviso-copia'].textContent, 'No pudimos copiarlo. Seleccioná el texto, copialo y después abrí el chat.');
  assert.equal(b.nodes.borrador.selected, true);
  assert.equal(b.label.textContent, 'Abrir el chat');
  assert.equal(b.clickChat().defaultPrevented, false);
});

test('without a draft the page behaves like a normal arrival', () => {
  const b = arrival({ draft: null });
  assert.equal(b.chat.listeners.click, undefined);
  assert.equal(b.nodes.titulo, undefined);
});
