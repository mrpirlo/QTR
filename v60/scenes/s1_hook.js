/* s1 — hook: 3D ceramic V60 on a glass server, a glowing stream pours and the server fills. Also defines the shared LIQ helpers. */
const LIQ = globalThis.LIQ = {
  // espresso backdrop with slow caramel blobs (deterministic in t)
  bg(ctx, t, o = {}) {
    const { X, W, H, P } = ctx;
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.top || '#1E140E'); g.addColorStop(1, o.bot || P.bg);
    X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const x = 540 + Math.sin(t * .23 + i * 1.7) * 380, y = 960 + Math.cos(t * .17 + i * 2.3) * 700, r = 420 + 90 * Math.sin(t * .3 + i);
      const rg = X.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, i % 2 ? 'rgba(227,161,92,.10)' : 'rgba(169,89,42,.12)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
      X.fillStyle = rg; X.fillRect(0, 0, W, H);
    }
    X.globalCompositeOperation = 'source-over';
    // faint grid of fine lines like a brew-scale display
    X.strokeStyle = 'rgba(246,237,227,.035)'; X.lineWidth = 1;
    for (let y = 120; y < H; y += 80) { X.beginPath(); X.moveTo(0, y); X.lineTo(W, y); X.stroke(); }
  },
  // wavy liquid surface path (closed to the bottom of box)
  wavePath(X, x0, x1, y, amp, t, bottom, seed = 0, f = 1) {
    X.beginPath(); X.moveTo(x0, bottom);
    for (let x = x0; x <= x1 + 1; x += 12) {
      const u = x / 1080;
      X.lineTo(x, y + amp * (Math.sin(u * 9 * f + t * 3.1 + seed) * .6 + Math.sin(u * 17 * f - t * 4.3 + seed * 2) * .4));
    }
    X.lineTo(x1, bottom); X.closePath();
  },
  // fill a clipping shape (callback builds the path) with liquid at level (0..1) inside [yTop,yBot]
  fillLiquid(ctx, shape, x0, x1, yTop, yBot, level, t, col, o = {}) {
    const { X } = ctx; if (level <= 0) return;
    X.save(); shape(X); X.clip();
    const y = yBot - (yBot - yTop) * level, amp = (o.amp ?? 10) * (1 - Math.abs(level - .5) * .6);
    const g = X.createLinearGradient(0, y, 0, yBot); g.addColorStop(0, o.c1 || col); g.addColorStop(1, o.c2 || col);
    LIQ.wavePath(X, x0 - 20, x1 + 20, y + 10, amp, t + .4, yBot + 30, (o.seed || 0) + 2); X.globalAlpha = .45; X.fillStyle = g; X.fill();
    X.globalAlpha = 1; LIQ.wavePath(X, x0 - 20, x1 + 20, y, amp, t, yBot + 30, o.seed || 0); X.fillStyle = g; X.fill();
    // glossy highlight line on the surface
    X.strokeStyle = 'rgba(255,240,220,.35)'; X.lineWidth = 3; X.beginPath();
    for (let x = x0; x <= x1; x += 12) { const u = x / 1080; const yy = y + amp * (Math.sin(u * 9 + t * 3.1 + (o.seed || 0)) * .6 + Math.sin(u * 17 - t * 4.3 + (o.seed || 0) * 2) * .4); x === x0 ? X.moveTo(x, yy) : X.lineTo(x, yy); }
    X.stroke(); X.restore();
  },
  // kicker chip: "01 · الكمية" sliding in
  kicker(ctx, t, s, num, label, y = 260) {
    const { X, P, at } = ctx, k = at(t, s, s + .5, 'expoOut'); if (k <= 0) return;
    X.save(); X.globalAlpha = k; X.translate(0, (1 - k) * -30);
    const L = ctx.text.layout(X, label, { family: 'display', weight: 800, size: 46 });
    const w = L.width + 150, x = 540 + w / 2;
    X.fillStyle = 'rgba(227,161,92,.14)'; X.strokeStyle = P.acc; X.lineWidth = 2.5;
    X.beginPath(); X.roundRect(540 - w / 2, y - 48, w * k, 80, 40); X.fill(); X.stroke();
    ctx.text(X, num, x - 52, y + 8, { family: 'num', weight: 800, size: 34, color: P.acc, align: 'center', dir: 'ltr' });
    ctx.text(X, label, 540 - 34, y + 8, { family: 'display', weight: 800, size: 46, color: P.ink, align: 'center' });
    X.restore();
  },
  // words of a VO line rising out of a mask, each word when it is spoken
  say(ctx, t, lineId, str, x, y, o = {}) {
    const { X, P } = ctx;
    const L = ctx.text.layout(X, str, { family: o.family || 'display', weight: o.weight || 900, size: o.size || 96, maxWidth: o.maxWidth || 860 });
    const map = o.map || ((i) => i);
    return ctx.text.drawLayout(X, L, x, y, { align: 'center', color: o.color || P.ink, perWord: (i) => {
      const wt = o.times ? o.times[i] : ctx.wordTime(lineId, map(i)).s; const k = ctx.at(t, wt - .08, wt + .32, 'expoOut');
      return { clipUp: 1, dy: (1 - k) * (o.size || 96) * 1.1, alpha: k > 0 ? 1 : 0, color: (o.hot && o.hot.includes(i)) ? P.acc : undefined };
    } });
  },
  // pour stream: wobbly glowing ribbon from (x,y0) to (x,y1)
  stream(ctx, t, x, y0, y1, w, k = 1, col) {
    const { X, P } = ctx; if (k <= 0) return;
    const yEnd = y0 + (y1 - y0) * k;
    X.save(); X.fillStyle = col || P.acc; X.shadowColor = col || P.acc; X.shadowBlur = 24;
    X.beginPath();
    for (let y = y0; y <= yEnd; y += 8) { const ww = w * (1 - .45 * (y - y0) / Math.max(1, y1 - y0)) + 1.5 * Math.sin(y * .07 - t * 18); X.lineTo(x - ww / 2 + 2 * Math.sin(y * .03 + t * 9), y); }
    for (let y = yEnd; y >= y0; y -= 8) { const ww = w * (1 - .45 * (y - y0) / Math.max(1, y1 - y0)) + 1.5 * Math.sin(y * .07 - t * 18); X.lineTo(x + ww / 2 + 2 * Math.sin(y * .03 + t * 9), y); }
    X.closePath(); X.fill(); X.restore();
  },
  // liquid rise transition (device px): incoming scene revealed under a rising wave with a caramel crest
  trans(X, A, B, k) {
    const w = A.width, h = A.height, s = w / 1080, e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const y = h * (1.08 - 1.2 * e);
    const path = (yy, amp, ph) => { X.beginPath(); X.moveTo(0, h + 10); for (let x = 0; x <= w + 10; x += 10 * s) X.lineTo(x, yy + amp * s * Math.sin(x / w * 7 + ph + k * 9)); X.lineTo(w, h + 10); X.closePath(); };
    X.drawImage(A, 0, 0);
    path(y - 50 * s, 34, 1.3); X.fillStyle = '#A9592A'; X.fill();
    path(y - 22 * s, 30, .4); X.fillStyle = '#E3A15C'; X.fill();
    X.save(); path(y, 26, 0); X.clip(); X.drawImage(B, 0, 0); X.restore();
  },
  // drip particles (analytic)
  drops(ctx, t, s, cx, cy, n = 16, spread = 240, col) {
    const { X, P } = ctx, r = ctx.rng('drops' + cx + cy);
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + r.gauss() * .9, v = r.range(.5, 1) * spread, lt = t - s - r.range(0, .08);
      if (lt < 0 || lt > .9) { r(); continue; }
      const x = cx + Math.cos(a) * v * lt * 1.6, y = cy + Math.sin(a) * v * lt * 1.6 + 900 * lt * lt, rr = r.range(4, 10) * (1 - lt / .9);
      X.fillStyle = col || P.acc; X.beginPath(); X.arc(x, y, rr, 0, 6.283); X.fill();
    }
  },
};

