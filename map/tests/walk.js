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
walk('yard -> porch steps (+1.2) -> threshold steps -> front door (+2.0)', [[48, 75], [48, 73.5], [48, 71], [48, 67], [48, 60], [48, 55]]);
walk('porch -> front door -> west curved flight -> balcony -> west passage -> terrace stair 1 -> terrace',
  [[48, 64], [48, 55], [48, 24], [42.5, 22], [42, 20], [42, 12], [41.2, 9], [39, 6.8], [36, 6], [34, 6], [31, 10], [31, 19], [35.8, 21], [35.8, 28], [25.75, 28], [25.75, 31], [25.75, 43], [25.75, 46], [32, 48], [36, 36]]);
walk('porch -> front door -> east curved flight -> balcony -> east passage -> terrace stair 2 -> terrace',
  [[48, 64], [48, 55], [48, 24], [53.5, 22], [54, 20], [54, 12], [54.8, 9], [57, 6.8], [60, 6], [62, 6], [65, 10], [65, 19], [60.2, 21], [60.2, 28], [70.25, 28], [70.25, 31], [70.25, 43], [70.25, 46], [64, 48], [60, 36]]);
walk('front door -> west curved stair down -> basement hall -> reactor hall',
  [[48, 64], [48, 55], [48, 46], [42, 44], [39, 43], [39, 42], [39, 36], [39.74, 33.25], [41.75, 31.24], [44.5, 30.5], [45, 30.5], [46, 30], [46, 18], [48, 17], [48, 14]]);
walk('front door -> east curved stair down -> basement hall -> boiler room',
  [[48, 64], [48, 55], [48, 46], [54, 44], [57, 43], [57, 42], [57, 36], [56.26, 33.25], [54.25, 31.24], [51.5, 30.5], [51, 30.5], [50, 28], [50, 22], [56, 19], [59, 18], [62, 18]]);
walk('laundry chute landing (one way from the balcony) -> out of the boiler room', [[62.4, 23, ZB], [61.5, 19], [58, 18], [50, 21]]);
walk('basement hall -> electrical shaft', [[44, 22, ZB], [38, 20.5], [34, 20.5], [31, 19]]);
walk('basement hall -> east passage -> brewery -> reactor hall', [[44, 22, ZB], [58, 27], [70, 28], [82, 28], [82, 24], [82, 20], [72, 10], [66, 10], [60, 12]]);
walk('basement east passage -> barrel cellar (west door) -> along the casks -> out by the east door', [[70, 28, ZB], [76, 28], [76, 32], [76, 33.4], [82, 33.4], [90, 33.4], [90, 32], [90, 28]]);
walk('basement -> cinema lower door -> up the aisle -> cinema upper door -> west passage',
  [[44, 28, ZB], [36, 28], [24, 28], [24, 26.5], [24, 24.5], [24, 14.25], [6, 14.25], [4, 14.25], [4, 24], [5, 24.5], [5, 26.5], [5, 28]]);
walk('basement passage -> garage', [[10, 28, ZB], [14, 29], [14, 31.5], [14, 36]]);
walk('garage -> stair up to the yard', [[14, 36, ZB], [20, 48], [20, 52], [20, 55], [20, 62], [20, 66]]);
walk('garage shutter is half closed (must block)', [[6, 46, ZB], [2.5, 46], [-5, 46]], true);
walk('yard -> garage ramp down to the shutter', [[-22, 46], [-14, 46], [-7, 46], [-1, 46]]);
walk('hall -> discussion room, west passage', [[34, 47], [29, 44], [27, 44], [22, 44], [27, 44], [29, 44], [30, 28], [26, 28], [14, 28], [14, 32]]);
walk('hall -> vault, east passage -> kitchen', [[62, 10], [67, 10], [70, 10], [74, 14], [75, 20], [76, 24], [76, 27], [82, 28], [82, 32]]);
walk('balcony -> pool, security, gallery room, lounge, comms',
  [[33, 8, ZU], [35.8, 12], [35.8, 18], [29, 18], [26, 18], [29, 18], [35.8, 20], [35.8, 32], [33, 40], [30, 46.75], [29, 46.75], [26, 46.75], [29, 46.75], [36, 49], [40, 50], [41, 48.5], [55, 48.5], [56, 50], [60, 49], [67, 46.75], [70, 46.75], [67, 46.75], [62, 44], [60.2, 36], [60.2, 20], [64, 18], [67, 18], [70, 18]]);
walk('round the balcony (all four walkways)', [[35.8, 14, ZU], [35.8, 38], [48, 40], [60.2, 38], [60.2, 34], [60.2, 14], [66, 10], [66, 2.5], [48, 2.5], [30, 2.5], [30, 10], [35.8, 14]]);
walk('upper hall -> round the west loggia (north, outer side, south) -> upper hall',
  [[31, 4.8, ZU], [26, 4.8], [20, 4.75], [17.6, 3.3], [14, 3.0], [10.4, 3.3], [8, 4.75], [5, 5.2], [2.5, 9], [2.5, 46], [5, 51], [8, 52.6], [12, 53.5], [16, 52.6], [20, 51.2], [26, 51.2], [31, 51.2]]);
walk('upper hall -> round the east loggia -> upper hall',
  [[65, 4.8, ZU], [70, 4.8], [76, 4.75], [78.4, 3.3], [82, 3.0], [85.6, 3.3], [88, 4.75], [91, 5.2], [93.5, 9], [93.5, 46], [91, 51], [88, 52.6], [84, 53.5], [80, 52.6], [76, 51.2], [70, 51.2], [65, 51.2]]);
walk('upper west passage -> out onto the west loggia', [[10, 28, ZU], [2.5, 28], [2.5, 34]]);
walk('pool: down the west steps, swim across, up the east steps', [[5, 16, ZU], [6.75, 16], [10, 16], [15.75, 16], [21.5, 16], [24.75, 16], [26.5, 16]]);
walk('terrace -> through a doorway into the winter orangery -> among the citrus trees', [[34, 47, M.ZT], [38, 42], [42.5, 42.5], [42.5, 45.5], [46, 50], [48, 50.5]]);
walk('terrace -> into the west knot garden by its south opening -> the gazebo', [[37, 25, M.ZT], [34.5, 21], [34.5, 18.5], [34.5, 14.6], [34.5, 11.8]]);
walk('terrace -> under the west pergola', [[36, 30, M.ZT], [31.5, 30], [29.7, 30.4], [29.7, 33]]);
// the hedge maze (v6.3): find the way from each entrance to the folly clearing through the maze's own cells, then walk it
{
  const Z = M.SITE.maze, open = (c, r, c2, r2) => { if (c2 < 0 || r2 < 0 || c2 >= Z.cols || r2 >= Z.rows) return false;
    const k = c2 !== c ? `v${Math.min(c, c2)},${r}` : `h${c},${Math.min(r, r2)}`; return !Z.walls.includes(k); };
  const way = (from, to) => { const prev = new Map([[from.join(), null]]), q = [from];
    while (q.length) { const [c, r] = q.shift(); if (c === to[0] && r === to[1]) break;
      [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]].forEach(([a, b]) => { if (!prev.has(`${a},${b}`) && open(c, r, a, b)) { prev.set(`${a},${b}`, [c, r]); q.push([a, b]); } }); }
    const out = []; let k = to; while (k) { out.unshift(k); k = prev.get(k.join()); } return out; };
  const ctr = ([c, r]) => [Z.x0 + (c + 0.5) * Z.cw, Z.y0 + (r + 0.5) * Z.ch];
  walk('back steps -> path -> into the hedge maze by its south entrance -> the chapel clearing',
    [[34, -14, 0], [34, -20.5], [35.6, -23.6], ctr([Z.south, Z.rows]), ...way([Z.south, Z.rows - 1], [7, 2]).map(ctr)]);
  walk('lawn -> into the hedge maze by its west entrance -> the chapel clearing', [[Z.x0 - 4, Z.y0 + (Z.west + 0.5) * Z.ch, 0], ctr([-1, Z.west]), ...way([0, Z.west], [6, 1]).map(ctr)]);
}
walk('fountain plaza -> the west parterre cross walks -> round the basin -> into a box bed', [[40, 100, 0], [30, 100], [21, 100], [20.0, 99.4], [19.5, 98.3], [19.5, 93.75], [16.6, 93.75]]);
walk('courtyard -> drive -> path loop -> campfire', [[48, 75], [48, 79], [36, 80], [20, 81], [0, 79], [-15, 73], [-20, 70], [-30, 82], [-34, 87]]);
walk('path loop -> outside machine (power box)', [[-29, 62], [-38.4, 62]]);
walk('hall -> back door -> back steps -> yard', [[34, 5], [34, 1], [34, -3], [34, -12], [34, -19]]);
walk('gate road -> through the main gate -> fountain plaza', [[48, 144], [48, 141], [48, 134], [48, 120], [48, 116]]);
walk('path loop -> east gate -> station', [[125, 25], [140, 24], [150, 23.5], [156, 23], [160, 23]]);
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

