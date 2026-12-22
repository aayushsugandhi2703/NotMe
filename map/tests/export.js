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
  const ice = G.meshes.find(m => m.mat === 'ice' && m.pitch === 180), F = M.meshFrame(ice);
  if (!ice || F(0, 0, 0.5)[2] >= F(0, 0, -0.5)[2]) fail('icicles do not hang tip-down (pitch not applied)');
  else console.log(`Tilted parts: OK (${G.meshes.filter(m => m.pitch).length} pitched meshes; icicle tips point down)`);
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
  const names = new Set(man.nodes.map(n => n.name)), want = ['Outside/Wall', 'Outside/Station', 'Outside/Train', 'Outside/Grass', 'Outside/GardenRail', 'Outside/FireLamps'];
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

console.log(failed ? `\n${failed} problem(s)` : '\nAll checks pass');
process.exit(failed ? 1 : 0);
