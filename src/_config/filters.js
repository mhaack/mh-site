import { toISOString, formatDate, readableDate, year } from './filters/dates.js';
import { head } from './filters/collectionHead.js';
import { category } from './filters/collectionCategory.js';
import { headings, withoutHeadingAnchors } from './filters/headings.js';
import { pageTags } from './filters/pageTags.js';
import { plainMarkdown } from './filters/plainMarkdown.js';
import { postCountForYear } from './filters/postCount.js';
import { readingTime } from './filters/readingTime.js';
import { relatedPosts } from './filters/relatedPosts.js';
import { homeSchema, postSchema } from './filters/structuredData.js';
import { popularPosts } from './filters/popularPosts.js';
import { pageStats } from './filters/pageStats.js';

const sortByLastModified = (collection) =>
  [...collection].sort((a, b) => {
    const dateA = a.data.modified || a.date;
    const dateB = b.data.modified || b.date;
    return new Date(dateB) - new Date(dateA);
  });

const byUrl = (posts, url) => posts.find((post) => post.url === url);

export default {
  toIsoString: toISOString,
  formatDate,
  readableDate,
  year,
  head,
  byUrl,
  category,
  headings,
  withoutHeadingAnchors,
  pageTags,
  plainMarkdown,
  postCountForYear,
  readingTime,
  relatedPosts,
  popularPosts,
  pageStats,
  sortByLastModified,
  homeSchema,
  postSchema,
};
