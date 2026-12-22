// Desenhos grandes usados nos vídeos. Origem de cada um no centro da base, salvo indicação.
import { c, W, H, K, R, R2, RD, RL, P, P2, P3, G, G2, G3, WH, TAU, LW, clamp, lerp, io, out, back, inn, sg, rnd, ink, pt, rr, ci, el, ln, po, g, clip, gear, gearPath, sparks, tx, tw } from './lib2d.js';

export function car(rot = 0) { // ~860 x 330, base no chão
  pt('M-430 -88 C-436 -150 -404 -186 -330 -198 L-262 -208 C-214 -286 -160 -330 -66 -334 L70 -334 C150 -332 206 -284 262 -212 C340 -204 420 -186 430 -120 L432 -84 Q432 -62 410 -62 L-408 -62 Q-430 -62 -430 -88 Z', R);
  clip(() => c.rect(-430, -120, 870, 60), () => pt('M-430 -88 C-436 -150 -404 -186 -330 -198 L-262 -208 C-214 -286 -160 -330 -66 -334 L70 -334 C150 -332 206 -284 262 -212 C340 -204 420 -186 430 -120 L432 -84 Q432 -62 410 -62 L-408 -62 Q-430 -62 -430 -88 Z', RD));
  pt('M-214 -210 C-178 -268 -136 -298 -66 -300 L-14 -300 L-14 -210 Z', WH); pt('M20 -300 L66 -300 C124 -298 166 -262 206 -210 L20 -210 Z', WH);
  ln([[-150, -222], [-112, -276]], G2, 9); ln([[62, -222], [96, -276]], G2, 9); ln([[2, -300], [2, -66]]); ln([[34, -176], [82, -176]]);
  po([[430, -140], [392, -150], [398, -178], [420, -166]], '#F6D9A0'); rr(-432, -160, 26, 40, 8, R2);
  for (const x of [-250, 254]) { ci(x, -66, 80, K, null); ci(x, -62, 66, '#2b2b2b', K); g(x, -62, 1, rot, () => { ci(0, 0, 40, G, K, 6); for (let i = 0; i < 5; i++) ln([[0, 0], [36 * Math.cos(i / 5 * TAU), 36 * Math.sin(i / 5 * TAU)]], K, 7); ci(0, 0, 9, R, null); }); }
}
/** k: 0 = disco, 1 = lata pronta */
export function can(k = 1, lab = 1) {
  const h = lerp(10, 560, k), w = lerp(250, 158, out(k * 1.4)), n = 26 * sg(k, .8, 1), e = lerp(46, 30, k);
  const b = new Path2D(); b.moveTo(-w, -h + 40 * k); b.lineTo(-w, -30 * k); b.ellipse(0, -30 * k, w, e, 0, Math.PI, 0, true); b.lineTo(w, -h + 40 * k); b.lineTo(w - n, -h - 6); b.lineTo(-w + n, -h - 6); b.closePath(); pt(b, G);
  c.save(); c.clip(b); c.fillStyle = G3; c.fillRect(w * .52, -h - 60, w, h + 120); c.fillStyle = WH; c.fillRect(-w * .72, -h - 60, w * .2, h + 120);
  if (lab > 0) { c.beginPath(); c.rect(-w - 10, -h - 60, (2 * w + 20) * lab, h + 120); c.clip(); c.fillStyle = R; c.beginPath(); c.moveTo(-w, -h * .8); c.quadraticCurveTo(0, -h * .8 + 46, w, -h * .8); c.lineTo(w, -h * .2); c.quadraticCurveTo(0, -h * .2 + 46, -w, -h * .2); c.fill(); c.fillStyle = RD; c.fillRect(w * .52, -h * .8 + 8, w, h * .64); c.fillStyle = R2; c.fillRect(-w * .72, -h * .8 + 16, w * .2, h * .62); ink(null); g(0, -h * .47, 1, 0, () => gear(0, 0, 58, 10, .2, { f: WH, hf: R, lw: 7 })); }
  c.restore(); pt(b, null); el(0, -h - 6, w - n, e * .82, G2); el(0, -h - 6, (w - n) * .82, e * .56, k > .9 ? G : G3, K, 6); if (k > .95) { el(0, -h - 6, 40, 9, WH, K, 5); }
}
export function plane() { // ~900 de largura, centro na fuselagem, nariz à direita
  pt('M-60 -30 L-190 -190 L-120 -190 L90 -34 Z', G2);
  pt('M-420 -40 L-470 -210 L-392 -210 L-270 -66 Z', R);
  pt('M-452 -44 C-380 -84 -300 -88 -200 -88 L250 -88 C360 -86 436 -40 446 -4 C440 34 350 56 250 58 L-120 58 C-280 52 -400 10 -452 -44 Z', WH);
  clip(() => c.rect(-460, 8, 920, 60), () => pt('M-452 -44 C-380 -84 -300 -88 -200 -88 L250 -88 C360 -86 436 -40 446 -4 C440 34 350 56 250 58 L-120 58 C-280 52 -400 10 -452 -44 Z', G2, null));
  pt('M-452 -44 C-380 -84 -300 -88 -200 -88 L250 -88 C360 -86 436 -40 446 -4 C440 34 350 56 250 58 L-120 58 C-280 52 -400 10 -452 -44 Z', null);
  for (let i = 0; i < 9; i++) rr(-210 + i * 52, -46, 24, 32, 11, K, null); pt('M330 -70 C376 -58 404 -36 418 -20 L340 -20 Q326 -20 326 -34 Z', K, null); ln([[-430, 8], [430, 8]], R, 10);
  pt('M-66 14 L120 14 L-90 210 L-176 210 Z', G); rr(-34, 74, 130, 62, 28, R); ln([[72, 78], [72, 132]], K, 6); po([[-440, -36], [-330, -30], [-420, 34], [-480, 34]], G);
}
export function phone(cut = 1) { // centro; cut: contorno já usinado
  rr(-172, -350, 344, 700, 66, G2, K, 10); rr(-150, -328, 300, 656, 50, R, K, 7); clip(() => c.roundRect(-150, -328, 300, 656, 50), () => { po([[40, -340], [160, -340], [160, 340], [-160, 340], [-160, 250]], RD, null); });
  rr(-150, -328, 300, 656, 50, null, K, 7); rr(-122, -300, 168, 176, 44, RD, K, 8); for (const [x, y] of [[-78, -252], [-78, -170], [2, -211]]) { ci(x, y, 32, K, K, 6); ci(x, y, 17, '#3d4450', null); ci(x - 7, y - 7, 6, WH, null); } ci(8, -264, 10, '#F6E7C0', K, 4);
  gear(0, 90, 52, 10, 0, { f: WH, hf: R, lw: 7 }); rr(172, -170, 12, 110, 4, K, null); rr(-184, -200, 12, 70, 4, K, null); rr(-184, -110, 12, 70, 4, K, null);
}
/** prensa: s = 0 aberta, 1 fechada. 760 x 900 */
export function press(s, hot = 0) {
  rr(-380, -60, 760, 60, 10, G2); for (const x of [-330, 270]) { rr(x, -840, 60, 784, 6, G); rr(x + 38, -836, 18, 776, 0, G3, null); rr(x, -840, 60, 784, 6, null); }
  rr(-390, -920, 780, 110, 14, R); c.fillStyle = RD; c.fillRect(-384, -842, 768, 28); rr(-390, -920, 780, 110, 14, null); for (const x of [-340, 340]) ci(x, -865, 13, P, K, 6);
  const y = lerp(-560, -262, s); rr(-52, -812, 104, y + 812 - 60, 0, G); rr(14, -808, 30, Math.max(0, y + 806 - 60), 0, G3, null); rr(-250, y - 90, 500, 74, 10, G2); po([[-190, y - 18], [190, y - 18], [150, y + 62], [-150, y + 62]], K);
  po([[-230, -60], [-230, -170], [-160, -170], [-130, -120], [130, -120], [160, -170], [230, -170], [230, -60]], K);
}
/** torno com cavaco em espiral. t anda sozinho; p = avanço 0..1. 960 x 560 */
export function lathe(t, p, name) {
  rr(-480, -70, 960, 70, 10, K); rr(-470, -470, 210, 404, 16, R); c.fillStyle = RD; c.fillRect(-464, -120, 198, 50); rr(-470, -470, 210, 404, 16, null); ci(-400, -400, 18, WH, K, 6); ci(-340, -400, 18, P3, K, 6);
  rr(-262, -390, 62, 240, 8, G3); for (let i = 0; i < 3; i++) { const y = -270 + 92 * Math.sin(t * 16 + i * TAU / 3), z = Math.cos(t * 16 + i * TAU / 3); if (z > 0) rr(-200, y - 24, 42, 48, 4, G2, K, 7); }
  const X = lerp(330, -20, p), r0 = 98, r1 = 62; const b = new Path2D(); b.moveTo(-160, -270 - r0); b.lineTo(X - 14, -270 - r0); b.lineTo(X, -270 - r1); b.lineTo(350, -270 - r1); b.lineTo(350, -270 + r1); b.lineTo(X, -270 + r1); b.lineTo(X - 14, -270 + r0); b.lineTo(-160, -270 + r0); b.closePath(); pt(b, G);
  c.save(); c.clip(b); for (let i = 0; i < 12; i++) { const y = (i / 12 + t * 2.6) % 1; ln([[-160, -270 - r0 + y * 2 * r0], [360, -270 - r0 + y * 2 * r0]], y > .62 ? G3 : i % 3 ? '#D3D3D3' : WH, 9); } c.restore(); pt(b, null);
  po([[350, -300], [420, -270], [350, -240]], G2); rr(412, -330, 68, 264, 10, G2); g(X, -270 - r1, 1, 0, () => { po([[0, 2], [38, -52], [92, -52], [92, -96], [6, -96]], R); rr(-2, -260, 130, 164, 8, K); rr(18, -236, 90, 20, 6, '#4a4a4a', null); });
  c.beginPath(); for (let i = 0; i < 70; i++) { const a = i * .42 - t * 20, q = 7 + i * .55, x = X - 8 - i * 2.1, y = -270 - r1 - 12 - i * 2.4; i ? c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)) : c.moveTo(x, y); } c.strokeStyle = K; c.lineWidth = 13; c.stroke(); c.strokeStyle = R2; c.lineWidth = 6; c.stroke();
}
/** braço robótico com cinemática inversa: garra em (gx,gy) relativo à base */
export function robot(gx, gy, open = 1, carry) {
  const L1 = 330, L2 = 300, sx = 0, sy = -150, wx = gx, wy = gy - 120, D = Math.min(L1 + L2 - 1, Math.hypot(wx - sx, wy - sy)), th = Math.atan2(wy - sy, wx - sx), be = Math.acos(clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)), s = wx >= 0 ? -1 : 1, ex = sx + L1 * Math.cos(th + s * be), ey = sy + L1 * Math.sin(th + s * be);
  rr(-150, -56, 300, 56, 10, K); po([[-96, -56], [-60, -170], [60, -170], [96, -56]], G2); const seg = (a, b, w0) => { ln([a, b], K, w0 + 16); ln([a, b], R, w0); const n = [b[1] - a[1], a[0] - b[0]], l = Math.hypot(...n); ln([[a[0] - n[0] / l * w0 * .28, a[1] - n[1] / l * w0 * .28], [b[0] - n[0] / l * w0 * .28, b[1] - n[1] / l * w0 * .28]], RD, w0 * .3); };
  if (carry) carry(wx, wy + 120); seg([ex, ey], [wx, wy], 52); seg([sx, sy], [ex, ey], 74); for (const [x, y, q] of [[sx, sy, 58], [ex, ey, 48], [wx, wy, 36]]) { ci(x, y, q, G); ci(x, y, q * .36, K, null); }
  rr(wx - 26, wy + 26, 52, 34, 6, K); const o = lerp(30, 58, open); for (const d of [-1, 1]) ln([[wx + d * 18, wy + 60], [wx + d * o, wy + 84], [wx + d * (o - 8), wy + 130]], K, 16);
}
/** esteira de x0 a x1, topo em y; anda com t */
export function belt(x0, x1, y, t, sp = 200) { rr(x0, y, x1 - x0, 64, 32, G); const n = Math.ceil((x1 - x0) / 88); clip(() => c.roundRect(x0 + 4, y + 4, x1 - x0 - 8, 56, 28), () => { for (let i = -1; i <= n; i++) { const x = x0 + ((i * 88 + t * sp) % (n * 88) + n * 88) % (n * 88); ln([[x + 14, y - 6], [x - 14, y + 70]], G3, 9); } }); rr(x0, y, x1 - x0, 64, 32, null); for (let x = x0 + 34; x < x1 - 20; x += 92) ci(x, y + 32, 13, K, null); }
export function box3(x, y, s, col = P3, mark = 1) { g(x, y, s, 0, () => { rr(-70, -120, 140, 120, 6, col); rr(-14, -120, 28, 46, 0, R, null); rr(-70, -120, 140, 120, 6, null); if (mark) ln([[-46, -24], [-10, -24]], K, 6); }); }
/** pessoa engenheira; altura ~640, base nos pés. arm: ângulo do braço que aponta */
export function eng(t, arm = -.5) {
  const b = Math.sin(t * 2.4) * 4; for (const d of [-1, 1]) { rr(d * 44 - 32, -240, 64, 214, 14, '#2f3a4a'); rr(d * 48 - 42 + (d > 0 ? 8 : -6), -40, 88, 40, 16, K); }
  g(0, b, 1, 0, () => { ln([[-92, -430], [-128, -330], [-80, -270]], K, 62); ln([[-92, -430], [-128, -330], [-80, -270]], WH, 46); pt('M-112 -470 Q-100 -506 -40 -510 L40 -510 Q100 -506 112 -470 L102 -226 L-102 -226 Z', WH); po([[-104, -474], [-60, -504], [-40, -228], [-101, -228]], R); po([[104, -474], [60, -504], [40, -228], [101, -228]], R); ln([[-98, -330], [-48, -330]], '#F6D9A0', 13); ln([[48, -330], [98, -330]], '#F6D9A0', 13);
    rr(-30, -548, 60, 56, 16, '#C98F6B'); rr(-78, -676, 156, 146, 66, '#D9A07A'); pt('M-84 -624 L-84 -650 Q-80 -742 0 -744 Q80 -742 84 -650 L84 -624 Z', R); rr(-102, -642, 204, 26, 13, R); ln([[0, -740], [0, -650]], RD, 10); ci(-30, -590, 8, K, null); ci(34, -590, 8, K, null); c.beginPath(); c.arc(2, -572, 22, .3, Math.PI - .3); ink(null, K, 6); if (t % 3.1 < .12) { rr(-42, -600, 90, 18, 6, '#D9A07A', null); }
    g(92, -440, 1, arm, () => { ln([[0, 0], [150, 0]], K, 62); ln([[0, 0], [150, 0]], WH, 46); ci(176, 0, 27, '#D9A07A'); }); });
}
export function factory(t, w = 900) { // base em 0; ~900 x 470
  const h = w / 2; rr(-h, -300, w, 300, 4, WH); for (let i = 0; i < 4; i++) po([[-h + i * w / 4, -300], [-h + i * w / 4, -410], [-h + (i + 1) * w / 4, -300]], R); rr(h - 130, -560, 74, 262, 4, G2); rr(h - 140, -580, 94, 34, 6, K); for (let i = 0; i < 3; i++) { const x = -h + 60 + i * 210; rr(x, -230, 160, 130, 10, P2); clip(() => c.roundRect(x, -230, 160, 130, 10), () => { gear(x + 80, -165, 44, 9, (i % 2 ? -1 : 1) * t * 2 + i, { lw: 6, f: i === 1 ? RL : G }); }); rr(x, -230, 160, 130, 10, null); } rr(h - 200, -190, 140, 190, 6, K); for (let i = 0; i < 4; i++) ln([[h - 188, -160 + i * 40], [h - 72, -160 + i * 40]], '#4a4a4a', 6);
}
export function check(x, y, s, k) { if (k <= 0) return; g(x, y, s * back(k), 0, () => { ci(0, 0, 70, R); ln([[-30, 2], [-8, 26], [34, -24]], WH, 17); }); }
export function heart(x, y, s, f = R) { g(x, y, s, 0, () => pt('M0 88 L-76 12 C-116 -30 -92 -92 -40 -92 C-18 -92 -6 -78 0 -62 C6 -78 18 -92 40 -92 C92 -92 116 -30 76 12 Z', f)); }
export function send(x, y, s, r = 0) { g(x, y, s, r, () => { po([[-96, 6], [96, -84], [34, 96], [-8, 24]], WH); po([[-8, 24], [96, -84], [6, 72]], G2); po([[-96, 6], [96, -84], [34, 96], [-8, 24]], null); }); }
export function mark(x, y, s, k = 1) { g(x, y, s, 0, () => { clip(() => c.rect(-80, -110, 160, 230 * k), () => pt('M-58 -96 L58 -96 L58 96 L0 50 L-58 96 Z', R)); pt('M-58 -96 L58 -96 L58 96 L0 50 L-58 96 Z', null); }); }
export { };
