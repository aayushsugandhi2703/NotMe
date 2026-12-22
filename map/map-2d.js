// Draws the mansion plans as SVG, one level at a time. Used by map-2d.html (also served as index.html).
(function (root) {
  const D = root.MapData, G = D.build(), MAP = D.MAP, SITE = D.SITE;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pts = poly => poly.map(p => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join(' ');
  const line = (a, b, cls) => `<line class="${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
  const pl = (ps, cls) => `<polyline class="${cls}" points="${pts(ps)}"/>`;
  const label = (p, text, cls = 'lbl') => `<text class="${cls}" x="${p[0].toFixed(2)}" y="${p[1].toFixed(2)}">${esc(text)}</text>`;
  const VIEW = { '-1': [-18, -3, 118, 70], 0: [-5, -8, 106, 84], site: [-80, -62, 300, 216], valley: [-330, -400, 760, 800], 1: [-5, -8, 106, 68], 2: [-5, -8, 106, 68] };
  const MACHINE_NO = Object.fromEntries(MAP.machines.map((m, i) => [m.room, i + 1]));
  const LABEL_AT = { HALL: [48, 6], UH: [48, 3.5], POOLB: [15.75, 17], POOL: [15.75, 7.6], TER: [48, 27.4], CIN: [14, 8], REACT: [38, 12], ELEC: [32, 21], BOIL: [64, 21.5], BC: [48, 26], BWP: [12, 28.6], ENTRY: [48, 65], WP: [12, 28.6], EP: [86, 28.6], UWP: [12, 28.6], UEP: [86, 28.6], GALL: [48, 49.4], SEC: [12, 42], LNG: [84, 42], LGW: [1.75, 40], LGE: [94.25, 40], BREW: [84, 18], CELL: [82, 51.5], BEP: [84, 28.6] };
  const STAIR_NAME = { SDW: 'Down', SDE: 'Down', SUW: 'Up', SUE: 'Up', GST: 'Up to the yard', RAMP: 'Ramp up', TSW: 'Terrace 1', TSE: 'Terrace 2', PST: 'Porch steps', BST: 'Back steps' };
  const STAIR_LEVEL = { SDW: 0, SDE: 0, SUW: 0, SUE: 0, GST: -1, RAMP: -1, TSW: 1, TSE: 1, PST: 0, BST: 0 };
  const STAIR_AT = { SDW: [36.2, 40], SDE: [59.8, 40], SUW: [45.6, 17], SUE: [50.4, 17], PST: [42, 72], BST: [30, -2.4] };
  // a point and direction at a distance along a stair (straight or curved)
  const frameAt = (s, d) => {
    if (!s.path) return { p: [s.from[0] + s.u[0] * d, s.from[1] + s.u[1] * d], t: s.u };
    let i = 0; while (i < s.cum.length - 2 && s.cum[i + 1] < d) i++;
    const a = s.path[i], b = s.path[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    return { p: [a[0] + t[0] * (d - s.cum[i]), a[1] + t[1] * (d - s.cum[i])], t };
  };
  const shapePath = x => [x.poly].concat(x.holes || []).map(r => 'M' + r.map(p => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join('L') + 'Z').join('');

  function outside() {
    const b = SITE.bound, pz = SITE.plaza, f = SITE.fountain;
    const mt = SITE.mountains;
    let s = `<rect class="mountain" x="-300" y="-300" width="700" height="700"/><ellipse class="valley" cx="${mt.c[0]}" cy="${mt.c[1]}" rx="${mt.rx}" ry="${mt.ry}"/><ellipse class="yard" cx="${b.c[0]}" cy="${b.c[1]}" rx="${b.rx}" ry="${b.ry}"/>`;
    s += SITE.grass.map(g => `<circle class="grass" cx="${g.c[0]}" cy="${g.c[1]}" r="${g.r}"/>`).join('');
    s += [SITE.loopLine].concat(SITE.paths).map(p => `<polyline class="path" style="stroke-width:${(SITE.widthOf(p) - 0.4).toFixed(1)}" points="${pts(p)}"/>`).join('');   // each path at its own width (v6.5: the loop and the paths by the house are 5 m)
    s += (SITE.pathFillets || []).map(f => `<polygon class="pathfill" points="${pts(f)}"/>`).join('');   // curved joins where paths meet
    s += `<circle class="plaza" cx="${pz.c[0]}" cy="${pz.c[1]}" r="${pz.r}"/><circle class="fountain" cx="${f.at[0]}" cy="${f.at[1]}" r="${f.r}"/><circle class="fountain" cx="${f.at[0]}" cy="${f.at[1]}" r="${f.r * 0.45}"/>`;
    s += SITE.lamps.map(p => `<circle class="lamp" cx="${p[0]}" cy="${p[1]}" r="0.6"/>`).join('') + SITE.statues.map(p => `<rect class="post" x="${p[0] - 0.55}" y="${p[1] - 0.55}" width="1.1" height="1.1"/>`).join('');
    s += SITE.hedges.map(h => line(h[0], h[1], 'hedge')).join('') + `<rect class="post" x="${SITE.shed[0] - 2}" y="${SITE.shed[1] - 1.5}" width="4" height="3"/>` + label([SITE.shed[0], SITE.shed[1] + 4.2], 'Shed', 'lbl small dim');
    // the boundary wall (grand iron railings with urn piers; v6.3), its two gates, the low garden railing round the house
    { const runs = []; let cur = []; SITE.wall.forEach((p, i) => { if (SITE.gates.some(g => i > g.i0 && i < g.i1)) { if (cur.length > 1) runs.push(cur); cur = []; } else cur.push(p); }); if (cur.length > 1) runs.push(cur.concat([SITE.wall[0]]));
      s += runs.map(r => pl(r, 'wall2')).join('') + G.wallPiers.map(q => `<rect class="post" x="${q.p[0] - (q.gate ? 0.9 : 0.5)}" y="${q.p[1] - (q.gate ? 0.9 : 0.5)}" width="${q.gate ? 1.8 : 1}" height="${q.gate ? 1.8 : 1}"/>`).join('');
      SITE.gates.forEach(g => { s += label([g.at[0] + (g.at[0] > 100 ? -9 : 0), g.at[1] + (g.at[0] > 100 ? -4 : 6)], g.name, 'lbl small gold'); }); }
    s += pl(SITE.garden.poly.concat([SITE.garden.poly[0]]), 'fence');
    // the railway: ballast and sleepers on the main line and the passing loop, the platform, the station building
    s += pl(SITE.railway, 'rail2') + pl(SITE.railway, 'sleepers') + pl(SITE.railLoop, 'rail2') + pl(SITE.railLoop, 'sleepers');
    s += pl(SITE.platform.line, 'platform') + label([SITE.platform.line[15][0] + 9, SITE.platform.line[15][1] + 14], 'Platform 1', 'lbl small dim');
    // v6.6 station: platform 2 east of the loop, the goods siding and shed, the footbridge, signal box, water tower, coal stage
    { const P2 = SITE.railLoop.filter(p => p[1] >= 14 && p[1] <= 48).map(p => [p[0] + 4.4, p[1]]); s += `<polyline class="platform" style="stroke-width:4" points="${pts(P2)}"/>` + label([P2[0][0] + 4, P2[0][1] - 2], 'Platform 2', 'lbl tiny dim'); }
    s += pl(SITE.siding, 'rail2') + pl(SITE.siding, 'sleepers');
    s += `<rect class="post" x="199.6" y="14" width="7.4" height="22"/>` + label([203.3, 38.5], 'Goods shed', 'lbl tiny dim');
    s += `<rect class="post" x="180" y="38.8" width="17.6" height="2.4"/>` + label([189, 37.6], 'Footbridge', 'lbl tiny dim');
    s += `<rect class="post" x="177.5" y="-9.5" width="4" height="5.5"/>` + label([179.5, -11], 'Signal box', 'lbl tiny dim');
    s += `<rect class="post" x="176" y="63" width="4" height="4"/><rect class="post" x="176" y="70" width="6" height="5"/>` + label([179, 77.5], 'Water tower, coal stage', 'lbl tiny dim');
    { const st = SITE.station; s += `<rect class="post" x="${st.c[0] - st.size[0] / 2}" y="${st.c[1] - st.size[1] / 2}" width="${st.size[0]}" height="${st.size[1]}"/>` + `<rect class="post" x="174" y="12" width="5.5" height="26" style="opacity:.55"/>` + label([st.c[0], st.c[1] + st.size[1] / 2 + 3.2], 'Station', 'lbl small'); }
    { const m = SITE.graveyard.mausoleum; s += `<polygon class="graveplot" points="${pts(SITE.graveyard.poly)}"/>` + `<rect class="post" x="${m.at[0] - m.size[0] / 2}" y="${m.at[1] - m.size[1] / 2}" width="${m.size[0]}" height="${m.size[1]}"/>`; }
    s += SITE.fire.map(f => `<circle class="fire" cx="${f.at[0]}" cy="${f.at[1]}" r="0.7"/>`).join('');
    s += SITE.graves.map(g => `<rect class="grave" x="${g.at[0] - 0.4}" y="${g.at[1] - 0.15}" width="0.8" height="1.9" transform="rotate(${g.rot} ${g.at[0]} ${g.at[1]})"/>`).join('');
    s += SITE.trees.map(t => `<circle class="tree" cx="${t[0]}" cy="${t[1]}" r="2.6"/>`).join('');
    // v6.7: stones of every size (tiny to heavy) and the campfires (the old one, 4 more in the grounds, 3 forest camps outside the wall)
    s += SITE.stones.flatMap(g => g.rocks).map(r => `<ellipse class="stone" cx="${r.q[0]}" cy="${r.q[1]}" rx="${(r.d * 0.62).toFixed(2)}" ry="${(r.d * 0.5).toFixed(2)}" transform="rotate(${r.yaw} ${r.q[0]} ${r.q[1]})"/>`).join('');
    SITE.campfires.forEach((c, k) => { s += `<circle class="fire" cx="${c[0]}" cy="${c[1]}" r="1.3"/>` + label([c[0], c[1] + 4.5], k ? (k < 5 ? 'Campfire' : 'Forest camp') : 'Campfire', 'lbl small'); });
    s += label([48, 119], 'Fountain plaza', 'lbl small dim') + label([122, 129], 'Graveyard', 'lbl small dim');
    // the gardens in the grounds (v6.3): the two parterres by the plaza and the hedge maze behind the house
    SITE.parterres.forEach(([x, y, w, d]) => { const cx = x + w / 2, cy = y + d / 2, bw = w / 2 - 2.5, bd = d / 2 - 2.5;
      s += `<rect class="gardenbed" x="${x}" y="${y}" width="${w}" height="${d}" rx="2.5"/>`;   // v6.5: rounded
      [[x + 1, y + 1], [cx + 1.5, y + 1], [x + 1, cy + 1.5], [cx + 1.5, cy + 1.5]].forEach(([qx, qy]) => { s += `<rect class="hedgebox" x="${qx}" y="${qy}" width="${bw}" height="${bd}" rx="1.2"/>`; });
      s += `<circle class="gardenbed" cx="${cx}" cy="${cy}" r="2.5"/><circle class="hedge" cx="${cx}" cy="${cy}" r="0.9"/>`; });
    s += label([19, 86.6], 'Parterre', 'lbl tiny') + label([77, 86.6], 'Parterre', 'lbl tiny');
    { const Z = SITE.maze, { x0, y0, w, d, cw, ch } = Z, L2 = (a, b) => line(a, b, 'mazehedge');
      s += `<rect class="gardenbed" x="${x0}" y="${y0}" width="${w}" height="${d}" rx="0.5"/>`;
      s += L2([x0, y0], [x0 + w, y0]) + L2([x0 + w, y0], [x0 + w, y0 + d]) + L2([x0, y0 + d], [x0 + Z.south * cw, y0 + d]) + L2([x0 + (Z.south + 1) * cw, y0 + d], [x0 + w, y0 + d]) + L2([x0, y0], [x0, y0 + Z.west * ch]) + L2([x0, y0 + (Z.west + 1) * ch], [x0, y0 + d]);
      Z.walls.forEach(k => { const [c, r] = k.slice(1).split(',').map(Number); s += k[0] === 'v' ? L2([x0 + (c + 1) * cw, y0 + r * ch], [x0 + (c + 1) * cw, y0 + (r + 1) * ch]) : L2([x0 + c * cw, y0 + (r + 1) * ch], [x0 + (c + 1) * cw, y0 + (r + 1) * ch]); });
      s += label([x0 + w / 2, y0 - 1.6], 'Hedge maze', 'lbl small'); }
    s += label([196, -40], 'Railway (to the tunnel)', 'lbl small dim') + label([100, 88], 'Curved stone path', 'lbl small dim') + label([48, -60], 'Boundary wall: iron railings, urn piers, yew hedge', 'lbl small dim');
    return s;
  }

  // the whole valley: flat floor, low foothills, then a ring of peaks (icy, patchy snow or bare rock)
  function valley() {
    const mt = SITE.mountains;
    let s = `<rect class="mountain" x="-1000" y="-1000" width="2100" height="2100"/>`;
    s += `<ellipse class="foothill" cx="${mt.c[0]}" cy="${mt.c[1]}" rx="${mt.rx * 1.25}" ry="${mt.ry * 1.25}"/><ellipse class="valley" cx="${mt.c[0]}" cy="${mt.c[1]}" rx="${mt.rx}" ry="${mt.ry}"/>`;
    s += pl(SITE.railway, 'rail2 thick') + pl(SITE.wall.concat([SITE.wall[0]]), 'wall2');
    s += `<polygon class="house" points="${pts([[0, 0], [96, 0], [96, 56], [0, 56]])}"/>` + label([48, -14], 'Mansion', 'lbl big');
    const seen = {}, tags = [];
    SITE.peaks.slice().sort((a, b) => a.at[1] - b.at[1]).forEach(p => {
      const w = p.r * 1.3, h = p.h * 0.45, [x, y] = p.at;
      s += `<polygon class="peak" points="${pts([[x - w / 2, y + h / 3], [x, y - h * 2 / 3], [x + w / 2, y + h / 3]])}"/>`;
      if (p.ice) { const f = p.ice === 1 ? 0.5 : 0.25; s += `<polygon class="ice" points="${pts([[x - w / 2 * f, y - h * 2 / 3 + h * f], [x, y - h * 2 / 3], [x + w / 2 * f, y - h * 2 / 3 + h * f]])}"/>`; }
      const kind = p.big ? 'Big icy peak' : p.ice ? 'Patchy snow' : 'Bare rock';
      if (!seen[kind] && (p.big || Math.abs(x - 36) > 100) && !p.tunnel) { seen[kind] = 1; tags.push(label([x, y + h / 3 + 8], `${kind}, ${p.h} m`, 'lbl tiny2')); }
    });
    s += tags.join('');
    s += label([48, 150], 'Rolling snowy valley, about 350 m across', 'lbl big dim') + label([mt.c[0], mt.c[1] + mt.ry * 1.1], 'Foothills', 'lbl big dim');
    // v6.7: the forest on the hills and the boulders
    s += SITE.boulders.flatMap(g => g.rocks).map(r => `<circle class="stone" cx="${r.q[0]}" cy="${r.q[1]}" r="${Math.max(1.2, r.d * 0.6).toFixed(1)}"/>`).join('');
    s += SITE.forest.map(t2 => `<circle class="tree" cx="${t2.at[0]}" cy="${t2.at[1]}" r="${(2.6 * t2.s).toFixed(1)}"/>`).join('') + label([-260, -330], 'Forest on the hills', 'lbl big dim');
    D.tunnelPortals().forEach(tp => { s += `<circle class="tunnel" cx="${tp.at[0]}" cy="${tp.at[1]}" r="6"/>` + label([tp.at[0] + 34, tp.at[1] + 4], 'Tunnel', 'lbl tiny2'); });
    return s;
  }

  function stairs(s) {
    const lo = s.h0 < s.h1 ? s.from : s.to, hi = s.h0 < s.h1 ? s.to : s.from;
    const n = Math.max(1, Math.round(s.L / 0.6)), out = [], h = s.width / 2;
    if (s.h0 !== s.h1) for (let k = 1; k < n; k++) {
      const { p: c, t } = frameAt(s, s.L * k / n), nn = [-t[1], t[0]];
      out.push(line([c[0] - nn[0] * h, c[1] - nn[1] * h], [c[0] + nn[0] * h, c[1] + nn[1] * h], 'tread'));
    }
    if (s.h0 !== s.h1) {
      const up = s.h1 > s.h0, pts2 = []; for (let k = 0; k <= 12; k++) { const d = s.L * (0.12 + 0.76 * (up ? k : 12 - k) / 12); pts2.push(frameAt(s, d).p); }
      out.push(`<polyline class="arrow" points="${pts(pts2)}" marker-end="url(#up)"/>`);
    }
    return `<g class="stairs" data-id="${s.id}"><polygon class="sp ${s.h0 === s.h1 ? 'lobby' : 'stairfill'}" points="${pts(s.poly)}"/>${out.join('')}</g>`;
  }

  // the chateau roof garden on the terrace (v6.2), from MAP.garden
  function garden() {
    const g = MAP.garden; let s = '';
    const R = (r, cls, rx = 0) => `<rect class="${cls}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="${rx}"/>`;
    g.knots.forEach(([x, y, w, d]) => { const cx = x + w / 2, cy = y + d / 2;
      s += R([x, y, w, d], 'hedge', 0.6) + R([x + 0.6, y + 0.6, w - 1.2, d - 1.2], 'gardenbed', 0.3);
      s += line([x + 0.9, y + 0.9], [cx - 2.5, cy - 2.4], 'hedgeline') + line([x + w - 0.9, y + 0.9], [cx + 2.5, cy - 2.4], 'hedgeline') + line([x + 0.9, y + d - 0.9], [cx - 2.5, cy + 2.4], 'hedgeline') + line([x + w - 0.9, y + d - 0.9], [cx + 2.5, cy + 2.4], 'hedgeline');
      s += `<circle class="hedgering" cx="${cx}" cy="${cy}" r="3.2"/><circle class="glassh" cx="${cx}" cy="${cy}" r="1.7"/>` + label([cx, y + d + 1.3], 'Knot garden + gazebo', 'lbl tiny'); });
    { const [x, y, w, d] = g.pool; s += R([x, y, w, d], 'kerb', 0.5) + R([x + 0.5, y + 0.5, w - 1, d - 1], 'water', 0.3) + `<circle class="kerb" cx="${x + w / 2}" cy="${y + d / 2}" r="0.8"/>` + label([x + w / 2, y + d + 1.2], 'Reflecting pool', 'lbl tiny'); }
    g.pergolas.forEach(([x, y, w, d]) => { s += R([x, y, w, d], 'pergola'); for (let k = 0; k <= d; k += 1.5) s += line([x, y + k], [x + w, y + k], 'rafter'); s += label([x + w / 2, y + d + 1.1], 'Pergola', 'lbl tiny'); });
    { const o = g.orangery, [x, y, w, d] = o.rect; s += R([x, y, w, d], 'glassh'); for (let k = 1.5; k < w; k += 1.5) s += line([x + k, y], [x + k, y + d], 'glassgrid');
      o.doors.forEach(dx => { s += `<rect class="door" x="${dx - o.doorW / 2}" y="${y - 0.15}" width="${o.doorW}" height="0.3"/>`; });
      s += label([x + w / 2, y + d / 2], 'Winter orangery', 'lbl small') + label([x + w / 2, y + d / 2 + 1.3], 'clock on its south front', 'lbl tiny'); }
    g.belvederes.forEach(([x, y, w, d]) => { s += R([x - 0.2, y, w + 0.4, d], 'belv') + label([x + w / 2, y - 0.6], 'Belvedere', 'lbl tiny'); });
    { const { at, r } = g.exedra; s += `<path class="hedgeline exedra" d="M${at[0] - r} ${at[1]} A${r} ${r} 0 0 1 ${at[0] + r} ${at[1]}"/>` + label([at[0], at[1] + 1.3], 'Exedra + statue', 'lbl tiny'); }
    g.topiary.forEach(q => { s += `<circle class="hedge" cx="${q[0]}" cy="${q[1]}" r="0.75"/>`; });
    return s;
  }
  function draw(view) {
    if (view === 'valley') return { svg: valley(), view: VIEW.valley };
    const site = view === 'site', L = site ? 0 : view;
    let s = `<defs><marker id="up" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0,0 L6,3 L0,6 z" class="arrowhead"/></marker></defs>`;
    if (site) s += outside();
    G.spaces.filter(x => !x.levels.includes(L) && !x.inRoom).forEach(x => { s += `<polygon class="ghost" points="${pts(x.poly)}"/>`; });
    const here = G.spaces.filter(x => x.levels.includes(L));
    here.filter(x => x.kind !== 'stairs').forEach(x => {
      const cls = x.kind === 'room' ? 'sp room' : x.open ? 'sp open' : 'sp lobby';
      const fill = x.kind === 'room' ? ` style="--c:${x.color}"` : '';
      s += x.holes ? `<path class="${cls}" data-id="${x.id}"${fill} fill-rule="evenodd" d="${shapePath(x)}"/>` : `<polygon class="${cls}" data-id="${x.id}"${fill} points="${pts(x.poly)}"/>`;
      if (x.voidPoly && L === 1) s += `<polygon class="void" points="${pts(x.voidPoly)}"/>` + label([48, 30], 'Open to the hall below', 'lbl small dim');
    });
    if (L === 2) { const h = MAP.helipad, oct = Array.from({ length: 8 }, (_, k) => [h.at[0] + h.r * Math.cos((k + 0.5) * Math.PI / 4), h.at[1] + h.r * Math.sin((k + 0.5) * Math.PI / 4)]); s += `<polygon class="helipad" points="${pts(oct)}"/>` + label([h.at[0], h.at[1] + 1.4], 'H', 'hmark'); }
    if (L === 1) G.slabs.filter(x => x.part === 'Water').forEach(w => { s += `<polygon class="water" points="${pts(w.poly)}"/>`; });
    if (!site) G.slabs.filter(x => x.id === 'RUG' && x.level === L && /_(Backing|Field)\d+$/.test(x.part)).forEach(r => { s += `<path class="rug${/Field/.test(r.part) ? ' rugf' : ''}" fill-rule="evenodd" d="${shapePath({ poly: r.outer, holes: r.inner })}"/>`; });   // v6.7: the rugs
    here.filter(x => x.kind === 'stairs').forEach(x => { s += stairs(x); });
    G.plan.filter(p => p.level === L).forEach(p => {
      if (p.type === 'open') return;
      s += line(p.p0, p.p1, p.type === 'wall' ? 'wall' : p.type === 'rail' ? 'railing' : p.type === 'shutter' ? 'shutter' : p.type === 'gap' ? 'gapline' : 'door');
    });
    // the folding gate stands folded open against its two posts, so the stair is clear
    here.filter(x => x.gate && L === 1).forEach(x => { [-1, 1].forEach(sg => { s += line([x.gate[0] + sg * 1.55, x.gate[1]], [x.gate[0] + sg * 2.05, x.gate[1]], 'gate'); }); s += label([x.gate[0], x.gate[1] - 1.1], 'Gate (open)', 'lbl small gold'); });
    if (L === 0 || L === 1) G.pillars.forEach(c => { if (L === 1 || G.spaceAt(c, D.ZG).id === 'HALL') s += `<circle class="col" cx="${c[0]}" cy="${c[1]}" r="0.45"/>`; });
    if (L === 2) { s += `<rect class="water" x="4.75" y="8" width="22" height="16"/>` + label([15.75, 16.4], 'Glass lantern', 'lbl small'); [[0, 25.5, 23.5, 27.5], [72.5, 3, 23.5, 50]].forEach(([x, y, w, d]) => { s += `<rect class="roof" x="${x}" y="${y}" width="${w}" height="${d}"/>`; }); s += label([12, 40], 'Slate mansard', 'lbl small dim') + label([84, 28], 'Slate mansard', 'lbl small dim') ; s += garden(); }
    if (L === -1) {
      s += `<circle class="reactor" cx="48" cy="8" r="2.6"/>` + label([55, 8.6], 'Reactor core', 'lbl small cyan');
      s += `<rect class="screen" x="27.3" y="5.25" width="0.5" height="18"/>` + label([24.6, 14.6], 'Screen 21:9', 'lbl tiny cyan');
      G.switches.forEach(w => { s += `<rect class="switch" x="${w.at[0] - 0.25}" y="${w.at[1] - 0.3}" width="0.5" height="0.6"/>`; });
      s += label([30.2, 17.4], 'Switches', 'lbl tiny');
      [[9, 41], [15, 41]].forEach(c => { s += `<rect class="car" x="${c[0] - 1}" y="${c[1] - 2.3}" width="2" height="4.6" rx="0.8"/>`; });
      s += label([12, 45.6], 'Cars', 'lbl small') + label([4.6, 43.2], 'Shutter', 'lbl small red');
    }
    if (L === 0) {
      s += `<path class="star" d="M48 62.2 l0.6 1.3 1.4 0.1 -1.1 0.9 0.4 1.4 -1.3 -0.8 -1.3 0.8 0.4 -1.4 -1.1 -0.9 1.4 -0.1z"/>`;
      s += label([14, 11], 'Seats step down to the screen', 'lbl tiny');
      s += `<rect class="screen" x="0.2" y="36.75" width="0.4" height="10"/>` + `<circle class="vaultdoor" cx="82" cy="14" r="2.4"/>`;
      s += label([48, 55], 'Front door', 'lbl tiny') + label([30, -1.2], 'Back door', 'lbl tiny') + label([48, 27], 'Open to the balcony', 'lbl tiny');
    }
    (MAP.chainSpots || []).filter(c => (c.room === 'OUT' ? 0 : G.byId[c.room].levels[0]) === L && (c.room !== 'OUT' || site)).forEach(c => {
      const left = c.wall === 'E', lx = c.at[0] + (left ? -0.95 : 0.95);
      s += `<circle class="chainspot" cx="${c.at[0]}" cy="${c.at[1]}" r="0.7"/><text class="lbl tiny red" style="text-anchor:${left ? 'end' : 'start'}" x="${lx.toFixed(2)}" y="${(c.at[1] + 0.3).toFixed(2)}">Chain</text>`;
    });
    (MAP.chutes || []).forEach(c => {
      const sq = (p, cls) => `<rect class="${cls}" x="${p[0] - 0.8}" y="${p[1] - 0.8}" width="1.6" height="1.6"/>`;
      if (L === 1) s += sq(c.from.at, 'chute') + label([c.from.at[0] - 2.6, c.from.at[1] + 2.4], 'Laundry chute (one way down)', 'lbl tiny');
      if (L === 0) s += sq(c.from.at, 'chuteshaft');
      if (L === -1) s += sq(c.to.at, 'chute') + label([c.to.at[0] - 2.2, c.to.at[1] + 1.6], 'Chute exit', 'lbl tiny');
    });
    MAP.vents.filter(vt => G.byId[vt.room].levels[0] === L).forEach(vt => { s += `<rect class="vent" x="${vt.at[0] - 0.6}" y="${vt.at[1] - 0.6}" width="1.2" height="1.2"/>` + label([vt.at[0], vt.at[1] - 1.0], 'Vent', 'lbl tiny'); });
    MAP.machines.filter(m => (m.room === 'OUT' ? 0 : G.byId[m.room].levels[0]) === L).forEach(m => {
      s += `<g class="mach"><circle cx="${m.at[0]}" cy="${m.at[1]}" r="1.25"/><text x="${m.at[0]}" y="${m.at[1] + 0.48}">${MACHINE_NO[m.room]}</text></g>`;
    });
    here.forEach(x => {
      if (x.kind === 'stairs') {
        if (STAIR_NAME[x.id] && STAIR_LEVEL[x.id] === L) s += label(STAIR_AT[x.id] || [(x.from[0] + x.to[0]) / 2 + (x.path || Math.abs(x.u[0]) > 0.5 ? 0 : 0), (x.from[1] + x.to[1]) / 2 + (x.path || Math.abs(x.u[1]) > 0.5 ? 0 : -2.3)], STAIR_NAME[x.id], 'lbl small');
        return;
      }
      const nm = x.name.replace(' (lobby)', '');
      s += label(LABEL_AT[x.id] || x.c || D.centroid(x.poly), nm, (site && x.kind !== 'room') || x.id === 'BWP' || x.id === 'BC' ? 'lbl small' : 'lbl');
    });
    return { svg: s, view: VIEW[view] };
  }

  root.MansionPlan = { G, MAP, SITE, draw, MACHINE_NO, esc };
})(this);
