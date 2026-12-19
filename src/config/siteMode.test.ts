import test from 'node:test';
import assert from 'node:assert/strict';
import { MAINTENANCE_COMING_SOON_MODE, resolveSiteMode } from './siteMode';

test('defaults to live mode once temporary maintenance is turned off', () => {
  assert.equal(MAINTENANCE_COMING_SOON_MODE, false);
  assert.equal(resolveSiteMode(''), 'live');
});

test('supports internal live preview query parameter', () => {
  assert.equal(resolveSiteMode('?preview=live', true), 'live');
  assert.equal(resolveSiteMode('?preview=LIVE', true), 'live');
});

test('switches to full live site when defaultComingSoon is false', () => {
  assert.equal(resolveSiteMode('', false), 'live');
  assert.equal(resolveSiteMode('?preview=maintenance', false), 'coming-soon');
});
