/* Background: flow field + cursor gravity.
   Strokes drift along a slow current in the side margins only (never over the text). Near the cursor they curve into orbit;
   hold the mouse button to pull them in tight, release to scatter them. */
(function () {
  var cv = document.getElementById('tiles');
  if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d'), root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var W = 0, H = 0, dpr = 1, ink = '#ffffff', acc = '#5b8def', dark = true;
  var HALF = 344, HIST = 56, mouse = { x: -9999, y: -9999 }, down = false, wasDown = false;
  var ps = [], raf = null, last = 0;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function fade(x, min) {
    var d = Math.abs(x - W / 2) - (HALF - 20), range = Math.max(1, (W / 2 - HALF) * 0.6);
    var t = clamp(d / range, 0, 1);
    return min + (1 - min) * t * t * (3 - 2 * t);
  }
  function marginX() {
    var mw = Math.max(40, W / 2 - HALF + 30), x = Math.random() * mw;
    return Math.random() < 0.5 ? x : W - x;
  }
  function colors() {
    var s = getComputedStyle(root);
    ink = s.getPropertyValue('--ink').trim() || '#fff';
    acc = s.getPropertyValue('--accent').trim() || ink;
    dark = root.dataset.theme === 'dark';
  }
  function spawn(p) {
    p.x = marginX(); p.y = Math.random() * H; p.vx = 0; p.vy = 0;
    p.hist = []; p.age = 0; p.life = 3 + Math.random() * 4; p.near = 0;
  }
  function ang(x, y, t) {
    return (Math.sin(x * 0.006 + t * 0.2) + Math.cos(y * 0.007 - t * 0.15) + Math.sin((x + y) * 0.004 + t * 0.1)) * 1.6;
  }
  function init() {
    ps = [];
    for (var i = 0, n = Math.min(260, Math.round(W * H / 9000)); i < n; i++) {
      var p = {}; spawn(p); p.age = Math.random() * p.life; ps.push(p);
    }
    if (reduce) for (var k = 0; k < 90; k++) step(16, 1 + k * 0.016);
  }
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  }

  function step(dt, t) {
    var s = dt / 1000, have = mouse.x > -999;
    var R = down ? 520 : 340, G = down ? 1500 : 520, release = wasDown && !down;
    wasDown = down;
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i], a = ang(p.x, p.y, t);
      // ease velocity toward the current
      p.vx += (Math.cos(a) * 55 - p.vx) * Math.min(1, s * 1.6);
      p.vy += (Math.sin(a) * 55 - p.vy) * Math.min(1, s * 1.6);
      var near = 0;
      if (have) {
        var dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < R && d > 6) {
          near = 1 - d / R;
          var k = near * G / d;
          p.vx += (dx * k - dy * k * 0.6) * s;   // pull + swirl
          p.vy += (dy * k + dx * k * 0.6) * s;
          if (release) { p.vx -= dx / d * 280; p.vy -= dy / d * 280; }
        }
      }
      p.near += (near - p.near) * Math.min(1, s * 6);
      var sp = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      if (sp > 420) { p.vx *= 420 / sp; p.vy *= 420 / sp; }
      p.x += p.vx * s; p.y += p.vy * s;
      p.age += s * (near > 0.05 ? 0.35 : 1);          // orbiting strokes live longer
      p.hist.unshift(p.x, p.y);
      if (p.hist.length > HIST) p.hist.length = HIST;
      if (p.age > p.life || p.x < -30 || p.x > W + 30 || p.y < -30 || p.y > H + 30) spawn(p);
    }
  }

  function draw() {
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.2;
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i], env = Math.sin(Math.PI * clamp(p.age / p.life, 0, 1)), hot = p.near > 0.04;
      var f = fade(p.x, 0);
      if (f < 0.03 || p.hist.length < 4) continue;
      ctx.strokeStyle = hot ? acc : ink;
      for (var c = 0; c < 4; c++) {
        var s = c * 14, e = Math.min(p.hist.length - 2, s + 16);
        if (e <= s) break;
        ctx.globalAlpha = f * Math.max(env, p.near * 0.8) * (dark ? 0.34 : 0.4) * (1 - c * 0.24) * (1 + p.near * 1.6);
        ctx.beginPath(); ctx.moveTo(p.hist[s], p.hist[s + 1]);
        for (var q = s + 2; q <= e; q += 2) ctx.lineTo(p.hist[q], p.hist[q + 1]);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    raf = null;
    var dt = Math.min(50, now - (last || now)); last = now;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (!reduce) step(dt, now / 1000);
    draw();
    if (!reduce) raf = requestAnimationFrame(frame);
  }
  function go() { if (!raf) raf = requestAnimationFrame(frame); }

  window.addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; if (reduce) go(); }, { passive: true });
  window.addEventListener('mousedown', function () { down = true; });
  window.addEventListener('mouseup', function () { down = false; });
  document.addEventListener('mouseleave', function () { mouse.x = mouse.y = -9999; down = false; });
  window.addEventListener('resize', function () { size(); init(); go(); });
  new MutationObserver(function () { colors(); go(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  colors(); size(); init(); go();
})();
