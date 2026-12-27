/* Opening film: runs as soon as the browser reaches it, without waiting for the rest of the page. */
// Start muted playback immediately and retry after browser/user lifecycle events.
(() => {
  const video = document.querySelector('.hero video');
  if (!video) return;
  const hero = video.closest('.hero');
  const canvas = hero.querySelector('.hero__canvas');
  const context = canvas?.getContext('2d', { alpha: false });
  let framePending = false;
  // While the loading lines are on screen the film loads and waits at its first frame.
  const root = document.documentElement;
  let holding = root.classList.contains('has-intro') && !root.classList.contains('intro-done');
  let primed = false;
  const tellReady = () => {
    if (holding && primed && !video.seeking && video.readyState >= 3) document.dispatchEvent(new CustomEvent('seven:film-ready'));
  };
  const drawFrame = () => {
    framePending = false;
    if (context && video.readyState >= 2) {
      if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
      }
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      // Only now is there a real picture behind the still, so the still can go: never a black moment.
      if (!holding && !video.paused && video.currentTime > 0) hero.classList.add('is-video-playing');
    }
    if (!video.paused && !video.ended && !document.hidden) scheduleFrame();
  };
  const scheduleFrame = () => {
    if (framePending) return;
    framePending = true;
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(drawFrame);
    else requestAnimationFrame(drawFrame);
  };
  video.addEventListener('loadeddata', drawFrame);
  video.addEventListener('playing', scheduleFrame);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !video.paused) scheduleFrame();
  });
  let pending = false;
  const hide = () => hero.classList.remove('is-video-playing');
  const play = () => {
    if (document.hidden || pending || !video.paused || (holding && primed)) return;
    video.muted = video.defaultMuted = true;
    video.loop = video.autoplay = video.playsInline = true;
    video.controls = false;
    video.removeAttribute('controls');
    pending = true;
    try {
      Promise.resolve(video.play()).catch(hide).finally(() => { pending = false; });
    } catch (_) { pending = false; hide(); }
  };
  ['emptied', 'error'].forEach((event) => video.addEventListener(event, hide));
  ['loadeddata', 'canplay'].forEach((event) => video.addEventListener(event, play));
  ['touchend', 'pointerdown', 'click', 'keydown'].forEach((event) =>
    window.addEventListener(event, play, { capture: true, passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) play(); });
  window.addEventListener('pageshow', play);
  if (holding) {
    // Playing for an instant makes phones load the film; then back to the start until the lines are done.
    const prime = () => {
      if (!holding || primed) return;
      primed = true;
      video.pause();
      video.currentTime = 0;
      tellReady();
    };
    video.addEventListener('playing', prime);
    if (!video.paused && video.readyState >= 3) prime();
    ['seeked', 'canplay', 'canplaythrough'].forEach((event) => video.addEventListener(event, tellReady));
    // A phone that refuses to play by itself (battery saver) must not keep the lines waiting.
    video.addEventListener('canplay', () => window.setTimeout(() => { if (holding && !primed) { primed = true; tellReady(); } }, 700), { once: true });
    document.addEventListener('seven:intro-done', () => { holding = false; pending = false; play(); }, { once: true });
  }
  play();
  // The film goes first: photos further down the page wait until it is moving (or 4 s at most).
  window.sevenFilmReady = new Promise((done) => { video.addEventListener('playing', done, { once: true }); window.setTimeout(done, 4000); });
})();
