/* s5 — عدد الصبات: bloom + 3 equal pours as liquid columns 30 → 100 → 175 → 250 */
MOTION.scene({
  id: 's5', transition: { type: (...a) => LIQ.trans(...a), dur: .7 },
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, s = ctx.scene.start;
    LIQ.bg(ctx, t);
    LIQ.kicker(ctx, t, s + .15, '04', 'عدد الصبات');
    const w3 = ctx.wordTime('l6', 1).s, wE = ctx.wordTime('l6', 2).e, w250 = ctx.wordTime('l6', -2).s;
    const hk = at(t, w3 - .1, w3 + .35, 'backOut');
    if (hk > 0) { X.save(); X.translate(540, 470); X.scale(hk, hk); ctx.text(X, '3 صبّات', 0, 0, { family: 'display', weight: 900, size: 130, color: P.ink }); X.restore(); }
    ctx.text(X, 'بعد التفتيح · متساوية', 540, 550, { family: 'body', weight: 700, size: 40, color: P.mut, alpha: at(t, wE, wE + .4) });
    const vals = [30, 100, 175, 250], labels = ['تفتيح', '1', '2', '3'], xs = [840, 620, 400, 180];   // RTL order: right → left
    const yB = 1340, H = 620, span = (ctx.wordTime('l6', -1).e + .4) - (w3 + .2);
    vals.forEach((v, i) => {
      const t0 = w3 + .2 + i * span / 4.2, k = at(t, t0, t0 + .7, 'cubicOut'), ap = at(t, t0 - .25, t0, 'expoOut');
      if (ap <= 0) return;
      const x = xs[i], w = 130, hgt = H * v / 250 * k;
      const box = (Y) => { Y.beginPath(); Y.roundRect(x - w / 2, yB - H, w, H, 22); };
      X.save(); X.globalAlpha = ap; X.fillStyle = 'rgba(246,237,227,.05)'; box(X); X.fill(); X.strokeStyle = 'rgba(246,237,227,.25)'; X.lineWidth = 3; box(X); X.stroke(); X.restore();
      LIQ.fillLiquid(ctx, box, x - w / 2, x + w / 2, yB - H, yB, (H * v / 250 * k) / H, t, i ? P.acc : P.water, { c1: i ? P.acc : P.water, c2: i ? P.clay : '#2D6A85', amp: 7, seed: i });
      if (k > 0 && k < 1) LIQ.stream(ctx, t, x, 600, yB - hgt, 18, 1, i ? P.hi : P.water);
      ctx.text(X, String(Math.round(v * k)), x, yB - hgt - 26, { family: 'num', weight: 900, size: 52, color: P.ink, dir: 'ltr', alpha: ap });
      ctx.text(X, labels[i], x, yB + 70, { family: 'display', weight: 800, size: i ? 52 : 40, color: i ? P.acc : P.water, alpha: ap });
    });
    const fk = at(t, w250 - .1, w250 + .4, 'expoOut');
    ctx.text(X, 'المجموع 250g', 540, 1490, { family: 'display', weight: 800, size: 46, color: P.hi, alpha: fk });
  },
});
