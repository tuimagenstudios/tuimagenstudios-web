import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const approved = JSON.parse(readFileSync(new URL('./tu-ia-approved.json', import.meta.url), 'utf8'));
const allowed = /^TU-IA\/(?:[a-z0-9-]+\.html|aula\.css|pro\.css|editor\.js|acceso\.(?:css|js)|recursos\/[a-z0-9-]+\.(?:png|webp|woff2|pdf|mp4|vtt))$/;

// Only reviewed files belong in the public classroom. Never refresh hashes at build time.
export function checkInventory(files) {
  const actual = new Set(files.filter(file => /^tu-ia\//i.test(file)));
  for (const file of actual) {
    if (!allowed.test(file) || !Object.hasOwn(approved, file)) {
      throw new Error('Unapproved TU-IA file: ' + file);
    }
  }
  for (const file of Object.keys(approved)) {
    if (!actual.has(file)) throw new Error('Missing TU-IA file: ' + file);
  }
}

export function classroomFile(file, bytes) {
  const text = /\.(html|css|js|vtt)$/.test(file);
  const content = text ? bytes.toString('utf8').replace(/\r\n/g, '\n') : bytes;
  const digest = createHash('sha256').update(content).digest('hex');
  if (digest !== approved[file]) throw new Error('TU-IA integrity check failed: ' + file);
  if (!file.endsWith('.html')) return content;

  // Only these two pages run a script; each carries its own CSP pinned to that exact file.
  // The editor also lists 'self': older Safari and Firefox ignore hashes for external files.
  const script = { 'TU-IA/acceso.html': 'TU-IA/acceso.js', 'TU-IA/editor.html': 'TU-IA/editor.js' }[file];
  if (script) {
    const sri = 'sha256-' + Buffer.from(approved[script], 'hex').toString('base64');
    if (!content.includes('integrity="' + sri + '"') || !content.includes("script-src '" + sri + "'")) {
      throw new Error('Invalid TU-IA script pin: ' + file);
    }
    return content;
  }
  const policy = [
    "default-src 'none'", "script-src 'none'", "style-src 'self'",
    "img-src 'self'", "media-src 'self'", "connect-src 'none'",
    "object-src 'none'", "frame-src 'none'", "base-uri 'none'",
    "form-action 'none'", "worker-src 'none'", 'upgrade-insecure-requests'
  ].join('; ');
  const charset = /<head>\s*<meta charset="utf-8"\s*\/?>/i;
  if (!charset.test(content)) throw new Error('Missing TU-IA head: ' + file);
  return content.replace(charset, match => match +
    '\n  <meta http-equiv="Content-Security-Policy" content="' + policy + '">' +
    '\n  <meta name="referrer" content="no-referrer">');
}
