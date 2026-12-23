import { existsSync, readFileSync } from 'node:fs';

/**
 * The built stylesheet as a <style> block (about 11 KB compressed): saves the one render-blocking
 * request. `yarn build` therefore runs PostCSS before Eleventy. Falls back to a <link> in dev.
 */
export const stylesheet = (href) => {
  const file = `./dist${href}`;
  return process.env.ELEVENTY_ENV === 'production' && existsSync(file)
    ? `<style>${readFileSync(file, 'utf8')}</style>`
    : `<link href="${href}" rel="stylesheet">`;
};
