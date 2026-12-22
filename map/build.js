// Rebuilds every output from map-data.js. Run after ANY change:   node map/build.js
//
//   out/mansion.glb              the mansion and its grounds: one node per folder, box UVs on every face,
//                                doors / vent hatches / switches as their own nodes pivoted at the hinge
//   out/valley.glb               the valley and mountains only (kept apart so Unreal can cull them indoors)
//   ue5/layout.json              data for ue5/build_mansion.py (builds the greybox inside Unreal)
//   ue5/terrain_heightmap.png    16-bit heightmap for an Unreal Landscape (+ ue5/terrain_heightmap.json)
//   out/plan-*.png               floor plan pictures (Google Chrome, or macOS Quick Look when Chrome is missing)
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const M = require('./map-data.js');

const HERE = __dirname, GAME = path.join(HERE, 'out'), UE = path.join(HERE, 'ue5');
fs.mkdirSync(GAME, { recursive: true }); fs.mkdirSync(UE, { recursive: true });

const g = M.build();
if (g.errors.length) { console.error('Layout has problems, nothing written:\n- ' + g.errors.join('\n- ')); process.exit(1); }

// ---------- 1. Unreal data ----------
const layout = M.exportForUnreal();
fs.writeFileSync(path.join(UE, 'layout.json'), JSON.stringify(layout));
console.log(`ue5/layout.json: ${layout.slabs.length} slabs, ${layout.meshes.length} meshes, ${layout.lights.length} lights, terrain ${layout.terrain.n + 1}² points`);

// ---------- 2. geometry -> GLB ----------
// map coords: x east, y south, z up. glTF: X = x, Y = z, Z = y (same as the 3D page export)
// Every face gets TEXCOORD_0 by box projection in world metres: floors and ceilings use (x, y), walls (x or y, z).
// So stone, plaster and wood materials tile cleanly in Unreal without stretching.
const hexRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const UV_M = 1;   // one UV unit per metre; set the tiling in the Unreal material
class Prims {
  constructor(origin) { this.by = {}; this.o = origin || [0, 0, 0]; }
  get(mat) { return this.by[mat] || (this.by[mat] = { pos: [], nor: [], uv: [], col: null, idx: [] }); }
  tri(mat, a, b, c, uvs) { // a, b, c in map coords (world); stored relative to the node origin; uvs: optional explicit UVs (e.g. a painting's canvas)
    const p = this.get(mat), n = norm3(cross3(sub3(b, a), sub3(c, a))), o = this.o;
    const ax = Math.abs(n[0]), ay = Math.abs(n[1]), az = Math.abs(n[2]);
    const uv = v => az >= ax && az >= ay ? [v[0] / UV_M, v[1] / UV_M] : ax >= ay ? [v[1] / UV_M, -v[2] / UV_M] : [v[0] / UV_M, -v[2] / UV_M];
    const base = p.pos.length / 3;
    [a, b, c].forEach((v, k) => { p.pos.push(v[0] - o[0], v[2] - o[2], v[1] - o[1]); p.nor.push(n[0], n[2], n[1]); p.uv.push(...(uvs ? uvs[k] : uv(v))); });
    p.idx.push(base, base + 2, base + 1); // axis swap flips handedness, so flip the winding
  }
  quad(mat, a, b, c, d, uvs) { this.tri(mat, a, b, c, uvs && [uvs[0], uvs[1], uvs[2]]); this.tri(mat, a, c, d, uvs && [uvs[0], uvs[2], uvs[3]]); }
}
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm3 = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

function earClip(poly) { // returns triangles as index triples (polygon may be concave)
  const pts = poly.slice(), idx = pts.map((_, i) => i), out = [];
  const area = pts.reduce((s, p, i) => s + (p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1]), 0);
  if (area < 0) idx.reverse();
  const crossz = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const same = (p, q) => Math.abs(p[0] - q[0]) < 1e-9 && Math.abs(p[1] - q[1]) < 1e-9;
  const inside = (p, a, b, c) => crossz(a, b, p) >= -1e-9 && crossz(b, c, p) >= -1e-9 && crossz(c, a, p) >= -1e-9;
  let guard = 0;
  while (idx.length > 3 && guard++ < 10000) {
    let cut = false;
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length];
      const a = pts[ia], b = pts[ib], c = pts[ic];
      if (crossz(a, b, c) <= 1e-9) continue;
      if (idx.some(j => j !== ia && j !== ib && j !== ic && !same(pts[j], a) && !same(pts[j], b) && !same(pts[j], c) && inside(pts[j], a, b, c))) continue;   // v6.7: a keyholed outline repeats its cut's two ends
      out.push([ia, ib, ic]); idx.splice(i, 1); cut = true; break;
    }
    if (!cut) idx.splice(0, 1); // degenerate vertex
  }
  if (idx.length === 3) out.push(idx.slice());
  return out;
}

