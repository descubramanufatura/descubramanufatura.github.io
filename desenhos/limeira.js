// Desenhos da seção Limeira (o que se fabrica na cidade), centrados em (0,0), caixa de ~400x360.
import { K, R, R2, RD, RL, P2, G, G2, G3, WH, TAU, ink, pt, rr, ci, el, ln, po, g, clip, c } from './lib2d.js';
const OU = '#F6D9A0', OU2 = '#E3B95F', AG = '#CFE0EE';
export const L = {
  roda(t) { // roda de alumínio girando
    ci(0, 0, 178, '#2b2b2b', K, 10); ci(0, 0, 134, G2, K, 9); ci(0, 0, 116, '#4c4843', K, 6);
    g(0, 0, 1, t * 1.1, () => {
      for (let i = 0; i < 5; i++) g(0, 0, 1, i / 5 * TAU, () => po([[-17, -30], [-30, -120], [30, -120], [17, -30]], WH, K, 7));
      ci(0, 0, 44, WH, K, 8); ci(0, 0, 16, R, K, 6);
      for (let i = 0; i < 5; i++) { const a = (i + .5) / 5 * TAU; ci(30 * Math.sin(a), -30 * Math.cos(a), 5, K, null); }
    });
    ln([[-210, 184], [210, 184]], K, 9);
  },
  camera(t) { // câmera frontal lendo a faixa da pista
    po([[-52, -60], [52, -60], [206, 176], [-206, 176]], P2, K, 8);
    clip(() => { c.moveTo(-52, -60); c.lineTo(52, -60); c.lineTo(206, 176); c.lineTo(-206, 176); c.closePath(); }, () => {
      for (let i = 0; i < 5; i++) { const u = ((i + t * .8) % 5) / 5, v = u + .1, y = q => -60 + 236 * q * q, w = q => 4 + 12 * q * q; po([[-w(u), y(u)], [w(u), y(u)], [w(v), y(v)], [-w(v), y(v)]], WH, K, 4); }
      const s = (t * .5) % 1, y = -60 + 236 * s * s, m = 52 + 154 * s * s; c.save(); c.globalAlpha *= Math.sin(s * Math.PI); ln([[-m, y], [m, y]], R2, 13); c.restore();
    });
    rr(-112, -182, 224, 132, 26, R, K, 10); ci(0, -116, 48, WH, K, 9); ci(0, -116, 30, '#2f3a4a', K, 6); ci(-10, -126, 9, WH, null);
    ci(84, -154, 8, Math.sin(t * 4) > 0 ? OU : RD, K, 4);
  },
  papel(t) { // bobina de papel desenrolando
    pt('M-60 -150 L70 -150 A150 150 0 0 1 70 150 L-60 150 Z', WH, K, 10);
    pt('M-60 150 L210 150 L210 172 L-60 172 Z', WH, K, 8);
    for (let i = 0; i < 4; i++) { const x = -40 + ((t * 70 + i * 62) % 248); ln([[x, 161], [x + 18, 161]], G3, 6); }
    el(-60, 0, 74, 150, G, K, 10);
    for (const k of [.78, .56]) el(-60, 0, 74 * k, 150 * k, null, G3, 5);
    el(-60, 0, 24, 48, R, K, 8); el(-60, 0, 10, 22, K, null);
    g(-60, 0, 1, 0, () => { const a = t * 1.6; ln([[17 * Math.cos(a), 35 * Math.sin(a)], [66 * Math.cos(a), 134 * Math.sin(a)]], K, 6); });
  },
  joia(t) { // anel folheado com pedra
    ci(0, 62, 118, OU, K, 10); ci(0, 62, 82, '#fff', K, 9);
    c.beginPath(); c.arc(0, 62, 100, 2.5, 3.6); ink(null, WH, 9); c.beginPath(); c.arc(0, 62, 100, .1, .9); ink(null, OU2, 9);
    po([[-44, -34], [44, -34], [26, -64], [-26, -64]], OU2, K, 7);
    po([[-84, -132], [-46, -176], [46, -176], [84, -132], [0, -48]], R, K, 9);
    po([[-84, -132], [-46, -176], [-30, -132]], RL, K, 5); po([[-30, -132], [0, -176], [30, -132]], WH, K, 5); po([[84, -132], [46, -176], [30, -132]], R2, K, 5);
    ln([[-84, -132], [84, -132]], K, 6); ln([[-30, -132], [0, -48], [30, -132]], K, 5);
    [[-138, -120, 0], [136, -70, .4], [118, -186, .7]].forEach(([x, y, d]) => { const k = Math.max(0, Math.sin((t * .6 + d) * TAU)); if (k > .02) g(x, y, k, 0, () => pt('M0 -30 Q5 -5 30 0 Q5 5 0 30 Q-5 5 -30 0 Q-5 -5 0 -30 Z', OU, K, 5)); });
  },
};
