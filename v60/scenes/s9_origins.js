/* s9 — أنواع القهوة: three cards pour in one per origin (Ethiopian · Yemeni · Brazilian), acidity meter on each */
MOTION.scene({
  id: 's9', transition: { type: (...a) => LIQ.trans(...a), dur: .7 },
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, s = ctx.scene.start;
    LIQ.bg(ctx, t);
    LIQ.kicker(ctx, t, s + .15, '08', 'أنواع القهوة', 240);
    const cards = [
      { id: 'l10', name: 'إثيوبي', notes: 'زهور · حمضيات', acid: .9, roast: 'تحميص فاتح', col: '#D9B36A' },
      { id: 'l11', name: 'يمني', notes: 'فواكه مجففة · توابل', acid: .6, roast: 'فاتح — متوسط', col: '#C0703A' },
      { id: 'l12', name: 'برازيلي', notes: 'شوكولاتة · مكسرات', acid: .3, roast: 'تحميص متوسط', col: '#8A4E26' },
    ];
    cards.forEach((c, i) => {
      const sp = ctx.lineSpan(c.id), k = at(t, sp.s - .3, sp.s + .35, 'expoOut'); if (k <= 0) return;
      const y = 330 + i * 320, x0 = 130, x1 = 930, h = 290, active = t >= sp.s - .1 && (i === 2 || t < ctx.lineSpan(cards[i + 1].id).s - .1);
      X.save(); X.translate((1 - k) * 160, 0); X.globalAlpha = k;
      const box = (Y) => { Y.beginPath(); Y.roundRect(x0, y, x1 - x0, h, 34); };
      X.fillStyle = 'rgba(246,237,227,.06)'; box(X); X.fill();
      LIQ.fillLiquid(ctx, box, x0, x1, y, y + h, .2 * at(t, sp.s, sp.s + 1, 'cubicOut'), t + i, c.col, { c1: c.col, c2: P.deep, amp: 9, seed: i * 2 });
      X.strokeStyle = active ? P.acc : 'rgba(246,237,227,.2)'; X.lineWidth = active ? 5 : 3; box(X); X.stroke();
      ctx.text(X, c.name, 880, y + 95, { family: 'display', weight: 900, size: 88, color: P.ink, align: 'right' });
      ctx.text(X, c.notes, 880, y + 168, { family: 'body', weight: 700, size: 44, color: active ? P.hi : P.mut, align: 'right' });
      ctx.text(X, c.roast, 880, y + 245, { family: 'body', weight: 400, size: 32, color: P.ink, align: 'right' });
      // acidity meter (left side)
      ctx.text(X, 'الحموضة', 270, y + 80, { family: 'body', weight: 700, size: 32, color: P.mut });
      const ak = c.acid * at(t, sp.s + .2, sp.s + 1, 'expoOut');
      for (let j = 0; j < 5; j++) { const on = ak * 5 > j + .01; X.fillStyle = on ? P.acc : 'rgba(246,237,227,.15)'; X.beginPath(); X.roundRect(340 - j * 40, y + 110, 28, 70, 10); X.fill(); }
      X.restore();
    });
  },
});
