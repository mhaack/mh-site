import dotenv from 'dotenv';
dotenv.config({ quiet: true });


import { getAllPosts, tagList } from './src/_config/collections.js';
import filters from './src/_config/filters.js';
import plugins from './src/_config/plugins.js';
import shortcodes from './src/_config/shortcodes.js';
import { imageFilename } from './src/_config/shortcodes/image.js';

export default async function (eleventyConfig) {
  eleventyConfig.addWatchTarget('./src/assets/**/*.{css,js,svg,png,jpeg}');
  eleventyConfig.addWatchTarget('./src/_includes/**/*.{webc}');

  // layout aliases
  eleventyConfig.addLayoutAlias('base', 'base.njk');
  eleventyConfig.addLayoutAlias('page', 'page.njk');
  eleventyConfig.addLayoutAlias('post', 'post.njk');
  eleventyConfig.addLayoutAlias('tags', 'tags.njk');

  // setup collections
  eleventyConfig.addCollection('posts', getAllPosts);
  eleventyConfig.addCollection('tagList', tagList);

  // setup plugins
  eleventyConfig.addPlugin(plugins.htmlConfig);
  eleventyConfig.addPlugin(plugins.EleventyRenderPlugin);
  eleventyConfig.addPlugin(plugins.pluginRSS);
  eleventyConfig.addPlugin(plugins.pluginSyntaxHighlight);
  eleventyConfig.addPlugin(plugins.pluginNavigation);
  eleventyConfig.addPlugin(plugins.pluginYouTube);

  eleventyConfig.addPlugin(plugins.webc, {
    components: ['./src/_includes/components/*.webc'],
    useTransform: true
  });

  eleventyConfig.addPlugin(plugins.eleventyImageTransformPlugin, {
    formats: ['webp', 'jpeg'],
    widths: ['650', '960', '1400'],
    htmlOptions: {
      imgAttributes: {
        loading: 'lazy',
        decoding: 'async',
        sizes: 'auto'
      },
      pictureAttributes: {}
    },
    filenameFormat: imageFilename,
  });

  // setup markdown library
  eleventyConfig.setLibrary('md', plugins.markdownLib);

  // setup filters
  eleventyConfig.addFilter('toIsoString', filters.toISOString);
  eleventyConfig.addFilter('formatDate', filters.formatDate);
  eleventyConfig.addFilter('readableDate', filters.readableDate);
  eleventyConfig.addFilter('year', filters.year);
  eleventyConfig.addFilter('head', filters.head);
  eleventyConfig.addFilter('category', filters.category);
  eleventyConfig.addFilter('pageTags', filters.pageTags);
  eleventyConfig.addFilter('postCountForYear', filters.postCountForYear);
  eleventyConfig.addFilter('postCountForMonth', filters.postCountForMonth);
  eleventyConfig.addFilter('readingTime', filters.readingTime);
  eleventyConfig.addFilter('popularPosts', filters.popularPosts);
  eleventyConfig.addFilter('pageStats', filters.pageStats);
  eleventyConfig.addFilter('currentPage', filters.currentPage);
  eleventyConfig.addFilter('titleByUrl', filters.titleByUrl);
  eleventyConfig.addFilter('relatedPosts', filters.relatedPosts);
  eleventyConfig.addFilter('toc', filters.toc);
  eleventyConfig.addFilter('cleanMarkdown', filters.cleanMarkdown);
  eleventyConfig.addFilter('searchIndex', filters.searchIndex);
  eleventyConfig.addFilter('structuredData', filters.structuredData);
  eleventyConfig.addFilter('stylesheet', filters.stylesheet);
  eleventyConfig.addFilter('sortByLastModified', filters.sortByLastModified);

  // setup shortcodes
  eleventyConfig.addShortcode('image', shortcodes.imageShortcode);
  eleventyConfig.addShortcode('ogImageUrl', shortcodes.ogImageUrl);
  eleventyConfig.addShortcode('year', () => `${new Date().getFullYear()}`);


  ['src/assets/js/', 'src/assets/fonts/', 'src/assets/icons/', 'src/assets/video/', 'admin', 'netlify/edge-functions'].forEach(path =>
    eleventyConfig.addPassthroughCopy(path)
  );

  // The home page and 404 page both inline the house script
  eleventyConfig.addWatchTarget('./src/_includes/house/');

  eleventyConfig.addPassthroughCopy({
    'node_modules/speedlify2-score/speedlify2-score.js': 'assets/js/speedlify2-score.js',
    'node_modules/@11ty/is-land/is-land.js': 'assets/js/is-land.js',
    'src/_includes/components/*.js': 'assets/js/',
    'src/_config/_redirects': '_redirects',
    'src/_config/_headers': '_headers'
  });

  // general config
  return {
    markdownTemplateEngine: 'njk',

    dir: {
      output: 'dist',
      input: 'src',
      includes: '_includes',
      layouts: '_layouts'
    }
  };
};
