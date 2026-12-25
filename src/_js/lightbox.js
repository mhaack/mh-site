let dialog,
  image,
  group = [],
  index = 0;

// The original file is not served, so take the largest candidate of the matching source
const largest = (link) => {
  const img = link.querySelector('img');
  const candidates = (img.srcset || '').split(',').map((part) => part.trim().split(/\s+/));
  const best = candidates.reduce((a, b) => (parseInt(b[1], 10) > parseInt(a[1], 10) ? b : a), candidates[0]);
  return best?.[0] || img.currentSrc || img.src;
};

const show = (next) => {
  index = (next + group.length) % group.length;
  const link = group[index];
  image.src = largest(link);
  image.alt = link.getAttribute('aria-label') || '';
  dialog.querySelector('.lightbox-count').textContent = group.length > 1 ? `${index + 1} / ${group.length}` : '';
};

const build = () => {
  dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label', 'Image viewer');
  dialog.innerHTML =
    '<button type="button" class="lightbox-close" aria-label="Close">×</button>' +
    '<img alt=""><p class="lightbox-count" aria-live="polite"></p>' +
    '<button type="button" data-step="-1" aria-label="Previous image">‹</button>' +
    '<button type="button" data-step="1" aria-label="Next image">›</button>';
  document.body.append(dialog);
  image = dialog.querySelector('img');
  dialog.addEventListener('click', (event) => {
    const step = event.target.dataset?.step;
    if (step) show(index + Number(step));
    else if (event.target !== image) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (group.length < 2) return;
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
};

export const open = (link) => {
  if (!dialog) build();
  group = [...(link.closest('.image-row, .image-bento') || document).querySelectorAll('a.lightbox-link')];
  dialog.querySelectorAll('[data-step]').forEach((button) => (button.hidden = group.length < 2));
  show(group.indexOf(link));
  dialog.showModal();
};