// a slab: polygon top and bottom (as strips when it has holes, so the holes stay open), and side walls round the outline and holes
// v6.7: an exact fill of rings (outline and holes, even-odd) as trapezoids between the rings' vertex heights: no stray triangles
function trapezoids(rings) {
  const edges = []; rings.forEach(r => r.forEach((p, i) => { const q = r[(i + 1) % r.length]; if (p[1] !== q[1]) edges.push(p[1] < q[1] ? [p, q] : [q, p]); }));
  const ys = [...new Set(rings.flat().map(p => p[1]))].sort((a, b) => a - b), out = [];
  for (let k = 0; k + 1 < ys.length; k++) { const y0 = ys[k], y1 = ys[k + 1], ym = (y0 + y1) / 2;
    const xs = edges.filter(([a, b]) => a[1] <= ym && b[1] > ym).map(([a, b]) => { const at = y => a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); return [at(ym), at(y0), at(y1)]; }).sort((u, v) => u[0] - v[0]);
    for (let i = 0; i + 1 < xs.length; i += 2) out.push([[xs[i][1], y0], [xs[i + 1][1], y0], [xs[i + 1][2], y1], [xs[i][2], y1]]); }
  return out;
}
function addSlab(P, s) {
  const caps = (A, B, Cc) => { P.tri(s.mat, [A[0], A[1], s.z1], [B[0], B[1], s.z1], [Cc[0], Cc[1], s.z1]); P.tri(s.mat, [A[0], A[1], s.z0], [Cc[0], Cc[1], s.z0], [B[0], B[1], s.z0]); };
  if (s.outer) {   // a rug: its exact outline and holes; v6.7: top UVs 0-1 across the rug's bounds (uv: 'fit'), so one rug texture covers it
    const rings = [s.outer].concat(s.inner || []), bd = s.bounds, fuv = p => [(p[0] - bd[0]) / ((bd[2] - bd[0]) || 1), (p[1] - bd[1]) / ((bd[3] - bd[1]) || 1)];
    const cap2 = (A, B, Cc) => { if (s.uv === 'fit' && bd) { P.tri(s.mat, [A[0], A[1], s.z1], [B[0], B[1], s.z1], [Cc[0], Cc[1], s.z1], [fuv(A), fuv(B), fuv(Cc)]); P.tri(s.mat, [A[0], A[1], s.z0], [Cc[0], Cc[1], s.z0], [B[0], B[1], s.z0], [fuv(A), fuv(Cc), fuv(B)]); } else caps(A, B, Cc); };
    trapezoids(rings).forEach(([a, b, c, d]) => { const ar = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (Math.abs(ar) > 1e-9) cap2(a, b, c); const ar2 = (c[0] - a[0]) * (d[1] - a[1]) - (c[1] - a[1]) * (d[0] - a[0]); if (Math.abs(ar2) > 1e-9) cap2(a, c, d); });
    rings.forEach(ring => ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; P.quad(s.mat, [p[0], p[1], s.z0], [q[0], q[1], s.z0], [q[0], q[1], s.z1], [p[0], p[1], s.z1]); }));
    return;
  }
  if (s.holes && s.holes.length && s.strips) s.strips.forEach(([x0, y0, x1, y1]) => { caps([x0, y0], [x1, y0], [x1, y1]); caps([x0, y0], [x1, y1], [x0, y1]); });
  else earClip(s.poly).forEach(([a, b, c]) => caps(s.poly[a], s.poly[b], s.poly[c]));
  [s.poly].concat(s.holes || []).forEach(ring => ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length];
    P.quad(s.mat, [p[0], p[1], s.z0], [q[0], q[1], s.z0], [q[0], q[1], s.z1], [p[0], p[1], s.z1]);
  }));
}
function addMesh(P, m) {
  const [sx, sy, sz] = m.size, W = M.meshFrame(m);   // yaw and pitch, shared with the 3D page
  if (m.shape === 'cube') {
    const v = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(([x, y, z]) => W(x * sx / 2, y * sy / 2, z * sz / 2));
    // uv 'fit' (a painting's canvas): its front face (local +y or -y, m.fit) gets 0-1 UVs read as the viewer sees it, so an image fills it whole
    const front = m.uv === 'fit' ? (m.fit > 0 ? [2, 3, 7, 6] : [0, 1, 5, 4]) : null, fn = front && W.dir(0, m.fit > 0 ? 1 : -1, 0), right = fn && [fn[1], -fn[0]];
    const fitUV = q => [0.5 + ((q[0] - m.pos[0]) * right[0] + (q[1] - m.pos[1]) * right[1]) / sx, 0.5 - (q[2] - m.pos[2]) / sz];
    [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]].forEach(f => {
      const isFront = front && f.every((x, k) => x === front[k]);
      P.quad(m.mat, v[f[0]], v[f[1]], v[f[2]], v[f[3]], isFront ? f.map(x => fitUV(v[x])) : undefined);
    });
    return;
  }
  // small round parts (candles, rods, knobs, crystals) need fewer sides; it keeps mansion.glb small
  const N = m.sides || (Math.max(sx, sy) < 0.6 ? 8 : 16), ring = (r, z, k) => { const t = 2 * Math.PI * k / N; return W(Math.cos(t) * r * sx, Math.sin(t) * r * sy, z * sz); };
  if (m.shape === 'cylinder' || m.shape === 'cone') {
    const top = m.shape === 'cone' ? 0 : 0.5;
    for (let k = 0; k < N; k++) {
      const a0 = ring(0.5, -0.5, k), a1 = ring(0.5, -0.5, k + 1), b0 = ring(top, 0.5, k), b1 = ring(top, 0.5, k + 1);
      if (top) P.quad(m.mat, a0, a1, b1, b0); else P.tri(m.mat, a0, a1, b0);   // a cone's side is a fan (v6.7: no zero-area triangles)
      if (m.caps !== false) { P.tri(m.mat, W(0, 0, -sz / 2), a1, a0); if (top) P.tri(m.mat, W(0, 0, sz / 2), b0, b1); }   // v6.7: trees and logs in the ground skip their caps
    }
    return;
  }
  // sphere (low poly)
  const LAT = m.lat || (Math.max(sx, sy) < 0.6 ? 4 : 8);   // v6.7: rocks ask for few rings
  const sp = (i, k) => { const th = Math.PI * i / LAT, ph = 2 * Math.PI * k / N; return W(Math.sin(th) * Math.cos(ph) * sx / 2, Math.sin(th) * Math.sin(ph) * sy / 2, Math.cos(th) * sz / 2); };
  for (let i = 0; i < LAT; i++) for (let k = 0; k < N; k++) P.quad(m.mat, sp(i, k), sp(i + 1, k), sp(i + 1, k + 1), sp(i, k + 1));
}
function addTerrain(P, t, runs, GG) {
  const patches = GG.patches;
  // own primitive with vertex colours; UVs at 10 m per unit. Cells wholly inside the flat grounds are replaced by the ground strips
  // (runs), which leave holes over the basement (v6.1), so no ground cuts through the basement rooms
  const p = P.get('mountains'), n = t.n, W = n + 1, R = M.SITE.flat;
  const inFlat = (i, j) => { const x = t.x0 + i * t.cell, y = t.y0 + j * t.cell; return x >= R.x0 && x + t.cell <= R.x1 && y >= R.y0 && y + t.cell <= R.y1; };
  if (p.pos.length) throw new Error('addTerrain: mountains primitive must be empty');
  p.col = [];
  const HZ = new Float32Array(W * W); for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) HZ[j * W + i] = GG.coarseZ(i, j);   // v6.7: at the flat sheet's edge, the strips' height (no step)
  const H = (i, j) => HZ[j * W + i], terrCol = (x, y, z, nz) => { const ice = M.iceAt(x, y, z), steep = 1 - nz; return ice > 0.45 ? [0.93, 0.95, 0.97] : z > 40 || steep > 0.15 ? [0.42, 0.39, 0.36] : [0.80, 0.83, 0.86]; };
  const nearPatch = (i, j) => patches.some(q => i >= q.i0 - 2 && i <= q.i1 + 2 && j >= q.j0 - 2 && j <= q.j1 + 2), flatEdge = (i, j) => GG.flatSkip(i - 1, j - 1) || GG.flatSkip(i, j - 1) || GG.flatSkip(i - 1, j) || GG.flatSkip(i, j);
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const x = t.x0 + i * t.cell, y = t.y0 + j * t.cell, z = H(i, j);
    const dzx = H(Math.min(n, i + 1), j) - H(Math.max(0, i - 1), j), dzy = H(i, Math.min(n, j + 1)) - H(i, Math.max(0, j - 1));
    const nm = flatEdge(i, j) ? [0, 0, 1] : nearPatch(i, j) ? M.terrainNormal(x, y) : norm3([-dzx, -dzy, 4 * t.cell]);   // v6.7: the shared normal near patches and the flat edge
    p.pos.push(x, z, y); p.nor.push(nm[0], nm[2], nm[1]); p.uv.push(x / 10, y / 10);
    p.col.push(...terrCol(x, y, z, nm[2]));
  }
  const cut = [Infinity, Infinity, -Infinity, -Infinity];   // v6.7: fine ground round the tunnel mouths (patches)
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    if (GG.inPatchCell(i, j)) continue;
    if (runs && GG.flatSkip(i, j)) { const x = t.x0 + i * t.cell, y = t.y0 + j * t.cell; cut[0] = Math.min(cut[0], x); cut[1] = Math.min(cut[1], y); cut[2] = Math.max(cut[2], x + t.cell); cut[3] = Math.max(cut[3], y + t.cell); continue; }
    const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
    p.idx.push(a, b, c, b, d, c);
  }
  patches.forEach(q => { const Wq = q.nx + 1, base = p.pos.length / 3;
    for (let b = 0; b <= q.ny; b++) for (let a = 0; a <= q.nx; a++) { const k = b * Wq + a, x = q.x0 + a * q.step, y = q.y0 + b * q.step, z = q.h[k], nm = GG.normal(x, y, q.w[k], !!q.flat[k]);
      p.pos.push(x, z, y); p.nor.push(nm[0], nm[2], nm[1]); p.uv.push(x / 10, y / 10); p.col.push(...terrCol(x, y, z, nm[2])); }   // the same rule as the coarse valley
    for (let b = 0; b < q.ny; b++) for (let a = 0; a < q.nx; a++) { const k = base + b * Wq + a; p.idx.push(k, k + 1, k + Wq, k + 1, k + Wq + 1, k + Wq); } });
  // the flat ground over the cut cells, as strips with holes over the basement
  runs = null;   // v6.7 (the user's pick): no snowy ground sheet or snow-mound tiles over the grounds; the Unreal Landscape (terrain_heightmap.png, holes) is the ground there
  if (runs) runs.forEach(([x0, y0, x1, y1]) => {
    const ax = Math.max(x0, cut[0]), bx = Math.min(x1, cut[2]);
    if (bx - ax < 1e-6 || y0 < cut[1] - 1e-6 || y1 > cut[3] + 1e-6) return;
    const base = p.pos.length / 3, z = -0.08;
    [[ax, y0], [bx, y0], [ax, y1], [bx, y1]].forEach(([x, y]) => { p.pos.push(x, z, y); p.nor.push(0, 1, 0); p.uv.push(x / 10, y / 10); p.col.push(0.80, 0.83, 0.86); });
    p.idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
  });
  // v6.5: the snow mounds, 1 m cells with their corner heights (their edges meet the flat strips at 0)
  if (runs) M.moundCells().filter(([x, y]) => !patches.some(q => x + 1 > q.x0 && x < q.x1 && y + 1 > q.y0 && y < q.y1)).forEach(([x, y, h00, h10, h01, h11]) => {
    const base = p.pos.length / 3, z = -0.08, nx = ((h10 - h00) + (h11 - h01)) / 2, ny = ((h01 - h00) + (h11 - h10)) / 2, nm = norm3([-nx, -ny, 1]);
    [[x, y, h00], [x + 1, y, h10], [x, y + 1, h01], [x + 1, y + 1, h11]].forEach(([vx, vy, h]) => { p.pos.push(vx, z + h, vy); p.nor.push(nm[0], nm[2], nm[1]); p.uv.push(vx / 10, vy / 10); p.col.push(0.80, 0.83, 0.86); }   /* v6.7: the same snow as the strips round them (no lighter squares) */);
    p.idx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
  });
}

