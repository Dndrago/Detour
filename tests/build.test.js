import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { QUESTIONS } from '../js/data/questions.js';
import { BEYOND_QUESTIONS } from '../js/data/beyond.js';

const root = fileURLToPath(new URL('..', import.meta.url));
execFileSync('node', ['scripts/build.mjs'], { cwd: root });
const files = readdirSync(`${root}dist`, { recursive: true }).map((f) => String(f).replaceAll('\\', '/'));
const text = files.filter((f) => /\.(js|html|css)$/.test(f) && !f.startsWith('vendor/')).map((f) => [f, readFileSync(`${root}dist/${f}`, 'utf8')]);

test('no question list or server code reaches the browser', () => {
  assert.ok(!files.some((f) => /data\/(questions|beyond)\.js$|^server|^migrations/.test(f)), files.join());
  // The pizza question is the tour's demo and never scheduled.
  const prompts = [...QUESTIONS, ...BEYOND_QUESTIONS].map((q) => q.prompt).filter((p) => !/pizza/i.test(p));
  for (const [f, body] of text) for (const p of prompts) assert.ok(!body.includes(`'${p}'`) && !body.includes(`>${p}<`), `${f} contains "${p}"`);
});

test('every page is filled in, and everything a page imports exists', () => {
  for (const [f, body] of text) {
    assert.ok(!/\{\{\w+\}\}|<!-- (head|foot) -->/.test(body), `${f} has an unfilled placeholder`);
    assert.ok(!/fonts\.(googleapis|gstatic)/.test(body), `${f} calls Google Fonts`);
    for (const [, path] of body.matchAll(/(?:from|import\() ?'(\.[^']+)'/g)) {
      const target = new URL(path, `file:///${f}`).pathname.slice(1);
      assert.ok(files.includes(target), `${f} imports missing ${target}`);
    }
  }
});
