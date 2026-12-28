import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const approved = JSON.parse(readFileSync(new URL('./tu-ia-approved.json', import.meta.url), 'utf8'));
const allowed = /^TU-IA\/(?:[a-z0-9-]+\.html|aula\.css|pro\.(?:css|js)|recursos\/[a-z0-9-]+\.(?:png|pdf|mp4|vtt))$/;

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
  let content = text ? bytes.toString('utf8').replace(/\r\n/g, '\n') : bytes;
  const digest = createHash('sha256').update(content).digest('hex');
  if (digest !== approved[file]) throw new Error('TU-IA integrity check failed: ' + file);
  if (!file.endsWith('.html')) return content;

  const editor = file === 'TU-IA/pro.html';
  let script = "'none'", styles = "'self'";
  if (editor) {
    const source = classroomFile('TU-IA/pro.js', readFileSync(new URL('../TU-IA/pro.js', import.meta.url)));
    const css = source.match(/const pageCSS=\x60([^\x60]+)\x60;/)?.[1];
    if (!css) throw new Error('Missing PRO template styles');
    const sri = 'sha256-' + Buffer.from(approved['TU-IA/pro.js'], 'hex').toString('base64');
    script = "'" + sri + "'";
    styles += " 'sha256-" + createHash('sha256').update(css.replace('*{box-sizing:border-box}body{margin:0}', '')).digest('base64') + "'";
    content = content.replace(/<meta http-equiv="Content-Security-Policy"[^>]+>/i, '')
      .replace('<script defer src="pro.js">', '<script defer src="pro.js" integrity="' + sri + '">');
  }
  const policy = [
    "default-src 'none'", "script-src " + script, "style-src " + styles,
    editor ? "img-src 'self' data:" : "img-src 'self'", "media-src 'self'", "connect-src 'none'",
    "object-src 'none'", "frame-src 'none'", "base-uri 'none'",
    "form-action 'none'", "worker-src 'none'", 'upgrade-insecure-requests'
  ].join('; ');
  const charset = /<head>\s*<meta charset="utf-8"\s*\/?>/i;
  if (!charset.test(content)) throw new Error('Missing TU-IA head: ' + file);
  return content.replace(charset, match => match +
    '\n  <meta http-equiv="Content-Security-Policy" content="' + policy + '">' +
    '\n  <meta name="referrer" content="no-referrer">');
}
