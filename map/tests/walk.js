// Layout rules and walk tests: a simulated player (same rules as map-3d.html) walks set routes.
// Run: node map/tests/walk.js   (exit code 1 if anything fails)
const M = require('../map-data.js');
const G = M.build();
let failed = 0;

// 1. layout rules (build() checks: overlaps, doors, reach, machines, terrace entrances, cinema doors, nothing floats)
if (G.errors.length) { failed++; console.log('Layout problems:\n- ' + G.errors.join('\n- ')); }
else console.log('Layout rules: OK (no overlaps, doors on walls, all spaces reachable, 10 machines, 2 terrace entrances, cinema side doors, nothing floats)');

// 2. walk routes: a simulated player (same rules as the 3D page) walks set routes
const RADIUS = 0.35, STEP = 0.45;
const segD = (px, pz, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz; const t = L2 ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / L2)) : 0; return Math.hypot(px - a[0] - dx * t, pz - a[1] - dz * t); };
const blocked = (x, z, feet) => {
  for (const c of G.colliders) { if (c.z1 < feet + 0.3 || c.z0 > feet + 1.8) continue; if (segD(x, z, c.a, c.b) < c.r + RADIUS) return true; }
  const s = G.spaceAt([x, z], feet);
  return !s || Math.abs(G.floorAt(s, [x, z]) - feet) > STEP;
};
function walk(name, pts, expectStuck) {
  const s0 = G.spaceAt(pts[0], 0.0);
  let p = { x: pts[0][0], z: pts[0][1], feet: pts[0][2] ?? G.floorAt(s0, pts[0]) };
  for (const w of pts.slice(1)) {
    for (let i = 0; i < 3000; i++) {
      const dx = w[0] - p.x, dz = w[1] - p.z, d = Math.hypot(dx, dz); if (d < 0.15) break;
      const sx = dx / d * 0.1, sz = dz / d * 0.1; let moved = false;
      if (Math.abs(sx) > 1e-6 && !blocked(p.x + sx, p.z, p.feet)) { p.x += sx; moved = true; }
      if (Math.abs(sz) > 1e-6 && !blocked(p.x, p.z + sz, p.feet)) { p.z += sz; moved = true; }
      const s = G.spaceAt([p.x, p.z], p.feet); if (s) p.feet = G.floorAt(s, [p.x, p.z]);
      if (!moved) {
        if (expectStuck) { console.log(`${name}: OK, blocked as planned at (${p.x.toFixed(1)}, ${p.z.toFixed(1)})`); return; }
        failed++; console.log(`${name}: STUCK at (${p.x.toFixed(2)}, ${p.z.toFixed(2)}) feet ${p.feet.toFixed(2)}, going to ${w}`); return;
      }
    }
  }
  if (expectStuck) { failed++; console.log(`${name}: should be blocked but got through`); return; }
  console.log(`${name}: OK, ends in ${G.spaceAt([p.x, p.z], p.feet).name} at ${p.feet.toFixed(1)} m`);
}
walk('porch -> front door -> west curved flight -> upper hall -> west passage -> terrace stair 1 -> helipad',
  [[36, 42], [36, 35], [34, 16], [33.5, 14], [33.5, 11.5], [33.08, 9.4], [31.89, 7.61], [30.1, 6.42], [28, 6], [27, 6], [25, 6], [24, 18.5], [15, 18.5], [3.5, 20], [3.5, 22], [3.5, 31], [3.5, 33], [6.5, 33], [6.5, 20], [14, 12], [26, 12]]);
walk('porch -> front door -> east curved flight -> upper hall -> east passage -> terrace stair 2 -> terrace',
  [[36, 42], [36, 35], [38, 16], [38.5, 14], [38.5, 11.5], [38.92, 9.4], [40.11, 7.61], [41.9, 6.42], [44, 6], [45, 6], [47, 6], [48, 18.5], [57, 18.5], [68.5, 20], [68.5, 22], [68.5, 31], [68.5, 33], [65.5, 33], [65.5, 20], [58, 12], [48, 12]]);
walk('front door -> west curved stair down -> basement hall -> reactor hall',
  [[36, 42], [36, 35], [25.5, 27], [25.5, 25.5], [25.5, 25], [25.92, 22.9], [27.11, 21.11], [28.9, 19.92], [31, 19.5], [32, 19.5], [35, 19.5], [36, 14], [36, 11], [33, 10]]);
