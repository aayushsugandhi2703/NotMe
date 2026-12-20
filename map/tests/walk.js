// Walk tests: a simulated player (same collision rules as map-3d.html) walks set routes.
// Run: node map/tests/walk.js   (exit code 1 if any route gets stuck)
const M = require('../map-data.js'); const G = M.build();
let failed = 0;
const RADIUS = 0.35, STEP = 0.45;
const segD = (px, pz, a, b) => { const dx = b[0]-a[0], dz = b[1]-a[1], L2 = dx*dx+dz*dz; const t = L2 ? Math.max(0, Math.min(1, ((px-a[0])*dx+(pz-a[1])*dz)/L2)) : 0; return Math.hypot(px-a[0]-dx*t, pz-a[1]-dz*t); };
const blocked = (x, z, feet) => { for (const c of G.colliders) { if (c.z1 !== undefined && (c.z1 < feet+0.3 || c.z0 > feet+1.8)) continue; if (segD(x, z, c.a, c.b) < c.r+RADIUS) return true; } const s = G.spaceAt([x, z], feet); if (!s) return true; return Math.abs(G.floorAt(s, [x, z]) - feet) > STEP; };
function walk(name, pts, f0) {
  let p = { x: pts[0][0], z: pts[0][1], feet: f0 ?? G.floorAt(G.spaceAt(pts[0]), pts[0]) };
  for (const w of pts.slice(1)) {
    for (let i = 0; i < 2000; i++) {
      const dx = w[0]-p.x, dz = w[1]-p.z, d = Math.hypot(dx, dz); if (d < 0.15) break;
      const sx = dx/d*0.1, sz = dz/d*0.1; let moved = false;
      if (!blocked(p.x+sx, p.z, p.feet)) { p.x += sx; moved = true; }
      if (!blocked(p.x, p.z+sz, p.feet)) { p.z += sz; moved = true; }
      const s = G.spaceAt([p.x, p.z], p.feet); if (s) p.feet = G.floorAt(s, [p.x, p.z]);
      if (!moved) { failed++; console.log(name, 'STUCK at', p.x.toFixed(2), p.z.toFixed(2), 'feet', p.feet.toFixed(2), 'going to', w); return; }
    }
  }
  console.log(name, 'OK, ends in', G.spaceAt([p.x, p.z], p.feet).name, 'feet', p.feet.toFixed(2));
}
const IN = G.spaces.find(s => s.id === 'SRI').path, OUT = G.spaces.find(s => s.id === 'SRO').path;
walk('in ramp', [[22, 48], ...IN.slice(1), [28, 62], [30, 68]]);
walk('out ramp', [[36, 68], [37, 64], ...OUT.slice().reverse(), [43, 48]]);
walk('graveyard', [[49, 27], [53, 29.3], [56, 32.7], [62.5, 32.7], [62.5, 18], [56, 21.5]]);
walk('stair west arm', [[32, 38], [32, 37.5], [32, 30], [32, 27], [27, 27], [22.5, 27], [22.5, 23.5], [30, 23.5], [32, 20]]);
walk('stair east arm', [[32, 38], [32, 37.5], [32, 30], [32, 27], [37, 27], [41.5, 27], [41.5, 23.5], [34, 23.5], [32, 20]]);
walk('lobby to cinema', [[32, 18], [24, 18], [20, 18], [18, 16], [12, 16], [9, 24]], 6);
walk('walkway to pool', [[38, 18], [41, 20], [45.15, 24.15], [45.15, 46], [50, 46], [55, 46]], 6);

if (G.errors.length) { console.log('layout errors:', G.errors); failed++; }
process.exit(failed ? 1 : 0);
