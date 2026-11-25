/* s4 — التفتيح: 30g water hits the bed, the bed swells & bubbles, a 30-second ring sweeps */
MOTION.scene({
  id: 's4', transition: { type: (...a) => LIQ.trans(...a), dur: .7 },
  setup(ctx) { this.bub = ctx.rng('bub'); this.B = Array.from({ length: 34 }, (_, i) => ({ x: this.bub.range(-230, 230), d: this.bub.range(0, 1.6), r: this.bub.range(6, 16), sp: this.bub.range(.8, 1.4) })); },
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, s = ctx.scene.start;
    LIQ.bg(ctx, t);
    LIQ.kicker(ctx, t, s + .15, '03', 'التفتيح');
    const w30 = ctx.wordTime('l5', 2).s, wW = ctx.wordTime('l5', 6).s;
    // cone cross-section
    const cx = 540, yT = 560, yB = 1020, rT = 330, rB = 60;
    const cone = (Y) => { Y.beginPath(); Y.moveTo(cx - rT, yT); Y.lineTo(cx + rT, yT); Y.lineTo(cx + rB, yB); Y.lineTo(cx - rB, yB); Y.closePath(); };
    X.save(); X.fillStyle = 'rgba(246,237,227,.06)'; cone(X); X.fill(); X.strokeStyle = P.ink; X.lineWidth = 6; X.lineJoin = 'round'; cone(X); X.stroke(); X.restore();
    // pour stream on word «ثلاثون»
    const pk = at(t, w30 - .2, w30 + .2), pe = 1 - at(t, w30 + 1.4, w30 + 1.8);
    if (pk * pe > 0) LIQ.stream(ctx, t, cx + 20, 380, 800, 26 * pe, pk, P.water);
    // coffee bed: level + bloom swell
    const swell = at(t, w30 + .2, wW + .6, 'sineOut'), bedLv = .42 + .16 * swell;
    LIQ.fillLiquid(ctx, (Y) => { cone(Y); }, cx - rT, cx + rT, yT, yB, bedLv, t * .6, '#5A2C12', { c1: '#7A4020', c2: '#2E160A', amp: 8 + 14 * swell, seed: 3 });
    // bubbles rising in the bed
    const top = yB - (yB - yT) * bedLv;
    X.save(); cone(X); X.clip();
    this.B.forEach(b => { const ph = ((t - w30) * b.sp + b.d) % 1.6; if (t < w30 + .2 || ph < 0) return; const y = top + 30 - ph * 20, a = Math.sin(Math.PI * ph / 1.6);
      X.strokeStyle = `rgba(246,207,150,${.7 * a * swell})`; X.lineWidth = 3; X.beginPath(); X.arc(cx + b.x * (1 - (yB - y) / (yB - yT) * 0) * .9, y, b.r * a, 0, 6.283); X.stroke(); });
    X.restore();
    // 30g badge
    const nk = at(t, w30 - .1, w30 + .5, 'backOut');
    if (nk > 0) { X.save(); X.translate(250, 470); X.scale(nk, nk); ctx.text(X, '30g', 0, 0, { family: 'num', weight: 900, size: 110, color: P.water, dir: 'ltr' }); X.restore(); ctx.text(X, 'ضعف وزن القهوة', 250, 540, { family: 'body', weight: 700, size: 34, color: P.mut, alpha: nk }); }
    // timer ring 30s
    const tk = at(t, wW - .2, wW + .3, 'expoOut');
    if (tk > 0) {
      const sweep = at(t, wW, wW + 1.8, 'linear'), sec = Math.round(30 * sweep);
      X.save(); X.globalAlpha = tk; X.translate(540, 1280);
      X.strokeStyle = 'rgba(246,237,227,.15)'; X.lineWidth = 16; X.beginPath(); X.arc(0, 0, 130, 0, 6.283); X.stroke();
      X.strokeStyle = P.acc; X.lineCap = 'round'; X.beginPath(); X.arc(0, 0, 130, -Math.PI / 2, -Math.PI / 2 + 6.283 * sweep); X.stroke();
      ctx.text(X, '0:' + String(sec).padStart(2, '0'), 0, 24, { family: 'num', weight: 800, size: 76, color: P.ink, dir: 'ltr' });
      X.restore();
      ctx.text(X, 'انتظر', 540, 1470, { family: 'display', weight: 800, size: 46, color: P.hi, alpha: tk });
    }
  },
});
