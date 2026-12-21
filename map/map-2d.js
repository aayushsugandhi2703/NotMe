// Draws the mansion plans as SVG, one level at a time. Used by map-2d.html (also served as index.html).
(function (root) {
  const D = root.MapData, G = D.build(), MAP = D.MAP, SITE = D.SITE;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pts = poly => poly.map(p => p[0].toFixed(2) + ',' + p[1].toFixed(2)).join(' ');
  const line = (a, b, cls) => `<line class="${cls}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
  const pl = (ps, cls) => `<polyline class="${cls}" points="${pts(ps)}"/>`;
  const label = (p, text, cls = 'lbl') => `<text class="${cls}" x="${p[0].toFixed(2)}" y="${p[1].toFixed(2)}">${esc(text)}</text>`;
  const VIEW = { '-1': [-12, -3, 86, 41], 0: [-1, -5, 74, 54], site: [-50, -52, 172, 164], valley: [-330, -400, 740, 760], 1: [-1, -3, 74, 48], 2: [-1, -3, 74, 42] };
  const MACHINE_NO = Object.fromEntries(MAP.machines.map((m, i) => [m.room, i + 1]));
  const LABEL_AT = { HALL: [36, 30], UH: [36, 2.5], POOLB: [12, 9.6], POOL: [12, 3.3], TER: [36, 29], CIN: [12, 6.5], REACT: [30, 9.5], ELEC: [28, 14.6], BOIL: [45, 14], BC: [36, 26], BWP: [12, 18.6], ENTRY: [36, 42.6], WP: [12, 18.6], EP: [60, 18.6], UWP: [12, 18.6], UEP: [60, 18.6], GALL: [36, 30] };
  const STAIR_NAME = { SDW: 'Down', SDE: 'Down', SUW: 'Up', SUE: 'Up', GST: 'Up to the yard', RAMP: 'Ramp up', TSW: 'Terrace 1', TSE: 'Terrace 2', PST: 'Porch steps', BST: 'Back steps' };
  const STAIR_LEVEL = { SDW: 0, SDE: 0, SUW: 0, SUE: 0, GST: -1, RAMP: -1, TSW: 1, TSE: 1, PST: 0, BST: 0 };
  const STAIR_AT = { SDW: [28, 23.6], SDE: [44, 23.6], SUW: [30.6, 9.6], SUE: [41.4, 9.6], PST: [44.2, 46], BST: [28.6, -1.8] };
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
    [[-40, -44], [112, -44], [-40, 104], [112, 104], [36, -48], [36, 108], [-44, 30], [116, 30]].forEach(p => { s += label(p, 'Mountains', 'lbl small mt'); });
    s += SITE.grass.map(g => `<circle class="grass" cx="${g.c[0]}" cy="${g.c[1]}" r="${g.r}"/>`).join('');
    s += [SITE.pathLoop.concat([SITE.pathLoop[0]])].concat(SITE.paths).map(p => pl(p, 'path')).join('');
    s += `<circle class="plaza" cx="${pz.c[0]}" cy="${pz.c[1]}" r="${pz.r}"/><circle class="fountain" cx="${f.at[0]}" cy="${f.at[1]}" r="${f.r}"/><circle class="fountain" cx="${f.at[0]}" cy="${f.at[1]}" r="${f.r * 0.45}"/>`;
    s += SITE.lamps.map(p => `<circle class="lamp" cx="${p[0]}" cy="${p[1]}" r="0.6"/>`).join('') + SITE.statues.map(p => `<rect class="post" x="${p[0] - 0.55}" y="${p[1] - 0.55}" width="1.1" height="1.1"/>`).join('');
    s += SITE.hedges.map(h => line(h[0], h[1], 'hedge')).join('') + `<rect class="post" x="${SITE.shed[0] - 2}" y="${SITE.shed[1] - 1.5}" width="4" height="3"/>` + label([SITE.shed[0], SITE.shed[1] + 4.2], 'Shed', 'lbl small dim');
    s += SITE.gate.map(g => `<rect class="post" x="${g[0] - 0.5}" y="${g[1] - 0.5}" width="1" height="1"/>`).join('');
    { const gy = pz.c[1] + pz.r + 0.9; [32.5, 39.5].forEach(x => { s += `<rect class="post" x="${x - 0.9}" y="${gy - 0.9}" width="1.8" height="1.8"/>`; }); s += label([36, gy + 3.2], 'Gatehouse', 'lbl small dim'); }
    s += SITE.fences.map(fn => pl(fn, 'fence')).join('');
    s += pl(SITE.railway, 'rail2') + pl(SITE.railway, 'sleepers');
    if (SITE.platform) s += line(SITE.platform.a, SITE.platform.b, 'platform') + label([SITE.platform.a[0] - 3.2, 28], 'Platform', 'lbl small dim');
    s += SITE.graves.map(g => `<rect class="grave" x="${g.at[0] - 0.4}" y="${g.at[1] - 0.15}" width="0.8" height="1.9" transform="rotate(${g.rot} ${g.at[0]} ${g.at[1]})"/>`).join('');
    s += SITE.trees.map(t => `<circle class="tree" cx="${t[0]}" cy="${t[1]}" r="2.6"/>`).join('');
    const c = SITE.campfire;
    s += `<circle class="fire" cx="${c[0]}" cy="${c[1]}" r="1.3"/>` + label([c[0], c[1] + 4.5], 'Campfire', 'lbl small');
    s += label([36, 80], 'Fountain plaza', 'lbl small dim') + label([42, 98.5], 'Gate', 'lbl small dim') + label([73, 96], 'Graves', 'lbl small dim');
    s += label([-18, 72], 'Tall grass', 'lbl small dim') + label([96, -2], 'Railway', 'lbl small dim') + label([62, 49.5], 'Curved stone path', 'lbl small dim');
    return s;
  }

  // the whole valley: flat floor, low foothills, then a ring of peaks (icy, patchy snow or bare rock)
  function valley() {
    const mt = SITE.mountains;
    let s = `<rect class="mountain" x="-1000" y="-1000" width="2100" height="2100"/>`;
    s += `<ellipse class="foothill" cx="${mt.c[0]}" cy="${mt.c[1]}" rx="${mt.rx * 1.25}" ry="${mt.ry * 1.25}"/><ellipse class="valley" cx="${mt.c[0]}" cy="${mt.c[1]}" rx="${mt.rx}" ry="${mt.ry}"/>`;
    s += pl(SITE.railway, 'rail2 thick');
    s += `<polygon class="house" points="${pts([[2, 0], [70, 0], [70, 36], [2, 36]])}"/>` + label([36, -14], 'Mansion', 'lbl big');
    const seen = {}, tags = [];
    SITE.peaks.slice().sort((a, b) => a.at[1] - b.at[1]).forEach(p => {
      const w = p.r * 1.3, h = p.h * 0.45, [x, y] = p.at;
      s += `<polygon class="peak" points="${pts([[x - w / 2, y + h / 3], [x, y - h * 2 / 3], [x + w / 2, y + h / 3]])}"/>`;
      if (p.ice) { const f = p.ice === 1 ? 0.5 : 0.25; s += `<polygon class="ice" points="${pts([[x - w / 2 * f, y - h * 2 / 3 + h * f], [x, y - h * 2 / 3], [x + w / 2 * f, y - h * 2 / 3 + h * f]])}"/>`; }
      const kind = p.big ? 'Big icy peak' : p.ice ? 'Patchy snow' : 'Bare rock';
      if (!seen[kind] && (p.big || Math.abs(x - 36) > 100) && !p.tunnel) { seen[kind] = 1; tags.push(label([x, y + h / 3 + 8], `${kind}, ${p.h} m`, 'lbl tiny2')); }
    });
    s += tags.join('');
    s += label([36, 110], 'Rolling snowy valley, about 340 m across', 'lbl big dim') + label([36, 25 + mt.ry * 1.1], 'Foothills', 'lbl big dim');
    const tp = D.tunnelPortal(); if (tp) s += `<circle class="tunnel" cx="${tp.at[0]}" cy="${tp.at[1]}" r="6"/>` + label([tp.at[0] + 34, tp.at[1] + 4], 'Tunnel', 'lbl tiny2');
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
      if (x.voidPoly && L === 1) s += `<polygon class="void" points="${pts(x.voidPoly)}"/>` + label([36, 19.4], 'Open to the hall below', 'lbl small dim');
    });
    if (L === 2) s += `<circle class="helipad" cx="${MAP.helipad.at[0]}" cy="${MAP.helipad.at[1]}" r="${MAP.helipad.r}"/>` + label([MAP.helipad.at[0], MAP.helipad.at[1] + 1.4], 'H', 'hmark');
    if (L === 1) G.slabs.filter(x => x.part === 'Water').forEach(w => { s += `<polygon class="water" points="${pts(w.poly)}"/>`; });
    here.filter(x => x.kind === 'stairs').forEach(x => { s += stairs(x); });
    G.plan.filter(p => p.level === L).forEach(p => {
      if (p.type === 'open') return;
      s += line(p.p0, p.p1, p.type === 'wall' ? 'wall' : p.type === 'rail' ? 'railing' : p.type === 'shutter' ? 'shutter' : p.type === 'gap' ? 'gapline' : 'door');
    });
    here.filter(x => x.gate && L === 1).forEach(x => { s += line([x.gate[0] - 1.6, x.gate[1]], [x.gate[0] + 1.6, x.gate[1]], 'gate') + label([x.gate[0], x.gate[1] - 1.1], 'Gate', 'lbl small gold'); });
    if (L === 0 || L === 1) G.pillars.forEach(c => { if (L === 1 || G.spaceAt(c, D.ZG).id === 'HALL') s += `<circle class="col" cx="${c[0]}" cy="${c[1]}" r="0.45"/>`; });
    if (L === 2) s += `<rect class="water" x="4" y="4" width="16" height="10"/>` + label([12, 9.4], 'Glass lantern', 'lbl small');
    if (L === -1) {
      s += `<circle class="reactor" cx="36" cy="6.5" r="2.4"/>` + label([42, 7], 'Reactor core', 'lbl small cyan');
      s += `<rect class="screen" x="21.3" y="3" width="0.5" height="12"/>` + label([18.6, 9], 'Screen 21:9', 'lbl tiny cyan');
      G.switches.forEach(w => { s += `<rect class="switch" x="${w.at[0] - 0.25}" y="${w.at[1] - 0.3}" width="0.5" height="0.6"/>`; });
      s += label([28, 16.8], 'Switches', 'lbl tiny');
      [[9, 26.5], [14, 26.5]].forEach(c => { s += `<rect class="car" x="${c[0] - 1}" y="${c[1] - 2.3}" width="2" height="4.6" rx="0.8"/>`; });
      s += label([11.5, 30.6], 'Cars', 'lbl small') + label([4.6, 24.6], 'Shutter', 'lbl small red');
    }
    if (L === 0) {
      s += `<path class="star" d="M36 39.2 l0.6 1.3 1.4 0.1 -1.1 0.9 0.4 1.4 -1.3 -0.8 -1.3 0.8 0.4 -1.4 -1.1 -0.9 1.4 -0.1z"/>`;
      s += label([12, 11], 'Steps down to the basement', 'lbl tiny');
      s += `<rect class="screen" x="2.2" y="23" width="0.4" height="9"/>` + `<circle class="vaultdoor" cx="60" cy="9" r="2.4"/>`;
      s += label([36, 35.2], 'Front door', 'lbl tiny') + label([20.6, -1], 'Back door', 'lbl tiny');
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
