// The moving border on every page, and the front page view of the Backs of
// King's College, Cambridge: a small 3D model drawn as text.
// Units are roughly metres. x runs south (right), y up, z east (away from us).
// The Chapel's west front stands at z = 0 and the river is in front of the lawn.
{
const $ = i => document.getElementById(i);
const STONE = 1, GREEN = 2, WATER = 3, shapes = [];
const mod = (a, n) => ((a % n) + n) % n;
const hash = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5; return s - Math.floor(s); };
const box = (x0, x1, y0, y1, z0, z1, tex, mat = STONE) => shapes.push({ k: 0, x0, x1, y0, y1, z0, z1, tex, mat });
const drum = (cx, cz, r, y0, y1, tex) => shapes.push({ k: 1, cx, cz, r, x0: cx - r, x1: cx + r, y0, y1, z0: cz - r, z1: cz + r, tex, mat: STONE });
const tree = (cx, cy, cz, r, h) => shapes.push({ k: 2, cx, cy, cz, r, h, x0: cx - r, x1: cx + r, y0: cy - h, y1: cy + h, z0: cz - r, z1: cz + r, mat: GREEN });
// Face brightness: 0 looks south (sunlit side), 1 up, 2 west (towards us)
const LIT = [.86, .9, .6];

// Chapel
const BAY = 88 / 12;
const arch = (u, v, half, spring, rise) => Math.abs(u) < half && v < spring + rise * Math.sqrt(1 - (u / half) ** 2);
box(-8, 8, 0, 27.5, 0, 88, (x, y, z, f) => {
  if (f === 2) {
    if (y > 25.4) return y > 26.6 && mod(x, 1.6) < .7 ? -1 : .74;
    if (y > 8.5 && arch(x, y, 5.6, 19, 4.6)) return mod(x + .62, 1.24) < .26 || Math.abs(y - 14.6) < .3 ? .5 : .06;
    if (arch(x, y, 1.7, 3.6, 1.6)) return .04;
    return Math.abs(y - 7.6) < .35 ? .32 : .62;
  }
  if (f === 0) {
    const u = mod(z, BAY) - BAY / 2;
    if (y > 25.4) return y > 26.6 && mod(z, 1.8) < .8 ? -1 : .95;
    return y > 9.5 && arch(u, y, 2.5, 20, 3.2) ? (Math.abs(u) < .22 ? .5 : .1) : .84;
  }
  return .5;
});
for (const s of [-1, 1]) box(s < 0 ? -12.5 : 8, s < 0 ? -8 : 12.5, 0, 9, 3, 85, (x, y, z, f) =>
  f === 0 ? (y > 2.6 && y < 6.6 && Math.abs(mod(z, BAY) - BAY / 2) < 2 ? .12 : .82) : f === 2 ? (y > 8.2 ? .75 : .56) : .7);
for (let i = 1; i < 12; i++) {
  const z = i * BAY;
  box(8, 12.9, 0, 14, z - .75, z + .75);
  box(8, 10.8, 14, 24, z - .7, z + .7);
  box(8.4, 9.6, 24, 31.5, z - .5, z + .5);
  box(-9.6, -8.4, 24, 31.5, z - .5, z + .5);
}
for (const [x, z] of [[-9, 0], [9, 0], [-9, 88], [9, 88]]) {
  const r = 2.5;
  drum(x, z, r, 0, 31, y => Math.abs(mod(y, 7.6) - .4) < .35 ? .35 : 1);
  drum(x, z, r * .92, 31, 38, (y, a) => y > 32.4 && y < 36.8 && Math.abs(Math.sin(a * 4)) < .62 ? .15 : 1);
  drum(x, z, r * 1.1, 38, 38.9);
  drum(x, z, r * .8, 38.9, 40.4);
  drum(x, z, r * .58, 40.4, 41.8);
  drum(x, z, r * .3, 41.8, 43.2);
  drum(x, z, .22, 43.2, 46.5);
}

