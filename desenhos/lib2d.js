// Biblioteca 2D (canvas): traço, texto e transições. Tudo é função do tempo, sem estado entre quadros.
export const W = 1080, H = 1920, K = '#141414', R = '#BC1626', R2 = '#E83444', RD = '#8E0F1C', RL = '#F3C9CC', P = '#FAF7F2', P2 = '#EFE8DC', P3 = '#DDD4C5', G = '#E6E6E6', G2 = '#C9C9C9', G3 = '#A9A9A9', WH = '#FFFFFF';
export const TAU = Math.PI * 2;
// no site há várias telas: use(ctx) escolhe em qual desenhar
export let c = null; export const use = x => { c = x; };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
export const lin = clamp, io = k => { k = clamp(k); return k * k * k * (k * (6 * k - 15) + 10); }, out = k => 1 - Math.pow(1 - clamp(k), 4), inn = k => Math.pow(clamp(k), 3);
export const back = k => { k = clamp(k) - 1; return 1 + 2.7 * k * k * k + 1.7 * k * k; };
/** progresso de t entre a e b */
export const sg = (t, a, b, f = io) => f((t - a) / (b - a));
export const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
export const LW = 8;

// ---------- formas ----------
/** f: preenchimento; s: contorno (padrão preto; null = sem) */
export function ink(f, s = K, w = LW) { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.stroke(); } }
export const pt = (d, f, s, w) => { const p = typeof d === 'string' ? new Path2D(d) : d; if (f) { c.fillStyle = f; c.fill(p); } if (s !== null) { c.strokeStyle = s || K; c.lineWidth = w || LW; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } };
export function rr(x, y, w, h, r, f, s, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); ink(f, s, lw); }
export function ci(x, y, r, f, s, lw) { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); ink(f, s, lw); }
export function el(x, y, a, b, f, s, lw) { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), 0, 0, TAU); ink(f, s, lw); }
export function ln(p, s = K, w = LW, k = 1) { // linha por pontos; k = quanto já foi desenhado
  let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
  c.save(); if (k < 1) { if (k <= 0) { c.restore(); return; } c.setLineDash([L * k, L * 2]); } c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.strokeStyle = s; c.lineWidth = w; c.lineCap = k < 1 ? 'butt' : 'round'; c.lineJoin = 'round'; c.stroke(); c.restore();
}
export function po(p, f, s, w) { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); ink(f, s, w); }
export function g(x, y, sx, rot, fn, alpha = 1, sy = sx) { if (alpha <= 0 || !sx) return; c.save(); c.translate(x, y); if (rot) c.rotate(rot); c.scale(sx, sy); c.globalAlpha *= alpha; fn(); c.restore(); }
export function clip(fn, draw) { c.save(); c.beginPath(); fn(); c.clip(); draw(); c.restore(); }
export function gearPath(r, n, d, cut = n) { // cut: quantos dentes já foram usinados (os demais ficam no diâmetro cheio)
  const p = new Path2D(), st = TAU / n;
  for (let i = 0; i < n; i++) { const done = i < cut, a = i * st - Math.PI / 2; for (const [k, o] of [[-.5, 0], [-.27, 0], [-.16, 1], [.16, 1], [.27, 0], [.5, 0]]) { const q = r + (done ? o : 1) * d, x = q * Math.cos(a + k * st), y = q * Math.sin(a + k * st); i || k > -.5 ? p.lineTo(x, y) : p.moveTo(x, y); } }
  p.closePath(); return p;
}
export function gear(x, y, r, n, rot, { d = r * .2, f = G, hub = .34, holes = 0, cut = n, lw = LW, hf = P } = {}) {
  g(x, y, 1, rot, () => { pt(gearPath(r, n, d, cut), f, K, lw); ci(0, 0, r * .72, null, G3, lw * .6); for (let i = 0; i < holes; i++) ci(r * .52 * Math.cos(i / holes * TAU), r * .52 * Math.sin(i / holes * TAU), r * .13, hf, K, lw); ci(0, 0, r * hub, hf, K, lw); });
}
/** faíscas/cavacos a partir de (x,y), abrindo em torno do ângulo a */
export function sparks(t, x, y, a, { n = 16, spread = .9, v = 620, life = .42, col = R, w = 7, grav = 900 } = {}) {
  for (let i = 0; i < n; i++) { const L = life * (.6 + .7 * rnd(i)), ph = t / L + rnd(i + 40), k = ph - Math.floor(ph), id = i + Math.floor(ph) * 57, an = a + (rnd(id) - .5) * 2 * spread, s = v * (.45 + .8 * rnd(id + 9)), u = k * L, f = q => [x + Math.cos(an) * s * q, y + Math.sin(an) * s * q + grav * q * q / 2];
    const p0 = f(Math.max(0, u - .035)), p1 = f(u); ln([p0, p1], i % 3 ? col : '#F29A2E', w * (1 - k * .8)); }
}

