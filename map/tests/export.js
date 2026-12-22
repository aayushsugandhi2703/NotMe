// Export test: reads the built GLB files (run node map/build.js first).
// Checks: every primitive has UVs (TEXCOORD_0); doors, vent hatches and switches are their own nodes pivoted at the hinge;
// the valley is in its own file; the mansion file's bounding box stays small (so Unreal can cull the mountains apart).
// Run: node map/tests/export.js   (exit code 1 if anything fails)
const fs = require('fs');
const path = require('path');
const M = require('../map-data.js');
const G = M.build();
const OUT = path.join(__dirname, '..', 'out');
let failed = 0;
const fail = msg => { failed++; console.log('FAIL: ' + msg); };

const readGLB = file => {
  const b = fs.readFileSync(file), len = b.readUInt32LE(12);
  return JSON.parse(b.slice(20, 20 + len).toString('utf8'));
};
const mansionFile = path.join(OUT, 'mansion.glb'), valleyFile = path.join(OUT, 'valley.glb');
if (!fs.existsSync(mansionFile) || !fs.existsSync(valleyFile)) { console.log('Run node map/build.js first: out/mansion.glb or out/valley.glb is missing'); process.exit(1); }
if (fs.existsSync(path.join(OUT, 'mansion-layout.glb'))) fail('out/mansion-layout.glb should be gone (replaced by mansion.glb + valley.glb)');
const man = readGLB(mansionFile), val = readGLB(valleyFile);

// 1. UVs on every primitive, in both files
[[man, 'mansion.glb'], [val, 'valley.glb']].forEach(([j, name]) => {
  const prims = j.meshes.flatMap(m => m.primitives), noUV = prims.filter(p => p.attributes.TEXCOORD_0 === undefined);
  if (noUV.length) fail(`${name}: ${noUV.length} of ${prims.length} primitives have no TEXCOORD_0`);
  else console.log(`${name}: OK, all ${prims.length} primitives have UVs`);
});

// 2. hinged parts: one node per door leaf, vent hatch and switch, translated to its hinge
{
  const want = G.meshes.filter(m => m.movable && m.hinge), byName = Object.fromEntries(man.nodes.map(n => [n.name, n]));
  const kinds = {}; let bad = 0;
  want.forEach(m => {
    const n = byName[m.name];
    kinds[m.movable] = (kinds[m.movable] || 0) + 1;
    if (!n || !n.translation || !n.extras || n.extras.movable !== m.movable) { bad++; return; }
    const [x, z, y] = n.translation;   // glTF X = x, Y = z, Z = y
    if (Math.hypot(x - m.hinge[0], y - m.hinge[1], z - m.hinge[2]) > 1e-3) bad++;
  });
  const doors = M.MAP.openings.filter(o => o.type !== 'gap' && o.type !== 'shutter' && o.type !== 'rose').length;
  if (bad) fail(`${bad} hinged parts are missing or not pivoted at their hinge`);
  else if ((kinds.door || 0) !== doors * 2) fail(`expected ${doors * 2} door leaves, found ${kinds.door || 0}`);
  else console.log(`Hinged parts: OK (${kinds.door} door leaves, ${kinds.vent || 0} vent hatches, ${kinds.switch || 0} switches, each its own node at its hinge)`);
}

// 2b. v6.5: every socket is an empty node in mansion.glb with its kind; statue sockets carry the biggest size that fits, and every
//     statue placeholder sits in the Swap/Statues folder
{
  const empty = man.nodes.filter(n => n.mesh === undefined), byN = Object.fromEntries(empty.map(n => [n.name, n])), miss = (G.sockets || []).filter(s => !byN[s.name] || byN[s.name].extras.kind !== s.kind);
  const st = (G.sockets || []).filter(s => s.kind === 'statue'), badSt = st.filter(s => !(byN[s.name] && byN[s.name].extras.maxBounds && byN[s.name].extras.maxBounds.length === 3));
  const ph = G.meshes.filter(m => /^(Bust|Figure|Armour|NicheFigure|NicheHeadStone|Statue_\d)/.test(m.name.replace(/^[A-Z]+_/, '')) && m.folder !== 'Swap/Statues');
  if (miss.length || badSt.length || ph.length || !man.nodes.some(n => n.name === 'Swap/Statues')) fail(`sockets: ${miss.length} missing, ${badSt.length} statue sockets without a size, ${ph.length} placeholders outside Swap/Statues`);
  else console.log(`Sockets: OK (${empty.length} empty nodes, ${st.length} statue sockets with sizes, placeholders in Swap/Statues)`);
}

