// Sightline test: no clear line of sight between rooms that must not see each other.
// Run: node map/tests/sightlines.js   (exit code 1 if any clear line is found)
const M = require('../map-data.js'); const G = M.build();
const PAIRS = [['R5', 'R6']]; // Cinema <-> Graveyard (add more pairs here)
const walls = G.pieces.filter(p => p.type === 'wall');
const cross = (a, b, c, d) => {
  const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0];
  if (Math.abs(den) < 1e-12) return null;
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? t : null;
};
const eyes = id => {
  const s = G.spaces.find(x => x.id === id), xs = s.poly.map(p => p[0]), ys = s.poly.map(p => p[1]), out = [];
  for (let y = Math.min(...ys) + 1; y < Math.max(...ys); y += 2) for (let x = Math.min(...xs) + 1; x < Math.max(...xs); x += 2)
    if (M.inPoly([x, y], s.poly)) out.push([x, y, G.floorAt(s, [x, y]) + 1.7]);
  return out;
};
let bad = 0;
PAIRS.forEach(([A, B]) => {
  let n = 0, clear = 0;
  for (const a of eyes(A)) for (const b of eyes(B)) {
    n++;
    if (!walls.some(p => { const t = cross(a, b, p.p0, p.p1); if (t === null) return false; const z = a[2] + (b[2] - a[2]) * t; return z >= p.z0 && z <= p.z1; })) clear++;
  }
  console.log(`${A} -> ${B}: ${clear} clear of ${n}`);
  bad += clear;
});
process.exit(bad ? 1 : 0);
