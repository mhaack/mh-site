/*
 * A day in our house: scrolling through the pinned hero flies the camera from room to room.
 * `at` is the position in scenes: 0 = the whole house, 1 = first scene, ... A scene without a place shows the whole house.
 */
const SCREENS = 0.8; // screens of scrolling per scene

const clamp = (value) => Math.min(1, Math.max(0, value));
const part = (value, from, to) => clamp((value - from) / (to - from));
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
const lerp = (a, b, t) => a + (b - a) * t;

export const createTour = (hero, draw) => {
  const stage = hero.querySelector('.stage');
  const pan = hero.querySelector('.house-pan');
  const house = hero.querySelector('.house');
  const text = hero.querySelector('.hero-text');
  const skyline = hero.querySelector('.skyline');
  const list = hero.querySelector('.tour');
  const scenes = [...list.children].map((element) => {
    const [hours, minutes] = element.dataset.time.split(':').map(Number);
    const { id, x, y, width, side } = element.dataset;
    return { element, id, x: +x, y: +y, width: +width, side, minutes: hours * 60 + minutes };
  });
  const last = scenes.length;
  const tour = { at: 0, minutes: (now) => now };

  let stops; // one camera position per whole number of `at`
  let start; // scroll position where the stage sticks
  let length; // pixels of scrolling for the whole tour
  let unit; // pixels per unit of the drawing
  let origin; // where the house sits on the screen without the camera
  let panned = pan.scrollLeft;
  let touring = false;
  let goal = 0;
  let frame = 0;
  let before;

  // On phones the scene scrolls sideways. The camera takes that over while it is moving.
  const setTouring = (on) => {
    if (on === touring) return;
    if (on) panned = pan.scrollLeft;
    touring = on;
    hero.classList.toggle('is-touring', on);
    if (!on) pan.scrollLeft = panned;
  };

  const measure = () => {
    const view = { width: document.documentElement.clientWidth, height: document.documentElement.clientHeight };
    const wide = matchMedia('(min-width: 62rem)').matches;
    const top = Math.min(0, view.height - stage.offsetHeight);
    unit = house.offsetWidth / 960;
    if (!touring) panned = pan.scrollLeft;
    origin = { x: pan.offsetLeft + house.offsetLeft - panned, y: pan.offsetTop + house.offsetTop + top };
    stage.style.top = `${top}px`;
    length = last * SCREENS * view.height;
    hero.style.height = `${stage.offsetHeight + length}px`;
    start = hero.getBoundingClientRect().top + scrollY - top;

    // Desktop: the subject stands beside the text. Phone: above it.
    const bar = hero.querySelector('.earth-bar').offsetHeight;
    list.style.setProperty('--bar', `${bar}px`);
    const caption = wide ? 0 : Math.max(...scenes.map(({ element }) => element.offsetHeight));
    const free = view.height - bar - caption;
    const outside = { x: 450, y: 320, zoom: 1, left: origin.x + 450 * unit, top: origin.y + 320 * unit };
    stops = [
      outside,
      ...scenes.map(({ x, y, width, side }) => {
        if (!x) return wide ? outside : { ...outside, left: view.width / 2, top: free - 226 * unit };
        return {
          x,
          y,
          zoom: Math.max(1.15, Math.min((view.width * (wide ? 0.44 : 0.98)) / (width * unit), free / (150 * unit))),
          left: view.width * (wide ? (side === 'left' ? 0.69 : 0.31) : 0.5),
          top: free * (wide ? 0.55 : 0.52),
        };
      }),
    ];
  };

  const paint = () => {
    const { at } = tour;
    const from = Math.min(last - 1, Math.floor(at));
    // Rest on every scene, travel in between
    const move = ease(part(at - from, from === 0 ? 0 : 0.26, from === last - 1 ? 1 : 0.74));
    const [a, b] = [stops[from], stops[from + 1]];
    const inside = from > 0 && from < last - 1;
    const zoom = a.zoom * (b.zoom / a.zoom) ** move * (inside ? 1 - 0.18 * Math.sin(Math.PI * move) : 1);
    const x = lerp(a.left, b.left, move) - origin.x - lerp(a.x, b.x, move) * unit * zoom;
    const y = lerp(a.top, b.top, move) - origin.y - lerp(a.y, b.y, move) * unit * zoom;

    setTouring(at > 0.001);
    if (!touring) {
      house.style.transform = skyline.style.transform = text.style.cssText = '';
    } else {
      house.style.transform = `translate(${(x - (pan.scrollLeft ? 0 : panned)).toFixed(2)}px, ${y.toFixed(2)}px) scale(${zoom.toFixed(4)})`;
      // The hills are further away, so they move less
      const drop = y + 540 * unit * (zoom - 1);
      skyline.style.transform = `translate(${(x * 0.05).toFixed(1)}px, ${(Math.max(0, drop) * 0.45).toFixed(1)}px) scale(${(1 + (zoom - 1) * 0.12).toFixed(3)})`;
      const gone = part(at, 0.08, 0.42);
      text.style.cssText = `opacity:${1 - gone};translate:0 ${(-gone * 60).toFixed(1)}px;${gone === 1 ? 'visibility:hidden' : ''}`;
    }
    hero.style.setProperty('--zoom', zoom.toFixed(4));

    let current = '';
    scenes.forEach(({ element, id }, i) => {
      const distance = at - i - 1;
      const seen = Math.min(part(distance, -0.4, -0.24), 1 - part(distance, 0.26, 0.4));
      element.style.cssText = `opacity:${seen.toFixed(3)};translate:0 ${((distance < 0 ? 1 - seen : seen - 1) * 28).toFixed(1)}px;visibility:${seen ? 'visible' : 'hidden'}`;
      if (seen > 0.5) current = id;
    });
    if (hero.dataset.scene !== current) hero.dataset.scene = current;

    // The car leaves in the morning and drives back into the carport when the camera gets there
    const carport = scenes.findIndex(({ id }) => id === 'carport') + 1;
    const away =
      at < carport - 0.6 ? ease(part(at, 0.05, 0.8)) : 1 - (1 - (1 - part(at, carport - 0.5, carport - 0.05)) ** 3);
    hero.style.setProperty('--car', (away * 640).toFixed(1));
    hero.classList.toggle('is-gone', away > 0.004);
    hero.classList.toggle('is-plugged', at >= carport);

    tour.minutes = (now) => {
      const times = [now, ...scenes.map(({ minutes }) => minutes)];
      return lerp(times[from], times[from + 1], move);
    };
    draw();
  };

  const tick = (time) => {
    const passed = Math.min(64, time - before);
    before = time;
    tour.at += (goal - tour.at) * (1 - Math.exp(-passed / 110));
    if (Math.abs(goal - tour.at) < 0.0008) tour.at = goal;
    paint();
    frame = tour.at === goal ? 0 : requestAnimationFrame(tick);
  };
  const aim = () => {
    goal = clamp((scrollY - start) / length) * last;
    if (goal === tour.at || frame) return;
    before = performance.now() - 16;
    frame = requestAnimationFrame(tick);
  };
  const jump = () => {
    measure();
    goal = tour.at = clamp((scrollY - start) / length) * last;
    paint();
  };

  list.hidden = false;
  hero.classList.add('has-tour');
  jump();
  addEventListener('scroll', aim, { passive: true });
  let width = innerWidth;
  addEventListener('resize', () => {
    // The address bar of a phone changes the height all the time
    if (innerWidth === width && matchMedia('(hover: none)').matches) return;
    width = innerWidth;
    jump();
  });
  document.fonts?.ready.then(jump);
  addEventListener('load', jump);
  return tour;
};
