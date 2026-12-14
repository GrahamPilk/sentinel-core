// Builds the Sentinel logo SVGs and the PNG job list from planet.js.
// Usage (repo root): node brand/logo/tools/build.js brand/logo
const fs = require('fs');
const path = require('path');
const { SETTINGS, POSE, model, svgInner, r3 } = require('./planet.js');

const OUT = process.argv[2] || 'brand/logo';
const WORD = JSON.parse(fs.readFileSync(path.join(__dirname, 'wordmark.json'), 'utf8'));
const BG = '#0a0a0b', FG = '#ececee';
const X = 'xmlns="http://www.w3.org/2000/svg"';
const head = (vb) => `<svg ${X} viewBox="${vb.map(r3).join(' ')}" role="img" aria-label="Sentinel"><title>Sentinel</title>`;
const mk = (tier) => model(SETTINGS, tier, POSE.spin, POSE.moonA);

// The mark on a transparent background, cropped to the planet and ring.
function mark(tier, fg) {
  const M = mk(tier), [x, y, w, h] = M.box, p = 0.04, vb = [x - p, y - p, w + 2 * p, h + 2 * p];
  return { svg: `${head(vb)}${svgInner(M, fg)}</svg>\n`, ratio: vb[2] / vb[3] };
}
// The mark centred on a 64-unit square tile, fitted to `fit` units.
function tile(tier, fg, bg, fit, rx) {
  const M = mk(tier), [x, y, w, h] = M.box, s = Math.min(fit / w, fit / h);
  const rect = `<rect width="64" height="64"${rx ? ` rx="${rx}"` : ''} fill="${bg}"/>`;
  return `${head([0, 0, 64, 64])}${rect}<g transform="translate(${r3(32 - s * (x + w / 2))} ${r3(32 - s * (y + h / 2))}) scale(${r3(s)})">${svgInner(M, fg)}</g></svg>\n`;
}
// Mark + "Sentinel". Cap height is 40% of the mark's height.
function wordmark(fg) {
  const M = mk('icon'), [x, y, w, h] = M.box, c = h * 0.4, s = c / 100, gap = h * 0.22, base = y + h / 2 + c / 2;
  const tw = w + gap + WORD.adv * s;
  const word = `<path fill="${fg}" d="${WORD.d}"/><circle cx="${WORD.dot.cx}" cy="${WORD.dot.cy}" r="${WORD.dot.r}" fill="${fg}"/>`;
  return { svg: `${head([x, y, tw, h])}${svgInner(M, fg)}<g transform="translate(${r3(x + w + gap)} ${r3(base)}) scale(${r3(s)})">${word}</g></svg>\n`, ratio: tw / h };
}

const files = {};
const ratios = {};
for (const [name, tier] of [['sentinel-mark', 'full'], ['sentinel-mark-icon', 'icon'], ['sentinel-mark-small', 'small']]) {
  const light = mark(tier, FG), dark = mark(tier, BG);
  files[`${name}.svg`] = light.svg;
  files[`${name}-dark.svg`] = dark.svg;
  ratios[name] = light.ratio;
}
const wl = wordmark(FG);
files['sentinel-wordmark.svg'] = wl.svg;
files['sentinel-wordmark-dark.svg'] = wordmark(BG).svg;
files['sentinel-app-icon.svg'] = tile('icon', FG, BG, 56);
files['favicon.svg'] = tile('small', FG, BG, 58, 14);
for (const [n, c] of Object.entries(files)) fs.writeFileSync(path.join(OUT, n), c);

const L = OUT.replace(/\/$/, '');
const job = (src, out, w, h, opaque) => ({ src: `${L}/${src}`, out: `${L}/png/${out}`, w, h: Math.round(h), ...(opaque ? { opaque: true } : {}) });
const jobs = [
  job('sentinel-app-icon.svg', 'app-icon-1024.png', 1024, 1024, true),
  job('sentinel-app-icon.svg', 'apple-touch-icon.png', 180, 180, true),
  job('sentinel-app-icon.svg', 'icon-512.png', 512, 512, true),
  job('sentinel-app-icon.svg', 'icon-192.png', 192, 192, true),
  job('favicon.svg', 'favicon-48.png', 48, 48),
  job('favicon.svg', 'favicon-32.png', 32, 32),
  job('favicon.svg', 'favicon-16.png', 16, 16),
  job('sentinel-mark.svg', 'mark-1200.png', 1200, 1200 / ratios['sentinel-mark']),
  job('sentinel-mark-dark.svg', 'mark-dark-1200.png', 1200, 1200 / ratios['sentinel-mark']),
  job('sentinel-wordmark.svg', 'wordmark-1200.png', 1200, 1200 / wl.ratio),
  job('sentinel-wordmark-dark.svg', 'wordmark-dark-1200.png', 1200, 1200 / wl.ratio),
];
fs.writeFileSync(path.join(__dirname, 'jobs.json'), JSON.stringify(jobs, null, 2) + '\n');
console.log(Object.keys(files).join('\n'));
