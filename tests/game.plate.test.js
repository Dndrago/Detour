import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateUsername, isRude, plateFor, plateDate, plateShareLine } from '../js/game/plate.js';

test('names follow the rules', () => {
  assert.equal(validateUsername('zoom42').ok, true);
  assert.equal(validateUsername('a_1').ok, true);
  assert.equal(validateUsername('ab').ok, false);           // too short
  assert.equal(validateUsername('abcdefghijk12').ok, false); // too long
  assert.equal(validateUsername('nonumber').ok, false);
  assert.equal(validateUsername('bad name1').ok, false);
  assert.equal(validateUsername('dash-1').ok, false);
  assert.equal(validateUsername('émile1').ok, false);
  assert.equal(validateUsername('  road99 ').name, 'road99');
});

test('rude names are blocked, look-alikes too, but innocent words pass', () => {
  for (const n of ['fuck1', 'sh1t22', 'b1tch_9', 'f_u_c_k1', 'p00p1']) assert.equal(validateUsername(n).ok, false, n);
  for (const n of ['class7', 'hello2', 'grass_3', 'skill99', 'peacock1']) assert.equal(isRude(n), false, n);
  // Real first names, places and teams that hide a short rude word must pass.
  for (const n of ['Michelle1', 'Cassie_9', 'Pooja1', 'Arsenal1', 'Titan7', 'Scunthorpe1', 'Kassim1', 'Rochelle2', 'Hancock1', 'Cumbria1', 'Jessica10', 'Nicholas3', 'Zoom_42', 'Road99', 'Sam_2010'])
    assert.equal(validateUsername(n).ok, true, n);
  for (const n of ['ass_1', 'b1gd1ck1', 'dickhead1', 'poop1', 'killer1', 'Shit_9', 'cunt1x'])
    assert.equal(validateUsername(n).ok, false, n);
});

test('plates follow the furthest area and turn gold with a date on escape', () => {
  assert.equal(plateFor({}).tier, 'none');
  assert.equal(plateFor({ bestDistrictId: 'tunnels', username: 'zoom42' }).label, 'The Tunnels');
  const gold = plateFor({ bestDistrictId: 'openroad', escapedOn: '2026-12-27', username: 'zoom42' });
  assert.equal(gold.gold, true);
  assert.equal(gold.date, '27 Dec 2026');
  assert.equal(plateDate('nope'), null);
  assert.match(plateShareLine(gold), /gold plate, escaped 27 Dec 2026/);
  assert.equal(plateShareLine(plateFor({})), null);
});
