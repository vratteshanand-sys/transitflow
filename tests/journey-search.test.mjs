import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterJourneys } from '../src/lib/journeySearch.ts';
import { journeys } from '../src/lib/journeys.ts';

test('demo search matches mode, route names and multiple terms', () => {
  assert.deepEqual(filterJourneys(journeys,'t1 north').map(j=>j.id),['1']);
  assert.deepEqual(filterJourneys(journeys,'  LIGHT rail ').map(j=>j.id),['4']);
  assert.deepEqual(filterJourneys(journeys,'610X').map(j=>j.id),['3']);
  assert.equal(filterJourneys(journeys,'Macquarie University by 9 AM').length,0);
});
test('mode shortcuts filter results without inventing unknown services', () => {
  assert.deepEqual(filterJourneys(journeys,'','metro').map(j=>j.id),['2']);
  assert.equal(filterJourneys(journeys,'bus','train').length,0);
  assert.equal(filterJourneys(journeys,'','spaceship').length,0);
  assert.equal(filterJourneys(journeys,'').length,journeys.length);
});
