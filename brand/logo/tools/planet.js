// The Sentinel planet: a sphere of points with uneven spacing, joined by lines,
// with a dotted ring and a magenta moon. Pure functions, no dependencies.
// Units: the planet's radius is 1. Screen x goes right, y goes down, z points at the viewer.

const TAU = Math.PI * 2;
const ACCENT = '#f71c68';
const CAMERA = 9; // camera distance in planet radii (gentle perspective)
const LIMB = CAMERA / Math.sqrt(CAMERA * CAMERA - 1); // projected radius of the planet's outline

// The settings Graham picked on 2026-12-13.
const SETTINGS = { ring: 'single', n: 220, mix: 30, tilt: 25, roll: 19, moon: true };
const POSE = { spin: 3.4, moonA: 0.4 }; // planet turn and moon position for still images

// Detail levels. dr: dot radius, lw: line width, lo: line opacity, halo: share of dots with a halo,
// rm: ring point count, rdr: ring dot radius, mr: moon radius, xray: far-side strength.
const TIERS = {
  full: { dr: 0.021, lw: 0.0075, lo: 0.36, halo: 0.12, rm: { band: 84, single: 110 }, rdr: 0.017, mr: 0.08, xray: 0.22, limb: 0.09 },
  icon: { dr: 0.085, lw: 0.042, lo: 0.6, halo: 0, rm: { band: 26, single: 34 }, rdr: 0.07, mr: 0.15, nmax: 90, xray: 0, limb: 0 },
  small: { mr: 0.22, rw: { band: 0.22, single: 0.13 }, ew: 0.065, en: 40 },
};
const RINGS = { band: [1.42, 1.86], single: [1.7, 1.7] };

const clamp = (v) => Math.max(0, Math.min(1, v));
const smooth = (t) => t * t * (3 - 2 * t);
const r3 = (n) => Math.round(n * 1000) / 1000;

// Seeded value noise: marks out continents (dense points) and oceans (sparse points).
function hash3(x, y, z) {
  let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  n ^= n >>> 16;
  return (n >>> 0) / 4294967296;
}
function valueNoise(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const a = smooth(x - xi), b = smooth(y - yi), c = smooth(z - zi);
  const lerp = (p, q, t) => p + (q - p) * t;
  const h = (i, j, k) => hash3(xi + i, yi + j, zi + k);
  return lerp(
    lerp(lerp(h(0, 0, 0), h(1, 0, 0), a), lerp(h(0, 1, 0), h(1, 1, 0), a), b),
    lerp(lerp(h(0, 0, 1), h(1, 0, 1), a), lerp(h(0, 1, 1), h(1, 1, 1), a), b),
    c,
  );
}
function fbm(p) {
  let sum = 0, amp = 0.5, f = 1.6;
  for (let o = 0; o < 4; o++) {
    sum += amp * valueNoise(p[0] * f + 11.3, p[1] * f + 5.1, p[2] * f + 7.7);
    f *= 2.03;
    amp *= 0.5;
  }
  return sum / 0.9375;
}
const landAt = (p) => smooth(clamp((fbm(p) - 0.5) / 0.1)); // about 34% of the sphere is land

function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (i) => { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };

