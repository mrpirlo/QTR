/* s3 — حرارة 93° + طحن متوسط ناعم: thermometer fills like liquid, grind scale picks the middle */
MOTION.scene({
  id: 's3', transition: { type: (...a) => LIQ.trans(...a), dur: .7 },
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, s = ctx.scene.start;
    LIQ.bg(ctx, t);
    LIQ.kicker(ctx, t, s + .15, '02', 'الحرارة والطحن');
    const wT = ctx.wordTime('l4', 2).s, wG = ctx.wordTime('l4', 5).s, wN = ctx.wordTime('l4', 7).s;
    // thermometer (right side, above y 1100)
    const tx = 800, ty0 = 400, ty1 = 960, k0 = at(lt, .1, .6, 'expoOut');
    X.save(); X.globalAlpha = k0;
    const tube = (Y) => { Y.beginPath(); Y.roundRect(tx - 34, ty0, 68, ty1 - ty0, 34); Y.arc(tx, ty1 + 30, 62, 0, 6.283); };
    X.fillStyle = 'rgba(246,237,227,.08)'; tube(X); X.fill(); X.strokeStyle = 'rgba(246,237,227,.55)'; X.lineWidth = 4; tube(X); X.stroke();
    const lv = .1 + .83 * at(t, wT - .1, wT + 1.4, 'cubicOut');
    LIQ.fillLiquid(ctx, (Y) => { Y.beginPath(); Y.roundRect(tx - 24, ty0 + 10, 48, ty1 - ty0, 24); Y.arc(tx, ty1 + 30, 52, 0, 6.283); }, tx - 60, tx + 60, ty0 + 10, ty1 + 80, lv, t, '#E0623A', { c1: '#F08A4B', c2: '#B23A1E', amp: 4 });
    for (let i = 0; i <= 10; i++) { const y = ty1 - (ty1 - ty0 - 20) * i / 10; X.fillStyle = 'rgba(246,237,227,.45)'; X.fillRect(tx - 90, y, i % 5 ? 22 : 36, 3); }
    X.restore();
    // number
    const v = Math.round(20 + 73 * at(t, wT - .1, wT + 1.4, 'cubicOut'));
    ctx.text(X, v + '°C', 380, 720, { family: 'num', weight: 900, size: 190, color: P.ink, dir: 'ltr', alpha: k0, shadow: { blur: 40, y: 0, color: 'rgba(240,138,75,.45)' } });
    ctx.text(X, 'حرارة الماء', 380, 830, { family: 'display', weight: 800, size: 54, color: P.hi, alpha: k0 });
    // steam wisps
    X.save(); X.strokeStyle = 'rgba(246,237,227,.25)'; X.lineWidth = 6; X.lineCap = 'round';
    for (let i = 0; i < 3; i++) { X.beginPath(); for (let j = 0; j < 20; j++) { const y = 560 - j * 12, x = 300 + i * 80 + 14 * Math.sin(j * .5 - t * 4 + i); j ? X.lineTo(x, y) : X.moveTo(x, y); } X.globalAlpha = .6 * k0 * (0.5 + .5 * Math.sin(t * 2 + i)); X.stroke(); }
    X.restore();
    // grind scale
    const gk = at(t, wG - .3, wG + .3, 'expoOut');
    if (gk > 0) {
      const opts = [{ x: 820, label: 'ناعم', r: 4, n: 60 }, { x: 540, label: 'متوسط ناعم', r: 8, n: 26 }, { x: 260, label: 'خشن', r: 14, n: 10 }];
      opts.forEach((o, i) => {
        const r = ctx.rng('g' + i), pick = i === 1, sel = at(t, wN - .1, wN + .3, 'backOut');
        X.save(); X.globalAlpha = gk * (pick ? 1 : 1 - .55 * sel); X.translate(o.x, 1250); const sc = pick ? 1 + .18 * sel : 1; X.scale(sc, sc);
        if (pick && sel > 0) { X.strokeStyle = P.acc; X.lineWidth = 5; X.beginPath(); X.arc(0, 0, 105, 0, 6.283 * sel); X.stroke(); }
        for (let j = 0; j < o.n; j++) { const a = r() * 6.283, d = Math.sqrt(r()) * 72; X.fillStyle = r() > .5 ? P.clay : '#6B3A1E'; X.beginPath(); X.arc(Math.cos(a) * d, Math.sin(a) * d, o.r * (0.7 + .5 * r()), 0, 6.283); X.fill(); }
        X.restore();
        ctx.text(X, o.label, o.x, 1420, { family: 'display', weight: pick ? 900 : 600, size: pick ? 48 : 40, color: pick && sel > 0 ? P.acc : P.mut, alpha: gk });
      });
    }
  },
});
