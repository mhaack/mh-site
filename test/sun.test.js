import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clock, roofPower, sunElevation, sunTimes, wallClock } from '../src/_js/sun.js';

const minutesUtc = (time) => (time % 86400000) / 60000;

test('the sun peaks at 90° - latitude + 23.4° on the summer solstice', () => {
  const noon = Date.UTC(2026, 5, 21, 11, 12); // solar noon in Leipzig
  assert.ok(Math.abs(sunElevation(noon) - 62.1) < 0.2, String(sunElevation(noon)));
});

test('day and night are equally long at the equinox (plus refraction)', () => {
  const day = Date.UTC(2026, 2, 20);
  const { rise, set } = sunTimes(day, day + 86400000);
  assert.ok(Math.abs((set - rise) / 60000 - 728) < 6, String((set - rise) / 60000));
});

test('winter solstice day length matches the sunrise equation (7 h 52 min)', () => {
  const day = Date.UTC(2026, 11, 22);
  const { rise, set } = sunTimes(day, day + 86400000);
  assert.ok(Math.abs((set - rise) / 60000 - 472) < 2);
  assert.ok(Math.abs(minutesUtc(rise) - (7 * 60 + 13)) < 3, clock(minutesUtc(rise)));
});

test('the roof makes nothing at night and stays below its peak power', () => {
  assert.equal(roofPower(-5), 0);
  assert.ok(roofPower(62) < 9.45 && roofPower(62) > 5);
});

test('wall clock follows Leipzig time, summer time included', () => {
  assert.equal(clock(wallClock(Date.UTC(2026, 0, 5, 12, 30)).minutes), '13:30');
  assert.equal(clock(wallClock(Date.UTC(2026, 6, 5, 12, 30)).minutes), '14:30');
});
