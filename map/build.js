// Rebuilds every output from map-data.js. Run after ANY change:   node build.js
//
//   out/station-layout.glb       whole map + mountains (for viewing / importing)
//   ue5/layout.json              data for ue5/build_station.py
//   ue5/terrain.glb              mountains only
//   ue5/terrain_heightmap.png    16-bit heightmap for an Unreal Landscape (+ ue5/terrain_heightmap.json)
//   out/map.png, map.svg         floor plans (needs Google Chrome; skipped if missing)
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
console.log(`ue5/layout.json: ${layout.slabs.length} slabs, ${layout.meshes.length} meshes, terrain ${layout.terrain.n + 1}² points`);

// ---------- 2. geometry -> GLB ----------
// map coords: x east, y south, z up. glTF: X = x, Y = z, Z = y (same as the 3D page export)
const hexRGB = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
class Prims {
  constructor() { this.by = {}; }
  get(mat) { return this.by[mat] || (this.by[mat] = { pos: [], nor: [], col: null, idx: [] }); }
  tri(mat, a, b, c) { // a, b, c in map coords
    const p = this.get(mat), n = norm3(cross3(sub3(b, a), sub3(c, a)));
    const base = p.pos.length / 3;
    [a, b, c].forEach(v => { p.pos.push(v[0], v[2], v[1]); p.nor.push(n[0], n[2], n[1]); });
    p.idx.push(base, base + 2, base + 1); // axis swap flips handedness, so flip the winding
  }
  quad(mat, a, b, c, d) { this.tri(mat, a, b, c); this.tri(mat, a, c, d); }
}
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm3 = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

function earClip(poly) { // returns triangles as index triples (polygon may be concave)
  const pts = poly.slice(), idx = pts.map((_, i) => i), out = [];
  const area = pts.reduce((s, p, i) => s + (p[0] * pts[(i + 1) % pts.length][1] - pts[(i + 1) % pts.length][0] * p[1]), 0);
  if (area < 0) idx.reverse();
  const crossz = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const inside = (p, a, b, c) => crossz(a, b, p) >= -1e-9 && crossz(b, c, p) >= -1e-9 && crossz(c, a, p) >= -1e-9;
  let guard = 0;
  while (idx.length > 3 && guard++ < 10000) {
    let cut = false;
    for (let i = 0; i < idx.length; i++) {
      const ia = idx[(i + idx.length - 1) % idx.length], ib = idx[i], ic = idx[(i + 1) % idx.length];
      const a = pts[ia], b = pts[ib], c = pts[ic];
      if (crossz(a, b, c) <= 1e-9) continue;
      if (idx.some(j => j !== ia && j !== ib && j !== ic && inside(pts[j], a, b, c))) continue;
      out.push([ia, ib, ic]); idx.splice(i, 1); cut = true; break;
    }
    if (!cut) idx.splice(0, 1); // degenerate vertex
  }
  if (idx.length === 3) out.push(idx.slice());
  return out;
}

