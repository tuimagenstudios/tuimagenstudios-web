import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { checkInventory, classroomFile } from '../tu-ia.mjs';

const files = Object.keys(JSON.parse(readFileSync(new URL('../tu-ia-approved.json', import.meta.url))));
test('Classroom rejects extra files, case variants and missing materials', () => {
  checkInventory(files);
  for (const extra of ['TU-IA/recursos/otra.pdf', 'TU-IA/otro.html', 'TU-IA/acceso.html', 'TU-IA/acceso.js','tu-ia/otro.png', 'TU-IA/otro.zip']) {
    assert.throws(() => checkInventory([...files, extra]), /Unapproved/);
  }
  assert.throws(() => checkInventory(files.slice(1)), /Missing/);
});

test('Published lessons and downloads must match reviewed bytes', () => {
  for (const file of files) {
    const bytes = readFileSync(new URL('../../' + file, import.meta.url));
    assert.doesNotThrow(() => classroomFile(file, bytes));
    const changed = Buffer.concat([bytes, Buffer.from('test')]);
    assert.throws(() => classroomFile(file, changed), /integrity/);
  }
});
