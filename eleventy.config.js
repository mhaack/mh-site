import dotenv from 'dotenv';
dotenv.config({ quiet: true });

import { EleventyRenderPlugin } from '@11ty/eleventy';
import { eleventyImageTransformPlugin } from '@11ty/eleventy-img';
import pluginNavigation from '@11ty/eleventy-navigation';
import pluginRSS from '@11ty/eleventy-plugin-rss';
import pluginSyntaxHighlight from '@11ty/eleventy-plugin-syntaxhighlight';

import { buildAssets } from './src/_config/assets.js';
import { getAllPosts, tagList } from './src/_config/collections.js';
import filters from './src/_config/filters.js';
import { htmlConfig } from './src/_config/plugins/compress-html.js';
import { githubBadge, videoFacade } from './src/_config/plugins/embeds.js';
import { markdownLib } from './src/_config/plugins/markdown.js';
import { imageFilename } from './src/_config/shortcodes/image.js';
import { ogImageUrl } from './src/_config/shortcodes/ogImageUrl.js';

export default async function (eleventyConfig) {
  // CSS and JS: bundled by esbuild, CSS is inlined per page type, JS gets hashed filenames
  eleventyConfig.addWatchTarget('./src/_css/');
  eleventyConfig.addWatchTarget('./src/_js/');
  eleventyConfig.addGlobalData('assets', () => buildAssets());

  // layout aliases
  eleventyConfig.addLayoutAlias('base', 'base.njk');
  eleventyConfig.addLayoutAlias('page', 'page.njk');
  eleventyConfig.addLayoutAlias('post', 'post.njk');

  // collections
  eleventyConfig.addCollection('posts', getAllPosts);
  eleventyConfig.addCollection('tagList', tagList);

  // plugins
  eleventyConfig.addPlugin(EleventyRenderPlugin);
  eleventyConfig.addPlugin(pluginRSS);
  eleventyConfig.addPlugin(pluginSyntaxHighlight);
  eleventyConfig.addPlugin(pluginNavigation);
  eleventyConfig.addPlugin(videoFacade);
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ['avif', 'webp', 'jpeg'],
    // Effort 2 instead of 4: a cold build takes a third of the time for slightly larger files
    sharpAvifOptions: { effort: 2 },
    widths: ['400', '650', '960', '1400'],
    htmlOptions: {
      imgAttributes: {
        loading: 'lazy',
        decoding: 'async',
        // "auto" for browsers that support it on lazy images, the rest is the fallback
        sizes: 'auto, (min-width: 48rem) 44rem, 100vw',
      },
      pictureAttributes: {},
    },
    filenameFormat: imageFilename,
  });
  eleventyConfig.addPlugin(htmlConfig);

  // markdown
  eleventyConfig.setLibrary('md', markdownLib);
  eleventyConfig.addPreprocessor('github-badge', 'md', (data, content) => githubBadge(content));

  // filters & shortcodes
  Object.entries(filters).forEach(([name, filter]) => eleventyConfig.addFilter(name, filter));
  eleventyConfig.addShortcode('ogImageUrl', ogImageUrl);
  eleventyConfig.addShortcode('year', () => `${new Date().getFullYear()}`);

  // static files
  ['src/assets/fonts/', 'src/assets/icons/', 'src/assets/video/', 'admin'].forEach((path) =>
    eleventyConfig.addPassthroughCopy(path),
  );
  eleventyConfig.addPassthroughCopy({
    'node_modules/speedlify2-score/speedlify2-score.js': 'assets/js/speedlify2-score.js',
    'node_modules/@11ty/is-land/is-land.js': 'assets/js/is-land.js',
    'src/_config/_redirects': '_redirects',
    'src/_config/_headers': '_headers',
  });

  return {
    markdownTemplateEngine: 'njk',
    dir: {
      output: 'dist',
      input: 'src',
      includes: '_includes',
      layouts: '_layouts',
    },
  };
}