// Gibbs Building: three storeys on a basement, pediment over the arch.
// LEAN slides its back to the right, so that its south end shows like the Chapel's side does.
const GX = 25, GW = 65, GD = 24, LEAN = .42, GZ = 28, GM = GX + GW / 2;
const gibbs = (x, y, z, f) => {
  if (f === 1) return .8;
  if (f === 0) {
    if (y > 15) return y < 15.7 ? .3 : .95;
    if (Math.abs(y - 4.3) < .28) return .45;
    return z > GZ && Math.abs(mod(z - GZ, 8) - 4) < 1.5 && ((y > 1.4 && y < 3.2) || (y > 5.4 && y < 8.9) || (y > 10.4 && y < 13.4)) ? .1 : .9;
  }
  const u = x - GM, b = GW / 15, p = mod(u + b / 2, b) - b / 2;
  if (y > 16.2) return mod(x, .9) < .35 ? .35 : .74;
  if (y > 15) return y < 15.5 ? .2 : .9;
  if (Math.abs(u) < b * 1.5) {
    if (arch(u, y, 2.3, 7.2, 1)) return .03;
    if (y > 9.8 && y < 9.8 + 4 * Math.sqrt(Math.max(0, 1 - (u / 4.2) ** 2))) return Math.abs(Math.abs(u) - 1.5) < .3 ? .6 : .08;
    return .72;
  }
  if (Math.abs(y - 4.3) < .28) return .28;
  const w = Math.abs(p) < .85;
  if (w && ((y > 1.4 && y < 3.2) || (y > 5.4 && y < 8.9) || (y > 10.4 && y < 13.4))) return .07;
  return y < 4 ? .5 : .66;
};
const first = shapes.length;
box(GX, GX + GW, 0, 17.2, GZ, GZ + GD, gibbs);
box(GM - 6.6, GM + 6.6, 0, 16.2, GZ - 3, GZ, gibbs);
box(GM - 7.4, GM + 7.4, 16.2, 21, GZ - 3.2, GZ, (x, y, z, f) => {
  const top = 21 - Math.abs(x - GM) * .62;
  return y > top ? -1 : f !== 2 ? .9 : y > top - .7 || y < 16.9 ? .3 : .82;
});
for (let i = 0; i < 6; i++) { const x = GX + 5.5 + i * 10.8; box(x - 1.1, x + 1.1, 17, 21.2, GZ + 8, GZ + 11); }
for (let i = 0; i < 4; i++) box(GX + 1.5 + i, GX + GW - 1.5 - i, 17.2 + i * .6, 17.8 + i * .6, GZ + 2 + i * 2, GZ + GD - 2 - i * 2, (x, y, z, f) => f === 0 ? .5 : .3);
for (const s of shapes.slice(first)) s.lean = LEAN;

// Left edge: the side of Clare that runs along the lawn
box(-28, -17, 0, 15.4, -70, 30, (x, y, z, f) => {
  if (f !== 0) return .6;
  const p = Math.abs(mod(z, 4.4) - 2.2);
  if (y > 13.6) return y > 14.7 ? .5 : .95;
  if (Math.abs(y - 5) < .3) return .4;
  return p < 1 && ((y > 1.4 && y < 3.8) || (y > 6.4 && y < 8.8) || (y > 10.2 && y < 12.4)) ? .1 : .88;
});
box(-27, -18.5, 15.4, 18, -70, 30, () => .4);
box(-24, -21, 18, 25, -4.4, -1.6, (x, y, z, f) => y > 24 ? .3 : LIT[f]);

// Right edge: the Old Lodge, low and Tudor, with battlements, bays and tall chimneys
box(104, 117, 0, 12, -64, 74, (x, y, z, f) => {
  if (f !== 0) return .7;
  if (y > 10.8) return mod(z, 3.6) < 1.5 ? -1 : .66;
  if (Math.abs(y - 9.8) < .3) return .3;
  return Math.abs(mod(z, 6) - 3) < 1.5 && ((y > 1.4 && y < 4.2) || (y > 5.8 && y < 8.6)) ? .08 : .66;
});
box(101.8, 104, 0, 14.6, 18, 26, (x, y, z, f) =>
  y > 13.2 ? (Math.abs(f === 2 ? x - 102.9 : z - 22) < .8 ? -1 : .74) : f === 0 && Math.abs(z - 22) < 2.6 && ((y > 1.4 && y < 4.4) || (y > 6 && y < 10.6)) ? .08 : .74);
for (const z of [25, 56]) box(108, 110.4, 11, 21, z - 1.6, z + 1.6, (x, y, q, f) => y > 19.6 ? .3 : .7);

// Trees
tree(-44, 13, 40, 11, 14);

