document.documentElement.classList.add('no-ring');
window.addEventListener('keydown', (e) => { if (e.key === 'Tab') document.documentElement.classList.remove('no-ring'); }, true);
window.addEventListener('pointerdown', () => document.documentElement.classList.add('no-ring'), true);
/* ==========================================================================
   SEVEN digital menu — behaviour
   ========================================================================== */
(() => {
  const M = window.SEVEN_MENU;
  const PREVIEW = new URLSearchParams(location.search).has('preview');
  let content = M.get({ draft: PREVIEW });

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const behavior = () => (reduceMotion.matches ? 'auto' : 'smooth');
  const nextFrame = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn));

  const el = {
    welcome: $('#welcome'), poster: $('.welcome__poster'), video: $('.welcome__video'),
    welcomeLogo: $('.welcome__logo'), cta: $('#view-menu'), count: $('#welcome-count'), countNum: $('#welcome-num'), headline: $('#welcome-headline'),
    app: $('#app'), topbar: $('#topbar'), logoTop: $('#logo-top'), openOverview: $('#open-overview'),
    langbar: $('#langbar'), cats: $('#cats'), catsTrack: $('#cats-track'),
    main: $('#menu-main'), bannerSlot: $('#banner-slot'), sections: $('#sections'), toTop: $('#to-top'),
    overview: $('#overview'), overviewOverlay: $('#overview-overlay'), overviewList: $('#overview-list'), overviewTitle: $('#overview-title'), closeOverview: $('#close-overview'),
    sheet: $('#sheet'), sheetOverlay: $('#sheet-overlay'), closeSheet: $('#close-sheet'),
    previewBadge: $('#preview-badge')
  };

  /* ---------------- language ---------------- */
  const LANG_CODES = M.LANGS.map((l) => l.code);
  const detectLang = () => {
    const saved = M.store.get(M.LANG_KEY);
    if (LANG_CODES.includes(saved)) return saved;
    const prefs = (navigator.languages || [navigator.language || 'en']).map((l) => String(l).toLowerCase());
    for (const p of prefs) {
      if (p.startsWith('ckb') || p.startsWith('ku')) return 'ckb';
      if (p.startsWith('ar')) return 'ar';
      if (p.startsWith('en')) return 'en';
    }
    return 'en';
  };
  let lang = detectLang();
  // Interface wording: the dashboard's "Look & wording" text wins, otherwise the built-in text.
  const L = (key, vars = {}) => {
    const own = content.ui && content.ui[key] && typeof content.ui[key][lang] === 'string' ? content.ui[key][lang].trim() : '';
    return String(own || (M.UI[lang] || M.UI.en)[key] || M.UI.en[key] || '').replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  };
  const T = (value) => M.tr(value, lang);
  const countLabel = (n) => (n === 1 ? L('item') : L('items', { n }));

  /* ---------------- data views ---------------- */
  const categories = () => (content.categories || [])
    .filter((c) => c && c.visible !== false)
    .map((c) => ({ ...c, items: (c.items || []).filter((i) => i && i.visible !== false) }))
    .filter((c) => c.items.length);
  const itemIndex = new Map();     // id → { item, category }
  /* A category's dishes split into its parts (e.g. Main Course → Beef, Chicken).
     Dishes without a part come first, without a heading. */
  const groups = (c) => {
    const parts = (c.parts || []).filter((p) => p && p.id);
    const known = new Set(parts.map((p) => p.id));
    const out = [{ part: null, items: c.items.filter((i) => !known.has(i.part)) }];
    parts.forEach((p) => out.push({ part: p, items: c.items.filter((i) => i.part === p.id) }));
    return out.filter((g) => g.items.length);
  };

  /* ---------------- rendering ---------------- */
  // The drawing for a dish without a photo: its part's icon (e.g. Chicken), otherwise the category's.
  const iconFor = (item, category) => ((category.parts || []).find((p) => p && p.id === item.part) || {}).icon || category.icon || 'plate';
  const media = (item, category, { eager = false, large = false } = {}) => {
    if (M.safeMedia(item.image)) {
      return `<img src="${esc(M.safeMedia(item.image))}" alt="${esc(T(item.name))}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="${large ? 900 : 600}" height="${large ? 720 : 600}"${item.imageFit === 'cover' ? ' class="is-photo"' : ''} data-icon="${esc(iconFor(item, category))}">`;
    }
    return placeholderArt(iconFor(item, category));
  };
  const placeholderArt = (iconName) => `<div class="placeholder-art">${M.icon(iconName || 'plate')}<span>${esc(L('photoSoon'))}</span></div>`;

  const mealItem = (item) => {
    if (!item.meal || item.soldOut || !M.hasPrice(item.price)) return null;
    const meal = content.categories.flatMap((c) => c.items).find((x) => x.id === 'make-it-a-meal');
    return meal && !meal.soldOut && M.hasPrice(meal.price) ? meal : null;
  };
  const PLUS = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  const mealStrip = (item) => {
    const meal = mealItem(item);
    return meal ? `<span class="card__meal" data-meal><i>${PLUS}</i><span>${esc(T(meal.name))}</span><b><bdi>+${esc(M.fmtNumber(meal.price))}</bdi></b></span>` : '';
  };

  const pieces = (item) => (item.pieces ? ` <small class="pcs"><bdi>(${esc(item.pieces)})</bdi></small>` : '');
  const card = (item, category, eager, i = 0) => {
    const price = M.priceText(item, content, lang);
    return `<button class="card${item.soldOut ? ' is-sold' : ''}" type="button" data-item="${esc(item.id)}" data-reveal style="--d:${i % 2}">
      <span class="card__media">${media(item, category, { eager })}${item.soldOut ? `<span class="tag tag--sold">${esc(L('soldOut'))}</span>` : ''}${item.sample ? `<span class="tag tag--sample">${esc(L('sample'))}</span>` : ''}</span>
      <span class="card__info"><span class="card__name">${esc(T(item.name))}${pieces(item)}</span>${T(item.description) ? `<span class="card__desc">${esc(T(item.description))}</span>` : ""}<span class="card__foot"><span class="card__price${price ? '' : ' is-tba'}"><bdi>${esc(price || L('priceTBA'))}</bdi></span></span></span>${mealStrip(item)}
    </button>`;
  };

  const renderStatic = () => {
    const meta = M.LANGS.find((l) => l.code === lang) || M.LANGS[0];
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    // Welcome
    el.welcomeLogo.src = M.safeMedia(content.brand.logoWhite) || M.safeMedia(content.brand.logo);
    const wide = matchMedia('(orientation: landscape)').matches;
    const poster = M.safeMedia((wide && content.welcome.posterWide) || content.welcome.poster);
    if (poster) { if (!el.poster.dataset.moving && el.poster.getAttribute('src') !== poster) el.poster.src = poster; el.poster.hidden = false; } else el.poster.hidden = true;
    el.headline.textContent = T(content.welcome.headline) || 'I AM\nOBSESSED';
    el.cta.textContent = T(content.welcome.buttonText) || L('viewMenu');
    // Header
    $('img', el.logoTop).src = M.safeMedia(content.brand.logo);
    el.openOverview.setAttribute('aria-label', L('categories'));
    el.closeOverview.setAttribute('aria-label', L('close'));
    el.closeSheet.setAttribute('aria-label', L('close'));
    el.toTop.setAttribute('aria-label', L('backToTop'));
    el.overviewTitle.textContent = L('categories');
    // Look: main colour and what is shown (dashboard → "Look & wording").
    const look = content.look || {};
    const red = /^#[0-9a-f]{6}$/i.test(look.red || '') ? look.red : '#b71923';
    const deep = '#' + red.slice(1).match(/../g).map((h) => Math.round(parseInt(h, 16) * 0.84).toString(16).padStart(2, '0')).join('');
    document.documentElement.style.setProperty('--red', red);
    document.documentElement.style.setProperty('--red-deep', deep);
    el.langbar.hidden = look.showLanguages === false;
    el.langbar.setAttribute('aria-label', L('language'));
    el.langbar.innerHTML = M.LANGS.map((l) => `<button type="button" lang="${l.code}" data-lang="${l.code}" aria-pressed="${l.code === lang}">${esc(l.label)}</button>`).join('');
    el.previewBadge.hidden = !PREVIEW;
    el.previewBadge.textContent = L('previewBadge');
  };

  /* ---------------- welcome banner: photo slider ----------------
     Photos slide on their own (pausing while a finger is on it, while it is off
     screen or the tab is hidden) and can be swiped. Only transform/opacity are
     animated, so it stays smooth on any phone. */
  const bannerPhotos = () => {
    const b = content.banner || {};
    const list = Array.isArray(b.photos) ? b.photos.filter((p) => p && p.visible !== false && M.safeMedia(p.image)).map((p) => M.safeMedia(p.image)) : [];
    return list;
  };
  // The small line under the title shows only in languages that have one (Kurdish and Arabic have none).
  const bannerSub = (b) => (b.text && typeof b.text === 'object' ? String(b.text[lang] || '').trim() : b.text || '');
  const bannerHTML = () => {
    const b = content.banner;
    if (!b || b.visible === false) return '';
    const photos = bannerPhotos();
    const many = photos.length > 1;
    const slides = photos.length
      ? (many ? [photos[photos.length - 1], ...photos, photos[0], photos[1]] : photos).map((src, i) => `<div class="banner__slide"${many && (i < 1 || i > photos.length) ? ' aria-hidden="true"' : ''}><img src="${esc(src)}" alt="" decoding="async" draggable="false"${i === 0 ? ' fetchpriority="high"' : ''}></div>`).join('')
      : `<div class="banner__slide banner__slide--empty" aria-hidden="true"><span class="banner__bars"><i></i><i></i><i></i><i></i></span></div>`;
    const dots = many ? `<div class="banner__dots" aria-hidden="true">${photos.map((_, i) => `<i${i === 0 ? ' class="is-on"' : ''}></i>`).join('')}</div>` : '';
    return `<figure class="banner${photos.length ? '' : ' is-empty'}${many ? ' is-slider' : ''}" data-reveal><div class="banner__track">${slides}</div><figcaption class="banner__text">${T(b.title) ? `<h2 class="banner__title">${esc(T(b.title))}</h2>` : ''}${bannerSub(b) ? `<p class="banner__sub">${esc(bannerSub(b))}</p>` : ''}</figcaption>${dots}</figure>`;
  };
  let stopBanner = () => {};
  const startBanner = () => {
    stopBanner();
    const fig = $('.banner.is-slider', el.bannerSlot);
    if (!fig) { stopBanner = () => {}; return; }
    const track = $('.banner__track', fig);
    const dots = $$('.banner__dots i', fig);
    const count = dots.length;                 // real photos; the track also has a copy of the first one at the end
    const delay = Math.max(1, Math.min(15, Number((content.banner || {}).seconds) || 1)) * 1000;
    let index = 0, timer = 0, visible = true, dragging = false, startX = 0, startY = 0, dx = 0, width = 1, axis = '';
    // The photo in use sits in the middle; on wide screens its neighbours fill the sides (one copy waits before the first photo).
    const at = (i, px = 0) => `translate3d(calc(50% - var(--sw) / 2 - ${i + 1} * (var(--sw) + var(--sg)) + ${px}px), 0, 0)`;
    const set = (i, animate = true) => {
      index = i;
      track.style.transition = animate && !reduceMotion.matches ? '' : 'none';
      track.style.transform = at(i);
      dots.forEach((d, k) => d.classList.toggle('is-on', k === ((i % count) + count) % count));
    };
    // The timer after each slide is a safety net, so the slider can never stay stuck.
    const next = () => { set(index + 1); clearTimeout(timer); timer = setTimeout(() => { if (index >= count) set(0, false); schedule(); }, 1100); };
    const schedule = () => {
      clearTimeout(timer);
      if (!visible || dragging || document.hidden || reduceMotion.matches || document.body.classList.contains('is-welcome')) return;
      timer = setTimeout(next, delay);
    };
    // After sliding onto the copy of the first photo, jump back to the real one (invisible).
    const onEnd = (e) => {
      if (e.target !== track) return;
      if (index >= count) set(0, false);
      if (index < 0) set(count - 1, false);
      schedule();
    };
    track.addEventListener('transitionend', onEnd);
    // Swipe
    const down = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true; axis = ''; dx = 0; startX = e.clientX; startY = e.clientY; width = track.children[0].offsetWidth || 1;
      clearTimeout(timer);
      if (index >= count) set(0, false);
    };
    const move = (e) => {
      if (!dragging) return;
      const mx = e.clientX - startX, my = e.clientY - startY;
      if (!axis) { if (Math.abs(mx) < 6 && Math.abs(my) < 6) return; axis = Math.abs(mx) > Math.abs(my) ? 'x' : 'y'; if (axis === 'x') fig.setPointerCapture?.(e.pointerId); }
      if (axis !== 'x') return;
      dx = mx;
      // Swiping back from the first photo shows the last one (the copy at the end is used).
      if (index === 0 && dx > 0) { index = count; }
      track.style.transition = 'none';
      track.style.transform = at(index, dx);
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      if (axis === 'x') {
        const go = Math.abs(dx) > width * 0.18 ? (dx < 0 ? 1 : -1) : 0;
        set(Math.max(0, Math.min(count, index + go)));
        if (go === 0 && index === count) set(count);   // settles back onto the (copy of the) first photo
      }
      axis = ''; dx = 0;
      schedule();
    };
    fig.addEventListener('pointerdown', down);
    fig.addEventListener('pointermove', move);
    fig.addEventListener('pointerup', up);
    fig.addEventListener('pointercancel', up);
    fig.addEventListener('lostpointercapture', (e) => { if (e.target === fig) up(); });   // not the browser's own hand-over at the start of a swipe
    // Pause when off screen or when the tab is hidden.
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(([en]) => { visible = en.isIntersecting; schedule(); }, { threshold: 0.25 }) : null;
    io?.observe(fig);
    const onVis = () => schedule();
    document.addEventListener('visibilitychange', onVis);
    set(0, false);
    schedule();
    stopBanner = () => { clearTimeout(timer); io?.disconnect(); document.removeEventListener('visibilitychange', onVis); track.removeEventListener('transitionend', onEnd); };
  };

  /* Dishes always fill the whole row, on any screen: the number per row follows the
     screen and the number of dishes, so there is never an empty place beside them. */
  const layoutGrids = () => {
    const css = getComputedStyle(document.documentElement);
    const gap = parseFloat(css.getPropertyValue('--gap')) || 10, side = parseFloat(css.getPropertyValue('--gutter')) || 14;
    const W = document.documentElement.clientWidth - side * 2;
    const fit = W < 600 ? 2 : Math.max(3, Math.floor((W + gap) / ((W < 950 ? 176 : 200) + gap)));
    $$('.grid', el.sections).forEach((grid) => {
      const cards = [...grid.children], n = cards.length;
      const rows = Math.ceil(n / fit);
      let left = n, i = 0;
      const most = Math.ceil(n / rows);
      for (let r = rows; r > 0; r--) {
        const k = W < 600 ? Math.min(2, left) : Math.ceil(left / r);
        const w = (W - gap * (k - 1)) / k;
        for (let c = 0; c < k; c++, i++) {
          const el2 = cards[i];
          el2.style.setProperty('--k', k);
          // Wide places show the photo beside the text.
          el2.classList.toggle('card--row', w >= 540 || (n > 1 && k < most && w >= ((W - gap * (most - 1)) / most) * 1.4) || (W < 600 && k === 1));
          el2.classList.toggle('card--big', w >= 400);
        }
        left -= k;
      }
    });
  };

  const renderMenu = () => {
    const cats = categories();
    itemIndex.clear();
    // Category strip and overview panel
    el.catsTrack.innerHTML = cats.map((c) => `<button class="cat" type="button" data-cat="${esc(c.id)}"><span class="cat__tile">${M.icon(c.icon)}</span><span class="cat__name">${esc(T(c.name))}</span></button>`).join('');
    el.overviewList.innerHTML = cats.map((c) => `<li><button type="button" data-cat="${esc(c.id)}"><span class="cat__tile cat__tile--small">${M.icon(c.icon)}</span><span>${esc(T(c.name))}</span><span class="count">${esc(countLabel(c.items.length))}</span></button></li>`).join('');
    // Banner: a photo slider (or a neat placeholder until photos are added)
    el.bannerSlot.innerHTML = bannerHTML();
    startBanner();
    // Sections
    let n = 0;
    el.sections.innerHTML = cats.length ? cats.map((c) => {
      c.items.forEach((item) => {
        itemIndex.set(item.id, { item, category: c });
      });
      return `<section class="section" id="cat-${esc(c.id)}" data-cat="${esc(c.id)}" aria-labelledby="h-${esc(c.id)}">
        <div class="section__head" data-reveal><h2 class="section__title" id="h-${esc(c.id)}">${esc(T(c.name))}</h2><span class="section__count">${esc(countLabel(c.items.length))}</span></div>
        ${groups(c).map((g) => `${g.part ? `<div class="part__head" data-reveal><span class="part__icon">${M.icon(g.part.icon || c.icon)}</span><h3 class="part__title">${esc(T(g.part.name))}</h3><span class="part__line"></span></div>` : ''}
        <div class="grid">${g.items.map((item, i) => card(item, c, n++ < 4, i)).join('')}</div>`).join('')}
      </section>`;
    }).join('') : `<div class="empty">${M.icon('plate')}<p>—</p></div>`;
    sectionsCache = $$('.section', el.sections);
    layoutGrids();
    paintStats();
    activeId = null;
    spy(true);
    observeReveals();
  };

  /* ---------------- scroll reveal ----------------
     Each card, section title and the banner gently fades in, rises and grows
     into place as it scrolls into view (cards in a row follow one another). */
  let revealer = null;
  const observeReveals = () => {
    const nodes = $$('[data-reveal]:not(.is-in)');
    if (!('IntersectionObserver' in window) || reduceMotion.matches) { nodes.forEach((n) => n.classList.add('is-in')); return; }
    if (!revealer) revealer = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting && !document.body.classList.contains('is-welcome')) { e.target.classList.add('is-in'); revealer.unobserve(e.target); }
    }), { rootMargin: '0px 0px -6% 0px', threshold: 0.12 });
    nodes.forEach((n) => { revealer.unobserve(n); revealer.observe(n); });
  };

  const renderAll = () => { renderStatic(); renderMenu(); measure(); padStrip(); };

  /* Change language, keeping the visitor at the same place in the menu. */
  const setLang = (code) => {
    if (!LANG_CODES.includes(code) || code === lang) return;
    const anchor = currentSection();
    const offset = anchor ? anchor.getBoundingClientRect().top : 0;
    const anchorId = anchor?.id;
    lang = code;
    M.store.set(M.LANG_KEY, code);
    renderAll();
    $$('[data-reveal]').forEach((n) => { if (n.getBoundingClientRect().top < innerHeight) n.classList.add('is-in'); });
    if (anchorId && window.scrollY > 0) {
      const again = document.getElementById(anchorId);
      if (again) window.scrollTo({ top: again.getBoundingClientRect().top + window.scrollY - offset, behavior: 'auto' });
    }
  };

  /* ---------------- sticky measurements & scroll spy ---------------- */
  let sectionsCache = [];
  let activeId = null;
  let spyLock = false;
  let stickyH = 0;
  const measure = () => {
    const root = document.documentElement.style;
    root.setProperty('--search-h', '0px');
    stickyH = el.topbar.offsetHeight + el.cats.offsetHeight;
    root.setProperty('--sticky-h', `${stickyH}px`);
    el.cats.style.top = `${el.topbar.offsetHeight}px`;
  };
  const visibleSections = () => sectionsCache.filter((s) => !s.hidden);
  const currentSection = () => {
    const list = visibleSections();
    if (!list.length) return null;
    const line = stickyH + 12;
    let current = list[0];
    for (const s of list) { if (s.getBoundingClientRect().top - line <= 0) current = s; else break; }
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom && window.scrollY > 0) current = list[list.length - 1];
    return current;
  };
  const centerChip = (chip, smooth = true) => {
    if (!chip) return;
    const track = el.catsTrack;
    const t = track.getBoundingClientRect(), c = chip.getBoundingClientRect();
    const delta = (c.left + c.width / 2) - (t.left + t.width / 2);
    if (track.classList.contains('is-fitting') || (!spyLock && performance.now() - stripTouched < 1500)) return;   // never pulls the bar away from a finger
    if (Math.abs(delta) > 1) track.scrollBy({ left: delta, behavior: smooth && !reduceMotion.matches ? 'smooth' : 'auto' });
  };
  // A soft fade shows on the side where more categories are waiting (follows the language direction).
  const stripEdges = () => {
    const track = el.catsTrack, room = track.scrollWidth - track.clientWidth, x = Math.abs(track.scrollLeft);
    el.cats.classList.toggle('more-before', room > 4 && x > 6);
    el.cats.classList.toggle('more-after', room > 4 && x < room - 6);
  };
  let stripTouched = 0;
  // Extra space at both ends of the strip so even the first and last category can sit in the centre.
  const padStrip = () => {
    const track = el.catsTrack;
    const chips = [...track.querySelectorAll('.cat')];
    if (!chips.length) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.classList.remove('is-fitting');
    const rowWidth = chips.reduce((w, c) => w + c.offsetWidth, 0) + gap * (chips.length - 1);
    // Everything fits: the whole row sits in the middle and nothing slides.
    // Too many to fit: extra space at both ends so the selected one can slide to the centre.
    const fits = rowWidth + 16 <= track.clientWidth;
    track.classList.toggle('is-fitting', fits);
    track.style.setProperty('--strip-pad', fits ? '8px' : '10px');
    if (fits) track.scrollLeft = 0;
    stripEdges();
  };
  const setActive = (id, { smooth = true } = {}) => {
    if (id === activeId) return;
    activeId = id;
    $$('.cat', el.catsTrack).forEach((chip) => {
      const on = chip.dataset.cat === id;
      chip.classList.toggle('is-active', on);
      if (on) chip.setAttribute('aria-current', 'true'); else chip.removeAttribute('aria-current');
    });
    $$('button', el.overviewList).forEach((b) => b.classList.toggle('is-active', b.dataset.cat === id));
    centerChip($(`.cat[data-cat="${CSS.escape(id)}"]`, el.catsTrack), smooth);
  };
  const spy = (instant = false) => {
    if (spyLock) return;
    const s = currentSection();
    if (s) setActive(s.dataset.cat, { smooth: !instant });
  };
  const goToCategory = (id) => {
    const section = document.getElementById(`cat-${id}`);
    if (!section || section.hidden) return;
    measure();
    const top = section.getBoundingClientRect().top + window.scrollY - stickyH + 1;
    stripTouched = 0; spyLock = true;
    setActive(id);
    centerChip($(`.cat[data-cat="${CSS.escape(id)}"]`, el.catsTrack));
    const release = () => { spyLock = false; window.removeEventListener('scrollend', release); clearTimeout(timer); };
    const timer = setTimeout(release, 1100);
    window.addEventListener('scrollend', release, { once: true });
    window.scrollTo({ top: Math.max(0, top), behavior: behavior() });
    if (Math.abs(window.scrollY - top) < 2) release();
  };

  let scrollFrame = 0;
  const onScroll = () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      spy();
      el.toTop.classList.toggle('is-visible', window.scrollY > Math.max(600, window.innerHeight * 0.9));
    });
  };

  /* ---------------- views & favourites ----------------
     Counts are shared by everyone through stats.php (stored in the database).
     Each phone counts one view per dish per day, and remembers its own favourites.
     If the counter is not available (e.g. the files opened from a folder), the
     badges simply stay hidden. */
  const STATS_URL = 'stats.php';
  let stats = { views: {}, likes: {} };
  let statsOn = false;
  const readSet = (key) => { try { return new Set(JSON.parse(M.store.get(key) || '[]')); } catch { return new Set(); } };
  const liked = readSet('seven-liked');
  const saveLiked = () => M.store.set('seven-liked', JSON.stringify([...liked].slice(-400)));
  const today = () => new Date().toISOString().slice(0, 10);
  const viewedToday = () => { try { const v = JSON.parse(M.store.get('seven-viewed') || '{}'); return v && v.day === today() ? v : { day: today(), ids: [] }; } catch { return { day: today(), ids: [] }; } };
  const fmtCount = (n) => (n >= 10000 ? `${Math.round(n / 1000)}k` : n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n || 0));
  const paintStats = () => {
    document.body.classList.toggle('has-stats', statsOn && (content.look || {}).showStats !== false);
    if (!statsOn) return;
    $$('[data-stats]').forEach((box) => {
      const id = box.dataset.stats;
      $('.stat--like b', box).textContent = fmtCount(stats.likes[id]);
      $('.stat--view b', box).textContent = fmtCount(stats.views[id]);
      $('.stat--like', box).classList.toggle('is-on', liked.has(id));
    });
    if (!el.sheet.hidden && openId) paintSheetStats(openId);
  };
  const paintSheetStats = (id) => {
    const box = $('#sheet-stats');
    const show = statsOn && (content.look || {}).showStats !== false;
    box.hidden = !show;
    if (!show) return;
    const on = liked.has(id);
    const btn = $('#sheet-like');
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', L(on ? 'unfavourite' : 'favourite'));
    btn.classList.toggle('is-on', on);
    $('#sheet-like-count').textContent = fmtCount(stats.likes[id]);
    $('#sheet-view-count').textContent = fmtCount(stats.views[id]);
    $('#sheet-view-label').textContent = L('views');
  };
  const send = (type, id) => fetch(STATS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type, id }), keepalive: true })
    .then((r) => (r.ok ? r.json() : null)).catch(() => null);
  const loadStats = () => fetch(STATS_URL, { headers: { Accept: 'application/json' } })
    .then((r) => (r.ok && /json/.test(r.headers.get('content-type') || '') ? r.json() : null))
    .then((d) => { if (d && typeof d.views === 'object') { stats = { views: d.views || {}, likes: d.likes || {} }; statsOn = true; } paintStats(); })
    .catch(() => { statsOn = false; paintStats(); });
  const countView = (id) => {
    if (!statsOn) return;
    const v = viewedToday();
    if (v.ids.includes(id)) return;
    v.ids.push(id); M.store.set('seven-viewed', JSON.stringify(v));
    stats.views[id] = (Number(stats.views[id]) || 0) + 1; paintStats();
    send('view', id).then((r) => { if (r && r.ok) { stats.views[id] = r.views; stats.likes[id] = r.likes; paintStats(); } });
  };
  const toggleLike = (id) => {
    if (!statsOn) return;
    const on = !liked.has(id);
    if (on) liked.add(id); else liked.delete(id);
    saveLiked();
    stats.likes[id] = Math.max(0, (Number(stats.likes[id]) || 0) + (on ? 1 : -1)); paintStats();
    send(on ? 'like' : 'unlike', id).then((r) => { if (r && r.ok) { stats.views[id] = r.views; stats.likes[id] = r.likes; paintStats(); } });
  };
  let openId = null;

  /* ---------------- overlays (overview panel & product sheet) ---------------- */
  let lastFocus = null;
  const lockBody = (on) => document.body.classList.toggle('is-locked', on);
  const show = (panel, overlay) => {
    panel.hidden = false; overlay.hidden = false;
    nextFrame(() => { panel.classList.add('is-open'); overlay.classList.add('is-open'); });
  };
  const hide = (panel, overlay) => {
    panel.classList.remove('is-open'); overlay.classList.remove('is-open');
    const done = () => { if (!panel.classList.contains('is-open')) { panel.hidden = true; overlay.hidden = true; } };
    if (reduceMotion.matches) done(); else setTimeout(done, 340);
  };

  const openOverview = () => {
    lastFocus = document.activeElement;
    show(el.overview, el.overviewOverlay);
    el.openOverview.setAttribute('aria-expanded', 'true');
    lockBody(true);
    history.pushState({ seven: 'overview' }, '');
    setTimeout(() => ($('button.is-active', el.overviewList) || $('button', el.overviewList))?.focus({ preventScroll: true }), 60);
  };
  const closeOverview = (fromHistory = false) => {
    if (el.overview.hidden) return;
    hide(el.overview, el.overviewOverlay);
    el.openOverview.setAttribute('aria-expanded', 'false');
    lockBody(false);
    if (!fromHistory && history.state?.seven === 'overview') history.back();
    lastFocus?.focus?.({ preventScroll: true });
  };

  // The switch in an opened sandwich: turning it on shows the full price of the meal.
  const paintMeal = (on) => {
    const { item } = itemIndex.get(openId);
    const meal = mealItem(item);
    const box = $('#sheet-meal');
    box.hidden = !meal;
    if (!meal) return;
    box.setAttribute('aria-checked', String(on));
    box.innerHTML = `<i>${PLUS}</i><span class="meal__text"><strong>${esc(T(meal.name))}</strong><small><bdi>+${esc(M.priceText(meal, content, lang))}</bdi></small></span><span class="meal__switch" aria-hidden="true"></span>`;
    const total = on ? { ...item, price: Number(item.price) + Number(meal.price) } : item;
    $('#sheet-price').innerHTML = `<bdi>${esc(M.priceText(total, content, lang))}</bdi>${on ? `<small><bdi>${esc(M.fmtNumber(item.price))} + ${esc(M.fmtNumber(meal.price))}</bdi></small>` : ''}`;
  };

  const openSheet = (id, asMeal = false) => {
    const entry = itemIndex.get(id);
    if (!entry) return;
    const { item, category } = entry;
    const price = M.priceText(item, content, lang);
    $('#sheet-media').innerHTML = media(item, category, { eager: true, large: true });
    $('#sheet-tags').innerHTML = `${item.soldOut ? `<span class="tag tag--sold">${esc(L('soldOut'))}</span>` : ''}${item.sample ? `<span class="tag tag--sample">${esc(L('sample'))}</span>` : ''}`;
    $('#sheet-title').innerHTML = esc(T(item.name)) + pieces(item);
    openId = id;
    paintSheetStats(id);
    countView(id);
    const priceEl = $('#sheet-price');
    priceEl.innerHTML = `<bdi>${esc(price || L('priceTBA'))}</bdi>`;
    priceEl.classList.toggle('is-tba', !price);
    paintMeal(asMeal);
    const desc = T(item.description);
    $('#sheet-desc').textContent = desc;
    $('#sheet-desc').hidden = !desc;
    const ingr = M.ingredientList(item.ingredients, lang);
    $('#sheet-ingredients').innerHTML = ingr.length ? `<h3>${esc(L('ingredients'))}</h3><ul>${ingr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
    $('#sheet-ingredients').hidden = !ingr.length;
    const opts = (item.options || []).filter((o) => o && T(o.name));
    $('#sheet-options').innerHTML = opts.length ? `<h3>${esc(L('options'))}</h3><ul>${opts.map((o) => {
      const p = M.optionPrice(o, content, lang);
      return `<li><span>${esc(T(o.name))}</span><span class="p${p ? '' : ' is-tba'}"><bdi>${esc(p || '—')}</bdi></span></li>`;
    }).join('')}</ul>` : '';
    $('.sheet__scroll', el.sheet).scrollTop = 0;
    el.sheet.style.removeProperty('--drag');
    lastFocus = document.activeElement;
    show(el.sheet, el.sheetOverlay);
    lockBody(true);
    history.pushState({ seven: 'sheet' }, '');
    setTimeout(() => el.closeSheet.focus({ preventScroll: true }), 60);
  };
  const closeSheet = (fromHistory = false) => {
    if (el.sheet.hidden) return;
    hide(el.sheet, el.sheetOverlay);
    lockBody(false);
    if (!fromHistory && history.state?.seven === 'sheet') history.back();
    lastFocus?.focus?.({ preventScroll: true });
  };

  // Swipe the sheet down to close it (phones).
  (() => {
    let startY = 0, dy = 0, dragging = false;
    const scroller = $('.sheet__scroll', el.sheet);
    el.sheet.addEventListener('touchstart', (e) => {
      if (window.innerWidth >= 640 || scroller.scrollTop > 0) return;
      dragging = true; startY = e.touches[0].clientY; dy = 0;
    }, { passive: true });
    el.sheet.addEventListener('touchmove', (e) => {
      if (!dragging) return;
      dy = Math.max(0, e.touches[0].clientY - startY);
      if (dy > 0) { el.sheet.classList.add('is-dragging'); el.sheet.style.setProperty('--drag', `${dy}px`); }
    }, { passive: true });
    el.sheet.addEventListener('touchend', () => {
      if (!dragging) return;
      dragging = false;
      el.sheet.classList.remove('is-dragging');
      if (dy > 100) closeSheet(); else el.sheet.style.removeProperty('--drag');
    });
  })();

  // Keep keyboard focus inside an open dialog.
  const trapFocus = (e, panel) => {
    const focusables = $$('button, a[href], input, [tabindex]:not([tabindex="-1"])', panel).filter((n) => !n.hidden && n.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  /* ---------------- welcome screen ----------------
     The SEVEN video plays by itself (muted, no play button). After a few seconds
     (dashboard → "Seconds before the button", 5 by default) the "View Menu" button
     appears. If the video cannot play, the button appears straight away. */
  // A SEVEN-style countdown 5 → 4 → 3 → 2 → 1 plays over the video, then the button appears.
  const COUNT_FROM = 5;
  let introDone = false, introTimer = 0;
  const showCount = (n) => {
    el.countNum.textContent = n === 1 ? L('second') : n === 2 ? L('twoSeconds') : L('seconds', { n });
    el.count.classList.remove('is-tick');
    void el.count.offsetWidth;            // restart the number + ring animation
    el.count.classList.add('is-tick');
  };
  const startCountdown = () => {
    let n = COUNT_FROM;
    el.welcome.classList.add('is-counting');
    showCount(n);
    introTimer = setInterval(() => {
      n -= 1;
      if (n < 1) showButton(); else showCount(n);
    }, 1000);
  };
  // The menu behind the film is laid out only now, so its photos never disturb the film.
  const prepareMenu = () => { if (!document.body.classList.contains('app-ready')) { document.body.classList.add('app-ready'); measure(); padStrip(); } };
  const showButton = () => {
    if (introDone) return;
    introDone = true; clearInterval(introTimer);
    el.welcome.classList.remove('is-counting');
    el.welcome.classList.add('is-ready');
    prepareMenu();
    el.cta.tabIndex = 0;
  };
  // The film starts in index.html itself, so it is already moving when this code arrives.
  const onWelcome = () => document.body.classList.contains('is-welcome');
  let filmPending = false, filmDrawn = false, filmBlocked = () => {};
  const playFilm = () => {
    const v = el.video;
    if (filmDrawn || document.hidden || filmPending || !v.paused || !onWelcome()) return;
    v.muted = v.defaultMuted = true; v.loop = true;
    filmPending = true;
    Promise.resolve(v.play()).catch((err) => { if (err && err.name === 'NotAllowedError') filmBlocked(); }).finally(() => { filmPending = false; });
  };
  const startIntro = () => {
    const v = el.video;
    const wide = matchMedia('(orientation: landscape)').matches;   // laptops and TVs get the wide film
    const src = M.safeMedia((wide && content.welcome.videoWide) || content.welcome.video, { images: false });
    requestAnimationFrame(() => el.welcome.classList.add('is-started'));
    let counting = false;
    const count = () => { if (!counting) { counting = true; startCountdown(); } };
    // A phone in Low Power Mode refuses every video: film-player.js draws the film instead.
    filmBlocked = () => {
      if (el.poster.dataset.moving) return;
      el.poster.dataset.moving = '1';
      const canvas = document.createElement('canvas');
      canvas.className = 'welcome__film'; canvas.setAttribute('aria-hidden', 'true');
      const simple = () => { canvas.remove(); if (!wide) el.poster.src = '../hero-moving-phone.webp'; count(); };
      const script = document.createElement('script');
      script.onload = () => window.sevenFilm(wide ? 'menu-film-wide.mp4' : 'menu-film-phone.mp4', canvas, onWelcome).then(() => {
        filmDrawn = true; v.pause(); v.after(canvas); count();
      }).catch(simple);
      script.onerror = simple;
      script.src = '../film-player.js?v=105';
      document.head.append(script);
    };
    const moving = () => { if (!v.paused && v.currentTime > 0.05) { el.welcome.classList.add('is-playing'); count(); } };
    ['playing', 'timeupdate'].forEach((n) => v.addEventListener(n, moving));
    ['loadeddata', 'canplay'].forEach((n) => v.addEventListener(n, playFilm));
    ['touchstart', 'touchend', 'pointerdown'].forEach((n) => addEventListener(n, playFilm, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', playFilm);
    addEventListener('pageshow', playFilm);
    // Whatever stops the film on the welcome screen, it goes on again within a second.
    let last = -1, still = 0;
    setInterval(() => {
      if (document.hidden || !onWelcome()) return;
      if (v.paused) { playFilm(); return; }
      still = v.currentTime === last ? still + 1 : 0; last = v.currentTime;
      if (still >= 3 && v.readyState >= 3) { still = 0; v.pause(); playFilm(); }
    }, 700);
    if (src && new URL(src, location.href).href !== (v.currentSrc || new URL(src, location.href).href)) { v.src = src; }
    moving(); playFilm();
    // The five seconds run over the moving film; on very slow internet they start after 2 s anyway.
    setTimeout(count, 2000);
  };

  const enterMenu = ({ instant = false, push = true } = {}) => {
    showButton();
    el.welcome.classList.add('is-leaving');
    document.body.classList.remove('is-welcome');
    el.app.removeAttribute('aria-hidden');
    el.welcome.setAttribute('aria-hidden', 'true');
    el.video.pause();
    if (push) history.pushState({ seven: 'menu' }, '');
    measure(); padStrip(); spy(true); startBanner();
    requestAnimationFrame(() => { $$('[data-reveal]').forEach((n) => { const r = n.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) n.classList.add('is-in'); }); observeReveals(); });
    const finish = () => { el.welcome.hidden = true; };
    if (instant || reduceMotion.matches) finish(); else setTimeout(finish, 560);
    el.main.focus({ preventScroll: true });
  };
  const showWelcome = () => {
    el.welcome.hidden = false;
    el.welcome.removeAttribute('aria-hidden');
    el.app.setAttribute('aria-hidden', 'true');
    document.body.classList.add('is-welcome');
    nextFrame(() => el.welcome.classList.remove('is-leaving'));
    playFilm();   // coming back with the phone's back button
    el.cta.focus({ preventScroll: true });
  };
  el.cta.addEventListener('click', () => enterMenu());

  /* ---------------- events ---------------- */
  el.langbar.addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); });
  // Category bar: swipe with a finger, or drag with the mouse on a small window.
  const strip = el.catsTrack;
  let grab = null, dragged = false;
  strip.addEventListener('scroll', stripEdges, { passive: true });
  ['touchstart', 'touchmove', 'wheel'].forEach((n) => strip.addEventListener(n, () => { stripTouched = performance.now(); }, { passive: true }));
  strip.addEventListener('pointerdown', (e) => { dragged = false; if (e.pointerType === 'mouse' && e.button === 0) grab = { x: e.clientX, left: strip.scrollLeft }; });
  addEventListener('pointermove', (e) => {
    if (!grab) return;
    const d = e.clientX - grab.x;
    if (Math.abs(d) > 5) { dragged = true; stripTouched = performance.now(); }
    if (dragged) strip.scrollLeft = grab.left - d;
  });
  addEventListener('pointerup', () => { grab = null; });
  strip.addEventListener('click', (e) => { if (dragged) { e.stopImmediatePropagation(); e.preventDefault(); dragged = false; } }, true);
  el.catsTrack.addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) goToCategory(b.dataset.cat); });
  el.overviewList.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    closeOverview();
    setTimeout(() => goToCategory(b.dataset.cat), reduceMotion.matches ? 0 : 120);
  });
  el.sections.addEventListener('click', (e) => {
    const heart = e.target.closest('[data-like]');
    if (heart && statsOn) { e.preventDefault(); e.stopPropagation(); toggleLike(heart.dataset.like); heart.classList.remove('pop'); void heart.offsetWidth; heart.classList.add('pop'); return; }
    const c = e.target.closest('.card[data-item]'); if (c) openSheet(c.dataset.item, !!e.target.closest('[data-meal]'));
  });
  $('#sheet-meal').addEventListener('click', () => paintMeal($('#sheet-meal').getAttribute('aria-checked') !== 'true'));
  $('#sheet-like').addEventListener('click', () => { if (openId) { toggleLike(openId); const b = $('#sheet-like'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } });
  // A missing photo becomes the neat "photo coming soon" placeholder.
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.icon) return;
    const holder = document.createElement('div');
    holder.innerHTML = placeholderArt(img.dataset.icon);
    img.replaceWith(holder.firstElementChild);
  }, true);

  el.openOverview.addEventListener('click', openOverview);
  el.closeOverview.addEventListener('click', () => closeOverview());
  el.overviewOverlay.addEventListener('click', () => closeOverview());
  el.closeSheet.addEventListener('click', () => closeSheet());
  el.sheetOverlay.addEventListener('click', () => closeSheet());
  el.toTop.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: behavior() }); });
  el.logoTop.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: behavior() }); });

  document.addEventListener('keydown', (e) => {
    if (!el.sheet.hidden) { if (e.key === 'Escape') closeSheet(); else if (e.key === 'Tab') trapFocus(e, el.sheet); return; }
    if (!el.overview.hidden) { if (e.key === 'Escape') closeOverview(); else if (e.key === 'Tab') trapFocus(e, el.overview); return; }
  });
  // Phone "back" closes the open sheet/panel first, then returns to the welcome screen.
  window.addEventListener('popstate', (e) => {
    const s = e.state?.seven;
    if (!el.sheet.hidden && s !== 'sheet') { closeSheet(true); return; }
    if (!el.overview.hidden && s !== 'overview') { closeOverview(true); return; }
    if (!s && !document.body.classList.contains('is-welcome')) showWelcome();
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  let resizeFrame = 0;
  window.addEventListener('resize', () => { cancelAnimationFrame(resizeFrame); resizeFrame = requestAnimationFrame(() => { layoutGrids(); measure(); padStrip(); activeId = null; spy(true); }); });
  if (document.fonts?.ready) document.fonts.ready.then(() => { measure(); spy(true); });

  // Live preview: the admin dashboard's changes appear here instantly (preview mode only).
  if (PREVIEW) {
    window.addEventListener('storage', (e) => {
      if (e.key !== M.DRAFT_KEY) return;
      const y = window.scrollY;
      content = M.get({ draft: true });
      renderAll();
      window.scrollTo(0, y);
    });
  }

  /* ---------------- start ---------------- */
  renderAll();
  // Views and favourites need a database, which GitHub does not have, so they stay off here.
  if (location.hash === '#menu') enterMenu({ instant: true, push: false });
  else startIntro();
})();
