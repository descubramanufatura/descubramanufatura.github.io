// Desenhos dos cursos de engenharia da Unicamp (guia engenharias-da-unicamp), centrados em (0,0), caixa de ~400x360.
import { K, R, R2, RD, RL, P2, P3, G, G2, G3, WH, TAU, clamp, lerp, io, ink, pt, rr, ci, el, ln, po, g, clip, gear, c } from './lib2d.js';
import { AZ } from './cenas.js';
const AG = '#CFE0EE', OU = '#F6D9A0';
const chao = (y = 172) => ln([[-210, y], [210, y]], K, 9);
export const E = {
  eletrica(t) { // torre de transmissão com pulsos nos cabos
    const fio = (x, y, d) => { const f = u => [x + d * u * 150, y + 46 * u * u + 6 * u]; ln([0, .25, .5, .75, 1].map(f), K, 6); const u = (t * .7 + (d > 0 ? 0 : .4) + y * .003) % 1; ci(...f(d > 0 ? u : 1 - u), 10, R2, null); };
    for (const [x, y] of [[96, -92], [120, -10]]) for (const d of [-1, 1]) fio(d * x, y + 26, d);
    ln([[-82, 172], [-22, -90], [0, -184], [22, -90], [82, 172]], K, 11);
    for (const [a, b, y, z] of [[70, 50, 118, 30], [50, 32, 30, -44]]) { ln([[-a, y], [b, z]], K, 7); ln([[a, y], [-b, z]], K, 7); }
    for (const [w, y] of [[100, -92], [124, -10]]) { po([[-w, y], [-20, y - 26], [20, y - 26], [w, y]], R); for (const d of [-1, 1]) rr(d * (w - 4) - 8, y, 16, 26, 5, WH, K, 6); }
    chao();
  },
  telecom(t) { // antena parabólica emitindo ondas
    po([[-96, 172], [-52, 40], [-22, 40], [22, 172]], G2);
    g(-36, 6, 1, -.62, () => { pt('M-24 -150 C-150 -90 -150 90 -24 150 Z', WH, K, 10); pt('M-66 -122 C-128 -66 -128 66 -66 122 C-104 56 -104 -56 -66 -122 Z', G2, null); el(-24, 0, 26, 150, G, K, 9); ln([[-24, -92], [84, 0], [-24, 92]], K, 7); ci(84, 0, 20, R);
      for (let i = 0; i < 3; i++) { const u = (t * .55 + i / 3) % 1; c.save(); c.globalAlpha *= Math.sin(u * Math.PI); c.beginPath(); c.arc(84, 0, 44 + u * 120, -.62, .62); ink(null, R, 12); c.restore(); } });
    chao();
  },
  fisica(t) { // átomo
    for (let i = 0; i < 3; i++) g(0, 0, 1, i * Math.PI / 3 + .3, () => el(0, 0, 186, 68, null, K, 8));
    for (const [x, y, q] of [[-20, 10, 0], [20, 12, 1], [0, -20, 0], [2, 4, 1]]) ci(x, y, 26, q ? WH : R);
    for (let i = 0; i < 3; i++) { const a = t * 1.9 + i * 2.1; g(0, 0, 1, i * Math.PI / 3 + .3, () => ci(186 * Math.cos(a), 68 * Math.sin(a), 18, i === 1 ? AZ : R2)); }
  },
  civil(t) { // prédio em obra e guindaste
    for (let i = 0; i < 3; i++) { rr(-30, 80 - i * 84, 200, 84, 0, i === 2 ? null : P2, K, 8); for (let j = 0; j < 3; j++) i < 2 && rr(-10 + j * 60, 100 - i * 84, 38, 46, 3, (i + j) % 2 ? WH : AG, K, 6); }
    ln([[36, -88], [36, -4]], K, 7); ln([[104, -88], [104, -4]], K, 7);
    rr(-154, -150, 44, 322, 0, OU, K, 8); for (let i = 0; i < 5; i++) ln([[-150, 160 - i * 60], [-114, 108 - i * 60]], K, 6);
    rr(-206, -178, 380, 30, 4, R); rr(-206, -150, 44, 44, 4, AZ); po([[-132, -214], [-162, -178], [-102, -178]], R);
    const x = 70 + 56 * Math.sin(t * .8), y = -122 + 8 * Math.sin(t * 1.7); ln([[x, -148], [x, y]], K, 6); rr(x - 42, y, 84, 18, 3, G3, K, 7);
    chao();
  },
  transportes(t) { // ônibus urbano na via
    const y = 3 * Math.sin(t * 9); g(0, y, 1, 0, () => { rr(-206, -120, 412, 222, 30, R, K, 10); rr(-202, 40, 404, 26, 0, RD, null); rr(-206, -120, 412, 222, 30, null, K, 10); for (let i = 0; i < 3; i++) rr(-180 + i * 78, -88, 64, 78, 8, AG, K, 7); rr(62, -88, 58, 180, 8, WH, K, 7); ln([[91, -84], [91, 88]], K, 5); rr(138, -88, 60, 92, 10, AG, K, 7); rr(184, 40, 20, 26, 5, OU, K, 5); });
    for (const x of [-118, 24]) { ci(x, 104, 42, '#2b2b2b', K, 8); g(x, 104, 1, t * 6, () => { ci(0, 0, 20, G, K, 5); ln([[-18, 0], [18, 0]], K, 5); ln([[0, -18], [0, 18]], K, 5); }); }
    ln([[-220, 150], [220, 150]], K, 9); for (let i = 0; i < 4; i++) { const x = 200 - ((t * 260 + i * 110) % 440); ln([[Math.max(-215, x), 176], [Math.max(-215, x - 46), 176]], G3, 9); }
  },
  ambiental(t) { // gota de água com broto e ondas
    for (let i = 0; i < 2; i++) { const u = (t * .4 + i / 2) % 1; c.save(); c.globalAlpha *= 1 - u; el(0, 150, 90 + 116 * u, 14 + 18 * u, null, K, 7); c.restore(); }
    pt('M0 -188 C40 -110 126 -44 126 40 A126 122 0 0 1 -126 40 C-126 -44 -40 -110 0 -188 Z', AG, K, 11); ln([[-88, 46], [-76, 84], [-50, 112]], WH, 13);
    const s = .06 * Math.sin(t * 2); ln([[0, 122], [2, 0]], K, 10); g(2, 34, 1, s, () => pt('M0 0 C10 -56 56 -72 92 -66 C90 -20 54 10 0 0 Z', R)); g(1, 62, 1, -s, () => pt('M0 0 C-10 -50 -48 -62 -80 -56 C-78 -14 -46 10 0 0 Z', WH)); g(2, 6, 1, s, () => pt('M0 0 C-26 -30 -20 -66 2 -88 C24 -66 28 -30 0 0 Z', R));
  },
  quimica(t) { // frasco com reação
    const f = 'M-40 -178 L-40 -52 L-150 118 Q-172 168 -118 172 L118 172 Q172 168 150 118 L40 -52 L40 -178 Z'; pt(f, WH, K, 10);
    c.save(); c.clip(new Path2D(f)); c.beginPath(); c.moveTo(-190, 190); for (let i = 0; i <= 20; i++) c.lineTo(-190 + i * 19, 32 + 7 * Math.sin(i * .9 + t * 4)); c.lineTo(190, 190); c.closePath(); ink(R, K, 8);
    for (let i = 0; i < 7; i++) { const u = (t * .45 + i * .37) % 1; ci(-84 + ((i * 61) % 170) + 6 * Math.sin(t * 3 + i), 160 - u * 118, 8 + (i % 3) * 5, i % 2 ? WH : RL, K, 5); } c.restore();
    pt(f, null, K, 10); rr(-56, -194, 112, 30, 10, G2);
    for (let i = 0; i < 2; i++) { const u = (t * .5 + i / 2) % 1; c.save(); c.globalAlpha *= 1 - u; ci(-8 + i * 22, -206 - u * 18, 9, WH, K, 5); c.restore(); }
  },
  alimentos(t) { // linha de envase: a garrafa enche sob o bico e segue
    const p = 150, u = (t * .5) % 1, an = io((u - .62) / .38), e = clamp(u / .55);
    const garrafa = (x, q) => g(x, 104, 1, 0, () => { const b = 'M-22 -186 L22 -186 L22 -146 C22 -122 48 -120 48 -86 L48 -12 Q48 0 36 0 L-36 0 Q-48 0 -48 -12 L-48 -86 C-48 -120 -22 -122 -22 -146 Z'; pt(b, WH, K, 8); c.save(); c.clip(new Path2D(b)); c.fillStyle = R; c.fillRect(-60, -132 * q, 120, 140); c.restore(); pt(b, null, K, 8); if (q === 1) { rr(-48, -78, 96, 44, 0, WH, K, 6); ln([[-22, -56], [22, -56]], R, 10); } });
    clip(() => c.rect(-206, -200, 412, 310), () => { for (let i = -2; i < 3; i++) garrafa(i * p + an * p, i > 0 ? 1 : i < 0 ? 0 : e); });
    rr(-40, -204, 80, 62, 8, G2); po([[-24, -142], [24, -142], [12, -112], [-12, -112]], K); if (e > 0 && e < 1) ln([[0, -108], [0, 96 - 132 * e]], R, 12);
    rr(-210, 106, 420, 56, 28, G); for (let i = 0; i < 5; i++) ci(-172 + i * 86, 134, 13, K, null);
  },
  agricola(t) { // trator no campo
    const y = 3 * Math.sin(t * 8); g(0, y, 1, 0, () => { rr(66, -112, 18, 74, 4, K, null); for (let i = 0; i < 2; i++) { const u = (t * .7 + i / 2) % 1; c.save(); c.globalAlpha *= 1 - u; ci(75 - u * 26, -126 - u * 44, 10 + 12 * u, G2, K, 5); c.restore(); }
      pt('M-30 -46 L150 -46 Q184 -46 188 -12 L188 74 L-30 74 Z', R); ln([[96, -14], [160, -14]], K, 7); ln([[96, 12], [160, 12]], K, 7); po([[-140, 60], [-140, -30], [-116, -150], [6, -150], [22, -46], [22, 74]], R); po([[-104, -32], [-88, -122], [-14, -122], [-4, -32]], AG, K, 7); rr(-136, -172, 164, 26, 8, K); });
    g(-84, 72, 1, t * 2.2, () => { for (let i = 0; i < 14; i++) g(0, 0, 1, i / 14 * TAU, () => rr(88, -11, 20, 22, 4, K, null)); ci(0, 0, 92, '#2b2b2b', K, 8); ci(0, 0, 50, OU, K, 7); for (let i = 0; i < 5; i++) ci(30 * Math.cos(i / 5 * TAU), 30 * Math.sin(i / 5 * TAU), 6, K, null); ci(0, 0, 12, K, null); });
    g(136, 114, 1, t * 4, () => { for (let i = 0; i < 10; i++) g(0, 0, 1, i / 10 * TAU, () => rr(46, -8, 16, 16, 3, K, null)); ci(0, 0, 50, '#2b2b2b', K, 7); ci(0, 0, 24, OU, K, 6); ln([[-12, 0], [12, 0]], K, 6); });
    chao(178);
  },
};
