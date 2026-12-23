const topics = (post) => (post.data.tags || []).filter((tag) => tag !== 'posts');

/** Posts sharing the most tags with `url`. Rare tags count more than common ones; newer posts win ties. */
export const relatedPosts = (posts, url, limit = 3) => {
  const current = posts.find((post) => post.url === url);
  if (!current) return [];

  const usage = {};
  posts.flatMap(topics).forEach((tag) => (usage[tag] = (usage[tag] || 0) + 1));

  const wanted = new Set(topics(current));
  return posts
    .filter((post) => post !== current)
    .map((post) => ({
      post,
      score: topics(post).reduce((sum, tag) => sum + (wanted.has(tag) ? 1 / usage[tag] : 0), 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.post.date - a.post.date)
    .slice(0, limit)
    .map(({ post }) => post);
};
