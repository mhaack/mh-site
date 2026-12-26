import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleSolar } from '../netlify/solar.js';
import { isFresh, isOutdated } from '../src/_js/sun.js';

const memoryStore = () => {
  const data = {};
  return { data, get: async (key) => data[key] ?? null, setJSON: async (key, value) => void (data[key] = value) };
};
const post = (body, authorization = 'Bearer secret') =>
  new Request('https://s.de/api/solar', { method: 'POST', headers: { authorization }, body });
const get = () => new Request('https://s.de/api/solar');

test('solar: stores the rounded output only, and returns it cacheable', async () => {
  const store = memoryStore();
  const options = { store, token: 'secret', now: 1000 };
  assert.equal((await handleSolar(post('{"kw":1.234,"grid":5}'), options)).status, 204);
  const response = await handleSolar(get(), options);
  assert.deepEqual(await response.json(), { kw: 1.2, time: 1000 });
  assert.match(response.headers.get('netlify-cdn-cache-control'), /max-age=300/);
});

test('solar: rejects a wrong or missing token, also when none is configured', async () => {
  const store = memoryStore();
  assert.equal((await handleSolar(post('{"kw":1}', 'Bearer nope'), { store, token: 'secret' })).status, 401);
  assert.equal((await handleSolar(post('{"kw":1}', 'Bearer undefined'), { store })).status, 401);
  assert.deepEqual(store.data, {});
});

test('solar: rejects anything that is not a plausible output', async () => {
  const store = memoryStore();
  for (const body of ['', 'null', '{}', '{"kw":"1"}', '{"kw":-1}', '{"kw":1200}']) {
    assert.equal((await handleSolar(post(body), { store, token: 'secret' })).status, 400, body);
  }
  assert.deepEqual(store.data, {});
});

test('solar: is empty before the first value, and old values do not count', async () => {
  assert.deepEqual(await (await handleSolar(get(), { store: memoryStore() })).json(), {});
  assert.equal(isFresh({}, 0), false);
  assert.equal(isFresh({ kw: 0, time: 0 }, 40 * 60000), true);
  assert.equal(isFresh({ kw: 1, time: 0 }, 50 * 60000), false);
  assert.equal(isOutdated({ kw: 1, time: 0 }, 11 * 3600000), false);
  assert.equal(isOutdated({ kw: 1, time: 0 }, 13 * 3600000), true);
  assert.equal(isOutdated({}, 13 * 3600000), false);
});
