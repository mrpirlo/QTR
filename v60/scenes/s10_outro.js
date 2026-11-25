/* s10 — الخلاصة: everything on one liquid card + bookmark bounce on «احفظ» */
MOTION.scene({
  id: 's10', transition: { type: (...a) => LIQ.trans(...a), dur: .7 },
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, s = ctx.scene.start;
    LIQ.bg(ctx, t);
    const wS = ctx.wordTime('l13', 0).s, wT = ctx.wordTime('l13', 2).s;
    ctx.text(X, 'V60', 540, 340, { family: 'num', weight: 900, size: 120, color: P.ink, dir: 'ltr', alpha: at(lt, 0, .4) });
    const rows = [['الكمية', '15g : 250g'], ['الحرارة', '93°C'], ['التفتيح', '30g · 30s'], ['الصبات', '3'], ['السرعة', '5 g/s'], ['الوقت', '3:00'], ['التحميص', 'فاتح — متوسط']];
    rows.forEach((r, i) => {
      const k = at(lt, .1 + i * .09, .55 + i * .09, 'expoOut'); if (k <= 0) return;
      const y = 440 + i * 108;
      X.save(); X.globalAlpha = k; X.translate((1 - k) * -80, 0);
      X.fillStyle = i % 2 ? 'rgba(246,237,227,.04)' : 'rgba(227,161,92,.09)'; X.beginPath(); X.roundRect(150, y, 780, 92, 46); X.fill();
      ctx.text(X, r[0], 880, y + 60, { family: 'display', weight: 800, size: 42, color: P.mut, align: 'right' });
      const latin = /^[0-9]/.test(r[1]);
      ctx.text(X, r[1], 200, y + 62, { family: latin ? 'num' : 'display', weight: 900, size: 46, color: P.ink, align: latin ? 'left' : 'left', dir: latin ? 'ltr' : 'rtl' });
      X.restore();
    });
    // bookmark
    const bk = at(t, wS - .15, wS + .4, 'backOut');
    if (bk > 0) {
      X.save(); X.translate(540, 1290); X.scale(bk, bk); X.rotate(.15 * Math.sin((t - wS) * 10) * Math.max(0, 1 - (t - wS)));
      X.fillStyle = P.acc; X.beginPath(); X.moveTo(-55, -80); X.lineTo(55, -80); X.lineTo(55, 80); X.lineTo(0, 45); X.lineTo(-55, 80); X.closePath(); X.fill();
      X.restore();
      LIQ.drops(ctx, t, wS + .1, 540, 1230, 14, 220, P.hi);
    }
    LIQ.say(ctx, t, 'l13', 'احفظ المقطع وجرّبها', 540, 1470, { size: 60, weight: 900, color: P.ink, times: [wS, ctx.wordTime('l13', 1).s, wT, wT + .15], hot: [2] });
  },
});
