/* SEVEN — film player for phones in Low Power Mode.
   Such phones refuse to play any <video> until it is touched. This decodes the same MP4 film
   with the phone's own video chip and draws it on a canvas, smoothly and without a touch.
   window.sevenFilm(url, canvas, isOnScreen) → Promise (resolves when moving, rejects if impossible). */
window.sevenFilm = async (url, canvas, isOnScreen) => {
  if (!('VideoDecoder' in window) || !('EncodedVideoChunk' in window)) throw new Error('no decoder');
  const file = await (await fetch(url)).arrayBuffer();
  const view = new DataView(file);
  const name = (p) => String.fromCharCode(view.getUint8(p), view.getUint8(p + 1), view.getUint8(p + 2), view.getUint8(p + 3));

  /* ---- read the MP4 index ---- */
  const boxes = {};
  let timescale = 0; let isVideo = false;
  const walk = (from, to) => {
    for (let p = from; p + 8 <= to;) {
      let size = view.getUint32(p); const type = name(p + 4); let head = 8;
      if (size === 1) { size = view.getUint32(p + 8) * 4294967296 + view.getUint32(p + 12); head = 16; }
      if (size === 0) size = to - p;
      if (size < head) break;
      const a = p + head; const b = p + size;
      if (['moov', 'trak', 'mdia', 'minf', 'stbl'].includes(type)) walk(a, b);
      else if (type === 'mdhd') timescale = view.getUint32(a + (view.getUint8(a) === 1 ? 20 : 12));
      else if (type === 'hdlr') isVideo = name(a + 8) === 'vide';
      else if (isVideo && !boxes[type]) boxes[type] = [a, b];
      p = b;
    }
  };
  walk(0, file.byteLength);
  const u32 = (p) => view.getUint32(p);
  const [sd] = boxes.stsd;
  const entry = sd + 8;                                   // avc1 sample entry
  const width = view.getUint16(entry + 32); const height = view.getUint16(entry + 34);
  let config = null;
  for (let p = entry + 86; p < entry + u32(entry);) { if (name(p + 4) === 'avcC') config = new Uint8Array(file, p + 8, u32(p) - 8); p += u32(p) || 8; }
  if (!config || !timescale) throw new Error('not H.264');
  const hex = (n) => n.toString(16).padStart(2, '0');
  const codec = `avc1.${hex(config[1])}${hex(config[2])}${hex(config[3])}`;

  const sizes = []; const [sz] = boxes.stsz; const fixed = u32(sz + 4); const count = u32(sz + 8);
  for (let i = 0; i < count; i += 1) sizes.push(fixed || u32(sz + 12 + i * 4));
  const offsets = []; const wide = !!boxes.co64; const [co] = boxes.co64 || boxes.stco; const [sc] = boxes.stsc;
  const chunks = u32(co + 4); const runs = u32(sc + 4);
  for (let c = 1, r = 0, s = 0; c <= chunks; c += 1) {
    while (r + 1 < runs && u32(sc + 8 + (r + 1) * 12) <= c) r += 1;
    let at = wide ? u32(co + 8 + (c - 1) * 8) * 4294967296 + u32(co + 12 + (c - 1) * 8) : u32(co + 8 + (c - 1) * 4);
    for (let n = u32(sc + 8 + r * 12 + 4); n > 0 && s < count; n -= 1, s += 1) { offsets.push(at); at += sizes[s]; }
  }
  const times = []; let clock = 0; const [tt] = boxes.stts;
  for (let i = 0; i < u32(tt + 4); i += 1) for (let n = u32(tt + 8 + i * 8); n > 0; n -= 1) { times.push(clock); clock += u32(tt + 12 + i * 8); }
  if (boxes.ctts) {
    const [ct] = boxes.ctts; let s = 0;
    for (let i = 0; i < u32(ct + 4); i += 1) for (let n = u32(ct + 8 + i * 8); n > 0; n -= 1, s += 1) times[s] += view.getInt32(ct + 12 + i * 8);
    const first = Math.min(...times); for (let i = 0; i < times.length; i += 1) times[i] -= first;
  }
  const keys = new Set();
  if (boxes.stss) { const [ss] = boxes.stss; for (let i = 0; i < u32(ss + 4); i += 1) keys.add(u32(ss + 8 + i * 4) - 1); }
  const us = (t) => Math.round(t / timescale * 1e6);
  const length = us(clock);

  /* ---- decode a few pictures ahead, draw each one at its moment, loop for ever ---- */
  const setup = { codec, codedWidth: width, codedHeight: height, description: config };
  const can = await VideoDecoder.isConfigSupported(setup);
  if (!can.supported) throw new Error('film not supported');
  canvas.width = width; canvas.height = height;
  const context = canvas.getContext('2d', { alpha: false });
  const AHEAD = 6;
  return new Promise((resolve, reject) => {
    let ready = []; let next = 0; let round = 0; let asked = 0; let got = 0;
    let start = null; let moving = false; let decoder = null; let restarts = 0;
    const open = () => {
      ready.forEach((f) => f.close()); ready = []; next = 0; round = 0; asked = 0; got = 0; start = null;
      decoder = new VideoDecoder({
        output: (frame) => { got += 1; ready.push(frame); ready.sort((a, b) => a.timestamp - b.timestamp); },
        error: (error) => { restarts += 1; if (!moving || restarts > 5) { moving = false; reject(error); } else open(); }
      });
      decoder.configure(setup);
    };
    const feed = () => {
      while (decoder.state === 'configured' && ready.length < AHEAD && asked - got < 8) {
        decoder.decode(new EncodedVideoChunk({
          type: !boxes.stss || keys.has(next) ? 'key' : 'delta',
          timestamp: us(times[next]) + round * length,
          data: new Uint8Array(file, offsets[next], sizes[next])
        }));
        asked += 1; next += 1;
        if (next >= count) { next = 0; round += 1; }
      }
    };
    const tick = (now) => {
      requestAnimationFrame(tick);
      if (document.hidden || !isOnScreen()) { start = null; return; }
      if (start === null) { if (ready.length < 3) { feed(); return; } start = now - ready[0].timestamp / 1000; }
      const time = (now - start) * 1000;
      let picture = null;
      while (ready.length && ready[0].timestamp <= time + 2000) { if (picture) picture.close(); picture = ready.shift(); }
      if (picture) {
        context.drawImage(picture, 0, 0, width, height);
        // A hiccup: carry on from here instead of racing to catch up.
        if (time - picture.timestamp > 120000) start = now - picture.timestamp / 1000;
        picture.close();
        window.sevenFilmDrawn = (window.sevenFilmDrawn || 0) + 1;
        if (!moving) { moving = true; resolve(); }
      }
      feed();
    };
    open(); feed(); requestAnimationFrame(tick);
    window.setTimeout(() => { if (!moving) reject(new Error('too slow')); }, 5000);
  });
};
