/* Pineal Labs. No dependencies. Shared header, footer, bag, and the page interactions. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = PL.products, get = id => P.find(p => p.id === id);
  const img = (id, v) => `assets/img/bottle-${id}-${v}.webp`;
  const bottle = (id, v, extra = '') => `<img class="bottle" src="${img(id, v)}" alt="" width="720" height="1080" draggable="false" ${extra}>`;
  const inr = n => '\u20B9' + n.toLocaleString('en-IN');
  const price = p => p.packs ? inr(p.packs[0][1]) : 'Price TBC';
  const can = p => PL.selling && p.live;
  const tbc = t => `<span class="tbc">${t || 'To be confirmed'}</span>`;
  const logo = '<svg viewBox="0 0 80 106" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"><path d="M16 4v72l60-36Z"/><path d="M4 32v70l60-35Z"/></svg>';
  const arrow = d => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;
  const theme = (el, p) => { el.style.setProperty('--tint', p.tint); el.style.setProperty('--color', p.color); };

  /* shared chrome */
  const here = document.body.dataset.page;
  const nav = [['shop', 'Shop'], ['quality', 'Quality'], ['about', 'About'], ['support', 'Support']];
  document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">Skip to content</a>
    <header class="hdr"><div class="wrap"><a class="brand" href="index.html">${logo}PINEAL LABS</a>
    <nav class="nav" id="nav" aria-label="Main">${nav.map(([k, t]) => `<a href="${k}.html" ${here === k ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <div class="tools">${PL.selling ? '<button type="button" data-bag>Bag <span class="count"></span></button>' : '<button type="button" data-notify="">Join the list</button>'}<button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button></div></div></header>`);
  document.body.insertAdjacentHTML('beforeend', `<footer class="ftr dark"><div class="wrap"><div class="top">
      <div><h2>Be first to know when we open.</h2><form data-demo="You're on the list. This is a prototype, so nothing was sent."><label class="sr" for="nl">Email address</label><input id="nl" type="email" required placeholder="Email address" autocomplete="email"><button class="btn light">Sign up</button></form></div>
      <nav aria-label="Footer"><a href="shop.html">All products</a><a href="support.html#delivery">Delivery</a><a href="product.html?id=sl">Sleep</a><a href="support.html#returns">Returns</a><a href="quality.html">Quality</a><a href="support.html#contact">Contact</a><a href="about.html">About</a><a href="support.html">Questions</a></nav></div>
      <div class="end"><span class="brand">${logo}PINEAL LABS</span><p>By the International Centre for Pineal Research. Not for medicinal use. Food supplements are not a substitute for a varied diet. Product details are planned and may change before launch.</p></div></div></footer>
    <dialog class="bag" aria-label="Your bag"><header><h2>Your bag</h2><button type="button" class="plain" data-close>Close</button></header><div class="items"></div><footer><div><span>Subtotal</span><span class="sub"></span></div><button class="btn" type="button" data-checkout>Check out</button><p class="soft" role="status"></p></footer></dialog>
    <dialog class="ask" aria-labelledby="ask-t"><button type="button" class="plain" data-close>Close</button><div class="ask-in"></div></dialog>`);
  const hdr = $('.hdr'), menu = $('.menu');
  menu.onclick = () => menu.setAttribute('aria-expanded', hdr.classList.toggle('open'));

  /* bag */
  const KEY = 'pineal-bag', dlg = $('.bag');
  let bag = []; try { bag = (JSON.parse(localStorage.getItem(KEY)) || []).filter(i => get(i.id)); } catch {}
  const add = (id, n = 1, plan = '1 jar', cost = get(id).packs?.[0][1]) => { const f = bag.find(i => i.id === id && i.plan === plan); f ? f.n = Math.min(9, f.n + n) : bag.push({ id, n, plan, cost }); draw(); };
  const open = () => { $('[role=status]', dlg).textContent = ''; if (!dlg.open) dlg.showModal(); };
  function draw() {
    try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch {}
    const n = bag.reduce((a, i) => a + i.n, 0);
    if ($('.count')) $('.count').textContent = n || '';
    $('.items', dlg).innerHTML = bag.length ? bag.map((i, k) => { const p = get(i.id); return `<div class="item"><div class="th" style="--tint:${p.tint}">${bottle(p.id, 'f')}</div><div><div class="name">${p.name}</div><div class="soft">${i.plan}</div><button type="button" class="plain" data-rm="${k}" aria-label="Remove ${p.name}">Remove</button></div><div class="qty"><button type="button" data-n="-1" data-k="${k}" aria-label="One fewer ${p.name}">&minus;</button><output>${i.n}</output><button type="button" data-n="1" data-k="${k}" aria-label="One more ${p.name}">+</button></div></div>`; }).join('') : '<p class="soft">Nothing here yet. <a href="shop.html">See all products</a></p>';
    $('[data-checkout]', dlg).disabled = !bag.length;
    $('.sub', dlg).textContent = bag.length ? inr(bag.reduce((a, i) => a + i.n * (i.cost || 0), 0)) : '';
  }
  dlg.addEventListener('click', e => {
    const t = e.target;
    if (t === dlg || t.closest('[data-close]')) dlg.close();
    if (t.dataset.rm) { bag.splice(+t.dataset.rm, 1); draw(); }
    if (t.dataset.n) { const i = bag[+t.dataset.k]; i.n = Math.min(9, i.n + +t.dataset.n); if (i.n < 1) bag.splice(+t.dataset.k, 1); draw(); }
    if (t.closest('[data-checkout]')) $('[role=status]', dlg).textContent = 'Checkout connects here once a store platform is chosen.';
  });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-bag]')) open();
    const a = e.target.closest('[data-add]'); if (a) { add(a.dataset.add); open(); }
    const w = e.target.closest('[data-notify]'); if (w) ask(get(w.dataset.notify));
  });
  document.addEventListener('submit', e => { const f = e.target.closest('[data-demo]'); if (!f) return; e.preventDefault(); const s = document.createElement('p'); s.setAttribute('role', 'status'); f.replaceWith(s); s.textContent = f.dataset.demo; });
  draw();

  /* sign-up dialog, used everywhere until selling is switched on */
  const askBox = $('.ask');
  function ask(p) {
    $('.ask-in').innerHTML = `${p ? `<div class="th" style="--tint:${p.tint}">${bottle(p.id, 'f')}</div>` : ''}<h2 id="ask-t">${p ? `Hear when <span class="name">${p.name}</span> is ready` : 'Be first to know when we open'}</h2><p class="soft">We plan to launch in India in ${PL.launch}. One email when it is ready.</p><form data-demo="Thank you. This is a prototype, so nothing was sent."><label class="field">Email address<input type="email" required autocomplete="email"></label><button class="btn">Notify me</button></form>`;
    askBox.showModal();
  }
  askBox.addEventListener('click', e => { if (e.target === askBox || e.target.closest('[data-close]')) askBox.close(); });

  const action = (p, cls = '') => can(p) ? `<button type="button" class="btn ${cls}" data-add="${p.id}" aria-label="Add ${p.name} to bag">Add to bag</button>` : `<button type="button" class="btn ${cls}" data-notify="${p.id}" aria-label="Notify me about ${p.name}">Notify me</button>`;
  const card = p => `<article class="card" data-cat="${p.cat}" style="--tint:${p.tint}"><div class="vis">${bottle(p.id, 'q', 'loading="lazy"')}${bottle(p.id, 'f', 'loading="lazy"')}</div><h3 class="name"><a href="product.html?id=${p.id}">${p.name}</a></h3><p>${p.line}. ${p.format}</p><div class="row"><span>${can(p) ? price(p) : p.packs ? `${price(p)}, coming soon` : 'Coming soon'}</span>${action(p)}</div></article>`;
  const ranked = P;

  /* hero shelf */
  const shelf = $('.shelf');
  if (shelf) {
    let cur = 0; const N = P.length, hero = $('.hero');
    shelf.innerHTML = P.map((p, i) => `<button type="button" data-i="${i}" aria-label="${p.name}">${bottle(p.id, 'f')}</button>`).join('');
    const els = $$('button', shelf);
    const show = i => {
      cur = (i + N) % N; const p = P[cur], h = els[0].offsetHeight, gap = h * .375;
      els.forEach((el, k) => {
        const half = N >> 1, d = ((k - cur + N + half) % N) - half, a = Math.abs(d), jump = Math.abs(d - (el._d ?? d)) > half; el._d = d;
        if (jump) { el.style.transition = 'none'; el.style.opacity = 0; }
        el.style.transform = `translateX(${d * gap + Math.sign(d) * h * .07}px) scale(${a ? .74 : 1})`;
        if (jump) { el.offsetWidth; el.style.transition = ''; } el.style.opacity = 1; el.style.zIndex = 5 - a;
        el.setAttribute('aria-current', !a);
      });
      theme(hero, p);
      $('#now-name').textContent = p.name; $('#now-label').textContent = `${p.line}. ${p.format}`;
      $('#now-act').innerHTML = `<a class="link" href="product.html?id=${p.id}">Learn more</a>${action(p)}`;
    };
    let x0 = null, moved = false;
    shelf.addEventListener('pointerdown', e => { x0 = e.clientX; moved = false; });
    addEventListener('pointerup', e => { if (x0 == null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) { moved = true; show(cur - Math.sign(d) * Math.max(1, Math.min(3, Math.round(Math.abs(d) / (els[0].offsetHeight * .375))))); } });
    shelf.addEventListener('click', e => { if (moved) { moved = false; return; } const b = e.target.closest('button'); if (!b) return; +b.dataset.i === cur ? location.href = `product.html?id=${P[cur].id}` : show(+b.dataset.i); });
    $$('[data-step]').forEach(b => { b.innerHTML = arrow(+b.dataset.step); b.onclick = () => show(cur + +b.dataset.step); });
    addEventListener('resize', () => show(cur)); show(0);
  }

  /* lists with category tabs */
  $$('[data-list]').forEach(box => {
    box.innerHTML = ranked.map(card).join('');
    const tabs = $(`[data-tabs="${box.id}"]`); if (!tabs) return;
    tabs.innerHTML = ['All', ...new Set(ranked.map(p => p.cat))].map((c, i) => `<button type="button" aria-pressed="${!i}">${c}</button>`).join('');
    tabs.onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('button', tabs).forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.card', box).forEach(c => c.hidden = b.textContent !== 'All' && c.dataset.cat !== b.textContent); box.scrollTo({ left: 0 }); };
  });

  $$('[data-only]').forEach(box => box.innerHTML = P.filter(p => p.cat === box.dataset.only).map(card).join(''));

  /* stage with views (home and product) */
  const views = (el, p, pill) => {
    const v = [['f', 'Front'], ['q', 'Side'], ['b', 'Back']];
    el.innerHTML = v.map(([k, t], i) => `<img class="bottle ${i ? '' : 'on'}" src="${img(p.id, k)}" alt="${p.name} bottle, ${t.toLowerCase()}" width="720" height="1080">`).join('')
      + (pill && p.closeup ? `<img class="pill" src="assets/img/pill-${p.id}-0.webp" alt="${p.name}, close up" width="460" height="460">` : '')
      + `<div class="tabs" role="group" aria-label="Views">${[...v.map(x => x[1]), ...(pill && p.closeup ? ['Close up'] : [])].map((t, i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join('')}</div>`;
    const b = $$('button', el), im = $$('img', el);
    b.forEach((x, i) => x.onclick = () => { b.forEach((y, j) => y.setAttribute('aria-pressed', i === j)); im.forEach((y, j) => y.classList.toggle('on', i === j)); });
    theme(el, p);
  };
  $$('[data-turn]').forEach(el => views(el, get(el.dataset.turn)));

  /* film */
  const film = $('.film video');
  if (film) {
    const b = $('.film .pause'), icon = () => { b.setAttribute('aria-label', film.paused ? 'Play film' : 'Pause film'); b.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${film.paused ? 'M7 4l13 8-13 8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'}"/></svg>`; };
    let stop = matchMedia('(prefers-reduced-motion: reduce)').matches;
    film.onplay = film.onpause = icon; icon();
    b.onclick = () => { stop = !film.paused; stop ? film.pause() : film.play(); };
    new IntersectionObserver(([e]) => e.isIntersecting && !stop ? film.play().catch(() => {}) : film.pause(), { threshold: .15 }).observe(film);
  }

  /* jars and price */
  const packs = $('.build');
  if (packs) {
    let who = 'cm', n = 1; const opt = P.filter(p => p.packs);
    $('[data-who]', packs).innerHTML = opt.map(p => `<button type="button" data-id="${p.id}">${p.name}</button>`).join('');
    $('[data-count]', packs).innerHTML = opt[0].packs.map(([k]) => `<button type="button" data-k="${k}">${k} jar${k > 1 ? 's' : ''}</button>`).join('');
    const paint = () => {
      const p = get(who), [, c] = p.packs.find(x => x[0] === n);
      $('.plank', packs).innerHTML = [0, 1, 2].map(i => `<figure class="${i < n ? '' : 'off'}">${bottle(who, 'f')}</figure>`).join('');
      $$('[data-id]', packs).forEach(b => b.setAttribute('aria-pressed', b.dataset.id === who)); $$('[data-k]', packs).forEach(b => b.setAttribute('aria-pressed', +b.dataset.k === n));
      $('.sum', packs).innerHTML = `<strong>${inr(c)}</strong><span>${n > 1 ? `${inr(Math.round(c / n))} a jar` : '30 gummies'}</span>`;
      $('[data-go]', packs).innerHTML = can(p) ? `<button type="button" class="btn" id="pk">Add to bag</button>` : action(p);
      const pk = $('#pk'); if (pk) pk.onclick = () => { add(who, 1, `${n} jar${n > 1 ? 's' : ''}`, c); open(); };
    };
    packs.addEventListener('click', e => { const b = e.target.closest('.tabs button'); if (!b) return; if (b.dataset.id) { who = b.dataset.id; paint(); } else { const was = n; n = +b.dataset.k; if (was !== n) { const f = $$('figure', packs); f.forEach((x, i) => x.classList.toggle('off', i >= n)); setTimeout(paint, 620); $$('[data-k]', packs).forEach(x => x.setAttribute('aria-pressed', x === b)); } } });
    paint();
  }

  /* product page */
  const pp = $('#product');
  if (pp) {
    const p = get(new URLSearchParams(location.search).get('id')) || P[0];
    document.title = `${p.name} | Pineal Labs`;
    pp.innerHTML = `<div class="wrap buy"><div class="stage"></div><div class="stack">
      <div><h1 class="name">${p.name}</h1><p class="lead" style="margin-top:12px">${p.about}</p></div>
      <dl class="facts"><div><dt>Format</dt><dd>${p.format}</dd></div>${p.when ? `<div><dt>When</dt><dd>${p.when}</dd></div>` : ''}${p.use ? `<div><dt>How often</dt><dd>${p.use}</dd></div>` : ''}${p.melatonin ? `<div><dt>Melatonin</dt><dd>${p.melatonin}</dd></div>` : ''}</dl>
      ${p.packs ? `<fieldset class="plans"><legend class="sr">Choose a pack</legend>${p.packs.map(([k, c], i) => `<label><input type="radio" name="plan" value="${k} jar${k > 1 ? 's' : ''}" data-c="${c}" ${i ? '' : 'checked'}><span>${k} jar${k > 1 ? 's' : ''}<small>${k * 30} gummies</small></span><span style="flex:none;text-align:right">${inr(c)}${k > 1 ? `<small>${inr(Math.round(c / k))} a jar</small>` : ''}</span></label>`).join('')}</fieldset>` : ''}
      ${can(p) ? `<div class="addrow"><button type="button" class="btn" id="buy">Add to bag</button></div>` : `<div class="addrow"><button type="button" class="btn" id="buy" data-notify="${p.id}">Notify me when it is ready</button></div>`}
      <p class="soft">${p.packs ? `Planned prices. Subscribe and save ${PL.subscribe}. ` : 'Price to be confirmed. '}${can(p) ? '' : p.live ? `Launching in India, ${PL.launch}.` : 'Coming after our first launch.'}</p>
      </div></div>
      <section class="section" style="background:var(--white)"><div class="wrap duo" style="align-items:start"><div class="stack"><h2>The full label, before you buy.</h2><p class="lead">This is our planned formula. It may change before the first batch is made.</p></div>
      <div class="acc"><details open><summary>Supplement facts</summary><dl class="facts"><div><dt>Serving size</dt><dd>${p.per}</dd></div>${p.facts.map(([a, v]) => `<div><dt>${a}</dt><dd>${v || tbc()}</dd></div>`).join('')}</dl></details>
      <details><summary>Other ingredients</summary><p>${p.other || tbc()}</p><p>Allergens: ${tbc()}</p></details>
      <details><summary>How to take it</summary><p>${p.directions || tbc()}</p></details>
      <details ${p.id === 'sl' ? 'open' : ''}><summary>Warnings</summary>${p.warnings ? `<ul>${p.warnings.map(w => `<li>${w}</li>`).join('')}</ul>` : `<p>${tbc()}</p>`}</details></div></div></section>
      <section class="section"><div class="wrap"><div class="head"><h2>Also from Pineal Labs</h2><a class="link" href="shop.html">See all products</a></div></div><div class="rail">${P.filter(x => x.id !== p.id).map(card).join('')}</div></section>
      <div class="bar"><div class="wrap"><span class="name">${p.name}</span>${action(p)}</div></div>`;
    views($('.stage', pp), p, true);
    const buy = $('#buy');
    if (can(p)) buy.onclick = () => { const c = $('[name=plan]:checked'); add(p.id, 1, c.value, +c.dataset.c); open(); };
    new IntersectionObserver(([e]) => $('.bar').classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(buy);
    new IntersectionObserver(([e]) => $('.bar').style.display = e.isIntersecting ? 'none' : '').observe($('.ftr'));
  }
  if (location.hash) $(location.hash)?.scrollIntoView();
})();
