/* VARAL PROJECT — portada */
(() => {
  const { $, $$, eur, byHandle, isLife, nameHTML, reduced } = VARAL;

  /* ---------- colección ---------- */
  const order = ['origin-hoodie', 'origin-tee', 'essence-tee', 'purpose-tee', 'essence-hoodie'];
  const grid = $('#grid');
  grid.innerHTML = order.map(h => VARAL.card(byHandle(h))).join('');
  VARAL.bindCards(grid);
  $$('[data-f]').forEach(ch => ch.addEventListener('click', () => {
    $$('[data-f]').forEach(c => c.setAttribute('aria-pressed', c === ch));
    const f = ch.dataset.f;
    $$('.card', grid).forEach(c => {
      const show = f === 'all' || c.dataset.cat === f;
      if (show && c.hidden) { c.hidden = false; c.animate([{ opacity: 0, transform: 'translateY(16px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' }); }
      else if (!show) c.hidden = true;
    });
  }));

  /* ---------- símbolos ---------- */
  const symbols = [
    { n: 'I', name: ['n', 'El', 'g', 'Nombre'], sub: 'Origin', heb: 'YHWH', text: 'El nombre de Dios revelado en las Escrituras, escrito en hebreo. La raíz de la fe y lo que permanece en el centro de todo.', img: 'Gemini_Generated_Image_9rnrll9rnrll9rnr.jpg?v=1795629006', h: ['origin-tee', 'origin-hoodie'] },
    { n: 'II', name: ['n', 'La', 's', 'corona'], sub: 'Essence', heb: 'Corona de espinas', text: 'Uno de los símbolos más reconocibles de la Pasión. Una invitación a contemplar el sacrificio y a tenerlo presente en lo cotidiano.', img: 'sudbrill.jpg?v=1795705866', h: ['essence-tee', 'essence-hoodie'] },
    { n: 'III', name: ['n', 'Tres', 'sc', 'cruces'], sub: 'Purpose', heb: 'El Calvario', text: 'El Calvario y el sentido de la redención. Una pregunta que llevas contigo: cuál es tu propósito y qué valores le dan sentido.', img: 'Gemini_Generated_Image_s5767ls5767ls576.jpg?v=1795549937', h: ['purpose-tee'] }
  ];
  const stack = $('#stack');
  stack.innerHTML = symbols.map((s, i) => `
    <article class="stack__card">
      <div class="stack__text">
        <div class="stack__top"><span>Símbolo ${s.n}</span><span>${s.sub} · ${s.heb}</span></div>
        <h3 class="stack__glyph mix"><span class="${s.name[0]}">${s.name[1]}</span><br><span class="${s.name[2]}">${s.name[3]}</span></h3>
        <div style="display:flex;flex-direction:column;gap:24px">
          <p>${s.text}</p>
          <div class="stack__actions">${s.h.map((h, k) => `<a class="btn ${i === 2 ? '' : 'btn--light'} ${k ? 'btn--outline' : ''}" style="${i === 2 ? '' : '--hover: var(--red); --hover-fg: var(--bone)'}" href="producto.html?p=${h}">${byHandle(h).name}</a>`).join('')}</div>
        </div>
      </div>
      <div class="stack__media" data-cursor="Ver"><a href="producto.html?p=${s.h[0]}" aria-label="Ver ${byHandle(s.h[0]).name}"><img src="${img(s.img, 1200)}" alt="${byHandle(s.h[0]).name}" loading="lazy"></a></div>
      <span class="stack__shade"></span>
    </article>`).join('');

  /* ---------- lookbook ---------- */
  const look = $('#look');
  look.innerHTML = LOOKBOOK.map((l, i) => `
    <figure class="look__item rv" style="--d:${(i % 4) * 70}ms">
      <a href="producto.html?p=${l.handle}" draggable="false" data-cursor="Ver"><div class="ph"><img src="${img(l.file, 900)}" alt="${l.caption}" loading="lazy"></div></a>
      <figcaption>${l.caption}</figcaption>
    </figure>`).join('');
  $$('[data-look]').forEach(b => b.addEventListener('click', () => look.scrollBy({ left: +b.dataset.look * look.clientWidth * .6, behavior: 'smooth' })));
  let down = false, sx = 0, sl = 0, moved = false;
  look.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = look.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; look.classList.add('dragging'); } look.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { down = false; look.classList.remove('dragging'); });
  look.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);

  /* ---------- cuenta atrás al Domingo de Ramos ---------- */
  const target = new Date(2027, 2, 21, 0, 0, 0);
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    let ms = Math.max(0, target - new Date());
    const d = Math.floor(ms / 864e5); ms -= d * 864e5;
    const h = Math.floor(ms / 36e5); ms -= h * 36e5;
    const m = Math.floor(ms / 6e4); ms -= m * 6e4;
    const s = Math.floor(ms / 1e3);
    $('[data-cd="d"]').textContent = d; $('[data-cd="h"]').textContent = pad(h);
    $('[data-cd="m"]').textContent = pad(m); $('[data-cd="s"]').textContent = pad(s);
  };
  tick(); setInterval(tick, 1000);

  /* cifras que cuentan una vez */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count; if (reduced) return;
    const t0 = performance.now();
    const step = t => { const p = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- arma la tuya ---------- */
  const MAP = { tee: { I: 'origin-tee', II: 'essence-tee', III: 'purpose-tee' }, hoodie: { I: 'origin-hoodie', II: 'essence-hoodie' } };
  const st = { type: 'tee', sym: 'I', color: 0, size: null, view: 0 };
  const stage = $('.builder__stage'), bimg = $('#b-img');
  const packs = c => { const p = c.images.filter(f => !isLife(f)); return p.length ? p : c.images; };
  const movePill = seg => {
    const on = $('[aria-pressed="true"]', seg), pill = $('.seg__pill', seg);
    pill.style.width = on.offsetWidth + 'px'; pill.style.transform = `translateX(${on.offsetLeft}px)`;
  };
  let swapT;
  const setImg = src => {
    if (bimg.getAttribute('src') === src) return;
    if (!bimg.getAttribute('src') || reduced) { bimg.src = src; return; }
    stage.classList.add('swap'); clearTimeout(swapT);
    const pre = new Image(); pre.src = src;
    swapT = setTimeout(() => { const done = () => { bimg.src = src; requestAnimationFrame(() => stage.classList.remove('swap')); }; pre.complete ? done() : (pre.onload = pre.onerror = done); }, 220);
  };
  function renderB() {
    const p = byHandle(MAP[st.type][st.sym]);
    if (st.color >= p.colors.length) st.color = 0;
    if (st.size && !p.sizes.includes(st.size)) st.size = null;
    const c = p.colors[st.color], ims = packs(c);
    setImg(img(ims[Math.min(st.view, ims.length - 1)], 1100));
    bimg.alt = `${p.name} en ${c.name}`;
    $('#b-name').innerHTML = nameHTML(p);
    $('#b-price').textContent = eur(p.price);
    $('#b-fit').textContent = `Corte ${p.fit.toLowerCase()}`;
    $('#b-sym').textContent = p.symbolName;
    $('#b-color').textContent = c.name;
    $('#b-size-l').textContent = st.size ? `Talla ${st.size}` : 'Elige una';
    $('#b-colors').innerHTML = p.colors.map((c, k) => `<button class="swatch" style="--c:${SWATCH[c.name]}" aria-label="${c.name}" aria-pressed="${k === st.color}" data-c="${k}"></button>`).join('');
    $('#b-sizes').innerHTML = p.sizes.map(s => `<button aria-pressed="${s === st.size}" data-s="${s}">${s}</button>`).join('');
    $$('#b-symbol button').forEach(b => (b.disabled = !MAP[st.type][b.dataset.v]));
    $$('#b-symbol button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === st.sym));
    $$('#b-type button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === st.type));
    $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.view === st.view));
    $$('.seg').forEach(movePill);
    $$('[data-c]').forEach(b => b.addEventListener('click', () => { st.color = +b.dataset.c; renderB(); }));
    $$('[data-s]').forEach(b => b.addEventListener('click', () => { st.size = b.dataset.s; $('#b-hint').classList.remove('warn'); $('#b-hint').textContent = 'Preparado bajo demanda. Pago seguro en el checkout de Shopify.'; renderB(); }));
  }
  $$('#b-type button').forEach(b => b.addEventListener('click', () => { st.type = b.dataset.v; if (!MAP[st.type][st.sym]) st.sym = 'I'; renderB(); }));
  $$('#b-symbol button').forEach(b => b.addEventListener('click', () => { st.sym = b.dataset.v; renderB(); }));
  $$('[data-view]').forEach(b => b.addEventListener('click', () => { st.view = +b.dataset.view; renderB(); }));
  $('#b-add').addEventListener('click', () => {
    if (!st.size) {
      const s = $('#b-sizes'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake');
      $('#b-hint').classList.add('warn'); $('#b-hint').textContent = 'Elige tu talla para añadirla.'; return;
    }
    const p = byHandle(MAP[st.type][st.sym]);
    VARAL.add(p.handle, p.colors[st.color].name, st.size);
  });
  renderB();
  addEventListener('resize', () => $$('.seg').forEach(movePill));
  document.fonts.ready.then(() => $$('.seg').forEach(movePill));

  VARAL.reveal();

  /* ---------- movimiento ligado al scroll ---------- */
  if (reduced) return;
  const heroMedia = $('.hero__media'), heroTitle = $('.hero__title'), hero = $('.hero');
  const cards = $$('.stack__card');
  const pars = $$('[data-par]');
  let ticking = false;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  function frame() {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    if (y < hero.offsetHeight) {
      if (innerWidth > 900) heroMedia.style.transform = `translate3d(0, ${y * .22}px, 0) scale(${1 + y / vh * .06})`;
      if (innerWidth > 900) heroTitle.style.transform = `translate3d(0, ${y * -.12}px, 0)`;
    }
    const sticky = getComputedStyle(cards[0]).position === 'sticky';
    const top = sticky ? parseFloat(getComputedStyle(cards[0]).top) : 0;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const im = $('.stack__media img', c);
      const q = clamp(1 - (r.top - top) / vh);
      im.style.transform = `scale(${1.12 - .12 * q})`;
      const next = cards[i + 1];
      if (!next || !sticky) { c.style.transform = ''; return; }
      const nr = next.getBoundingClientRect();
      const p = clamp((vh - nr.top) / (vh - top));
      c.style.transform = `scale(${1 - p * .06})`;
      $('.stack__shade', c).style.opacity = p * .45;
    });
    pars.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      el.style.transform = `translate3d(0, ${p * -40}px, 0) scale(1.1)`;
    });
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();
})();
