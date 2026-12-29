// The Founder's Fountain, with Henry VI on top in a Christmas hat, Front Court, King's College (H. H. Armstead, 1879).
// Sculpted from distance functions and drawn as text. y is up, the viewer is towards -z.
{
const host = document.getElementById('fountain');
const { min, max, abs, sqrt, hypot, sin, cos, atan2 } = Math;
const box = (x, y, z, a, b, c, r = 0) => { const p = abs(x) - a + r, q = abs(y) - b + r, s = abs(z) - c + r; return hypot(max(p, 0), max(q, 0), max(s, 0)) + min(max(p, q, s), 0) - r; };
// A limb from one point to another, with a radius at each end
const limb = (x, y, z, ax, ay, az, bx, by, bz, r, s) => {
  const dx = bx - ax, dy = by - ay, dz = bz - az, h = max(0, min(1, ((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / (dx * dx + dy * dy + dz * dz)));
  return hypot(x - ax - dx * h, y - ay - dy * h, z - az - dz * h) - r - (s - r) * h;
};
// Everything is a plain block, cone or ball, so it reads from a distance like the view on the front page
const cone = (x, y, z, y0, y1, r0, r1) => { const t = max(0, min(1, (y - y0) / (y1 - y0))); return max(hypot(x, z) - r0 - (r1 - r0) * t, y0 - y, y - y1) * .85; };
const ball = (x, y, z, r) => hypot(x, y, z) - r;
// Material of the nearest thing: 0 stone, 1 bronze, 2 hat, 3 white trim, 4 dark panel
let kind = 0;
function world(x, y, z) {
  let d = 99; const add = (v, k) => { if (v < d) { d = v; kind = k; } }, ax = abs(x);
  // Pool, steps, side blocks and the pedestal
  add(cone(x, y, z, -.3, -.08, 2.75, 2.75), 0);
  add(box(x, y - .06, z, 2.3, .14, 1.15), 0);
  add(box(ax - 1.45, y - .65, z, .6, .45, .55), 0);
  add(box(x, y - .65, z, 1, .45, .6), 0);
  add(box(x, y - 2.05, z, .72, .97, .72), 0);
  add(box(x, y - 3.1, z, .95, .1, .95), 0);
  const h = max(0, min(1, (y - 3.2) / .5));
  add(max(max(ax, abs(z)) - (.8 - .38 * sqrt(h)), abs(y - 3.45) - .25) * .7, 0);
  add(box(x, y - 3.78, z, .5, .08, .5), 0);
  add(min(box(x, y - 2.1, z, .42, .6, .74), box(x, y - 2.1, z, .74, .6, .42)), 4);
  // The basin that catches the water in front
  add(max(ball(x, (y - .95) * 1.6, z + .75, .62), y - .95) * .6, 0);
  // A seated figure on each side, looking outwards
  const u = ax - 1.4;
  add(limb(u, y, z, -.12, 1.3, 0, -.08, 1.8, 0, .25, .17), 1);
  add(limb(u, y, z, -.1, 1.32, 0, .4, 1.36, 0, .2, .17), 1);
  add(limb(u, y, z, .4, 1.34, 0, .47, 1.12, 0, .17, .19), 1);
  add(ball(u + .03, y - 2.2, z, .17), 1);
  // Henry: a cloak, an arm holding out the charter, a head and a Christmas hat
  // He is turned a little towards us, so the hat and the charter show
  const X = x; x = X * .9 + z * .435; z = z * .9 - X * .435;
  add(cone(x, y, z, 3.86, 5.1, .46, .24), 1);
  add(ball(x, (y - 5.05) * 1.15, z, .3), 1);
  add(limb(x, y, z, -.2, 5.05, 0, -.62, 4.68, -.1, .11, .08), 1);
  add(box(x + .74, y - 4.6, z + .1, .12, .17, .04), 3);
  add(ball(x, y - 5.47, z, .24), 1);
  add(limb(x, y, z, 0, 5.76, 0, -.05, 6.16, 0, .29, .19), 2);
  add(limb(x, y, z, -.05, 6.16, 0, -.4, 6.26, 0, .19, .13), 2);
  add(limb(x, y, z, -.4, 6.26, 0, -.62, 6, 0, .13, .09), 2);
  add(max(hypot(x, z) - .37, abs(y - 5.68) - .1), 3);
  add(ball(x + .66, y - 5.84, z, .17), 3);
  return d;
}

const COLS = 76, WIDE = 5.9, HIGH = 6.5, LOW = -.42, CELL = WIDE / COLS;
const ROWS = Math.round((HIGH - LOW) / (CELL * 1.15 / .6)), NX = COLS * 2, NY = ROWS * 3, DIST = 17, EYE = 3.4;
const ANGLE = -.55; // how far round we stand, in radians: 0 is flat on
let job = null, theme = null;
function* shoot(yaw, dark) {
  const lum = new Float32Array(NX * NY).fill(-1), dep = new Float32Array(NX * NY).fill(99), mat = new Uint8Array(NX * NY);
  const c = cos(yaw), s = sin(yaw), L = [-.5, .4, -.77], e = .004;
  for (let j = 0; j < NY; j++) {
    const v = (HIGH - (j + .5) * (HIGH - LOW) / NY - EYE) / DIST;
    for (let i = 0; i < NX; i++) {
      const u = ((i + .5) / NX - .5) * WIDE / DIST, len = hypot(u, v, 1);
      let t = DIST - 3, d = 1, n = 0, x, y, z;
      for (; n < 70 && t < DIST + 3; n++) {
        const a = u * t, b = t - DIST; x = a * c + b * s; z = b * c - a * s; y = EYE + v * t;
        d = world(x, y, z); if (d < .002) break; t += d / len * .9;
      }
      if (d > .02) continue;
      world(x, y, z); const k = kind;
      let nx = world(x + e, y, z) - world(x - e, y, z), ny = world(x, y + e, z) - world(x, y - e, z), nz = world(x, y, z + e) - world(x, y, z - e);
      const m = hypot(nx, ny, nz) || 1; nx /= m; ny /= m; nz /= m;
      // The light comes from beside the viewer
      const vx = nx * c - nz * s, vz = nx * s + nz * c, lit = max(0, vx * L[0] + ny * L[1] + vz * L[2]);
      const q = j * NX + i; dep[q] = t; mat[q] = k + 1;
      // Three flat tones: lit, plain and shaded
      const tone = lit > .72 ? 2 : lit > .38 ? 1 : 0;
      lum[q] = k === 4 ? .12 : k === 3 ? (dark ? 1 : .84) : k === 2 ? (dark ? .3 : 0) : k ? [.18, .38, .55][tone] : (dark ? [.2, .36, .5] : [.45, .72, .9])[tone];
    }
    if (j % 3 === 2) yield;
  }
  const out = ['', ''], six = new Array(6);
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const has = [0, 0]; let any = 0;
      for (let k = 0; k < 6; k++) {
        const j = y * 3 + (k >> 1), i = x * 2 + (k & 1), q = j * NX + i; let I = 0;
        if (lum[q] >= 0) {
          any++; has[[1, 0, 0, 0, 1][mat[q] - 1]]++;
          // Darken where something nearer passes in front, to cut the shapes out
          let edge = 0; for (const o of [i ? q - 1 : q, i < NX - 1 ? q + 1 : q, j ? q - NX : q]) if (dep[q] - dep[o] > .16) edge = 1;
          const l = edge ? 0 : lum[q]; I = dark ? .07 + l * .95 : l ? .95 - .74 * l : .95;
        }
        six[k] = I;
      }
      const ch = any ? ascii.pick(six) : ' ', top = has.indexOf(max(...has));
      for (let l = 0; l < 2; l++) out[l] += l === top ? ch : ' ';
    }
    for (let l = 0; l < 2; l++) out[l] += '\n';
  }
  return out;
}
function fit() { const w = host.clientWidth; if (w) for (const p of host.children) p.style.fontSize = w / COLS / .6 + 'px'; }
// Drawn once, from a fixed angle, and again only if the light or dark theme changes
function work() {
  if (!(host.clientWidth > 0 && !document.hidden && window.ascii?.ready())) return setTimeout(work, 250);
  fit();
  if (theme !== ascii.dark()) { theme = ascii.dark(); job = shoot(ANGLE, theme); }
  if (!job) return setTimeout(work, 250);
  // Work in short slices so the page never stalls
  const until = performance.now() + 40;
  while (performance.now() < until) { const r = job.next(); if (r.done) { r.value.forEach((t, i) => host.children[i].textContent = t); job = null; break; } }
  setTimeout(work, 4);
}
work();
addEventListener('resize', fit);
}
