import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// sun.js is inlined into the page as a classic script, so evaluate it the same way.
const source = readFileSync(new URL('../src/_includes/house/sun.js', import.meta.url), 'utf8');
const { sunElevation, sunTimes, moonPhase } = new Function(`${source}; return { sunElevation, sunTimes, moonPhase };`)();
const LEIPZIG = [51.34, 12.37];

test('summer solstice in Leipzig: noon height and a 16.5 hour day', () => {
  const day = Date.UTC(2026, 5, 21);
  const { sunrise, sunset } = sunTimes(day, ...LEIPZIG);
  assert.ok(Math.abs(sunElevation((sunrise + sunset) / 2, ...LEIPZIG) - (90 - 51.34 + 23.44)) < 0.1);
  assert.ok(Math.abs((sunset - sunrise) / 36e5 - 16.5) < 0.2);
});

test('sunrise and sunset agree with the sun height', () => {
  for (const month of [0, 3, 6, 9, 11]) {
    const { sunrise, sunset } = sunTimes(Date.UTC(2026, month, 15), ...LEIPZIG);
    for (const t of [sunrise, sunset]) assert.ok(Math.abs(sunElevation(t, ...LEIPZIG) + 0.833) < 0.15);
  }
});

test('moon phase: known new moon and full moon', () => {
  const newMoon = moonPhase(Date.UTC(2024, 3, 8, 18, 21));
  assert.ok(Math.min(newMoon, 1 - newMoon) < 0.03);
  assert.ok(Math.abs(moonPhase(Date.UTC(2025, 2, 14, 6, 55)) - 0.5) < 0.03);
});