// 3. the mansion is split into folder nodes, not one merged mesh
{
  const folders = man.nodes.filter(n => !n.extras).length;
  if (folders < 10) fail(`mansion.glb has only ${folders} folder nodes`); else console.log(`Folder nodes: OK (${folders})`);
}

// 4. the valley is on its own; the mansion file is compact (the walled grounds and the railway between its two tunnels span about 300 m)
{
  const valPrims = val.meshes.flatMap(m => m.primitives);
  // v6.7: the terrain first (vertex colours), then only the forest sectors, the hill rocks and the forest camps
  if (!val.nodes.length || val.nodes[0].name !== 'valley-mountains' || val.meshes[val.nodes[0].mesh].primitives[0].attributes.COLOR_0 === undefined || val.nodes.slice(1).some(n => !/^Valley\/(Forest\d|Rocks|Camps)$/.test(n.name))) fail('valley.glb should hold the terrain, then only the forest, rocks and camps');
  else console.log('valley.glb: OK (terrain only)');
  const box = [Infinity, -Infinity, Infinity, -Infinity];
  man.nodes.forEach(n => {
    if (n.mesh === undefined) return;   // socket markers (v6.5) have no mesh
    const t = n.translation || [0, 0, 0];
    man.meshes[n.mesh].primitives.forEach(p => { const a = man.accessors[p.attributes.POSITION]; box[0] = Math.min(box[0], a.min[0] + t[0]); box[1] = Math.max(box[1], a.max[0] + t[0]); box[2] = Math.min(box[2], a.min[2] + t[2]); box[3] = Math.max(box[3], a.max[2] + t[2]); });
  });
  const w = box[1] - box[0], d = box[3] - box[2];
  if (Math.max(w, d) > 340) fail(`mansion.glb spans ${w.toFixed(0)} x ${d.toFixed(0)} m (the mountains must stay in valley.glb)`);
  else console.log(`mansion.glb: OK (${w.toFixed(0)} x ${d.toFixed(0)} m, mountains kept out)`);
}

// 5. layout.json for Unreal: doorways, hinges and morphable tags
{
  const L = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'ue5', 'layout.json'), 'utf8'));
  const morph = L.meshes.filter(m => m.morph).length, hinged = L.meshes.filter(m => m.hinge).length;
  if (!L.doorways || L.doorways.length !== M.MAP.openings.filter(o => o.type !== 'gap' && o.type !== 'shutter' && o.type !== 'rose').length) fail('layout.json doorways list is wrong');
  else if (!morph || !hinged) fail('layout.json lacks morphable props or hinged parts');
  else console.log(`layout.json: OK (${L.doorways.length} doorways, ${hinged} hinged parts, ${morph} morphable prop parts)`);
}

// 6. tilted parts, the railway in the model, decals and sconce lights for Unreal
{
  // (v6.7: the icicles are gone; any part pitched up has its +x end higher)
  const tilt = G.meshes.find(m => m.shape === 'cube' && m.pitch > 10 && m.pitch < 80), F = tilt && M.meshFrame(tilt);
  if (!tilt || F(0.5, 0, 0)[2] <= F(-0.5, 0, 0)[2]) fail('pitched parts do not tilt (pitch not applied)');
  else console.log(`Tilted parts: OK (${G.meshes.filter(m => m.pitch).length} pitched meshes; pitch lifts the +x end, e.g. ${tilt.name})`);
  const rail = man.nodes.find(n => n.name === 'Outside/Railway'), parts = ['Loco_Boiler', 'Tender_Body', 'Coach0_Body', /^Canopy_Roof/, 'Signal0_Post'].filter(n => G.meshes.some(m => typeof n === 'string' ? m.name === n : n.test(m.name)));
  if (!rail || parts.length < 5 || G.meshes.filter(m => m.name.startsWith('Sleeper_')).length < 100) fail('the railway (track, train, canopy, signals) is not in mansion.glb');
  else console.log(`Railway: OK (${G.meshes.filter(m => m.name.startsWith('Sleeper_')).length} sleepers, locomotive, tender, 3 coaches, canopy, 2 signals in mansion.glb)`);
  const L = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'ue5', 'layout.json'), 'utf8'));
  const sc = L.lights.filter(l => l.kind === 'sconce'), kinds = [...new Set((L.decals || []).map(d => d.kind))];
  if (!sc.length || sc.some(l => !l.room)) fail('sconce lights missing or without a room');
  else if (['dragmarks', 'scorch', 'puddle', 'footprints'].some(k => !kinds.includes(k))) fail(`decals missing kinds: ${kinds}`);
  else console.log(`layout.json: OK (${sc.length} sconce lights tied to rooms, ${L.decals.length} decal spots: ${kinds.join(', ')})`);
}

