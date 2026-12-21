/* VARAL PROJECT — comportamiento compartido v2 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const eur = n => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n);
  const byHandle = h => PRODUCTS.find(p => p.handle === h);
  const isLife = f => /Gemini|WhatsApp|Camiseta_blanca|sudbrill|3c28a122/.test(f);
  const nameHTML = p => `<span class="n">${p.line}</span> <span class="g">${p.name.split(' ')[1]}</span>`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.VARAL = { $, $$, eur, byHandle, isLife, nameHTML, reduced };

  /* ---------- UI inyectada ---------- */
  document.body.insertAdjacentHTML('beforeend', `
    <div class="scrim" data-close></div>
    <aside class="drawer" role="dialog" aria-modal="true" aria-label="Cesta" aria-hidden="true">
      <div class="drawer__head"><h2 class="mix"><span class="n">Tu</span> <span class="s">cesta</span></h2><button data-close>Cerrar</button></div>
      <div class="drawer__body"></div>
      <div class="drawer__foot"></div>
    </aside>
    <nav class="mobile-nav on-red" aria-label="Menú">
      <button class="mobile-nav__close" data-mclose>Cerrar</button>
      <a class="big mix" href="index.html#coleccion" style="--i:0"><span class="g">Colección</span></a>
      <a class="big mix" href="index.html#simbolos" style="--i:1"><span class="s">Símbolos</span></a>
      <a class="big mix" href="index.html#arma" style="--i:2"><span class="g">Arma</span> <span class="s">la tuya</span></a>
      <a class="big mix" href="index.html#historia" style="--i:3"><span class="sc">Historia</span></a>
      <a class="big mix" href="index.html#comunidad" style="--i:4"><span class="g">Comunidad</span></a>
      <div class="mobile-nav__foot">
        <a href="https://www.instagram.com/varalproject/" target="_blank" rel="noopener">Instagram</a>
        <a href="https://www.tiktok.com/@varalproject" target="_blank" rel="noopener">TikTok</a>
        <a href="mailto:contacto@varalproject.com">Contacto</a>
      </div>
    </nav>
    <div class="toast" role="status" aria-live="polite"></div>
    <div class="cursor" aria-hidden="true">Ver</div>
  `);

  /* ---------- cabecera ---------- */
  const header = $('.header');
  const hero = $('.hero');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    if (hero) header.classList.toggle('is-over', y < hero.offsetHeight - 90);
    if (y > 400 && y > lastY + 6 && !document.body.classList.contains('lock')) header.classList.add('is-hidden');
    else if (y < lastY - 6 || y < 400) header.classList.remove('is-hidden');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const mnav = $('.mobile-nav');
  const closeMenu = () => { mnav.classList.remove('open'); document.body.classList.remove('lock'); };
  $$('.menu-btn').forEach(b => b.addEventListener('click', () => { mnav.classList.add('open'); document.body.classList.add('lock'); }));
  $('[data-mclose]').addEventListener('click', closeMenu);
  $$('a', mnav).forEach(a => a.addEventListener('click', closeMenu));

  /* ---------- cesta ---------- */
  const KEY = 'varal-cart-v1';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  let newId = null;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} render(); };

  const drawer = $('.drawer'), scrim = $('.scrim');
  const openCart = () => { drawer.classList.add('open'); scrim.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); };
  const closeCart = () => { drawer.classList.remove('open'); scrim.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); };
  $$('[data-close]').forEach(b => b.addEventListener('click', closeCart));
  $$('[data-cart]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openCart(); }));
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeMenu(); } });

  function render() {
    const count = cart.reduce((a, l) => a + l.qty, 0);
    $$('.cart-count').forEach(b => { if (b.textContent != count && newId) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } b.textContent = count; });
    const body = $('.drawer__body'), foot = $('.drawer__foot');
    if (!cart.length) {
      body.innerHTML = `<div class="drawer__empty"><p>Todavía no has elegido <span class="sc">ninguna pieza</span>.</p><a class="btn" href="index.html#coleccion" data-close-link>Ver la colección</a></div>`;
      foot.innerHTML = '';
      $('[data-close-link]', body).addEventListener('click', closeCart);
      return;
    }
    body.innerHTML = cart.map((l, i) => {
      const p = byHandle(l.handle); const c = p.colors.find(c => c.name === l.color);
      return `<div class="line${l.id === newId ? ' new' : ''}">
        <a class="line__img" href="producto.html?p=${p.handle}&c=${encodeURIComponent(l.color)}"><img src="${img(c.images[0], 240)}" alt=""></a>
        <div>
          <div class="line__name">${nameHTML(p)}</div>
          <div class="line__variant">${l.color} · Talla ${l.size}</div>
          <div class="qty"><button aria-label="Quitar una" data-q="${i}" data-d="-1">−</button><span>${l.qty}</span><button aria-label="Añadir una" data-q="${i}" data-d="1">+</button></div>
        </div>
        <div class="line__right"><span class="price">${eur(p.price * l.qty)}</span><button class="line__remove" data-rm="${i}">Quitar</button></div>
      </div>`;
    }).join('');
    newId = null;
    const total = cart.reduce((a, l) => a + byHandle(l.handle).price * l.qty, 0);
    const url = `${STORE}/cart/${cart.map(l => `${l.id}:${l.qty}`).join(',')}`;
    foot.innerHTML = `
      <div class="drawer__row"><span>Subtotal</span><strong>${eur(total)}</strong></div>
      <p class="drawer__note">Impuestos incluidos. El envío se calcula al pagar.</p>
      <a class="btn btn--red btn--block" href="${url}">Finalizar compra</a>`;
    $$('[data-q]', body).forEach(b => b.addEventListener('click', () => {
      const l = cart[+b.dataset.q]; l.qty += +b.dataset.d; if (l.qty < 1) cart.splice(+b.dataset.q, 1); save();
    }));
    $$('[data-rm]', body).forEach(b => b.addEventListener('click', () => { cart.splice(+b.dataset.rm, 1); save(); }));
  }

  const toast = $('.toast');
  let tt;
  const notify = msg => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2400); };

  VARAL.add = (handle, color, size, open = true) => {
    const p = byHandle(handle); const c = p.colors.find(c => c.name === color);
    const id = c.ids[p.sizes.indexOf(size)];
    const ex = cart.find(l => l.id === id);
    ex ? ex.qty++ : cart.push({ id, handle, color, size, qty: 1 });
    newId = id;
    save();
    open ? openCart() : notify(`${p.name} · ${color} · ${size}, en tu cesta`);
  };
  VARAL.notify = notify;
  render();

  /* ---------- tarjeta de producto ---------- */
  const pick = c => ({ pack: c.images.find(f => !isLife(f)) || c.images[0], life: c.images.find(isLife) || c.images[1] });
  VARAL.card = (p, w = 800) => {
    const c = p.colors[0]; const { pack, life } = pick(c);
    return `<article class="card rv" data-cat="${p.cat}" data-h="${p.handle}">
      <div class="card__frame" data-cursor>
        <a class="card__media" href="producto.html?p=${p.handle}" aria-label="${p.name}">
          <img class="pack" src="${img(pack, w)}" alt="${p.name} en ${c.name}" loading="lazy">
          <img class="life ${isLife(life) ? '' : 'pack'}" src="${img(life, w)}" alt="" loading="lazy">
        </a>
        <span class="card__tag">Corte ${p.fit.toLowerCase()}</span>
        <div class="card__quick">
          <p>Añadir rápido · <span class="qc">${c.name}</span></p>
          <div class="card__sizes">${p.sizes.map(s => `<button data-size="${s}">${s}</button>`).join('')}</div>
        </div>
      </div>
      <div class="card__body">
        <a class="card__name mix" href="producto.html?p=${p.handle}">${nameHTML(p)}</a>
        <span class="card__price price">${eur(p.price)}</span>
        <div class="card__meta">
          <span>${p.symbolName} · ${p.colors.length} ${p.colors.length > 1 ? 'colores' : 'color'}</span>
          <div class="swatches">${p.colors.map((c, k) => `<button class="swatch" style="--c:${SWATCH[c.name]}" aria-label="${c.name}" aria-pressed="${k === 0}" data-ci="${k}"></button>`).join('')}</div>
        </div>
      </div>
    </article>`;
  };
  VARAL.bindCards = (root, w = 800) => {
    $$('.card', root).forEach((card, i) => {
      card.style.setProperty('--d', `${(i % 3) * 80}ms`);
      const p = byHandle(card.dataset.h);
      let ci = 0;
      const [a, b] = $$('.card__media img', card);
      $$('.swatch', card).forEach(s => {
        const choose = () => {
          if (ci === +s.dataset.ci) return;
          ci = +s.dataset.ci; const c = p.colors[ci]; const { pack, life } = pick(c);
          a.src = img(pack, w); b.src = img(life, w); b.className = `life ${isLife(life) ? '' : 'pack'}`;
          $$('.swatch', card).forEach(x => x.setAttribute('aria-pressed', x === s));
          $('.qc', card).textContent = c.name;
          $$('a', card).forEach(l => (l.href = `producto.html?p=${p.handle}&c=${encodeURIComponent(c.name)}`));
        };
        s.addEventListener('click', choose); s.addEventListener('mouseenter', choose);
      });
      $$('[data-size]', card).forEach(btn => btn.addEventListener('click', () => VARAL.add(p.handle, p.colors[ci].name, btn.dataset.size, false)));
    });
    reveal(root);
  };

  /* ---------- cursor "Ver" ---------- */
  const cur = $('.cursor');
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    addEventListener('pointermove', e => {
      cur.style.setProperty('--x', e.clientX + 'px'); cur.style.setProperty('--y', e.clientY + 'px');
      const t = e.target.closest('[data-cursor]');
      cur.classList.toggle('on', !!t && !e.target.closest('.card__quick'));
      if (t) cur.textContent = t.dataset.cursor || 'Ver';
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.remove('on'));
    addEventListener('scroll', () => cur.classList.remove('on'), { passive: true });
  }

  /* ---------- texto partido en palabras ---------- */
  VARAL.split = root => $$('[data-split]', root).forEach(el => {
    if (el.dataset.done) return; el.dataset.done = 1; el.classList.add('split');
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = t; s.style.setProperty('--i', i++);
          w.append(s); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(el);
  });

  /* ---------- entradas ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  function reveal(root = document) {
    VARAL.split(root);
    $$('.rv:not(.in), .rv-img:not(.in), .split:not(.in)', root).forEach(el => io.observe(el));
  }
  VARAL.reveal = reveal;
  reveal();

  /* ---------- newsletter ---------- */
  $$('.newsletter form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const input = $('input', f);
    if (!input.checkValidity() || !input.value) { input.focus(); input.placeholder = 'Escribe un correo válido'; return; }
    f.closest('.newsletter').innerHTML = '<p class="ok">Gracias. Te escribiremos solo cuando haya algo que merezca la pena.</p>';
  }));

  /* ---------- logotipo del pie ajustado al ancho ---------- */
  const word = $('.footer__word');
  const fit = () => { word.style.fontSize = '100px'; const r = document.createRange(); r.selectNodeContents(word); const s = r.getBoundingClientRect().width; word.style.fontSize = Math.floor(100 * word.clientWidth / s * .99) + 'px'; };
  if (word) { document.fonts.ready.then(fit); addEventListener('resize', fit); }

  const y = $('[data-year]'); if (y) y.textContent = new Date().getFullYear();
})();
