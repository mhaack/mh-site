const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

/**
 * <github-badge repo="owner/name" label="..."></github-badge> in a post becomes a plain link.
 */
export const githubBadge = (content) =>
  content.replace(/<github-badge\s+([^>]*?)\/?>(\s*<\/github-badge>)?/g, (match, attributes) => {
    const repo = attributes.match(/repo="([^"]+)"/)?.[1];
    if (!repo) return match;
    const label = attributes.match(/label="([^"]+)"/)?.[1] ?? 'Source code on GitHub';
    const url = repo.startsWith('https://') ? repo : `https://github.com/${repo}`;
    return `<a class="badge" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
  });

const YOUTUBE_PARAGRAPH =
  /<p>\s*(?:<a [^>]*>)?\s*https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})[^\s<]*\s*(?:<\/a>)?\s*<\/p>/g;

/**
 * A YouTube link on its own line becomes a click-to-load player: nothing is
 * requested from Google until the visitor presses play. Without JS it is a link.
 */
export const renderVideos = (html) =>
  html.replace(
    YOUTUBE_PARAGRAPH,
    (_, id) =>
      `<a class="video" data-video="${id}" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Play video</span><small>Loads the player from YouTube</small></a>`,
  );

export const videoFacade = (eleventyConfig) => {
  eleventyConfig.addTransform('video-facade', (content, outputPath) =>
    outputPath && outputPath.endsWith('.html') ? renderVideos(content) : content,
  );
};
