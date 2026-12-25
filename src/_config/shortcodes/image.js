import path from 'node:path';

// Readable name plus eleventy-img's content hash: a changed image gets a new URL,
// so /img/* can be cached as immutable.
export const imageFilename = (id, src, width, format) => {
  const extension = path.extname(src);
  const name = path.basename(src, extension);
  return `${name}-${id}-${width}w.${format}`;
};
