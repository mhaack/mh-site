/**
 * The markdown source of a post, cleaned up for reading outside the site
 * (served as /<post>/index.md for AI agents and other tools).
 */
export const plainMarkdown = (source, siteUrl) =>
  String(source ?? '')
    .replace(/^\s*\{% (end)?raw %\}\s*\n/gm, '')
    .replace(/!\[([^\]]*)\]\([^)]*\)(\{[^}]*\})?/g, (_, alt) => (alt ? `*[Image: ${alt}]*` : ''))
    .replace(/\]\(\//g, `](${siteUrl}/`)
    .trim();
