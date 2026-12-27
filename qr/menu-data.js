/* ==========================================================================
   SEVEN digital menu — content model, translations and shared helpers.
   --------------------------------------------------------------------------
   DEFAULTS below is the starting content (with clearly marked placeholders).
   The real, published content comes from the database through content.php
   and is edited in the online admin (admin.php).
   Nothing here needs editing by hand.
   ========================================================================== */
(() => {
  const LANGS = [
    { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
    { code: 'ckb', label: 'کوردی', short: 'کوردی', dir: 'rtl' },
    { code: 'ar', label: 'العربية', short: 'عربي', dir: 'rtl' }
  ];

  /* Fixed interface wording, in all three languages. */
  const UI = {
    en: {
      views: 'Views', ingredients: 'Ingredients', favourite: 'Add to favourites', unfavourite: 'Remove from favourites', favourites: 'Favourites',
      viewMenu: 'View Menu', language: 'Language', categories: 'Categories', search: 'Search',
      searchPlaceholder: 'Search dishes, drinks…', clear: 'Clear', close: 'Close',
      noResults: 'No items match “{q}”.', results: '{n} results', result: '1 result',
      items: '{n} items', item: '1 item', soldOut: 'Sold out', priceTBA: 'Price coming soon',
      options: 'Sizes & options', backToTop: 'Back to top', playVideo: 'Play video', pauseVideo: 'Pause video',
      location: 'Our location', instagram: 'Instagram', sample: 'Sample', photoSoon: 'Photo coming soon',
      menu: 'Menu', previewBadge: 'Draft preview',
      seconds: '{n} seconds', twoSeconds: '2 seconds', second: '1 second'
    },
    ckb: {
      views: 'بینین', ingredients: 'پێکهاتەکان', favourite: 'زیادکردن بۆ دڵخوازەکان', unfavourite: 'لابردن لە دڵخوازەکان', favourites: 'دڵخوازەکان',
      viewMenu: 'بینینی مینیو', language: 'زمان', categories: 'پۆلەکان', search: 'گەڕان',
      searchPlaceholder: 'بگەڕێ بۆ خواردن و خواردنەوە…', clear: 'سڕینەوە', close: 'داخستن',
      noResults: 'هیچ بابەتێک لەگەڵ «{q}» ناگونجێت.', results: '{n} ئەنجام', result: '1 ئەنجام',
      items: '{n} بابەت', item: '1 بابەت', soldOut: 'نەماوە', priceTBA: 'نرخ بەم زووانە',
      options: 'قەبارە و هەڵبژاردنەکان', backToTop: 'گەڕانەوە بۆ سەرەوە', playVideo: 'لێدانی ڤیدیۆ', pauseVideo: 'ڕاگرتنی ڤیدیۆ',
      location: 'شوێنی ئێمە', instagram: 'ئینستاگرام', sample: 'نموونە', photoSoon: 'وێنە بەم زووانە',
      menu: 'مینیو', previewBadge: 'پێشبینینی ڕەشنووس',
      seconds: '{n} چرکە', twoSeconds: '2 چرکە', second: '1 چرکە'
    },
    ar: {
      views: 'مشاهدات', ingredients: 'المكونات', favourite: 'أضف إلى المفضلة', unfavourite: 'إزالة من المفضلة', favourites: 'المفضلة',
      viewMenu: 'عرض القائمة', language: 'اللغة', categories: 'الأقسام', search: 'بحث',
      searchPlaceholder: 'ابحث عن الأطباق والمشروبات…', clear: 'مسح', close: 'إغلاق',
      noResults: 'لا توجد أصناف تطابق «{q}».', results: '{n} نتيجة', result: 'نتيجة واحدة',
      items: '{n} أصناف', item: 'صنف واحد', soldOut: 'نفدت الكمية', priceTBA: 'السعر قريباً',
      options: 'الأحجام والخيارات', backToTop: 'العودة إلى الأعلى', playVideo: 'تشغيل الفيديو', pauseVideo: 'إيقاف الفيديو',
      location: 'موقعنا', instagram: 'إنستغرام', sample: 'نموذج', photoSoon: 'الصورة قريباً',
      menu: 'القائمة', previewBadge: 'معاينة المسودة',
      seconds: '{n} ثوانٍ', twoSeconds: 'ثانيتان', second: 'ثانية واحدة'
    }
  };

  /* Category icons: solid shapes in one style (48×48), shown on a soft rounded tile. */
  const ICONS = {
    burger: '<path d="M10.2 23.4C10.2 14.2 16.4 7.8 24 7.8s13.8 6.4 13.8 15.6c0 .7-.5 1.1-1.1 1.1H11.3c-.6 0-1.1-.4-1.1-1.1z"/><rect x="7.9" y="26.6" width="32.2" height="6.2" rx="3.1"/><rect x="10.3" y="34.8" width="27.4" height="6.4" rx="3.2"/>',
    chicken: '<path d="M30.6 6.6c5.6 0 10.2 4.6 10.2 10.2 0 6.9-6.2 11.3-12.2 11.3-1.6 0-3 .4-4.1 1.5l-3.6 3.6c.6 1.8.2 3.8-1.2 5.2a5 5 0 0 1-7.1-.2 5 5 0 0 1-3.3-8.6c1.4-1.4 3.4-1.8 5.2-1.2l3.6-3.6c1.1-1.1 1.5-2.5 1.5-4.1 0-6 4.4-12.1 11-12.1z"/>',
    sides: '<rect x="14.2" y="6.4" width="3.6" height="19" rx="1.8" transform="rotate(-8 16 16)"/><rect x="19.6" y="4.6" width="3.6" height="20" rx="1.8"/><rect x="24.9" y="5.8" width="3.6" height="19" rx="1.8"/><rect x="30.2" y="6.4" width="3.6" height="19" rx="1.8" transform="rotate(8 32 16)"/><path d="M10.4 20.6h27.2c.8 0 1.4.7 1.2 1.5l-3.3 17.6a2.6 2.6 0 0 1-2.6 2.1H15.1a2.6 2.6 0 0 1-2.6-2.1L9.2 22.1c-.2-.8.4-1.5 1.2-1.5z"/>',
    sauces: '<rect x="9.5" y="13.4" width="29" height="4" rx="2"/><rect x="6" y="18.6" width="36" height="5.4" rx="2.7"/><path fill-rule="evenodd" d="M8.6 26h30.8l-2.4 10.4a3 3 0 0 1-2.9 2.3H13.9a3 3 0 0 1-2.9-2.3zm8.2 2.6h1.8v7.6h-1.8zm6.3 0h1.8v7.6h-1.8zm6.3 0h1.8v7.6h-1.8z"/>',
    "ice-cream": '<path d="M13.6 21.4C13.6 13.6 18.2 7.6 24 7.6s10.4 6 10.4 13.8c0 .8-.6 1.4-1.4 1.4H15c-.8 0-1.4-.6-1.4-1.4z"/><path d="M15.6 25.2h16.8c.9 0 1.5.9 1.1 1.7l-7.7 14.2a2 2 0 0 1-3.6 0l-7.7-14.2c-.4-.8.2-1.7 1.1-1.7z"/>',
    desserts: '<path fill-rule="evenodd" d="M24 7.2c1.5 0 2.9.2 4.3.6a5.2 5.2 0 0 0 6.4 6.4 5.2 5.2 0 0 0 5.2 4.6c.3 1.7.5 3.4.5 5.2 0 9.3-7.5 16.8-16.8 16.8S7.2 33.3 7.2 24 14.7 7.2 24 7.2zm-5.6 9a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8zm9 6.4a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6zm-11 7.2a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zm8.2 3.4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zm8.4-1.6a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8z"/>',
    drinks: '<path d="M25.4 13.6l3.7-8.8c.3-.7 1.1-1 1.8-.7.7.3 1 1.1.7 1.8l-3.2 7.7z"/><rect x="12.4" y="13.8" width="23.2" height="5" rx="2.5"/><path d="M14.2 21h19.6l-2 18.3a2.6 2.6 0 0 1-2.6 2.3H18.8a2.6 2.6 0 0 1-2.6-2.3z"/>',
    star: '<path d="M24 6.6c.6 0 1.1.3 1.3.9l4.2 9 9.8 1.3c1.2.2 1.7 1.6.8 2.5l-7.2 6.8 1.8 9.7c.2 1.2-1 2.1-2.1 1.5L24 33.6l-8.6 4.7c-1.1.6-2.3-.3-2.1-1.5l1.8-9.7-7.2-6.8c-.9-.9-.4-2.3.8-2.5l9.8-1.3 4.2-9c.2-.6.7-.9 1.3-.9z"/>',
    plate: '<path fill-rule="evenodd" d="M24 8.6c8.5 0 15.4 6.9 15.4 15.4S32.5 39.4 24 39.4 8.6 32.5 8.6 24 15.5 8.6 24 8.6zm0 6.4a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/>'
  };
  const ICON_NAMES = { burger: 'Burger', chicken: 'Chicken', sides: 'Fries / sides', sauces: 'Sauce container', 'ice-cream': 'Ice cream', desserts: 'Cookie / dessert', drinks: 'Drink', star: 'Star', plate: 'Plate' };
  const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.plate}</svg>`;

  /* ------------------------------------------------------------------
     Starting content — from the SEVEN Digital Menu Design Brief.
     Prices are left empty until supplied ("Price coming soon").
     Items marked `sample: true` are placeholders and show a "Sample" tag.
  ------------------------------------------------------------------- */
  const t = (en, ckb, ar) => ({ en, ckb, ar });
  const NO_DESC = t('', '', '');
  const item = (id, name, description = NO_DESC, extra = {}) => ({
    id, name, description, ingredients: NO_DESC, image: '', part: '', price: null, options: [], soldOut: false, visible: true, sample: false, ...extra
  });

  const DEFAULTS = {
    version: 2,
    brand: { logo: 'seven-logo-red.png', logoWhite: 'seven-logo-white.png' },
    welcome: {
      video: '',
      poster: '',
      seconds: 2,
      headline: t('I AM\nOBSESSED', 'I AM\nOBSESSED', 'I AM\nOBSESSED'),
      buttonText: t('View Menu', 'بینینی مینیو', 'عرض القائمة')
    },
    links: {
      instagram: 'https://www.instagram.com/seven.iraq/',
      location: 'https://www.google.com/maps/search/?api=1&query=Grand%20Boulevard%20-%20Nergis%20Park%2C%20Sulaymaniyah'
    },
    currency: t('IQD', 'دینار', 'د.ع'),
    /* Look & wording (dashboard → "Look & wording"). */
    look: { red: '#b71923', showStats: true, showLanguages: true },
    ui: {},
    /* Welcome banner: photos slide on their own (example SEVEN photos to start). No photos = a neat placeholder. */
    banner: {
      visible: true,
      photos: [],
      seconds: 2,
      title: t('Welcome to SEVEN', 'بەخێربێن بۆ سێڤن', 'أهلاً بكم في سيفن'),
      text: t('Smashed thin, seared hard, stacked high.', 'تەنک پانکراوە، بە گەرمی برژاوە، بەرز ڕیزکراوە.', 'مهروس رقيق، مشوي بإتقان، مكدّس عالياً.')
    },
    categories: []
  };

  /* ---------------- helpers ---------------- */
  const DRAFT_KEY = 'seven-menu-draft-v2';
  const LANG_KEY = 'seven-menu-lang';
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  // Objects merge key by key (new fields get defaults); lists are replaced whole.
  const merge = (base, over) => {
    if (!isObj(over)) return clone(base);
    const out = clone(base);
    Object.keys(over).forEach((k) => { out[k] = isObj(base[k]) && isObj(over[k]) ? merge(base[k], over[k]) : clone(over[k]); });
    return out;
  };
  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); return true; } catch (_) { return false; } },
    remove(key) { try { localStorage.removeItem(key); } catch (_) {} }
  };
  const published = () => (isObj(window.SEVEN_MENU_PUBLISHED) ? window.SEVEN_MENU_PUBLISHED : {});
  const readDraft = () => { try { const raw = store.get(DRAFT_KEY); return raw ? JSON.parse(raw) : null; } catch (_) { return null; } };
  // Older menus had one banner image: it becomes the first slide (the old sample photo is dropped).
  const upgrade = (c) => {
    const b = c.banner;
    if (isObj(b) && (!Array.isArray(b.photos) || !b.photos.length) && typeof b.image === 'string' && b.image && b.image !== 'banner.webp') {
      b.photos = [{ image: b.image, visible: true }];
    }
    if (isObj(b)) delete b.image;
    return c;
  };
  const getPublished = () => upgrade(merge(DEFAULTS, published()));
  const get = ({ draft = false } = {}) => {
    const base = getPublished();
    const d = draft ? readDraft() : null;
    return d ? upgrade(merge(base, d)) : base;
  };
  const saveDraft = (content) => store.set(DRAFT_KEY, JSON.stringify(content));
  const clearDraft = () => store.remove(DRAFT_KEY);

  /* Text in the chosen language, falling back to English. */
  const tr = (value, lang) => {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return (value[lang] && String(value[lang]).trim()) ? value[lang] : (value.en || '');
  };
  const fmtNumber = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
  const hasPrice = (p) => p !== null && p !== '' && p !== undefined && !Number.isNaN(Number(p));
  /* "7,000 IQD", or a range "7,000 – 10,000 IQD" for items with sizes. Empty when no price is set. */
  const priceText = (item, content, lang) => {
    const cur = tr(content.currency, lang);
    const prices = (item.options || []).map((o) => o.price).filter(hasPrice).map(Number);
    if (!prices.length && hasPrice(item.price)) prices.push(Number(item.price));
    if (!prices.length) return '';
    const lo = Math.min(...prices), hi = Math.max(...prices);
    return lo === hi ? `${fmtNumber(lo)} ${cur}` : `${fmtNumber(lo)} – ${fmtNumber(hi)} ${cur}`;
  };
  const optionPrice = (opt, content, lang) => (hasPrice(opt.price) ? `${fmtNumber(opt.price)} ${tr(content.currency, lang)}` : '');

  /* Search-friendly text: lower case, no Arabic diacritics, unified letter forms. */
  const normalize = (s) => String(s || '').toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[إأآٱ]/g, 'ا').replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/ة/g, 'ه').replace(/ۀ/g, 'ه')
    .replace(/\s+/g, ' ').trim();

  /* Safe links & media: content typed in the dashboard can never run code. */
  const schemeOf = (v) => { const m = String(v).replace(/[\u0000-\u0020\u007f-\u009f]+/g, '').match(/^([a-z][a-z0-9+.-]*):/i); return m ? m[1].toLowerCase() : ''; };
  const safeHref = (value, fallback = '') => {
    const v = String(value ?? '').trim(); if (!v) return fallback;
    const sc = schemeOf(v); if (!sc) return v.startsWith('\\') ? fallback : v;
    return ['http', 'https', 'mailto', 'tel'].includes(sc) ? v : fallback;
  };
  const safeMedia = (value, { images = true } = {}) => {
    const v = String(value ?? '').trim(); if (!v) return '';
    const sc = schemeOf(v); if (!sc) return v.startsWith('\\') ? '' : v;
    if (sc === 'http' || sc === 'https' || sc === 'blob') return v;
    if (images && sc === 'data' && /^data:image\/(png|jpe?g|gif|webp|avif|svg\+xml)[;,]/i.test(v)) return v;
    return '';
  };

  /* Ingredients typed as "a, b, c" (English or Arabic comma) → ['a', 'b', 'c']. */
  const ingredientList = (value, lang) => tr(value, lang).split(/[,،\n]+/).map((x) => x.trim()).filter(Boolean);

  const uid = (prefix = 'id') => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;

  window.SEVEN_MENU = { safeHref, safeMedia, LANGS, UI, ICONS, ICON_NAMES, DEFAULTS, DRAFT_KEY, LANG_KEY, icon, clone, merge, store, get, getPublished, readDraft, saveDraft, clearDraft, tr, priceText, optionPrice, hasPrice, fmtNumber, normalize, uid, ingredientList };
})();