// The punt, which drifts along the river
const punt = [
  { k: 0, dx0: -4.2, dx1: 4.2, y0: 0, y1: .75, z0: -76, z1: -74.6, tex: (x, y) => y > .55 ? .8 : .12 },
  { k: 0, dx0: 3.1, dx1: 3.65, y0: .75, y1: 2.05, z0: -75.6, z1: -75, tex: () => .1 },
  { k: 0, dx0: 3.18, dx1: 3.57, y0: 2.1, y1: 2.55, z0: -75.6, z1: -75, tex: () => .3 },
  { k: 0, dx0: 3.95, dx1: 4.1, y0: 0, y1: 4.4, z0: -75.6, z1: -75.4, tex: () => .2 },
  { k: 0, dx0: -1.6, dx1: -1, y0: .75, y1: 1.6, z0: -75.6, z1: -75, tex: () => .15 },
].map(p => ({ ...p, x0: 0, x1: 0, mat: STONE }));

// Glyphs: measure how much ink each character puts in a 2 x 3 grid, then match shapes
const FONT = '"Corner Mono",ui-monospace,Menlo,Consolas,monospace', LINE = 1.15;
const SET = " .'`,:;-_~=+*^\"|/\\!?()[]{}<>1lijtrLTJYVXnuozcsxvkO0QDUPRHMNWB8#%&@$∑∏∫≡≈√∞π∂∇";
let glyphs = [];
const seen = new Int16Array(7 ** 6).fill(-1);
function measure() {
  const w = 24, h = 46, c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.font = `40px ${FONT}`; g.textBaseline = 'alphabetic';
  let top = 0;
  glyphs = [...SET].map(ch => {
    g.clearRect(0, 0, w, h); g.fillText(ch, 0, 35);
    const d = g.getImageData(0, 0, w, h).data, v = new Array(6).fill(0);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) v[(y * 3 / h | 0) * 2 + (x * 2 / w | 0)] += d[(y * w + x) * 4 + 3];
    const q = v.map(n => n / (255 * w * h / 6)); top = Math.max(top, ...q);
    return { ch, q };
  });
  for (const G of glyphs) G.q = G.q.map(n => n / (top * .82));
  seen.fill(-1);
}
function pick(a) {
  let key = 0; for (let i = 0; i < 6; i++) key = key * 7 + Math.max(0, Math.min(6, Math.round(a[i] * 6)));
  if (seen[key] >= 0) return glyphs[seen[key]].ch;
  let k = key, v = []; for (let i = 5; i >= 0; i--) { v[i] = (k % 7) / 6; k = k / 7 | 0; }
  let best = 0, at = 1e9;
  glyphs.forEach((G, n) => { let e = 0; for (let i = 0; i < 6; i++) e += (G.q[i] - v[i]) ** 2; if (e < at) { at = e; best = n; } });
  seen[key] = best; return glyphs[best].ch;
}