// 7. v6 grounds and effects: the wall, the station and the grass are their own nodes; the locomotive carries a SteamEmitter socket;
//    fire lamps and helipad beacons are lights for Unreal; grass and pines are foliage spots
{
  const names = new Set(man.nodes.map(n => n.name)), want = ['Outside/Wall', 'Outside/Station', 'Outside/Train', 'Outside/GardenRail', 'Outside/FireLamps'];   // (v6.7: no grass meshes; grass is foliage spots)
  const L = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'ue5', 'layout.json'), 'utf8'));
  const miss = want.filter(n => !names.has(n)), steam = (L.sockets || []).filter(s => s.name.startsWith('SteamEmitter')), fire = L.lights.filter(l => l.kind === 'fire'), beacons = L.lights.filter(l => l.kind === 'beacon');
  if (miss.length) fail(`mansion.glb lacks nodes: ${miss.join(', ')}`);
  else if (!steam.length) fail('layout.json has no SteamEmitter socket on the locomotive');
  else if (fire.length < 20 || beacons.length !== 16) fail(`layout.json has ${fire.length} fire lights and ${beacons.length} beacons (want 20+ and 16)`);
  else if (!L.foliage || !L.foliage.grass.length || !L.foliage.trees.length) fail('layout.json has no foliage spots');
  else console.log(`Grounds in the model: OK (${want.length} new folders, ${steam.length} steam sockets, ${fire.length} fire lights, ${beacons.length} beacons, ${L.foliage.grass.length} grass clusters, ${L.foliage.trees.length} pines)`);
}

// painting placeholders for Unreal: listed in layout.json with size, yaw and shape; their canvases carry fit UVs
{
  const L = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'ue5', 'layout.json'), 'utf8'));
  const P = L.paintings || [], canv = L.meshes.filter(m => m.painting);
  if (!P.length || canv.length !== P.length || canv.some(m => m.uv !== 'fit') || P.some(p => !['portrait', 'landscape', 'square'].includes(p.shape))) fail(`painting placeholders: ${P.length} listed, ${canv.length} canvases`);
  else console.log(`Paintings: OK (${P.length} placeholders listed for Unreal, canvases with 0-1 UVs)`);
}

