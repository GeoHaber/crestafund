// The opening picture: dots form a hand on a cave wall, a printed letter, a chip and a
// neural network. Every picture keeps the dots of the one before and adds its own.
(() => {
  const hero = document.getElementById('hero');
  const canvas = hero.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const buttons = [...hero.querySelectorAll('.eras button:not(.pause)')];
  const notes = [...hero.querySelectorAll('.era-note')];
  const pause = hero.querySelector('.pause');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 820px)');
  const COLORS = ['#ffb454', '#ffe3b8', '#8fd6ff', '#ffffff'];
  const HOLD = 5200;
  let layers = [], W = 0, H = 0, dpr = 1, era = 0, since = 0, playing = !still.matches, visible = true, frame = 0, before = 0, flowing = false, slow = 0, trims = 0;
  const mouse = { x: -9999, y: -9999 };

  // Each picture is drawn on a 400 by 400 square, then turned into dots.
  const draw = [
    c => { // pigment blown around a hand, which stays empty
      const g = c.createRadialGradient(200, 205, 60, 200, 205, 198);
      g.addColorStop(0, '#000'); g.addColorStop(.62, 'rgba(0,0,0,.75)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = g; c.fillRect(0, 0, 400, 400);
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = c.strokeStyle = '#000'; c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); c.ellipse(203, 246, 50, 56, 0, 0, 7); c.fill();
      [[168, 222, 134, 128, 25], [191, 212, 178, 88, 27], [216, 212, 224, 84, 27], [238, 224, 266, 116, 24], [176, 268, 98, 214, 27]]
        .forEach(([x, y, X, Y, w]) => { c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke(); });
      c.lineWidth = 62; c.beginPath(); c.moveTo(206, 280); c.lineTo(214, 400); c.stroke();
    },
    c => { // a printed letter
      c.fillStyle = '#000'; c.font = '800 430px "Mona Sans", Arial, sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('A', 200, 352);
    },
    c => { // a chip with its pins
      c.strokeStyle = c.fillStyle = '#000'; c.lineWidth = 9;
      c.strokeRect(78, 78, 244, 244);
      for (let i = 0; i < 9; i++) {
        const p = 98 + i * 25.5;
        c.fillRect(p - 4, 26, 8, 40); c.fillRect(p - 4, 334, 8, 40);
        c.fillRect(26, p - 4, 40, 8); c.fillRect(334, p - 4, 40, 8);
      }
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++)
        if (!(x > 0 && x < 3 && y > 0 && y < 3)) c.fillRect(104 + x * 50, 104 + y * 50, 41, 41);
      c.fillRect(154, 154, 91, 91);
    },
    c => { // a neural network
      const cols = [3, 5, 5, 2].map((n, i) => Array.from({ length: n }, (_, k) => [36 + i * 109, 200 + (k - (n - 1) / 2) * 78]));
      c.strokeStyle = 'rgba(0,0,0,.42)'; c.lineWidth = 2.4;
      cols.slice(0, -1).forEach((col, i) => col.forEach(a => cols[i + 1].forEach(b => { c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); })));
      c.fillStyle = '#000'; cols.flat().forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 20, 0, 7); c.fill(); });
    },
  ];

  // Picks random points where the drawing has ink, more of them where it is darker.
  function sample(paint, count) {
    const s = document.createElement('canvas'); s.width = s.height = 400;
    const c = s.getContext('2d', { willReadFrequently: true }); paint(c);
    const a = c.getImageData(0, 0, 400, 400).data, sums = new Float64Array(160000);
    let sum = 0, edge = 0;
    for (let i = 0; i < 160000; i++) { sums[i] = sum += a[i * 4 + 3]; if (i < 400) edge = sum; }
    // The top row is always empty. If it is not, the browser is hiding the real pixels for privacy.
    if (!sum || edge > 4000) throw new Error('This browser does not let the page read its drawings');
    return Array.from({ length: count }, () => {
      const goal = Math.random() * sum;
      let lo = 0, hi = 159999;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (sums[mid] > goal) hi = mid; else lo = mid + 1; }
      return [(lo % 400 + Math.random()) / 400 - .5, ((lo / 400 | 0) + Math.random()) / 400 - .5];
    });
  }

  function build() {
    const steps = phone.matches ? [1900, 2900, 3900, 5000] : [4600, 6800, 9000, 11500];
    const shapes = draw.map((d, i) => sample(d, steps[i]));
    layers = COLORS.map(() => []);
    for (let i = 0; i < steps[3]; i++) {
      const born = steps.findIndex(n => i < n);
      layers[born].push({ at: shapes.map(s => s[i]), x: Math.random() * W, y: Math.random() * H, d: .035 + Math.random() * .05, r: (born === 0 ? 1.35 : .95) + Math.random() * 1.1, p: Math.random() * 7 });
    }
    for (let i = 0; i < trims; i++) trim();
  }

  // Slow computer: half as many dots, each a little larger. At most twice.
  function trim() { layers = layers.map(l => l.filter((p, i) => i % 2 && (p.r *= 1.25))); }

  function size() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(9e6 / (W * H || 1))); // keeps memory modest on very large screens
    canvas.width = W * dpr; canvas.height = H * dpr;
  }

  // Moves every dot a step towards its place. Returns true while any is still on its way.
  function paint(now, jump) {
    const small = phone.matches;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const view = Math.min(H, Math.max(innerHeight - 4 * rem, 300)); // the part seen before scrolling
    const side = small ? Math.min(W * .86, 25 * rem) : Math.min(W * .45, view * .78, 40 * rem);
    const cx = small ? W / 2 : Math.min(W * .745, W / 2 + 31 * rem), cy = small ? side * .5 + 12 : view * .47;
    const gap = now - before; before = now;
    const ticks = gap > 250 || gap < 0 ? 1 : gap * .06; // same speed on slow and fast screens, and no jump after a rest
    const dot = 1.5 * Math.max(1, Math.min(rem, innerWidth / 100) / 16);
    let moving = false;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    layers.forEach((layer, born) => {
      const on = born <= era;
      ctx.fillStyle = COLORS[born];
      for (const p of layer) {
        let tx, ty;
        if (on) { const t = p.at[era]; tx = cx + t[0] * side; ty = cy + t[1] * side; }
        else { tx = (p.at[3][0] + .5) * W; ty = H * 1.04; } // dots still to come wait below
        if (playing) { tx += Math.sin(now / 1500 + p.p) * 1.4; ty += Math.cos(now / 1700 + p.p) * 1.4; }
        const dx = tx - mouse.x, dy = ty - mouse.y, q = dx * dx + dy * dy;
        if (on && q < 8100) { const k = (90 - Math.sqrt(q)) / 90 * 46 / (Math.sqrt(q) + 1); tx += dx * k; ty += dy * k; }
        const f = jump ? 1 : 1 - (1 - p.d) ** ticks, mx = tx - p.x, my = ty - p.y;
        p.x += mx * f; p.y += my * f;
        if (!jump && mx * mx + my * my > .05) moving = true;
        if (p.y < H) ctx.fillRect(p.x, p.y, p.r * dot, p.r * dot);
      }
    });
    return moving;
  }

  // Draws only while something moves: once paused and settled, it stops until woken.
  function loop(now) {
    const steady = flowing, gap = now - before;
    frame = 0; flowing = false;
    if (!visible || document.hidden || still.matches) return;
    if (playing && now - since > HOLD) era < 3 ? show(era + 1) : setPlaying(false);
    // Count only frames that directly follow another, so a rest or one hiccup is not taken for slowness.
    if (steady) slow = Math.max(0, slow + (gap > 42 ? 1 : -1));
    if (slow > 30 && trims < 2) { trim(); trims++; slow = 0; }
    if (paint(now) || playing) { wake(); flowing = true; }
  }
  function wake() {
    if (still.matches) paint(0, true);
    else if (!frame) frame = requestAnimationFrame(loop);
  }
  function show(i) {
    era = i; since = performance.now();
    buttons.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    notes.forEach((n, k) => { n.hidden = k !== i; });
    wake();
  }
  function setPlaying(on) {
    playing = on; pause.textContent = on ? 'Pause' : 'Play'; since = performance.now(); wake();
  }

  function start() {
    if (document.documentElement.classList.contains('plain')) return plain(); // too late: do not move the page under the reader
    size(); build();
    let small = phone.matches;
    buttons.forEach((b, i) => b.addEventListener('click', () => { setPlaying(false); show(i); }));
    pause.addEventListener('click', () => { if (!playing && era === 3) show(0); setPlaying(!playing); });
    hero.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || still.matches) return;
      const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; wake();
    });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; wake(); });
    new IntersectionObserver(e => { visible = e[e.length - 1].isIntersecting; if (visible) { since = performance.now(); wake(); } }).observe(canvas);
    document.addEventListener('visibilitychange', () => { since = performance.now(); if (!document.hidden) wake(); });
    new ResizeObserver(() => {
      if (!canvas.clientWidth) return; // hidden while printing
      size(); if (small !== phone.matches) { small = phone.matches; build(); }
      paint(performance.now(), still.matches); wake();
    }).observe(canvas);
    still.addEventListener('change', calm);
    document.documentElement.classList.add('js'); hero.classList.add('ready'); show(0); calm();
  }
  function calm() { // visitors who ask for less motion get still pictures
    pause.hidden = still.matches;
    if (still.matches) { playing = false; show(3); } else setPlaying(true);
  }

  function plain() { document.documentElement.classList.remove('js'); canvas.remove(); } // no picture: the page closes the space

  if (!ctx) return plain();
  const font = document.fonts.load('800 40px "Mona Sans"').catch(() => {});
  Promise.race([font, new Promise(done => setTimeout(done, 1500))]).then(start).catch(plain);
})();
