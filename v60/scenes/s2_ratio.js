/* s2 — الكمية: two liquid-filled vessels (15g coffee, 250g water) → ratio 1:16 */
MOTION.scene({
  id: 's2', transition: { type: (...a) => LIQ.trans(...a), dur: .7 },
  draw(t, lt, ctx) {
    const { X, P, at, E } = ctx, s = ctx.scene.start;
    LIQ.bg(ctx, t);
    LIQ.kicker(ctx, t, s + .15, '01', 'الكمية');
    const w15 = ctx.wordTime('l3', 1).s, w250 = ctx.wordTime('l3', 6).s, wEnd = ctx.wordTime('l3', -1).e;
    const vessels = [
      { cx: 770, label: 'قهوة', val: 15, col: P.clay, c2: '#4A230F', t0: w15 - .1, seed: 1 },
      { cx: 310, label: 'ماء', val: 250, col: P.water, c2: '#2D6A85', t0: w250 - .1, seed: 4 },
    ];
    vessels.forEach((v, i) => {
      const k = at(t, v.t0 - .35, v.t0 + .25, 'backOut'); if (k <= 0) return;
      const cy = 700, r = 175 * k;
      X.save(); X.strokeStyle = 'rgba(246,237,227,.5)'; X.lineWidth = 4; X.beginPath(); X.arc(v.cx, cy, r, 0, 6.283); X.stroke(); X.restore();
      LIQ.fillLiquid(ctx, (Y) => { Y.beginPath(); Y.arc(v.cx, cy, r - 8, 0, 6.283); }, v.cx - r, v.cx + r, cy - r, cy + r, at(t, v.t0, v.t0 + 1.2, 'cubicOut') * .78, t, v.col, { c1: v.col, c2: v.c2, amp: 12, seed: v.seed });
      const n = Math.round(v.val * at(t, v.t0, v.t0 + .9, 'expoOut'));
      ctx.text(X, n + 'g', v.cx, cy + 30, { family: 'num', weight: 900, size: 92, color: P.ink, dir: 'ltr', shadow: { blur: 18, y: 4, color: 'rgba(0,0,0,.5)' } });
      ctx.text(X, v.label, v.cx, cy + r + 80, { family: 'display', weight: 800, size: 54, color: P.hi });
      LIQ.drops(ctx, t, v.t0 + .1, v.cx, cy - r * .2, 12, 200, v.col);
    });
    // ratio slam
    const rk = at(t, wEnd - .3, wEnd + .2, 'backOut');
    if (rk > 0) {
      X.save(); X.translate(540, 1170); X.scale(rk, rk);
      ctx.text(X, '1 : 16', 0, 0, { family: 'num', weight: 900, size: 210, color: P.acc, dir: 'ltr', shadow: { blur: 50, y: 0, color: 'rgba(227,161,92,.45)' } });
      X.restore();
      ctx.text(X, 'نسبة القهوة إلى الماء', 540, 1290, { family: 'body', weight: 700, size: 46, color: P.mut, alpha: at(t, wEnd, wEnd + .4) });
      ctx.drawPath(X, [[300, 1210], [540, 1222], [780, 1205]], at(t, wEnd, wEnd + .4), { width: 8, color: P.acc, tip: { r: 7, color: P.hi } });
    }
    ctx.text(X, ':', 540, 730, { family: 'num', weight: 900, size: 110, color: P.mut, dir: 'ltr', alpha: at(t, w250, w250 + .3) });
  },
});
