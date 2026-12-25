const decode = (text) =>
  text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

/** Removes the "#" links of the headings, for places without the site's CSS (feeds). */
export const withoutHeadingAnchors = (html) =>
  String(html ?? '').replace(/\s*<a class="heading-anchor"[\s\S]*?<\/a>/g, '');

/**
 * h2/h3 of rendered post content, for the table of contents and the search index.
 */
export const headings = (html) =>
  [...String(html ?? '').matchAll(/<h([23])[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g)].map(
    ([, level, id, inner]) => ({
      level: Number(level),
      id,
      text: decode(
        withoutHeadingAnchors(inner)
          .replace(/<[^>]+>/g, '')
          .trim(),
      ),
    }),
  );
