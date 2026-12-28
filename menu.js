/* SEVEN — menu page reveal (menu.html only).
   Headings and cards fade up as they scroll into view; inside each card the
   food slides up into its frame. Tapping a card opens it large. Links like menu.html#sauces open on that category. */
(() => {
  const wrap = document.querySelector('.menu-sections');
  if (!wrap) return;
  let observer = null;
  const init = () => {
    observer?.disconnect();
    const targets = [...wrap.querySelectorAll('[data-reveal]')];
    if (!('IntersectionObserver' in window)) { targets.forEach((el) => el.classList.add('is-in')); return; }
    observer = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); observer.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach((el) => observer.observe(el));
  };
  init();
  document.addEventListener('seven:menu-rendered', init);
  window.sevenOnLoad(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    if (target && target.classList.contains('menu-cat')) target.scrollIntoView();
  });
  // Changes saved in the dashboard (another tab) show up straight away.
  window.addEventListener('storage', (e) => {
    if (e.key === window.SEVEN_CONFIG?.storageKey) window.SEVEN_CONFIG.apply();
  });

  /* ---------- tap a card: it opens large ---------- */
  if (!('HTMLDialogElement' in window)) return;
  const box = document.createElement('dialog');
  box.className = 'menu-view';
  box.setAttribute('aria-labelledby', 'menu-view-name');
  box.innerHTML = `<button class="menu-view__close" type="button" aria-label="Close"><span aria-hidden="true">&times;</span></button>
    <div class="menu-view__media"></div>
    <div class="menu-view__body"><h2 class="menu-view__name" id="menu-view-name"></h2></div>`;
  document.body.append(box);
  const media = box.querySelector('.menu-view__media');
  const body = box.querySelector('.menu-view__body');
  const name = box.querySelector('.menu-view__name');
  let timer = 0;
  let opener = null;

  const markCards = () => wrap.querySelectorAll('.menu-item').forEach((card) => {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-haspopup', 'dialog');
  });
  markCards();
  document.addEventListener('seven:menu-rendered', markCards);

  const open = (card) => {
    if (box.open) return;
    opener = card;
    const img = card.querySelector('img.menu-item__img');
    media.replaceChildren();
    media.hidden = !img;
    if (img) {
      const big = new Image();
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      if (img.classList.contains('menu-item__img--contain')) big.className = 'is-contain';
      media.append(big);
    }
    name.textContent = card.querySelector('.menu-item__name')?.textContent || '';
    while (name.nextSibling) name.nextSibling.remove();
    card.querySelectorAll('.menu-item__body > :not(.menu-item__name), .menu-badges').forEach((el) => body.append(el.cloneNode(true)));
    clearTimeout(timer);
    box.classList.remove('is-closing');
    document.documentElement.classList.add('has-menu-view');
    box.showModal();
    box.scrollTop = 0;
    history.pushState({ seven: 'item' }, '');
  };
  const close = (fromBack) => {
    if (!box.open || box.classList.contains('is-closing')) return;
    box.classList.add('is-closing');
    if (!fromBack && history.state?.seven === 'item') history.back();
    timer = setTimeout(() => {
      box.close();
      box.classList.remove('is-closing');
      document.documentElement.classList.remove('has-menu-view');
      opener?.focus({ preventScroll: true });
    }, 240);
  };

  wrap.addEventListener('click', (e) => {
    const card = e.target.closest('.menu-item');
    if (card && !e.target.closest('a')) open(card);
  });
  wrap.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('menu-item')) { e.preventDefault(); open(e.target); }
  });
  box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.menu-view__close')) close(); });
  box.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  window.addEventListener('popstate', () => close(true));   // the phone's Back closes the item, not the page
})();
