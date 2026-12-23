import { test } from 'node:test';
import assert from 'node:assert/strict';
import filters from '../src/_config/filters.js';
import { markdownLib } from '../src/_config/plugins/markdown.js';

test('toc lists h2 headings of rendered markdown, without h3 and markup', () => {
  const html = markdownLib.render('## One **bold**\n\ntext\n\n### Sub\n\n## Two & three');
  assert.deepEqual(filters.toc(html), [
    { id: 'one-bold', text: 'One bold' },
    { id: 'two-%26-three', text: 'Two &amp; three' },
  ]);
  assert.deepEqual(filters.toc(undefined), []);
});

const post = (url, date, ...tags) => ({ url, date: new Date(date), data: { tags: ['posts', ...tags] } });

test('relatedPosts prefers rare shared tags, skips itself and unrelated posts', () => {
  const posts = [
    post('/a/', '2024-01-01', 'home', 'solar'),
    post('/b/', '2024-01-02', 'home'),
    post('/c/', '2023-01-01', 'solar'),
    post('/d/', '2024-01-04', 'home'),
    post('/e/', '2024-01-05', 'aem'),
  ];
  assert.deepEqual(filters.relatedPosts(posts, '/a/').map((p) => p.url), ['/c/', '/d/', '/b/']);
  assert.deepEqual(filters.relatedPosts(posts, '/missing/'), []);
});

test('jsonScript cannot close the surrounding script element', () => {
  const json = filters.jsonScript({ a: '</script>"', b: undefined });
  assert.ok(!json.includes('<'));
  assert.deepEqual(JSON.parse(json), { a: '</script>"' });
});

test('searchWords keeps unique words and drops markup', () => {
  assert.equal(filters.searchWords('<p>MQTT &amp; <b>mqtt</b> für ESP32 is</p>'), 'mqtt für esp32');
});

test('formatNumber adds thousands separators', () => {
  assert.equal(filters.formatNumber(15843), '15,843');
});
