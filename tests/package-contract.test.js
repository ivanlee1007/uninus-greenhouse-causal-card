import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);

test('HACS metadata, package and built card agree', async () => {
  const [pkg, hacs, bundle] = await Promise.all([
    readFile(new URL('package.json', root), 'utf8').then(JSON.parse),
    readFile(new URL('hacs.json', root), 'utf8').then(JSON.parse),
    readFile(new URL('uninus-greenhouse-causal-card.js', root), 'utf8'),
  ]);
  assert.equal(pkg.main, 'uninus-greenhouse-causal-card.js');
  assert.equal(hacs.filename, pkg.main);
  assert.match(bundle.split('\n')[0], new RegExp(`v${pkg.version.replaceAll('.', '\\.')}`));
});

test('README documents HACS Dashboard install, draggable thresholds and config', async () => {
  const readme = await readFile(new URL('README.md', root), 'utf8');
  assert.match(readme, /HACS/);
  assert.match(readme, /Dashboard/);
  assert.match(readme, /拖曳|drag/i);
  assert.match(readme, /input_number/);
  assert.match(readme, /device_type/);
  assert.match(readme, /custom:uninus-greenhouse-causal-card/);
});

test('card picker metadata links to the standalone card repository', async () => {
  const source = await readFile(new URL('src/index.js', root), 'utf8');
  assert.match(source, /documentationURL:'https:\/\/github\.com\/ivanlee1007\/uninus-greenhouse-causal-card'/);
});