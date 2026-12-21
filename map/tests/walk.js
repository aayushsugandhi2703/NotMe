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
  let p = { x: pts[0][0], z: pts[0][1], feet: pts[0][2] ?? G.floorAt(G.spaceAt(pts[0], M.ZG + 0.1), pts[0]) };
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
const ZB = M.ZB, ZG = M.ZG, ZU = M.ZU;
walk('yard -> porch steps (+0.9) -> threshold steps -> front door (+1.5)', [[36, 49], [36, 47.5], [36, 45], [36, 43], [36, 38], [36, 35]]);
walk('porch -> front door -> west curved flight -> balcony -> west passage -> terrace stair 1 -> helipad',
  [[36, 42], [36, 35], [33, 16.5], [33, 15], [33, 12.5], [32.51, 10.01], [31.1, 7.9], [28.99, 6.49], [26.5, 6], [25.5, 6], [24, 6], [23.5, 18.5], [15, 18.5], [3.75, 20], [3.75, 22], [3.75, 31], [3.75, 33], [6.5, 33], [6.5, 20], [10, 17.5], [21, 16.5], [26, 12]]);
walk('porch -> front door -> east curved flight -> balcony -> east passage -> terrace stair 2 -> terrace',
  [[36, 42], [36, 35], [39, 16.5], [39, 15], [39, 12.5], [39.49, 10.01], [40.9, 7.9], [43.01, 6.49], [45.5, 6], [46.5, 6], [48, 6], [48.2, 18.5], [57, 18.5], [68.25, 20], [68.25, 22], [68.25, 31], [68.25, 33], [65.5, 33], [65.5, 20], [62, 17.5], [51, 16.5], [46, 12]]);
walk('front door -> west curved stair down -> basement hall -> reactor hall',
  [[36, 42], [36, 35], [36, 29], [25.9, 27], [25.9, 25.6], [26.32, 23.3], [27.51, 21.51], [29.3, 20.32], [31.4, 19.9], [32, 19.9], [35, 19.9], [36, 14], [36, 11], [33, 10]]);
walk('front door -> east curved stair down -> basement hall -> boiler room',
  [[36, 42], [36, 35], [36, 29], [46.1, 27], [46.1, 25.6], [45.68, 23.3], [44.49, 21.51], [42.7, 20.32], [40.6, 19.9], [40, 19.9], [37, 19.9], [37, 15], [41, 15], [45.5, 15]]);
walk('laundry chute landing (one way from the balcony) -> out of the boiler room', [[47, 15, ZB], [44, 15], [41, 15], [37, 15], [36, 19]]);
walk('basement hall -> electrical shaft', [[35, 22, ZB], [35, 15], [31, 15], [27, 14]]);
walk('basement -> cinema lower door -> up the seats -> cinema upper door -> west passage',
  [[35, 25.5, ZB], [31, 27], [26, 28], [23, 28], [23, 18.5], [19, 18.5], [19, 16.5], [19, 14], [19, 9], [5, 9], [4.5, 13], [4.5, 16.5], [4.5, 18.5]]);
walk('basement passage -> garage', [[10, 18.5, ZB], [12, 19.5], [12, 22.5], [12, 30]]);
walk('garage -> stair up to the yard', [[12, 30, ZB], [16, 32], [16, 35], [16, 43], [16, 47]]);
walk('garage shutter is half closed (must block)', [[6, 27.5, ZB], [2.5, 27.5], [-5, 27.5]], true);
walk('yard -> garage ramp down to the shutter', [[-14, 27.5], [-7, 27.5], [1, 27.5]]);
walk('hall -> discussion room, west passage', [[24, 30], [23, 28], [21, 28], [17.5, 28], [21, 28], [23, 28], [23, 18.5], [21, 18.5], [14, 18.5], [14, 22]]);
walk('hall -> vault, east passage -> kitchen', [[48, 9], [51, 9], [55, 12], [54, 15], [54, 18.5], [58, 18.5], [58, 22.5]]);
walk('balcony -> pool, security, gallery room, comms, lounge',
  [[23.8, 8, ZU], [21, 8], [20.2, 8], [21, 8], [23.8, 8], [23.8, 28], [21, 28], [18, 28], [21, 28], [25, 28], [25, 32], [30, 32], [31, 30.65], [41, 30.65], [42, 32], [48.2, 32], [48.2, 8], [51, 8], [54, 8], [51, 8], [48.2, 8], [48.2, 28], [51, 28], [54, 28]]);
walk('round the balcony (all four walkways)', [[24, 10, ZU], [23.8, 26], [29, 27], [43, 27], [48.2, 26], [48.2, 10], [48, 2], [24, 2], [24, 10]]);
walk('pool: down the north-west steps, swim across, up the south-east steps', [[8, 3.2, ZU], [8, 4.5], [8, 7.7], [12, 9], [16, 10.3], [16, 13.5], [16, 15]]);
walk('courtyard -> fountain plaza -> campfire -> outside machine', [[36, 49.5], [36, 55], [27, 64], [19, 63], [15, 59], [11, 54], [8, 55], [-12, 46], [-17, 41], [-19, 40]]);
walk('hall -> back door -> back steps -> yard', [[24, 4], [24, 1], [24, -3], [24, -11]]);
walk('gate road -> through the gatehouse -> fountain plaza', [[36, 86], [36, 79], [36, 72]]);
walk('yard beside the station: past the platform and the train', [[74.2, 18], [74.2, 36], [70, 44]]);
// walk-in alcoves under the up flights: from the hall floor through an arch, in under the stair
['SUW', 'SUE'].forEach(id => { const a = G.alcoves.filter(x => x.stair === id); if (!a.length) { failed++; console.log(`${id}: no alcove`); return; } a.slice(0, 2).forEach((x, k) => walk(`hall -> under-stair alcove ${id} #${k + 1} (headroom ${x.headroom} m)`, [[...x.entry, ZG], x.inside])); });

