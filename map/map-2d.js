// Draws the top-down map, room table and Unreal plan from map-data.js.
{
const { MAP, MATERIALS, build, roomArea, labelPoint } = MapData;
const G = build();
const B = G.bounds;
const rooms = G.spaces.filter(s => s.kind === 'room');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pts = poly => poly.map(p => p.join(',')).join(' ');
const lvl = f => f > 0 ? `+${f} m` : f < 0 ? `−${-f} m` : 'ground';
const r2 = v => Math.round(v * 100) / 100;

function svgMarkup() {
  const o = [];
  const W = B.x1 - B.x0, H = B.y1 - B.y0, GAP = 6;
  const vb = [B.x0 - 1, B.y0 - 5, W * 2 + GAP + 2, H + 9];
  o.push(`<svg id="map" xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" font-family="Chakra Petch, Inter, sans-serif" role="img" aria-label="Ground and upper floor plans">`);
  o.push(`<defs><marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ffd2a0"/></marker>
    <pattern id="air" width="1" height="1" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1" height="1" fill="#16222b"/><path d="M0 0.5H1" stroke="#2c4552" stroke-width="0.18"/></pattern></defs>`);
  o.push(`<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="#0f1216"/>`);
  const halo = 'paint-order="stroke" stroke="#0f1216" stroke-linejoin="round"';
  const onLevel = (s, L) => s.levels.includes(L);
  const meshLevel = m => (m.pos[2] >= G.splitHeight ? 1 : 0);

  [0, 1].forEach(L => {
    const dx = L ? W + GAP : 0;
    o.push(`<g transform="translate(${dx} 0)">`);
    let grid = '';
    for (let x = Math.ceil(B.x0 / 2) * 2; x <= B.x1; x += 2) grid += `M${x} ${B.y0}V${B.y1}`;
    for (let y = Math.ceil(B.y0 / 2) * 2; y <= B.y1; y += 2) grid += `M${B.x0} ${y}H${B.x1}`;
    o.push(`<path d="${grid}" stroke="#1a2028" stroke-width="0.05" fill="none"/>`);
    o.push(`<text x="${B.x0}" y="${B.y0 - 1.6}" font-size="2.2" font-weight="700" fill="#e8ebee">${L ? `Upper floor  +${G.upper} m` : 'Ground floor  0 m  (Reactor −3 m)'}</text>`);
    if (L) G.spaces.filter(s => onLevel(s, 0) && s.kind !== 'stairs').forEach(s => o.push(`<polygon points="${pts(s.poly)}" fill="none" stroke="#2a313a" stroke-width="0.15" stroke-dasharray="0.6 0.4"/>`));
    G.spaces.filter(s => onLevel(s, L)).forEach(s => {
      const fill = s.kind === 'air' ? 'url(#air)' : s.kind === 'room' ? s.color : s.kind === 'lobby' ? '#3d4654' : s.kind === 'stairs' ? '#3a414c' : s.open === 'rail' ? '#4a4030' : '#2b313b';
      o.push(`<g class="room"><title>${esc(s.name)}</title><polygon class="fill" points="${pts(s.poly)}" fill="${fill}" stroke="${s.kind === 'air' ? 'none' : fill}" stroke-width="0.06"/></g>`);
      if (s.kind === 'stairs') {
        const n = Math.ceil(Math.abs(s.h1 - s.h0) / 0.18), half = s.width / 2;
        let d = '';
        for (let k = 1; k < n; k++) { const f = G.pathFrame(s, s.L * k / n); d += `M${r2(f.p[0] + f.n[0] * half)} ${r2(f.p[1] + f.n[1] * half)}L${r2(f.p[0] - f.n[0] * half)} ${r2(f.p[1] - f.n[1] * half)}`; }
        o.push(`<path d="${d}" stroke="#7d8794" stroke-width="0.06"/>`);
        // arrow follows the stairs (curved ramps too); one-way ramps point the way to walk
        if (s.h1 === s.h0) return; // flat landing: no arrow
        const up = s.h1 > s.h0, rev = s.oneWay === 'out';
        const ps = Array.from({ length: 13 }, (_, i) => G.pathFrame(s, s.L * (0.12 + 0.76 * i / 12)).p);
        if (rev) ps.reverse();
        const a = ps[0], b = ps[ps.length - 1], m = ps[6];
        o.push(`<path d="M${ps.map(p => `${r2(p[0])} ${r2(p[1])}`).join('L')}" fill="none" stroke="#ffd2a0" stroke-width="0.25" marker-end="url(#arr)"/>`);
        const word = s.oneWay ? (s.oneWay === 'in' ? 'in ↓' : 'out ↑') : up ? 'up' : 'down';
        const side = s.path ? (s.oneWay === 'in' ? -1 : 1) * (s.width / 2 + 1.6) : s.width / 2 + 0.6;
        o.push(`<text x="${r2(m[0] + side)}" y="${r2(m[1])}" font-size="0.9" fill="#ffd2a0" text-anchor="middle" ${halo} stroke-width="0.25">${word}</text>`);
      }
    });
    // props on this level
    const P = [];
    G.meshes.filter(m => m.folder.startsWith('Props') && meshLevel(m) === L).forEach(m => {
      if (/_Seam|_Plant|_Low|_Leg|_Ring|_Cap|_Back|_Mound|_Branch|_Top/.test(m.name)) return;
      const col = MATERIALS[m.mat].color, op = m.mat === 'leaf' ? 0.42 : MATERIALS[m.mat].opacity ? 0.8 : 1, [x, y] = m.pos;
      if (m.shape === 'cube') P.push(`<rect x="${r2(x - m.size[0] / 2)}" y="${r2(y - m.size[1] / 2)}" width="${m.size[0]}" height="${m.size[1]}" fill="${col}" fill-opacity="${op}" transform="rotate(${m.yaw} ${x} ${y})"/>`);
      else P.push(`<ellipse cx="${x}" cy="${y}" rx="${m.size[0] / 2}" ry="${m.size[1] / 2}" fill="${col}" fill-opacity="${op}"/>`);
    });
    G.slabs.filter(sl => sl.part === 'Water' && L === 1).forEach(sl => P.push(`<polygon points="${pts(sl.poly)}" fill="#3fa7d6" fill-opacity="0.8"/>`));
    o.push(`<g>${P.join('')}</g>`);
    const path = t => G.plan.filter(l => l.type === t && l.level === L).map(l => `M${r2(l.p0[0])} ${r2(l.p0[1])}L${r2(l.p1[0])} ${r2(l.p1[1])}`).join('');
    o.push(`<path d="${path('wall')}" stroke="#e8ebee" stroke-width="0.3" stroke-linecap="square" fill="none"/>`);
    o.push(`<path d="${path('rail')}" stroke="#e8ebee" stroke-width="0.18" stroke-dasharray="0.4 0.25" fill="none"/>`);
    o.push(`<path d="${path('door')}" stroke="#ff7a59" stroke-width="0.6" fill="none"/>`);
    G.spaces.filter(s => onLevel(s, L) && s.kind === 'room').forEach(s => {
      const [x, y] = labelPoint(s).map(r2);
      o.push(`<text x="${x}" y="${y}" font-size="1.55" font-weight="700" fill="#fff" text-anchor="middle" ${halo} stroke-width="0.35">${esc(s.name)}</text>`);
      o.push(`<text x="${x}" y="${r2(y + 1.3)}" font-size="0.95" fill="#fff" fill-opacity="0.85" text-anchor="middle" ${halo} stroke-width="0.3">${roomArea(s)} m²${s.floor < 0 ? ' · −3 m' : ''}${s.open ? ' · open sky' : ''}${s.levels.length > 1 ? ' · 2 floors tall' : ''}</text>`);
    });
    G.spaces.filter(s => onLevel(s, L) && (s.kind === 'lobby' || s.kind === 'air' || s.open === 'rail')).forEach(s => {
      const c = s.kind === 'air' ? [r2(MapData.centroid(s.poly)[0]), r2(MapData.centroid(s.poly)[1] + 3.5)] : s.path ? s.path[Math.floor(s.path.length / 2)] : MapData.centroid(s.poly);
      o.push(`<text x="${r2(c[0])}" y="${r2(c[1])}" font-size="1.1" font-weight="700" fill="#c9d1da" text-anchor="middle" ${halo} stroke-width="0.3">${s.kind === 'air' ? 'open to the hall below' : esc(s.name)}</text>`);
    });
    o.push('</g>');
  });
  const sy = B.y1 + 2.5, sx = B.x0 + 1;
  o.push(`<path d="M${sx} ${sy}h10M${sx} ${sy - 0.5}v1M${sx + 5} ${sy - 0.35}v0.7M${sx + 10} ${sy - 0.5}v1" stroke="#e8ebee" stroke-width="0.18" fill="none"/><text x="${sx + 11}" y="${sy + 0.35}" font-size="1.1" fill="#9aa4b0">10 m</text>`);
  o.push('</svg>');
  return o.join('');
}

document.getElementById('mapWrap').innerHTML = svgMarkup();
const doors = G.plan.filter(l => l.type === 'door').length;
document.getElementById('stats').textContent =
  `Indoor research station: ${rooms.length} rooms on 3 levels, ${doors} doors, about ${B.x1 - B.x0 - 2} × ${B.y1 - B.y0 - 2} m. Two floors. Main Hall has only 2 doors; its grand stair is the main way up, the Cinema the back way. Every room is entered only by its own doors.` +
  (G.errors.length ? ' Layout problems: ' + G.errors.join('; ') : '');

document.getElementById('rows').innerHTML = rooms.map(s =>
  `<tr><td><span class="sw" style="background:${s.color}"></span><b>${s.id}</b> ${esc(s.name)}</td>` +
  `<td class="lv ${s.floor > 0 ? 'up' : s.floor < 0 ? 'down' : ''}">${lvl(s.floor)}</td><td>${roomArea(s)} m²</td><td>${s.roof === 'open' ? 'open sky, 4 m walls' : s.height + ' m'}</td>` +
  `<td>${G.doorCount[s.id]}</td><td>${esc(s.note)}</td></tr>`).join('');

const ROUTES = [
  ['Ground ring', 'Four bent corridors circle the Main Hall. Graveyard, Vault (under the Pool) and the two Reactor ramps sit off it, each by its own door. One flat roof covers the whole ground floor, so from upstairs it looks even.'],
  ['Main Hall', 'Only 2 doors: west and east. The bifurcated grand stair inside (one centre flight, then two arms west and east) is the main way between floors.'],
  ['Upper Lobby', 'Big landing at the top of the grand stair; its railing looks down into the hall. Three wings leave it.'],
  ['Upper wings', 'Cinema (west), Security (north-east) and the open-air walkway to the rooftop Pool. All dead ends back to the lobby.'],
  ['Cinema', 'Two floors tall rectangle with a curved 21:9 screen wall. Main door at the top (upstairs), small door at the front (ground): a back way between floors.'],
  ['Pool walkway', 'Open-air, it hugs the Main Hall\'s outside wall (north-east corner and east side) over the roof, then to the Pool. Overlooks the Graveyard yard.'],
  ['Reactor', 'Down 3 m. Two curved ramps off the south corridor: in by the west ramp, out by the east ramp (two doors). Electrical bay inside.'],
];
document.getElementById('routes').innerHTML = ROUTES.map(r => `<li><b>${r[0]}:</b> ${r[1]}</li>`).join('');

const UE = [
  ['Walls, floors, stairs (greybox)', 'Python script + Editor Actor Subsystem, Basic Shapes, Geometry Script for curved floors', 'Builds the exact layout in one click; same numbers as this map'],
  ['Final walls and floors', 'Modular ruin kit static meshes (Nanite) with grid snapping; curved walls from a few angled pieces', 'Swap greybox pieces 1:1; snapping keeps seams clean'],
  ['Stairs corridors', 'Modular stair meshes or a ramp with stair collision', 'Security and Reactor height changes'],
  ['Each room', 'Level Instance per room, later a Packed Level Actor', 'Edit a room on its own; packed rooms draw faster'],
  ['Graves, dead trees, debris', 'Fab assets + Foliage tool, or PCG scatter inside the room', 'Varied set dressing without placing each by hand'],
  ['Seats, safes, panels', 'Instanced Static Meshes, or PCG along a spline', 'Hundreds of copies at low cost'],
  ['Lighting (M4 Macs, 60 fps+)', 'Baked lightmaps; a few movable lights for sabotage; TSR upscaling', 'Realistic light at low cost; Lumen is too heavy for a base M4'],
  ['Open-air Graveyard and Pool', 'No roof; Sky Atmosphere + Directional Light + Sky Light; water material for the pool', 'Real sky and daylight over the open rooms'],
  ['Security camera wall', 'Scene Capture 2D → Render Target → screen material (low resolution, low update rate)', 'Live camera feeds that stay cheap'],
  ['Doors and sabotage locks', 'Blueprint door actor (Timeline) + Box Trigger', 'Open/close, lock during sabotage'],
  ['Vents (later)', 'Blueprint pair that teleports the saboteur', 'Hidden shortcuts between rooms'],
  ['Bots and testing', 'Nav Mesh Bounds Volume', 'AI and pathing across all levels and stairs'],
  ['Minimap', 'Export PNG from this page → UMG widget', 'Same top-down map in the HUD'],
];
document.getElementById('ue').innerHTML = UE.map(r => `<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');

const toast = msg => { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600); };
async function saveFile(filename, data) {
  if (window.claude && window.claude.use) {
    const dl = await window.claude.use('downloads');
    if (!dl) throw new Error('Saving files is not available in this view');
    await dl.save({ filename, data });
    return;
  }
  const url = URL.createObjectURL(data instanceof Blob ? data : new Blob([data]));
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
const fail = e => toast(e && e.code === 'declined' ? 'Save cancelled' : 'Could not save: ' + (e && e.message || e));
document.getElementById('svgBtn').addEventListener('click', () => {
  saveFile('station-map.svg', new Blob([svgMarkup()], { type: 'image/svg+xml' })).then(() => toast('SVG saved'), fail);
});
document.getElementById('pngBtn').addEventListener('click', () => {
  const PX = 32, w = (B.x1 - B.x0 + 2) * PX, h = (B.y1 - B.y0 + 5) * PX;
  const img = new Image();
  const url = URL.createObjectURL(new Blob([svgMarkup().replace('<svg ', `<svg width="${w}" height="${h}" `)], { type: 'image/svg+xml' }));
  img.onload = () => {
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    cv.getContext('2d').drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);
    cv.toBlob(b => saveFile('station-map.png', b).then(() => toast(`PNG saved (${w} × ${h}, ${PX} px per metre)`), fail), 'image/png');
  };
  img.onerror = () => toast('Could not draw the PNG');
  img.src = url;
});
}
