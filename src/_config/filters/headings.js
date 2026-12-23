const decode = (text) =>
  text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

/**
 * h2/h3 of rendered post content, for the table of contents and the search index.
 */
export const headings = (html) =>
  [...String(html ?? '').matchAll(/<h([23])[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g)].map(
    ([, level, id, inner]) => ({
      level: Number(level),
      id,
      text: decode(
        inner
          .replace(/<a class="heading-anchor"[\s\S]*?<\/a>/g, '')
          .replace(/<[^>]+>/g, '')
          .trim(),
      ),
    }),
  );
