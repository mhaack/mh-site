// Runs on every page, keep it small.
const root = document.documentElement;

// Light switch: follows the system until somebody uses it.
const lightSwitch = document.getElementById('light-switch');
const store = {
  get: () => { try { return localStorage.getItem('theme'); } catch { return null; } },
  set: (v) => { try { localStorage.setItem('theme', v); } catch { /* private mode */ } },
};
function setTheme(theme) {
  root.dataset.theme = theme;
  lightSwitch?.setAttribute('aria-checked', theme === 'light');
}
setTheme(root.dataset.theme || 'light');
lightSwitch?.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  store.set(theme);
  setTheme(theme);
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => store.get() || setTheme(e.matches ? 'dark' : 'light'));

// Search: the button is a link to the archive if this script does not run.
const openSearch = () => import('./search.js').then((m) => m.open());
document.getElementById('open-search')?.addEventListener('click', (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  openSearch();
});
addEventListener('keydown', (e) => {
  const typing = e.target.closest?.('input, textarea, select, [contenteditable]');
  if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)) {
    e.preventDefault();
    openSearch();
  }
});

// Current section in the table of contents.
const tocLinks = [...document.querySelectorAll('.toc a')];
if (tocLinks.length) {
  // Folded on phones, open next to the text on wide screens.
  document.querySelector('.toc details').open = matchMedia('(min-width: 1024px)').matches;
  const headings = tocLinks.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
  const update = () => {
    let current = -1;
    headings.forEach((h, i) => { if (h && h.getBoundingClientRect().top < innerHeight * 0.2 + 1) current = i; });
    tocLinks.forEach((a, i) => (i === current ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  const io = new IntersectionObserver(update, { rootMargin: '0px 0px -80% 0px' });
  headings.forEach((h) => h && io.observe(h));
}