// 9. part-level overlap checks (the four issues a bounding-box read of mansion.glb reported; folder boxes always cross the house, so
//    these test each part): no snow inside a room, no grass inside the house, chains above their floors, no buttress hanging over a
//    sunken stair or trench, every statue socket resting on its pedestal or niche
// PART_CHECKS_START
function partChecks(G) {
  const out = [], ms = G.meshes, inP = (p, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const z0 = m => m.pos[2] - m.size[2] / 2, z1 = m => m.pos[2] + m.size[2] / 2, xy = m => [m.pos[0], m.pos[1]];
  const foot = m => { const a = (m.yaw || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), hx = m.size[0] / 2, hy = m.size[1] / 2; return [[0, 0], [-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => [m.pos[0] + u * hx * c - v * hy * s, m.pos[1] + u * hx * s + v * hy * c]); };
  const rooms = G.spaces.filter(s => s.kind !== 'stairs' && !s.open), inRoom = (p, s) => inP(p, s.poly) && !(s.holes || []).some(h => inP(p, h));
  const snow = ms.filter(m => m.folder === 'Exterior/Snow' && rooms.some(s => inRoom(xy(m), s) && z1(m) > s.floor + 0.05 && z0(m) < s.top - 0.05));
  if (snow.length) out.push(`${snow.length} snow pieces inside a room, e.g. ${snow[0].name}`);
  // grass: no blocking grass meshes at all (v6.7: grass comes as foliage with no collision), and no grass foliage spot reaching into the house
  const house = G.spaces.filter(s => s.kind !== 'stairs' && s.levels.some(l => l <= 0)), grassMesh = ms.filter(m => m.folder === 'Outside/Grass');
  if (grassMesh.length) out.push(`${grassMesh.length} grass meshes in the model (they would block players in Unreal)`);
  const sdist = (p, P) => Math.min(...P.map((a, i) => { const b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, u = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0; return Math.hypot(p[0] - a[0] - dx * u, p[1] - a[1] - dy * u); }));
  const grassIn = (G.site.grass || []).filter(g => house.some(s => inRoom(g.c, s) || sdist(g.c, s.poly) < g.r));
  if (grassIn.length) out.push(`${grassIn.length} grass foliage spots reach into the house`);
  const chains = ms.filter(m => m.folder === 'Props/Chains').filter(m => { const s = G.spaceAt(xy(m), z0(m) + 0.3); return s && z0(m) < G.floorAt(s, xy(m)) - 0.01; });
  if (chains.length) out.push(`${chains.length} chain parts below their floor, e.g. ${chains[0].name}`);
  const sunk = G.spaces.filter(s => s.kind === 'stairs' && s.levels.includes(-1) && s.levels.includes(0) && (s.outdoor || /^(GST|RAMP)$/.test(s.id)));
  // (a buttress standing over a trench by design ends in two stepped corbels from the wall: Buttress_<id>_<j>_* with ButtressCorbel_<id>_<j>_0/1)
  const corbelled = new Set(ms.filter(m => /^ButtressCorbel_\d+_\d+_0$/.test(m.name)).map(m => m.name.replace(/^ButtressCorbel_(\d+_\d+)_0$/, '$1')));
  const butt = ms.filter(m => m.folder === 'Exterior/Buttresses' && z0(m) < -0.02 && foot(m).some(p => sunk.some(s => inP(p, s.poly))) && !corbelled.has((m.name.match(/^Buttress(?:Corbel)?_(\d+_\d+)_/) || [])[1]));
  if (butt.length) out.push(`${butt.length} buttress parts hang over a sunken stair or trench, e.g. ${butt[0].name}`);
  const sockets = (G.sockets || []).filter(s => s.kind === 'statue').filter(s => !ms.some(m => !/^Swap\//.test(m.folder) && s.at[2] - z1(m) >= -0.005 && s.at[2] - z1(m) <= 0.03 && inP([s.at[0], s.at[1]], foot(m).slice(1))));
  if (sockets.length) out.push(`${sockets.length} statue sockets with nothing under them, e.g. ${sockets[0].name}`);
  // the pool is empty: no slab or part with the water material (it would be a solid floor in Unreal), the basin listed for real water
  const basin = G.poolWater, wet = G.slabs.filter(s => s.mat === 'water' && s.poly.some(p => inP(p, basin))).length + ms.filter(m => m.mat === 'water' && inP(xy(m), basin)).length;   // (the fountains keep their water)
  if (wet) out.push(`${wet} solid water pieces in the pool`);
  // nothing stands in the empty pool but its own walls, coping and the two flights of steps (no ladders, nothing poking up from the cinema below)
  const inPool = ms.filter(m => inP(xy(m), basin) && z1(m) > G.byId.POOLB.floor + 0.01 && z0(m) < G.byId.POOL.floor - 0.01 && !/^(PSN|PSS)_(Step|Nosing)|^Basin_(Wall|Coping)_/.test(m.name));
  if (inPool.length) out.push(`${inPool.length} parts stand in the pool, e.g. ${inPool[0].name}`);
  // v6.7: nothing a player passes through is a part: no water, no flames or fire (lantern panes are lantern bodies), no steam, no pool
  // floats; each removed effect is a spot in G.effects; no icicle hangs at body height; tree canopies have no collision
  const passThrough = ms.filter(m => m.mat === 'water' || m.mat === 'steam' || (m.mat === 'fire' && !/Lantern/.test(m.name)) || (m.mat === 'lamp' && /Flame/.test(m.name)) || /^Pool_(Float|LaneRope|Steam)/.test(m.name));
  if (passThrough.length) out.push(`${passThrough.length} pass-through parts still solid (water, fire, flames, steam), e.g. ${passThrough[0].name}`);
  if (!(G.effects || []).length || (G.effects || []).some(e => !e.at || !e.size || !['water', 'jet', 'fire', 'flame', 'candle', 'steam'].includes(e.kind))) out.push('effect spots missing or malformed');
  const lowIce = ms.filter(m => m.folder === 'Exterior/Icicles').filter(m => { const p = xy(m), s = G.spaceAt(p, z0(m)), f = s ? G.floorAt(s, p) : -1e9; return s && f <= z0(m) && z0(m) - f < 2.2; });   // the floor right under its tip
  if (lowIce.length) out.push(`${lowIce.length} icicles hang at body height, e.g. ${lowIce[0].name}`);
  // the user's pick: no snow or ice and no tree canopies in the model (Unreal adds them); the tree trunks and every tree's spot stay
  const snowIce = ms.filter(m => m.mat === 'snow' || m.mat === 'ice' || m.folder === 'Exterior/Icicles' || m.folder === 'Outside/TreeCanopies').length + G.slabs.filter(s => s.mat === 'snow').length;
  if (snowIce) out.push(`${snowIce} snow, ice or canopy parts still in the model`);
  if (!ms.some(m => m.folder === 'Outside/Trees') || !(G.site.trees || []).length) out.push('the tree trunks or tree spots are missing');
  // v6.7 (the user's picks): nothing glows or pretends; clear glass; no valley canopies or low branches; no steam in the empty pool; thin cables soft
  const MATS = M.MATERIALS, glowing = Object.keys(MATS).filter(k => MATS[k].glow);
  if (glowing.length) out.push(`materials still glow: ${glowing.join(', ')}`);
  const warm = c => { const n = parseInt(c.slice(1), 16); return ((n >> 16) & 255) - (n & 255) > 20; };
  const tinted = ['window', 'window_glass', 'lantern_glass'].filter(k => !MATS[k] || !(MATS[k].opacity < 0.5) || warm(MATS[k].color));
  if (tinted.length) out.push(`glass not clear: ${tinted.join(', ')}`);
  const fireParts = ms.filter(m => m.mat === 'fire').length; if (fireParts) out.push(`${fireParts} parts are still made of fire`);
  if ((G.effects || []).some(e => /^Pool_Steam/.test(e.name))) out.push('steam spots over the empty pool');
  const fir = ms.filter(m => /^Fir_\d+_C\d/.test(m.name)).length; if (fir) out.push(`${fir} valley canopy cones`);
  const lowBranch = ms.filter(m => /^Valley\/Forest/.test(m.folder) && /Branch/.test(m.name) && z0(m) - M.terrainHeight(m.pos[0], m.pos[1]) < 2.2).length; if (lowBranch) out.push(`${lowBranch} valley branches lower than 2.2 m`);
  const hardCable = ms.filter(m => /^CableWire_/.test(m.name) && m.collide !== false).length; if (hardCable) out.push(`${hardCable} cables with collision`);
  return out;
}
// PART_CHECKS_END
{
  const L = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'ue5', 'layout.json'), 'utf8'));
  const gone = ['Exterior/Snow', 'Exterior/Icicles', 'Outside/TreeCanopies'].filter(n => man.nodes.some(nd => nd.name === n));
  const emissive = [man, ...(typeof val !== 'undefined' ? [val] : [])].flatMap(g => (g.materials || []).filter(m => m.emissiveFactor && m.emissiveFactor.some(v => v > 0)).map(m => m.name));
  if (emissive.length) fail(`GLB materials still glow: ${emissive.join(', ')}`);
  const rugNode = man.nodes.find(n => n.name === 'Props/Rugs'), rugL = (L.slabs || []).filter(s => s.id === 'RUG');
  if (!rugNode || !rugNode.extras || rugNode.extras.collision !== 'none' || !rugL.length || rugL.some(s => s.collide !== false || s.uv !== 'fit')) fail('rugs: not one no-collision piece each with fit UVs in mansion.glb and layout.json');
  if (!(L.effects || []).length || L.effects.length !== (G.effects || []).length) fail(`layout.json effects: ${(L.effects || []).length}, model ${(G.effects || []).length}`);
  else if (L.meshes.some(m => m.mat === 'snow' || m.mat === 'ice') || gone.length) fail(`snow, ice or canopies still exported (${gone.join(', ') || 'layout.json'})`);
  else console.log(`Unreal handover: OK (${L.effects.length} effect spots in layout.json; no snow, ice or tree canopies; ${rugL.length} rug pieces, one per rug, no collision, fit UVs)`);
}
{
  const bad = partChecks(G);
  bad.forEach(fail);
  if (!bad.length) console.log(`Part checks: OK (no snow in a room, no grass meshes and no grass spot in the house, chains above their floors, no buttress over a sunken stair, all ${(G.sockets || []).filter(s => s.kind === 'statue').length} statue sockets on their pedestals, the pool empty, ${(G.effects || []).length} effect spots instead of solid water, fire, flames and steam, no snow, ice or tree canopies (trunks and tree spots kept), nothing glows, clear glass, no valley canopies or low branches, soft cables)`);
}

console.log(failed ? `\n${failed} problem(s)` : '\nAll checks pass');
process.exit(failed ? 1 : 0);
