/**
 * Posts that share the most (and the rarest) tags with `page`, newest first on a tie.
 */
export const relatedPosts = (posts, page, limit = 3) => {
  const topics = (post) => (post.data.tags || []).filter((tag) => tag !== 'posts');
  const current = posts.find((post) => post.url === page.url);
  if (!current) return [];

  const usage = new Map();
  posts.forEach((post) => topics(post).forEach((tag) => usage.set(tag, (usage.get(tag) || 0) + 1)));

  const own = new Set(topics(current));
  return posts
    .filter((post) => post !== current)
    .map((post) => ({
      post,
      score: topics(post)
        .filter((tag) => own.has(tag))
        .reduce((sum, tag) => sum + Math.log(1 + posts.length / usage.get(tag)), 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.post.date - a.post.date)
    .slice(0, limit)
    .map(({ post }) => post);
};
