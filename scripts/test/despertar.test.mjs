import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../../despertar/index.html", import.meta.url), "utf8");
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const formHtml = html.match(/<form id="leadForm"[\s\S]*?<\/form>/)[0];
const ACTOS = ["despertar-digital-acto-2.pdf", "despertar-digital-acto-3.pdf"];
const PERSONAL = { fullName: "Ana <Prueba>", email: "ana@ejemplo.com", businessUrl: "todavía no tengo", whatsapp: "+54 9 11 5555" };

function fakeElement(initial = {}) {
  const classes = new Set((initial.className || "").split(/\s+/).filter(Boolean));
  const listeners = {};
  return {
    value: "", textContent: "", innerHTML: "", checked: false, disabled: false, hidden: false, style: {},
    ...initial,
    listeners,
    classList: {
      add: (...c) => c.forEach((x) => classes.add(x)),
      remove: (...c) => c.forEach((x) => classes.delete(x)),
      contains: (c) => classes.has(c),
      toggle: (c, on = !classes.has(c)) => (on ? classes.add(c) : classes.delete(c), on),
    },
    addEventListener: (type, fn) => { listeners[type] = fn; },
    setAttribute() {}, querySelectorAll: () => [], reportValidity() {}, setCustomValidity() {},
    scrollIntoView() {}, focus() { this.focused = true; },
    checkValidity() { return !this.required || (this.type === "checkbox" ? this.checked : this.value !== ""); },
  };
}

// Arma la página con los campos reales del formulario y ejecuta el script en línea.
function loadPage({ storage = new Map(), brokenStorage = false, fetchFails = false } = {}) {
  const attr = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
  const byId = {};
  const fields = [...formHtml.matchAll(/<input\b[^>]*>/g)].map(([tag]) => {
    const type = attr(tag, "type") || "text";
    const field = fakeElement({
      type, id: attr(tag, "id"), name: attr(tag, "name"),
      value: attr(tag, "value") ?? (type === "checkbox" ? "on" : ""),
      required: /\srequired[\s/>]/.test(tag),
    });
    if (field.id) byId[field.id] = field;
    return field;
  });
  const initialValues = fields.map((f) => f.value);

  byId.leadForm = fakeElement({
    action: "https://ejemplo.invalid/submit",
    checkValidity: () => fields.every((f) => f.checkValidity()),
    reset: () => fields.forEach((f, i) => { f.checked = false; if (f.type !== "hidden") f.value = initialValues[i]; }),
  });
  for (const id of ["formStatus", "successPanel", "downloadsPanel", "submitButton"]) {
    const tag = html.match(new RegExp(`<[a-z]+\\b[^>]*id="${id}"[^>]*>`))[0];
    byId[id] = fakeElement({ className: attr(tag, "class") });
  }

  const sent = [];
  class FakeFormData {
    constructor() {
      this.entries = fields.filter((f) => f.name && (f.type !== "checkbox" || f.checked)).map((f) => [f.name, f.value]);
    }
    get(name) { return this.entries.find(([key]) => key === name)?.[1] ?? null; }
  }
  const failStorage = () => { if (brokenStorage) throw new Error("sin almacenamiento"); };

  vm.runInNewContext(script, {
    document: {
      getElementById: (id) => byId[id] ?? null,
      querySelectorAll: () => [],
      addEventListener() {},
      documentElement: fakeElement(),
    },
    window: { matchMedia: () => ({ matches: true }), addEventListener() {}, setTimeout() {}, scrollY: 0 },
    localStorage: {
      getItem: (k) => { failStorage(); return storage.get(k) ?? null; },
      setItem: (k, v) => { failStorage(); storage.set(k, String(v)); },
    },
    IntersectionObserver: class { observe() {} unobserve() {} },
    location: { href: "https://tuimagenstudios.com/despertar/" },
    FormData: FakeFormData,
    URL,
    fetch: async (url, options) => {
      sent.push(options.body);
      if (fetchFails) throw new Error("sin red");
      return { ok: true, json: async () => ({ success: true }) };
    },
  });

  async function submit({ newsletter = false } = {}) {
    for (const [id, value] of Object.entries(PERSONAL)) byId[id].value = value;
    fields.filter((f) => f.type === "checkbox" && f.required).forEach((f) => { f.checked = true; });
    byId.newsletter.checked = newsletter;
    await byId.leadForm.listeners.submit({ preventDefault() {} });
  }

  return { byId, storage, sent, submit, shows: (id) => byId[id].classList.contains("show") };
}

test("sin marca no se muestran las descargas guardadas", () => {
  assert.equal(loadPage().shows("downloadsPanel"), false);
});

test("con la marca, las descargas aparecen al volver, aun dentro de los 60 segundos", () => {
  const storage = new Map([["despertar_descargas", "1"], ["despertar_last_submit", String(Date.now())]]);
  const page = loadPage({ storage });
  assert.equal(page.shows("downloadsPanel"), true);
  assert.equal(page.byId.submitButton.disabled, true);
  const panel = html.slice(html.indexOf('id="downloadsPanel"'), html.indexOf('id="formStatus"'));
  ACTOS.forEach((pdf) => assert.ok(panel.includes(pdf)));
});

test("sin marcar novedades el envío funciona, registra No y muestra las descargas", async () => {
  const page = loadPage();
  await page.submit();
  assert.equal(page.sent.length, 1);
  assert.equal(page.sent[0].get("Novedades"), "No");
  assert.match(page.sent[0].get("message"), /^Novedades: No$/m);
  assert.equal(page.shows("successPanel"), true);
  assert.equal(page.byId.successPanel.focused, true);
  const success = page.byId.successPanel.innerHTML;
  assert.ok(success.includes("Descargá ambos archivos ahora"));
  assert.ok(success.includes("Si cerrás esta página"));
  assert.ok(success.includes("Ana Prueba"));
  ACTOS.forEach((pdf) => assert.ok(success.includes(pdf)));
});

test("con novedades marcadas registra Sí", async () => {
  const page = loadPage();
  await page.submit({ newsletter: true });
  assert.equal(page.sent[0].get("Novedades"), "Sí");
  assert.match(page.sent[0].get("message"), /^Novedades: Sí$/m);
});

test("en el navegador no queda ningún dato personal", async () => {
  const page = loadPage();
  await page.submit({ newsletter: true });
  assert.deepEqual([...page.storage.keys()].sort(), ["despertar_descargas", "despertar_last_submit"]);
  assert.equal(page.storage.get("despertar_descargas"), "1");
  assert.match(page.storage.get("despertar_last_submit"), /^\d+$/);
});

test("si el envío falla no se guarda la marca ni se muestran las descargas", async () => {
  const page = loadPage({ fetchFails: true });
  await page.submit();
  assert.equal(page.storage.has("despertar_descargas"), false);
  assert.equal(page.shows("downloadsPanel"), false);
  assert.equal(page.shows("successPanel"), false);
  assert.match(page.byId.formStatus.textContent, /Probá de nuevo/);
  assert.equal(page.byId.submitButton.textContent, "Descargar la guía y el calendario");
});

test("sin localStorage se envía igual y no se promete recuperar las descargas", async () => {
  const page = loadPage({ brokenStorage: true });
  await page.submit();
  assert.equal(page.shows("successPanel"), true);
  assert.ok(!page.byId.successPanel.innerHTML.includes("Si cerrás esta página"));
});