// Points by dart throwing with a spacing that grows over the oceans, then each point is
// joined to its 2 nearest neighbours plus up to 3 more that are close.
const nets = new Map();
function network(n, mix) {
  const key = `${n}|${mix}`;
  if (nets.has(key)) return nets.get(key);
  const rand = rng(20261213);
  const ratio = 1 + (1.7 * mix) / 100;
  const landShare = 0.34;
  const rmin = Math.sqrt((4 * Math.PI * (landShare + (1 - landShare) / (ratio * ratio))) / (1.85 * n));
  const pts = [], radii = [], land = [];
  for (let t = 0; t < n * 45; t++) {
    const u = rand() * 2 - 1, th = rand() * TAU, s = Math.sqrt(1 - u * u);
    const q = [s * Math.cos(th), u, s * Math.sin(th)];
    const l = landAt(q), r = rmin * (1 + (ratio - 1) * (1 - l));
    let ok = true;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], m = (r + radii[i]) / 2;
      if ((q[0] - a[0]) ** 2 + (q[1] - a[1]) ** 2 + (q[2] - a[2]) ** 2 < m * m) { ok = false; break; }
    }
    if (ok) { pts.push(q); radii.push(r); land.push(l); }
  }
  const seen = new Set(), edges = [];
  for (let i = 0; i < pts.length; i++) {
    const d = [];
    for (let j = 0; j < pts.length; j++) if (j !== i) d.push([(pts[i][0] - pts[j][0]) ** 2 + (pts[i][1] - pts[j][1]) ** 2 + (pts[i][2] - pts[j][2]) ** 2, j]);
    d.sort((a, b) => a[0] - b[0]);
    for (let q = 0; q < Math.min(5, d.length); q++) {
      const j = d[q][1], lim = (1.7 * (radii[i] + radii[j])) / 2;
      if (q >= 2 && d[q][0] > lim * lim) continue;
      const k = i < j ? i * 1e4 + j : j * 1e4 + i;
      if (!seen.has(k)) { seen.add(k); edges.push([i, j]); }
    }
  }
  const net = { pts, edges, land };
  nets.set(key, net);
  return net;
}

const LIGHT = (() => { const v = [-0.42, -0.62, 0.66], m = Math.hypot(...v); return v.map((x) => x / m); })();

