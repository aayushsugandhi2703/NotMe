// Sightline test: no clear line of sight between rooms that must not see each other.
// Run: node map/tests/sightlines.js   (exit code 1 if any clear line is found)
const M = require('../map-data.js');
const G = M.build();
let failed = 0;

// 3. sightlines: no clear line between rooms that must not see each other
const walls = G.pieces.filter(p => p.type === 'wall');
const slabs = G.slabs.filter(s => !s.part.startsWith('Tier') && s.part !== 'Water');
// a line is blocked by a floor or ceiling slab if it crosses the slab's height inside its outline
const bySlab = (a, b) => slabs.some(s => [s.z0, s.z1].some(z => { if ((a[2] - z) * (b[2] - z) >= 0) return false; const t = (z - a[2]) / (b[2] - a[2]); return M.inPoly([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], s.poly); }));
const xcross = (a, b, c, d) => {
  const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0];
  if (Math.abs(den) < 1e-12) return null;
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
  return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? t : null;
};
const eyes = id => {
  const s = G.byId[id], xs = s.poly.map(p => p[0]), ys = s.poly.map(p => p[1]), out = [];
  for (let y = Math.min(...ys) + 1; y < Math.max(...ys); y += 2) for (let x = Math.min(...xs) + 1; x < Math.max(...xs); x += 2)
    if (M.inPoly([x, y], s.poly)) out.push([x, y, G.floorAt(s, [x, y]) + 1.7]);
  return out;
};
[['GAR', 'BOIL'], ['ENTRY', 'GALL']].forEach(([A, B]) => {
  let n = 0, clear = 0;
  for (const a of eyes(A)) for (const b of eyes(B)) {
    n++;
    if (!bySlab(a, b) && !walls.some(p => { const t = xcross(a, b, p.p0, p.p1); if (t === null) return false; const z = a[2] + (b[2] - a[2]) * t; return z >= p.z0 && z <= p.z1; })) clear++;
  }
  if (clear) failed++;
  console.log(`sightline ${G.byId[A].name} -> ${G.byId[B].name}: ${clear ? 'FAIL, ' + clear + ' clear lines' : 'OK'} (${n} checked)`);
});

console.log(failed ? `\n${failed} problem(s)` : '\nAll checks pass');
process.exit(failed ? 1 : 0);