// ---------- texto ----------
export function tx(s, x, y, size, col = K, { font = 'Space Grotesk', w = 700, al = 'left', ls = -.03, a = 1 } = {}) { c.save(); c.globalAlpha *= a; c.font = `${w} ${size}px ${font}`; c.letterSpacing = `${size * ls}px`; c.textAlign = al; c.textBaseline = 'alphabetic'; c.fillStyle = col; c.fillText(s, x, y); const q = c.measureText(s).width; c.restore(); return q; }
export const tw = (s, size, { font = 'Space Grotesk', w = 700, ls = -.03 } = {}) => { c.save(); c.font = `${w} ${size}px ${font}`; c.letterSpacing = `${size * ls}px`; const q = c.measureText(s).width; c.restore(); return q; };
/** Título: linhas = [[ [texto, cor], ... ], ...]; sobe por trás de uma máscara. t0 = instante de entrada */
export function head(lines, t, { x = 80, y = 340, size = 104, t0 = .05, col = K, step = .06, t1 = 1e9, al = 'left' } = {}) {
  lines.forEach((l, i) => { const k = out((t - t0 - i * step) / .4), q = inn((t - t1) / .2); if (k <= 0 || q >= 1) return; const by = y + i * size * 1.03;
    clip(() => c.rect(0, by - size * .86, W, size * 1.14), () => { let xx = x; const segs = typeof l === 'string' ? [[l]] : l; if (al === 'center') xx = W / 2 - segs.reduce((a, s) => a + tw(s[0], size), 0) / 2; for (const [s, cc] of segs) xx += tx(s, xx, by + (1 - k) * size * 1.1 - q * size * 1.1, size, cc || col); }); });
}
export function tag(s, t, { x = 80, y = 212, f = R, col = '#fff', t0 = 0 } = {}) { const k = out((t - t0) / .35); if (k <= 0) return; const w = tw(s, 34, { ls: .02 }) + 44; clip(() => c.rect(x, y - 2, w * k, 64), () => { rr(x, y, w, 60, 12, f, null); tx(s, x + 22, y + 42, 34, col, { ls: .02 }); }); }
export const body = (s, x, y, size = 40, col = '#4c4843', o = {}) => tx(s, x, y, size, col, { font: 'Inter', w: 500, ls: -.01, ...o });
export function handle(col = R) { tx('@descubramanufatura', W - 80, 252, 30, col, { font: 'Inter', w: 600, al: 'right', ls: 0 }); }
/** mancha de chão */
export const ground = (x, y, a, col = P3) => el(x, y, a, a * .085, col, null);
export const bg = col => { c.fillStyle = col; c.fillRect(-20, -20, W + 40, H + 40); };

// ---------- imagens ----------
export const IMG = {};
export const load = async o => { for (const [k, u] of Object.entries(o)) { const i = new Image(); i.src = u; await i.decode(); IMG[k] = i; } };
export async function fonts() { for (const [n, u, w] of [['SG', 'SpaceGrotesk.ttf', '300 700'], ['Inter', 'Inter-Medium.otf', '500'], ['Inter', 'Inter-SemiBold.otf', '600'], ['Inter', 'Inter-Bold.otf', '700']]) { const f = new FontFace(n, `url(assets/${u})`, { weight: w }); await f.load(); document.fonts.add(f); } }

// ---------- linha do tempo ----------
/** cenas: [{d, tr, draw(t)}]; tr = transição de entrada: up | left | down | iris | cut. pivot: ponto de onde a íris abre */
export function play(cenas) {
  let s = 0; cenas.forEach(x => { x.s = s; s += x.d; }); window.DUR = s; window.STARTS = cenas.map(x => +x.s.toFixed(3)); window.CUES = cenas.map(x => ({ d: x.d, fx: x.fx || [] }));
  const TR = .42;
  window.render = T => {
    let i = cenas.findLastIndex(x => T >= x.s - 1e-6); if (i < 0) i = 0; const a = cenas[i], t = T - a.s, b = cenas[i - 1], one = q => { c.save(); q(); c.restore(); };
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
    if (!b || t >= TR || a.tr === 'cut') return one(() => a.draw(t));
    const k = io(t / TR);
    if (a.tr === 'iris') { one(() => b.draw(b.d + t)); const [x, y] = a.pivot || [W / 2, H / 2]; one(() => { c.beginPath(); c.arc(x, y, 2200 * inn(.12 + .88 * t / TR), 0, TAU); c.clip(); a.draw(t); }); return; }
    const [dx, dy] = { up: [0, 1], down: [0, -1], left: [1, 0] }[a.tr || 'up'];
    one(() => { c.translate(-dx * W * k, -dy * H * k); c.beginPath(); c.rect(0, 0, W, H); c.clip(); b.draw(b.d + t); });
    one(() => { c.translate(dx * W * (1 - k), dy * H * (1 - k)); c.beginPath(); c.rect(0, 0, W, H); c.clip(); a.draw(t); });
  };
}