// Builds the drawable model: layers of lines and dots, the ring cut-out and the moon.
function model(o, tierName, spin, moonA) {
  const T = TIERS[tierName];
  const ax = (o.tilt * Math.PI) / 180, az = (o.roll * Math.PI) / 180;
  const ca = Math.cos(ax), sa = Math.sin(ax), cz = Math.cos(az), sz = Math.sin(az);
  const project = (p, sp) => {
    let [x, y, z] = p;
    if (sp) { const c = Math.cos(sp), s = Math.sin(sp); [x, z] = [x * c + z * s, -x * s + z * c]; }
    [y, z] = [y * ca - z * sa, y * sa + z * ca];
    [x, y] = [x * cz - y * sz, x * sz + y * cz];
    const k = CAMERA / (CAMERA - z);
    return [x * k, -y * k, z, k];
  };
  const layer = () => ({ lines: [], dots: [], lw: T.lw || 0 });
  const M = { tier: tierName, back: layer(), pback: layer(), planet: layer(), front: layer(), cut: null, moon: null, limb: 0, disc: 0, etch: null, count: 0 };
  const hasRing = o.ring !== 'none';
  const RR = RINGS[o.ring] || [1.7, 1.7];
  const orbit = hasRing ? RR[1] : 1.6;

  const xs = [-LIMB - 0.05, LIMB + 0.05], ys = [...xs];
  for (let i = 0; i < 72; i++) {
    const ext = hasRing ? RR[1] + 0.1 : o.moon ? orbit + T.mr : 0;
    if (!ext) break;
    const t = (TAU * i) / 72, q = project([Math.cos(t) * ext, 0, Math.sin(t) * ext]);
    xs.push(q[0]); ys.push(q[1]);
  }
  const bx = Math.min(...xs), by = Math.min(...ys);
  M.box = [bx, by, Math.max(...xs) - bx, Math.max(...ys) - by];

  // Where the ring passes in front, the planet is cut away so the ring reads cleanly.
  if (hasRing) {
    const pad = tierName === 'small' ? T.rw[o.ring] / 2 + 0.09 : 0.12, ri = RR[0] - pad, ro = RR[1] + pad, c = [];
    for (let i = 0; i <= 48; i++) { const t = (Math.PI * i) / 48, q = project([Math.cos(t) * ro, 0, Math.sin(t) * ro]); c.push([q[0], q[1]]); }
    for (let i = 48; i >= 0; i--) { const t = (Math.PI * i) / 48, q = project([Math.cos(t) * ri, 0, Math.sin(t) * ri]); c.push([q[0], q[1]]); }
    M.cut = c;
  }

  if (tierName === 'small') {
    // Solid planet with the network etched in, and a solid ring.
    M.disc = LIMB;
    M.etch = [];
    const { pts, edges } = network(T.en, o.mix), Q = pts.map((v) => project(v, spin));
    for (const [i, j] of edges) if (Q[i][2] > 0.12 && Q[j][2] > 0.12) M.etch.push([Q[i][0], Q[i][1], Q[j][0], Q[j][1]]);
    if (hasRing) {
      const rr = (RR[0] + RR[1]) / 2;
      M.back.lw = M.front.lw = T.rw[o.ring];
      for (let i = 0; i < 96; i++) {
        const t0 = (TAU * i) / 96, t1 = (TAU * (i + 1)) / 96;
        const a = project([Math.cos(t0) * rr, 0, Math.sin(t0) * rr]), b = project([Math.cos(t1) * rr, 0, Math.sin(t1) * rr]);
        (Math.sin((t0 + t1) / 2) > 0 ? M.front : M.back).lines.push([a[0], a[1], b[0], b[1], 1]);
      }
    }
  } else {
    const { pts, edges, land } = network(Math.min(o.n, T.nmax || 1e9), o.mix);
    M.count = pts.length;
    const Q = pts.map((v) => project(v, spin));
    const info = Q.map((q, i) => {
      const z = q[2], l = land[i];
      const lit = Math.max(0, (q[0] / q[3]) * LIGHT[0] + (q[1] / q[3]) * LIGHT[1] + z * LIGHT[2]);
      const far = T.xray * (0.45 + 0.55 * (1 + Math.min(z, 0))), near = 0.3 + 0.7 * lit;
      return { z, l, o: (far + (near - far) * clamp((z + 0.06) / 0.46)) * (0.68 + 0.32 * l) };
    });
    for (const [i, j] of edges) {
      const a = info[i], b = info[j], op = T.lo * Math.min(a.o, b.o) * 1.15;
      if (op < 0.012) continue;
      ((a.z + b.z) / 2 >= -0.06 ? M.planet : M.pback).lines.push([Q[i][0], Q[i][1], Q[j][0], Q[j][1], op]);
    }
    Q.forEach((q, i) => {
      const d = info[i];
      if (d.o < 0.02) return;
      const front = d.z >= -0.06;
      const r = T.dr * q[3] * (0.75 + 0.25 * Math.max(0, d.z)) * (0.8 + 0.35 * d.l) * (front ? 1 : 0.8);
      (front ? M.planet : M.pback).dots.push([q[0], q[1], r, d.o, T.halo && d.z > 0.25 && pick(i) < T.halo * (0.4 + 1.3 * d.l)]);
    });
    if (T.limb) M.limb = LIMB;
    if (hasRing) {
      const P = [], E = [], m = T.rm[o.ring];
      if (o.ring === 'band') {
        for (let i = 0; i < m; i++) {
          const a = (TAU * i) / m, b = (TAU * (i + 0.5)) / m;
          P.push([Math.cos(a) * RR[0], 0, Math.sin(a) * RR[0]], [Math.cos(b) * RR[1], 0, Math.sin(b) * RR[1]]);
        }
        for (let i = 0; i < m; i++) { const I = 2 * i, O = I + 1, In = 2 * ((i + 1) % m); E.push([I, In], [O, In + 1], [I, O], [O, In]); }
      } else {
        for (let i = 0; i < m; i++) { const a = (TAU * i) / m; P.push([Math.cos(a) * RR[0], 0, Math.sin(a) * RR[0]]); E.push([i, (i + 1) % m]); }
      }
      const q = P.map((v) => project(v, 0));
      const inside = q.map((v) => v[2] < 0 && Math.hypot(v[0], v[1]) < LIMB + 0.02);
      const hidden = inside.map((v) => v && !T.xray);
      for (const [i, j] of E) {
        if (hidden[i] || hidden[j]) continue;
        const front = q[i][2] + q[j][2] >= 0;
        (front ? M.front : M.back).lines.push([q[i][0], q[i][1], q[j][0], q[j][1], T.lo * 1.1 * (front ? 1 : inside[i] || inside[j] ? 0.14 : 0.5)]);
      }
      q.forEach((v, i) => {
        if (hidden[i]) return;
        const front = v[2] >= 0;
        (front ? M.front : M.back).dots.push([v[0], v[1], T.rdr * v[3], front ? 0.95 : inside[i] ? 0.12 : 0.45, 0]);
      });
    }
  }
  if (o.moon) {
    const q = project([Math.cos(moonA) * orbit, 0, Math.sin(moonA) * orbit]);
    const behind = q[2] < 0 && Math.hypot(q[0], q[1]) < LIMB + T.mr * 0.6;
    if (!behind || T.xray) M.moon = [q[0], q[1], T.mr * q[3], q[2] >= 0, behind ? 0.3 : 1];
  }
  return M;
}

