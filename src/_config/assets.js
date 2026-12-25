import { build } from 'esbuild';
import path from 'node:path';

const isProd = process.env.ELEVENTY_ENV === 'production';
const target = ['chrome111', 'firefox115', 'safari16.4'];

const css = async (name) => {
  const { outputFiles } = await build({
    entryPoints: [`src/_css/${name}.css`],
    bundle: true,
    write: false,
    minify: isProd,
    external: ['/assets/*'],
    target,
  });
  return outputFiles[0].text.trim();
};

/**
 * Bundles src/_css and src/_js.
 * Returns the CSS as strings (inlined in <head>, so a first visit needs no
 * render-blocking request), the hashed URL of site.js and the homepage script.
 */
export const buildAssets = async () => {
  const [core, home, post, opengraph, house, js] = await Promise.all([
    css('core'),
    css('home'),
    css('post'),
    css('opengraph'),
    // Inlined next to the scene, so the sky is right on the first paint
    build({ entryPoints: ['src/_js/house.js'], bundle: true, write: false, format: 'iife', minify: isProd, target }),
    build({
      entryPoints: ['src/_js/site.js'],
      outdir: 'dist/assets/bundle',
      entryNames: isProd ? '[name]-[hash]' : '[name]',
      chunkNames: isProd ? '[name]-[hash]' : '[name]',
      bundle: true,
      splitting: true,
      format: 'esm',
      minify: isProd,
      metafile: true,
      target,
    }),
  ]);

  const urls = {};
  for (const [file, { entryPoint }] of Object.entries(js.metafile.outputs)) {
    if (entryPoint) urls[path.basename(entryPoint, '.js')] = `/${path.relative('dist', file)}`;
  }

  return { css: { core, home, post, opengraph }, js: { ...urls, houseInline: house.outputFiles[0].text.trim() } };
};
