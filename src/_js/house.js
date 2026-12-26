/* The house on the homepage: runs on the real sun over Leipzig, or on the slider. */
import { clock, isFresh, isOutdated, roofPower, sunElevation, sunTimes, wallClock } from './sun.js';

const hero = document.querySelector('.hero');
const slider = document.getElementById('time');
const live = document.getElementById('live');
const output = document.getElementById('time-out');
const status = document.getElementById('house-status');
const note = hero.querySelector('.house-note');
const source = document.getElementById('house-source');
const calculated = source.textContent;
const rooms = [...hero.querySelectorAll('.room')];

// elevation, sky top, sky bottom
const SKY = [
  [-14, [10, 24, 33], [28, 62, 76]],
  [-6, [22, 50, 72], [139, 84, 90]],
  [-2, [46, 70, 92], [222, 122, 92]],
  [0, [244, 170, 128], [252, 214, 160]],
  [3, [250, 204, 150], [253, 234, 200]],
  [6, [206, 222, 212], [253, 240, 214]],
  [9, [142, 208, 220], [226, 243, 238]],
  [40, [112, 194, 212], [217, 241, 240]],
];

// When the lights are on, provided it is dark outside
const ROUTINE = {
  office: [
    [8 * 60, 9 * 60 + 30],
    [16 * 60, 18 * 60],
    [20 * 60 + 30, 22 * 60 + 40],
  ],
  kids: [
    [6 * 60 + 40, 7 * 60 + 40],
    [15 * 60 + 30, 20 * 60 + 15],
  ],
  living: [
    [7 * 60, 8 * 60 + 15],
    [16 * 60, 23 * 60 + 10],
  ],
  kitchen: [
    [6 * 60 + 15, 8 * 60],
    [17 * 60, 20 * 60],
  ],
};

const mix = (a, b, t) => a.map((value, i) => Math.round(value + (b[i] - value) * t));
const clamp = (value) => Math.min(1, Math.max(0, value));

const skyAt = (elevation) => {
  let i = SKY.findIndex(([stop]) => elevation < stop);
  if (i === 0) return SKY[0].slice(1);
  if (i === -1) return SKY.at(-1).slice(1);
  const [a, b] = [SKY[i - 1], SKY[i]];
  const t = (elevation - a[0]) / (b[0] - a[0]);
  return [mix(a[1], b[1], t), mix(a[2], b[2], t)];
};

let day; // today in Leipzig: midnight, sunrise, sunset, tomorrow's sunrise
const refreshDay = (now) => {
  const { month, day: date, minutes, seconds } = wallClock(now);
  if (day?.date === date) return;
  const midnight = now - (minutes * 60 + seconds) * 1000;
  const { rise, set } = sunTimes(midnight, midnight + 86400000);
  day = { date, midnight, rise: (rise - midnight) / 60000, set: (set - midnight) / 60000 };
  hero.dataset.season =
    (month === 10 && date > 14) || (month === 11 && date < 3)
      ? 'halloween'
      : month === 12 || (month === 1 && date < 7)
        ? 'xmas'
        : '';
  hero.dataset.quarter = month === 12 || month < 3 ? 'winter' : month < 6 ? 'spring' : month < 9 ? 'summer' : 'autumn';
};

let reading; // measured output of the roof: { kw, time }