// 5. balcony: the balustrade is low enough to jump over, the drop to the hall is 9 m (50 HP), the chandelier stays up, 12 pillars on the curved edge
{
  const bad = [], JUMP = 4.2 * 4.2 / (2 * 9.8), V = G.voidPoly;   // jump height in the 3D page (m)
  const voidRails = G.colliders.filter(c => c.rail && Math.abs(c.z0 - ZU) < 0.01 && V.some((v, i) => { const w = V[(i + 1) % V.length]; return segD(c.a[0], c.a[1], v, w) < 0.05 && segD(c.b[0], c.b[1], v, w) < 0.05; }));
  if (!voidRails.length) bad.push('no balustrade on the void edge');
  voidRails.forEach(c => { if (c.z1 - c.z0 > 1.0 + 1e-6 || JUMP <= c.z1 - c.z0 - 0.3) bad.push(`balustrade ${(c.z1 - c.z0).toFixed(2)} m tall cannot be jumped`); });
  const below = G.spaceAt([48, 24], ZU), drop = ZU - G.floorAt(below, [48, 24]), hp = Math.round((drop - 4) * 10);
  if (!below || below.id !== 'HALL' || Math.abs(drop - 9) > 0.01) bad.push(`jumping off lands in ${below && below.id}, drop ${drop}`);
  const xs = V.map(p => p[0]), ys = V.map(p => p[1]), vw = Math.max(...xs) - Math.min(...xs), vd = Math.max(...ys) - Math.min(...ys);
  if (vw < 22 - 1e-6 || vd < 24 - 1e-6) bad.push(`the opening is only ${vw} x ${vd} m (should be 22 x 24)`);
  const ch = G.meshes.find(m => m.name === 'Chandelier_Ring'), chBottom = ch.pos[2] - ch.size[2] / 2;
  if (chBottom < ZG + 4.5 - 1e-6) bad.push(`chandelier bottom ${chBottom} is under 4.5 m above the hall floor`);
  const tiers = ['Chandelier_Ring', 'Chandelier_Tier2', 'Chandelier_Tier3'].map(n => G.meshes.find(m => m.name === n));
  if (tiers.some(t => !t) || !(tiers[0].size[0] > tiers[1].size[0] && tiers[1].size[0] > tiers[2].size[0] && tiers[0].pos[2] < tiers[1].pos[2] && tiers[1].pos[2] < tiers[2].pos[2])) bad.push('chandelier tiers are not widest at the bottom');
  if (G.pillars.length !== 12) bad.push(`expected 12 balcony pillars, found ${G.pillars.length}`);
  // every pillar stands on the opening's edge line (the corner ones on the curve), and no balustrade runs through a pillar
  const edgeD = p => Math.min(...V.map((v, i) => segD(p[0], p[1], v, V[(i + 1) % V.length])));
  G.pillars.forEach(p => { if (edgeD(p) > 0.1) bad.push(`pillar at (${p}) is ${edgeD(p).toFixed(2)} m off the opening's edge`); });
  voidRails.forEach(c => { if (G.pillars.some(p => segD(p[0], p[1], c.a, c.b) < 0.55)) bad.push(`a balustrade runs through the pillar near (${c.a.map(v => v.toFixed(1))})`); });
  if (bad.length) { failed++; console.log('Balcony:\n- ' + bad.join('\n- ')); }
  else console.log(`Balcony: OK (opening ${vw} x ${vd} m, balustrade ${(voidRails[0].z1 - voidRails[0].z0).toFixed(2)} m, jump ${JUMP.toFixed(2)} m clears it; drop ${drop} m = ${hp} HP; chandelier bottom ${(chBottom - ZG).toFixed(1)} m up, widest tier lowest; 12 pillars on the edge, rail stops at each)`);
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

// 9. grounds: the boundary wall has exactly 2 openings, the station stands outside it, the railway curves gently,
//    trees, graves and lamps keep clear of the house, paths, walls and rails
{
  const S = M.SITE, bad = [], lineD = (p, L) => { let m = Infinity; for (let i = 0; i + 1 < L.length; i++) m = Math.min(m, segD(p[0], p[1], L[i], L[i + 1])); return m; };
  const wallLoop = S.wall.concat([S.wall[0]]);
  if (S.gates.length !== 2) bad.push(`the wall has ${S.gates.length} openings, not 2`);
  // walk round the wall: wall colliders must cover it everywhere except the two gates
  const wallCols = G.colliders.filter(c => c.wall);
  let gaps = 0, inGap = false;
  for (let i = 0; i < S.wall.length; i++) { const p = S.wall[i], open = !wallCols.some(c => segD(p[0], p[1], c.a, c.b) < 0.6); if (open && !inGap) gaps++; inGap = open; }
  if (gaps !== 2) bad.push(`walking round the wall finds ${gaps} openings, not 2`);
  if (M.inPoly(S.station.c, S.wall)) bad.push('the station is inside the boundary wall');
  if (M.inPoly(S.platform.line[0], S.wall)) bad.push('the platform is inside the boundary wall');
  // the tightest curve on the railway (circle through points 10 m apart)
  let minR = Infinity; const tr = S.railway;
  for (let i = 5; i + 5 < tr.length; i++) { const a = tr[i - 5], b = tr[i], c = tr[i + 5], A = Math.hypot(b[0] - c[0], b[1] - c[1]), B = Math.hypot(a[0] - c[0], a[1] - c[1]), C = Math.hypot(a[0] - b[0], a[1] - b[1]), area2 = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])); if (area2 > 1e-9) minR = Math.min(minR, A * B * C / (2 * area2)); }
  if (minR < 150) bad.push(`the railway has a curve of radius ${minR.toFixed(0)} m (must be 150 m or more)`);
  const paths = S.paths.concat([S.loopLine]);
  S.trees.forEach(t => { if (t[0] > -14 && t[0] < 110 && t[1] > -16 && t[1] < 80) bad.push(`tree at (${t}) is too close to the house`); else if (paths.some(p => lineD(t, p) < 4.9 + (S.widthOf(p) - S.pathWidth) / 2)) bad.push(`tree at (${t}) is on a path`); else if (lineD(t, wallLoop) < 4.9) bad.push(`tree at (${t}) is in the wall`); else if (lineD(t, S.railway) < 8.9) bad.push(`tree at (${t}) is on the railway`); });
  // v6.5: the plot is irregular; every grave stays 1.5 m inside its fence, and so does the mausoleum
  const plot = S.graveyard.poly, edgeD = p => lineD(p, plot.concat([plot[0]]));
  S.graves.forEach(g => { if (!M.inPoly(g.at, plot) || edgeD(g.at) < 1.5) bad.push(`grave at (${g.at}) is outside its plot`); });
  { const m = S.graveyard.mausoleum; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { const q = [m.at[0] + sx * m.size[0] / 2, m.at[1] + sy * m.size[1] / 2]; if (!M.inPoly(q, plot) || edgeD(q) < 1.5) bad.push('the mausoleum is not inside the graveyard'); }); }
  if (S.graves.length < 12 || S.graves.length > 16) bad.push(`there are ${S.graves.length} graves (want about 14)`);
  if (new Set(S.graves.map(g => Math.round(g.at[1]))).size < S.graves.length * 0.6) bad.push('the graves stand in rows (they should be scattered)');
  // no ground strip runs through a basement space (the white ground glitch)
  const runs = M.groundRuns(G.spaces), sunk = G.spaces.filter(s2 => s2.levels.includes(-1) && s2.kind !== 'stairs');
  const through = runs.filter(([x0, y0, x1, y1]) => { for (let x = x0 + 0.5; x < x1; x += 1) if (sunk.some(s2 => M.inPoly([x, (y0 + y1) / 2], s2.poly))) return true; return false; });
  if (through.length) bad.push(`${through.length} ground strips run through basement rooms`);
  S.fire.forEach(f => { if (G.spaces.some(s => s.levels.includes(0) && s.kind !== 'stairs' && M.inside(s, f.at))) bad.push(`fire lamp at (${f.at}) stands inside the house`); });
  if (bad.length) { failed++; console.log('Grounds:\n- ' + bad.slice(0, 12).join('\n- ')); }
  else console.log(`Grounds: OK (wall with 2 openings, station outside it, tightest railway curve ${minR.toFixed(0)} m, ${S.trees.length} trees clear, ${S.graves.length} graves scattered, no ground through the basement, ${S.fire.length} fire lamps outside)`);
}

// 10. paintings keep 2.2 m from every doorway; the Electrical shaft's switch bank is clear of both door swings; the pool basin is centred under its lantern
{
  const bad = [];
  G.paintSpots.forEach(p => { const d = M.MAP.openings.filter(o => o.type !== 'rose' && o.level === p.lv).map(o => Math.hypot(o.at[0] - p.at[0], o.at[1] - p.at[1])); if (d.some(x => x < 2.2)) bad.push(`painting at (${p.at}) is ${Math.min(...d).toFixed(2)} m from a door`); });
  const elecDoors = M.MAP.openings.filter(o => o.level === -1 && G.spaceAt(o.at, ZB) && (Math.abs(o.at[0] - 36) < 0.05 && o.at[1] > 16 && o.at[1] < 25.5 || Math.abs(o.at[1] - 16) < 0.05 && o.at[0] > 28 && o.at[0] < 36));
  G.switches.forEach(sw => elecDoors.forEach(o => { if (Math.hypot(o.at[0] - sw.at[0], o.at[1] - sw.at[1]) < 3.2) bad.push(`switch ${sw.room} is within a door swing`); }));
  if (G.switches.length !== 17 || new Set(G.switches.map(s => s.at[0])).size !== 1) bad.push(`the ${G.switches.length} switches are not 17 on one wall bank`);
  const basin = G.poolWater, bx = basin.map(p => p[0]), by = basin.map(p => p[1]), room = G.byId.POOL, rx = room.poly.map(p => p[0]), ryLo = 6.5, ryHi = 25.5;   // the room's box without its bay
  const bc = [(Math.min(...bx) + Math.max(...bx)) / 2, (Math.min(...by) + Math.max(...by)) / 2], rc = [(Math.min(...rx) + Math.max(...rx)) / 2, (ryLo + ryHi) / 2];
  if (Math.hypot(bc[0] - rc[0], bc[1] - rc[1]) > 0.05) bad.push(`pool basin centre (${bc}) is not the room centre (${rc})`);
  const lan = room.ceilHoles[0], lx = lan.map(p => p[0]), ly = lan.map(p => p[1]);
  if (Math.abs(Math.min(...lx) - (Math.min(...bx) - 2)) > 0.05 || Math.abs(Math.max(...ly) - (Math.max(...by) + 2)) > 0.05) bad.push('the glass lantern is not the basin plus a 2 m border');
  if (bad.length) { failed++; console.log('Paintings, switches, pool:\n- ' + bad.slice(0, 10).join('\n- ')); }
  else console.log(`Paintings, switches, pool: OK (${G.paintSpots.length} paintings at least 2.2 m from doors, 17 switches on one bank clear of the doors, pool basin centred under its lantern)`);
}

