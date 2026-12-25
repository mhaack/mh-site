// Counts by the same date the lists are grouped by: last update, else first publication
export const postCountForYear = (posts, year) =>
  posts.filter((post) => (post.data.modified || post.date).getUTCFullYear() === parseInt(year, 10)).length;
