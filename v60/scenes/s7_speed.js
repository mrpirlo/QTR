/* s7 — سرعة الصب: flow gauge needle settles on 5 g/s, then a 3:00 brew clock */
MOTION.scene({
  id: 's7', transition: { type: (...a) => LIQ.trans(...a), dur: .7 },
  draw(t, lt, ctx) {
    const { X, P, at, E } = ctx, s = ctx.scene.start;
    LIQ.bg(ctx, t);
    LIQ.kicker(ctx, t, s + .15, '06', 'سرعة الصب');
    const w1 = ctx.wordTime('l8', 0).s, w5 = ctx.wordTime('l8', 2).s, wT = ctx.wordTime('l8', 6).s, w3 = ctx.wordTime('l8', 8).s;
    ctx.text(X, 'ببطء وثبات', 540, 450, { family: 'display', weight: 900, size: 96, color: P.ink, alpha: at(t, w1 - .1, w1 + .3) });
    // gauge
    const cx = 540, cy = 860, R = 270, gk = at(lt, .1, .7, 'expoOut');
    X.save(); X.globalAlpha = gk; X.lineCap = 'round';
    X.strokeStyle = 'rgba(246,237,227,.12)'; X.lineWidth = 34; X.beginPath(); X.arc(cx, cy, R, Math.PI, 2 * Math.PI); X.stroke();
    const zone0 = Math.PI + Math.PI * 4 / 10, zone1 = Math.PI + Math.PI * 6 / 10;   // 4–6 g/s sweet spot
    X.strokeStyle = P.acc; X.beginPath(); X.arc(cx, cy, R, zone0, zone1); X.stroke();
    for (let i = 0; i <= 10; i++) { const a = Math.PI + Math.PI * i / 10; X.strokeStyle = 'rgba(246,237,227,.5)'; X.lineWidth = 4; X.beginPath(); X.moveTo(cx + Math.cos(a) * (R - 40), cy + Math.sin(a) * (R - 40)); X.lineTo(cx + Math.cos(a) * (R - (i % 5 ? 56 : 72)), cy + Math.sin(a) * (R - (i % 5 ? 56 : 72))); X.stroke();
      if (i % 5 === 0) ctx.text(X, String(i), cx + Math.cos(a) * (R - 110), cy + Math.sin(a) * (R - 110) + 14, { family: 'num', weight: 700, size: 36, color: P.mut, dir: 'ltr' }); }
    // needle: wobbles then settles at 5
    const nk = at(t, w5 - .5, w5 + .5, 'linear'), settle = E.elastic(1, .35)(at(t, w5 - .3, w5 + .9, 'linear'));
    const val = 9 * at(lt, .2, .9, 'cubicOut') * (1 - nk) + 5 * settle * (nk > 0 ? 1 : 0) + (nk > 0 ? 9 * (1 - nk) * 0 : 0);
    const a = Math.PI + Math.PI * Math.min(10, Math.max(0, val)) / 10;
    X.strokeStyle = P.ink; X.lineWidth = 10; X.beginPath(); X.moveTo(cx, cy); X.lineTo(cx + Math.cos(a) * (R - 60), cy + Math.sin(a) * (R - 60)); X.stroke();
    X.fillStyle = P.acc; X.beginPath(); X.arc(cx, cy, 22, 0, 6.283); X.fill();
    X.restore();
    const vk = at(t, w5 - .1, w5 + .4, 'backOut');
    if (vk > 0) { X.save(); X.translate(540, 1010); X.scale(vk, vk); ctx.text(X, '5 g/s', 0, 0, { family: 'num', weight: 900, size: 120, color: P.acc, dir: 'ltr', shadow: { blur: 40, y: 0, color: 'rgba(227,161,92,.5)' } }); X.restore(); }
    // brew clock
    const ck = at(t, wT - .2, wT + .3, 'expoOut');
    if (ck > 0) {
      const sw = at(t, wT, w3 + .6, 'cubicInOut'), sec = Math.round(180 * sw);
      X.save(); X.globalAlpha = ck; X.translate(0, (1 - ck) * 40);
      X.fillStyle = 'rgba(246,237,227,.06)'; X.beginPath(); X.roundRect(190, 1140, 700, 190, 95); X.fill();
      X.strokeStyle = 'rgba(246,237,227,.18)'; X.lineWidth = 3; X.stroke();
      X.save(); X.beginPath(); X.roundRect(190, 1140, 700, 190, 95); X.clip();
      LIQ.wavePath(X, 190, 190 + 700 * sw, 1140 + 190 * .15, 0, t, 1340, 0); X.fillStyle = 'rgba(227,161,92,.25)'; X.fillRect(190, 1140, 700 * sw, 190); X.restore();
      ctx.text(X, Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'), 540, 1262, { family: 'num', weight: 900, size: 110, color: P.ink, dir: 'ltr' });
      X.restore();
      ctx.text(X, 'الوقت الكلي', 540, 1420, { family: 'display', weight: 800, size: 50, color: P.hi, alpha: ck });
    }
  },
});