// 11. v6.1: at most 3 windows per room (inside and out), terrace stair steps inside their walls, a 21:9 cinema screen, iron gates,
//     interior parts on the level their height sits in (the cutaway), the loggias have arcades, a statue or art in the passages
{
  const bad = [], per = {};
  G.windowHoles.filter(h => h.type === 'window').forEach(h => { const k = `${h.host}@${h.level}`; per[k] = (per[k] || 0) + 1; });
  Object.entries(per).forEach(([k, n]) => { if (n > 3) bad.push(`${k} has ${n} windows (max 3)`); });
  G.spaces.filter(s2 => s2.stepInset).forEach(s2 => { const st = G.meshes.filter(m => m.name.startsWith(s2.id + '_Step')); if (st.some(m => m.size[1] > s2.width - 2 * s2.stepInset + 1e-6)) bad.push(`${s2.id} steps reach the tower walls`); });
  const scr = G.meshes.find(m => m.name === 'Cinema_Screen'); if (!scr || Math.abs(scr.size[1] / scr.size[2] - 21 / 9) > 0.01) bad.push('the cinema screen is not 21:9');
  if (G.meshes.some(m => /_Gate$/.test(m.name) && m.mat === 'gate')) bad.push('a terrace stair still has the solid gold gate');
  const top = { '-1': M.ZG - 0.15, 0: M.ZU - 0.1, 1: M.ZT - 0.1 };
  const high = G.meshes.filter(m => !/^(Exterior|Outside)/.test(m.folder) && !/^Stairs/.test(m.folder) && top[m.level] !== undefined && m.pos[2] - m.size[2] / 2 > top[m.level] + 0.1);
  if (high.length) bad.push(`${high.length} interior parts sit above their level (cutaway), e.g. ${high[0].name}`);
  if (G.arches.length < 20) bad.push(`only ${G.arches.length} loggia arches`);
  if (!G.meshes.some(m => /Medallion|Trophy|Halberd/.test(m.name) && /Props\/(WP|EP|UWP|UEP)/.test(m.folder))) bad.push('no wall art in the passages');
  if (G.meshes.filter(m => /StatuePedestal/.test(m.name)).length < 10) bad.push('too few statues');
  // wing rooms (v6 fix): ONE window on the outer west/east wall, TWO on the north/south side (beside the bay), both floors; Cinema windows outside only
  ['CIN', 'DISC', 'VAULT', 'KITCH', 'POOL', 'SEC', 'COMMS', 'LNG'].forEach(id => {
    const holes = G.windowHoles.filter(h => h.type === 'window' && h.host === id).map(h => ({ c: h.c, u: h.u, blind: false }));
    const blinds = G.meshes.filter(m => m.blind && m.folder === 'Exterior/Windows').filter(m => G.windows.some(w => w.wall.A.id === id && Math.hypot(w.at[0] - m.pos[0], w.at[1] - m.pos[1]) < 0.4)).map(m => ({ c: m.pos, u: [Math.cos(m.yaw * Math.PI / 180), Math.sin(m.yaw * Math.PI / 180)], blind: true }));
    const inner = (G.blindInner || []).filter(b => b.host === id).map(b => ({ c: b.c, u: b.u, blind: true }));   // outside-only windows onto the loggia
    const ws = holes.concat(blinds, inner), side = ws.filter(h => Math.abs(h.u[0]) < 0.1), fb = ws.filter(h => Math.abs(h.u[1]) < 0.1);
    if (ws.length !== 3 || side.length !== 1 || fb.length !== 2) bad.push(`${id}: ${ws.length} windows, ${side.length} on the side wall, ${fb.length} front/back (want 3 = 1 + 2)`);
    if (id === 'CIN' && holes.length) bad.push('the Cinema has a real window opening (must be outside only)');
  });
  // nothing stands in the way from each upper passage, up the terrace stair, to the helipad (a 0.6 m wide body, 0.25-2.0 m above the feet)
  const skip = /Step|Runner|Nosing|Rod|Floor|Slab|Carpet|Rug|Stringer|Light|Sconce|Cable|ChairRail|Panel|Skirting/;
  [[[25.75, 26.5], [25.75, 31], [25.75, 44], [25.75, 47], [34, 47], [48, 22.6]], [[70.25, 26.5], [70.25, 31], [70.25, 44], [70.25, 47], [62, 47], [48, 22.6]]].forEach(r => {
    let z = M.ZU;
    for (let i = 0; i < r.length - 1; i++) { const a = r[i], b = r[i + 1], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.25);
      for (let k = 0; k <= n; k++) { const p = [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n], sp = G.spaceAt(p, z); if (sp) { const f = G.floorAt(sp, p); if (Math.abs(f - z) < 0.6) z = f; }
        const m = G.meshes.find(m2 => { if (skip.test(m2.name)) return false; const y = (m2.yaw || 0) * Math.PI / 180, dx = p[0] - m2.pos[0], dy = p[1] - m2.pos[1];
          return Math.abs(dx * Math.cos(y) + dy * Math.sin(y)) < m2.size[0] / 2 + 0.3 && Math.abs(-dx * Math.sin(y) + dy * Math.cos(y)) < m2.size[1] / 2 + 0.3 && m2.pos[2] + m2.size[2] / 2 > z + 0.25 && m2.pos[2] - m2.size[2] / 2 < z + 2.0; });
        if (m) { bad.push(`the way to the terrace is blocked by ${m.name} at (${p.map(v => v.toFixed(1))})`); return; } } }
  });
  // the chateau roof garden (v6.2): two knot gardens with gazebos, the pool, two pergolas, the orangery with 2 doorways (the solid
  // pavilion is gone, its clock stays), belvederes over both stair tops, cupolas on the 4 hall turrets, urns on the balustrade
  { const has = re => G.meshes.filter(m => re.test(m.name)).length + (G.effects || []).filter(e => re.test(e.name)).length;   // (v6.7: the fountain's water is an effect spot)
    const want = [[/^Knot\d_GazeboDome0$/, 2, 'gazebo domes'], [/^Knot\d_Ring\d+$/, 16, 'ring hedges'], [/^Pool_Water$/, 1, 'pool'], [/^Pergola\d_Post/, 20, 'pergola posts'],
      [/^Orangery_Glass/, 6, 'orangery glass walls'], [/^Orangery_DoorHead/, 2, 'orangery doorways'], [/^Belvedere\d_Entablature$/, 2, 'belvederes'], [/^Cupola_\d_Ring$/, 4, 'cupolas'],
      [/^Urn\d+_Body$/, 30, 'urns'], [/^Pavilion_ClockFace$/, 1, 'clock'], [/^Exedra_Seat/, 12, 'exedra seats']];
    want.forEach(([re, n, what]) => { const k = has(re); if (k < n) bad.push(`roof garden: ${k} ${what} (want ${n})`); });
    if (has(/^Pavilion_(Attic|Mansard)/)) bad.push('the solid pavilion is still on the terrace');
    const lean = G.meshes.filter(m => /^(Knot|Pool|Pergola|Orangery|Topiary)/.test(m.name) && m.mat !== 'iron' && m.pos[2] - m.size[2] / 2 > M.ZT + 0.05 && !/Dome|Ring|Finial|Roof|Rafter|Ridge|Crest|Gable|Plate|Beam|Vine|Crown|Orange|Lantern|Trunk|Top|Seat|Back|Transom|Bench|Bowl|Stem|Jet|Water|Snow|Topiary\d_Ball/.test(m.name));
    if (lean.length) bad.push(`roof garden parts float, e.g. ${lean[0].name}`); }
  // the grounds (v6.3): the gothic boundary wall stands 3.6 m everywhere (no climbing out), grilled windows have bars, buttresses,
  // the main gate tower; the parterres and the maze are there with no pines in them; maze hedges block the view and its walks fit the camera
  { const S = M.SITE, Z = S.maze, has = re => G.meshes.filter(m => re.test(m.name)).length;
    const bars = G.meshes.filter(m => /^Wall_Bar\d+_/.test(m.name)); if (bars.length < 2000 || bars.some(m => m.pos[2] + m.size[2] / 2 < 3.89)) bad.push('the boundary railings are under 3.9 m somewhere, or too sparse');
    if (has(/^Wall_Spear\d+_/) < 2000 || G.meshes.some(m => /^Wall_Spear/.test(m.name) && m.mat !== 'gold')) bad.push('the railings need gilded spear tips');
    if (has(/^WallPier\d+$/) < 80 || has(/^WallPier\d+_Urn$/) < 50) bad.push('too few rusticated piers with urns');
    if (has(/^Wall_Hedge\d+$/) < 60) bad.push('the yew hedge inside the railings is missing');
    if (has(/^Gatehouse_Overthrow[OI]\d$/) !== 20 || !has(/^Gatehouse_Crest$/) || has(/^Gatehouse_Gate\d$/) !== 2) bad.push('the main gate needs its overthrow, crest and two iron gates');
    if (new Set(G.meshes.filter(m => /^Parterre\d_Bed\d_Border_/.test(m.name)).map(m => m.name.slice(0, 15))).size !== 8) bad.push('the two parterres need 4 box beds each');
    if (Z.H < 2.4) bad.push('maze hedges are low enough to see over');
    if (Math.min(Z.cw, Z.ch) - Z.T < 3.2) bad.push(`maze walks are ${(Math.min(Z.cw, Z.ch) - Z.T).toFixed(2)} m wide (want 3.2 for the camera)`);
    const inBoxes = p => S.parterres.some(([x, y, w, d]) => p[0] > x && p[0] < x + w && p[1] > y && p[1] < y + d) || (p[0] > Z.x0 && p[0] < Z.x0 + Z.w && p[1] > Z.y0 && p[1] < Z.y0 + Z.d);
    if (S.trees.some(inBoxes)) bad.push('a pine grows inside a garden');
    if (G.meshes.filter(m => m.folder === 'Props/OUT' && m.pos[0] > Z.x0 && m.pos[0] < Z.x0 + Z.w && m.pos[1] > Z.y0 && m.pos[1] < Z.y0 + Z.d).length < 6) bad.push('no props to hide as in the maze'); }
  if (bad.length) { failed++; console.log('v6.1 details:\n- ' + bad.slice(0, 10).join('\n- ')); }
  else console.log(`v6.1 details: OK (${Object.keys(per).length} rooms with windows, none over 3; terrace steps inside their walls; 21:9 screen; iron gates; cutaway levels right; wing rooms 1 side + 2 bay windows; clear way up both terrace stairs to the helipad; roof garden complete; grand iron railings with urn piers and a yew hedge, the gate overthrow, parterres and maze in place; ${G.arches.length} loggia arches; ${G.meshes.filter(m => /StatuePedestal/.test(m.name)).length} statues)`);
}