// write a GLB: nodes = [{ name, prims, origin }]; each node holds one mesh, translated to its origin (a hinge, or 0)
function writeGLB(nodes, file) {
  const chunks = [], bufferViews = [], accessors = [], meshes = [], materials = [], matIndex = {}, gltfNodes = [];
  let offset = 0;
  const pushView = (typed, target) => {
    const buf = Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength), pad = (4 - (buf.length % 4)) % 4;
    chunks.push(buf, Buffer.alloc(pad));
    bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: buf.length, target });
    offset += buf.length + pad;
    return bufferViews.length - 1;
  };
  const material = name => {
    if (matIndex[name] !== undefined) return matIndex[name];
    const spec = M.MATERIALS[name] || (layout.roomColors[name] ? { color: layout.roomColors[name] } : { color: '#ffffff' });
    const rgb = hexRGB(spec.color);
    const mat = { name, doubleSided: true, pbrMetallicRoughness: { baseColorFactor: [...rgb, spec.opacity || 1], metallicFactor: 0, roughnessFactor: 0.85 } };
    if (spec.opacity) mat.alphaMode = 'BLEND';
    if (spec.glow) mat.emissiveFactor = rgb.map(v => Math.min(1, v * 0.6));
    materials.push(mat); return (matIndex[name] = materials.length - 1);
  };
  nodes.forEach(nd => {
    // an empty node (v6.5): a socket marker with no mesh, at its spot, carrying its data in extras
    if (nd.empty) { const o = nd.origin; gltfNodes.push({ name: nd.name, translation: [o[0], o[2], o[1]], extras: nd.extras }); return; }
    const prims = [];
    Object.keys(nd.prims.by).forEach(name => {
      const p = nd.prims.by[name], pos = new Float32Array(p.pos), nor = new Float32Array(p.nor), uv = new Float32Array(p.uv), idx = new Uint32Array(p.idx);
      if (!p.pos.length) return;
      if (p.col && p.col.length !== p.pos.length) throw new Error(`${name}: colour count does not match vertex count`);
      if (p.uv.length / 2 !== p.pos.length / 3) throw new Error(`${name}: UV count does not match vertex count`);
      if (p.idx.some(i => i >= p.pos.length / 3)) throw new Error(`${name}: index out of range`);
      const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
      for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) { min[k] = Math.min(min[k], pos[i + k]); max[k] = Math.max(max[k], pos[i + k]); }
      accessors.push({ bufferView: pushView(pos, 34962), componentType: 5126, count: pos.length / 3, type: 'VEC3', min, max });
      const attributes = { POSITION: accessors.length - 1 };
      accessors.push({ bufferView: pushView(nor, 34962), componentType: 5126, count: nor.length / 3, type: 'VEC3' }); attributes.NORMAL = accessors.length - 1;
      accessors.push({ bufferView: pushView(uv, 34962), componentType: 5126, count: uv.length / 2, type: 'VEC2' }); attributes.TEXCOORD_0 = accessors.length - 1;
      if (p.col) { accessors.push({ bufferView: pushView(new Float32Array(p.col), 34962), componentType: 5126, count: p.col.length / 3, type: 'VEC3' }); attributes.COLOR_0 = accessors.length - 1; }
      accessors.push({ bufferView: pushView(idx, 34963), componentType: 5125, count: idx.length, type: 'SCALAR' });
      prims.push({ attributes, indices: accessors.length - 1, material: material(name) });
    });
    if (!prims.length) return;
    meshes.push({ name: nd.name, primitives: prims });
    const o = nd.origin || [0, 0, 0], node = { name: nd.name, mesh: meshes.length - 1 };
    if (o[0] || o[1] || o[2]) node.translation = [o[0], o[2], o[1]];
    if (nd.extras) node.extras = nd.extras;
    gltfNodes.push(node);
  });
  const bin = Buffer.concat(chunks);
  const json = { asset: { version: '2.0', generator: 'notme mansion build.js' }, scene: 0, scenes: [{ name: path.basename(file, '.glb'), nodes: gltfNodes.map((_, i) => i) }],
    nodes: gltfNodes, meshes, materials, accessors, bufferViews, buffers: [{ byteLength: bin.length }] };
  let js = Buffer.from(JSON.stringify(json)); js = Buffer.concat([js, Buffer.alloc((4 - (js.length % 4)) % 4, 0x20)]);
  const header = Buffer.alloc(12); header.writeUInt32LE(0x46546c67, 0); header.writeUInt32LE(2, 4); header.writeUInt32LE(12 + 8 + js.length + 8 + bin.length, 8);
  const ch = (len, type) => { const b = Buffer.alloc(8); b.writeUInt32LE(len, 0); b.writeUInt32LE(type, 4); return b; };
  fs.writeFileSync(file, Buffer.concat([header, ch(js.length, 0x4e4f534a), js, ch(bin.length, 0x004e4942), bin]));
  return fs.statSync(file).size;
}

