(() => {
  const house = document.getElementById('house');
  const LAT = 51.34, LON = 12.37, MIN = 6e4;
  const $ = (s) => house.querySelector(s);
  const set = (k, v) => house.style.setProperty(k, v);
  // sun height -> colour of the upper sky, colour at the horizon
  const SKY = [
    [-14, '#0b1526', '#1b2f49'],
    [-6, '#182c47', '#6d5068'],
    [-1, '#264653', '#e76f51'],
    [4, '#85c5d3', '#f8c08e'],
    [12, '#a6dfe6', '#fdead7'],
    [60, '#8fd6e0', '#f0fafb'],
  ];
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, t) => `rgb(${hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t))})`;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // The wall clock in Leipzig, wherever the visitor is.
  const clock = (d) => {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', month: 'numeric', hourCycle: 'h23',
    }).formatToParts(d);
    const get = (t) => parts.find((p) => p.type === t).value;
    return { text: `${get('hour')}:${get('minute')}`, minutes: get('hour') * 60 + +get('minute'), month: +get('month') };
  };

  const slider = $('#house-time');
  const reset = $('#house-now');
  const offline = 'offline' in house.dataset; // 404 page: always night, nobody home
  const manual = {}; // lights a visitor has switched themselves
  let custom = false;

  function light(room, on) {
    $(`.room-${room}`).classList.toggle('on', on);
    $(`[data-light="${room}"]`)?.setAttribute('aria-pressed', on);
  }

  function draw() {
    const now = Date.now();
    const real = clock(now);
    const minutes = offline ? 0 : custom ? +slider.value : real.minutes;
    const t = Math.floor(now / MIN) * MIN + (minutes - real.minutes) * MIN;
    const elevation = offline ? -14 : sunElevation(t, LAT, LON);
    const noonish = Math.floor(now / MIN) * MIN + (720 - real.minutes) * MIN;
    const { sunrise, sunset } = sunTimes(noonish, LAT, LON);

    let i = SKY.findIndex((s) => s[0] > elevation);
    if (i < 0) i = SKY.length - 1;
    const a = SKY[Math.max(0, i - 1)], b = SKY[i];
    const f = a === b ? 0 : clamp((elevation - a[0]) / (b[0] - a[0]), 0, 1);
    set('--sky', mix(a[1], b[1], f));
    set('--horizon', mix(a[2], b[2], f));
    set('--n', `${Math.round(clamp((6 - elevation) / 14, 0, 1) * 72)}%`);
    set('--stars', clamp((-4 - elevation) / 8, 0, 1));
    house.classList.toggle('is-dark', elevation < 1.2);
    house.classList.toggle('is-sunny', elevation > 3);
    house.classList.toggle('is-halloween', real.month === 10);
    house.classList.toggle('is-december', real.month === 12);

    const day = (t - sunrise) / (sunset - sunrise);
    // Climbs fast, then levels off, so the summer sun stays below the headline.
    $('#sun').setAttribute('transform', `translate(${80 + clamp(day, -0.1, 1.1) * 1040} ${430 * Math.exp(-elevation / 22) - 30})`);
    const night = ((t < sunrise ? t + 864e5 : t) - sunset) / (864e5 - (sunset - sunrise));
    $('#moon').setAttribute('transform', `translate(${700 + clamp(night, 0, 1) * 420} ${70 - Math.sin(clamp(night, 0, 1) * Math.PI) * 60})`);
    set('--moon', elevation < -3 ? 1 : 0);
    const phase = moonPhase(t);
    const r = 24, bulge = Math.cos(phase * 2 * Math.PI) * r;
    const waxing = phase < 0.5 ? 1 : 0;
    $('#moon-lit').setAttribute('d',
      `M0 ${-r}A${r} ${r} 0 0 ${waxing} 0 ${r}A${Math.abs(bulge)} ${r} 0 0 ${bulge > 0 === !!waxing ? 0 : 1} 0 ${-r}`);

    const dark = elevation < 2;
    const evening = dark && minutes >= 360 && minutes < 1380;
    const lights = { attic: false, study: dark && (minutes >= 360 || minutes < 90), kids: evening && minutes < 1230, living: evening, hall: evening };
    for (const room in lights) light(room, manual[room] ?? (!offline && lights[room]));

    if (!slider) return;
    if (!custom) slider.value = real.minutes;
    const at = clock(t).text;
    slider.setAttribute('aria-valuetext', at);
    reset.hidden = !custom;
    const sun = t < sunrise ? `Sunrise is at ${clock(sunrise).text}` : t < sunset ? `The sun sets at ${clock(sunset).text}` : `The sun went down at ${clock(sunset).text}`;
    $('#house-status').textContent = `${at} in Leipzig. ${sun}.`;
  }

  house.classList.add('js');
  house.addEventListener('click', (e) => {
    const room = e.target.closest('[data-light]')?.dataset.light || e.target.closest('[data-room]')?.dataset.room;
    if (!room) return;
    manual[room] = !$(`.room-${room}`).classList.contains('on');
    light(room, manual[room]);
  });
  slider?.addEventListener('input', () => { custom = true; draw(); });
  reset?.addEventListener('click', () => { custom = false; for (const k in manual) delete manual[k]; draw(); slider.focus(); });
  // The scene is wider than a phone: start with the house in view, not the garden.
  const pan = $('.house-pan');
  pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) * 0.48;
  draw();
  setInterval(() => custom || document.hidden || draw(), MIN);
  document.addEventListener('visibilitychange', () => custom || document.hidden || draw());
})();