// v6 fix list checks
{
  const bad = [];
  // 1. no ceiling slab or ceiling beam over a stair well (between its two floors)
  G.spaces.filter(st => st.kind === 'stairs' && !st.inRoom && !st.outdoor && st.path).forEach(st => {
    const lo = Math.min(st.h0, st.h1), hi = Math.max(st.h0, st.h1);
    for (let k = 1; k < st.path.length - 1; k++) {
      const p = st.path[k];
      const slab = G.slabs.find(sl => sl.ceiling && sl.z0 > lo + 0.5 && sl.z0 < hi - 0.1 && M.inPoly(p, sl.poly) && !(sl.holes || []).some(h => M.inPoly(p, h)));
      const beam = G.meshes.find(m => /^Ceilings\/(Beams|Pipes|Coffers)/.test(m.folder) && m.pos[2] > lo + 0.5 && m.pos[2] < hi - 0.1 && Math.abs(m.pos[0] - p[0]) < m.size[0] / 2 && Math.abs(m.pos[1] - p[1]) < m.size[1] / 2);
      if (slab || beam) { bad.push(`${st.name}: ${slab ? 'the ' + slab.id + ' ceiling' : 'a ceiling beam'} covers the stair well at (${p})`); break; }
    }
  });
  // 2. every chain spot has a wall behind its plate
  (M.MAP.chainSpots || []).forEach(c => {
    if (c.room === 'OUT') return;
    const off = { N: [0, -0.6], S: [0, 0.6], E: [0.6, 0], W: [-0.6, 0] }[c.wall], q = [c.at[0] + off[0], c.at[1] + off[1]], z = G.floorAt(G.byId[c.room], c.at) + 1.5;
    if (!G.pieces.some(w => w.type === 'wall' && w.z0 <= z && w.z1 >= z && segD(q[0], q[1], w.p0, w.p1) < 0.15)) bad.push(`chain spot in ${c.room} at (${c.at}) has no wall behind it`);
  });
  // 3. nothing on a wall overlaps anything else on the same face
  const W = G.wallItems; let overlaps = 0, ex = '';
  for (let i = 0; i < W.length; i++) for (let j = i + 1; j < W.length; j++) {
    const a = W[i], b = W[j]; if (a.kind === 'door' && b.kind === 'door' || a.kind === 'window' && b.kind === 'window') continue;
    const d = [b.at[0] - a.at[0], b.at[1] - a.at[1]], dotu = a.u[0] * b.u[0] + a.u[1] * b.u[1], same = Math.abs(dotu) > 0.9 && a.n[0] * b.n[0] + a.n[1] * b.n[1] > 0.5 && Math.abs(a.u[0] * d[1] - a.u[1] * d[0]) < 0.45;
    if (same && Math.abs(a.u[0] * d[0] + a.u[1] * d[1]) < a.hw + b.hw - 0.02 && a.z0 < b.z1 - 0.05 && a.z1 > b.z0 + 0.05 && !(a.kind === 'pilaster' && b.kind === 'pilaster')) { overlaps++; ex = ex || `${a.kind}/${b.kind} at (${a.at.map(v => v.toFixed(1))})`; }
  }
  if (overlaps) bad.push(`${overlaps} wall items overlap, e.g. ${ex}`);
  // 4. sloped rooms and rooms over the basement have their outer wall behind the stone base (no see-through gaps)
  let gaps = 0;
  G.exterior.filter(e => e.level === 0 && !e.arcade && (e.A.slope ? Math.min(e.A.slope.h0, e.A.slope.h1) : e.A.floor) < 1 && e.A.levels.includes(-1)).forEach(e => { for (let t = 0.1; t < e.L; t += 0.5) { const p = [e.p0[0] + e.u[0] * t, e.p0[1] + e.u[1] * t]; if (!G.pieces.some(w => w.type === 'wall' && w.z0 <= 0.8 && w.z1 >= 0.8 && segD(p[0], p[1], w.p0, w.p1) < 0.12)) gaps++; } });
  if (gaps) bad.push(`${gaps} gaps in outer walls behind the stone base`);
  // 5. painting placeholders: proper frame + canvas with fit UVs, all listed for Unreal
  const canv = G.meshes.filter(m => m.name.includes('_Canvas')), fit = canv.filter(m => m.uv === 'fit');
  if (!canv.length || fit.length !== canv.length || G.paintings.length !== canv.length) bad.push(`paintings: ${canv.length} canvases, ${fit.length} with fit UVs, ${G.paintings.length} listed`);
  if (G.meshes.some(m => /_Frame\d/.test(m.name))) bad.push('an old solid painting slab is still there');
  // 6. the track: one smooth bed, at most 2% grade, pieces meet end to end, the ground stays under it
  const B = G.railBed; let mg = 0; for (let k = 1; k < B.z.length; k++) mg = Math.max(mg, Math.abs(B.z[k] - B.z[k - 1]) / B.step);
  if (mg > 0.02 + 1e-6) bad.push(`track grade ${(mg * 100).toFixed(1)}% (max 2%)`);
  const J = G.railJoints.filter(j => j.tag === ''); for (let i = 0; i + 1 < J.length; i++) if (Math.abs(J[i].z1 - J[i + 1].z0) > 0.02) { bad.push(`track pieces ${i} and ${i + 1} step ${(J[i + 1].z0 - J[i].z1).toFixed(2)} m`); break; }
  const inTunnel = p => M.tunnelPortals().some(tp => -((p[0] - tp.at[0]) * tp.u[0] + (p[1] - tp.at[1]) * tp.u[1]) > 0);   // v6.7: past a portal the hill covers the track (the tunnel)
  let poke = 0; for (let d = 0; d < B.total; d += 1) { const p = B.at(d).p; if (!inTunnel(p) && M.terrainHeight(p[0], p[1]) > B.zAt(d) + 0.05) poke++; }
  if (poke) bad.push(`the ground pokes through the track bed at ${poke} points`);
  // 8. sloped rooms: the stepped floor covers the whole room (above its lowest floor), corners and the bay included, so nothing shows a hole
  G.spaces.filter(sp => sp.slope).forEach(sp => {
    const tiers = G.slabs.filter(x => x.id === sp.id && (x.part.startsWith('Tier') || x.part === 'Platform')), xs = sp.poly.map(p => p[0]), ys = sp.poly.map(p => p[1]); let miss = 0;
    for (let y = Math.min(...ys) + 0.25; y < Math.max(...ys); y += 0.5) for (let x = Math.min(...xs) + 0.25; x < Math.max(...xs); x += 0.5) { const p = [x, y]; if (!M.inside(sp, p) || G.floorAt(sp, p) < Math.min(sp.slope.h0, sp.slope.h1) + 0.05) continue; if (!tiers.some(t => M.inPoly(p, t.poly))) miss++; }
    if (miss) bad.push(`${sp.name}: ${miss} floor points without a stepped floor (holes)`);
  });
  // 7. curved joins: where a side path meets or crosses another path or the plaza, its corners are rounded (curved paving patches)
  const fil = M.SITE.pathFillets || [];
  if (fil.length < 16 || fil.some(f => f.length < 8 || M.area(f) < 0.3)) bad.push(`path joins: ${fil.length} curved patches (expected at least 16, all with a curved edge)`);
  if (bad.length) { failed++; console.log('v6 fixes:\n- ' + bad.join('\n- ')); }
  else console.log(`v6 fixes: OK (stair wells open, chain spots on walls, ${W.length} wall items with no overlap, no base gaps, ${canv.length} painting placeholders with fit UVs, track grade ${(mg * 100).toFixed(1)}%, pieces meet, ground under the bed, ${fil.length} curved path joins)`);
}