walk('front door -> east curved stair down -> basement hall -> boiler room',
  [[36, 42], [36, 35], [46.5, 27], [46.5, 25.5], [46.5, 25], [46.08, 22.9], [44.89, 21.11], [43.1, 19.92], [41, 19.5], [40, 19.5], [37, 19.5], [37, 15], [41, 15], [45.5, 15]]);
walk('laundry chute landing (one way from the upper hall) -> out of the boiler room', [[47, 15, -5.5], [44, 15], [41, 15], [37, 15], [36, 19]]);
walk('basement hall -> electrical shaft', [[35, 22, -5.5], [35, 15], [31, 15], [27, 14]]);
walk('basement -> cinema lower door -> up the seats -> cinema upper door -> west passage',
  [[35, 28, -5.5], [26, 28], [23, 28], [23, 18.5], [19, 18.5], [19, 16.5], [19, 14], [19, 9], [5, 9], [4.5, 13], [4.5, 16.5], [4.5, 18.5]]);
walk('basement passage -> garage', [[10, 18.5, -5.5], [12, 19.5], [12, 22.5], [12, 30]]);
walk('garage -> stair up to the yard', [[12, 30, -5.5], [16, 32], [16, 35], [16, 43], [16, 47]]);
walk('garage shutter is half closed (must block)', [[6, 27.5, -5.5], [2.5, 27.5], [-5, 27.5]], true);
walk('yard -> garage ramp down to the shutter', [[-14, 27.5], [-7, 27.5], [1, 27.5]]);
walk('hall -> discussion room, west passage', [[24, 30], [23, 28], [21, 28], [16, 28], [21, 28], [23, 28], [23, 18.5], [21, 18.5], [14, 18.5], [14, 22]]);
walk('hall -> vault, east passage -> kitchen', [[48, 9], [51, 9], [55, 12], [54, 15], [54, 18.5], [58, 18.5], [58, 22.5]]);
walk('upper hall -> pool, security, gallery room, comms, lounge',
  [[25, 8, 6.5], [21, 8], [18, 8], [21, 8], [25, 8], [25, 28], [21, 28], [18, 28], [21, 28], [25, 28], [25, 32], [30, 32], [36, 31], [42, 32], [46, 32], [46, 8], [51, 8], [54, 8], [51, 8], [46, 8], [46, 28], [51, 28], [54, 28]]);
walk('courtyard -> campfire -> outside machine', [[36, 46], [36, 55], [27, 64], [18, 62], [15, 59], [14, 52], [-16, 52], [-16, 40], [-19, 40]]);
walk('hall -> back door -> yard', [[24, 4], [24, 1], [24, -3], [24, -11]]);

// 3. double doors: every doorway (not gaps or the shutter) is a double door with 2 leaves that do not block it
{
  const doors = M.MAP.openings.filter(o => o.type !== 'gap' && o.type !== 'shutter');
  const notDouble = doors.filter(o => o.type !== 'double');
  const leaves = G.meshes.filter(m => m.name.startsWith('DoorLeaf_')).length;
  if (notDouble.length || leaves !== doors.length * 2) { failed++; console.log(`Double doors: ${notDouble.length} not double, ${leaves} leaves for ${doors.length} doorways`); }
  else console.log(`Double doors: OK (${doors.length} doorways, ${leaves} leaves)`);
}

// 4. chain spots: 9 of them, none on the terrace, and a player can stand in front of each one (not blocked by props)
{
  const cs = M.MAP.chainSpots || [], bad = [];
  if (cs.length !== 9) bad.push(`expected 9 chain spots, found ${cs.length}`);
  cs.forEach(c => {
    const inward = { N: [0, 0.5], S: [0, -0.5], E: [-0.5, 0], W: [0.5, 0] }[c.wall];
    const x = c.at[0] + inward[0], z = c.at[1] + inward[1];
    const feet = c.room === 'OUT' ? 0 : G.floorAt(G.byId[c.room], c.at);
    if (c.room !== 'OUT' && G.byId[c.room].levels[0] === 2) bad.push(`${c.room}: chain spot on the terrace`);
    if (c.room !== 'OUT' && blocked(x, z, feet)) bad.push(`${c.room} (${c.at}): a player cannot stand at the chain spot`);
  });
  if (bad.length) { failed++; console.log('Chain spots:\n- ' + bad.join('\n- ')); }
  else console.log(`Chain spots: OK (${cs.length}, none on the terrace, all free to stand at)`);
}

console.log(failed ? `\n${failed} problem(s)` : '\nAll checks pass');
process.exit(failed ? 1 : 0);
