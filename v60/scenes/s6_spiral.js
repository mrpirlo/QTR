/* s6 — طريقة الصب: top-down filter, a glowing spiral is drawn from centre outward; the paper rim is a no-touch zone */
MOTION.scene({
  id: 's6', transition: { type: (...a) => LIQ.trans(...a), dur: .7 },
  setup(ctx) {
    const pts = []; for (let i = 0; i <= 260; i++) { const u = i / 260, a = u * Math.PI * 2 * 3.4, r = 12 + 238 * u; pts.push([540 + Math.cos(a) * r, 820 + Math.sin(a) * r]); }
    this.spiral = pts;
  },
  draw(t, lt, ctx) {
    const { X, P, at } = ctx, s = ctx.scene.start;
    LIQ.bg(ctx, t);
    LIQ.kicker(ctx, t, s + .15, '05', 'طريقة الصب');
    const wS = ctx.wordTime('l7', 2).s, wC = ctx.wordTime('l7', 4).s, wNo = ctx.wordTime('l7', 7).s, wP = ctx.wordTime('l7', -1).s;
    const ik = at(lt, 0, .6, 'expoOut');
    X.save(); X.translate(540, 820); X.scale(.8 + .2 * ik, .8 + .2 * ik); X.translate(-540, -820); X.globalAlpha = ik;
    // paper (outer) and danger rim
    X.fillStyle = '#EFE4D3'; X.beginPath(); X.arc(540, 820, 360, 0, 6.283); X.fill();
    for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; X.strokeStyle = 'rgba(0,0,0,.08)'; X.lineWidth = 3; X.beginPath(); X.moveTo(540 + Math.cos(a) * 280, 820 + Math.sin(a) * 280); X.lineTo(540 + Math.cos(a) * 360, 820 + Math.sin(a) * 360); X.stroke(); }
    // coffee bed
    const g = X.createRadialGradient(540, 820, 20, 540, 820, 290); g.addColorStop(0, '#7A4020'); g.addColorStop(1, '#3A1C0C');
    X.fillStyle = g; X.beginPath(); X.arc(540, 820, 285, 0, 6.283); X.fill();
    // ripples from the pour point
    const sk = at(t, wS - .1, wP - .2, 'sineInOut');
    for (let i = 0; i < 4; i++) { const ph = ((t * .9 + i / 4) % 1); X.strokeStyle = `rgba(246,207,150,${.3 * (1 - ph) * (sk > 0 ? 1 : 0)})`; X.lineWidth = 3; X.beginPath(); X.arc(540, 820, 20 + ph * 260, 0, 6.283); X.stroke(); }
    X.restore();
    // spiral stroke
    const tip = ctx.drawPath(X, this.spiral, sk, { width: 16, color: P.water, cap: 'round', smooth: true, glow: 18, glowColor: P.water, tip: { r: 16, color: '#E8F6FF', glow: 30 } });
    // center marker on «المركز»
    const ck = at(t, wC - .1, wC + .3, 'backOut');
    if (ck > 0) { X.fillStyle = P.acc; X.beginPath(); X.arc(540, 820, 16 * ck, 0, 6.283); X.fill(); }
    // no-touch rim on «ولا تلمس الورق»
    const nk = at(t, wNo - .1, wNo + .3, 'expoOut');
    if (nk > 0) {
      X.save(); X.setLineDash([22, 16]); X.lineDashOffset = -t * 60; X.strokeStyle = '#E0623A'; X.lineWidth = 10; X.globalAlpha = nk; X.beginPath(); X.arc(540, 820, 322, 0, 6.283 * nk); X.stroke(); X.restore();
      const xk = at(t, wP - .05, wP + .25, 'backOut'); X.save(); X.translate(540 + 322 * .707, 820 - 322 * .707); X.scale(xk, xk);
      X.fillStyle = '#E0623A'; X.beginPath(); X.arc(0, 0, 50, 0, 6.283); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 10; X.lineCap = 'round'; X.beginPath(); X.moveTo(-18, -18); X.lineTo(18, 18); X.moveTo(18, -18); X.lineTo(-18, 18); X.stroke(); X.restore();
    }
    ctx.text(X, 'حلزوني', 540, 1300, { family: 'display', weight: 900, size: 110, color: P.water, alpha: at(t, wS - .1, wS + .3) });
    ctx.text(X, 'من المركز ← للخارج', 540, 1400, { family: 'display', weight: 800, size: 54, color: P.ink, alpha: at(t, wC - .1, wC + .3) });
    ctx.text(X, 'لا تلمس الورق', 540, 1480, { family: 'display', weight: 800, size: 46, color: '#F08A4B', alpha: nk });
  },
});
