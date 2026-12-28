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
    bear: '<path fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" d="M35.6 16.6L35.5 15.3L35.4 14.6L35.2 14L34.7 12.7L34.4 12.1L33.6 10.9L33.2 10.4L32.2 9.4L31.1 8.5L30.4 8.1L29.8 7.8L28.4 7.2L27.7 6.9L26.3 6.6L24.8 6.4L24 6.4L23.2 6.4L21.7 6.6L20.3 6.9L19.6 7.2L18.2 7.8L17.6 8.1L16.4 8.9L15.8 9.4L14.8 10.4L14.4 10.9L14 11.5L13.3 12.7L12.8 14L12.6 14.6L12.4 15.9L12.4 16.6L12.4 17.3L12.6 18.6L12.8 19.2L13.3 20.5L13.6 21.1L14.4 22.3L14.8 22.8L15.8 23.8L16.4 24.3L17.6 25.1L18.9 25.7L19.6 26L21 26.5L21.7 26.6L22.5 26.7L24 26.8L25.5 26.7L26.3 26.6L27 26.5L28.4 26L29.1 25.7L30.4 25.1L31.1 24.7L32.2 23.8L32.7 23.3L33.6 22.3L34.4 21.1L34.7 20.5L35.2 19.2L35.4 18.6L35.5 17.9L35.6 16.6ZM18.9 7.4L18.5 6.5L18.2 6L17.7 5.5L17.2 5L16.7 4.7L16.1 4.4L15.5 4.2L14.9 4L14.2 4L13.5 4L12.9 4.2L12.3 4.4L11.7 4.7L11.2 5L10.7 5.5L10.2 6L9.9 6.5L9.6 7.1L9.4 7.7L9.2 8.3L9.2 9L9.2 9.7L9.4 10.3L9.6 10.9L9.9 11.5L10.2 12L10.7 12.5L11.2 13L11.7 13.3L12.8 13.8M35.2 13.8L36.3 13.3L36.8 13L37.3 12.5L37.8 12L38.1 11.5L38.4 10.9L38.6 10.3L38.8 9.7L38.8 9L38.8 8.3L38.6 7.7L38.4 7.1L38.1 6.5L37.8 6L37.3 5.5L36.8 5L36.3 4.7L35.7 4.4L35.1 4.2L34.5 4L33.8 4L33.1 4L32.5 4.2L31.9 4.4L31.3 4.7L30.8 5L30.3 5.5L29.8 6L29.5 6.5L29.1 7.4M19.5 39.6L19.6 38.5L19.6 37.3L19.4 36.2L19.1 35.1L18.5 34.2L17.8 33.5L17 32.9L16.1 32.6L15.1 32.5L14.1 32.6L13.1 32.9L12.2 33.4L11.4 34.2L10.7 35.1L10.1 36.1L9.7 37.2L9.6 38.3L9.6 39.5L9.8 40.6L10.1 41.7L10.7 42.6L11.4 43.3L12.2 43.9L13.1 44.2L14.1 44.3L15.1 44.2L16.1 43.9L17 43.4L17.8 42.6L18.5 41.7L19.1 40.7L19.5 39.6ZM38.3 37.2L37.9 36.1L37.3 35.1L36.6 34.2L35.8 33.4L34.9 32.9L33.9 32.6L32.9 32.5L31.9 32.6L31 32.9L30.2 33.5L29.5 34.2L28.9 35.1L28.6 36.2L28.4 37.3L28.4 38.5L28.5 39.6L28.9 40.7L29.5 41.7L30.2 42.6L31 43.4L31.9 43.9L32.9 44.2L33.9 44.3L34.9 44.2L35.8 43.9L36.6 43.3L37.3 42.6L37.9 41.7L38.2 40.6L38.4 39.5L38.4 38.3L38.3 37.2ZM18 25.3L17 26L16 27L15.6 27.5L14.8 28.7L14.5 29.3L14 30.6L13.6 31.9L13.5 32.7M17.8 42.6L19.3 43.5L20.6 44L21.9 44.4L23.3 44.6L24 44.6L24.7 44.6L26.1 44.4L27.4 44L28.7 43.5L30.2 42.6M34.5 32.7L34.4 31.9L34 30.6L33.5 29.3L33.2 28.7L32.4 27.5L32 27L31 26L30 25.3M18.9 29.6c.5 2-.1 3.7-1.4 4.9M29.1 29.6c-.5 2 .1 3.7 1.4 4.9"/><path d="M15.6 7.7L15.1 6.9L14.4 6.3L13.6 6.1L12.7 6.2L11.9 6.7L11.3 7.4L11.1 8.2L11.2 9.1L11.5 9.7L11.9 10.1L12.4 10.5L12.9 10.6L13.8 9.4L14.8 8.4ZM36.9 8.2L36.7 7.5L36.3 6.9L35.8 6.4L34.9 6.1L34 6.2L33.3 6.5L32.8 7L32.4 7.7L33.7 8.9L35.1 10.6L35.9 10.3L36.4 9.8L36.8 9.1ZM16.9 39L17 37.7L16.8 36.6L16.5 36.1L16.2 35.8L15.8 35.5L15.4 35.3L14.9 35.2L14.4 35.3L13.9 35.5L13.5 35.8L12.7 36.7L12.3 37.8L12.2 39.1L12.4 40.2L12.7 40.7L13 41L13.4 41.3L13.8 41.5L14.3 41.6L14.8 41.5L15.3 41.3L15.7 41L16.5 40.1Z"/><circle cx="19.4" cy="15.2" r="1.7"/><circle cx="28.6" cy="15.2" r="1.7"/><ellipse cx="24" cy="20.4" rx="4" ry="3.3" fill="none" stroke="currentColor" stroke-width="1.7"/><ellipse cx="24" cy="19.6" rx="1.8" ry="1.3"/><ellipse cx="33.4" cy="38.4" rx="2" ry="2.8" transform="rotate(-14 33.4 38.4)" fill="none" stroke="currentColor" stroke-width="1.5"/>',
    plus: '<path d="M24 8.2a3.4 3.4 0 0 1 3.4 3.4v9h9a3.4 3.4 0 0 1 0 6.8h-9v9a3.4 3.4 0 0 1-6.8 0v-9h-9a3.4 3.4 0 0 1 0-6.8h9v-9A3.4 3.4 0 0 1 24 8.2z"/>',
    wings: '<path fill-rule="evenodd" d="M6.9 20.7L6.2 21.5L6.0 22.1L5.9 22.8L6.1 23.6L6.0 24.3L5.1 25.2L4.7 26.1L4.7 27.0L5.1 28.2L4.4 31.2L4.3 32.2L4.3 33.3L4.1 34.1L4.0 34.9L4.2 35.4L4.5 36.0L5.0 36.5L5.6 36.8L6.4 37.9L7.3 38.8L7.7 39.9L8.2 40.6L9.1 41.2L10.2 41.5L11.0 41.4L11.9 41.0L13.3 41.5L14.0 41.5L14.6 41.3L15.4 40.8L16.2 39.8L17.8 38.8L18.5 38.6L19.1 38.3L19.8 37.6L20.2 36.8L20.3 36.1L20.2 35.4L20.5 34.2L20.7 32.9L21.7 31.8L22.2 30.8L22.2 30.0L22.1 29.4L21.8 28.7L21.4 28.2L21.3 27.9L21.7 24.9L22.1 24.1L22.3 23.9L23.3 23.7L23.8 23.5L24.4 23.2L25.0 22.5L25.4 22.4L27.5 22.6L29.1 22.9L29.4 23.1L29.7 23.6L30.3 24.2L31.3 24.6L32.4 24.6L33.8 24.1L35.4 24.4L36.3 24.4L43.0 22.7L43.4 22.5L43.7 22.1L43.9 21.6L44.0 21.1L43.8 20.3L43.2 19.7L37.9 17.5L36.4 16.4L36.2 16.1L36.1 15.5L35.8 14.8L35.4 14.3L34.9 13.9L34.1 13.6L33.0 13.6L32.7 13.5L31.3 12.4L29.7 11.6L29.0 10.6L28.2 10.0L27.2 9.8L25.8 9.9L21.6 8.0L20.9 7.3L20.3 6.8L19.7 6.6L19.1 6.5L18.2 6.7L17.6 7.0L17.0 7.5L15.9 7.9L15.0 8.3L14.1 8.3L13.3 8.5L12.7 8.9L12.3 9.2L11.9 9.9L11.7 10.4L11.7 12.0L10.8 13.4L9.9 14.0L9.3 14.7L9.1 15.5L9.0 16.5L7.4 19.2zM25.2 13.1L22.0 12.2L21.6 11.8L21.5 11.5L21.5 11.2L21.7 10.9L21.9 10.6L22.5 10.5L24.2 10.9L26.6 11.8L28.2 12.6L30.5 14.0L32.6 15.7L32.9 16.1L32.9 16.7L32.7 17.0L32.4 17.2L32.1 17.2L31.7 17.1L29.5 15.4L27.4 14.1zM10.4 25.5L10.0 27.4L9.8 27.7L9.6 27.9L9.2 28.1L8.9 28.0L8.6 27.8L8.3 27.6L8.2 27.2L8.4 26.0L9.2 23.2L10.1 20.6L11.3 18.1L12.8 15.7L13.3 15.3L13.8 15.3L14.1 15.5L14.3 15.8L14.4 16.1L14.4 16.5L12.9 18.9L12.2 20.5L11.2 22.9zM15.2 33.0L13.3 34.0L12.8 34.0L12.5 33.8L12.3 33.5L12.3 33.2L12.4 32.9L12.7 32.5L13.7 31.9L14.6 31.3L15.7 30.2L16.5 29.0L17.2 27.4L17.4 27.1L17.9 26.9L18.4 27.0L18.7 27.4L18.8 27.9L18.3 29.2L17.7 30.3L17.0 31.3L16.1 32.2z"/>',
    plate: '<path fill-rule="evenodd" d="M24 8.6c8.5 0 15.4 6.9 15.4 15.4S32.5 39.4 24 39.4 8.6 32.5 8.6 24 15.5 8.6 24 8.6zm0 6.4a9 9 0 1 0 0 18 9 9 0 0 0 0-18z"/>'
  };
  const ICON_NAMES = { burger: 'Burger', chicken: 'Chicken', sides: 'Fries / sides', sauces: 'Sauce container', 'ice-cream': 'Ice cream', desserts: 'Cookie / dessert', drinks: 'Drink', star: 'Star', bear: 'Teddy bear', plus: 'Plus', wings: 'Wings', plate: 'Plate' };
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
      text: t('Smashed thin, seared hard, stacked high.', '', '')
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
