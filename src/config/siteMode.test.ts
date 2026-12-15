import test from 'node:test';
import assert from 'node:assert/strict';
import { MAINTENANCE_COMING_SOON_MODE, resolveSiteMode } from './siteMode';

test('defaults to coming-soon mode while temporary maintenance is active', () => {
  assert.equal(MAINTENANCE_COMING_SOON_MODE, true);
  assert.equal(resolveSiteMode(''), 'coming-soon');
});

test('supports internal live preview query parameter', () => {
  assert.equal(resolveSiteMode('?preview=live', true), 'live');
  assert.equal(resolveSiteMode('?preview=LIVE', true), 'live');
});

test('switches to full live site when defaultComingSoon is false', () => {
  assert.equal(resolveSiteMode('', false), 'live');
  assert.equal(resolveSiteMode('?preview=maintenance', false), 'coming-soon');
});
