const internalTags = ['all', 'nav', 'post', 'posts', 'home', 'pages'];
const topics = (post) => (post.data.tags || []).filter((tag) => !internalTags.includes(tag));

/** Title of the page at `url`. Throws, so a dead link in the house breaks the build and not the site. */
export const titleByUrl = (all, url) => {
  const page = all.find((item) => item.url === url);
  if (!page) throw new Error(`titleByUrl: no page at ${url}`);
  return page.data.title;
};

/** Posts sharing the most (and the rarest) tags with the post at `url`; ties go to the newer one. */
export const relatedPosts = (posts, url, limit = 3) => {
  const current = posts.find((post) => post.url === url);
  if (!current) return [];
  const usage = {};
  posts.forEach((post) => topics(post).forEach((tag) => (usage[tag] = (usage[tag] || 0) + 1)));
  const own = new Set(topics(current));
  return posts
    .filter((post) => post !== current)
    .map((post) => ({
      post,
      score: topics(post).reduce((sum, tag) => sum + (own.has(tag) ? 1 / usage[tag] : 0), 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || (b.post.data.modified || b.post.date) - (a.post.data.modified || a.post.date))
    .slice(0, limit)
    .map(({ post }) => post);
};

/** `[{ id, text }]` for every h2 with an id in rendered HTML. */
export const toc = (html) =>
  [...String(html || '').matchAll(/<h2[^>]*\sid="([^"]+)"[^>]*>(.*?)<\/h2>/gs)].map(([, id, text]) => ({
    id,
    text: text.replace(/<[^>]+>/g, '').trim(),
  }));

/** Post source as plain Markdown, without template syntax. */
export const cleanMarkdown = (raw) => String(raw || '').replace(/{%-?\s*(end)?raw\s*-?%}/g, '').trim();

const stopWords = new Set(
  'the and for you your are was with that this from have has had not but can all our out its into will they them then than also just more some when what which there their were been how why who get got one two use used using very only about would could should here after over like make made most other these those any see now new via per did does'.split(' ')
);

/** Compact search entries: the unique words of each post, enough for full-text search. */
export const searchIndex = (posts) =>
  posts.map((post) => {
    const text = cleanMarkdown(post.rawInput)
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/\]\([^)]*\)|https?:\S+|<[^>]+>|\{[^}]*\}/g, ' ');
    const words = new Set((text.toLowerCase().match(/[\p{L}\d][\p{L}\d.-]*[\p{L}\d]/gu) || []).filter((w) => w.length > 2 && !stopWords.has(w)));
    return {
      title: post.data.title,
      url: post.url,
      year: (post.data.modified || post.date).getUTCFullYear(),
      tags: topics(post),
      headings: [...text.matchAll(/^##+ (.+)$/gm)].map((m) => m[1].trim()).join(' · '),
      words: [...words].sort().join(' '),
    };
  });
