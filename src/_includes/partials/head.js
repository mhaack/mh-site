(() => {
  let theme;
  try { theme = localStorage.getItem('theme'); } catch { /* storage blocked */ }
  document.documentElement.dataset.theme = theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const morph = (transition, url, order) => {
    if (!transition || !url) return;
    const find = {
      card: () => document.querySelector(`.post-card a[href="${CSS.escape(new URL(url).pathname)}"] img`),
      hero: () => document.querySelector('.post-hero :is(img, video)'),
    };
    const picture = find[order[0]]() || find[order[1]]();
    if (!picture) return;
    picture.style.viewTransitionName = 'post-picture';
    transition.finished.finally(() => (picture.style.viewTransitionName = ''));
  };
  addEventListener('pageswap', (e) => morph(e.viewTransition, e.activation?.entry?.url, ['card', 'hero']));
  addEventListener('pagereveal', (e) => morph(e.viewTransition, window.navigation?.activation?.from?.url, ['hero', 'card']));
})();