// The measured output only counts for now, the slider always shows the calculation
const render = (minutes, measured) => {
  const elevation = sunElevation(day.midnight + minutes * 60000);
  const kw = measured?.kw ?? roofPower(elevation);
  const up = elevation > -0.833;
  const [top, bottom] = skyAt(elevation);
  const progress = (minutes - day.rise) / (day.set - day.rise);

  hero.style.setProperty('--sky-a', `rgb(${top})`);
  hero.style.setProperty('--sky-b', `rgb(${bottom})`);
  hero.style.setProperty('--n', clamp((4 - elevation) / 12).toFixed(3));
  hero.style.setProperty('--sun-x', progress.toFixed(4));
  hero.style.setProperty('--sun-y', clamp((elevation + 4) / 60).toFixed(4));
  hero.style.setProperty('--fill', clamp(kw / 6).toFixed(3));
  hero.classList.toggle('is-dark', elevation < -1);
  hero.classList.toggle('is-up', up);
  hero.classList.toggle('is-charging', kw > 1);

  const asleep = minutes < 6 * 60 + 15 || minutes >= 23 * 60 + 10;
  rooms.forEach((room) => {
    if (room.dataset.manual) return;
    const lit = elevation < 3 && ROUTINE[room.dataset.room].some(([from, to]) => minutes >= from && minutes < to);
    room.classList.toggle('is-lit', lit);
  });

  const time = clock(minutes);
  const showMeasured = measured && elevation >= 1;
  slider.value = Math.round(minutes);
  slider.setAttribute('aria-valuetext', time);
  output.textContent = time;
  status.textContent =
    up && elevation < 1
      ? `The sun is on the horizon. The roof is ${progress < 0.5 ? 'about to start' : 'done for today'}.`
      : up
        ? `The sun is ${Math.max(0, Math.round(elevation))}° up and sets at ${clock(day.set)}. ${showMeasured ? 'The roof makes' : 'With a clear sky, the roof makes about'} ${kw.toFixed(1)}\u00a0kW.`
        : `${asleep ? 'Everyone is asleep. ' : ''}The roof is off duty until sunrise at ${clock(day.rise)}. Battery and grid take over.`;
  source.textContent = showMeasured
    ? `Measured on our roof at ${clock(wallClock(measured.time).minutes)}.`
    : calculated;
};

let following = true;
const follow = () => {
  const now = Date.now();
  refreshDay(now);
  if (following) render(wallClock(now).minutes, isFresh(reading, now) ? reading : undefined);
  // Only during the day: a gap of more than 12 hours is normal in winter nights
  note.hidden = sunElevation(now) >= 0 && isOutdated(reading, now);
};

// Without a measured value the house keeps running on the calculation
const loadReading = async () => {
  if (document.hidden || sunElevation(Date.now()) < 0) return;
  try {
    const response = await fetch('/api/solar');
    if (!response.ok) return;
    reading = await response.json();
    follow();
  } catch {
    // offline, or a local server without functions
  }
};

slider.addEventListener('input', () => {
  following = false;
  live.hidden = false;
  render(Number(slider.value));
});
live.addEventListener('click', () => {
  following = true;
  live.hidden = true;
  rooms.forEach((room) => delete room.dataset.manual);
  follow();
  slider.focus();
});

// Every room has a light switch: click anywhere in it
rooms.forEach((room) =>
  room.addEventListener('click', () => {
    room.dataset.manual = 'true';
    room.classList.toggle('is-lit');
  }),
);

// Touch: the first tap on a dot opens its flyover, the next one follows the link.
// A tap anywhere else in the scene closes it again, and does nothing more.
const pan = hero.querySelector('.house-pan');
const touch = matchMedia('(hover: none)');
let open = null;
const show = (spot) => {
  open?.classList.remove('is-open');
  open = spot;
  if (!spot) return;
  spot.classList.add('is-open');
  // The scene scrolls sideways on phones: bring the whole flyover into view
  const box = spot.querySelector('span').getBoundingClientRect();
  const view = pan.getBoundingClientRect();
  const left = Math.min(0, box.left - view.left - 12) || Math.max(0, box.right - view.right + 12);
  if (left) pan.scrollBy({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};
hero.addEventListener(
  'click',
  (event) => {
    const spot = event.target.closest('.spots a');
    if (spot) {
      if (!touch.matches || spot === open) return;
      event.preventDefault();
      show(spot);
    } else if (open) {
      show(null);
      if (event.target.closest('.room')) event.stopPropagation();
    }
  },
  true,
);
document.addEventListener('keydown', (event) => event.key === 'Escape' && show(null));

// On small screens the scene is wider than the viewport: start with the house in view
if (pan.scrollWidth > pan.clientWidth) pan.scrollLeft = pan.scrollWidth * 0.235;

follow();
hero.classList.add('is-ready');
setInterval(follow, 30000);
loadReading();
setInterval(loadReading, 10 * 60000);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  follow();
  if (!isFresh(reading, Date.now())) loadReading();
});