let cols = 0, rows = 0, NX = 0, NY = 0, dep, ink, mat, dark = false;
const SPAN = 1.04, LEFT = -.8, TOP = .345, LOW = -.2;
function size() {
  const w = $('scene').clientWidth; if (!w) return;
  cols = Math.round(Math.max(120, Math.min(210, w / 5)));
  const px = w / cols, cell = SPAN / cols;
  rows = Math.round((TOP - LOW) / (cell * LINE / .6));
  for (const p of $('scene').children) p.style.fontSize = px / .6 + 'px';
  NX = cols * 2; NY = rows * 3; dep = new Float32Array(NX * NY); ink = new Float32Array(NX * NY); mat = new Uint8Array(NX * NY);
}
function draw(time) {
  if (!glyphs.length || !cols) return;
  const ox = 75, oy = 9, oz = -130, left = LEFT; // where we stand, which stays still
  const du = SPAN / NX, dv = (TOP - LOW) / NY;
  const tone = L => dark ? .06 + L * .86 : .97 - L * .95;
  dep.fill(1e9); ink.fill(0); mat.fill(0);
  const px = 60 + 75 * Math.sin(time * .035);
  for (const p of punt) { p.x0 = px + p.dx0; p.x1 = px + p.dx1; }
  for (const s of [...shapes, ...punt]) {
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
    const lean = s.lean || 0, lx = ox - lean * (oz - GZ);
    for (const z of [s.z0 - oz, s.z1 - oz]) { a = Math.min(a, (s.x0 - lx) / z + lean); b = Math.max(b, (s.x1 - lx) / z + lean); c = Math.min(c, (s.y0 - oy) / z); d = Math.max(d, (s.y1 - oy) / z); }
    const i0 = Math.max(0, Math.floor((a - left) / du - .5)), i1 = Math.min(NX - 1, Math.ceil((b - left) / du)), j0 = Math.max(0, Math.floor((TOP - d) / dv - .5)), j1 = Math.min(NY - 1, Math.ceil((TOP - c) / dv));
    for (let j = j0; j <= j1; j++) { const v = TOP - (j + .5) * dv; for (let i = i0; i <= i1; i++) {
      const u = left + (i + .5) * du, n = j * NX + i; let t, L;
      if (s.k === 0) {
        const w = u - lean, xa = ((w > 0 ? s.x0 : s.x1) - lx) / w, xb = ((w > 0 ? s.x1 : s.x0) - lx) / w, ya = ((v > 0 ? s.y0 : s.y1) - oy) / v, yb = ((v > 0 ? s.y1 : s.y0) - oy) / v, za = s.z0 - oz;
        t = Math.max(xa, ya, za); if (t > Math.min(xb, yb, s.z1 - oz) || t >= dep[n]) continue;
        const f = t === za ? 2 : t === xa ? 0 : 1;
        L = s.tex ? s.tex(lx + w * t, oy + v * t, oz + t, f) : LIT[f];
        if (L < 0) continue;
      } else if (s.k === 1) {
        const ex = ox - s.cx, ez = oz - s.cz, A = u * u + 1, B = ex * u + ez, C = ex * ex + ez * ez - s.r * s.r, D = B * B - A * C;
        if (D < 0) continue; t = (-B - Math.sqrt(D)) / A; const y = oy + v * t;
        if (y < s.y0 || y > s.y1 || t >= dep[n]) continue;
        const nx = (ex + u * t) / s.r, m = s.tex ? s.tex(y, Math.asin(Math.max(-1, Math.min(1, nx)))) : 1;
        L = (.58 + .4 * nx) * m;
      } else {
        const ex = (ox - s.cx) / s.r, ey = (oy - s.cy) / s.h, ez = (oz - s.cz) / s.r, p = u / s.r, q = v / s.h, w = 1 / s.r;
        const A = p * p + q * q + w * w, B = ex * p + ey * q + ez * w, C = ex * ex + ey * ey + ez * ez, D = B * B - A * (C - 1);
        if (D < 0) continue; t = (-B - Math.sqrt(D)) / A; if (t >= dep[n]) continue;
        const nx = ex + p * t, ny = ey + q * t, leaf = hash(Math.round(nx * s.r * .9), Math.round(ny * s.h * .9), s.cx);
        if (D / (A * (C - 1)) < leaf * .0001) continue;
        L = .56 + .2 * nx + .24 * ny + (leaf - .5) * .16;
      }
      dep[n] = t; ink[n] = tone(Math.max(0, Math.min(1, L))); mat[n] = s.mat;
    } }
  }
  // Lawn, with mown stripes running up to the buildings, then the river
  for (let j = 0; j < NY; j++) { const v = TOP - (j + .5) * dv; if (v >= 0) continue; const t = -oy / v, z = oz + t;
    for (let i = 0; i < NX; i++) { const n = j * NX + i; if (t >= dep[n]) continue; const x = ox + (left + (i + .5) * du) * t;
      if (z > -62) { mat[n] = GREEN; ink[n] = z < -60 ? .75 : z > 200 ? 0 : (mod(x, 14) < 7 ? .2 : .36) * (z > -7 && z < -3 ? .2 : 1); continue; }
      const wob = Math.sin(z * 1.9 + time * 1.3 + Math.sin(x * .13)) * 2.2, m = Math.round((TOP - (-v - 2 * oy / 150)) / dv), k = Math.max(0, Math.min(NX - 1, Math.round(i + wob)));
      const r = m >= 0 && m < j ? ink[m * NX + k] : 0, wave = Math.sin(x * .32 + z * 2.3 + time * .9) + Math.sin(x * .11 - z * 1.4 - time * .6);
      mat[n] = WATER; ink[n] = Math.min(1, r * .42 + (wave > 1 ? .26 : .04));
    } }
  const out = ['', '', ''], six = new Array(6), hit = [0, 0, 0, 0];
  for (let y = 0; y < rows; y++) { for (let x = 0; x < cols; x++) {
    hit.fill(0);
    for (let q = 0; q < 6; q++) { const n = (y * 3 + (q >> 1)) * NX + x * 2 + (q & 1); six[q] = ink[n]; hit[mat[n]]++; }
    const ch = pick(six), m = hit[1] >= 2 ? 0 : hit[3] > hit[2] ? 2 : 1;
    for (let l = 0; l < 3; l++) out[l] += l === m ? ch : ' ';
  } for (let l = 0; l < 3; l++) out[l] += '\n'; }
  [...$('scene').children].forEach((p, l) => p.textContent = out[l].slice(0, -1));
}

