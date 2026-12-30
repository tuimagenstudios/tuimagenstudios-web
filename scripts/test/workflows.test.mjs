import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const folder = new URL('../../.github/workflows/', import.meta.url);
const read = name => readFileSync(new URL(name, folder), 'utf8').replace(/\r\n/g, '\n');

test('every external action is pinned to a full commit SHA with its version noted', () => {
  let uses = 0;
  for (const name of readdirSync(folder).filter(name => /\.ya?ml$/.test(name))) {
    for (const [line] of read(name).matchAll(/^[ \t-]*uses:.*$/gm)) {
      assert.match(line, /uses: [\w.-]+\/[\w./-]+@[0-9a-f]{40} # v\d+\.\d+\.\d+$/, name + ': ' + line.trim());
      uses++;
    }
  }
  assert.ok(uses >= 10);
});

test('only the deploy job, which runs no repository code, can publish', () => {
  const [before, deploy] = read('deploy.yml').split('\n  deploy:\n');
  assert.doesNotMatch(before, /pages: write|id-token: write/);
  assert.match(before, /^permissions:\n  contents: read\n\n/m);
  assert.match(deploy, /needs: build\n/);
  assert.match(deploy, /pages: write\n      id-token: write\n/);
  assert.match(deploy, /name: github-pages\n/);
  assert.doesNotMatch(deploy, /actions\/checkout|\brun:/);
});