function addSlab(P, s) {
  const tris = earClip(s.poly);
  tris.forEach(([a, b, c]) => {
    const A = s.poly[a], B = s.poly[b], Cc = s.poly[c];
    P.tri(s.mat, [A[0], A[1], s.z1], [B[0], B[1], s.z1], [Cc[0], Cc[1], s.z1]);
    P.tri(s.mat, [A[0], A[1], s.z0], [Cc[0], Cc[1], s.z0], [B[0], B[1], s.z0]);
  });
  s.poly.forEach((p, i) => {
    const q = s.poly[(i + 1) % s.poly.length];
    P.quad(s.mat, [p[0], p[1], s.z0], [q[0], q[1], s.z0], [q[0], q[1], s.z1], [p[0], p[1], s.z1]);
  });
}
function addMesh(P, m) {
  const [cx, cy, cz] = m.pos, [sx, sy, sz] = m.size, a = m.yaw * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
  const W = (lx, ly, lz) => [cx + lx * ca - ly * sa, cy + lx * sa + ly * ca, cz + lz];
  if (m.shape === 'cube') {
    const v = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(([x, y, z]) => W(x * sx / 2, y * sy / 2, z * sz / 2));
    [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]].forEach(f => P.quad(m.mat, v[f[0]], v[f[1]], v[f[2]], v[f[3]]));
    return;
  }
  const N = 16, ring = (r, z, k) => { const t = 2 * Math.PI * k / N; return W(Math.cos(t) * r * sx, Math.sin(t) * r * sy, z * sz); };
  if (m.shape === 'cylinder' || m.shape === 'cone') {
    const top = m.shape === 'cone' ? 0 : 0.5;
    for (let k = 0; k < N; k++) {
      const a0 = ring(0.5, -0.5, k), a1 = ring(0.5, -0.5, k + 1), b0 = ring(top, 0.5, k), b1 = ring(top, 0.5, k + 1);
      P.quad(m.mat, a0, a1, b1, b0);
      P.tri(m.mat, W(0, 0, -sz / 2), a1, a0);
      if (top) P.tri(m.mat, W(0, 0, sz / 2), b0, b1);
    }
    return;
  }
  // sphere (low poly)
  const LAT = 8;
  const sp = (i, k) => { const th = Math.PI * i / LAT, ph = 2 * Math.PI * k / N; return W(Math.sin(th) * Math.cos(ph) * sx / 2, Math.sin(th) * Math.sin(ph) * sy / 2, Math.cos(th) * sz / 2); };
  for (let i = 0; i < LAT; i++) for (let k = 0; k < N; k++) P.quad(m.mat, sp(i, k), sp(i + 1, k), sp(i + 1, k + 1), sp(i, k + 1));
}
function addTerrain(P, t) {
  // own primitive: vertex colours and indices must not mix with station meshes
  const p = P.get('mountains'), n = t.n, W = n + 1;
  if (p.pos.length) throw new Error('addTerrain: mountains primitive must be empty');
  p.col = [];
  const H = (i, j) => t.h[j * W + i];
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const x = t.x0 + i * t.cell, y = t.y0 + j * t.cell, z = H(i, j);
    const dzx = H(Math.min(n, i + 1), j) - H(Math.max(0, i - 1), j), dzy = H(i, Math.min(n, j + 1)) - H(i, Math.max(0, j - 1));
    const nm = norm3([-dzx, -dzy, 4 * t.cell]);
    p.pos.push(x, z, y); p.nor.push(nm[0], nm[2], nm[1]);
    const steep = 1 - nm[2], c = z > 140 ? [0.92, 0.93, 0.95] : steep > 0.15 ? [0.45, 0.42, 0.39] : z > 8 ? [0.38, 0.45, 0.28] : [0.40, 0.35, 0.26];
    p.col.push(...c);
  }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const a = j * W + i, b = a + 1, c = a + W, d = c + 1;
    p.idx.push(a, b, c, b, d, c);
  }
}

function writeGLB(P, file) {
  const mats = Object.keys(P.by), chunks = [], bufferViews = [], accessors = [], prims = [], materials = [];
  let offset = 0;
  const pushView = (typed, target) => {
    const buf = Buffer.from(typed.buffer, typed.byteOffset, typed.byteLength), pad = (4 - (buf.length % 4)) % 4;
    chunks.push(buf, Buffer.alloc(pad));
    bufferViews.push({ buffer: 0, byteOffset: offset, byteLength: buf.length, target });
    offset += buf.length + pad;
    return bufferViews.length - 1;
  };
  mats.forEach((name, mi) => {
    const p = P.by[name], pos = new Float32Array(p.pos), nor = new Float32Array(p.nor), idx = new Uint32Array(p.idx);
    if (p.col && p.col.length !== p.pos.length) throw new Error(`${name}: colour count does not match vertex count`);
    if (p.idx.some(i => i >= p.pos.length / 3)) throw new Error(`${name}: index out of range`);
    const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < pos.length; i += 3) for (let k = 0; k < 3; k++) { min[k] = Math.min(min[k], pos[i + k]); max[k] = Math.max(max[k], pos[i + k]); }
    accessors.push({ bufferView: pushView(pos, 34962), componentType: 5126, count: pos.length / 3, type: 'VEC3', min, max });
    const aPos = accessors.length - 1;
    accessors.push({ bufferView: pushView(nor, 34962), componentType: 5126, count: nor.length / 3, type: 'VEC3' });
    const attributes = { POSITION: aPos, NORMAL: aPos + 1 };
    if (p.col) { accessors.push({ bufferView: pushView(new Float32Array(p.col), 34962), componentType: 5126, count: p.col.length / 3, type: 'VEC3' }); attributes.COLOR_0 = accessors.length - 1; }
    accessors.push({ bufferView: pushView(idx, 34963), componentType: 5125, count: idx.length, type: 'SCALAR' });
    prims.push({ attributes, indices: accessors.length - 1, material: mi });
    const spec = M.MATERIALS[name] || (layout.roomColors[name] ? { color: layout.roomColors[name] } : { color: '#ffffff' });
    const rgb = hexRGB(spec.color);
    const mat = { name, doubleSided: true, pbrMetallicRoughness: { baseColorFactor: [...rgb, spec.opacity || 1], metallicFactor: 0, roughnessFactor: 0.85 } };
    if (spec.opacity) mat.alphaMode = 'BLEND';
    if (spec.glow) mat.emissiveFactor = rgb.map(v => Math.min(1, v * 0.6));
    materials.push(mat);
  });
  const bin = Buffer.concat(chunks);
  const json = { asset: { version: '2.0', generator: 'map-design build.js' }, scene: 0, scenes: [{ nodes: [0] }],
    nodes: [{ name: path.basename(file, '.glb'), mesh: 0 }], meshes: [{ primitives: prims }], materials, accessors, bufferViews, buffers: [{ byteLength: bin.length }] };
  let js = Buffer.from(JSON.stringify(json)); js = Buffer.concat([js, Buffer.alloc((4 - (js.length % 4)) % 4, 0x20)]);
  const header = Buffer.alloc(12); header.writeUInt32LE(0x46546c67, 0); header.writeUInt32LE(2, 4); header.writeUInt32LE(12 + 8 + js.length + 8 + bin.length, 8);
  const ch = (len, type) => { const b = Buffer.alloc(8); b.writeUInt32LE(len, 0); b.writeUInt32LE(type, 4); return b; };
  fs.writeFileSync(file, Buffer.concat([header, ch(js.length, 0x4e4f534a), js, ch(bin.length, 0x004e4942), bin]));
  return fs.statSync(file).size;
}

