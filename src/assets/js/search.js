// Search dialog. Loaded on demand by site.js.

/** Every term has to match somewhere; where it matches decides the order. */
export function search(index, query) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return index;
  const starts = (text, term) => ` ${text.toLowerCase().replace(/[^\p{L}\d.]+/gu, ' ')}`.includes(` ${term.replace(/[^\p{L}\d.]+/gu, ' ')}`);
  return index
    .map((post) => {
      let score = 0;
      for (const term of terms) {
        const s =
          (starts(post.title, term) && 20) ||
          (post.tags.some((tag) => starts(tag, term)) && 8) ||
          (starts(post.headings, term) && 5) ||
          (starts(post.words, term) && 1);
        if (!s) return null;
        score += s;
      }
      return { post, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map(({ post }) => post);
}

let dialog, input, list, hint, index, selected = 0;

function render() {
  const results = index ? search(index, input.value).slice(0, 12) : [];
  selected = 0;
  list.replaceChildren(
    ...results.map((post, i) => {
      const li = document.createElement('li');
      li.role = 'option';
      li.id = `search-${i}`;
      const a = document.createElement('a');
      a.href = post.url;
      a.tabIndex = -1;
      const title = document.createElement('b');
      title.textContent = post.title;
      const info = document.createElement('small');
      info.textContent = [post.year, ...post.tags].join(' · ');
      a.append(title, info);
      li.append(a);
      li.addEventListener('pointermove', () => select(i));
      return li;
    })
  );
  hint.textContent = !index ? 'Loading …' : results.length ? '' : `Nothing found for “${input.value.trim()}”.`;
  hint.hidden = !hint.textContent;
  select(0);
}

function select(i) {
  const items = list.children;
  if (!items.length) return input.removeAttribute('aria-activedescendant');
  items[selected]?.setAttribute('aria-selected', 'false');
  selected = (i + items.length) % items.length;
  items[selected].setAttribute('aria-selected', 'true');
  items[selected].scrollIntoView({ block: 'nearest' });
  input.setAttribute('aria-activedescendant', items[selected].id);
}

function build() {
  dialog = document.createElement('dialog');
  dialog.className = 'search';
  dialog.setAttribute('aria-label', 'Search');
  dialog.innerHTML =
    '<input type="search" role="combobox" aria-expanded="true" aria-controls="search-list" aria-label="Search all posts" placeholder="Search all posts" autocomplete="off" spellcheck="false">' +
    '<p role="status"></p><ul role="listbox" id="search-list" aria-label="Results"></ul>';
  document.body.append(dialog);
  input = dialog.querySelector('input');
  list = dialog.querySelector('ul');
  hint = dialog.querySelector('p');
  input.addEventListener('input', render);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') select(selected + 1);
    else if (e.key === 'ArrowUp') select(selected - 1);
    else if (e.key === 'Enter' && !e.isComposing) list.children[selected]?.firstChild.click();
    else return;
    e.preventDefault();
  });
  dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());
}

export async function open() {
  if (!dialog) build();
  if (dialog.open) return;
  dialog.showModal();
  input.select();
  render();
  if (index) return;
  try {
    const response = await fetch('/search.json');
    if (!response.ok) throw new Error(response.status);
    index = await response.json();
    render();
  } catch {
    hint.innerHTML = 'Search is not available right now. Try the <a href="/archive/">archive</a>.';
  }
}