// 3. double doors: every doorway (not gaps or the shutter) is a double door with 2 leaves that do not block it
{
  const doors = M.MAP.openings.filter(o => o.type !== 'gap' && o.type !== 'shutter' && o.type !== 'rose');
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

// 5. balcony: the balustrade is low enough to jump over, the drop to the hall is 7.5 m (35 HP), the chandelier stays 4.5 m up
{
  const bad = [], JUMP = 4.2 * 4.2 / (2 * 9.8);   // jump height in the 3D page (m)
  const voidRails = G.colliders.filter(c => c.rail && Math.abs(c.z0 - ZU) < 0.01 && G.voidPoly.some((v, i) => { const w = G.voidPoly[(i + 1) % 4]; return segD(c.a[0], c.a[1], v, w) < 0.05 && segD(c.b[0], c.b[1], v, w) < 0.05; }));
  if (!voidRails.length) bad.push('no balustrade on the void edge');
  voidRails.forEach(c => { if (c.z1 - c.z0 > 1.0 + 1e-6 || JUMP <= c.z1 - c.z0 - 0.3) bad.push(`balustrade ${(c.z1 - c.z0).toFixed(2)} m tall cannot be jumped`); });
  const below = G.spaceAt([36, 19], ZU), drop = ZU - G.floorAt(below, [36, 19]), hp = Math.round((drop - 4) * 10);
  if (!below || below.id !== 'HALL' || Math.abs(drop - 7.5) > 0.01) bad.push(`jumping off lands in ${below && below.id}, drop ${drop}`);
  const ch = G.meshes.find(m => m.name === 'Chandelier_Ring'), chBottom = ch.pos[2] - ch.size[2] / 2;
  if (chBottom < ZG + 4.5 - 1e-6) bad.push(`chandelier bottom ${chBottom} is under 4.5 m above the hall floor`);
  if (G.pillars.length !== 8) bad.push(`expected 8 balcony pillars, found ${G.pillars.length}`);
  if (bad.length) { failed++; console.log('Balcony:\n- ' + bad.join('\n- ')); }
  else console.log(`Balcony: OK (balustrade ${(voidRails[0].z1 - voidRails[0].z0).toFixed(2)} m, jump ${JUMP.toFixed(2)} m clears it; drop ${drop} m = ${hp} HP; chandelier bottom ${(chBottom - ZG).toFixed(1)} m up; 8 pillars)`);
}

// 6. clear passages: the 5 m passages keep at least 3.9 m clear (no pillars or pilasters in them)
{
  const bad = [];
  ['WP', 'EP', 'UWP', 'UEP'].forEach(id => {
    const sp = G.byId[id], ys = sp.poly.map(p => p[1]), xs = sp.poly.map(p => p[0]), yc = (Math.min(...ys) + Math.max(...ys)) / 2, f = sp.floor;
    for (let x = Math.min(...xs) + 0.6; x < Math.max(...xs) - 0.6; x += 0.25) [-1.6, 0, 1.6].forEach(o => { if (blocked(x, yc + o, f)) bad.push(`${id} blocked at (${x.toFixed(2)}, ${(yc + o).toFixed(2)})`); });
    if (G.meshes.some(m => /Pilaster|Pillar|Column/.test(m.name) && m.level === sp.levels[0] && M.inside(sp, [m.pos[0], m.pos[1]]))) bad.push(`${id} has a pillar or pilaster in it`);
  });
  if (bad.length) { failed++; console.log('Clear passages:\n- ' + bad.slice(0, 8).join('\n- ')); }
  else console.log('Clear passages: OK (WP, EP, UWP, UEP keep 3.9 m clear, no pillars)');
}

// 7. stairs: every flight at most 31 degrees with 0.18-0.20 m risers (build() also checks this)
{
  const st = G.spaces.filter(s => s.kind === 'stairs'), worst = Math.max(...st.map(s => Math.abs(s.h1 - s.h0) / s.L));
  const bad = st.filter(s => Math.abs(s.h1 - s.h0) / s.L > 0.6 + 1e-9 || s.riser < 0.18 - 1e-6 || s.riser > 0.2 + 1e-6);
  if (bad.length) { failed++; console.log('Stairs: ' + bad.map(s => s.id).join(', ') + ' break the rule'); }
  else console.log(`Stairs: OK (${st.length} flights, steepest ${(Math.atan(worst) * 180 / Math.PI).toFixed(1)}°, risers 0.18-0.20 m)`);
}

// 8. furniture and facade: props placed in clusters (morphable ones tagged), windows only on room walls
{
  const morph = G.meshes.filter(m => m.morph).length, win = G.windows.length;
  console.log(`Furniture: ${morph} morphable prop parts, ${G.skipped.length} planned spots left empty (not clear): ${G.skipped.map(s => s[0]).join(', ')}`);
  if (!win) { failed++; console.log('Facade: no windows'); } else console.log(`Facade: OK (${win} windows, all on room walls)`);
}

console.log(failed ? `\n${failed} problem(s)` : '\nAll checks pass');
process.exit(failed ? 1 : 0);
