/* s8 — درجة التحميص: five beans light → dark, a liquid bracket wraps light-to-medium */
MOTION.scene({
  id: 's8', transition: { type: (...a) => LIQ.trans(...a), dur: .7 },
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, s = ctx.scene.start;
    LIQ.bg(ctx, t);
    LIQ.kicker(ctx, t, s + .15, '07', 'درجة التحميص');
    const wL = ctx.wordTime('l9', 1).s, wM = ctx.wordTime('l9', 3).s, wF = ctx.wordTime('l9', 5).s;
    const cols = ['#C99A63', '#A96F3C', '#7E4A24', '#4E2C15', '#3A2112'], names = ['فاتح', '', 'متوسط', '', 'داكن'];
    const xs = [860, 705, 540, 375, 220];
    cols.forEach((c, i) => {
      const k = at(lt, .1 + i * .08, .6 + i * .08, 'backOut'); if (k <= 0) return;
      const chosen = i <= 2, sel = at(t, wM - .1, wM + .4, 'expoOut');
      X.save(); X.translate(xs[i], 820 + 10 * Math.sin(t * 2 + i)); X.rotate(-.5 + .1 * i); const sc = k * (chosen ? 1 + .12 * sel : 1 - .15 * sel); X.scale(sc, sc);
      X.globalAlpha = chosen ? 1 : 1 - .5 * sel;
      X.fillStyle = c; X.beginPath(); X.ellipse(0, 0, 58, 82, 0, 0, 6.283); X.fill();
      X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 7; X.lineCap = 'round'; X.beginPath(); X.moveTo(0, -66); X.bezierCurveTo(-24, -20, 24, 20, 0, 66); X.stroke();
      X.fillStyle = 'rgba(255,255,255,.18)'; X.beginPath(); X.ellipse(-22, -30, 12, 26, -.3, 0, 6.283); X.fill();
      X.restore();
      if (names[i]) ctx.text(X, names[i], xs[i], 990, { family: 'display', weight: 800, size: 44, color: P.mut, alpha: k });
    });
    // bracket around light→medium
    const bk = at(t, wL - .1, wM + .5, 'cubicInOut');
    if (bk > 0) {
      X.save(); X.strokeStyle = P.acc; X.lineWidth = 8; X.lineCap = 'round'; X.shadowColor = P.acc; X.shadowBlur = 20;
      const x1 = 930, x0 = 930 - (930 - 465) * bk; X.beginPath(); X.moveTo(930, 700); X.lineTo(930, 680); X.lineTo(x0, 680); if (bk > .98) X.lineTo(465, 700); X.stroke(); X.restore();
    }
    const fk = at(t, wM - .1, wM + .35, 'backOut');
    if (fk > 0) { X.save(); X.translate(540, 1190); X.scale(fk, fk); ctx.text(X, 'فاتح ← متوسط', 0, 0, { family: 'display', weight: 900, size: 110, color: P.acc }); X.restore(); }
    // aroma wisps rising on «نكهات»
    const ak = at(t, wF - .2, wF + .8);
    if (ak > 0) {
      X.save(); X.lineCap = 'round';
      for (let i = 0; i < 5; i++) { X.strokeStyle = `rgba(246,207,150,${.45 * Math.sin(Math.PI * ak)})`; X.lineWidth = 5; X.beginPath();
        for (let j = 0; j < 26; j++) { const y = 1320 + 40 - j * 9 * ak * 1.6, x = 300 + i * 120 + 18 * Math.sin(j * .4 - t * 3 + i); j ? X.lineTo(x, y) : X.moveTo(x, y); } X.stroke(); }
      X.restore();
      ctx.text(X, 'تظهر نكهات البن', 540, 1440, { family: 'body', weight: 700, size: 46, color: P.ink, alpha: ak > 0 ? Math.min(1, ak * 3) : 0 });
    }
  },
});
