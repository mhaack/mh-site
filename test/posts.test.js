import { test } from 'node:test';
import assert from 'node:assert/strict';
import { titleByUrl, relatedPosts, toc, cleanMarkdown, searchIndex } from '../src/_config/filters/posts.js';
import { structuredData } from '../src/_config/filters/structuredData.js';
import { search } from '../src/assets/js/search.js';

const post = (url, title, tags, year, rawInput = '') => ({ url, date: new Date(Date.UTC(year, 5, 1)), rawInput, data: { title, tags: ['posts', ...tags] } });
const posts = [
  post('/a/', 'Zigbee sensors', ['zigbee', 'home'], 2024, '## Battery life\nThe [SONOFF](https://x.test/secret) lasts.\n```yaml\nhidden: code\n```'),
  post('/b/', 'Mailbox', ['zigbee'], 2020),
  post('/c/', 'Solar', ['solar'], 2025, 'Better than zigbee'),
  post('/d/', 'Solar again', ['solar'], 2026),
];

test('titleByUrl resolves titles and fails on dead links', () => {
  assert.equal(titleByUrl(posts, '/a/'), 'Zigbee sensors');
  assert.throws(() => titleByUrl(posts, '/nope/'));
});

test('relatedPosts only returns posts that share a topic, never the post itself', () => {
  assert.deepEqual(relatedPosts(posts, '/a/').map((p) => p.url), ['/b/']);
  assert.deepEqual(relatedPosts(posts, '/nope/'), []);
});

test('toc lists h2 headings with their ids', () => {
  assert.deepEqual(toc('<h2 id="one">One <em>more</em></h2><h3 id="x">X</h3><h2>No id</h2>'), [{ id: 'one', text: 'One more' }]);
});

test('cleanMarkdown removes raw blocks', () => {
  assert.equal(cleanMarkdown('{% raw %}{{ x }}{% endraw %}'), '{{ x }}');
});

test('search: titles before body, all terms required, no code or link targets', () => {
  const index = searchIndex(posts);
  assert.deepEqual(search(index, 'zigbee').map((p) => p.url), ['/a/', '/b/', '/c/']);
  assert.deepEqual(search(index, 'zigbee batt').map((p) => p.url), ['/a/']);
  assert.equal(search(index, 'sonoff').length, 1);
  assert.equal(search(index, 'secret').length, 0);
  assert.equal(search(index, 'hidden').length, 0);
});

test('structuredData survives quotes and closing script tags in titles', () => {
  const site = { url: 'https://example.com', name: 'S', author: {}, socialLinks: [] };
  const html = structuredData({ url: '/a/' }, { site, layout: 'post', title: 'A "b" </script>', date: new Date(0) });
  assert.equal(html.match(/<\/script>/g).length, 1);
  assert.equal(JSON.parse(html.replace(/^<script[^>]*>|<\/script>$/g, ''))['@graph'][0].headline, 'A "b" </script>');
});