// The border: strands of symbols plaited down both sides and across the ends
const SIGNS = [...'∑∫∂∇∞√π∈∀∃≈≠⊂∪⊗∏λθφψΩΔ±∮≡ℝℤℵ∴→'];
let small = false;
function braid(len, wide, from, time, dir) {
  const strands = small || wide === 3 ? 2 : 3, F = [], B = [];
  for (let i = 0; i < len; i++) { const f = new Array(wide).fill(' '), b = f.slice();
    for (let s = 0; s < strands; s++) {
      const a = (i + from) * (wide > 3 ? .3 : len > 40 && dir > 1 ? .2 : .5) + s * Math.PI * 2 / strands + time * .35 * dir, at = Math.round((wide - 1) / 2 * (1 + Math.cos(a)));
      (Math.sin(a) > 0 ? f : b)[at] = SIGNS[mod((i + from) * 7 + s * 11, SIGNS.length)];
    }
    F.push(f); B.push(b.map((c, k) => f[k] === ' ' ? c : ' ')); }
  return [F, B];
}
const flip = g => g[0].map((_, y) => g.map(r => r[y]));
const put = (e, pair) => pair.forEach((g, i) => e.children[i].textContent = g.map(r => r.join('')).join('\n'));
function frame(time) {
  const page = $('page'), H = page.offsetHeight, W = page.clientWidth; small = innerWidth < 700;
  const fs = small ? 13 : 15, cw = fs * .6, lh = fs * LINE, wide = small ? 3 : 7, tall = 3;
  const edge = Math.round(wide * cw + (small ? 8 : 20));
  page.style.setProperty('--fs', fs + 'px'); page.style.setProperty('--edge', edge + 'px');
  const all = Math.floor((H - 12) / lh), a = Math.max(0, Math.floor((scrollY - innerHeight) / lh)), n = Math.max(1, Math.min(all, a + Math.ceil(innerHeight * 3 / lh)) - a);
  put($('fl'), braid(n, wide, a, time, 1));
  put($('fr'), braid(n, wide, a, time, 1).map(g => g.map(r => r.slice().reverse())));
  for (const e of [$('fl'), $('fr')]) e.style.transform = `translateY(${a * lh}px)`;
  const across = Math.max(1, Math.floor((W - edge * 2) / cw)), ends = braid(across, tall, 0, time, 1.01).map(flip);
  put($('ft'), ends); put($('fb'), ends);
}

const still = matchMedia('(prefers-reduced-motion: reduce)');
const clock = () => still.matches ? 0 : performance.now() / 1000;
function tick() {
  const t = clock(); dark = getComputedStyle($('probe')).color === 'rgb(255, 255, 255)';
  frame(t); const s = $('scene');
  if (s && s.clientWidth && s.getBoundingClientRect().bottom > -50) draw(t);
}
function redraw() { frame(clock()); if ($('scene')) size(); tick(); }
window.ascii = { pick, ready: () => glyphs.length > 0, dark: () => getComputedStyle($('probe')).color === 'rgb(255, 255, 255)' };
let was = innerWidth;
addEventListener('resize', () => { if (innerWidth !== was) { was = innerWidth; redraw(); } });
addEventListener('scroll', () => { if (still.matches) frame(0); }, { passive: true });
const go = () => { measure(); redraw(); };
document.fonts.load('40px "Corner Mono"', 'A∑').then(go, go);
setInterval(() => { if (!document.hidden && glyphs.length && !still.matches) tick(); }, 150);
const theme = new MutationObserver(redraw); theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', redraw);
}
