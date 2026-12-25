import { prepare, query } from './search-core.js';

let dialog, input, list, note, entries, actions;
let active = 0;

const load = async () => {
  if (entries) return;
  const response = await fetch('/search.json');
  if (!response.ok) throw new Error(response.status);
  entries = prepare(await response.json());
};

const row = ({ href, run, title, detail }, i) => {
  const item = document.createElement('li');
  item.id = `hit-${i}`;
  item.setAttribute('role', 'option');
  const target = document.createElement('a');
  target.href = href || '#';
  target.tabIndex = -1;
  target.append(Object.assign(document.createElement('strong'), { textContent: title }));
  if (detail) target.append(Object.assign(document.createElement('small'), { textContent: detail }));
  if (run) {
    target.addEventListener('click', (event) => {
      event.preventDefault();
      run();
    });
  }
  item.append(target);
  return item;
};

const select = (next) => {
  const items = [...list.children];
  if (!items.length) return input.removeAttribute('aria-activedescendant');
  active = (next + items.length) % items.length;
  items.forEach((item, i) => item.setAttribute('aria-selected', String(i === active)));
  items[active].scrollIntoView({ block: 'nearest' });
  input.setAttribute('aria-activedescendant', items[active].id);
};

const update = () => {
  const text = input.value.trim();
  let rows;
  if (!text) {
    const posts = entries.filter((entry) => entry.date);
    rows = [
      ...posts.slice(0, 4).map((post) => ({ href: post.url, title: post.title, detail: post.date })),
      {
        title: 'Surprise me',
        detail: 'Open a random post',
        run: () => (location.href = posts[Math.floor(Math.random() * posts.length)].url),
      },
      { title: 'Flip the light switch', detail: 'Change between light and dark', run: actions.toggleTheme },
    ];
    note.textContent = 'Latest posts';
  } else {
    rows = query(entries, text).map(({ entry, heading }) => ({
      href: heading ? `${entry.url}#${heading[0]}` : entry.url,
      title: entry.title,
      detail: heading ? `Section: ${heading[1]}` : entry.description,
    }));
    note.textContent = rows.length
      ? `${rows.length} ${rows.length === 1 ? 'result' : 'results'}`
      : `Nothing found for “${text}”. Try a device or a brand.`;
  }
  list.replaceChildren(...rows.map(row));
  select(0);
};

const build = () => {
  dialog = document.createElement('dialog');
  dialog.className = 'search';
  dialog.setAttribute('aria-label', 'Search');
  dialog.innerHTML =
    '<form method="dialog"><input type="search" id="search-input" role="combobox" aria-expanded="true" aria-controls="search-hits" aria-label="Search posts" placeholder="Search posts, devices, topics" autocomplete="off" spellcheck="false"><button aria-label="Close search">Esc</button></form>' +
    '<p role="status"></p><ul id="search-hits" role="listbox" aria-label="Results"></ul>';
  document.body.append(dialog);
  input = dialog.querySelector('input');
  list = dialog.querySelector('ul');
  note = dialog.querySelector('p');
  input.addEventListener('input', () => entries && update());
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      select(active + (event.key === 'ArrowDown' ? 1 : -1));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      list.children[active]?.querySelector('a').click();
    }
  });
  dialog.addEventListener('click', (event) => event.target === dialog && dialog.close());
  list.addEventListener('click', (event) => event.target.closest('a[href*="#"]') && dialog.close());
};

export const open = async (options) => {
  actions = options;
  if (!dialog) build();
  if (dialog.open) return;
  input.value = '';
  dialog.showModal();
  try {
    await load();
    update();
  } catch {
    note.textContent = 'The search index did not load. The archive lists every post: /archive/';
  }
};
