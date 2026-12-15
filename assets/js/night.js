/* Scroll-driven sunset. 120 pre-rendered frames on a canvas; sky, sun, moon and clock follow the same progress value. */
(() => {
  const scene = document.querySelector('.scene'); if (!scene) return;
  const pin = scene.querySelector('.pin'), cv = pin.querySelector('canvas[role]'), cx = cv.getContext('2d'), N = 120;
  const beats = [...pin.querySelectorAll('.beat')].map(el => ({ el, a: +el.dataset.in, b: +el.dataset.out }));
  const time = pin.querySelector('time'), hdr = document.querySelector('.hdr'), frames = [], ready = [];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = t => Math.max(0, Math.min(1, t)), ease = (a, b, t) => { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); };
  let cur = -1, shown = -1, size = 0;

  /* coarse frames first, so scrolling works almost at once and sharpens as the rest arrive */
  const order = []; for (const s of [16, 8, 4, 2, 1]) for (let i = 0; i < N; i += s) if (!order.includes(i)) order.push(i);
  order.splice(1, 0, N - 1);
  let next = 0; const load = () => { if (next >= N) return; const i = order[next++]; if (i == null || frames[i]) return load(); const im = frames[i] = new Image(); im.onload = () => { ready[i] = true; shown = -1; load(); }; im.onerror = load; im.src = `assets/seq/${String(i).padStart(4, '0')}.webp`; };
  for (let k = 0; k < 8; k++) load();

  const fit = () => { const s = Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, 2)); if (s !== size) { size = cv.width = cv.height = s; shown = -1; } };
  const draw = f => { let i = f; for (let d = 0; d < N; d++) { if (ready[f - d]) { i = f - d; break; } if (ready[f + d]) { i = f + d; break; } } if (!ready[i] || i === shown) return; cx.clearRect(0, 0, size, size); cx.drawImage(frames[i], 0, 0, size, size); shown = i; };

  const tick = () => {
    const r = scene.getBoundingClientRect(), to = clamp(-r.top / (r.height - innerHeight));
    const on = r.bottom > -50 && r.top < innerHeight;
    const day = document.querySelector('.dawn').getBoundingClientRect().bottom < 300;
    hdr.classList.toggle('solid', day); hdr.classList.toggle('dusk', !day && r.bottom < 70);
    if (on) {
      cur = cur < 0 || calm ? to : Math.abs(to - cur) < .0004 ? to : cur + (to - cur) * .16;
      fit();
      draw(Math.round(clamp((cur - .03) / .87) * (N - 1)));
      const n = ease(.14, .46, cur);
      pin.style.setProperty('--n', n.toFixed(4)); pin.style.setProperty('--m', ease(.36, .66, cur).toFixed(4)); pin.style.setProperty('--s', cur.toFixed(4));
      const m = Math.round((18 * 60 + 30 + cur * 270) / 5) * 5; time.textContent = `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
      beats.forEach(({ el, a, b }) => { const i = a <= 0 ? 1 : ease(a, a + .045, cur), o = b >= 1 ? 1 : 1 - ease(b - .045, b, cur), v = Math.min(i, o); el.style.opacity = v; el.style.visibility = v > .01 ? 'visible' : 'hidden'; el.style.setProperty('--y', calm ? '0px' : `${(1 - i) * 34 - (1 - o) * 34}px`); });
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  /* stars: fixed seed, drawn once */
  const st = pin.querySelector('.stars'), paint = () => { st.width = innerWidth; st.height = innerHeight; const c = st.getContext('2d'); let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < innerWidth * innerHeight / 9000; i++) { c.globalAlpha = .25 + R() * .65; c.fillStyle = '#fff'; c.beginPath(); c.arc(R() * innerWidth, R() * innerHeight * .78, .4 + R() * .9, 0, 7); c.fill(); } };
  paint(); let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; paint(); } });
})();