// SVG markup for a model, in planet units. Each call gets its own mask id.
let maskId = 0;
function svgInner(M, fg) {
  const seg = (l) => `M${r3(l[0])} ${r3(l[1])}L${r3(l[2])} ${r3(l[3])}`;
  const layer = (L) => {
    let s = '';
    const byOpacity = {};
    for (const l of L.lines) { const k = Math.round(l[4] * 40) / 40; if (k > 0) (byOpacity[k] = byOpacity[k] || []).push(seg(l)); }
    for (const k in byOpacity) s += `<path fill="none" stroke="${fg}" stroke-opacity="${k}" stroke-width="${r3(L.lw)}" stroke-linecap="round" d="${byOpacity[k].join('')}"/>`;
    for (const d of L.dots) if (d[4]) s += `<circle cx="${r3(d[0])}" cy="${r3(d[1])}" r="${r3(d[2] * 2.8)}" fill="${fg}" fill-opacity="0.16"/>`;
    for (const d of L.dots) s += `<circle cx="${r3(d[0])}" cy="${r3(d[1])}" r="${r3(d[2])}" fill="${fg}"${d[3] < 0.99 ? ` fill-opacity="${Math.round(d[3] * 100) / 100}"` : ''}/>`;
    return s;
  };
  const moon = (front) => (M.moon && M.moon[3] === front ? `<circle cx="${r3(M.moon[0])}" cy="${r3(M.moon[1])}" r="${r3(M.moon[2])}" fill="${ACCENT}"${M.moon[4] < 1 ? ` fill-opacity="${M.moon[4]}"` : ''}/>` : '');
  const planet =
    (M.disc ? `<circle r="${r3(M.disc)}" fill="${fg}"/>` : '') +
    layer(M.pback) +
    (M.limb ? `<circle r="${r3(M.limb)}" fill="none" stroke="${fg}" stroke-opacity="${TIERS.full.limb}" stroke-width="${r3(TIERS.full.lw)}"/>` : '') +
    layer(M.planet);
  let s = moon(false) + layer(M.back);
  const etched = M.etch && M.etch.length;
  if (M.cut || etched) {
    const id = `sentinel-cut-${++maskId}`, [x, y, w, h] = M.box, area = `x="${r3(x - 1)}" y="${r3(y - 1)}" width="${r3(w + 2)}" height="${r3(h + 2)}"`;
    s += `<mask id="${id}" maskUnits="userSpaceOnUse" ${area}><rect ${area} fill="#fff"/>` +
      (etched ? `<path fill="none" stroke="#000" stroke-width="${TIERS.small.ew}" stroke-linecap="round" d="${M.etch.map(seg).join('')}"/>` : '') +
      (M.cut ? `<polygon fill="#000" points="${M.cut.map((p) => `${r3(p[0])},${r3(p[1])}`).join(' ')}"/>` : '') +
      `</mask><g mask="url(#${id})">${planet}</g>`;
  } else s += planet;
  return s + layer(M.front) + moon(true);
}

module.exports = { ACCENT, SETTINGS, POSE, TIERS, model, svgInner, r3 };
