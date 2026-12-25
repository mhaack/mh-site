import { test } from 'node:test';
import assert from 'node:assert/strict';
import { headings, withoutHeadingAnchors } from '../src/_config/filters/headings.js';
import { plainMarkdown } from '../src/_config/filters/plainMarkdown.js';
import { postCountForYear } from '../src/_config/filters/postCount.js';
import { relatedPosts } from '../src/_config/filters/relatedPosts.js';
import { postSchema } from '../src/_config/filters/structuredData.js';
import { githubBadge, renderVideos } from '../src/_config/plugins/embeds.js';
import { markdownLib, slugify } from '../src/_config/plugins/markdown.js';
import { prepare, query } from '../src/_js/search-core.js';

test('headings come out as plain text, without the anchor', () => {
  const html = markdownLib.render('## Kitchen & `bath`\n\ntext\n\n### Fridge');
  assert.deepEqual(
    headings(html).map(({ level, text }) => [level, text]),
    [
      [2, 'Kitchen & bath'],
      [3, 'Fridge'],
    ],
  );
});

test('a YouTube link on its own line becomes a click-to-load player', () => {
  const html = renderVideos(markdownLib.render('https://www.youtube.com/watch?v=i6dJVELaB_o&t=1s'));
  assert.ok(html.includes('data-video="i6dJVELaB_o"'));
  assert.ok(!html.includes('<iframe'));
});

test('a YouTube link inside text stays a link', () => {
  const html = renderVideos(markdownLib.render('See [this](https://youtu.be/ryUNHPJ3leY) video'));
  assert.ok(!html.includes('data-video'));
});

test('github badges support short names and full URLs', () => {
  assert.ok(githubBadge('<github-badge repo="a/b"></github-badge>').includes('href="https://github.com/a/b"'));
  assert.ok(
    githubBadge('<github-badge repo="https://github.com/a/b" label="X & Y"></github-badge>').includes('>X &amp; Y</a>'),
  );
});

test('markdown export drops template tags and unpublished image files', () => {
  const md = plainMarkdown(
    '{% raw %}\n{{ x }}\n{% endraw %}\n![Plan](/assets/a.png){class="small"} [Post](/a/)',
    'https://s.de',
  );
  assert.equal(md, '{{ x }}\n*[Image: Plan]* [Post](https://s.de/a/)');
});

const post = (url, tags, date, modified) => ({
  url,
  date: new Date(date),
  data: { tags: ['posts', ...tags], modified },
});

test('related posts prefer rare shared tags and never include the post itself', () => {
  const posts = [
    post('/a/', ['solar', 'home'], '2024-01-01'),
    post('/b/', ['home'], '2025-01-01'),
    post('/c/', ['solar'], '2023-01-01'),
    post('/d/', ['home'], '2022-01-01'),
    post('/e/', ['work'], '2025-01-01'),
  ];
  assert.deepEqual(
    relatedPosts(posts, { url: '/a/' }).map((p) => p.url),
    ['/c/', '/b/', '/d/'],
  );
});

test('an updated post counts for the year it was updated in', () => {
  const posts = [post('/a/', [], '2024-05-01', new Date('2026-01-01')), post('/b/', [], '2024-05-01')];
  assert.equal(postCountForYear(posts, '2024'), 1);
  assert.equal(postCountForYear(posts, '2026'), 1);
});

test('structured data cannot break out of its script tag', () => {
  const site = { url: 'https://s.de', language: 'en', author: { name: 'M' }, socialLinks: [] };
  const json = postSchema(site, { url: '/a/', title: '433Mhz <-> "MQTT"</script>', date: '2024-01-01', tags: [] });
  assert.ok(!json.includes('<'));
  assert.equal(JSON.parse(json)['@graph'][0].headline, '433Mhz <-> "MQTT"</script>');
});

test('search needs every word, ranks titles first and finds sections', () => {
  const entries = prepare([
    { url: '/a/', title: 'Cameras', description: 'Zigbee is mentioned here', tags: [], headings: [] },
    { url: '/b/', title: 'Zigbee sensors', description: '', tags: [], headings: [['battery', 'Battery life']] },
  ]);
  assert.deepEqual(
    query(entries, 'zigbee').map((hit) => hit.entry.url),
    ['/b/', '/a/'],
  );
  assert.equal(query(entries, 'zigbee battery').length, 1);
  assert.deepEqual(query(entries, 'battery')[0].heading, ['battery', 'Battery life']);
  assert.equal(query(entries, 'zigbee toaster').length, 0);
});

test('search treats straight and curly apostrophes the same', () => {
  const entries = prepare([{ url: '/a/', title: "Mia's Dino Facts", tags: [], headings: [['next', 'What’s Next']] }]);
  assert.equal(query(entries, 'mia’s').length, 1);
  assert.deepEqual(query(entries, "what's next")[0].heading, ['next', 'What’s Next']);
});

test('feed content has no heading anchors', () => {
  const html = withoutHeadingAnchors(markdownLib.render('## Kitchen\n\n[Link](/a/)'));
  assert.match(html, /<h2[^>]*>Kitchen<\/h2>/);
  assert.ok(html.includes('<a href="/a/">Link</a>'));
});

test('heading ids contain only letters, digits and dashes', () => {
  assert.equal(slugify('Step 1: Prepare Your Reolink Camera'), 'step-1-prepare-your-reolink-camera');
  assert.equal(slugify('What’s Next?'), 'whats-next');
  assert.equal(slugify('Arlo & Home Assistant'), 'arlo-home-assistant');
  assert.equal(slugify('Café für Verstöße'), 'cafe-fuer-verstoesse');
  assert.equal(slugify('???'), 'section');
  assert.match(markdownLib.render('## Why?\n\n## Why!'), /id="why"[\s\S]*id="why-1"/);
});