MOTION.scene({
  id: 's1',
  setup(ctx) {
    const { THREE, P } = ctx;
    const st = this.st = ctx.stage3D({ fov: 30, camera: [0, 0.6, 14], env: 'room', tone: 'neutral', bloom: { strength: .55, radius: .5, threshold: 2.2 } });
    const key = new THREE.DirectionalLight(0xfff1e0, .9); key.position.set(4, 7, 8); st.scene.add(key);
    const rim = new THREE.PointLight(0xE3A15C, 60, 30); rim.position.set(-4, 1, -3); st.scene.add(rim);
    this.rig = new THREE.Group(); st.add(this.rig);
    // V60 cone (lathe) — ceramic cream with spiral ribs implied by the lathe segments
    const pts = [];
    for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(new THREE.Vector2(0.28 + 1.35 * Math.pow(u, 1.05), -1.0 + 2.0 * u)); }
    pts.push(new THREE.Vector2(1.78, 1.0)); pts.push(new THREE.Vector2(1.78, 1.08)); pts.push(new THREE.Vector2(1.55, 1.08));
    const cer = new THREE.MeshPhysicalMaterial({ color: 0xD9CBB6, roughness: .35, clearcoat: .4, clearcoatRoughness: .3, envMapIntensity: .22, side: THREE.DoubleSide });
    this.cone = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), cer); this.rig.add(this.cone);
    // ribs: thin spiral strips inside the cone
    const ribMat = new THREE.MeshPhysicalMaterial({ color: P.hi, roughness: .4, envMapIntensity: .4 });
    for (let i = 0; i < 12; i++) {
      const curve = new THREE.CatmullRomCurve3(Array.from({ length: 12 }, (_, j) => { const u = j / 11, a = i / 12 * Math.PI * 2 + u * .9, r = 0.3 + 1.3 * u - .04; return new THREE.Vector3(Math.cos(a) * r, -0.98 + 1.96 * u, Math.sin(a) * r); }));
      this.rig.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 30, .022, 6), ribMat));
    }
    // base ring
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, .14, 64), cer); base.position.y = -1.08; this.rig.add(base);
    // glass server
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .05, transmission: 0, transparent: true, opacity: .16, envMapIntensity: .9, side: THREE.DoubleSide });
    const server = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.05, 2.0, 64, 1, true), glass); server.position.y = -2.25; this.rig.add(server);
    // coffee inside server (scaled in y)
    this.coffee = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.04, 1, 64), new THREE.MeshPhysicalMaterial({ color: 0x5a2c12, roughness: .2, clearcoat: .6, envMapIntensity: .25, emissive: 0x1a0904 }));
    this.rig.add(this.coffee);
    // drip from the cone into the server (glowing)
    this.drip = new THREE.Mesh(new THREE.CylinderGeometry(.035, .03, 1, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(P.acc).multiplyScalar(2.2) }));
    this.rig.add(this.drip);
    // kettle stream above (glowing)
    this.pour = new THREE.Mesh(new THREE.CylinderGeometry(.07, .05, 1, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(P.water).multiplyScalar(1.6) }));
    this.rig.add(this.pour);
    this.rig.position.y = .2;
    this.drops = ctx.particles3D({ count: 90, seed: 4, geometry: 'sphere', glow: 2.4, color: P.acc,
      spawn: (i, r) => { const a = r() * 6.283, v = r.range(1, 2.6); return { p: [0, 1.0, 0], v: [Math.cos(a) * v, r.range(2, 4.5), Math.sin(a) * v], s: r.range(.03, .07), delay: .55 + r.range(0, .35), life: r.range(.6, 1.1) }; }, gravity: [0, -9, 0] });
    this.rig.add(this.drops.mesh);
  },
  draw(t, lt, ctx) {
    const { X, P, at, E } = ctx, st = this.st;
    LIQ.bg(ctx, t);
    // floor glow under the server
    const rg = X.createRadialGradient(540, 1500, 0, 540, 1500, 520); rg.addColorStop(0, 'rgba(227,161,92,.22)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); X.fillStyle = rg; X.fillRect(0, 900, 1080, 1020);
    // 3D
    const intro = E.springK(at(lt, 0, 1.0, 'linear'));
    this.rig.scale.setScalar(.6 + .2 * intro);
    this.rig.rotation.y = lt * .35; this.rig.rotation.x = .1 + .05 * Math.sin(lt);
    const pk = at(lt, .3, .7, 'cubicOut');                         // kettle stream falls
    const top = 4.2, bot = .95, len = (top - bot) * pk; this.pour.scale.y = Math.max(len, .001); this.pour.position.set(0, top - len / 2, 0); this.pour.visible = pk > 0;
    this.drops.update(lt);
    const fill = at(lt, .9, 3.6, 'sineInOut');                     // server fills
    const h = .05 + 1.6 * fill; this.coffee.scale.y = h; this.coffee.position.y = -3.22 + h / 2;
    const dk = at(lt, .8, 1.1); this.drip.visible = dk > 0; const dl = Math.max(.001, (-1.2 - (-3.22 + h)) * dk); this.drip.scale.y = dl; this.drip.position.y = -1.2 - dl / 2;
    st.orbit(.25 * Math.sin(lt * .4), .08, 14.5 - 1.2 * at(lt, 0, 3.5, 'sineInOut'));
    st.draw(X);
    // 2D over: title
    const kT = at(lt, .15, .75, 'expoOut');
    X.save(); X.globalAlpha = kT; X.translate(540, 300); X.scale(.8 + .2 * kT, .8 + .2 * kT);
    ctx.text(X, 'V60', 0, 0, { family: 'num', weight: 900, size: 190, color: P.ink, dir: 'ltr', shadow: { blur: 40, y: 0, color: 'rgba(227,161,92,.55)' } });
    X.restore();
    LIQ.say(ctx, t, 'l1', 'كوب مثالي؟', 540, 430, { size: 84, times: [ctx.wordTime('l1', 1).s, ctx.wordTime('l1', 4).s], hot: [1] });
    { const k2 = ctx.at(t, ctx.wordTime('l2', 0).s - .15, ctx.wordTime('l2', 0).s + .2); if (k2 > 0) { X.save(); X.globalAlpha = .82 * k2; X.fillStyle = '#150E0A'; X.beginPath(); X.roundRect(170, 1395, 740, 105, 52); X.fill(); X.strokeStyle = P.acc; X.lineWidth = 3; X.stroke(); X.restore(); } }
    LIQ.say(ctx, t, 'l2', 'اتبع هذه الخطوات', 540, 1470, { size: 70, weight: 800, color: P.hi });
  },
});