const terrain = M.terrainGrid(g, 4);
const station = new Prims();
g.slabs.forEach(s => addSlab(station, s));
g.meshes.forEach(m => addMesh(station, m));
addTerrain(station, terrain);
const kb = n => (n / 1024).toFixed(0) + ' KB';
console.log('out/station-layout.glb:', kb(writeGLB(station, path.join(GAME, 'station-layout.glb'))));
const mountains = new Prims(); addTerrain(mountains, terrain);
console.log('ue5/terrain.glb:', kb(writeGLB(mountains, path.join(UE, 'terrain.glb'))));

// ---------- 3. 16-bit heightmap for an Unreal Landscape ----------
{
  const SIZE = 505, T = M.TERRAIN, step = T.size / (SIZE - 1), ZSCALE = 128; // landscape Z scale 128 -> +-327 m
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
    note: 'Landscape mode > Import from file. Use these scale and location values. Valley floor = 0 m; the station sits in the middle.' }, null, 1));
  console.log(`ue5/terrain_heightmap.png: ${SIZE}x${SIZE}, 16-bit`);
}

// ---------- 4. floor plan images (optional, needs Chrome) ----------
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
if (fs.existsSync(CHROME) && !process.argv.includes('--no-images')) {
  const { spawn } = require('child_process');
  (async () => {
    const port = 9400 + Math.floor(Math.random() * 400);
    const prof = fs.mkdtempSync(path.join(require('os').tmpdir(), 'mapimg-'));
    const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    try {
      let t; for (let i = 0; i < 50 && !t; i++) { await sleep(200); try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === 'page'); } catch {} }
      const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
      let id = 0; const pend = new Map(); ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
      const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
      await send('Page.enable');
      await send('Emulation.setDeviceMetricsOverride', { width: 2200, height: 1400, deviceScaleFactor: 1, mobile: false });
      await send('Page.navigate', { url: 'file://' + path.join(HERE, 'map-2d.html') }); await sleep(3000);
      const ev = async e => (await send('Runtime.evaluate', { expression: e, returnByValue: true })).result.result.value;
      fs.writeFileSync(path.join(GAME, 'map.svg'), await ev('document.getElementById("map").outerHTML'));
      const b = JSON.parse(await ev('JSON.stringify(document.getElementById("map").getBoundingClientRect())'));
      const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: b.x, y: b.y, width: b.width, height: b.height, scale: 1 } });
      fs.writeFileSync(path.join(GAME, 'map.png'), Buffer.from(shot.result.data, 'base64'));
      console.log('out/map.png + map.svg: updated');
      ws.close();
    } catch (e) { console.warn('map images skipped:', e.message); }
    chrome.kill();
  })();
} else console.log('map images skipped (no Chrome)');
