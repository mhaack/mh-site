const root = document.documentElement;
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

// --- Light switch -----------------------------------------------------------
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches);
const lightSwitch = document.getElementById('light');
const syncSwitch = () => lightSwitch?.setAttribute('aria-checked', String(!isDark()));

export const toggleTheme = () => {
  const next = isDark() ? 'light' : 'dark';
  // Same as the system again: forget the override
  if ((next === 'dark') === systemDark.matches) {
    delete root.dataset.theme;
    localStorage.removeItem('theme');
  } else {
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  }
  syncSwitch();
};
lightSwitch?.addEventListener('click', toggleTheme);
systemDark.addEventListener('change', syncSwitch);
syncSwitch();

// --- Search -----------------------------------------------------------------
let search;
// A failed load is forgotten, so the next click tries again
const loadSearch = () =>
  (search ??= import('./search.js').catch((error) => {
    search = undefined;
    throw error;
  }));
const openSearch = async () => {
  let module;
  try {
    module = await loadSearch();
  } catch {
    location.href = '/archive/';
    return;
  }
  module.open({ toggleTheme });
};
$$('[data-search]').forEach((element) => {
  element.addEventListener('click', (event) => {
    event.preventDefault();
    openSearch();
  });
  element.addEventListener('pointerenter', () => loadSearch().catch(() => {}), { once: true });
});
document.addEventListener('keydown', (event) => {
  const typing = event.target.closest?.('input, textarea, select, [contenteditable]');
  if ((event.key === 'k' && (event.metaKey || event.ctrlKey)) || (event.key === '/' && !typing)) {
    event.preventDefault();
    openSearch();
  }
});

// --- Copy code --------------------------------------------------------------
$$('.prose pre').forEach((pre) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  button.textContent = 'Copy';
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.querySelector('code').innerText);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Press Ctrl+C';
      getSelection().selectAllChildren(pre.querySelector('code'));
    }
    setTimeout(() => (button.textContent = 'Copy'), 2000);
  });
  const box = document.createElement('div');
  box.className = 'code';
  pre.replaceWith(box);
  box.append(pre, button);
});

// --- Videos: the player loads on click ----------------------------------------
$$('[data-video]').forEach((link) =>
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.className = 'video';
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1`;
    frame.title = 'YouTube video';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    link.replaceWith(frame);
    frame.focus();
  }),
);

// --- Table of contents: mark the section being read ----------------------------
const toc = document.querySelector('.toc');
if (toc) {
  const links = new Map($$('a', toc).map((link) => [decodeURIComponent(link.hash.slice(1)), link]));
  const targets = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  let queued = false;
  const mark = () => {
    queued = false;
    const current = targets.findLast((heading) => heading.getBoundingClientRect().top < innerHeight * 0.3);
    links.forEach((link, id) =>
      id === current?.id ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current'),
    );
  };
  addEventListener('scroll', () => queued || ((queued = true), requestAnimationFrame(mark)), { passive: true });
  mark();
}

// --- Lightbox -----------------------------------------------------------------
document.addEventListener('click', async (event) => {
  const link = event.target.closest('a.lightbox-link');
  if (!link) return;
  event.preventDefault();
  let module;
  try {
    module = await import('./lightbox.js');
  } catch {
    // Without the viewer, show the image on its own
    location.href = link.querySelector('img').currentSrc;
    return;
  }
  module.open(link);
});

// --- <is-land> (score widgets): load it when the first one comes into view ------
const islands = $$('is-land');
if (islands.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      import(/* @vite-ignore */ new URL('/assets/js/is-land.js', location.origin).href);
    },
    { rootMargin: '200px' },
  );
  islands.forEach((island) => observer.observe(island));
}

// --- Wide code and tables: scrollable with the keyboard too ---------------------
$$('.prose pre, .prose table').forEach((element) => {
  if (element.scrollWidth > element.clientWidth) element.tabIndex = 0;
});
