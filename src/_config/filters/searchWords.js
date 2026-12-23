/** Unique lower-case words (3+ characters) of rendered HTML, code included, as one string for the search index. */
export const searchWords = (content) => {
  const text = String(content || '')
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[#\w]+;/g, ' ')
    .toLowerCase();
  return [...new Set(text.match(/[\p{L}\p{N}]{3,}/gu) || [])].join(' ');
};
