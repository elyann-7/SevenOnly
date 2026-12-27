/* SEVEN — opening film. Starts as soon as the browser reaches it and never waits for the rest of the page.
   The film is a real, visible <video> (phones refuse to start a hidden one until the screen is touched).
   It already plays behind the seven loading lines, so it is moving the moment they finish. */
(() => {
  const video = document.querySelector('.hero video');
  if (!video) return;
  const hero = video.closest('.hero');
  const root = document.documentElement;
  const intro = root.classList.contains('has-intro') && !root.classList.contains('intro-done');
  let pending = false;
  let told = !intro;
  const tellReady = () => { if (!told) { told = true; document.dispatchEvent(new CustomEvent('seven:film-ready')); } };
  const upright = () => window.matchMedia('(orientation: portrait)').matches;

  // A phone in Low Power Mode or data saver refuses every video until it is touched.
  // It gets the same film as a moving picture, which such phones do allow.
  const movingPicture = () => {
    if (hero.dataset.picture) return;
    hero.dataset.picture = '1';
    const tall = hero.querySelector('.hero__still source');
    if (!upright() || !tall) { tellReady(); return; }
    const picture = new Image();
    picture.onload = () => { tall.srcset = picture.src; tellReady(); };
    picture.onerror = tellReady;
    picture.src = 'hero-moving-phone.webp';
  };

  const play = () => {
    if (document.hidden || pending || !video.paused) return;
    video.muted = video.defaultMuted = true;
    video.loop = video.playsInline = true;
    video.controls = false;
    pending = true;
    try {
      Promise.resolve(video.play())
        .catch((error) => { if (error && error.name === 'NotAllowedError') movingPicture(); })
        .finally(() => { pending = false; });
    } catch (_) { pending = false; }
  };

  // Loaded a few seconds ahead = it will not stop to load once it is on screen.
  const ahead = () => {
    const t = video.currentTime;
    for (let i = 0; i < video.buffered.length; i += 1) if (video.buffered.start(i) <= t + 0.1 && video.buffered.end(i) > t) return video.buffered.end(i) - t;
    return 0;
  };
  const check = () => {
    if (!video.paused && video.currentTime > 0.05) {
      hero.classList.add('is-video-playing');       // real moving frames: the still picture can go
      if (ahead() >= 1.5 || video.readyState >= 4) tellReady();
    }
  };
  ['playing', 'timeupdate', 'progress', 'canplaythrough'].forEach((event) => video.addEventListener(event, check));
  ['emptied', 'error'].forEach((event) => video.addEventListener(event, () => hero.classList.remove('is-video-playing')));
  ['loadedmetadata', 'loadeddata', 'canplay'].forEach((event) => video.addEventListener(event, play));
  ['touchstart', 'touchend', 'pointerdown', 'click', 'keydown'].forEach((event) =>
    window.addEventListener(event, play, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', play);
  document.addEventListener('seven:intro-done', play);
  window.addEventListener('pageshow', play);

  // Safety: whatever stops the film while it is on screen, it goes on again within a second.
  let last = -1; let still = 0;
  window.setInterval(() => {
    if (document.hidden) return;
    const box = hero.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= window.innerHeight) return;
    if (video.paused) { play(); return; }
    still = video.currentTime === last ? still + 1 : 0;
    last = video.currentTime;
    if (still >= 3 && video.readyState >= 3) { still = 0; video.pause(); play(); }
  }, 700);

  play();
  // The film goes first: photos further down the page wait until it is well loaded (or 9 s at most).
  window.sevenFilmReady = new Promise((done) => {
    const enough = () => { if (ahead() >= 8 || (video.duration && ahead() + video.currentTime >= video.duration - 0.5)) done(); };
    ['progress', 'timeupdate'].forEach((event) => video.addEventListener(event, enough));
    window.setTimeout(done, 9000);
  });
})();