const terrain = M.terrainGrid(20), GG = M.groundGrid(terrain.cell, terrain.x0, terrain.y0, 1, -0.08), patches = GG.patches, groundRuns = M.groundRuns(g.spaces, 1, patches);   // v6.7: one ground layout shared with the 3D view   // v6.7: the flat strips leave holes for the tunnel patches
const kb = n => (n / 1024).toFixed(0) + ' KB';
{
  // mansion: one node per folder (Walls, Floors, Props/HALL ...); each door leaf, vent hatch and switch is its own node at its hinge
  const groups = {}, nodes = [];
  const group = name => groups[name] || (groups[name] = { name, prims: new Prims() });
  g.slabs.forEach(s => { const gr = group(s.id === 'RUG' ? 'Props/Rugs' : s.part === 'Floor' ? 'Floors' : s.ceiling ? 'Ceilings' : 'Slabs'); addSlab(gr.prims, s); gr.soft = (gr.soft ?? true) && s.collide === false; });   // (v6.7: rugs have no collision)
  g.meshes.forEach(m => {
    if (/^Valley\//.test(m.folder)) return;   // v6.7: the forest and hill boulders go to valley.glb
    if (m.movable && m.hinge) { const P = new Prims(m.hinge); addMesh(P, m); nodes.push({ name: m.name, prims: P, origin: m.hinge, extras: { movable: m.movable, swing: m.swing || 0 } }); return; }
    const gr = group(m.folder); addMesh(gr.prims, m); gr.soft = (gr.soft ?? true) && m.collide === false;   // v6.7: a folder of parts with no collision (tree canopies)
  });
  Object.values(groups).forEach(gr => { if (gr.soft) gr.extras = { collision: 'none' }; });   // v6.7: importers can skip collision for these nodes
  const all = Object.values(groups).concat(nodes);
  // sockets (statues, candle lights, fire, steam, the fountain) as empty nodes, so tools reading the GLB find them too
  (g.sockets || []).forEach(s => all.push({ name: s.name, empty: true, origin: s.at, extras: { kind: s.kind, ...(s.maxBounds ? { maxBounds: s.maxBounds } : {}), ...(s.yaw !== undefined ? { yaw: s.yaw } : {}), ...(s.facing !== undefined ? { facing: s.facing } : {}) } }));
  console.log(`out/mansion.glb: ${kb(writeGLB(all, path.join(GAME, 'mansion.glb')))}, ${Object.keys(groups).length} folder nodes, ${nodes.length} hinged parts, ${(g.sockets || []).length} socket nodes`);
  const valley = new Prims(); addTerrain(valley, terrain, groundRuns, GG);
  // v6.7: the forest (8 sectors) and the hill boulders, one node each
  const vg = {}; g.meshes.filter(m => /^Valley\//.test(m.folder)).forEach(m => addMesh((vg[m.folder] = vg[m.folder] || new Prims()), m));
  console.log('out/valley.glb:', kb(writeGLB([{ name: 'valley-mountains', prims: valley }, ...Object.entries(vg).map(([name, prims]) => ({ name, prims }))], path.join(GAME, 'valley.glb'))), `(${Object.keys(vg).length} forest and rock nodes)`);
  const old = path.join(GAME, 'mansion-layout.glb'); if (fs.existsSync(old)) fs.unlinkSync(old);   // replaced by the two files above
}

// ---------- 2b. STL files, so GitHub can show the model in 3D ----------
//   out/mansion-valley.stl  the mansion with the valley and mountains around it (2.4 km square)
{
  const tris = [], P = { tri: (mat, a, b, c) => tris.push([a, b, c]), quad(mat, a, b, c, d) { this.tri(mat, a, b, c); this.tri(mat, a, c, d); } };
  g.slabs.forEach(s => addSlab(P, s));
  g.meshes.forEach(m => { if (!/^Valley\//.test(m.folder)) addMesh(P, m); });   // v6.7: the forest stays out of the STL (keeps it small)
  const writeSTL = (file, list, title) => {
    // STL is z-up; flip y so north points to +Y, and swap two corners to keep the winding right after the flip
    const buf = Buffer.alloc(84 + list.length * 50);
    buf.write(title, 0);
    buf.writeUInt32LE(list.length, 80);
    list.forEach(([a, c, b], i) => {
      const v = [a, b, c].map(p => [p[0], -p[1], p[2]]);
      const n = norm3(cross3(sub3(v[1], v[0]), sub3(v[2], v[0]))), o = 84 + i * 50;
      [n, ...v].forEach((q, k) => q.forEach((x, j) => buf.writeFloatLE(x, o + k * 12 + j * 4)));
    });
    fs.writeFileSync(path.join(GAME, file), buf);
    console.log(`out/${file}: ${list.length} triangles, ${kb(buf.length)}`);
  };
  // valley and mountains: a 20 m grid over 2.4 km around the mansion
  const T = M.TERRAIN, half = 1200, cell = 20, n = 2 * half / cell, x0 = T.center[0] - half, y0 = T.center[1] - half, ter = [];
  const H = (i, j) => [x0 + i * cell, y0 + j * cell, M.terrainHeight(x0 + i * cell, y0 + j * cell) - 0.05];
  const R = M.SITE.flat, cut = [Infinity, Infinity, -Infinity, -Infinity];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = x0 + i * cell, y = y0 + j * cell;
    if (x >= R.x0 && x + cell <= R.x1 && y >= R.y0 && y + cell <= R.y1) { cut[0] = Math.min(cut[0], x); cut[1] = Math.min(cut[1], y); cut[2] = Math.max(cut[2], x + cell); cut[3] = Math.max(cut[3], y + cell); continue; }
    const a = H(i, j), b = H(i + 1, j), c = H(i, j + 1), d = H(i + 1, j + 1);
    ter.push([a, b, c], [b, d, c]);   // faces point up after the writer's flip
  }
  // the flat grounds as strips with holes over the basement (v6.1)
  groundRuns.forEach(([rx0, ry0, rx1, ry1]) => { const ax = Math.max(rx0, cut[0]), bx = Math.min(rx1, cut[2]); if (bx - ax < 1e-6 || ry0 < cut[1] - 1e-6 || ry1 > cut[3] + 1e-6) return; const a = [ax, ry0, -0.08], b = [bx, ry0, -0.08], c = [ax, ry1, -0.08], d = [bx, ry1, -0.08]; ter.push([a, b, c], [b, d, c]); });
  M.moundCells().forEach(([x, y, h00, h10, h01, h11]) => { const a = [x, y, h00 - 0.08], b = [x + 1, y, h10 - 0.08], c = [x, y + 1, h01 - 0.08], d = [x + 1, y + 1, h11 - 0.08]; ter.push([a, b, c], [b, d, c]); });   // v6.5 snow mounds
  writeSTL('mansion-valley.stl', tris.concat(ter), 'NotMe mansion, valley and mountains');
}

// ---------- 2c. small 3D preview inside README.md (GitHub draws ```stl blocks in place) ----------
// A low-poly version: room blocks, towers, roofs, plus the valley on a coarse grid (about 2,000 triangles).
{
  const T3 = [];
  const quad = (a, b, c, d) => { T3.push([a, b, c], [a, c, d]); };
  const box = (x0, y0, z0, x1, y1, z1) => {
    const p = (x, y, z) => [x, y, z];
    quad(p(x0, y0, z1), p(x1, y0, z1), p(x1, y1, z1), p(x0, y1, z1));           // top
    quad(p(x0, y0, z0), p(x0, y0, z1), p(x0, y1, z1), p(x0, y1, z0));           // west
    quad(p(x1, y0, z0), p(x1, y1, z0), p(x1, y1, z1), p(x1, y0, z1));           // east
    quad(p(x0, y0, z0), p(x1, y0, z0), p(x1, y0, z1), p(x0, y0, z1));           // north
    quad(p(x0, y1, z0), p(x0, y1, z1), p(x1, y1, z1), p(x1, y1, z0));           // south
  };
  const ring = (x, y, r, z, k, n) => { const a = 2 * Math.PI * k / n; return [x + r * Math.cos(a), y + r * Math.sin(a), z]; };
  const prism = (x, y, r, z0, z1, n = 8) => { for (let k = 0; k < n; k++) { quad(ring(x, y, r, z0, k, n), ring(x, y, r, z0, k + 1, n), ring(x, y, r, z1, k + 1, n), ring(x, y, r, z1, k, n)); } };
  const cone = (x, y, r, z0, z1, n = 8) => { for (let k = 0; k < n; k++) T3.push([ring(x, y, r, z0, k, n), ring(x, y, r, z0, k + 1, n), [x, y, z1]]); };
  // room and hall blocks above ground (bounding boxes of each space)
  g.spaces.filter(sp => sp.kind !== 'stairs' && sp.levels.some(l => l >= 0) && sp.id !== 'TER').forEach(sp => {
    const xs = sp.poly.map(q => q[0]), ys = sp.poly.map(q => q[1]);
    box(Math.min(...xs), Math.min(...ys), Math.max(0, sp.floor), Math.max(...xs), Math.max(...ys), Math.max(sp.top, sp.floor + 0.5));
  });
  // towers, spires, roofs and dormers from the exterior dressing
  g.meshes.filter(m => /^Exterior\/(Towers|Roofs)/.test(m.folder)).forEach(m => {
    const [x, y, z] = m.pos, [sx, sy, sz] = m.size;
    if (m.shape === 'cube') box(x - sx / 2, y - sy / 2, z - sz / 2, x + sx / 2, y + sy / 2, z + sz / 2);
    else if (m.shape === 'cylinder') prism(x, y, sx / 2, z - sz / 2, z + sz / 2);
    else if (m.shape === 'cone') cone(x, y, sx / 2, z - sz / 2, z + sz / 2);
  });
  // the valley and mountains: 50 m grid over 1.5 km
  const Tt = M.TERRAIN, half = 750, cell = 50, n2 = 2 * half / cell, gx0 = Tt.center[0] - half, gy0 = Tt.center[1] - half;
  const Hh = (i, j) => [gx0 + i * cell, gy0 + j * cell, M.terrainHeight(gx0 + i * cell, gy0 + j * cell) - 0.1];
  for (let j = 0; j < n2; j++) for (let i = 0; i < n2; i++) { const a2 = Hh(i, j), b2 = Hh(i + 1, j), c2 = Hh(i, j + 1), d2 = Hh(i + 1, j + 1); T3.push([a2, b2, c2], [b2, d2, c2]); }
  // write ASCII STL (y flipped so north is +Y; two corners swapped to keep faces outward)
  const f1 = v => (Math.round(v * 10) / 10).toString();
  const lines = ['solid notme'];
  T3.forEach(([a2, c2, b2]) => {
    const v = [a2, b2, c2].map(q => [q[0], -q[1], q[2]]), nn = norm3(cross3(sub3(v[1], v[0]), sub3(v[2], v[0])));
    lines.push(`facet normal ${nn.map(f1).join(' ')}`, 'outer loop', ...v.map(q => `vertex ${q.map(f1).join(' ')}`), 'endloop', 'endfacet');
  });
  lines.push('endsolid notme');
  const block = '```stl\n' + lines.join('\n') + '\n```';
  const readme = path.join(HERE, '..', 'README.md'), START = '<!-- 3D-PREVIEW:START (made by node map/build.js; do not edit by hand) -->', END = '<!-- 3D-PREVIEW:END -->';
  if (fs.existsSync(readme)) {
    const r = fs.readFileSync(readme, 'utf8'), i0 = r.indexOf(START), i1 = r.indexOf(END);
    if (i0 >= 0 && i1 > i0) {
      fs.writeFileSync(readme, r.slice(0, i0 + START.length) + '\n' + block + '\n' + r.slice(i1));
      console.log(`README.md 3D preview: ${T3.length} triangles, ${(block.length / 1024).toFixed(0)} KB`);
    }
  }
}

// ---------- 3. 16-bit heightmap for an Unreal Landscape ----------
{
  const SIZE = 2017, T = M.TERRAIN, step = T.size / (SIZE - 1), ZSCALE = 256; // landscape Z scale 256 -> +-655 m
  const x0 = T.center[0] - T.size / 2, y0 = T.center[1] - T.size / 2, raw = Buffer.alloc(SIZE * (1 + SIZE * 2));
  for (let j = 0; j < SIZE; j++) {
    raw[j * (1 + SIZE * 2)] = 0;
    for (let i = 0; i < SIZE; i++) {
      const hcm = Math.max(0, M.terrainHeight(x0 + i * step, y0 + j * step)) * 100; // valley floor = 0
      raw.writeUInt16BE(Math.max(0, Math.min(65535, Math.round(32768 + hcm * 128 / ZSCALE))), j * (1 + SIZE * 2) + 1 + i * 2);
    }
  }
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32(td) >>> 0); return Buffer.concat([len, td, crc]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(SIZE, 0); ihdr.writeUInt32BE(SIZE, 4); ihdr[8] = 16; ihdr[9] = 0; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
  fs.writeFileSync(path.join(UE, 'terrain_heightmap.png'), png);
  fs.writeFileSync(path.join(UE, 'terrain_heightmap.json'), JSON.stringify({
    resolution: SIZE, size_m: T.size, landscape_scale_cm: { x: +(step * 100).toFixed(2), y: +(step * 100).toFixed(2), z: ZSCALE },
    landscape_location_cm: { x: x0 * 100, y: y0 * 100, z: 0 },
    note: 'Landscape mode > Import from file. Use these scale and location values. Valley floor = 0 m; the mansion sits in the middle.' }, null, 1));
  console.log(`ue5/terrain_heightmap.png: ${SIZE}x${SIZE}, 16-bit`);
  // landscape hole mask (v6.1): white over every basement space. Paint the Landscape's Visibility layer from it, so the ground does not run through
  // the basement rooms (they reach 1.5 m above the yard)
  const sunk = g.spaces.filter(s2 => s2.levels.includes(-1)), xs = sunk.flatMap(s2 => s2.poly.map(p => p[0])), ys = sunk.flatMap(s2 => s2.poly.map(p => p[1]));
  const bx0 = Math.min(...xs) - 1, bx1 = Math.max(...xs) + 1, by0 = Math.min(...ys) - 1, by1 = Math.max(...ys) + 1, rawm = Buffer.alloc(SIZE * (1 + SIZE));
  let holes = 0;
  for (let j = 0; j < SIZE; j++) { const y = y0 + j * step; rawm[j * (1 + SIZE)] = 0; if (y < by0 || y > by1) continue;
    for (let i = 0; i < SIZE; i++) { const x = x0 + i * step; if (x < bx0 || x > bx1) continue; if (M.underHouse(g.spaces, [x, y])) { rawm[j * (1 + SIZE) + 1 + i] = 255; holes++; } } }
  const ihdr8 = Buffer.alloc(13); ihdr8.writeUInt32BE(SIZE, 0); ihdr8.writeUInt32BE(SIZE, 4); ihdr8[8] = 8; ihdr8[9] = 0;
  fs.writeFileSync(path.join(UE, 'terrain_holes.png'), Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr8), chunk('IDAT', zlib.deflateSync(rawm)), chunk('IEND', Buffer.alloc(0))]));
  console.log(`ue5/terrain_holes.png: ${SIZE}x${SIZE}, ${holes} hole pixels (paint the Landscape Visibility layer from it)`);
}


// ---------- 4. floor plan pictures (Chrome, else macOS Quick Look) ----------
{
  const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (fs.existsSync(CHROME) && !process.argv.includes('--no-images')) {
    const { spawnSync } = require('child_process');
    ['basement', 'ground', 'upper', 'terrace', 'grounds', 'valley'].forEach(v => {
      const file = path.join(GAME, `plan-${v}.png`);
      spawnSync(CHROME, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--window-size=1400,1000', '--virtual-time-budget=4000', `--screenshot=${file}`, 'file://' + path.join(HERE, 'map-2d.html') + '#' + v], { stdio: 'ignore', timeout: 60000 });
    });
    console.log('out/plan-*.png: updated');
  } else if (process.platform === 'darwin' && !process.argv.includes('--no-images')) {
    // no Chrome: draw each plan as an SVG with the 2D viewer's code and styles, let macOS Quick Look (qlmanage, built in) turn it
    // into a PNG, and crop it with sips (also built in)
    const { spawnSync } = require('child_process'), os = require('os');
    const root = { MapData: M };
    new Function(fs.readFileSync(path.join(HERE, 'map-2d.js'), 'utf8')).call(root);
    const html = fs.readFileSync(path.join(HERE, 'map-2d.html'), 'utf8');
    // flatten the page's CSS variables, light-dark() and color-mix() to plain colours (the light theme), so any SVG reader draws it
    const hex = c => { c = c.trim(); if (c === 'transparent') return [0, 0, 0, 0]; const h = c.replace('#', ''), f = h.length === 3 ? h.split('').map(x => x + x).join('') : h; return [0, 2, 4].map(i => parseInt(f.slice(i, i + 2), 16)).concat(1); };
    const mix = (A, pc, B) => { const a = hex(A), b = hex(B), t = pc / 100, al = a[3] * t + b[3] * (1 - t), ch = i => Math.round(al ? (a[i] * a[3] * t + b[i] * b[3] * (1 - t)) / al : 0);
      return al >= 0.999 ? '#' + [0, 1, 2].map(i => ch(i).toString(16).padStart(2, '0')).join('') : `rgba(${ch(0)},${ch(1)},${ch(2)},${al.toFixed(3)})`; };
    let css = html.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/light-dark\(([^,]+),[^)]+\)/g, '$1');
    const V = {}; css.replace(/--([a-z]+):(#[0-9a-fA-F]{3,6})/g, (m0, k, v) => { if (!V[k]) V[k] = v; });
    css = css.replace(/var\(--([a-z]+)\)/g, (m0, k) => k === 'c' ? m0 : V[k] || m0)
      .replace(/color-mix\(in srgb,\s*(#[0-9a-fA-F]{3,6}|transparent)\s+(\d+)%,\s*(#[0-9a-fA-F]{3,6}|transparent)\)/g, (m0, A, pc, B) => mix(A, +pc, B));
    const vars = 'text{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}';
    const roomFill = svg => svg.replace(/style="--c:(#[0-9a-fA-F]{3,6})"/g, (m0, c) => `style="fill:${mix(c, 38, V.paper)}"`);
    const views = { basement: [-1, 'Basement −5.5 m'], ground: [0, 'Ground +2 m'], upper: [1, 'Upper +11 m'], terrace: [2, 'Terrace +19 m'], grounds: ['site', 'Grounds'], valley: ['valley', 'Valley'] };
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'notme-plans-')), N = 2000;
    let made = 0;
    Object.entries(views).forEach(([v, [L, title]]) => {
      const { svg, view } = root.MansionPlan.draw(L), [x, y, w, h] = view, pad = w * 0.035, vw = w, vh = h + pad, S = Math.max(vw, vh);
      const cls = L === 'site' ? 'ground' : L === 'valley' ? 'valleyv' : '';
      // Quick Look draws an SVG exactly only on a square canvas: draw the plan on a square and crop it back out of the middle
      const doc = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x - (S - vw) / 2} ${y - pad - (S - vh) / 2} ${S} ${S}" width="${N}" height="${N}" class="${cls}"><style>${vars}${css}svg{width:${N}px;height:${N}px;max-height:none}</style>`
        + `<rect x="${x - (S - vw) / 2}" y="${y - pad - (S - vh) / 2}" width="${S}" height="${S}" fill="${V.bg || '#f3ece1'}"/>${roomFill(svg)}`
        + `<text x="${x + w * 0.012}" y="${y - pad * 0.3}" style="text-anchor:start;font-weight:700;font-size:${(pad * 0.55).toFixed(2)}px;fill:#1d1216;stroke:none">NotMe mansion v6.7: ${title}</text></svg>`;
      const svgFile = path.join(tmp, `plan-${v}.svg`), png = path.join(GAME, `plan-${v}.png`), out = svgFile + '.png';
      fs.writeFileSync(svgFile, doc);
      spawnSync('qlmanage', ['-t', '-s', String(N), '-o', tmp, svgFile], { stdio: 'ignore', timeout: 60000 });
      if (!fs.existsSync(out)) return;
      const r = spawnSync('sips', ['-c', String(Math.round(N * vh / S)), String(Math.round(N * vw / S)), out, '--out', png], { stdio: 'ignore', timeout: 60000 });
      if (r.status === 0 && fs.existsSync(png)) made++;
    });
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(made ? `out/plan-*.png: ${made} updated (Quick Look)` : 'plan pictures skipped (no Chrome, Quick Look failed)');
  } else console.log('plan pictures skipped (no Chrome)');
}
