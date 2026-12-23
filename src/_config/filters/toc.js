/** Top-level (h2) headings of rendered post HTML as [{ id, text }]; text is still HTML-escaped. */
export const toc = (content) =>
  [...String(content || '').matchAll(/<h2[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map(([, id, html]) => ({
    id,
    text: html.replace(/<[^>]*>/g, '').trim(),
  }));