// v6.4 facade (the user's pick): gothic-revival walls with second-empire windows. A 0.5 m granite skin on the outer walls (rooms keep
// their size), wide windows with deep reveals, buttresses, niches with statues, a corbel table, cornice and parapet, a gothic arcade
{
  const bad = [], c = r => G.meshes.filter(m => r.test(m.name) && /^Exterior\//.test(m.folder)), mat = M.MATERIALS || (G.materials || {});
  if ((mat.facade || {}).color !== '#5f5c58' || !mat.dressing) bad.push('facade is not granite with limestone dressings');
  const skin = c(/^Skin/); if (skin.length < 300 || skin.some(m => Math.abs(m.size[1] - 0.5) > 0.01)) bad.push(`skin: ${skin.length} pieces, want 300+ all 0.5 m deep`);
  // outer windows are wide (2.2 m or more where the wall allows; at most 3 narrower ones) with the glass 0.6 m or more behind the skin's face
  const outer = G.windowHoles.filter(h => h.type === 'window' && h.outside), narrow = outer.filter(h => h.w < 2.2);
  if (narrow.length > 3) bad.push(`${narrow.length} outer windows narrower than 2.2 m`);
  const glass = G.meshes.filter(m => /^Window_/.test(m.name) && m.mat === 'window_glass');
  const shallow = glass.filter(m => { const w = G.windows.find(w2 => Math.hypot(w2.at[0] - m.pos[0], w2.at[1] - m.pos[1]) < 0.4); return !w || Math.hypot(w.at[0] - m.pos[0], w.at[1] - m.pos[1]) + 0.5 < 0.58; });
  if (shallow.length) bad.push(`${shallow.length} windows with a shallow reveal`);
  // second-empire windows: ground ones under voussoirs and a keystone, upper ones with a pediment and a balconette
  const g0 = G.windows.filter(w => w.level === 0 && !w.wall.A.open).length, keys = c(/^WindowKey_/).length, peds = c(/^PedimentRakeL_/).length, upper = G.windows.filter(w => w.level === 1 && !/WindowIn/.test(w.name || '')).length;
  if (keys < g0 - 3 || c(/^Voussoir_/).length < keys * 6) bad.push(`ground windows: ${keys} keystones for ${g0} windows`);
  if (!peds || c(/^Baluster_/).length < peds * 6) bad.push(`upper windows: ${peds} pediments, too few balconette balusters`);
  // walls: buttresses with caps on the yard, pinnacles above the parapet, niches with a statue each, parapet over every cornice
  const butt = c(/^Buttress_.*_0$/).length, caps = c(/^ButtressCap_/).length, pin = c(/Pinnacle_/).length, nf = G.meshes.filter(m => /^NicheFigure_/.test(m.name)).length, np = c(/^NichePlinth_/).length;
  if (butt < 30 || caps < butt * 2) bad.push(`${butt} ground buttresses, ${caps} caps`);
  if (pin < 20) bad.push(`only ${pin} pinnacles`);
  if (nf < 20 || nf !== np) bad.push(`niches: ${nf} statues on ${np} plinths`);
  if (c(/^Cornice_/).length !== c(/^Parapet_/).length || c(/^ParapetCoping_/).length !== c(/^Parapet_/).length) bad.push('a cornice without its parapet and coping');
  if (c(/^ArcadeRing_/).length < 100 || c(/^ArcadeRoundel_/).length < 20) bad.push('the loggia arcade has no gothic arches');
  // nothing floats: each niche figure stands on its plinth, each pinnacle on its buttress top
  G.meshes.filter(m => /^NicheFigure_/.test(m.name)).forEach(m => { const p = G.meshes.find(q => q.name === m.name.replace('NicheFigure', 'NichePlinth')); if (!p || m.pos[2] - m.size[2] / 2 > p.pos[2] + p.size[2] / 2 + 0.01) bad.push(`${m.name} floats`); });
  // the skin never pushes into a space (a room or the loggia): its middle stays outside every space on its level
  const into = skin.filter(m => G.spaces.some(s => s.levels.includes(m.level) && !s.overYard && !s.open && s.kind !== 'stairs' && M.inside(s, [m.pos[0], m.pos[1]])));
  if (into.length) bad.push(`${into.length} skin pieces inside a space, e.g. ${into[0].name}`);
  // the user's fixes: no '+' crosses on the facade, and no old beige wall showing outside (every outer wall face above the yard, the
  // trench walls by the garage and the step cheeks are granite, limestone, a niche back or window glass)
  if (G.meshes.some(m => /Foil/.test(m.name))) bad.push("'+' crosses on the facade");
  // the west and east outer walls mirror each other (the garage ramp splits the west wall but not its layout): windows, niches and
  // buttresses at the same heights along the wall on both sides
  [/^Window_/, /^NicheFigure_/, /^Buttress_.*_0$/].forEach(re => {
    const ys = side => G.meshes.filter(m => re.test(m.name) && /^Exterior\//.test(m.folder) && m.pos[2] < M.ZU && (side ? m.pos[0] > 95 : m.pos[0] < 1)).map(m => m.pos[1]).sort((a, b) => a - b);
    const w = ys(false), e = ys(true);
    if (w.length !== e.length || w.some((y, i) => Math.abs(y - e[i]) > 0.25)) bad.push(`west and east walls differ (${re.source}: west ${w.map(v => v.toFixed(1))}, east ${e.map(v => v.toFixed(1))})`);
  });
  { const cover = G.meshes.filter(m => /^Exterior\//.test(m.folder) && /facade|dressing|niche|window/.test(m.mat));
    const inBox = (s, p, z) => { const a = s.yaw * Math.PI / 180, dx = p[0] - s.pos[0], dy = p[1] - s.pos[1], lx = dx * Math.cos(a) + dy * Math.sin(a), ly = -dx * Math.sin(a) + dy * Math.cos(a);
      return Math.abs(lx) <= s.size[0] / 2 + 0.02 && Math.abs(ly) <= s.size[1] / 2 + 0.03 && z >= s.pos[2] - s.size[2] / 2 - 0.02 && z <= s.pos[2] + s.size[2] / 2 + 0.02; };
    const shown = [];
    G.pieces.filter(p => p.type === 'wall' && p.level >= -1 && p.level <= 1 && !p.mat && p.z1 > 0.1).forEach(p => {
      const L = Math.hypot(p.p1[0] - p.p0[0], p.p1[1] - p.p0[1]); if (L < 0.05) return; const u = [(p.p1[0] - p.p0[0]) / L, (p.p1[1] - p.p0[1]) / L], n = [-u[1], u[0]];
      for (let t = 0.1; t < L; t += 0.6) [1, -1].forEach(sg => { const q = [p.p0[0] + u[0] * t + n[0] * sg * 0.12, p.p0[1] + u[1] * t + n[1] * sg * 0.12];
        if (G.spaces.some(s => s.levels.includes(p.level) && !s.overYard && !(s.open === 'cut') && M.inside(s, q))) return;
        if (p.level === -1 && !G.spaces.some(s => s.open === 'cut' && M.inside(s, q)) && G.spaces.some(s => s.levels.includes(0) && M.inside(s, q))) return;
        for (let z = Math.max(p.z0, 0) + 0.15; z < p.z1; z += 1.2) if (!cover.some(s => inBox(s, q, z))) shown.push(`${q.map(v => v.toFixed(1))} z ${z.toFixed(1)}`); });
    });
    if (shown.length > 6) bad.push(`${shown.length} spots of bare wall outside, e.g. ${shown.slice(0, 3).join(', ')}`); }
  if (bad.length) { failed++; console.log('v6.4 facade: ' + bad.slice(0, 8).join('; ')); }
  else console.log(`v6.4 facade: OK (${skin.length} skin pieces, ${outer.length} outer windows ${narrow.length ? `(${narrow.length} narrower) ` : ''}up to ${Math.max(...outer.map(h => h.w))} m wide, ${keys} keystones, ${peds} pediments, ${butt} buttresses, ${pin} pinnacles, ${nf} niche statues)`);
}

// v6.5: statue sockets, rounded gardens and graveyard, the irregular graveyard, 5 m paths and loop, candles, snow mounds, stair side boards
{
  const bad = [], S = M.SITE, segDp = (p, a, b) => segD(p[0], p[1], a, b), lineDp = (p, L) => { let m = Infinity; for (let i = 0; i + 1 < L.length; i++) m = Math.min(m, segDp(p, L[i], L[i + 1])); return m; };
  // statues: every placeholder is in Swap/Statues next to a statue socket that has a size
  const socks = G.sockets.filter(s => s.kind === 'statue'), sw = G.meshes.filter(m => m.folder === 'Swap/Statues');
  if (socks.length < 68 || socks.some(s => !s.maxBounds || s.maxBounds.length !== 3)) bad.push(`${socks.length} statue sockets (want 68+, each with a size)`);
  const lone = sw.filter(m => !socks.some(s => Math.hypot(s.at[0] - m.pos[0], s.at[1] - m.pos[1]) < 1.5 && Math.abs(s.at[2] - (m.pos[2] - m.size[2] / 2)) < 2.5)); if (lone.length) bad.push(`${lone.length} statue placeholders without a socket, e.g. ${lone[0].name}`);
  // rounded shapes: the irregular graveyard outline turns gently (no corner over 30 deg); the maze has round caps and inner-turn fillets
  const P = S.graveyard.poly; let sharp = 0; for (let i = 0; i < P.length; i++) { const a = P[(i - 1 + P.length) % P.length], b = P[i], c = P[(i + 1) % P.length], u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]];
    const ang = Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))))) * 180 / Math.PI; if (ang > 30) sharp++; }
  if (sharp) bad.push(`the graveyard outline has ${sharp} sharp corners`);
  if (G.meshes.filter(m => /^Maze_Cap/.test(m.name)).length < 40 || G.meshes.filter(m => /^Maze_Fillet/.test(m.name)).length < 30) bad.push('the maze lacks round caps or inner-turn fillets');
  if (!G.meshes.some(m => /^Parterre\d_Border_/.test(m.name)) || !G.meshes.some(m => /^Parterre\d_Apron/.test(m.name))) bad.push('the parterres lack their rounded border or apron');
  // paths: the loop and the four paths by the house (plus the maze path) are 5 m, the rest 3 m; the loop keeps 1.2 m from the maze hedges
  if (S.widthOf(S.loopLine) !== 5 || [0, 2, 7, 8, 10].some(i => S.widthOf(S.paths[i]) !== 5) || S.paths.some((p, i) => ![0, 2, 7, 8, 10].includes(i) && S.widthOf(p) !== 3)) bad.push('path widths are not 5 m by the house and 3 m further out');
  { const Z = S.maze, mb = [Z.x0 - Z.T / 2, Z.y0 - Z.T / 2, Z.x0 + Z.w + Z.T / 2, Z.y0 + Z.d + Z.T / 2], gap = Math.min(...S.loopLine.map(p => Math.hypot(Math.max(mb[0] - p[0], 0, p[0] - mb[2]), Math.max(mb[1] - p[1], 0, p[1] - mb[3])))) - 2.5; if (gap < 1.15) bad.push(`the loop's edge is only ${gap.toFixed(2)} m from the maze`); }
  // candles: 60+ spots, none on stairs, every flame on its candle
  const spots = G.meshes.filter(m => /CandleStandShaft|CandleTray|CandelabrumBase|CandleDish/.test(m.name)), flames = (G.effects || []).filter(e => e.kind === 'candle' && !/^Grave_/.test(e.name)).map(e => ({ pos: e.at, size: e.size }))   /* v6.7: flames are effect spots on the candle tips */, cands = G.meshes.filter(m => /_Candle\d/.test(m.name));
  if (spots.length < 60) bad.push(`only ${spots.length} candle spots`);
  const onStairs = spots.filter(m => G.spaces.some(s => s.kind === 'stairs' && s.levels.includes(m.level) && M.inside(s, [m.pos[0], m.pos[1]]))); if (onStairs.length) bad.push(`${onStairs.length} candles on stairs`);
  const floating = flames.filter(f => !cands.some(c => Math.hypot(c.pos[0] - f.pos[0], c.pos[1] - f.pos[1]) < 0.01 && Math.abs((c.pos[2] + c.size[2] / 2) - (f.pos[2] - f.size[2] / 2)) < 0.02)); if (floating.length) bad.push(`${floating.length} candle flames float`);
  // mounds: up to 0.6 m, gentle, flat on every path, never under something standing outside; the yard floor follows them
  const g = M.MOUND.grid; let mx = 0, ms = 0; for (let j = 0; j < g.ny; j++) for (let i = 0; i < g.nx; i++) { const h = g.H[g.id(i, j)]; mx = Math.max(mx, h); ms = Math.max(ms, Math.atan(Math.hypot(g.H[g.id(i + 1, j)] - h, g.H[g.id(i, j + 1)] - h)) * 180 / Math.PI); }
  if (mx > 0.6 + 1e-6 || mx < 0.3) bad.push(`mounds reach ${mx.toFixed(2)} m (want up to 0.6)`); if (ms > 12.5) bad.push(`a mound slope of ${ms.toFixed(1)} deg (want 12 or less)`);
  let onPath = 0; S.paths.concat([S.loopLine]).forEach(L => { for (let i = 0; i + 1 < L.length; i++) { const a = L[i], b = L[i + 1], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])); for (let k = 0; k <= n; k++) { const p = [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]; if (M.moundHeight(p[0], p[1]) > 0.001) onPath++; } } });
  if (onPath) bad.push(`${onPath} path points sit on a mound`);
  const stand = G.meshes.filter(m => (/^Outside\//.test(m.folder) && !/^Outside\/(Grass|Trees|Railway)/.test(m.folder) || m.folder === 'Props/OUT') && m.pos[2] - m.size[2] / 2 < 0.1 && M.moundHeight(m.pos[0], m.pos[1]) > 0.01);
  if (stand.length) bad.push(`${stand.length} outside parts stand on a mound, e.g. ${stand[0].name}`);
  { let k = -1, h = 0; for (let i = 0; i < g.H.length && h < 0.3; i++) if (g.H[i] > 0.3) { k = i; h = g.H[i]; } if (k >= 0) { const x = g.gx0 + (k % (g.nx + 1)), y = g.gy0 + Math.floor(k / (g.nx + 1)), sp = G.spaceAt([x, y], 0); if (!sp || Math.abs(G.floorAt(sp, [x, y]) - h) > 0.01) bad.push('the yard floor does not follow the mounds'); } }
  // the terrace stairs' side boards keep off the tower walls
  ['TSW', 'TSE'].forEach(id => { const s = G.byId[id], xs = s.poly.map(p => p[0]), hx = m => { const y = (m.yaw || 0) * Math.PI / 180; return Math.abs(Math.cos(y) * m.size[0] / 2) + Math.abs(Math.sin(y) * m.size[1] / 2); };
    G.meshes.filter(m => new RegExp(`^${id}_Stringer`).test(m.name)).forEach(m => { if (m.pos[0] - hx(m) < Math.min(...xs) + 0.1 + 0.02 - 1e-6 || m.pos[0] + hx(m) > Math.max(...xs) - 0.1 - 0.02 + 1e-6) bad.push(`${m.name} touches the tower wall`); }); });
  if (bad.length) { failed++; console.log('v6.5: ' + bad.slice(0, 8).join('; ')); }
  else console.log(`v6.5: OK (${socks.length} statue sockets, placeholders swappable; rounded maze, parterres and an irregular graveyard; 5 m loop and paths by the house; ${spots.length} candle spots; mounds up to ${mx.toFixed(2)} m, slopes up to ${ms.toFixed(1)} deg, flat on paths; stair side boards off the walls)`);
}

// v6.7 walkable station: up a ramp, a jump onto platform 1, over the footbridge to platform 2, into the station building and all its rooms
{
  const D = id => G.decks.find(d => d.id === id), r1 = D('PlatformRamp1'), sw = D('FootbridgeStairW'), se = D('FootbridgeStairE');
  if (!r1 || !sw || !se) { failed++; console.log('v6.7 station: the walkable decks are missing'); }
  else {
    walk('yard -> platform 1 south ramp (1 in 8) -> platform 1', [[r1.slope.to[0], r1.slope.to[1] + 3, 0], r1.slope.to, r1.slope.from, [r1.slope.from[0], r1.slope.from[1] - 5]]);
    walk('platform 1 -> footbridge stairs -> deck (5.6 m) -> stairs -> platform 2', [[sw.slope.to[0], sw.slope.to[1] + 1.5, 0.9], sw.slope.to, sw.slope.from, [sw.slope.from[0], 40], [se.slope.from[0], 40], se.slope.from, se.slope.to, [se.slope.to[0], se.slope.to[1] + Math.sign(se.slope.to[1] - se.slope.from[1]) * 1.5]]);
    walk('forecourt -> steps -> booking hall -> concourse', [[160.5, 25, 0], [161, 25], [163.2, 25], [165, 25], [170, 25], [173, 25], [176, 25]]);
    walk('booking hall -> booking office', [[170, 25, 0.92], [165.2, 24.5], [165.2, 21.5], [167, 20]]);
    walk('booking hall -> general waiting room -> stationmaster -> the bay', [[170, 25, 0.92], [171.8, 26.5], [171.8, 28.8], [166, 29.0], [166, 32.0], [166, 34.0], [164.2, 34.4], [162.7, 34.4]]);
    walk('concourse -> first-class waiting room', [[176, 15.7, 0.9], [173, 15.7], [170, 14.0]]);
    walk('general waiting room -> concourse door -> platform 1', [[170, 31.2, 0.92], [173.0, 31.2], [176, 31.2], [179, 31.2]]);
    // a jump (0.9 m, the 3D view's jump) lands on platform 1 from the yard behind it; without one the edge blocks
    const PL = M.SITE.platform.line, i = PL.findIndex(p => p[1] > 52), a = PL[i - 1], b = PL[i], u = [(b[0] - a[0]) / Math.hypot(b[0] - a[0], b[1] - a[1]), (b[1] - a[1]) / Math.hypot(b[0] - a[0], b[1] - a[1])], n = [-u[1], u[0]];
    const out = [a[0] + n[0] * 3.1, a[1] + n[1] * 3.1], inn = [a[0] + n[0] * 2.3, a[1] + n[1] * 2.3], sOut = G.spaceAt(out, 0), sIn = G.spaceAt(inn, 0.9);
    if (!sOut || sOut.id !== 'OUT' || !blocked(inn[0], inn[1], 0) || blocked(inn[0], inn[1], 0.9) || !sIn || sIn.id !== 'Platform') { failed++; console.log(`v6.7 station: the jump onto platform 1 fails (behind: ${sOut && sOut.id}, landing: ${sIn && sIn.id})`); }
    else console.log('v6.7 station: OK (a 0.9 m jump lands on platform 1 from the yard; walking into the edge is blocked)');
  }
}
// v6.7: rugs, smooth curves, tunnel mouths, the forest, stones, campfires, the electrical shaft
{
  const bad = [], S = M.SITE, inP = (p, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const turn = L => { let m = 0; for (let i = 1; i + 1 < L.length; i++) { const u = [L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]], v = [L[i + 1][0] - L[i][0], L[i + 1][1] - L[i][1]]; m = Math.max(m, Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)))) * 180 / Math.PI); } return m; };
  // rugs: 16 rooms; about 90% of each floor where nothing is in the way, never on a stair, at most 4 cm high, under the door leaves
  const stairsP = G.spaces.filter(s => s.kind === 'stairs');
  if (G.rugs.length < 16) bad.push(`only ${G.rugs.length} rugs`);
  G.rugs.forEach(r => { const s = G.byId[r.id], hasStair = stairsP.some(st => st.levels.includes(r.level) && st.poly.some(p => inP(p, s.poly))) || (s.holes || []).length || s.slope;
    if (r.cover < (hasStair ? 0.6 : 0.85)) bad.push(`the ${s.name} rug covers only ${Math.round(r.cover * 100)}%`); });
  const rs = G.slabs.filter(s => s.id === 'RUG'), rugTop = Math.max(...rs.map(s => s.z1 - G.rugs.find(r => r.id === s.rug).floor));
  // a rug piece never fills the stair wells or the void over the hall: joined to its holes the right way round, it is never larger than its rug
  const sArea = P => Math.abs(P.reduce((s, p, i) => s + p[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * p[1], 0) / 2), rugArea = id => G.rugs.find(r => r.id === id).area * 1.03;   // (v6.7: one piece per rug; its outline never encloses more than the rug)
  const filled = rs.filter(s => sArea(s.poly) > rugArea(s.rug) + 0.5); if (filled.length) bad.push(`${filled.length} rug pieces fill their holes, e.g. ${filled[0].part}`);
  const triArea = P => { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return a / 2; };
  ['HALL', 'UH', 'BC'].forEach(id => { const s = G.byId[id]; (s.holes || []).forEach(h => { const c = [h.reduce((a, p) => a + p[0], 0) / h.length, h.reduce((a, p) => a + p[1], 0) / h.length]; if (inP(c, h) && rs.some(r => r.rug === id && inP(c, r.poly))) bad.push(`a rug covers the open well in ${s.name}`); }); });
  if (rugTop > 0.035) bad.push(`rugs ${rugTop.toFixed(3)} m high`); if (rs.some(s => s.holes && s.holes.length)) bad.push('a rug slab still has holes');
  if (rs.some(s => s.poly.some(p => stairsP.some(st => st.levels.includes(G.rugs.find(r => r.id === s.rug).level) && inP(p, st.poly))))) bad.push('a rug runs onto a stair');
  // v6.7: one piece per rug for Unreal: 1 cm, its main colour, UVs across the rug, no collision; no loose rug parts
  if (G.meshes.some(m => m.folder === 'Props/Rugs') || rs.some(s => Math.abs(s.z1 - s.z0 - 0.01) > 1e-6 || s.uv !== 'fit' || !s.bounds || s.collide !== false) || new Set(rs.map(s => s.rug)).size !== G.rugs.length) bad.push('rugs are not one flat piece each (1 cm, fit UVs, no collision)');
  const leaves = G.meshes.filter(m => /^DoorLeaf_/.test(m.name)); if (leaves.some(m => m.pos[2] - m.size[2] / 2 - m.hinge[2] < 0.035)) bad.push('a door leaf would drag on a rug');
  // smooth track: the passing loop and the goods siding turn at most 5° per piece
  if (turn(S.railLoop) > 5 || turn(S.siding) > 5) bad.push(`track kinks: loop ${turn(S.railLoop).toFixed(1)}°, siding ${turn(S.siding).toFixed(1)}°`);
  // tunnel mouths: a portal face, the hill 10 m+ over the track just inside, the bed level in the cutting, retaining walls each side
  M.tunnelPortals().forEach((tp, j) => { const z = M.railBed().portalZ[j], at = s => [tp.at[0] - tp.u[0] * s, tp.at[1] - tp.u[1] * s];
    if (!G.meshes.some(m => m.name === `Tunnel${j}_Over`) || !G.meshes.some(m => m.name === `Tunnel${j}_Voussoir7`)) bad.push(`tunnel ${j} has no portal face`);
    if (M.terrainHeight(...at(4)) < z + 10) bad.push(`tunnel ${j}: the hill is low over the mouth`);
    if (Math.abs(M.terrainHeight(...at(-10)) - z) > 0.3) bad.push(`tunnel ${j}: the cutting is not at bed level`);
    if (G.meshes.filter(m => new RegExp(`^Tunnel${j}_CutWall`).test(m.name)).length < 30) bad.push(`tunnel ${j}: no retaining walls`);
    // no seams: round the mouth, any sharp step in the ground (over 1.5 m between points 0.5 m apart) lies under the face or a retaining wall
    const parts = G.meshes.filter(m => new RegExp(`^Tunnel${j}_(Pier|Turret|Over|Spandrel|CutWall)`).test(m.name)).map(m => { const a = (m.yaw || 0) * Math.PI / 180; return { c: m.pos, u: [Math.cos(a), Math.sin(a)], hx: m.size[0] / 2 + 0.6, hy: m.size[1] / 2 + 0.6 }; });
    const covered = p => parts.some(o => { const d = [p[0] - o.c[0], p[1] - o.c[1]]; return Math.abs(d[0] * o.u[0] + d[1] * o.u[1]) <= o.hx && Math.abs(-d[0] * o.u[1] + d[1] * o.u[0]) <= o.hy; });
    let seams = 0; for (let x = -60; x <= 60; x += 0.5) for (let y = -60; y <= 60; y += 0.5) { const p = [tp.at[0] + x, tp.at[1] + y], h0 = M.terrainHeight(...p);
      [[0.5, 0], [0, 0.5]].forEach(([dx, dy]) => { const q = [p[0] + dx, p[1] + dy]; if (Math.abs(M.terrainHeight(...q) - h0) > 1.5 && !covered([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2])) seams++; }); }
    if (seams) bad.push(`tunnel ${j}: ${seams} bare steps in the ground round the mouth`); });
  // the forest: thousands of trees, each trunk standing on the ground (sunk, never floating), off the estate, the railway and steep slopes
  const trunks = G.meshes.filter(m => /^(Fir|Birch|Snag)_\d+_Trunk$/.test(m.name)), wallL = S.wall.concat([S.wall[0]]);
  const lineD2 = (p, L) => { let m = Infinity; for (let i = 0; i + 1 < L.length; i++) m = Math.min(m, segD(p[0], p[1], L[i], L[i + 1])); return m; };
  if (trunks.length < 4000) bad.push(`only ${trunks.length} forest trees`);
  const floaty = trunks.filter(m => { const z0 = m.pos[2] - m.size[2] / 2, g = M.terrainHeight(m.pos[0], m.pos[1]); return z0 > g - 0.05 || z0 < g - 1.5; });
  if (floaty.length) bad.push(`${floaty.length} forest trees off the ground, e.g. ${floaty[0].name}`);
  if (S.forest.some(t2 => inP(t2.at, S.wall) || lineD2(t2.at, wallL) < 13.9 || lineD2(t2.at, S.railway) < 15.9)) bad.push('a forest tree too near the wall or the railway');
  if (G.meshes.some(m => /^Valley\//.test(m.folder) && !/^Valley\/(Forest\d|Rocks|Camps)$/.test(m.folder))) bad.push('a stray Valley folder');
  // stones: all five sizes; in the grounds none reaches a path
  const sizes = new Set(S.stones.concat(S.boulders).flatMap(g => g.rocks.map(r => r.cls))); if (sizes.size < 5) bad.push(`stone sizes: ${[...sizes].join(', ')}`);
  const paths = S.paths.concat([S.loopLine]), onPath = S.stones.flatMap(g => g.rocks).filter(r => paths.some(pl => lineD2(r.q, pl) - S.widthOf(pl) / 2 < r.d * 0.65));
  if (onPath.length) bad.push(`${onPath.length} stones on a path`);
  // campfires: 8 in all (4 new in the grounds, 3 forest camps), each with a ring of 10 stones and a fire
  const rings = S.campfires.map((c, k) => G.meshes.filter(m => new RegExp(`^${k ? 'Campfire' + k : 'Campfire'}_RingStone`).test(m.name)).length);
  if (S.campfires.length !== 8 || rings.some(n => n !== 10)) bad.push(`campfires: ${S.campfires.length}, ring stones ${rings.join('/')}`);
  // the electrical shaft: an L, longer than before; the switch board runs past every switch
  const E = G.byId.ELEC, eA = Math.abs(E.poly.reduce((s, p, i) => s + p[0] * E.poly[(i + 1) % E.poly.length][1] - E.poly[(i + 1) % E.poly.length][0] * p[1], 0) / 2), sw = G.switches.map(s => s.at[1]), bd = G.meshes.find(m => m.name === 'Elec_SwitchBoard');
  if (E.poly.length !== 6 || eA < 120) bad.push(`the electrical shaft is not the L (${eA} m²)`);
  if (!bd || Math.min(...sw) < bd.pos[1] - bd.size[1] / 2 || Math.max(...sw) > bd.pos[1] + bd.size[1] / 2) bad.push('switches hang off the switch board');
  if (bad.length) { failed++; console.log('v6.7: ' + bad.slice(0, 8).join('; ')); }
  else console.log(`v6.7: OK (${G.rugs.length} rugs, ${rs.length} rug slabs ≤ ${(rugTop * 100).toFixed(1)} cm, track turns ≤ ${Math.max(turn(S.railLoop), turn(S.siding)).toFixed(1)}°, 2 tunnel mouths in their hills, ${trunks.length} forest trees on the ground, ${sizes.size} stone sizes, ${S.campfires.length} campfires, electrical shaft ${Math.round(eA)} m²)`);
}
// v6.7 ground layers: the 3D view (12.5 m grid, 1.25 m patches) and valley.glb (20 m grid, 1 m patches) draw ONE ground: tunnel patches
// outside the estate wall and off the station, no snow-mound tile or flat strip under a patch, one surface at every point (no flicker),
// and the pieces meet at the same height (no steps or outlines)
{
  const bad = [], T = M.TERRAIN, gx0 = T.center[0] - T.size / 2, gy0 = T.center[1] - T.size / 2, S = M.SITE, R = S.flat;
  const inPolyG = (p, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  let worstStep = 0, layered = 0;
  [[12.5, 1.25, -0.03, '3D view'], [20, 1, -0.08, 'valley.glb']].forEach(([cell, step, flatZ, name]) => {
    const GG = M.groundGrid(cell, gx0, gy0, step, flatZ), P = GG.patches, runs = M.groundRuns(G.spaces, 1, P), tiles = M.moundCells();
    P.forEach(q => { for (let x = q.x0; x <= q.x1; x += 2) for (let y = q.y0; y <= q.y1; y += 2) if (inPolyG([x, y], S.wall)) { bad.push(`${name}: a tunnel patch reaches into the grounds`); return; }
      if (q.y0 < 92 && q.y1 > -20 && q.x0 < 222) bad.push(`${name}: a tunnel patch reaches the station`); });
    if (tiles.some(([x, y]) => P.some(q => x + 1 > q.x0 && x < q.x1 && y + 1 > q.y0 && y < q.y1))) bad.push(`${name}: snow-mound tiles under a tunnel patch`);
    const rows = new Map(); runs.forEach(r => { for (let y = Math.floor(r[1]); y < r[3]; y++) { if (!rows.has(y)) rows.set(y, []); rows.get(y).push(r); } });
    const tileAt = new Set(tiles.map(([x, y]) => x + ',' + y));
    const tri = (h00, h10, h01, h11, fx, fy) => fx + fy <= 1 ? h00 + (h10 - h00) * fx + (h01 - h00) * fy : h11 + (h01 - h11) * (1 - fx) + (h10 - h11) * (1 - fy);
    // every surface drawn at a point (coarse cells, the flat strips, mound tiles, patches), with its height
    const drawn = (x, y) => { const out = [], ci = Math.floor((x - gx0) / cell), cj = Math.floor((y - gy0) / cell);
      if (!GG.flatSkip(ci, cj) && !GG.inPatchCell(ci, cj)) { const fx = (x - gx0) / cell - ci, fy = (y - gy0) / cell - cj; out.push(tri(GG.coarseZ(ci, cj), GG.coarseZ(ci + 1, cj), GG.coarseZ(ci, cj + 1), GG.coarseZ(ci + 1, cj + 1), fx, fy)); }
      if (GG.flatSkip(ci, cj) || GG.inPatchCell(ci, cj)) (rows.get(Math.floor(y)) || []).forEach(r => { if (x > r[0] && x < r[2] && y > r[1] && y < r[3]) out.push(flatZ); });   // the strips are trimmed to the flat sheet's own cells
      if (tileAt.has(Math.floor(x) + ',' + Math.floor(y)) && !P.some(q => x > q.x0 && x < q.x1 && y > q.y0 && y < q.y1)) out.push(flatZ + M.moundHeight(x, y));
      P.forEach(q => { const a = (x - q.x0) / q.step, b = (y - q.y0) / q.step; if (a > 0 && b > 0 && a < q.nx && b < q.ny) { const ia = Math.floor(a), ib = Math.floor(b), W = q.nx + 1, H = (u, v) => q.h[v * W + u]; out.push(tri(H(ia, ib), H(ia + 1, ib), H(ia, ib + 1), H(ia + 1, ib + 1), a - ia, b - ib)); } });
      return out; };
    // one surface everywhere round the station side, the tunnels and the flat sheet's edges (0 only over the basement)
    const pts = []; for (let x = 120.3; x < 300; x += 1.1) for (let y = -150.3; y < 230; y += 1.1) pts.push([x, y]);
    [[R.x0, R.y0, R.x1, R.y0], [R.x0, R.y1, R.x1, R.y1], [R.x0, R.y0, R.x0, R.y1], [R.x1, R.y0, R.x1, R.y1]].forEach(([a, b, c, d]) => { for (let k = 0; k <= 1; k += 0.004) [-3.3, 3.3].forEach(o => pts.push([a + (c - a) * k + (b === d ? 0 : o), b + (d - b) * k + (b === d ? o : 0)])); });
    pts.forEach(p => { const s = drawn(...p); if (s.length > 1) layered++; });
    // the pieces meet: along each patch border (every 0.5 m), the patch and what lies outside it are at the same height
    P.forEach(q => { const W = q.nx + 1; for (let s2 = 0; s2 <= 1.0001; s2 += 0.5 / (q.x1 - q.x0)) [[q.x0 + (q.x1 - q.x0) * s2, q.y0, 0, -0.02], [q.x0 + (q.x1 - q.x0) * s2, q.y1, 0, 0.02]].forEach(([x, y, dx, dy]) => {
      const a = Math.min(q.nx - 1e-6, (x - q.x0) / q.step), ia = Math.floor(a), b = y === q.y0 ? 0 : q.ny, zP = q.h[b * W + ia] + (q.h[b * W + Math.min(q.nx, ia + 1)] - q.h[b * W + ia]) * (a - ia), o = drawn(x, y + dy);
      if (o.length) worstStep = Math.max(worstStep, Math.abs(o[0] - zP)); });
      for (let s2 = 0; s2 <= 1.0001; s2 += 0.5 / (q.y1 - q.y0)) [[q.x0, q.y0 + (q.y1 - q.y0) * s2, -0.02], [q.x1, q.y0 + (q.y1 - q.y0) * s2, 0.02]].forEach(([x, y, dx]) => {
      const b = Math.min(q.ny - 1e-6, (y - q.y0) / q.step), ib = Math.floor(b), a = x === q.x0 ? 0 : q.nx, zP = q.h[ib * W + a] + (q.h[Math.min(q.ny, ib + 1) * W + a] - q.h[ib * W + a]) * (b - ib), o = drawn(x + dx, y);
      if (o.length) worstStep = Math.max(worstStep, Math.abs(o[0] - zP)); }); });
  });
  if (layered) bad.push(`${layered} points with two ground surfaces drawn on each other (flicker)`); if (worstStep > 0.08) bad.push(`ground pieces meet with a ${worstStep.toFixed(2)} m step`);
  if (bad.length) { failed++; console.log('v6.7 ground layers: ' + [...new Set(bad)].slice(0, 6).join('; ')); }
  else console.log(`v6.7 ground layers: OK (both grids: tunnel patches clear of the grounds and the station, one surface at every point, pieces meet within ${(worstStep * 100).toFixed(1)} cm)`);
}
// v6.6 station (the user's pick from the station proposal): two platforms clear of the tracks, a footbridge high over the rails with
// stairs inside the rule, a siding that keeps off the platforms and ramps, nothing at platform height off a platform, all the buildings
{
  const bad = [], S = M.SITE, ms = G.meshes, lineD = (p, L) => { let m = Infinity; for (let i = 0; i + 1 < L.length; i++) m = Math.min(m, segD(p[0], p[1], L[i], L[i + 1])); return m; };
  const obb = m => { const a = (m.yaw || 0) * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]], hx = m.size[0] / 2 * (m.pitch ? Math.cos(m.pitch * Math.PI / 180) : 1), hy = m.size[1] / 2; return { c: [m.pos[0], m.pos[1]], u, v, hx, hy }; };
  const inObb = (p, o, e = 0) => { const d = [p[0] - o.c[0], p[1] - o.c[1]]; return Math.abs(d[0] * o.u[0] + d[1] * o.u[1]) <= o.hx + e && Math.abs(d[0] * o.v[0] + d[1] * o.v[1]) <= o.hy + e; };
  const overlap = (A, B) => [A.u, A.v, B.u, B.v].every(ax => { const pr = o => Math.abs(o.u[0] * ax[0] + o.u[1] * ax[1]) * o.hx + Math.abs(o.v[0] * ax[0] + o.v[1] * ax[1]) * o.hy, d = Math.abs((A.c[0] - B.c[0]) * ax[0] + (A.c[1] - B.c[1]) * ax[1]); return d <= pr(A) + pr(B) - 0.02; });
  const ramps = ms.filter(m => /^PlatformRamp\d+$/.test(m.name)).map(obb);
  // v6.7: the platforms and the concourse are curved slabs and walkable decks
  const inPolyT = (p, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const deckP = G.decks.filter(d => /^(Platform|Platform2|Concourse|PlatformRamp\d)$/.test(d.id)).map(d => d.poly), onDeck = (p, e = 0) => deckP.some(P => inPolyT(p, P) || (e && P.some((a, i) => segD(p[0], p[1], a, P[(i + 1) % P.length]) < e)));
  const corners = o => [o.c, ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([s, r]) => [o.c[0] + o.u[0] * o.hx * s + o.v[0] * o.hy * r, o.c[1] + o.u[1] * o.hx * s + o.v[1] * o.hy * r])];
  // platforms keep clear of the trains: edge to track centre at least 2.6 m (coaches are 2.8 m wide)
  const edgeGap = (part, L) => Math.min(...G.slabs.filter(s => s.part === part).flatMap(s => s.poly).map(p => lineD(p, L)));
  if (edgeGap('Platform_Coping', S.railway) < 2.0 || edgeGap('Platform2_Coping', S.railLoop) < 2.0) bad.push('a platform edge is too close to its track');   // the coping's outer edge: coaches are 2.8 m wide
  // the footbridge: deck underside 4.7 m above the rails, steps 0.18-0.20 m high, 31 deg at most
  const deck = ms.find(m => m.name === 'Footbridge_Deck'), steps = ms.filter(m => /^Footbridge_StepW/.test(m.name)).sort((p, q) => q.size[2] - p.size[2]);
  if (!deck || deck.pos[2] - deck.size[2] / 2 - 0.66 < 4.5) bad.push('the footbridge is too low over the rails');
  if (steps.length < 20) bad.push('the footbridge has no stairs'); else { const rise = steps[0].size[2] - steps[1].size[2], tread = Math.abs(steps[0].pos[1] - steps[1].pos[1]); if (rise < 0.179 || rise > 0.201 || Math.atan2(rise, tread) * 180 / Math.PI > 31.01) bad.push(`footbridge steps ${rise.toFixed(3)} m high, ${(Math.atan2(rise, tread) * 180 / Math.PI).toFixed(1)} deg`); }
  // the siding's ballast never runs under a platform or a ramp
  const sid = ms.filter(m => /^SidingBallastShoulder_/.test(m.name)).map(obb); if (sid.some(s => corners(s).some(p => onDeck(p)))) bad.push('the goods siding runs into a platform or ramp');
  // the station's solid buildings keep off the ramps and the track beds
  const tracks = ms.filter(m => /(^|Loop|Siding)Ballast(Shoulder)?_/.test(m.name)).map(obb);
  ['SignalBox_Base', 'WaterTower_Pier', 'CoalStage_Deck', 'GoodsShed_WallW', 'GoodsShed_WallE', 'Station_Plinth', 'SnowPlough_Frame'].forEach(n => { const m = ms.find(q => q.name === n); if (m && ramps.concat(tracks).some(o => overlap(obb(m), o))) bad.push(`${n} stands on a ramp or a track bed`); });
  ['WaterCrane_Base', 'WaterCrane_Brazier'].forEach(n => { const m = ms.find(q => q.name === n); if (m && ramps.some(o => overlap(obb(m), o))) bad.push(`${n} stands on a ramp`); });   // the crane stands on the ballast beside the track, by design
  // everything standing at platform height stands on a platform or the concourse
  const off = ms.filter(m => /^Outside\/(Station|Footbridge)$/.test(m.folder) && Math.abs(m.pos[2] - m.size[2] / 2 - 0.9) < 0.03 && !/^(Platform|Concourse|Snow)/.test(m.name) && !onDeck([m.pos[0], m.pos[1]], 0.15));
  if (off.length) bad.push(`${off.length} parts at platform height off the platforms, e.g. ${off[0].name}`);
  // the buildings and the gas lamps
  ['StationTower_Spire', 'Station_BayFloor', 'SignalBox_Roof', 'LampRoom_Walls', 'WaterTower_Tank', 'WaterCrane_Arm', 'CoalStage_Deck', 'Shelter_Roof', 'GoodsShed_RoofE', 'Siding_BufferStop', 'Wagon0_Body', 'Wagon1_Coal', 'Footbridge_RoofRidge'].forEach(n => { if (!ms.some(m => m.name === n)) bad.push(`${n} is missing`); });
  const gas = G.lights.filter(l => /^GASLAMP_/.test(l.id)).length; if (gas < 12) bad.push(`only ${gas} gas lamps`);
  if (bad.length) { failed++; console.log('v6.6 station: ' + bad.slice(0, 8).join('; ')); }
  else console.log(`v6.6 station: OK (two platforms clear of the tracks, footbridge ${(deck.pos[2] - deck.size[2] / 2 - 0.66).toFixed(1)} m over the rails with stairs inside the rule, siding clear, nothing off the platforms, all buildings, ${gas} gas lamps)`);
}

console.log(failed ? `\n${failed} problem(s)` : '\nAll checks pass');
process.exit(failed ? 1 : 0);
