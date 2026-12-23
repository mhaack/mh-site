const form = document.getElementById('search-form');
const input = document.getElementById('search-input');
const status = document.getElementById('search-status');
const results = document.getElementById('search-results');

const normalize = (text) => (text || '').toLowerCase().replace(/[-_]/g, ' ');

// Where a term is found decides how much it counts.
const score = (post, terms) => {
  let total = 0;
  for (const term of terms) {
    const points =
      (post.search.title.includes(term) ? 10 : 0) +
      (post.search.tags.includes(term) ? 5 : 0) +
      (post.search.headings.includes(term) ? 3 : 0) +
      (post.search.description.includes(term) ? 2 : 0) +
      (post.words.includes(term) ? 1 : 0);
    if (!points) return 0; // every term has to match
    total += points;
  }
  return total;
};

const element = (tag, className, text) => {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
};

const renderResult = (post) => {
  const li = element('li', 'bg-white dark:bg-gray-800 shadow-lg p-4 md:p-6', '');
  const heading = element('h2', 'text-2xl font-semibold', '');
  const link = element('a', 'no-underline hover:underline', post.title);
  link.href = post.url;
  heading.append(link);
  li.append(
    heading,
    element('p', 'my-2 text-base', post.description || ''),
    element('p', 'text-sm text-slate-600 dark:text-slate-300', [post.date, ...post.tags].join(' · '))
  );
  return li;
};

let index;
const loadIndex = () =>
  (index ??= fetch('/search.json')
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((posts) =>
      posts.map((post) => ({
        ...post,
        search: {
          title: normalize(post.title),
          tags: normalize(post.tags.join(' ')),
          headings: normalize(post.headings.map((heading) => heading.text).join(' ')),
          description: normalize(post.description),
        },
      }))
    ));

const search = async () => {
  const query = input.value.trim();
  history.replaceState(null, '', query ? `?q=${encodeURIComponent(query)}` : location.pathname);

  try {
    const posts = await loadIndex();
    if (query !== input.value.trim()) return; // typed on while loading

    const terms = normalize(query).split(/\s+/).filter(Boolean);
    const hits = terms.length
      ? posts
          .map((post) => ({ post, points: score(post, terms) }))
          .filter(({ points }) => points > 0)
          .sort((a, b) => b.points - a.points)
      : [];

    results.replaceChildren(...hits.map(({ post }) => renderResult(post)));
    status.textContent = !terms.length
      ? ''
      : hits.length
        ? `${hits.length} ${hits.length === 1 ? 'post' : 'posts'} found`
        : `Nothing found for “${query}”.`;
  } catch (error) {
    console.error(error);
    index = undefined; // allow a retry
    status.textContent = 'Search is not available right now.';
  }
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  search();
});
input.addEventListener('input', search);

input.value = new URLSearchParams(location.search).get('q') || '';
if (input.value) search();
input.focus();
