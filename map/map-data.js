/*
  NotMe mansion (final, approved 2026-12-21). The single source for the 2D plans, the 3D view, the tests and the Unreal build.
  Units: metres. x grows east, y grows south (top-down). z grows up.
  Unreal: X = x*100, Y = y*100, Z = z*100 (cm). Three.js: X = x, Y = z, Z = y.

  Levels: -1 basement (-5.5 m), 0 ground (+2 m, above the yard at 0; porch +1.2), 1 upper (+11 m), 2 terrace (+19 m).
  Every part has raised detail (plinths, mouldings, frames, coffers) so textures read with depth; build.js adds box UVs.
  Rooms are planned shapes; free outside corners are rounded (fillets made of short segments, then
  simplified with Ramer-Douglas-Peucker, no segment under 0.5 m). There are no long hallways: rooms open
  off the Main Hall (the hub), short lobbies, or the upper gallery.
*/
(function (root) {
  const T = 0.2; // wall thickness

  // ---------- vector helpers ----------
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const mul = (a, k) => [a[0] * k, a[1] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
  const cross = (a, b) => a[0] * b[1] - a[1] * b[0];
  const len = a => Math.hypot(a[0], a[1]);
  const norm = a => mul(a, 1 / len(a));
  const perp = a => [-a[1], a[0]];
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const round = v => Math.round(v * 1000) / 1000;
  const rp = p => [round(p[0]), round(p[1])];
  const edges = poly => poly.map((p, i) => [p, poly[(i + 1) % poly.length]]);
  const area = poly => Math.abs(poly.reduce((s, p, i) => s + cross(p, poly[(i + 1) % poly.length]), 0) / 2);
  const centroid = poly => {
    let a = 0, cx = 0, cy = 0;
    poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], c = cross(p, q); a += c; cx += (p[0] + q[0]) * c; cy += (p[1] + q[1]) * c; });
    return [cx / (3 * a), cy / (3 * a)];
  };
  const inPoly = (p, poly) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };
  const segD = (p, a, b) => { const ab = sub(b, a), L2 = dot(ab, ab), t = L2 ? Math.max(0, Math.min(1, dot(sub(p, a), ab) / L2)) : 0; return len(sub(p, add(a, mul(ab, t)))); };
  const inside = (s, p) => inPoly(p, s.poly) && !(s.holes || []).some(h => inPoly(p, h));
  const shapeEdges = s => edges(s.poly).concat(...(s.holes || []).map(edges));
  const scan = (poly, y) => {
    const xs = [];
    edges(poly).forEach(([a, b]) => { if ((a[1] > y) !== (b[1] > y)) xs.push(a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])); });
    xs.sort((p, q) => p - q);
    const out = [];
    for (let i = 0; i + 1 < xs.length; i += 2) out.push([xs[i], xs[i + 1]]);
    return out;
  };
  const strips = (poly, step) => {
    const ys = poly.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), out = [];
    for (let y = y0; y < y1 - 1e-6; y += step) {
      const yb = Math.min(y + step, y1);
      scan(poly, (y + yb) / 2).forEach(([a, b]) => out.push([round(a), round(y), round(b), round(yb)]));
    }
    return out;
  };
  function clipHalf(poly, n, c) {
    const out = [];
    poly.forEach((P, i) => {
      const Q = poly[(i + 1) % poly.length], inP = dot(P, n) <= c + 1e-9, inQ = dot(Q, n) <= c + 1e-9;
      if (inP) out.push(P);
      if (inP !== inQ) out.push(add(P, mul(sub(Q, P), (c - dot(P, n)) / dot(sub(Q, P), n))));
    });
    return out;
  }

  // ---------- shape helpers: fillets, Ramer-Douglas-Peucker, minimum segment ----------
  // round chosen corners of a polygon: radii[i] is the fillet radius at vertex i (0 = sharp)
  function roundPoly(poly, radii, step = 0.6) {
    const out = [];
    poly.forEach((P, i) => {
      const r = radii[i] || 0;
      if (!r) { out.push(P); return; }
      const A = poly[(i + poly.length - 1) % poly.length], B = poly[(i + 1) % poly.length];
      const u1 = norm(sub(A, P)), u2 = norm(sub(B, P)), th = Math.acos(Math.max(-1, Math.min(1, dot(u1, u2))));
      const t = r / Math.tan(th / 2), C = add(P, mul(norm(add(u1, u2)), r / Math.sin(th / 2)));
      const T1 = add(P, mul(u1, t)), T2 = add(P, mul(u2, t));
      let a1 = Math.atan2(T1[1] - C[1], T1[0] - C[0]), a2 = Math.atan2(T2[1] - C[1], T2[0] - C[0]);
      let da = a2 - a1; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      const n = Math.max(2, Math.ceil(Math.abs(da) * r / step));
      for (let k = 0; k <= n; k++) { const a = a1 + da * k / n; out.push([C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)]); }
    });
    return clean(out);
  }
  // Ramer-Douglas-Peucker on a closed polygon, then merge segments shorter than minSeg
  function rdp(pts, tol) {
    if (pts.length < 3) return pts;
    let best = 0, idx = 0;
    for (let i = 1; i < pts.length - 1; i++) { const d = segD(pts[i], pts[0], pts[pts.length - 1]); if (d > best) { best = d; idx = i; } }
    if (best <= tol) return [pts[0], pts[pts.length - 1]];
    return rdp(pts.slice(0, idx + 1), tol).slice(0, -1).concat(rdp(pts.slice(idx), tol));
  }
  function clean(poly, tol = 0.05, minSeg = 0.5) {
    let p = rdp(poly.concat([poly[0]]), tol).slice(0, -1);
    let changed = true;
    while (changed && p.length > 3) {
      changed = false;
      for (let i = 0; i < p.length; i++) {
        const q = p[(i + 1) % p.length];
        if (len(sub(q, p[i])) < minSeg - 1e-9) { p[i] = lerp(p[i], q, 0.5); p.splice((i + 1) % p.length, 1); changed = true; break; }
      }
    }
    return p.map(rp);
  }
  // rectangle with per-corner radius: r = number or [nw, ne, se, sw] (north = smaller y)
  const rrect = (x0, y0, x1, y1, r = 0) => { const R = Array.isArray(r) ? r : [r, r, r, r]; return roundPoly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], R); };
  // v6.7 stones: five size classes (the rock's length, m); a group is one main stone and a few smaller ones round it, all inside `room`
  const STONE = { tiny: [0.2, 0.4], small: [0.45, 0.8], big: [0.9, 1.5], huge: [1.8, 2.6], heavy: [3.0, 4.4] };
  function stoneGroup(c, room, rnd, weights = [['tiny', 0.2], ['small', 0.28], ['big', 0.27], ['huge', 0.16], ['heavy', 0.09]]) {
    const cls = Object.keys(STONE), pick = () => { let r = rnd(), k = 0; for (; k < weights.length - 1 && r > weights[k][1]; k++) r -= weights[k][1]; return weights[k][0]; };
    let main = pick(), d = STONE[main][0] + rnd() * (STONE[main][1] - STONE[main][0]);
    while (d * 0.65 > room && cls.indexOf(main) > 0) { main = cls[cls.indexOf(main) - 1]; d = STONE[main][0] + rnd() * (STONE[main][1] - STONE[main][0]); }
    const out = [{ q: rp(c), d: round(d), yaw: round(rnd() * 360), cls: main }], n = Math.floor(rnd() * 4), a0 = rnd() * 6.28;
    for (let k = 0; k < n; k++) { const ck = cls[Math.max(0, cls.indexOf(main) - 1 - Math.floor(rnd() * 2))], dk = STONE[ck][0] + rnd() * (STONE[ck][1] - STONE[ck][0]), a = a0 + k * 2.1 + rnd() * 0.6, r = d * 0.62 + dk * 0.7 + rnd() * 0.4;
      if (r + dk * 0.65 > room) continue; out.push({ q: rp(add(c, [Math.cos(a) * r, Math.sin(a) * r])), d: round(dk), yaw: round(rnd() * 360), cls: ck }); }
    return out; }
  // closed loop through points with rounded corners (for paths)
  const loopPath = (poly, r) => roundPoly(poly, poly.map(() => r), 1.2);
  // centre line of a curved stair: optional straight lead-in, then an arc (angles in degrees, y grows south)
  const arcPath = (c, r, a0, a1, lead) => {
    const n = Math.max(4, Math.ceil(Math.abs(a1 - a0) * Math.PI / 180 * r / 1.0)), out = lead ? lead.slice() : [];
    for (let k = 0; k <= n; k++) { const a = (a0 + (a1 - a0) * k / n) * Math.PI / 180; out.push(rp([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)])); }
    return out;
  };

  // closed or open Catmull-Rom curve through hand-set points, sampled about every `step` metres (organic paths)
  function catmull(pts, closed, step = 1) {
    const n = pts.length, at = i => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))], out = [];
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), k = Math.max(2, Math.ceil(len(sub(p2, p1)) / step));
      for (let j = 0; j < k; j++) { const t = j / k, t2 = t * t, t3 = t2 * t; out.push(rp([0, 1].map(c => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3)))); }
    }
    if (!closed) out.push(rp(pts[n - 1]));
    return out;
  }

  // a mesh's local -> world map: scale by size, pitch (nose up: local +x tilts to +z), then yaw (x toward y), then move to pos.
  // Map axes match Unreal (x fwd/east, y right/south, z up), so pitch and yaw go straight into an Unreal Rotator.
  function meshFrame(m) {
    const [cx, cy, cz] = m.pos, y = (m.yaw || 0) * Math.PI / 180, p = (m.pitch || 0) * Math.PI / 180;
    const cy_ = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p);
    const dir = (lx, ly, lz) => { const x1 = lx * cp - lz * sp, z1 = lx * sp + lz * cp; return [x1 * cy_ - ly * sy, x1 * sy + ly * cy_, z1]; };
    const W = (lx, ly, lz) => { const d = dir(lx, ly, lz); return [cx + d[0], cy + d[1], cz + d[2]]; };
    W.dir = dir;
    return W;
  }
  // yaw and pitch that point a mesh's local +z (a cone's tip, a cylinder's axis) along direction D
  const aim = D => { const L = Math.hypot(...D), d = D.map(v => v / L), P = Math.acos(Math.max(-1, Math.min(1, d[2]))), sP = Math.sin(P);
    return { pitch: round(P * 180 / Math.PI), yaw: sP < 1e-6 ? 0 : round(Math.atan2(-d[1] / sP, -d[0] / sP) * 180 / Math.PI) }; };

  // ---------- seeded random (repeatable layout) ----------
  let seed = 20261221;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ============================================================
  //  LEVELS
  // ============================================================
  // floor heights (m) and room heights: tall ceilings for the third-person camera
  // v6: the plinth higher; v6.1: every room another 1 m taller. The yard is at 0; the ground floor stands on a 2 m stone plinth behind a raised porch (+1.2)
  const ZB = -5.5, ZG = 2, ZU = 11, ZT = 19, ZP = 1.2;    // basement, ground, upper floor, terrace, porch (v6.1: every room 1 m taller, ground floor unchanged)
  const HB = 7, HG = 8.5, HR = 7.5, HP = 5.8;             // basement rooms, ground rooms, upper rooms, front porch
  const POOL_DEPTH = 1.7, BASIN = ZU - 1.9;               // pool water 1.7 m deep; basin floor 1.9 m below the deck
  const ALCOVE_H = 3.2;                                   // under-stair alcoves where the stair's underside is this high
  const LEVELS = [
    { id: -1, name: 'Basement', z: ZB, band: [ZB - 3, ZG - 0.15] },
    { id: 0, name: 'Ground', z: ZG, band: [ZG - 0.15, ZU - 0.1] },
    { id: 1, name: 'Upper', z: ZU, band: [ZU - 0.1, ZT - 0.1] },
    { id: 2, name: 'Terrace', z: ZT, band: [ZT - 0.1, ZT + 7] },
  ];

  // ============================================================
  //  THE LAYOUT, v6: the user's reading of the "Mountain Mansion" blueprint (map/reference/), made bigger (96 x 56 m)
  // ============================================================
  // Wide, symmetric mansion facing south. Grand Hall x 28..68, y 0..56, with a polygonal apse at the back (rose window).
  // The wings (x 0..28 and 68..96) sit 3 m back from the hall front and back (y 3..53); their free corners are rounded,
  // and each wing room has a canted bay on its outer wall. Each wing: a north room (y 3..25.5), a 5 m passage (y 25.5..30.5),
  // a south room (y 30.5..53). Every room has 2 doors.
  //   Basement: Cinema (low end) | Reactor hall, Electrical shaft, basement hall, Boiler room | Garage (south-west)
  //   Ground:   Cinema (high end) / passage / Discussion room (west) | Grand Hall | Vault / passage / Kitchen (east)
  //   Upper:    Pool / passage / Security (west) | Upper hall + Gallery room | Comms / passage / Lounge (east)
  //   Terrace:  two stairs up, in towers at the inner ends of Security and the Lounge. Helipad in the middle; slate mansards on the wings.
  // Enter by the front door (south). About 14 m in, two curved stairs go DOWN, curving inwards to the basement hall.
  // Further in, beside the big balcony opening, two curved flights go UP and curve back to the walkways.
  // stairs: wide, at most 31 degrees, risers 0.18-0.20 m. Down stairs 3.6 m wide, up flights 4 m wide (they rise 9 m)
  const DOWN_W = arcPath([44.5, 36], 5.5, 180, 270, [[39, 42]]).concat([[45, 30.5]]), DOWN_E = arcPath([51.5, 36], 5.5, 0, -90, [[57, 42]]).concat([[51, 30.5]]); // down stairs
  const UP_W = arcPath([36, 12], 6, 0, -90, [[42, 20]]).concat([[35, 6]]), UP_E = arcPath([60, 12], 6, 180, 270, [[54, 20]]).concat([[61, 6]]); // up flights (their wells start where the opening's corner curves end)
  const W_DOWN = 3.6, W_UP = 4;
  // plan shapes: rounded outer corners, set-back wings with canted bays (north rooms: on the north wall; south rooms: on the front wall)
  const mx = P => P.map(p => [96 - p[0], p[1]]).reverse(), mr = r => r.slice().reverse();
  const N_ROOM = [[0, 3], [9, 3], [11, 0.5], [17, 0.5], [19, 3], [28, 3], [28, 25.5], [0, 25.5]], N_R = [4, 0.8, 1, 1, 0.8, 0, 0, 0];
  const S_ROOM = [[0, 30.5], [28, 30.5], [28, 53], [17, 53], [15, 55.5], [9, 55.5], [7, 53], [0, 53]], S_R = [0, 0, 0, 0.8, 1, 1, 0.8, 4];
  const S_TOWER = [[0, 30.5], [23.5, 30.5], [23.5, 44], [28, 44], [28, 53], [17, 53], [15, 55.5], [9, 55.5], [7, 53], [0, 53]], ST_R = [0, 0, 0, 0, 0, 0.8, 1, 1, 0.8, 4];
  const APSE = [[43, -3.5], [45.5, -5.5], [50.5, -5.5], [53, -3.5]];   // a polygonal apse behind the hall; the rose window sits in its middle face
  const hallCorners = p => (p[0] === 28 || p[0] === 68) && (p[1] === 0 || p[1] === 56) ? 2 : 0;
  const shape = (P, f) => roundPoly(P, P.map(f));
  const HALL_P = shape([[28, 0], [42, 0], ...APSE, [54, 0], [68, 0], [68, 56], [28, 56]], hallCorners);
  const UPPER_HALL = shape([[28, 0], [42, 0], ...APSE, [54, 0], [68, 0], [68, 56], [57, 56], [57, 44], [39, 44], [39, 56], [28, 56]], hallCorners);
  // the balcony: a 22 x 24 m opening in the upper hall floor over the Grand Hall (3 m rounded corners), joined to the two flight wells.
  // 12 pillars stand on its edge line: one on the middle of each corner curve, 8 on the straight edges clear of the wells; the balustrade stops at each
  const VOID = rrect(37, 12, 59, 36, 3), K45 = round(3 - 3 * Math.SQRT1_2);
  const VOID_PILLARS = [[37 + K45, 12 + K45], [59 - K45, 12 + K45], [37 + K45, 36 - K45], [59 - K45, 36 - K45], [46, 12], [50, 12], [46, 36], [50, 36], [37, 20], [37, 28], [59, 20], [59, 28]].map(rp);
  const BALCONY_HOLE = (() => {
    const fw = pathPoly([[42, 12], [42, 11.4]].concat(UP_W.slice(2)), W_UP), fe = pathPoly([[54, 12], [54, 11.4]].concat(UP_E.slice(2)), W_UP);   // a short straight start, so the wells meet the void edge square
    const around = p => p.slice().reverse();   // from the flight's west corner at the void edge, round its far end, back to its east corner
    const i = VOID.findIndex((p, k) => Math.abs(p[1] - 12) < 1e-6 && Math.abs(VOID[(k + 1) % VOID.length][1] - 12) < 1e-6 && VOID[(k + 1) % VOID.length][0] - p[0] > 10);
    return clean(VOID.slice(0, i + 1).concat(around(fw), around(fe), VOID.slice(i + 1)), 0.01, 0.05);
  })();
  const TERRACE = shape([[28, 0], [42, 0], ...APSE, [54, 0], [68, 0], [68, 44], [72.5, 44], [72.5, 53], [68, 53], [68, 56], [28, 56], [28, 53], [23.5, 53], [23.5, 44], [28, 44]], hallCorners);
  const WING_ROOF = [[0, 3], [9, 3], [11, 0.5], [17, 0.5], [19, 3], [28, 3], [28, 30.5], [23.5, 30.5], [23.5, 53], [17, 53], [15, 55.5], [9, 55.5], [7, 53], [0, 53]], WR_R = [4, 0.8, 1, 1, 0.8, 0, 0, 0, 0, 0.8, 1, 1, 0.8, 4];
  // upper wings (v6.1): a 3.5 m loggia runs round each wing's north, outer and south sides behind an open stone arcade. The rooms inside keep the
  // house's shape: their loggia walls run 3.5 m inside the outer outline (so each keeps a canted bay), and their outer corner is rounded
  const POOL_P = [[3.5, 6.5], [10.68, 6.5], [12.68, 4], [15.32, 4], [17.32, 6.5], [28, 6.5], [28, 25.5], [3.5, 25.5]], POOL_R = [3, 0.6, 0.6, 0.6, 0.6, 0, 0, 0];
  const SEC_P = [[3.5, 30.5], [23.5, 30.5], [23.5, 44], [28, 44], [28, 49.5], [15.32, 49.5], [13.32, 52], [10.68, 52], [8.68, 49.5], [3.5, 49.5]], SEC_R = [0, 0, 0, 0, 0, 0.6, 0.6, 0.6, 0.6, 3];
  const LOGGIA_P = [[28, 3], [19, 3], [17, 0.5], [11, 0.5], [9, 3], [0, 3], [0, 53], [7, 53], [9, 55.5], [15, 55.5], [17, 53], [28, 53], [28, 49.5], [15.32, 49.5], [13.32, 52], [10.68, 52], [8.68, 49.5], [3.5, 49.5], [3.5, 6.5], [10.68, 6.5], [12.68, 4], [15.32, 4], [17.32, 6.5], [28, 6.5]];
  const LOGGIA_R = [0, 0.8, 1, 1, 0.8, 4, 4, 0.8, 1, 1, 0.8, 0, 0, 0.6, 0.6, 0.6, 0.6, 3, 3, 0.6, 0.6, 0.6, 0.6, 0];
  const POOL_BASIN = rrect(6.75, 10, 24.75, 22, 1.5), LANTERN = rrect(4.75, 8, 26.75, 24, 1);   // the basin centred in the Pool, the lantern = basin + 2 m

  const MAP = {
    name: 'NotMe mansion v6.7 (96 x 56 m)',
    wallThickness: T,
    doorHeight: 3.2, doubleDoorHeight: 4.2, smallDoorHeight: 2.6, shutterHeight: 4.0, roseHeight: 3.8,
    levels: LEVELS,
    reference: 'map/reference/ (the user\'s Mountain Mansion blueprint, one crop per floor)',

    // kind: room | lobby | stairs. hub: rooms may open straight onto it. inRoom: stairs standing inside a room.
    // openTo: a stair in a hole of that room, open to it. machine: false = no machine in that room. sealedFrom: always a wall there.
    spaces: [
      // ---------------- basement (-4.5) ----------------
      { id: 'BC', name: 'Basement hall', kind: 'lobby', level: -1, floor: ZB, height: HB, poly: rrect(36, 16, 60, 44, [0, 0, 2, 2]), holes: [pathPoly(DOWN_W, W_DOWN), pathPoly(DOWN_E, W_DOWN)], ceilHoles: [pathPoly(DOWN_W, W_DOWN), pathPoly(DOWN_E, W_DOWN)],
        note: 'Under the middle of the Grand Hall. Both curved stairs come down into it and land facing each other.' },
      { id: 'BWP', name: 'Basement passage', kind: 'lobby', level: -1, floor: ZB, height: HB, poly: [[0, 25.5], [36, 25.5], [36, 30.5], [0, 30.5]],
        note: 'Under the west passage: the Cinema\'s lower door and the Garage open onto it; it joins the basement hall.' },
      { id: 'REACT', name: 'Nuclear reactor hall', kind: 'room', hub: true, machine: false, color: '#2b6f86', level: -1, floor: ZB, height: HB, poly: rrect(28, 0, 68, 16, [2, 2, 0, 0]).slice(0, -1).concat([[40, 16], [40, 11], [28, 11]]),   // v6.7: its south-west corner is now the electrical shaft's north arm
        note: 'The reactor core: start it after 6 machines are fixed (final mission). No regular machine.' },
      { id: 'ELEC', name: 'Electrical shaft', kind: 'room', color: '#8a5a2b', level: -1, floor: ZB, height: HB, poly: [[28, 11], [40, 11], [40, 16], [36, 16], [36, 25.5], [28, 25.5]],
        note: 'v6.7: an L, longer: breaker cabinets and a transformer on the north wall; one light switch per room, all on one board on the west wall. A machine.' },
      { id: 'BOIL', name: 'Boiler room', kind: 'room', machine: false, color: '#6b4a3a', level: -1, floor: ZB, height: HB, poly: [[60, 16], [68, 16], [68, 25.5], [60, 25.5]],
        note: 'Tanks and furnace; the laundry chute lands here. No machine.' },
      { id: 'GAR', name: 'Garage', kind: 'room', color: '#4f5560', level: -1, floor: ZB, height: HB, poly: rrect(0, 30.5, 28, 53, [0, 0, 0, 4]),
        note: 'Two cars, one a P1-style hypercar (no brand). Two exits: the basement passage and a stair up to the yard. The west shutter is half closed: no way through. A machine.' },
      { id: 'BEP', name: 'Basement east passage', kind: 'lobby', level: -1, floor: ZB, height: HB, poly: [[60, 25.5], [96, 25.5], [96, 30.5], [60, 30.5]],
        note: 'Under the east passage: joins the basement hall to the Brewery and the Barrel cellar.' },
      { id: 'BREW', name: 'Brewery', kind: 'room', machine: false, color: '#7a5a2a', level: -1, floor: ZB, height: HB, poly: shape(mx(N_ROOM), (p, i) => mr(N_R)[i]),
        note: 'Copper kettles, a mash tun, fermenting vats, a bottling bench, grain sacks, hop baskets, bottle shelves. Doors: the east passage and the reactor hall. No machine.' },
      { id: 'CELL', name: 'Barrel cellar', kind: 'room', machine: false, color: '#5a3a2a', level: -1, floor: ZB, height: HB, poly: rrect(68, 30.5, 96, 53, [0, 0, 4, 0]),
        note: 'Two-tier cask racks, bottle shelves, a tasting table, candles, crates. Two doors onto the east passage. No machine.' },
      { id: 'SDW', name: 'Curved stair down (west)', kind: 'stairs', level: [-1, 0], path: DOWN_W, width: W_DOWN, h0: ZG, h1: ZB, height: 3, openTo: 'HALL' },
      { id: 'SDE', name: 'Curved stair down (east)', kind: 'stairs', level: [-1, 0], path: DOWN_E, width: W_DOWN, h0: ZG, h1: ZB, height: 3, openTo: 'HALL' },
      { id: 'GST', name: 'Garage stair to the yard', kind: 'stairs', level: [-1, 0], from: [20, 53], to: [20, 63], width: 4, h0: ZB, h1: 0, height: 3, open: 'cut', outdoor: true },
      { id: 'RAMP', name: 'Garage ramp (outside)', kind: 'stairs', level: [-1, 0], from: [0, 46], to: [-14, 46], width: 5.5, h0: ZB, h1: 0, height: 3, open: 'cut', outdoor: true },

      // ---------------- ground (+2) ----------------
      { id: 'HALL', name: 'Grand Hall', kind: 'room', hub: true, color: '#6b2a35', level: 0, floor: ZG, height: HG, poly: HALL_P,
        holes: [pathPoly(DOWN_W, W_DOWN), pathPoly(DOWN_E, W_DOWN)], ceilHoles: [BALCONY_HOLE],
        note: 'Front door at the south. About 14 m in, two curved stairs go down (one each side); beside the big opening, two curved flights go up. Open through the balcony void up to the upper ceiling (+16.5). A machine.' },
      { id: 'SUW', name: 'Curved flight up (west)', kind: 'stairs', level: [0, 1], inRoom: 'HALL', openTo: 'UH', alcove: true, path: UP_W, width: W_UP, h0: ZG, h1: ZU, height: 3 },
      { id: 'SUE', name: 'Curved flight up (east)', kind: 'stairs', level: [0, 1], inRoom: 'HALL', openTo: 'UH', alcove: true, path: UP_E, width: W_UP, h0: ZG, h1: ZU, height: 3 },
      { id: 'BST', name: 'Back steps (north)', kind: 'stairs', level: 0, from: [34, 0], to: [34, -4.5], width: 4, h0: ZG, h1: 0, height: HG, open: 'steps', outdoor: true },
      { id: 'CIN', name: 'Cinema', kind: 'room', color: '#4a2f5c', level: [-1, 0], floor: ZB, height: ZG + HG - ZB, poly: shape(N_ROOM, (p, i) => N_R[i]), ceilHoles: [POOL_BASIN],
        slope: { from: [23, 14.25], to: [6, 14.25], h0: ZB, h1: ZG, steps: 10, curve: 0, half: 9 },
        note: 'Steps down from the ground floor (back, west) to the basement (front, east). 21:9 screen on the east wall. One door at ground level (west passage), one at basement level (basement passage). A machine.' },
      { id: 'WP', name: 'West passage', kind: 'lobby', level: 0, floor: ZG, height: HG, poly: [[0, 25.5], [28, 25.5], [28, 30.5], [0, 30.5]],
        note: 'Between the Cinema and the Discussion room, 5 m wide. Opens onto the hall.' },
      { id: 'DISC', name: 'Discussion room', kind: 'room', color: '#2f5a6b', level: 0, floor: ZG, height: HG, poly: shape(S_ROOM, (p, i) => S_R[i]),
        note: 'Projector wall (goals, progress), desk (players left and where). Doors: passage and hall. A machine.' },
      { id: 'VAULT', name: 'Vault', kind: 'room', color: '#5d5a7a', level: 0, floor: ZG, height: HG, poly: shape(mx(N_ROOM), (p, i) => mr(N_R)[i]),
        note: 'Round vault door. Player shop + demon shop. Safe room. Doors: passage and hall. A machine.' },
      { id: 'EP', name: 'East passage', kind: 'lobby', level: 0, floor: ZG, height: HG, poly: [[68, 25.5], [96, 25.5], [96, 30.5], [68, 30.5]],
        note: 'Between the Vault and the Kitchen, 5 m wide. Opens onto the hall.' },
      { id: 'KITCH', name: 'Kitchen', kind: 'room', machine: false, color: '#6b5a2f', level: 0, floor: ZG, height: HG, poly: shape(mx(S_ROOM), (p, i) => mr(S_R)[i]),
        note: 'Pots, buckets, flasks: many props to hide as. Doors: passage and hall. No machine (decide).' },
      { id: 'ENTRY', name: 'Front porch (lobby)', kind: 'lobby', level: 0, floor: ZP, height: HP, poly: rrect(41, 56, 55, 69, [0, 0, 2, 2]),
        slope: { from: [48, 59], to: [48, 56.6], h0: ZP, h1: ZG, steps: 4, curve: 0, half: 7, mat: 'stone' },
        note: 'Raised porch (+1.2): 6 wide steps up from the yard, then 4 threshold steps up to the front door (+2.0). Players wait here until enough have joined. Then the front door opens.' },
      { id: 'PST', name: 'Porch steps', kind: 'stairs', level: 0, from: [48, 73], to: [48, 69], width: 10, h0: 0, h1: ZP, height: HP, open: 'steps', outdoor: true },

      // ---------------- upper (+10) ----------------
      { id: 'UH', name: 'Upper hall (balcony)', kind: 'lobby', level: 1, floor: ZU, height: HR, poly: UPPER_HALL, holes: [BALCONY_HOLE], voidPoly: VOID,
        note: 'A balcony round a 22 x 24 m opening over the Grand Hall: 12 pillars, a waist-high balustrade you can jump over (8 m drop), the chandelier in the middle. The two curved flights arrive on the north-west and north-east walkways.' },
      { id: 'GALL', name: 'Gallery room', kind: 'room', machine: false, color: '#7a2f2f', level: 1, floor: ZU, height: HR, poly: [[39, 44], [57, 44], [57, 56], [39, 56]],
        note: 'Paintings and busts on a red carpet, above the front door. Doors on both sides. No machine.' },
      { id: 'POOL', name: 'Pool', kind: 'room', color: '#2f7a8a', level: 1, floor: ZU, height: HR, poly: shape(POOL_P, (p, i) => POOL_R[i]), holes: [POOL_BASIN], ceilHoles: [LANTERN],
        note: 'Indoor pool, water 1.7 m deep (head height) with steps at both short ends. A 2 m border round a glass lantern in the roof. Doors: passage and upper hall. A machine.' },
      { id: 'POOLB', name: 'Pool basin', kind: 'lobby', level: 1, inRoom: 'POOL', basin: true, floor: BASIN, height: ZU + HR - BASIN, ceil: 'none', poly: POOL_BASIN,
        note: 'Swim here (3 m/s, no sprint, no jump). No fall damage when you drop in.' },
      { id: 'PSN', name: 'Pool steps (west)', kind: 'stairs', level: 1, inRoom: 'POOLB', openTo: 'POOL', basinStep: true, from: [10, 16], to: [6.75, 16], width: 2, h0: BASIN, h1: ZU, height: 3 },
      { id: 'PSS', name: 'Pool steps (east)', kind: 'stairs', level: 1, inRoom: 'POOLB', openTo: 'POOL', basinStep: true, from: [21.5, 16], to: [24.75, 16], width: 2, h0: BASIN, h1: ZU, height: 3 },
      { id: 'UWP', name: 'Upper west passage', kind: 'lobby', level: 1, floor: ZU, height: HR, poly: [[3.5, 25.5], [28, 25.5], [28, 30.5], [3.5, 30.5]],
        note: 'Between the Pool and Security, 5 m wide. Terrace stair 1 starts here.' },
      { id: 'SEC', name: 'Security room', kind: 'room', color: '#7a3434', level: 1, floor: ZU, height: HR, poly: shape(SEC_P, (p, i) => SEC_R[i]),
        note: 'Cameras of every room; button to lock a room door for 10 s. Doors: passage and upper hall. A machine.' },
      { id: 'COMMS', name: 'Comms room', kind: 'room', color: '#2f6b4f', level: 1, floor: ZU, height: HR, poly: shape(mx(POOL_P), (p, i) => mr(POOL_R)[i]),
        note: 'Call the chopper here after the reactor is on. Doors: passage and upper hall. A machine.' },
      { id: 'UEP', name: 'Upper east passage', kind: 'lobby', level: 1, floor: ZU, height: HR, poly: [[68, 25.5], [92.5, 25.5], [92.5, 30.5], [68, 30.5]],
        note: 'Between Comms and the Lounge, 5 m wide. Terrace stair 2 starts here.' },
      { id: 'LNG', name: 'Lounge', kind: 'room', machine: false, color: '#5a4a6b', level: 1, floor: ZU, height: HR, poly: shape(mx(SEC_P), (p, i) => mr(SEC_R)[i]),
        note: 'Above the Kitchen. Sofas and books. Doors: passage and upper hall. No machine (decide).' },
      { id: 'LGW', name: 'West loggia', kind: 'lobby', arcade: true, level: 1, floor: ZU, height: HR, poly: shape(LOGGIA_P, (p, i) => LOGGIA_R[i]),
        note: 'A 3.5 m covered walkway round the west wing behind open stone arches: look out over the grounds and paths. Joins the upper hall at both ends and the upper west passage.' },
      { id: 'LGE', name: 'East loggia', kind: 'lobby', arcade: true, level: 1, floor: ZU, height: HR, poly: shape(mx(LOGGIA_P), (p, i) => mr(LOGGIA_R)[i]),
        note: 'A 3.5 m covered walkway round the east wing behind open stone arches. Joins the upper hall at both ends and the upper east passage.' },
      // terrace stairs stand in solid stair towers at the inner ends of Security and the Lounge (walls up to the terrace), so no windows float beside them
      { id: 'TSW', name: 'Terrace stair 1 (west)', kind: 'stairs', level: [1, 2], from: [25.75, 30.5], to: [25.75, 44], width: 4.5, stepInset: 0.2, h0: ZU, h1: ZT, height: 2.8, sideTop: ZT + 1.1, gate: [25.75, 31.1], sealedFrom: ['UH'] },
      { id: 'TSE', name: 'Terrace stair 2 (east)', kind: 'stairs', level: [1, 2], from: [70.25, 30.5], to: [70.25, 44], width: 4.5, stepInset: 0.2, h0: ZU, h1: ZT, height: 2.8, sideTop: ZT + 1.1, gate: [70.25, 31.1], sealedFrom: ['UH'] },

      // ---------------- terrace (+19) ----------------
      { id: 'TER', name: 'Terrace', kind: 'lobby', level: 2, floor: ZT, height: 3, open: 'rail', poly: TERRACE,
        note: 'The walkable roof over the hall, with the helipad and chopper. The wings carry steep slate mansards (not walkable).' },
    ],

    openings: [
      // basement
      { at: [24, 25.5], type: 'double', level: -1 },           // Cinema lower door (south side wall, by the screen) -> basement passage
      { at: [14, 30.5], type: 'double', level: -1 },           // Garage <- basement passage
      { at: [0, 46], type: 'shutter', w: 5, level: -1 },       // Garage shutter (half closed, blocks)
      { at: [20, 53], type: 'double', w: 2.8, level: -1 },     // Garage second exit: stair up to the yard (south)
      { at: [48, 16], type: 'double', level: -1 },             // Reactor hall <- basement hall
      { at: [36, 20.5], type: 'double', level: -1 },           // Electrical shaft <- basement hall
      { at: [40, 13.5], type: 'double', level: -1 },           // Electrical shaft <- reactor hall (v6.7: on the L's east end)
      { at: [60, 18], type: 'double', level: -1 },             // Boiler room <- basement hall (north end: no line of sight from the garage)
      { at: [64, 16], type: 'double', level: -1 },             // Boiler room <- reactor hall
      { at: [68, 10], type: 'double', level: -1 },             // Brewery <- reactor hall
      { at: [82, 25.5], type: 'double', level: -1 },           // Brewery <- basement east passage
      { at: [76, 30.5], type: 'double', level: -1 },           // Barrel cellar <- basement east passage (west door)
      { at: [90, 30.5], type: 'double', level: -1 },           // Barrel cellar <- basement east passage (east door)
      // ground
      { at: [48, 56], type: 'double', level: 0 },              // Front door
      { at: [34, 0], type: 'double', level: 0 },               // Hall back door (north) -> back steps -> yard
      { at: [28, 28], type: 'gap', w: 4, level: 0 },           // Hall <-> west passage
      { at: [68, 28], type: 'gap', w: 4, level: 0 },           // Hall <-> east passage
      { at: [5, 25.5], type: 'double', level: 0 },             // Cinema upper door (south side wall, back row) <- passage
      { at: [14, 30.5], type: 'double', level: 0 },            // Discussion <- passage
      { at: [28, 44], type: 'double', level: 0 },              // Discussion <- hall
      { at: [76, 25.5], type: 'double', level: 0 },            // Vault <- passage
      { at: [68, 10], type: 'double', level: 0 },              // Vault <- hall
      { at: [82, 30.5], type: 'double', level: 0 },            // Kitchen <- passage
      { at: [68, 44], type: 'double', level: 0 },              // Kitchen <- hall
      // upper
      { at: [39, 50], type: 'double', level: 1 },              // Gallery room (west)
      { at: [57, 50], type: 'double', level: 1 },              // Gallery room (east)
      { at: [8, 25.5], type: 'double', level: 1 },             // Pool <- passage
      { at: [28, 18], type: 'double', level: 1 },              // Pool <- upper hall
      { at: [12, 30.5], type: 'double', level: 1 },            // Security <- passage
      { at: [28, 46.75], type: 'double', level: 1 },           // Security <- upper hall
      { at: [88, 25.5], type: 'double', level: 1 },            // Comms <- passage
      { at: [68, 18], type: 'double', level: 1 },              // Comms <- upper hall
      { at: [80, 30.5], type: 'double', level: 1 },            // Lounge <- passage
      { at: [68, 46.75], type: 'double', level: 1 },           // Lounge <- upper hall
      { at: [48, -5.5], type: 'rose', sill: 2.1, level: 1, outside: true }, // rose window in the apse's middle face (centre about +14 m)
    ],
    // walls no space owns: reactor core shield (octagon)
    extraWalls: [
      ...Array.from({ length: 8 }, (_, k) => {
        const a = (k + 0.5) * Math.PI / 4, b = (k + 1.5) * Math.PI / 4, c = [48, 8], r = 3;
        return { a: rp([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]), b: rp([c[0] + r * Math.cos(b), c[1] + r * Math.sin(b)]), z0: ZB, z1: ZB + 2.6, level: -1 };
      }),
    ],

    machines: [
      { room: 'ELEC', at: [33, 23.5], name: 'Electrical shaft' },
      { room: 'GAR', at: [4, 49], name: 'Garage' },
      { room: 'HALL', at: [65, 53], name: 'Grand Hall' },
      { room: 'CIN', at: [4, 7], name: 'Cinema' },
      { room: 'VAULT', at: [92, 7], name: 'Vault' },
      { room: 'DISC', at: [4, 49], name: 'Discussion room' },
      { room: 'COMMS', at: [89, 9], name: 'Comms room' },
      { room: 'POOL', at: [5, 23.5], name: 'Pool' },
      { room: 'SEC', at: [6, 47], name: 'Security room' },
      { room: 'OUT', at: [-40, 62], name: 'Outside (power box)' },
    ],
    vents: [
      { room: 'CIN', at: [9, 22.5] }, { room: 'DISC', at: [25, 50] }, { room: 'SEC', at: [25, 47.2] },
      { room: 'COMMS', at: [72, 8.5] }, { room: 'GAR', at: [25, 50] }, { room: 'ELEC', at: [34.6, 24.2] },
    ],
    ventLinks: [['CIN', 'DISC'], ['DISC', 'SEC'], ['SEC', 'COMMS'], ['COMMS', 'GAR'], ['GAR', 'ELEC'], ['ELEC', 'CIN']],
    switchRooms: ['HALL', 'CIN', 'DISC', 'VAULT', 'KITCH', 'UH', 'GALL', 'POOL', 'SEC', 'COMMS', 'LNG', 'GAR', 'ELEC', 'REACT', 'BOIL', 'BREW', 'CELL'],
    lobbyStart: { at: [48, 64], yaw: 0 },
    helipad: { at: [48, 13], r: 8 },
    // the chateau roof garden on the terrace (v6.2): two knot gardens with glass gazebos beside the helipad, a reflecting pool between the
    // two clear lanes, pergolas along the side walls, a glass winter orangery (it replaces the solid pavilion; the clock stays on its south
    // frontispiece), open belvederes over the stair tops, an exedra bench with a statue in the north apse. [x, y, w, d] in metres.
    garden: {
      knots: [[30.5, 3, 8, 16], [57.5, 3, 8, 16]], pool: [44, 31, 8, 8], pergolas: [[28.4, 22, 2.6, 15], [65, 22, 2.6, 15]],
      orangery: { rect: [39, 44, 18, 11.7], doors: [42.5, 53.5], doorW: 2.4, h: 4.2, ridge: 6.2 },
      belvederes: [[23.5, 40.6, 4.5, 3.6], [68, 40.6, 4.5, 3.6]], exedra: { at: [48, -0.4], r: 3.6 }, topiary: [[38.2, 22.4], [57.8, 22.4]],
      statues: [[31.5, 54.5], [64.5, 54.5]],
    },
    // 9 fixed chain spots: demons carry a downed player here and chain them to the wall (none on the terrace)
    // wall: which wall the ring is on ('N', 'S', 'E', 'W'); OUT = outside, on the graveyard fence
    chainSpots: [
      { room: 'HALL', at: [28.6, 50], wall: 'W' }, { room: 'WP', at: [18, 26.1], wall: 'N' }, { room: 'EP', at: [90, 26.1], wall: 'N' },
      { room: 'BC', at: [48, 43.4], wall: 'S' }, { room: 'GAR', at: [21, 31.1], wall: 'N' },
      { room: 'UH', at: [31, 0.6], wall: 'N' }, { room: 'UWP', at: [20, 26.1], wall: 'N' }, { room: 'UEP', at: [76, 26.1], wall: 'N' },
      { room: 'OUT', at: [122, 123.4], wall: 'S' },
    ],
    // one-way laundry chute: drop through a hatch in the upper hall, land in the boiler room
    chutes: [{ name: 'Laundry chute', from: { room: 'UH', at: [64, 21] }, to: { room: 'BOIL', at: [64, 21], land: [62.4, 23] } }],
  };

  // ============================================================
  //  OUTSIDE: snowy grounds in a valley, mountains all around. Front courtyard to the south.
  // ============================================================
  const SITE = {
    bound: { c: [44, 40], rx: 150, ry: 118 },   // the open yard (the station outside the east gate included)
    // an irregular curved stone path round the mansion (the v5 loop, scaled to the bigger house), joined to a round plaza with a tiered fountain
    pathLoop: catmull([[-14, -9], [8, -16], [36, -12], [62, -17], [85, -6], [91, 16], [86, 40], [66, 53], [48, 51], [36, 53], [24, 51], [8, 55], [-12, 46], [-20, 22]]
      .map(p => [round(48 + (p[0] - 36) * 1.42), round(28 + (p[1] - 18) * 1.5)]), true, 1.5),
    pathWidth: 3,
    loopWidth: 5,          // v6.5: the loop round the house is 5 m (the user asked); far paths stay pathWidth
    pathW: [],             // each path's width, by index in paths (v6.5: the paths by the house are 5 m)
    plaza: { c: [48, 100], r: 14 },
    fountain: { at: [48, 100], r: 3.4 },
    // the boundary wall follows a curved, irregular line round the estate: stone base, iron railings, piers every 4 m.
    // Only two openings: the main gate (south) and the east gate to the station.
    wall: catmull([[-62, -38], [-22, -54], [30, -46], [70, -55], [116, -45], [148, -24], [158, 8], [157, 42], [152, 86], [148, 118], [120, 134], [84, 129], [48, 138], [12, 133], [-28, 127], [-58, 106], [-72, 64], [-67, 16]], true, 1),
    gates: [],                                    // filled below: { name, at, a, b, i0, i1 } (wall indices i0..i1 are open)
    // a low iron railing on a stone kerb round the house, open at the drive, the back steps, the garage stair and the ramp
    garden: { poly: rrect(-10, -12, 106, 74, 10), gaps: [[31, -13, 37, -11], [42, 73, 54, 75], [17, 73, 23, 75], [-11, 43, -9, 49]] },
    lamps: [[44.6, 75.2], [51.4, 75.2]],
    paths: [],
    hedges: [[[44.4, 73.8], [44.4, 78]], [[51.6, 73.8], [51.6, 78]]],
    shed: [-48, 40],
    benches: [], statues: [],
    trees: [], grass: [], fire: [],
    campfire: [-38, 92],
    campfires: [[-38, 92], [138, -13], [-2, -41], [70, 123], [136, 71], [-128, 58], [56, 194], [80, -114]],   // v6.7: the first is the old one; 4 more in the grounds, 3 forest camps outside the wall (scenery)
    stones: [], forest: [], boulders: [],
    // the graveyard: 4 neat rows of 6 headstones, a mausoleum, its own iron fence with a gate on the west side
    graveyard: { rect: [102, 90, 142, 124], gate: [102, 107], mausoleum: { at: [135, 106], size: [7, 10] },
      // v6.5 (the user asked): an irregular plot instead of the rectangle; a smooth curve through these points, round the same graves
      outline: [[101.5, 96], [104, 89.2], [111, 87.9], [118, 89.6], [125, 87.6], [133, 89], [140.2, 88.4], [143.4, 93], [142.6, 101], [143.6, 109], [142.8, 117],
        [140.6, 125], [132, 125.8], [124, 124.4], [116, 126.6], [108, 125.4], [102.4, 122.2], [100.4, 114], [101.4, 107], [100.6, 100.5]] },
    graves: [],
    // the railway: a smooth through line out of a tunnel in the north-east, past the station (with a passing loop), into a tunnel in the south-east
    railway: catmull([[230, -140], [212, -92], [199, -44], [190, -6], [187, 30], [190, 66], [199, 104], [212, 152], [230, 200]], false, 2),
    railLoop: [],
    platform: null,                               // { line, w }: a 60 m stone platform west of the main track
    station: { c: [168.75, 25], size: [10.5, 26] },   // the station building (v6.6: booking hall with a clock tower, two wings), between the east gate and platform 1
    siding: [],   // the goods siding (v6.7: a smooth curve off the loop's south end, set below), through the goods shed to a buffer stop
    mountains: { c: [50, 37.5], rx: 175, ry: 165 },   // valley edge (about 350 m across): gentle rolling ground inside, foothills and mountains outside
    flat: { x0: -87.5, y0: -75, x1: 212.5, y1: 162.5 },  // the grounds stay flat here; the 3D ground plane covers exactly this
    peaks: [],                                        // { at, h, r, ice }: ice 0 = bare rock, 1 = icy peak
  };
  {
    const S = SITE, smoothT = t => t * t * (3 - 2 * t);
    const lineD = (p, L) => { let m = Infinity; for (let i = 0; i + 1 < L.length; i++) m = Math.min(m, segD(p, L[i], L[i + 1])); return m; };
    const offsetLine = (L, d) => L.map((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)], n = perp(norm(sub(b, a))); return rp(add(p, mul(n, typeof d === 'function' ? d(i) : d))); });
    // gates: cut the wall where it passes the gate road (south) and the station path (east)
    const nearestOn = (L, t) => L.reduce((bi, p, i) => len(sub(p, t)) < len(sub(L[bi], t)) ? i : bi, 0);
    [['Main gate', [48, 138], 4], ['East gate', [158, 23], 3]].forEach(([name, t, h]) => { const i = nearestOn(S.wall, t); S.gates.push({ name, at: S.wall[i], a: S.wall[i - h], b: S.wall[i + h], i0: i - h, i1: i + h }); });
    const gM = S.gates[0].at, gE = S.gates[1].at;
    // v6.5: the 5 m loop runs close behind the house to the maze (x 4..66, y -42.5..-25.5, 1 m hedges); there it moves away along its
    // own normal, eased along its length (Gaussian, sigma 7 m), so the path's edge keeps 1.2 m from the hedges
    {
      const mb = [3.5, -43, 66.5, -25], mc = [35, -34], P0 = S.pathLoop, n = P0.length, LW = S.loopWidth;
      const bd = p => Math.hypot(Math.max(mb[0] - p[0], 0, p[0] - mb[2]), Math.max(mb[1] - p[1], 0, p[1] - mb[3]));
      const need = P0.map(p => Math.max(0, LW / 2 + 1.2 - bd(p))), s0 = [0];
      for (let k = 1; k < n; k++) s0.push(s0[k - 1] + len(sub(P0[k], P0[k - 1])));
      const tot = s0[n - 1] + len(sub(P0[0], P0[n - 1]));
      const shift = P0.map((p, k) => Math.max(...P0.map((q, j) => { let ds = Math.abs(s0[k] - s0[j]); ds = Math.min(ds, tot - ds); return need[j] * Math.exp(-(ds * ds) / 98); })));
      S.pathLoop = P0.map((p, k) => { if (shift[k] < 0.01) return p; let nn = perp(norm(sub(P0[(k + 1) % n], P0[(k - 1 + n) % n]))); if (dot(nn, sub(p, mc)) < 0) nn = mul(nn, -1); return rp(add(p, mul(nn, shift[k]))); });
    }
    S.paths.push(
      [[48, 73.4], [48, S.plaza.c[1] - S.plaza.r + 0.4]], [[48, S.plaza.c[1] + S.plaza.r - 0.4], rp(add(gM, [0, 3]))], [[34, -4.6], [34, -20.5]],
      catmull([[125, 25], [141, 24], gE], false), [gE, [162, 23]],
      catmull([[-20, 70], [-30, 82], [-37, 89]], false), catmull([[-31.5, 34], [-40, 38], [-45.5, 40]], false), [[-14, 46], [-28.5, 46]], [[20, 63.4], [20, 80.5]],
      catmull([[91, 80.5], [95, 96], [100.8, 107]], false));
    S.pathW = S.paths.map((pl, i) => [0, 2, 7, 8].includes(i) ? 5 : S.pathWidth);   // the porch drive, back steps, ramp drive and garage-stair path are 5 m
    S.widthOf = pl => pl === S.loopLine ? S.loopWidth : (S.pathW[S.paths.indexOf(pl)] || S.pathWidth);
    S.loopLine = S.pathLoop.concat([S.pathLoop[0]]);
    // curved joins (v6 fix): where a side path meets the loop, another path or the plaza rim, both corners get a round fillet (radius 3.5 m)
    // so the paths flare into each other instead of meeting at a sharp corner. Each fillet is a curved patch of paving.
    {
      const RF = 3.5, lines = S.paths.concat([S.loopLine]);
      const nearest = (p, L) => { let best = null; for (let i = 0; i + 1 < L.length; i++) { const a = L[i], b = L[i + 1], ab = sub(b, a), L2 = dot(ab, ab); if (!L2) continue; const t = Math.max(0, Math.min(1, dot(sub(p, a), ab) / L2)), q = add(a, mul(ab, t)), d = len(sub(p, q)); if (!best || d < best.d) best = { q, t: norm(ab), d }; } return best; };
      const meet = (p1, d1, p2, d2) => { const den = cross(d1, d2); if (Math.abs(den) < 1e-6) return null; const k = cross(sub(p2, p1), d2) / den; return add(p1, mul(d1, k)); };
      S.pathFillets = [];
      // a path that crosses another (not at its ends) is treated as two ends meeting there, so all four corners get rounded
      const crossings = pl => { const out = []; lines.forEach(L => { if (L === pl) return; for (let i = 0; i + 1 < pl.length; i++) for (let k = 0; k + 1 < L.length; k++) {
        const a = pl[i], b = pl[i + 1], c = L[k], d = L[k + 1], r = sub(b, a), q2 = sub(d, c), den = cross(r, q2); if (Math.abs(den) < 1e-9) continue;
        const t = cross(sub(c, a), q2) / den, u2 = cross(sub(c, a), r) / den; if (t <= 0 || t >= 1 || u2 < 0 || u2 > 1) continue;
        const X = add(a, mul(r, t)); if (len(sub(X, pl[0])) < 2.5 || len(sub(X, pl[pl.length - 1])) < 2.5) continue;
        const dir = norm(r); out.push([X, sub(X, dir)], [X, add(X, dir)]);
      } }); return out; };
      S.paths.forEach(pl => [[pl[0], pl[1]], [pl[pl.length - 1], pl[pl.length - 2]], ...crossings(pl)].forEach(([E, Fn]) => {
        const tS = norm(sub(E, Fn)), W2 = S.widthOf(pl) / 2;   // along the side path, into the junction; the side path's half width
        let J = null;
        lines.forEach(L => { if (L === pl) return; const r = nearest(E, L), WL = S.widthOf(L) / 2; if (r && r.d < WL + 1.0 && (!J || r.d < J.d)) J = { ...r, off: WL, L }; });
        const dc = len(sub(E, S.plaza.c)); if (Math.abs(dc - S.plaza.r) < 1.5 && (!J || Math.abs(dc - S.plaza.r) < J.d)) { const rn = norm(sub(E, S.plaza.c)); J = { q: add(S.plaza.c, mul(rn, S.plaza.r)), t: perp(rn), d: 0, off: 0 }; }
        if (!J || Math.abs(dot(tS, J.t)) > 0.97) return;   // end to end along the same line: nothing to round
        let nF = perp(J.t); if (dot(nF, tS) > 0) nF = mul(nF, -1);   // from the main path towards the side path
        [1, -1].forEach(sd => {
          const nS = mul(perp(tS), sd), C = meet(add(E, mul(nS, W2)), tS, add(J.q, mul(nF, J.off)), J.t); if (!C) return;
          const r1 = mul(tS, -1); let r2 = J.t; if (dot(r2, nS) < 0) r2 = mul(r2, -1);
          const th = Math.acos(Math.max(-1, Math.min(1, dot(r1, r2)))); if (th < 0.25 || th > 2.9) return;
          const rf = Math.min(RF, 2.8 * Math.tan(th / 2)), dT = rf / Math.tan(th / 2), T1 = add(C, mul(r1, dT)), T2 = add(C, mul(r2, dT)), O = add(C, mul(norm(add(r1, r2)), rf / Math.sin(th / 2)));   // a tighter round on a sharp corner, so no long thin spike
          let a1 = Math.atan2(T1[1] - O[1], T1[0] - O[0]), a2 = Math.atan2(T2[1] - O[1], T2[0] - O[0]), da = a2 - a1;
          while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
          // the closing side follows the real edge of the main path (curved loop or plaza rim), not its straight tangent, so no sliver sticks out
          const edgeAt = X => { if (!J.L) { const rn = norm(sub(X, S.plaza.c)); return add(S.plaza.c, mul(rn, S.plaza.r - 0.05)); } const r = nearest(X, J.L); let n2 = perp(r.t); if (dot(n2, sub(X, r.q)) < 0) n2 = mul(n2, -1); return add(r.q, mul(n2, J.off - 0.05)); };
          const pts = [T1]; for (let k = 1; k < 8; k++) { const a = a1 + da * k / 8; pts.push([O[0] + rf * Math.cos(a), O[1] + rf * Math.sin(a)]); }
          for (let k = 0; k <= 6; k++) pts.push(edgeAt(lerp(T2, C, k / 6)));   // back along the real edge to the corner
          pts.push(sub(add(E, mul(nS, W2 - 0.05)), mul(tS, 0)));   // the side path's edge at its end
          if (area(pts) > 0.3) S.pathFillets.push(pts.map(rp));
        });
      }));
    }
    // the railway: a passing loop 4.5 m east of the main line along the platform, turnouts at both ends; the platform 5.3 m west
    {
      const tr = S.railway, idx = tr.map((p, i) => i).filter(i => tr[i][1] > -16 && tr[i][1] < 76), n = idx.length, ramp = 14;   // v6.7: long, gentle turnouts (was 6 points: a 15° kink)
      S.railLoop = offsetLine(idx.map(i => tr[i]), k => -4.5 * smoothT(Math.min(1, k / ramp, (n - 1 - k) / ramp)));
      S.platform = { line: offsetLine(tr.filter(p => p[1] > 0 && p[1] < 60), 5.3), w: 5 };
      // v6.7: the goods siding leaves the loop along the loop's own line and swings east in one smooth curve (1 m pieces), then runs
      // straight north into the goods shed
      const L = S.railLoop, at = y => { for (let i = 0; i + 1 < L.length; i++) if ((L[i][1] - y) * (L[i + 1][1] - y) <= 0) { const k = (y - L[i][1]) / ((L[i + 1][1] - L[i][1]) || 1); return lerp(L[i], L[i + 1], k); } return L[L.length - 1]; };
      // a cubic curve from the loop at y 74 (along the loop) to the shed line at y 44 (heading north), in 0.5 m pieces, clear of platform 2's
      // south ramp; then straight to the buffer stop
      const p0 = at(74), u0 = norm(sub(at(73), p0)), c1 = add(p0, mul(u0, 15)), e = [203.3, 44], c2 = [203.3, 59], pts = [];   // radius 13.7 m at the tightest
      const N = Math.ceil(len(sub(e, p0)) * 2.4); for (let k = 0; k <= N; k++) { const q = k / N, r = 1 - q; pts.push([0, 1].map(c => r * r * r * p0[c] + 3 * r * r * q * c1[c] + 3 * r * q * q * c2[c] + q * q * q * e[c])); }
      const curve = [pts[0]]; pts.forEach(p => { if (len(sub(p, curve[curve.length - 1])) >= 0.5) curve.push(p); });
      S.siding = curve.concat([[203.3, 40], [203.3, 36], [203.3, 30], [203.3, 24], [203.3, 18], [203.3, 12], [203.3, 10]]).map(rp);
    }
    // the graveyard's irregular plot (v6.5): its outline, and where the gate sits on it (nearest to the old gate spot) with the outline's
    // direction and outward normal there
    { const g = S.graveyard; g.poly = catmull(g.outline, true, 1.2).map(rp); const n = g.poly.length; let best = null;
      g.poly.forEach((a, i) => { const b = g.poly[(i + 1) % n], ab = sub(b, a), t2 = Math.max(0, Math.min(1, dot(sub(g.gate, a), ab) / dot(ab, ab))), q = add(a, mul(ab, t2)), d = len(sub(q, g.gate)); if (!best || d < best.d) best = { d, q, u: norm(ab) }; });
      const c = [(g.rect[0] + g.rect[2]) / 2, (g.rect[1] + g.rect[3]) / 2]; let nOut = perp(best.u); if (dot(nOut, sub(best.q, c)) < 0) nOut = mul(nOut, -1);
      g.gateAt = rp(best.q); g.gateU = best.u; g.gateN = nOut; }
    // the graveyard: rows of headstones with small tilts, mixed styles
    // about 14 graves scattered at random round a withered oak and the mausoleum, turned and leaning, five kinds (v6.1)
    {
      const g = S.graveyard, [x0, y0, x1, y1] = g.rect, m = g.mausoleum, oak = g.oak = [117, 104];
      for (let k = 0; k < 800 && S.graves.length < 14; k++) {
        const a = rnd() * Math.PI * 2, d = 4 + rnd() * 13, p = [round(oak[0] + Math.cos(a) * d * 1.1), round(oak[1] + Math.sin(a) * d * 0.85)];
        if (p[0] < x0 + 2.2 || p[0] > x1 - 2.2 || p[1] < y0 + 2.2 || p[1] > y1 - 3.6 || Math.abs(p[0] - m.at[0]) < m.size[0] / 2 + 2.5 && Math.abs(p[1] - m.at[1]) < m.size[1] / 2 + 2.5) continue;
        if (Math.abs(p[0] - x0) < 4 && Math.abs(p[1] - g.gate[1]) < 3.5) continue;   // keep the gate clear
        if (S.graves.some(q => len(sub(q.at, p)) < 3.4)) continue;
        const n = S.graves.length;
        S.graves.push({ at: p, rot: Math.round((rnd() - 0.5) * 36), tilt: Math.round((rnd() - 0.5) * 12), style: n % 5 });
      }
    }
    // lamps every 20 m along the loop, benches and statues between them, all set 2.5-3 m outside the path
    {
      const L = S.pathLoop, cM = [48, 28];
      let d = 0, nextLamp = 6, nextBench = 16, nextStatue = 26, flip = 0;
      L.forEach((p, i) => {
        const q = L[(i + 1) % L.length], seg = len(sub(q, p)), out = norm(sub(p, cM)), t = norm(sub(q, p)), yaw = Math.round(Math.atan2(t[1], t[0]) * 180 / Math.PI);
        const off = k => rp(add(p, mul(out, k)));
        const clearOf = () => len(sub(p, S.plaza.c)) > S.plaza.r + 4 && S.paths.every(pl => lineD(p, pl) > S.widthOf(pl) / 2 + 2.5) && lineD(p, S.garden.poly.concat([S.garden.poly[0]])) > 3;
        if (d >= nextLamp) { if (clearOf()) S.lamps.push(off(S.loopWidth / 2 + 1.5)); nextLamp += 20; }
        if (d >= nextBench) { if (clearOf()) S.benches.push({ at: off(S.loopWidth / 2 + 1.9), yaw }); nextBench += 40; }
        if (d >= nextStatue) { if (clearOf()) S.statues.push(off(S.loopWidth / 2 + 2.5 + (flip++ % 2) * 0.4)); nextStatue += 40; }
        d += seg;
      });
    }
    // the gardens in the grounds (v6.3, approved from the grounds proposal): a formal parterre either side of the fountain plaza,
    // and a hedge maze behind the house (two entrances: south from the back steps, and the west end; a ruined chapel and a well
    // in a clearing in the middle). The maze has its own seeded random, so nothing else in the grounds moves.
    S.parterres = [[6, 88, 26, 24], [64, 88, 26, 24]];
    {
      const x0 = 4, y0 = -42.5, w = 62, d = 17, cols = 14, rows = 4, cw = w / cols, ch = d / rows;
      let sd = 11; const r2 = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
      const id = (c, r) => r * cols + c, vis = new Array(cols * rows).fill(false), walls = new Set();
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { if (c < cols - 1) walls.add(`v${c},${r}`); if (r < rows - 1) walls.add(`h${c},${r}`); }
      const clear = [[6, 1], [7, 1], [6, 2], [7, 2]];
      clear.forEach(([c, r]) => { vis[id(c, r)] = true; }); ['v6,1', 'v6,2', 'h6,1', 'h7,1'].forEach(k => walls.delete(k));
      const stack = [[0, 0]]; vis[0] = true;
      while (stack.length) { const [c, r] = stack[stack.length - 1], nb = [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]].filter(([a, b]) => a >= 0 && b >= 0 && a < cols && b < rows && !vis[id(a, b)]);
        if (!nb.length) { stack.pop(); continue; } const [a, b] = nb[Math.floor(r2() * nb.length)];
        if (a !== c) walls.delete(`v${Math.min(a, c)},${r}`); else walls.delete(`h${c},${Math.min(b, r)}`); vis[id(a, b)] = true; stack.push([a, b]); }
      walls.delete('h6,0'); walls.delete('h7,2');   // the clearing joins the maze above and below
      S.maze = { x0, y0, w, d, cols, rows, cw, ch, H: 2.6, T: 1.0, walls: [...walls], clear, south: 7, west: 1 };
      S.paths.push([[34, -20.5], [35.6, -23.6], [round(x0 + 7.5 * cw), y0 + d]]); S.pathW.push(5);   // from the back steps to the maze's south entrance (5 m)
    }
    const gardenBoxes = [[2, 84, 94, 116], [S.maze.x0 - 2, S.maze.y0 - 2, S.maze.x0 + S.maze.w + 2, S.maze.y0 + S.maze.d + 1.5]];
    const allPaths = () => S.paths.concat([S.loopLine]);
    const nearPath = (p, d) => allPaths().some(pl => lineD(p, pl) < d + (S.widthOf(pl) - S.pathWidth) / 2) || len(sub(p, S.plaza.c)) < S.plaza.r + d;   // d is from a 3 m path's centre; wider paths add their extra half width
    const inBox = (p, b) => p[0] > b[0] && p[0] < b[2] && p[1] > b[1] && p[1] < b[3];
    const gy = S.graveyard.rect, houseBox = [-14, -16, 110, 80], stationBox = [150, -20, 212, 82];
    const dressing = () => S.lamps.concat(S.benches.map(b => b.at), S.statues, [S.shed]);
    // pines in groves on a jittered grid, kept clear of the house, paths, walls, rails, the graveyard and the plaza; an avenue on the gate road
    for (let x = -80; x <= 212; x += 8.5) for (let y = -70; y <= 160; y += 8.5) {
      const p = [round(x + (rnd() - 0.5) * 5), round(y + (rnd() - 0.5) * 5)];
      const grove = Math.sin(p[0] / 23) + Math.cos(p[1] / 19) + Math.sin((p[0] + p[1]) / 31);
      if (grove < 0.25 || inBox(p, houseBox) || inBox(p, stationBox) || inBox(p, [gy[0] - 4, gy[1] - 4, gy[2] + 4, gy[3] + 4]) || gardenBoxes.some(b => inBox(p, [b[0] - 3, b[1] - 3, b[2] + 3, b[3] + 3]))) continue;
      if (nearPath(p, 5) || lineD(p, S.wall.concat([S.wall[0]])) < 5 || lineD(p, S.railway) < 9 || lineD(p, S.railLoop) < 8) continue;
      if (S.campfires.some(c => len(sub(p, c)) < 8) || dressing().some(q => len(sub(q, p)) < 4.5) || S.trees.some(t => len(sub(t, p)) < 6)) continue;
      S.trees.push(p);
    }
    [41.5, 54.5].forEach(x => [119, 125, 131].forEach(y => S.trees.push([x, y])));
    // grass: tuft clusters over the lawns, the graveyard and the valley floor (instanced in the 3D view, foliage spots for Unreal)
    for (let x = -80; x <= 208; x += 12) for (let y = -68; y <= 156; y += 12) {
      const p = [round(x + (rnd() - 0.5) * 7), round(y + (rnd() - 0.5) * 7)], r = round(3 + rnd() * 3.5);
      if (inBox(p, [-6, -9, 102, 72]) || nearPath(p, 2.5 + r * 0.3) || lineD(p, S.railway) < 4 + r || lineD(p, S.railLoop) < 4 + r || inBox(p, [156, -16, 212, 82])) continue;
      if (lineD(p, S.wall.concat([S.wall[0]])) < 2 + r * 0.5 || S.campfires.some(c => len(sub(p, c)) < 4 + r) || gardenBoxes.some(b => inBox(p, b))) continue;
      S.grass.push({ c: p, r });
    }
    // v6.7 stones in the grounds: groups of 2-5 on the lawns and under the groves, 2.5 m+ off paths, out of the gardens, the maze, the
    // graveyard, the house and the station, clear of trees and the campfires
    { let sd = 3; const r2 = () => (sd = (sd * 16807) % 2147483647) / 2147483647, gyP = S.graveyard.poly;
      const pathEdge = p => Math.min(...allPaths().map(pl => lineD(p, pl) - S.widthOf(pl) / 2), len(sub(p, S.plaza.c)) - S.plaza.r);
      for (let x = -70; x <= 160; x += 13) for (let y = -55; y <= 140; y += 13) { const p = [round(x + (r2() - 0.5) * 9), round(y + (r2() - 0.5) * 9)]; if (r2() < 0.45) continue;
        const box2 = (b, pad) => p[0] > b[0] - pad && p[0] < b[2] + pad && p[1] > b[1] - pad && p[1] < b[3] + pad;
        if (!inPoly(p, S.wall) || lineD(p, S.wall.concat([S.wall[0]])) < 3 || box2(houseBox, 2) || box2(stationBox, 2) || gardenBoxes.some(b => box2(b, 2)) || (gyP && (inPoly(p, gyP) || lineD(p, gyP.concat([gyP[0]])) < 2))) continue;
        if (lineD(p, S.railway) < 12 || lineD(p, S.railLoop) < 12 || pathEdge(p) < 2.5 || S.campfires.some(c => len(sub(p, c)) < 6) || S.trees.some(t => len(sub(t, p)) < 1.8) || dressing().some(q => len(sub(q, p)) < 3)) continue;
        // v6.7 (the user's ask): sizes from tiny to heavy; the main stone is as big as the free room round it allows, smaller ones beside it
        const room = Math.min(pathEdge(p) - 0.6, lineD(p, S.wall.concat([S.wall[0]])) - 1, ...S.trees.map(t => len(sub(t, p)) - 1.0), ...dressing().map(q => len(sub(q, p)) - 1.5), ...S.campfires.map(c => len(sub(p, c)) - 4));
        S.stones.push({ c: p, rocks: stoneGroup(p, room, r2) }); } }
    // fire lamps (iron torches and lanterns, each a flickering light in Unreal): outside doors, the porch, the plaza, the gates, wall piers, the graveyard gate, the platform
    const fire = (at, kind) => S.fire.push({ at: rp(at), kind });
    [[42.6, 70.4], [53.4, 70.4], [40, 57.4], [56, 57.4]].forEach(q => fire(q, 'post'));
    [[32, -0.4], [36, -0.4], [18, 53.4], [22, 53.4], [-0.4, 43], [-0.4, 49]].forEach(q => fire(q, 'wall'));
    for (let k = 0; k < 8; k++) { const a = (k + 0.5) * Math.PI / 4; fire(add(S.plaza.c, [Math.cos(a) * (S.plaza.r + 1.4), Math.sin(a) * (S.plaza.r + 1.4)]), 'post'); }
    S.gates.forEach((g, gi) => { const n0 = perp(norm(sub(g.b, g.a))), inward = len(sub(add(g.at, n0), [48, 40])) < len(sub(g.at, [48, 40])) ? n0 : mul(n0, -1);
      [g.a, g.b].forEach(q => fire(gi ? add(q, mul(norm(sub(q, g.at)), 1.6)) : add(add(q, mul(norm(sub(q, g.at)), 0.6)), mul(inward, 3.4)), 'post')); });
    { const Z = S.maze, fy1 = Z.y0 + 3 * Z.ch; [[Z.x0 + 6 * Z.cw + 0.9, fy1 - 0.9], [Z.x0 + 8 * Z.cw - 0.9, fy1 - 0.9]].forEach(q => fire(q, 'post')); }
    { const g = S.graveyard; [-3, 3].forEach(s => fire(add(add(g.gateAt, mul(g.gateN, 1.2)), mul(g.gateU, s)), 'post')); }   // either side of the gate, just outside
    // a ring of mountains all around: mixed heights; the tallest are icy, mid ones patchy snow, low ones bare rock
    const mt = S.mountains, N = 26;
    for (let k = 0; k < N; k++) {
      const a = 2 * Math.PI * (k + rnd() * 0.6) / N, d = 1.18 + rnd() * 0.35;
      const h = Math.round(8 + rnd() * 22 * (0.5 + 0.5 * Math.abs(Math.sin(a * 1.7 + 0.6))));   // near hills stay low (8-30 m) so the terrace sees over them
      S.peaks.push({ at: [round(mt.c[0] + Math.cos(a) * mt.rx * d), round(mt.c[1] + Math.sin(a) * mt.ry * d)], h, r: round(h * 2.6 + 55), ice: 0 });
    }
    // one big icy peak far behind the mansion (north-east, about 1 km away), like the blueprint's exterior view
    S.peaks.push({ at: [650, -700], h: 360, r: 260, ice: 1, big: true });
    // the two mountains the railway tunnels go through
    S.peaks.push({ at: [252, -142], h: 70, r: 42, ice: 0, tunnel: true }, { at: [252, 202], h: 70, r: 42, ice: 0, tunnel: true });
  }

  const MATERIALS = {
    wall: { color: '#b8ab98' }, ceiling: { color: '#6d6358' }, frame: { color: '#c9a24a' }, rail: { color: '#d8cdb8' }, step: { color: '#9b8f80' },
    lobby: { color: '#7d7062' }, gallery: { color: '#8a6f5a' }, stair: { color: '#a09484' }, terrace: { color: '#8f8a82' }, balcony: { color: '#8a8378' },
    beam: { color: '#9e9282' }, facade: { color: '#5f5c58' }, dressing: { color: '#b7af9f' }, niche: { color: '#45423e' },   // v6.4: granite walls, limestone dressings
    wood: { color: '#5a3a26' }, darkwood: { color: '#3a2618' }, velvet: { color: '#7a1f2b' }, gold: { color: '#d9b24c' }, marble: { color: '#e4ddd0' },
    fabric: { color: '#5e2a36' }, rug: { color: '#6b1f24' }, rug_navy: { color: '#1f2a44' }, rug_green: { color: '#2f4a3a' }, rug_terra: { color: '#8a4a32' }, rug_jute: { color: '#8a7350' }, rug_jute_dark: { color: '#5e4c33' }, rug_ivory: { color: '#d9cba8' }, rug_gold: { color: '#b8913a' }, rug_back: { color: '#2a2420' }, glass: { color: '#cfe8f5', opacity: 0.5 }, lamp: { color: '#ffe2a8' },
    screen: { color: '#9fd3e6' }, bigscreen: { color: '#dfe9f2' }, console: { color: '#2b2f36' }, metal: { color: '#7c838c' }, steel: { color: '#aab2bb' },
    reactor: { color: '#7fe0ff' }, panel: { color: '#3c4048' }, switch: { color: '#ffcf5a' },
    car: { color: '#c8452f' }, tyre: { color: '#151515' }, shutter: { color: '#6e737a' },
    water: { color: '#3fa7d6', opacity: 0.7 }, tile: { color: '#d4dde0' }, pine: { color: '#26332a' }, slate: { color: '#2c3138' }, window: { color: '#dfe7ec', opacity: 0.25 },
    machine: { color: '#2e8b57' }, vent: { color: '#1d2126' }, gate: { color: '#c9a24a' }, helipad: { color: '#3b3d40' }, hmark: { color: '#f2f2f2' },
    chopper: { color: '#2d3b45' }, rotor: { color: '#1a1d20' },
    stone: { color: '#8d8a84' }, path: { color: '#9a958c' }, grave: { color: '#a3a19b' }, dirt: { color: '#4a3d30' },
    bark: { color: '#4a3526' }, leaf: { color: '#6a4a24' }, leaf2: { color: '#8a5a22' }, grass: { color: '#5d6b3a' }, fire: { color: '#ff8a3c' }, log: { color: '#3e2a1c' },
    railsteel: { color: '#5d5048' }, sleeper: { color: '#3a2e26' }, wagon: { color: '#7a4a32' }, ground: { color: '#cfd5da' }, snow: { color: '#eef2f5' },
    plaster: { color: '#d9d1c2' }, concrete: { color: '#8f8c86' }, rust: { color: '#7a4a2e' }, terracotta: { color: '#b0603a' }, brass: { color: '#b8913a' }, wax: { color: '#efe6cf' },
    copper: { color: '#b56a3c' }, leather: { color: '#4a2a1c' }, mahogany: { color: '#4e2318' }, canvas: { color: '#c9b99a' }, plant: { color: '#3f6b3a' },
    paint: { color: '#c8c0a8' }, hardhat: { color: '#e0b020' }, extinguisher: { color: '#b3262b' }, paper: { color: '#a8865a' },
    iron: { color: '#2b2b30' }, ice: { color: '#d9eefb', opacity: 0.85 }, ash: { color: '#3a3632' }, coal: { color: '#1c1c1c' }, ballast: { color: '#6e6a64' },
    cable: { color: '#111214' }, rope: { color: '#d8cfc0' }, float: { color: '#c0392b' },
    window_glass: { color: '#dfe7ec', opacity: 0.25 }, lantern_glass: { color: '#e6ecef', opacity: 0.3 }, hedge: { color: '#3f5a2c' }, yew: { color: '#26381f' }, orangery_glass: { color: '#d8eef5', opacity: 0.32 }, curtain: { color: '#5a1d2a' }, grille: { color: '#2b2b30', opacity: 0.6 },
    beacon_amber: { color: '#ffb14a' }, beacon_green: { color: '#5cff8a' }, windsock: { color: '#e8642c' },
    beam: { color: '#fff3c4', opacity: 0.12 }, steam: { color: '#ffffff', opacity: 0.16 },
    glass_red: { color: '#b0182c', opacity: 0.8 }, glass_blue: { color: '#1f5fa8', opacity: 0.8 }, glass_gold: { color: '#d4a62a', opacity: 0.8 },
    glass_green: { color: '#2e7d4f', opacity: 0.8 }, glass_purple: { color: '#6a3d9a', opacity: 0.8 },
  };

  // ============================================================
  //  GEOMETRY
  // ============================================================
  // corridor-like polygon around a centre line: mitred bends, square ends
  function pathPoly(path, w) {
    const h = w / 2, L = [], R = [];
    path.forEach((p, i) => {
      const dp = i > 0 ? norm(sub(p, path[i - 1])) : null, dn = i < path.length - 1 ? norm(sub(path[i + 1], p)) : null;
      let off;
      if (!dp) off = mul(perp(dn), h);
      else if (!dn) off = mul(perp(dp), h);
      else { const n1 = perp(dp), n2 = perp(dn), m = norm(add(n1, n2)); off = mul(m, h / dot(m, n1)); }
      L.push(rp(add(p, off))); R.push(rp(sub(p, off)));
    });
    return L.concat(R.reverse());
  }
  function stairsGeom(s) {
    const d = sub(s.to, s.from), L = len(d), u = mul(d, 1 / L), n = perp(u), h = s.width / 2;
    return { L, u, n, poly: [add(s.from, mul(n, -h)), add(s.to, mul(n, -h)), add(s.to, mul(n, h)), add(s.from, mul(n, h))].map(rp) };
  }
  function prepare(def) {
    const out = def.spaces.map(s0 => {
      const s = { ...s0, levels: Array.isArray(s0.level) ? s0.level : [s0.level] };
      if (s.kind === 'stairs' && s.path) {
        // curved stair: floor follows the distance along the centre line
        s.poly = pathPoly(s.path, s.width);
        s.cum = [0]; edges(s.path).slice(0, -1).forEach(([a, b]) => s.cum.push(s.cum[s.cum.length - 1] + len(sub(b, a))));
        s.L = s.cum[s.cum.length - 1]; s.from = s.path[0]; s.to = s.path[s.path.length - 1];
        s.u = norm(sub(s.path[1], s.path[0])); s.n = perp(s.u);
        s.floor = Math.min(s.h0, s.h1); s.top = Math.max(s.h0, s.h1) + s.height;
      } else if (s.kind === 'stairs') { Object.assign(s, stairsGeom(s)); s.floor = Math.min(s.h0, s.h1); s.top = Math.max(s.h0, s.h1) + s.height; }
      else s.top = s.floor + s.height;
      // walls of closed spaces run up to the underside of the floor above, so the facade has no slit between storeys
      const above = LEVELS.find(L => L.id === s.levels[s.levels.length - 1] + 1);
      if (s.kind !== 'stairs' && !s.open && !s.inRoom && above && s.top < above.z - 0.2 && s.top > above.z - 1.5) s.wallTop = round(above.z - 0.2);
      if (s.kind === 'room') s.c = centroid(s.poly);
      if (s.slope) { const d = sub(s.slope.to, s.slope.from); s.slope = { curve: 0, half: 1, ...s.slope, L: len(d), u: norm(d), n: perp(norm(d)) }; }
      return s;
    });
    out.filter(s => s.inRoom).forEach(s => { s.room = out.find(q => q.id === s.inRoom); });
    return out;
  }
  const floorAt = (s, p) => {
    if (!s) return 0;
    if (s.kind === 'yard') return moundHeight(p[0], p[1]);   // v6.5: the snow mounds
    if (s.slope) {
      const q = sub(p, s.slope.from), D = dot(q, s.slope.u) + s.slope.curve * (dot(q, s.slope.n) / s.slope.half) ** 2;
      const t = Math.max(0, Math.min(1, D / s.slope.L));
      return s.slope.h0 + (s.slope.h1 - s.slope.h0) * t;
    }
    if (s.kind !== 'stairs') return s.floor;
    if (s.path) return s.h0 + (s.h1 - s.h0) * Math.max(0, Math.min(1, pathDist(s, p) / s.L));
    const t = Math.max(0, Math.min(1, dot(sub(p, s.from), s.u) / s.L));
    return s.h0 + (s.h1 - s.h0) * t;
  };
  // distance along a curved stair to the point nearest p; frame (point, tangent, normal) at a distance
  const pathDist = (s, p) => {
    let best = Infinity, D = 0;
    edges(s.path).slice(0, -1).forEach(([a, b], i) => {
      const ab = sub(b, a), L2 = dot(ab, ab), t = Math.max(0, Math.min(1, dot(sub(p, a), ab) / L2)), d = len(sub(p, add(a, mul(ab, t))));
      if (d < best) { best = d; D = s.cum[i] + t * Math.sqrt(L2); }
    });
    return D;
  };
  const pathFrame = (s, dist) => {
    if (!s.path) return { p: add(s.from, mul(s.u, dist)), t: s.u, n: s.n };
    let i = 0; while (i < s.cum.length - 2 && s.cum[i + 1] < dist) i++;
    const a = s.path[i], b = s.path[i + 1], t = norm(sub(b, a));
    return { p: add(a, mul(t, dist - s.cum[i])), t, n: perp(t) };
  };
  const walkable = s => s.kind !== 'air';
  const flowKind = s => s.kind === 'lobby' || s.kind === 'stairs';
  const inBound = p => { const b = SITE.bound; return ((p[0] - b.c[0]) / b.rx) ** 2 + ((p[1] - b.c[1]) / b.ry) ** 2 <= 1; };
  const OPENING = { gap: { w: 4, h: null }, small: { w: 1.0, h: 'smallDoorHeight' }, door: { w: 1.5, h: 'doorHeight' }, double: { w: 3.2, h: 'doubleDoorHeight' }, shutter: { w: 5, h: 'shutterHeight' }, rose: { w: 3.8, h: 'roseHeight' } };   // rose: a round window hole with a sill
  const YARD = { id: 'OUT', name: 'Outside', kind: 'yard', floor: 0, levels: [0], top: 99 };

  // ============================================================
  //  RUGS (v6.7): the room's floor inset from its walls so the rug covers about 90% of it, cut round floor holes, stairs, vents, the
  //  chute and built-ins, corners rounded (opening and closing on a 0.1 m grid), outlines simplified (RDP, 0.5 m minimum segment);
  //  bands (binding, border, guard stripe, field, gold inner line) as insets of the outline; medallions at the widest points.
  // ============================================================
  const RUG = { res: 0.1, target: 0.9, holeM: 0.5, border: 0.55 };
  // a polygon with holes as ONE outline: each hole joined to the outline by a zero-width cut (to a vertex it can see), so every tool
  // (the GLB writer, three.js, Unreal's Geometry Script) can fill it as a simple polygon with the holes left open
  function keyhole(outer, holes) {
    const sa = P => P.reduce((s, p, i) => s + p[0] * P[(i + 1) % P.length][1] - P[(i + 1) % P.length][0] * p[1], 0);   // signed (area() is unsigned)
    let poly = sa(outer) > 0 ? outer.slice() : outer.slice().reverse();
    const hs = (holes || []).map(h => sa(h) < 0 ? h.slice() : h.slice().reverse()).sort((a, b) => Math.max(...b.map(p => p[0])) - Math.max(...a.map(p => p[0])));
    const o = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), same = (a, b) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
    const cross = (p, q, a, b) => !(same(p, a) || same(p, b) || same(q, a) || same(q, b)) && o(p, q, a) * o(p, q, b) < 0 && o(a, b, p) * o(a, b, q) < 0;
    const hits = (P, M, V) => P.some((a, k) => cross(M, V, a, P[(k + 1) % P.length]));
    hs.forEach((h, hi) => { const mi = h.reduce((b, p, i) => p[0] > h[b][0] ? i : b, 0), M = h[mi], rest = hs.slice(hi + 1);
      const cand = poly.map((p, i) => [i, len(sub(p, M))]).sort((a, b) => a[1] - b[1]);
      for (const [vi] of cand) { const V = poly[vi]; if (hits(poly, M, V) || hits(h, M, V) || rest.some(r => hits(r, M, V))) continue;
        poly = poly.slice(0, vi + 1).concat(h.slice(mi), h.slice(0, mi + 1), [V], poly.slice(vi + 1)); return; } });
    return poly; }
  function rugEdt(mask, W, H, toTrue) {
    const e1 = (f, n) => { const d = new Float64Array(n), v = new Int32Array(n), z = new Float64Array(n + 1); let k = 0; v[0] = 0; z[0] = -1e20; z[1] = 1e20;
      for (let q = 1; q < n; q++) { let s; do { const p = v[k]; s = ((f[q] + q * q) - (f[p] + p * p)) / (2 * q - 2 * p); if (s <= z[k]) k--; else break; } while (k >= 0); k++; v[k] = q; z[k] = s; z[k + 1] = 1e20; }
      k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; const p = v[k]; d[q] = (q - p) * (q - p) + f[p]; } return d; };
    const g = new Float64Array(W * H); for (let i = 0; i < W * H; i++) g[i] = (mask[i] === toTrue) ? 0 : 1e20;
    const col = new Float64Array(H); for (let x = 0; x < W; x++) { for (let y = 0; y < H; y++) col[y] = g[y * W + x]; const d = e1(col, H); for (let y = 0; y < H; y++) g[y * W + x] = d[y]; }
    const row = new Float64Array(W); for (let y = 0; y < H; y++) { for (let x = 0; x < W; x++) row[x] = g[y * W + x]; const d = e1(row, W); for (let x = 0; x < W; x++) g[y * W + x] = Math.sqrt(d[x]); }
    return g; }
  function rugLoops(m, W, H, ox, oy) {   // marching squares: closed loops round the true cells, clockwise (screen), world coordinates
    const R = RUG.res, segs = new Map(), key = (x, y) => x + ',' + y, at = (x, y) => (x >= 0 && y >= 0 && x < W && y < H) ? m[y * W + x] : 0;
    const add2 = (a, b) => { const k = key(a[0], a[1]); if (!segs.has(k)) segs.set(k, []); segs.get(k).push(b); };
    for (let y = -1; y < H; y++) for (let x = -1; x < W; x++) { const a = at(x, y), b = at(x + 1, y), c = at(x, y + 1);
      if (a !== b) { const X = x + 1; if (a) add2([X, y], [X, y + 1]); else add2([X, y + 1], [X, y]); }
      if (a !== c) { const Y = y + 1; if (a) add2([x + 1, Y], [x, Y]); else add2([x, Y], [x + 1, Y]); } }
    const loops = [];
    for (const [k0, list] of segs) while (list.length) { const L = [k0.split(',').map(Number)]; let cur = list.pop(), guard = 0;
      while (guard++ < 1e6) { const kk = key(cur[0], cur[1]); if (kk === k0) break; L.push(cur); const nx = segs.get(kk); if (!nx || !nx.length) break; cur = nx.pop(); }
      if (L.length > 3) loops.push(L.map(([X, Y]) => [ox + X * R, oy + Y * R])); }
    return loops; }
  function rugSimplify(L) {
    const rdp = (P, eps) => { if (P.length < 3) return P; let md = 0, mi = 0; for (let i = 1; i < P.length - 1; i++) { const d = segD(P[i], P[0], P[P.length - 1]); if (d > md) { md = d; mi = i; } } return md > eps ? rdp(P.slice(0, mi + 1), eps).slice(0, -1).concat(rdp(P.slice(mi), eps)) : [P[0], P[P.length - 1]]; };
    let P = L; for (let it = 0; it < 3; it++) P = P.map((p, i) => { const a = P[(i - 1 + P.length) % P.length], b = P[(i + 1) % P.length]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4]; });
    let far = 0; P.forEach((p, i) => { if (len(sub(p, P[0])) > len(sub(P[far], P[0]))) far = i; });
    let Q = rdp(P.slice(0, far + 1), 0.04).slice(0, -1).concat(rdp(P.slice(far).concat([P[0]]), 0.04).slice(0, -1));
    for (let it = 0; it < 4; it++) { const out = [Q[0]]; for (let i = 1; i < Q.length; i++) if (len(sub(Q[i], out[out.length - 1])) >= 0.5) out.push(Q[i]); if (out.length > 3 && len(sub(out[0], out[out.length - 1])) < 0.5) out.pop(); Q = out; }
    return Q.map(rp); }
  function rugGroup(loops) { const L = loops.map(rugSimplify).filter(l => l.length > 2 && Math.abs(area(l)) > 0.3);
    const outers = [], holes = []; L.forEach(l => { const depth = L.filter(o => o !== l && Math.abs(area(o)) > Math.abs(area(l)) && inPoly(l[0], o)).length; (depth % 2 ? holes : outers).push(l); });
    return outers.filter(o => Math.abs(area(o)) >= 3).map(o => ({ poly: o, holes: holes.filter(h => inPoly(h[0], o) && !outers.some(o2 => o2 !== o && Math.abs(area(o2)) < Math.abs(area(o)) && inPoly(h[0], o2))) })); }
  // room: { poly, holes }; opts: cuts [{poly, pad} | {a, b, r} | {c, r}], keep (p => bool), mMin, round
  function rugShape(room, opts = {}) {
    const R = RUG.res, P = room.poly, H0 = room.holes || [], cuts = opts.cuts || [], mMin = opts.mMin || 0.3, Rr = opts.round || 1.2, keep = opts.keep || (() => true);
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), ox = Math.min(...xs) - 0.5, oy = Math.min(...ys) - 0.5, W = Math.ceil((Math.max(...xs) + 0.5 - ox) / R), Hh = Math.ceil((Math.max(...ys) + 0.5 - oy) / R), N = W * Hh;
    const inside = new Uint8Array(N), dWall = new Float32Array(N), cut = new Uint8Array(N); let floorCells = 0;
    const cutAt = p => cuts.some(c => c.poly ? (inPoly(p, c.poly) || (c.pad && c.poly.some((a, i) => segD(p, a, c.poly[(i + 1) % c.poly.length]) < c.pad))) : c.a ? segD(p, c.a, c.b) < c.r : len(sub(p, c.c)) < c.r);
    for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const p = [ox + (x + 0.5) * R, oy + (y + 0.5) * R], i = y * W + x;
      if (!inPoly(p, P) || H0.some(h => inPoly(p, h))) continue; inside[i] = 1; floorCells++;
      let d = 1e9; for (let k = 0; k < P.length; k++) d = Math.min(d, segD(p, P[k], P[(k + 1) % P.length]));
      let dh = 1e9; H0.forEach(h => { for (let k = 0; k < h.length; k++) dh = Math.min(dh, segD(p, h[k], h[(k + 1) % h.length])); });
      dWall[i] = Math.min(d, dh + (mMin - RUG.holeM)); if (cutAt(p) || !keep(p)) cut[i] = 1; }
    const shapeAt = m => { const A = new Uint8Array(N); for (let i = 0; i < N; i++) A[i] = inside[i] && !cut[i] && dWall[i] >= m ? 1 : 0;
      const e1 = rugEdt(A, W, Hh, 0), core = new Uint8Array(N); for (let i = 0; i < N; i++) core[i] = e1[i] * R > Rr ? 1 : 0;
      const d1 = rugEdt(core, W, Hh, 1), O = new Uint8Array(N); for (let i = 0; i < N; i++) O[i] = d1[i] * R <= Rr ? 1 : 0;
      const d2 = rugEdt(O, W, Hh, 1), Cl = new Uint8Array(N); for (let i = 0; i < N; i++) Cl[i] = d2[i] * R <= Rr * 0.6 ? 1 : 0;
      const e2 = rugEdt(Cl, W, Hh, 0), F = new Uint8Array(N); let n = 0; for (let i = 0; i < N; i++) { F[i] = (e2[i] * R > Rr * 0.6) && inside[i] && !cut[i] ? 1 : 0; n += F[i]; } return { F, n }; };
    let lo = mMin, hi = 2.5, best = shapeAt(lo); if (best.n / floorCells > RUG.target) for (let it = 0; it < 6; it++) { const mid = (lo + hi) / 2, s = shapeAt(mid); if (s.n / floorCells >= RUG.target) { lo = mid; best = s; } else hi = mid; }
    const F = best.F, E = rugEdt(F, W, Hh, 0), BW = RUG.border;
    const band = (a, b) => { const m = new Uint8Array(N); for (let i = 0; i < N; i++) { const d = E[i] * R; m[i] = F[i] && d > a && (b === null || d <= b) ? 1 : 0; } return rugGroup(rugLoops(m, W, Hh, ox, oy)); };
    const meds = [], taken = new Uint8Array(N), order = []; for (let i = 0; i < N; i++) if (F[i] && E[i] * R > BW + 0.9) order.push(i); order.sort((a, b) => E[b] - E[a] || a - b);
    for (const i of order) { if (taken[i]) continue; const r = Math.min(E[i] * R - BW - 0.5, meds.length ? 1.1 : 3.0); if (r < 0.45) continue; const cx = i % W, cy = (i - cx) / W; meds.push({ c: rp([ox + (cx + 0.5) * R, oy + (cy + 0.5) * R]), r: round(r) });
      const rad = 2 * r + 3.4, sup = Math.ceil(rad / R); for (let y = Math.max(0, cy - sup); y < Math.min(Hh, cy + sup); y++) for (let x = Math.max(0, cx - sup); x < Math.min(W, cx + sup); x++) if (Math.hypot(x - cx, y - cy) * R < rad) taken[y * W + x] = 1;
      if (meds.length >= 12) break; }
    if (opts.simple) return { margin: round(lo), cover: best.n / floorCells, area: best.n * R * R, outline: rugGroup(rugLoops(F, W, Hh, ox, oy)), meds: [] };   // v6.7: one piece per rug
    return { margin: round(lo), cover: best.n / floorCells, area: best.n * R * R, outline: rugGroup(rugLoops(F, W, Hh, ox, oy)), binding: band(0, 0.06), border: band(0.06, 0.06 + BW), guard: band(0.06 + BW * 0.3, 0.06 + BW * 0.42), field: band(0.06 + BW, null), inner: band(0.06 + BW + 0.45, 0.06 + BW + 0.6), meds }; }

  // ============================================================
  //  BUILD
  // ============================================================
  function build(def) {
    def = def || MAP;
    const errors = [], warnings = [];
    const sp = prepare(def);
    const byId = Object.fromEntries(sp.map(s => [s.id, s]));

    // the space under a point; with feet given, the one whose floor is closest. Outside counts as a space.
    // v6.7 decks: raised outdoor floors you can walk on (the station's platforms, ramps, concourse, footbridge and rooms). A solid deck
    // replaces the yard under it (you step or jump up onto it); a deck can hide others under it (a stair over a platform).
    const decks = [];
    const addDeck = d => { const s = { kind: 'deck', levels: [0], top: 99, solid: true, ...d }; if (s.slope) { const dd = sub(s.slope.to, s.slope.from); s.slope = { curve: 0, half: 1, ...s.slope, L: len(dd), u: norm(dd), n: perp(norm(dd)) }; } s.floor = s.slope ? Math.min(s.slope.h0, s.slope.h1) : s.floor; decks.push(s); return s; };
    const yardOk = p => inBound(p) && !sp.some(s => s.levels.includes(0) && !s.overYard && inPoly(p, s.poly)) && !decks.some(d => d.solid && inPoly(p, d.poly));
    const spaceAt = (p, feet) => {
      const hit = sp.filter(s => walkable(s) && inside(s, p));
      { const dk = decks.filter(d => inPoly(p, d.poly)), hidden = new Set(dk.flatMap(d => d.hides || [])); dk.forEach(d => { if (!hidden.has(d.id)) hit.push(d); }); }
      if (yardOk(p)) hit.push(YARD);
      if (!hit.length) return null;
      if (feet === undefined) return hit[0];
      // stand on the highest floor you can step onto; if none, the closest one
      const reach = hit.filter(s => floorAt(s, p) <= feet + 0.5);
      if (reach.length) return reach.sort((a, b) => floorAt(b, p) - floorAt(a, p))[0];
      return hit.sort((a, b) => Math.abs(floorAt(a, p) - feet) - Math.abs(floorAt(b, p) - feet))[0];
    };

    const pieces = [], plan = [], frames = [], colliders = [], shutters = [];
    const trimSegs = [], exterior = [], windowHoles = [], alcoveEdges = [], arches = [], blindInner = [];   // blindInner: outside-only windows on a wall onto the loggia   // full-height wall runs (for trim inside) and outer walls (for the facade)
    const adj = { OUT: new Set() }; sp.forEach(s => { adj[s.id] = new Set(); });
    const link = (a, b) => { adj[a].add(b); adj[b].add(a); };
    const doorCount = {}, doorsOf = {};

    LEVELS.forEach(LV => {
      const L = LV.id, band = LV.band;
      const lv = sp.filter(s => s.levels.includes(L));
      // 1. shared and exterior intervals on this level
      const intervals = [];
      lv.forEach((A, i) => {
        shapeEdges(A).forEach(([e0, e1]) => {
          const EL = len(sub(e1, e0));
          if (EL < 1e-6) return;
          const u = mul(sub(e1, e0), 1 / EL), cuts = [];
          lv.forEach((B, j) => {
            if (j === i) return;
            shapeEdges(B).forEach(([f0, f1]) => {
              if (Math.abs(cross(u, sub(f0, e0))) > 0.02 || Math.abs(cross(u, sub(f1, e0))) > 0.02) return;
              const t0 = dot(sub(f0, e0), u), t1 = dot(sub(f1, e0), u);
              const lo = Math.max(0, Math.min(t0, t1)), hi = Math.min(EL, Math.max(t0, t1));
              if (hi - lo > 0.02) cuts.push([lo, hi, j]);
            });
          });
          cuts.sort((p, q) => p[0] - q[0]);
          const at = k => add(e0, mul(u, k));
          let t = 0;
          cuts.forEach(([lo, hi, j]) => {
            if (lo > t + 0.02) intervals.push({ a: A, b: null, p0: at(t), p1: at(lo) });
            if (j > i && hi > t + 0.02) intervals.push({ a: A, b: lv[j], p0: at(Math.max(lo, t)), p1: at(hi) });
            t = Math.max(t, hi);
          });
          if (EL > t + 0.02) intervals.push({ a: A, b: null, p0: at(t), p1: at(EL) });
        });
      });
      intervals.forEach(iv => { iv.L = len(sub(iv.p1, iv.p0)); iv.u = mul(sub(iv.p1, iv.p0), 1 / iv.L); iv.openings = []; });

      // 2. doors on this level
      def.openings.filter(o => o.level === L).forEach(o => {
        const spec = OPENING[o.type], w = o.w || spec.w;
        const fits = iv => Math.abs(cross(iv.u, sub(o.at, iv.p0))) < 0.05 && dot(sub(o.at, iv.p0), iv.u) >= w / 2 - 0.02 && dot(sub(o.at, iv.p0), iv.u) <= iv.L - w / 2 + 0.02;
        const iv = intervals.find(iv => (o.outside ? !iv.b : !!iv.b) && fits(iv));
        if (!iv) { errors.push(`${o.type} at (${rp(o.at)}) on level ${L} is not on a ${o.outside ? 'outer' : 'shared'} wall wide enough for it`); return; }
        const A = iv.a, B = iv.b;
        if (B && A.kind === 'room' && B.kind === 'room' && !A.hub && !B.hub) errors.push(`door between two rooms (${A.name} / ${B.name}) is not allowed`);
        const c = dot(sub(o.at, iv.p0), iv.u);
        iv.openings.push({ ...o, w, s0: c - w / 2, s1: c + w / 2, dh: spec.h ? def[spec.h] : null });
        if (o.type === 'rose') return;   // a window, not a way through
        if (o.type !== 'shutter') link(A.id, B ? B.id : 'OUT');
        [A, B].forEach(x => { if (x && x.kind === 'room') { doorCount[x.id] = (doorCount[x.id] || 0) + 1; (doorsOf[x.id] = doorsOf[x.id] || []).push({ ...o, other: x === A ? (B ? B.id : 'OUT') : A.id }); } });
      });
      // 2b. windows (v6.1): real openings in the outer walls of rooms and halls on the ground and upper floors, and in room walls onto the
      //     loggias. At most 3 per room (the user's rule), placed tidily: a side room gets them evenly spaced on its longest wall; a space on the
      //     middle line (the Grand Hall, the upper hall, the Gallery) gets a matching pair on its front plus one on the middle line. Clear of doors.
      if (L === 0 || L === 1) {
        const roomy = x => x && x.kind !== 'stairs' && !x.open && !x.inRoom && !x.basin && x.id !== 'ENTRY' && !x.arcade, byHost = {};
        intervals.forEach(iv => {
          const A = iv.a, B = iv.b, host = !B ? (roomy(A) ? A : null) : A.arcade && roomy(B) && B.kind === 'room' ? B : B.arcade && roomy(A) && A.kind === 'room' ? A : null;
          if (!host || iv.L < 2.1) return;   // 2.1 m: a 1.5 m window with 0.3 m either side (bay fronts, short flank walls)
          iv.wins = []; (byHost[host.id] = byHost[host.id] || { host, walls: [] }).walls.push(iv);
        });
        // ww plans the spots (unchanged since v6.1); v6.4 windows are wider and taller where the wall allows (second-empire proportions)
        const ww = 1.5, wBig = L === 0 ? 2.6 : 2.4, z0 = L === 0 ? ZG + 1.0 : ZU + 1.0, h = L === 0 ? 4.2 : 4.0;
        Object.values(byHost).forEach(({ host, walls }) => {
          let budget = 3;
          const mid = iv => add(iv.p0, mul(iv.u, iv.L / 2));
          const outN = iv => { let n = perp(iv.u); if (inside(host, add(mid(iv), mul(n, 0.4)))) n = mul(n, -1); return n; };
          const clear = (iv, t) => t >= ww / 2 + 0.3 && t <= iv.L - ww / 2 - 0.3 && !iv.openings.some(o => t + ww / 2 + 1.0 > o.s0 && t - ww / 2 - 1.0 < o.s1) && !(iv.blocked || []).some(([a0, a1]) => t + ww / 2 + 1.0 > a0 && t - ww / 2 - 1.0 < a1) && !def.openings.some(o => o.level === L && len(sub(o.at, add(iv.p0, mul(iv.u, t)))) < (o.w || OPENING[o.type].w) / 2 + ww / 2 + 1.0);
          // blind = outside only (v6 fix): glass and surround on the facade, solid wall inside. The Cinema stays dark; the Discussion room's
          // outer side wall carries the projector screen
          const tryAdd = (iv, t0, blind) => {
            if (budget <= 0) return false;
            const t = [t0, t0 - 1.2, t0 + 1.2, t0 - 0.6, t0 + 0.6].find(t2 => clear(iv, t2)); if (t === undefined) return false;
            const fitsW = w2 => t >= w2 / 2 + 0.3 && t <= iv.L - w2 / 2 - 0.3 && !iv.openings.some(o => t + w2 / 2 + 0.8 > o.s0 && t - w2 / 2 - 0.8 < o.s1);
            const w = [wBig, 2.2, 1.9, 1.7, ww].find(fitsW) || ww; (iv.winW = iv.winW || {})[t] = w;
            if (blind) { (iv.blindWins = iv.blindWins || []).push(t); iv.blocked = (iv.blocked || []).concat([[t - w / 2, t + w / 2]]); if (iv.b) blindInner.push({ c: add(iv.p0, mul(iv.u, t)), u: iv.u, w, z0, z1: z0 + h, host: host.id, level: L }); }
            else iv.openings.push({ type: 'window', at: rp(add(iv.p0, mul(iv.u, t))), level: L, w, s0: t - w / 2, s1: t + w / 2, z0, dh: h, outside: !iv.b, host: host.id });
            iv.wins.push(t); budget--; return true;
          };
          const byLen = walls.slice().sort((p2, q2) => q2.L - p2.L);
          if (Math.abs(centroid(host.poly)[0] - 48) < 1.5) {
            const axis = byLen.filter(iv => Math.abs(mid(iv)[0] - 48) < 0.3);
            const pair = byLen.find(iv => mid(iv)[0] < 47.7 && outN(iv)[1] > 0.7 && byLen.some(w => Math.abs(mid(w)[0] - (96 - mid(iv)[0])) < 0.3 && Math.abs(mid(w)[1] - mid(iv)[1]) < 0.3));
            if (pair) { const twin = byLen.find(w => Math.abs(mid(w)[0] - (96 - mid(pair)[0])) < 0.3 && Math.abs(mid(w)[1] - mid(pair)[1]) < 0.3); tryAdd(pair, pair.L / 2); tryAdd(twin, twin.L / 2); if (axis[0]) tryAdd(axis[0], axis[0].L / 2); }
            else if (axis[0]) { const k = Math.min(3, Math.max(1, Math.floor((axis[0].L - 1) / 3.2))); for (let j = 0; j < k; j++) tryAdd(axis[0], axis[0].L * (j + 0.5) / k); }
          } else {
            // a wing room (v6 fix, user's rule): ONE window centred on its outer west/east wall, TWO on its north/south side, one each side of
            // the canted bay and mirrored about it (the north rooms' bay faces north, the south rooms' bay faces south), on both floors.
            // Where a flank is too short for a window (the upper south rooms' west/east flank), that window goes in the middle of the bay front.
            const north = centroid(host.poly)[1] < 28, west = centroid(host.poly)[0] < 48;
            const blindFor = iv => host.id === 'CIN' || ((host.id === 'DISC' || host.id === 'SEC') && Math.abs(iv.u[1]) > 0.9 && outN(iv)[0] < -0.7);   // walls behind the projector / camera screens
            const side = walls.filter(iv => Math.abs(iv.u[1]) > 0.9 && (west ? outN(iv)[0] < -0.7 : outN(iv)[0] > 0.7)).sort((p2, q2) => q2.L - p2.L)[0];
            const horiz = walls.filter(iv => Math.abs(iv.u[0]) > 0.9 && (north ? outN(iv)[1] < -0.7 : outN(iv)[1] > 0.7));
            const bay = horiz.slice().sort((p2, q2) => north ? mid(p2)[1] - mid(q2)[1] : mid(q2)[1] - mid(p2)[1])[0];
            // centred on the room's whole outer side, counting parts of it that face the garage ramp (so it matches its mirror twin)
            const lineMid = iv => { const same = intervals.filter(j => (j.a === host || j.b === host) && (!j.b || j.a.outdoor || j.b.outdoor) && Math.abs(cross(j.u, iv.u)) < 0.01 && Math.abs(cross(iv.u, sub(j.p0, iv.p0))) < 0.05);
              const ts = same.flatMap(j => [dot(sub(j.p0, iv.p0), iv.u), dot(sub(j.p1, iv.p0), iv.u)]); return ts.length ? (Math.min(...ts) + Math.max(...ts)) / 2 : iv.L / 2; };
            if (side) tryAdd(side, lineMid(side), blindFor(side));
            if (bay) {
              const bx = mid(bay)[0], flat = horiz.filter(iv => iv !== bay && Math.abs(mid(iv)[1] - mid(bay)[1]) > 0.5);
              const l = flat.filter(iv => mid(iv)[0] < bx).sort((p2, q2) => q2.L - p2.L)[0], r = flat.filter(iv => mid(iv)[0] > bx).sort((p2, q2) => q2.L - p2.L)[0];
              const fits = iv => iv && iv.L >= ww + 0.6;
              const tAt = (iv, x) => (x - iv.p0[0]) / iv.u[0];
              if (fits(l) && fits(r)) { const d = Math.min(bx - mid(l)[0], mid(r)[0] - bx); tryAdd(l, tAt(l, bx - d), blindFor(l)); tryAdd(r, tAt(r, bx + d), blindFor(r)); }
              else { [l, r].filter(fits).forEach(iv => tryAdd(iv, iv.L / 2, blindFor(iv))); tryAdd(bay, bay.L / 2, blindFor(bay)); }
            }
          }
        });
      }

      // 3. walls, railings, door frames
      const P = (iv, s) => add(iv.p0, mul(iv.u, s));
      let lo = band[0];   // lowest wall point on this level; the ground level may reach down to the yard where no basement space shares the wall
      const wt = x => x.wallTop ?? x.top;
      const push = (iv, s0, s1, z0, z1, type, ext0, ext1, mat) => {
        z0 = Math.max(z0, lo); z1 = Math.min(z1, band[1]);
        if (s1 - s0 < 0.01 || z1 - z0 < 0.01) return;
        const piece = { p0: P(iv, s0), p1: P(iv, s1), z0, z1, type, ext0, ext1, level: L, ...(mat ? { mat } : {}) };
        pieces.push(piece);
        if (z1 - z0 >= 0.15) colliders.push({ a: piece.p0, b: piece.p1, r: T / 2, z0, z1 });   // thin slivers at a level edge are steps, not walls
      };
      // a railing; jump = a waist-high balustrade (collider 1.0 m) that a player can jump over
      const rail = (iv, s0, s1, base, jump) => {
        const z0 = base + (jump ? 0.97 : 1.0);
        if (z0 < band[0] - 0.5 || z0 > band[1]) return;
        pieces.push({ p0: P(iv, s0), p1: P(iv, s1), z0, z1: z0 + 0.08, type: 'rail', level: L, balustrade: !!jump });
        colliders.push({ a: P(iv, s0), b: P(iv, s1), r: 0.06, z0: base, z1: base + (jump ? 1.0 : 1.08), rail: true });
      };
      const onVoid = (A, iv) => A.voidPoly && edges(A.voidPoly).some(([a, b]) => segD(iv.p0, a, b) < 0.03 && segD(iv.p1, a, b) < 0.03);
      const each1m = (iv, fn) => { const n = Math.max(1, Math.ceil(iv.L / 1)); for (let k = 0; k < n; k++) { const s0 = iv.L * k / n, s1 = iv.L * (k + 1) / n; fn(s0, s1, P(iv, (s0 + s1) / 2)); } };
      // the loggia arcade (v6.1): stone piers about every 3.6 m, a jumpable balustrade between them, stepped arch heads, a spandrel wall to the cornice
      const arcade = (iv, A) => {
        const f = A.floor, top = wt(A), n = Math.max(1, Math.round(iv.L / 3.6)), pw = 0.7;
        exterior.push({ p0: iv.p0, p1: iv.p1, u: iv.u, L: iv.L, A, level: L, arcade: true, wins: [], piers: n, pw });
        push(iv, 0, iv.L, f - 0.2, f, 'wall', true, true);
        for (let k = 0; k <= n; k++) { const t = iv.L * k / n; push(iv, Math.max(0, t - pw / 2), Math.min(iv.L, t + pw / 2), f, top, 'wall', k === 0, k === n); }
        for (let k = 0; k < n; k++) {
          const s0 = iv.L * k / n + pw / 2, s1 = iv.L * (k + 1) / n - pw / 2;
          if (s1 - s0 < 0.6) { push(iv, s0, s1, f, top, 'wall', false, false); continue; }
          rail(iv, s0, s1, f, true);
          const half = (s1 - s0) / 2;
          [[3.5, 3.8, 0.25], [3.8, 4.1, 0.55], [4.1, 4.4, 0.95]].forEach(([z0, z1, inset]) => { push(iv, s0, s0 + Math.min(inset, half), f + z0, f + z1, 'wall', false, false); push(iv, s1 - Math.min(inset, half), s1, f + z0, f + z1, 'wall', false, false); });
          push(iv, s0, s1, f + 4.4, top, 'wall', false, false);
          arches.push({ a: P(iv, s0), b: P(iv, s1), z: f + 4.4, level: L, u: iv.u });
        }
        plan.push({ p0: iv.p0, p1: iv.p1, type: 'rail', level: L });
      };
      // a wall with door holes cut into it
      const wallWithDoors = (iv, lowest, highest, A, B) => {
        const ops = iv.openings.slice().sort((p, q) => p.s0 - q.s0);
        let s = 0;
        ops.forEach(o => {
          const base = Math.max(floorAt(A, o.at), B ? floorAt(B, o.at) : 0);
          const bottom = o.outside ? Math.min(lowest, base - 0.2) : lowest;
          push(iv, s, o.s0, bottom, highest, 'wall', s === 0, false);
          if (s < o.s0) { plan.push({ p0: P(iv, s), p1: P(iv, o.s0), type: 'wall', level: L }); trimSegs.push({ a: P(iv, s), b: P(iv, o.s0), A, B, L }); }
          if (o.type === 'window') {
            // a real window hole: wall below the sill and above the head
            push(iv, o.s0, o.s1, lowest, o.z0, 'wall', false, false); push(iv, o.s0, o.s1, o.z0 + o.dh, highest, 'wall', false, false);
            windowHoles.push({ type: 'window', c: P(iv, (o.s0 + o.s1) / 2), u: iv.u, w: o.w, z0: o.z0, z1: o.z0 + o.dh, level: L, A, B, outside: o.outside, host: o.host });
            plan.push({ p0: P(iv, o.s0), p1: P(iv, o.s1), type: 'window', level: L });
            s = o.s1; return;
          }
          const sill = o.sill || 0;
          push(iv, o.s0, o.s1, bottom, base + sill, 'wall', false, false);
          if (o.dh) {
            push(iv, o.s0, o.s1, base + sill + o.dh, highest, 'wall', false, false);
            if (!sill) frames.push({ p0: P(iv, o.s0), p1: P(iv, o.s1), u: iv.u, base, dh: o.dh, w: o.w, level: L, shutter: o.type === 'shutter' });
            else windowHoles.push({ type: o.type, c: P(iv, (o.s0 + o.s1) / 2), u: iv.u, w: o.w, z0: base + sill, z1: base + sill + o.dh, level: L, A, B });
          }
          if (o.type === 'shutter') {
            // half closed: the shutter comes down to 1 m above the floor, so nobody can get through
            shutters.push({ p0: P(iv, o.s0), p1: P(iv, o.s1), z0: base + 1.0, z1: base + o.dh, level: L });
            colliders.push({ a: P(iv, o.s0), b: P(iv, o.s1), r: 0.15, z0: base, z1: base + o.dh });
          }
          plan.push({ p0: P(iv, o.s0), p1: P(iv, o.s1), type: o.sill ? 'wall' : o.type === 'shutter' ? 'shutter' : o.type === 'gap' ? 'gap' : 'door', level: L });
          s = o.s1;
        });
        push(iv, s, iv.L, lowest, highest, 'wall', s === 0, true);
        if (s < iv.L) { plan.push({ p0: P(iv, s), p1: iv.p1, type: 'wall', level: L }); trimSegs.push({ a: P(iv, s), b: iv.p1, A, B, L }); }
      };

      intervals.forEach(iv => {
        const A = iv.a, B = iv.b;
        lo = L === 0 && ![A, B].some(x => x && x.levels.includes(-1)) ? -1 : band[0];
        const fl = s => [floorAt(s, iv.p0), floorAt(s, iv.p1)];
        // the pool basin and its steps get their own walls (below); the steps join the deck at the top
        if ([A, B].some(x => x && (x.basin || x.basinStep))) {
          if (!B && A.basinStep) each1m(iv, (s0, s1, m) => push(iv, s0, s1, BASIN - 0.4, floorAt(A, m), 'wall', false, false));
          plan.push({ p0: iv.p0, p1: iv.p1, type: 'open', level: L });
          return;
        }
        if (!B && A.open === 'steps') {
          // low outdoor steps: a solid stone cheek under the treads, open above
          each1m(iv, (s0, s1, m) => { const f = floorAt(A, m); if (f > 0.05) push(iv, s0, s1, -0.3, f, 'wall', false, false, 'facade'); });   // v6.4: granite cheeks
          plan.push({ p0: iv.p0, p1: iv.p1, type: 'open', level: L });
          return;
        }
        if (!B) {
          if (A.inRoom) {
            // stairs inside a room: a solid side down to the room floor, a railing on top where it is raised
            let anyRail = false, k = 0;
            each1m(iv, (s0, s1, m) => {
              const f = floorAt(A, m), base = floorAt(A.room, m);
              // walk-in alcove under the high part of a flight: only a stringer band, open below (arches are added later)
              if (A.alcove && f - base > ALCOVE_H + 0.4) { push(iv, s0, s1, f - 0.9, f, 'wall', false, false); alcoveEdges.push({ a: P(iv, s0), b: P(iv, s1), f, base, A, k: k++, iv }); }
              else push(iv, s0, s1, base - 0.2, f, 'wall', false, false);
              if (f - base > 0.35) { rail(iv, s0, s1, f); anyRail = true; }
            });
            plan.push({ p0: iv.p0, p1: iv.p1, type: anyRail ? 'rail' : 'open', level: L });
            return;
          }
          if (A.arcade) { arcade(iv, A); return; }
          if (onVoid(A, iv)) {
            // the balustrade round the opening: it follows the curve and stops at each pillar
            const n = Math.max(1, Math.ceil(iv.L / 0.25)); let r0 = null;
            for (let k = 0; k <= n; k++) {
              const t = iv.L * k / n, keep = k < n && !VOID_PILLARS.some(q => len(sub(q, P(iv, t + iv.L / n / 2))) < 0.75);
              if (keep && r0 === null) r0 = t;
              if (!keep && r0 !== null) { rail(iv, r0, t, floorAt(A, P(iv, (r0 + t) / 2)), true); r0 = null; }
            }
            plan.push({ p0: iv.p0, p1: iv.p1, type: 'rail', level: L });
            return;
          }
          if (A.open === 'rail') {
            let any = false;
            each1m(iv, (s0, s1, m) => {
              const f = floorAt(A, m);
              if (A.outdoor && Math.abs(f) < 0.4) return; // the low end opens onto the yard
              rail(iv, s0, s1, f, onVoid(A, iv)); any = true;
            });
            plan.push({ p0: iv.p0, p1: iv.p1, type: any ? 'rail' : 'open', level: L });
            return;
          }
          if (A.open === 'cut') {
            let any = false;
            each1m(iv, (s0, s1, m) => { const f = floorAt(A, m); if (f > -0.4) return; push(iv, s0, s1, f - 0.2, 0.8, 'wall', false, false, 'facade'); any = true; });   // v6.4: granite, like the house
            plan.push({ p0: iv.p0, p1: iv.p1, type: any ? 'wall' : 'open', level: L });
            return;
          }
          const lowA = (A.slope ? Math.min(A.slope.h0, A.slope.h1, ...fl(A)) : Math.min(...fl(A))) - 0.2;   // a sloped room's walls reach its lowest floor
          exterior.push({ p0: iv.p0, p1: iv.p1, u: iv.u, L: iv.L, A, level: L, stairs: A.kind === 'stairs', wins: iv.wins || [], blindWins: iv.blindWins || [], winW: iv.winW || {},
            ops: iv.openings.filter(o => o.type !== 'window').map(o => ({ s0: o.s0, s1: o.s1, type: o.type, bot: floorAt(A, o.at) + (o.sill || 0), top: floorAt(A, o.at) + (o.sill || 0) + (o.dh || 3) })) });
          wallWithDoors(iv, lowA, A.sideTop ?? wt(A), A, null);
          return;
        }
        const lowest = Math.min(...fl(A), ...fl(B)) - 0.2, highest = Math.max(wt(A), wt(B));
        const sealed = (A.sealedFrom || []).includes(B.id) || (B.sealedFrom || []).includes(A.id);
        const openTo = A.openTo === B.id || B.openTo === A.id;
        const openPair = (flowKind(A) && flowKind(B) && !sealed) || A.inRoom === B.id || B.inRoom === A.id || (A.inRoom && A.inRoom === B.inRoom) || openTo;
        if (openPair) {
          let linked = false, anyRail = false;
          each1m(iv, (s0, s1, m) => {
            const fa = floorAt(A, m), fb = floorAt(B, m), base = Math.max(fa, fb), passTop = Math.min(wt(A), wt(B));
            push(iv, s0, s1, lowest, base, 'wall', false, false);
            if (!(A.inRoom || B.inRoom || openTo)) push(iv, s0, s1, passTop, highest, 'wall', false, false);
            if (Math.abs(fa - fb) > 0.35) { rail(iv, s0, s1, base); anyRail = true; }
            else linked = true;
          });
          if (linked) link(A.id, B.id);
          plan.push({ p0: iv.p0, p1: iv.p1, type: anyRail ? 'rail' : 'open', level: L });
          return;
        }
        // a wall between the house and an outdoor space (the garage ramp and stair trenches, the back and porch steps) is an outer wall for the facade
        if ((L === 0 || L === 1) && !!A.outdoor !== !!B.outdoor) { const In = A.outdoor ? B : A;
          exterior.push({ p0: iv.p0, p1: iv.p1, u: iv.u, L: iv.L, A: In, level: L, stairs: In.kind === 'stairs', wins: [], blindWins: [], winW: {},
            ops: iv.openings.filter(o => o.type !== 'window').map(o => ({ s0: o.s0, s1: o.s1, type: o.type, bot: floorAt(In, o.at) + (o.sill || 0), top: floorAt(In, o.at) + (o.sill || 0) + (o.dh || 3) })) }); }
        wallWithDoors(iv, lowest, highest, A, B);
      });

      // overlap check on this level (stairs inside a room are furniture of that room)
      const solid = lv.filter(s => !s.inRoom);
      const xs = solid.flatMap(s => s.poly.map(p => p[0])), ys = solid.flatMap(s => s.poly.map(p => p[1]));
      outer: for (let y = Math.min(...ys) + 0.25; y < Math.max(...ys); y += 0.5) for (let x = Math.min(...xs) + 0.25; x < Math.max(...xs); x += 0.5) {
        const hit = solid.filter(s => inside(s, [x, y]));
        if (hit.length > 1) { errors.push(`level ${L}: overlap at (${x}, ${y}): ${hit.map(s => s.id).join(', ')}`); break outer; }
      }
    });
    (def.extraWalls || []).forEach(w => {
      const piece = { p0: w.a, p1: w.b, z0: w.z0, z1: w.z1, type: 'wall', ext0: true, ext1: true, level: w.level };
      pieces.push(piece); colliders.push({ a: w.a, b: w.b, r: T / 2, z0: w.z0, z1: w.z1 });
      plan.push({ p0: w.a, p1: w.b, type: 'wall', level: w.level });
    });

    // 4. meshes
    const meshes = [];
    const slabs = [];   // v6.7: declared early, the station's curved platforms and the rugs add slabs too
    const yawOf = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    const M = (shape, name, folder, pos, size, yaw, mat, level, opts) => meshes.push({ shape, name, folder, pos: pos.map(round), size: size.map(round), yaw: round(yaw || 0), mat, level, ...(opts || {}) });
    pieces.forEach((p, i) => {
      const u = norm(sub(p.p1, p.p0));
      const a = p.ext0 ? sub(p.p0, mul(u, T / 2)) : p.p0, b = p.ext1 ? add(p.p1, mul(u, T / 2)) : p.p1;
      const c = lerp(a, b, 0.5), Lp = len(sub(b, a));
      M('cube', `${p.type === 'rail' ? 'Rail' : 'Wall'}_${i}`, p.type === 'wall' ? 'Walls' : 'Railings',
        [c[0], c[1], (p.z0 + p.z1) / 2], [Lp, p.type === 'rail' ? 0.08 : T, p.z1 - p.z0], yawOf(a, b), p.type === 'rail' ? 'rail' : p.mat || 'wall', p.level);
      if (p.type === 'rail') M('cube', `RailPost_${i}`, 'Railings', [a[0], a[1], p.z0 - 0.46], [0.06, 0.06, 1.0], 0, 'rail', p.level);
    });
    // ============================================================
    //  RAISED DETAIL, STAIRS, DOORS, FURNITURE, FACADE, GROUNDS (v5)
    //  Every part is built from real boxes, disks and cones, so textures in Unreal read with depth.
    //  morph: true = a small prop a survivor can turn into (Unreal tag MorphableProp).
    // ============================================================
    const P3 = (room, at) => [at[0], at[1], room === 'OUT' ? 0 : floorAt(byId[room], at)];
    const C = (at, r, z0, z1) => colliders.push({ a: [at[0], at[1]], b: [at[0], at[1]], r, z0, z1 });
    const box = (name, folder, at, z, size, yaw, mat, lv, col, opts) => { M('cube', name, folder, [at[0], at[1], z + size[2] / 2], size, yaw, mat, lv, opts); if (col) C(at, col, z, z + size[2]); };
    const cyl = (name, folder, at, z, d, h, mat, lv, col, opts) => { M('cylinder', name, folder, [at[0], at[1], z + h / 2], [d, d, h], 0, mat, lv, opts); if (col) C(at, col, z, z + h); };
    const cone = (name, folder, at, z, d, h, mat, lv, opts) => M('cone', name, folder, [at[0], at[1], z + h / 2], [d, d, h], 0, mat, lv, opts);
    const ball = (name, folder, at, z, d, mat, lv, opts) => M('sphere', name, folder, [at[0], at[1], z + d / 2], [d, d, d], 0, mat, lv, opts);
    const lvOf = id => id === 'OUT' ? 0 : byId[id].levels[0];
    const MORPH = { morph: true };
    // v6.5 statue sockets (the user's pick): pedestals and niches stay in the model; each figure is a swappable placeholder in its own
    // Swap/Statues folder, and a socket says where a real (Fab) statue stands: its bottom centre, its turn and the biggest size that fits
    const statueSockets = [], sockN = {}, candleLights = [];
    const toSwap = (from, sock) => { for (let i = from; i < meshes.length; i++) { meshes[i].folder = 'Swap/Statues'; meshes[i].swap = 'statue'; }
      const k = sock.area; sockN[k] = (sockN[k] || 0) + 1; statueSockets.push({ name: `StatueSocket_${k}_${String(sockN[k]).padStart(2, '0')}`, kind: 'statue', at: sock.at.map(round), yaw: round(sock.yaw || 0), ...(sock.facing !== undefined ? { facing: round(sock.facing) } : {}), maxBounds: sock.maxBounds, level: sock.level }); };
    // icicles: thin cones hanging tip-down (pitch 180) under an edge, in uneven lengths
    let iceN = 0;
    const icicle = (name, folder, p, z, lv) => { const k = iceN++, h = 0.22 + ((k * 37) % 9) * 0.06, d = 0.07 + ((k * 13) % 4) * 0.015; M('cone', `${name}_${k}`, folder, [p[0], p[1], z - h / 2], [d, d, h], 0, 'ice', lv, { pitch: 180, sides: 5 }); };
    const icicleRow = (name, folder, a, b, z, lv, step) => { const L = len(sub(b, a)), n = Math.max(2, Math.floor(L / step)); for (let k = 0; k <= n; k++) if ((k * 7) % 5 !== 0) icicle(name, folder, lerp(a, b, k / n), z, lv); };
    const icicleRing = (name, folder, c, r, z, lv, n) => { for (let k = 0; k < n; k++) if ((k * 3) % 4 !== 0) { const t = 2 * Math.PI * k / n; icicle(name, folder, [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)], z, lv); } };
    const rot = (v, yaw) => { const a = yaw * Math.PI / 180; return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)]; };
    // a box running along a wall face: a..b on the wall line, n points into the space, off = distance of the face from the line
    const strip = (name, folder, a, b, n, off, z0, z1, depth, mat, lv, opts) => {
      const Ls = len(sub(b, a)); if (Ls < 0.25 || z1 - z0 < 0.01) return;
      const c = add(lerp(a, b, 0.5), mul(n, off + depth / 2));
      M('cube', name, folder, [c[0], c[1], (z0 + z1) / 2], [Ls, depth, z1 - z0], yawOf(a, b), mat, lv, opts);
    };
    const into = (seg, S) => { const u = norm(sub(seg.b, seg.a)), n = perp(u), m = lerp(seg.a, seg.b, 0.5); return inside(S, add(m, mul(n, 0.4))) ? n : mul(n, -1); };

    // ---------- door frames, casings, thresholds ----------
    frames.forEach((f, i) => {
      const c = lerp(f.p0, f.p1, 0.5), yaw = yawOf(f.p0, f.p1), F = T + 0.06;
      M('cube', `DoorFrame_${i}_Top`, 'DoorFrames', [c[0], c[1], f.base + f.dh + 0.06], [f.w + 0.24, F, 0.12], yaw, 'frame', f.level);
      [-1, 1].forEach(sg => {
        const q = add(c, mul(f.u, sg * (f.w / 2 + 0.06)));
        M('cube', `DoorFrame_${i}_Post${sg > 0 ? 'R' : 'L'}`, 'DoorFrames', [q[0], q[1], f.base + f.dh / 2], [0.12, F, f.dh], yaw, 'frame', f.level);
        if (f.shutter) return;
        const k = add(c, mul(f.u, sg * (f.w / 2 + 0.26)));   // architrave: a wide casing standing 5 cm proud of both wall faces
        M('cube', `DoorCasing_${i}_${sg > 0 ? 'R' : 'L'}`, 'DoorFrames', [k[0], k[1], f.base + (f.dh + 0.3) / 2], [0.28, T + 0.1, f.dh + 0.3], yaw, 'darkwood', f.level);
      });
      if (f.shutter) return;
      M('cube', `DoorCasing_${i}_Head`, 'DoorFrames', [c[0], c[1], f.base + f.dh + 0.3], [f.w + 0.84, T + 0.1, 0.3], yaw, 'darkwood', f.level);
      M('cube', `DoorCap_${i}`, 'DoorFrames', [c[0], c[1], f.base + f.dh + 0.52], [f.w + 1.1, T + 0.24, 0.14], yaw, 'darkwood', f.level);
      M('cube', `DoorThreshold_${i}`, 'DoorFrames', [c[0], c[1], f.base + 0.012], [f.w, T + 0.3, 0.024], yaw, 'stone', f.level);
    });
    shutters.forEach((s, i) => { const c = lerp(s.p0, s.p1, 0.5); M('cube', `Shutter_${i}`, 'Garage', [c[0], c[1], (s.z0 + s.z1) / 2], [len(sub(s.p1, s.p0)), 0.12, s.z1 - s.z0], yawOf(s.p0, s.p1), 'shutter', s.level); });

    // ---------- railings: a baluster between posts; balustrades (balcony, terrace parapet) get dense balusters, a coping and a base ----------
    pieces.forEach((p, i) => {
      if (p.type !== 'rail') return;
      const base = p.z0 - (p.balustrade ? 0.97 : 1.0), Lr = len(sub(p.p1, p.p0)), parapet = p.level === 2 && Math.abs(base - ZT) < 0.05;
      if (p.balustrade || parapet) {
        const n = Math.max(1, Math.round(Lr / 0.3));
        for (let k = 0; k < n; k++) { const q = lerp(p.p0, p.p1, (k + 0.5) / n); cyl(`Baluster_${i}_${k}`, 'Railings', q, base + 0.12, 0.13, p.z0 - base - 0.12, 'rail', p.level, 0, { sides: 8 }); }
        const c = lerp(p.p0, p.p1, 0.5), yaw = yawOf(p.p0, p.p1);
        M('cube', `Coping_${i}`, 'Railings', [c[0], c[1], p.z0 + 0.06], [Lr + 0.02, 0.3, 0.12], yaw, 'stone', p.level);
        M('cube', `RailBase_${i}`, 'Railings', [c[0], c[1], base + 0.06], [Lr + 0.02, 0.3, 0.12], yaw, 'stone', p.level);
      } else { const q = lerp(p.p0, p.p1, 0.5); cyl(`Baluster_${i}`, 'Railings', q, base, 0.05, 1.0, 'rail', p.level, 0, { sides: 6 }); }
    });

    // ---------- stairs: steps with a nosing lip, a stepped stringer on each side, newel posts with ball caps ----------
    const RUNNER = new Set(['SDW', 'SDE', 'SUW', 'SUE', 'TSW', 'TSE']);
    sp.filter(s => s.kind === 'stairs').forEach(s => {
      const rise = Math.abs(s.h1 - s.h0), N = Math.ceil(rise / 0.2 - 1e-9), lo = s.inRoom ? s.room.floor - 0.2 : s.open === 'rail' ? null : Math.min(s.h0, s.h1) - 0.2;
      const lv = s.levels[0], mat = s.outdoor || s.basinStep ? 'stone' : 'stair', SW = s.width - 2 * (s.stepInset || 0);   // stepInset: steps stop short of the tower walls (v6.5: and the side boards 3 cm off them)
      if (!N) return;
      s.riser = rise / N;
      for (let k = 0; k < N; k++) {
        const f = pathFrame(s, s.L * (k + 0.5) / N), c = f.p, yaw = Math.atan2(f.t[1], f.t[0]) * 180 / Math.PI, run = s.L / N * (s.path ? 1.35 : 1);
        const topZ = s.h0 + (s.h1 - s.h0) * ((s.h1 > s.h0 ? k + 1 : k) / N);
        const b = lo === null ? topZ - 0.35 : s.alcove && topZ - 0.4 - s.room.floor > ALCOVE_H ? topZ - 0.4 : lo;   // a slab over the alcove
        M('cube', `${s.id}_Step${k}`, 'Stairs', [c[0], c[1], (b + topZ) / 2], [run + 0.01, SW, topZ - b], yaw, mat, lv);
        if (RUNNER.has(s.id)) {
          // red velvet runner down the middle of every step, a brass rod at the back of each tread
          M('cube', `${s.id}_Runner${k}`, 'Stairs/Runners', [c[0], c[1], topZ + 0.01], [run + 0.02, SW * 0.6, 0.02], yaw, 'velvet', lv);
          const back = add(c, mul(f.t, (s.h1 > s.h0 ? 1 : -1) * (s.L / N) / 2 - (s.h1 > s.h0 ? 0.05 : -0.05)));
          M('cube', `${s.id}_Rod${k}`, 'Stairs/Runners', [back[0], back[1], topZ + 0.03], [0.04, SW * 0.64, 0.04], yaw, 'brass', lv);
        }
        // the nosing sits on the front (downhill) edge of each tread
        const down = s.h1 > s.h0 ? -1 : 1, nz = add(c, mul(f.t, down * (s.L / N) / 2));
        M('cube', `${s.id}_Nosing${k}`, 'Stairs', [nz[0], nz[1], topZ - 0.02], [0.08, SW + 0.04, 0.05], yaw, 'stone', lv);
        if (!s.outdoor && !s.basinStep) [-1, 1].forEach(sg => { const q = add(c, mul(f.n, sg * (SW / 2 + 0.05 - (s.stepInset ? 0.03 : 0)))); M('cube', `${s.id}_Stringer${k}_${sg > 0 ? 'R' : 'L'}`, 'Stairs', [q[0], q[1], topZ - 0.1], [run + 0.02, 0.1, 0.4], yaw, 'darkwood', lv); });
      }
      if (s.inRoom === 'HALL' || s.openTo === 'HALL') [0, s.L].forEach((d, e) => [-1, 1].forEach(sg => {
        const f = pathFrame(s, Math.min(Math.max(d, 0.05), s.L - 0.05)), q = add(f.p, mul(f.n, sg * (s.width / 2 - 0.05))), z = floorAt(s, f.p);
        box(`${s.id}_Newel${e}${sg > 0 ? 'R' : 'L'}`, 'Stairs', q, z, [0.3, 0.3, 1.25], 0, 'darkwood', lv, 0.2);
        ball(`${s.id}_NewelCap${e}${sg > 0 ? 'R' : 'L'}`, 'Stairs', q, z + 1.25, 0.3, 'darkwood', lv);
      }));
      if (s.gate) {
        // an iron bar gate you can see through: posts, a top rail with spear tips, two leaves hinged at the posts (the endgame gate)
        const g = s.gate, GW = SW, z = s.h0 + (s.h1 - s.h0) * (len(sub(g, s.from)) / s.L);
        [-1, 1].forEach(sg => {
          box(`${s.id}_GatePost${sg > 0 ? 'R' : 'L'}`, 'Gates', [g[0] + sg * (GW / 2 - 0.08), g[1]], z, [0.16, 0.16, 3.0], 0, 'iron', lv, 0.08); ball(`${s.id}_GatePostCap${sg > 0 ? 'R' : 'L'}`, 'Gates', [g[0] + sg * (GW / 2 - 0.08), g[1]], z + 3.0, 0.2, 'iron', lv);
          // a folding (scissor) gate: 4 panels per leaf, stood folded in a zigzag against the post on the passage side of the gate line,
          // so the stair stays open; in Unreal the leaf unfolds across the stair when the gate must close
          const hinge = [g[0] + sg * (GW / 2 - 0.16), g[1]], pw = (GW / 2 - 0.2) / 4;
          for (let k = 0; k < 4; k++) {
            const c2 = [hinge[0] - sg * (0.04 + k * 0.07), g[1] - pw / 2 * Math.cos(12 * Math.PI / 180) - 0.02];
            M('cube', `${s.id}_Gate${sg > 0 ? 'R' : 'L'}${k}`, 'Gates', [c2[0], c2[1], z + 1.3], [pw, 0.035, 2.4], 90 + (k % 2 ? 12 : -12), 'grille', lv, { movable: 'gate', hinge: [round(hinge[0]), round(hinge[1]), round(z + 0.1)], fold: k });
          }
        });
        box(`${s.id}_GateTop`, 'Gates', g, z + 2.65, [GW - 0.2, 0.08, 0.08], 0, 'iron', lv);
        for (let t = -GW / 2 + 0.3; t < GW / 2 - 0.2; t += 0.3) cone(`${s.id}_GateSpear${round(t)}`, 'Gates', [g[0] + t, g[1]], z + 2.69, 0.07, 0.2, 'iron', lv, { sides: 4 });
      }
    });

    // ---------- columns and pillars: stepped plinth, two base disks, shaft, two capital disks, abacus ----------
    const column = (name, folder, at, z0, z1, d, lv, mat) => {
      const m = mat || 'marble', h = z1 - z0, p = d + 0.4;
      box(`${name}_Plinth`, folder, at, z0, [p, p, 0.3], 0, m, lv);
      cyl(`${name}_Base1`, folder, at, z0 + 0.3, d + 0.25, 0.12, m, lv);
      cyl(`${name}_Base2`, folder, at, z0 + 0.42, d + 0.12, 0.1, m, lv);
      cyl(`${name}_Shaft`, folder, at, z0 + 0.52, d, h - 1.04, m, lv);
      cyl(`${name}_Cap1`, folder, at, z1 - 0.52, d + 0.12, 0.12, m, lv);
      cyl(`${name}_Cap2`, folder, at, z1 - 0.4, d + 0.25, 0.12, m, lv);
      box(`${name}_Abacus`, folder, at, z1 - 0.28, [p, p, 0.28], 0, m, lv);
      C(at, p / 2, z0, z1);
    };
    // balcony: 12 pillars on the opening's edge line (one on each corner curve), columns below where the hall floor is solid, deep beams under the edge
    const PILLARS = VOID_PILLARS;
    PILLARS.forEach((p, i) => column(`Balcony_Pillar${i}`, 'Balcony', p, ZU, ZU + HR, 0.7, 1));
    PILLARS.forEach((p, i) => { const s2 = spaceAt(p, ZG); if (s2 && s2.id === 'HALL') column(`Hall_Column${i}`, 'Balcony', p, ZG, ZU - 0.2, 0.7, 0); });
    edges(VOID).forEach(([a, b], i) => { if (len(sub(b, a)) < 0.3) return; const n = perp(norm(sub(b, a))), c = lerp(a, b, 0.5), q = inPoly(add(c, mul(n, 0.4)), VOID) ? mul(n, -0.3) : mul(n, 0.3); M('cube', `Balcony_Beam${i}`, 'Balcony', [c[0] + q[0], c[1] + q[1], ZU - 0.5], [len(sub(b, a)) + 0.3, 0.6, 0.6], yawOf(a, b), 'plaster', 0); });
    // the chandelier hangs from the upper ceiling into the middle of the opening: three tiers, the widest at the bottom, candles on every tier,
    // crystal drops under each ring; its bottom stays 6 m above the hall floor
    {
      const c = [48, 24], bot = ZG + 6, F1 = 'Props/Hall';
      [[4.2, 0, 14], [3.0, 1.1, 10], [1.8, 2.1, 6]].forEach(([d, h, n], k) => {
        cyl(k ? `Chandelier_Tier${k + 1}` : 'Chandelier_Ring', F1, c, bot + h, d, 0.22, 'gold', 0);
        cyl(`Chandelier_Band${k}`, F1, c, bot + h + 0.22, d - 0.3, 0.06, 'brass', 0);
        for (let j = 0; j < n; j++) {
          const a = 2 * Math.PI * (j + k * 0.5) / n, q = [c[0] + Math.cos(a) * (d / 2 - 0.1), c[1] + Math.sin(a) * (d / 2 - 0.1)], qd = [c[0] + Math.cos(a) * (d / 2 - 0.25), c[1] + Math.sin(a) * (d / 2 - 0.25)];
          cyl(`Chandelier_Candle${k}_${j}`, F1, q, bot + h + 0.22, 0.07, 0.28, 'plaster', 0);
          cone(`Chandelier_Flame${k}_${j}`, F1, q, bot + h + 0.5, 0.06, 0.12, 'lamp', 0);
          M('sphere', `Chandelier_Crystal${k}_${j}`, F1, [qd[0], qd[1], bot + h - 0.2], [0.09, 0.09, 0.2], 0, 'glass', 0);
        }
      });
      cyl('Chandelier_Stem', F1, c, bot - 0.5, 0.22, 3.0, 'gold', 0);
      ball('Chandelier_Drop', F1, c, bot - 0.75, 0.3, 'glass', 0);
      cone('Chandelier_Crown', F1, c, bot + 2.5, 0.9, 0.6, 'gold', 0);
      box('Chandelier_Chain', F1, c, bot + 3.1, [0.08, 0.08, ZU + HR - bot - 3.1], 0, 'metal', 1);
    }

    // ---------- wall trim inside: baseboard, chair rail, crown moulding, raised panels, hall pilasters ----------
    const BARE = new Set(['VAULT', 'GAR']);                           // industrial rooms: no wood trim
    const PANEL = new Set(['HALL', 'LNG', 'DISC', 'GALL']), TALLPANEL = new Set(['HALL', 'GALL']);
    const pilasterSpots = [];   // hall pilasters get a sconce each; paintings keep clear of them
    // one register of everything on a wall face (v6 fix): pilasters, door zones, windows, paintings, wall art, clocks, sconces, screens,
    // fireplaces, shelves. A new item must find clear wall: same face (same line, same side), overlapping along the wall and in height = blocked
    const wallItems = [];
    const wallHit = it => wallItems.find(o => Math.abs(dot(o.u, it.u)) > 0.9 && dot(o.n, it.n) > 0.5 && Math.abs(cross(o.u, sub(it.at, o.at))) < 0.45
      && Math.abs(dot(o.u, sub(it.at, o.at))) < o.hw + it.hw + 0.05 && it.z0 < o.z1 - 0.02 && it.z1 > o.z0 + 0.02);
    const cellarBays = [];   // the bays between brick pilasters: every other one gets an old painting
    const CELLAR = new Set(['BC', 'BWP', 'BEP', 'BREW', 'CELL']), INDUSTRIAL = new Set(['REACT', 'BOIL', 'GAR', 'ELEC']);
    const nearFrame = (q, lv, d) => frames.some(f => f.level === lv && len(sub(lerp(f.p0, f.p1, 0.5), q)) < f.w / 2 + d);
    trimSegs.forEach((seg, k) => [seg.A, seg.B].forEach((S, side) => {
      if (!S || S.kind === 'stairs' || S.open || S.basin || S.levels.length > 1 && seg.L === -1) return;
      const Ls = len(sub(seg.b, seg.a)); if (Ls < 0.5) return;
      const n = into(seg, S), o = T / 2, lv = seg.L, id = `${k}_${side}`, base = S.levels.includes(-1) && !S.levels.includes(0) || BARE.has(S.id);
      const f = S.slope ? null : S.floor, top = S.top, tag = { trim: true };
      if (f !== null) strip(`Base_${id}`, 'Trim', seg.a, seg.b, n, o, f, f + 0.2, 0.03, base ? 'concrete' : 'darkwood', lv, tag);
      if (base && f !== null && CELLAR.has(S.id)) {
        // cellar style: a stone wainscot with a cap, a top band, brick pilasters about every 4.5 m with stepped brick arches between them
        strip(`Wainscot_${id}`, 'Trim', seg.a, seg.b, n, o, f + 0.2, f + 1.2, 0.06, 'stone', lv, tag);
        strip(`WainscotCap_${id}`, 'Trim', seg.a, seg.b, n, o, f + 1.2, f + 1.32, 0.1, 'stone', lv, tag);
        strip(`TopBand_${id}`, 'Trim', seg.a, seg.b, n, o, top - 0.4, top - 0.1, 0.12, 'stone', lv, tag);
        if (Ls > 3) {
          const cnt = Math.max(1, Math.round(Ls / 4.5)), u = norm(sub(seg.b, seg.a)), placed = [];
          for (let j = 0; j <= cnt; j++) {
            const q = lerp(seg.a, seg.b, j / cnt);
            if (nearFrame(q, lv, 2.2) || def.openings.some(op => op.level === lv && len(sub(op.at, q)) < (op.w || 3.2) / 2 + 0.8)) continue;
            strip(`BrickPilaster_${id}_${j}`, 'Trim', sub(q, mul(u, 0.3)), add(q, mul(u, 0.3)), n, o, f, top - 0.4, 0.18, 'brick', lv, tag);
            wallItems.push({ at: q, u, n, hw: 0.3, z0: f, z1: top - 0.4, kind: 'pilaster' }); placed.push(q);
          }
          for (let j = 0; j + 1 < placed.length; j++) {
            const a2 = placed[j], b2 = placed[j + 1], c2 = lerp(a2, b2, 0.5), gap = len(sub(b2, a2)) - 0.6;
            cellarBays.push({ room: S.id, c: c2, n, gap, k: cellarBays.length });
            [[1.0, 0], [0.72, 0.25], [0.42, 0.5]].forEach(([fw, dz], k) => strip(`BrickArch_${id}_${j}_${k}`, 'Trim', sub(c2, mul(u, gap * fw / 2)), add(c2, mul(u, gap * fw / 2)), n, o, top - 1.15 + dz, top - 0.9 + dz, 0.12, 'brick', lv, tag));
          }
        }
        return;
      }
      if (base && f !== null && INDUSTRIAL.has(S.id) && Ls > 2) {
        // industrial: a big pipe and a small one along the wall, a panel box and a gauge about every 6 m
        strip(`WallPipe_${id}`, 'Trim', seg.a, seg.b, n, o, f + 3.2, f + 3.45, 0.25, 'rust', lv, tag);
        strip(`WallPipe2_${id}`, 'Trim', seg.a, seg.b, n, o, f + 3.7, f + 3.85, 0.15, 'metal', lv, tag);
        const cnt = Math.floor(Ls / 6), u = norm(sub(seg.b, seg.a));
        for (let j = 0; j < cnt; j++) {
          const q = lerp(seg.a, seg.b, (j + 0.5) / cnt);
          if (nearFrame(q, lv, 2.4) || def.openings.some(op => op.level === lv && len(sub(op.at, q)) < (op.w || 3.2) / 2 + 1.0)) continue;
          strip(`WallPanel_${id}_${j}`, 'Trim', sub(q, mul(u, 0.4)), add(q, mul(u, 0.4)), n, o, f + 1.2, f + 2.2, 0.2, 'panel', lv, tag);
          strip(`WallGauge_${id}_${j}`, 'Trim', sub(q, mul(u, 0.1)), add(q, mul(u, 0.1)), n, o, f + 2.35, f + 2.55, 0.12, 'metal', lv, tag);
          wallItems.push({ at: q, u, n, hw: 0.45, z0: f + 1.2, z1: f + 2.6, kind: 'panel' });
        }
        return;
      }
      if (base) return;
      if (f !== null && S.kind === 'room') strip(`ChairRail_${id}`, 'Trim', seg.a, seg.b, n, o, f + 1.0, f + 1.07, 0.035, 'darkwood', lv, tag);
      strip(`CrownA_${id}`, 'Trim', seg.a, seg.b, n, o, top - 0.3, top, 0.06, 'plaster', lv, tag);
      strip(`CrownB_${id}`, 'Trim', seg.a, seg.b, n, o, top - 0.15, top, 0.13, 'plaster', lv, tag);
      if (f !== null && PANEL.has(S.id) && Ls > 1.8) {
        const cnt = Math.floor(Ls / 1.6);
        for (let j = 0; j < cnt; j++) {
          const a2 = lerp(seg.a, seg.b, (j + 0.1) / cnt), b2 = lerp(seg.a, seg.b, (j + 0.9) / cnt);
          strip(`Panel_${id}_${j}`, 'Trim', a2, b2, n, o, f + 0.3, f + 0.88, 0.04, 'darkwood', lv, tag);
          if (TALLPANEL.has(S.id)) strip(`PanelHi_${id}_${j}`, 'Trim', a2, b2, n, o, f + 1.4, f + 3.6, 0.04, 'darkwood', lv, tag);
        }
      }
      if (S.id === 'HALL' && Ls > 2) {
        const cnt = Math.max(1, Math.round(Ls / 4.5));
        for (let j = 0; j <= cnt; j++) {
          const q = lerp(seg.a, seg.b, j / cnt);
          if (nearFrame(q, lv, 2.4) || def.openings.some(op => op.level === lv && len(sub(op.at, q)) < (op.w || 3.2) / 2 + 0.8)) continue;
          if (windowHoles.some(h => h.type === 'window' && h.level === lv && len(sub(h.c, q)) < h.w / 2 + 1.5)) continue;   // not on a window or its curtains
          const pa = sub(q, mul(norm(sub(seg.b, seg.a)), 0.3)), pb = add(q, mul(norm(sub(seg.b, seg.a)), 0.3)), pa2 = sub(q, mul(norm(sub(seg.b, seg.a)), 0.42)), pb2 = add(q, mul(norm(sub(seg.b, seg.a)), 0.42));
          strip(`Pilaster_${id}_${j}`, 'Trim', pa, pb, n, o, f, top - 0.3, 0.15, 'marble', lv, tag);
          pilasterSpots.push({ q: add(q, mul(n, 0.15)), n, lv, f, room: S.id });
          wallItems.push({ at: q, u: norm(sub(seg.b, seg.a)), n, hw: 0.45, z0: f, z1: top, kind: 'pilaster' });
          strip(`PilasterBase_${id}_${j}`, 'Trim', pa2, pb2, n, o, f, f + 0.45, 0.24, 'marble', lv, tag);
          strip(`PilasterCap_${id}_${j}`, 'Trim', pa2, pb2, n, o, top - 0.75, top - 0.3, 0.24, 'marble', lv, tag);
        }
      }
    }));
    // door zones (leaves stand open flat beside the opening) and real window openings (with curtains) on both faces go in the register first
    frames.forEach(f => { if (f.shutter) return; const c = lerp(f.p0, f.p1, 0.5); [1, -1].forEach(sd => wallItems.push({ at: c, u: f.u, n: mul(perp(f.u), sd), hw: f.w + 0.35, z0: f.base, z1: f.base + f.dh + 0.7, kind: 'door' })); });
    windowHoles.filter(h => h.type === 'window').forEach(h => [1, -1].forEach(sd => wallItems.push({ at: h.c, u: h.u, n: mul(perp(h.u), sd), hw: h.w / 2 + 1.0, z0: h.z0 - 0.3, z1: h.z1 + 0.5, kind: 'window' })));
    // a wall spot for an item hung at `at` (near a wall of `room`): hw = half its width along the wall, z0r/z1r = its height range above the floor
    const wallFit = (room, at, hw, z0r, z1r, kind) => { const W = wallNear(room, at), z = P3(room, at)[2], it = { at: add(at, mul(W.n, -W.d)), u: W.u, n: W.n, hw, z0: z + z0r, z1: z + z1r, kind, room }; return wallHit(it) ? null : it; };

    // ---------- ceilings: coffered beam grids, deep coffers over the balcony void, medallions; basement beams and pipes ----------
    const spansAt = (poly, holes, y) => {
      let out = scan(poly, y);
      (holes || []).forEach(h => { const cuts = scan(h, y); out = out.flatMap(([a, b]) => { let r = [[a, b]]; cuts.forEach(([c0, c1]) => { r = r.flatMap(([x0, x1]) => c1 <= x0 || c0 >= x1 ? [[x0, x1]] : [[x0, c0], [c1, x1]].filter(([pp, qq]) => qq - pp > 0.3)); }); return r; }); });
      return out;
    };
    const swap = poly => poly && poly.map(([x, y]) => [y, x]);
    const grid = (tag, poly, holes, z, step, depth, wide, mat, lv, folder) => {
      const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]);
      for (let y = Math.ceil((Math.min(...ys) + 0.8) / step) * step; y < Math.max(...ys) - 0.8; y += step)
        spansAt(poly, holes, y).forEach(([a, b], j) => { if (b - a > 1) M('cube', `${tag}_Y${round(y)}_${j}`, folder, [(a + b) / 2, y, z - depth / 2], [b - a - 0.1, wide, depth], 0, mat, lv); });
      for (let x = Math.ceil((Math.min(...xs) + 0.8) / step) * step; x < Math.max(...xs) - 0.8; x += step)
        spansAt(swap(poly), (holes || []).map(swap), x).forEach(([a, b], j) => { if (b - a > 1) M('cube', `${tag}_X${round(x)}_${j}`, folder, [x, (a + b) / 2, z - depth / 2], [wide, b - a - 0.1, depth], 0, mat, lv); });
    };
    sp.forEach(S => {
      if (S.kind === 'stairs' || S.open || S.basin || S.ceil === 'none') return;
      const lv = S.levels[S.levels.length - 1], holes = S.ceilHoles;
      if (S.levels.length === 1 && S.levels[0] === -1) {
        grid(`Beam_${S.id}`, S.poly, holes, S.top, 3, 0.5, 0.4, 'concrete', lv, 'Ceilings/Beams');
        grid(`Pipe_${S.id}`, S.poly, holes, S.top - 0.55, 4.2, 0.25, 0.25, 'rust', lv, 'Ceilings/Pipes');
        return;
      }
      if (S.kind === 'room' || S.id === 'UH' || S.id === 'ENTRY') grid(`Coffer_${S.id}`, S.poly, holes, S.top, 2.5, 0.3, 0.3, 'plaster', lv, 'Ceilings/Coffers');
      else grid(`Coffer_${S.id}`, S.poly, holes, S.top, 2.5, 0.18, 0.25, 'plaster', lv, 'Ceilings/Coffers');
      if (S.kind === 'room' && S.id !== 'HALL' && S.id !== 'CIN') { const c = S.c; cyl(`Medallion_${S.id}`, 'Ceilings/Medallions', c, S.top - 0.08, 1.4, 0.08, 'plaster', lv); cyl(`Pendant_${S.id}`, 'Ceilings/Medallions', c, S.top - 0.9, 0.7, 0.35, 'lamp', lv); box(`PendantRod_${S.id}`, 'Ceilings/Medallions', c, S.top - 0.55, [0.04, 0.04, 0.47], 0, 'metal', lv); }
    });
    grid('Coffer_VOID', VOID, null, ZU + HR - 0.3, 2, 0.6, 0.35, 'plaster', 1, 'Ceilings/Coffers');   // deep coffers over the hall void
    // the cinema's ceiling drops under the pool basin: a coffered box hanging into the tall room
    grid('Coffer_CINBASIN', POOL_BASIN, null, BASIN - 0.4, 2, 0.3, 0.3, 'plaster', 0, 'Ceilings/Coffers');

    // ---------- the pool basin: walls down to the basin floor (open where the steps come up), water at 1.7 m ----------
    {
      const stepTops = sp.filter(s => s.basinStep).map(s => s.to);
      edges(POOL_BASIN).forEach(([a, b], i) => {
        const Ls = len(sub(b, a)), u = norm(sub(b, a)), n = Math.max(1, Math.ceil(Ls / 1));
        for (let k = 0; k < n; k++) {
          const p0 = add(a, mul(u, Ls * k / n)), p1 = add(a, mul(u, Ls * (k + 1) / n)), m = lerp(p0, p1, 0.5);
          if (stepTops.some(t => len(sub(t, m)) < 1.05)) continue;
          pieces.push({ p0, p1, z0: BASIN - 0.4, z1: ZU, type: 'wall', level: 1, basin: true });
          colliders.push({ a: p0, b: p1, r: T / 2, z0: BASIN - 0.4, z1: ZU });
          const c = lerp(p0, p1, 0.5);
          M('cube', `Basin_Wall_${i}_${k}`, 'Pool', [c[0], c[1], (BASIN - 0.4 + ZU) / 2], [len(sub(p1, p0)) + 0.02, T, ZU - BASIN + 0.4], yawOf(p0, p1), 'tile', 1);
          M('cube', `Basin_Coping_${i}_${k}`, 'Pool', [c[0], c[1], ZU + 0.03], [len(sub(p1, p0)) + 0.02, 0.5, 0.06], yawOf(p0, p1), 'marble', 1);
        }
      });
    }

    // ---------- doors: two leaves per doorway, standing open (flat on the wall, or at 90°), each its own movable part hinged at the jamb ----------
    const propCols0 = colliders.length;
    {
      const propCols = colliders.filter(c => !pieces.some(p => p.p0 === c.a && p.p1 === c.b) && !c.rail);
      const onWall = (q, f) => pieces.some(p => p.type === 'wall' && !p.basin && p.z0 <= f.base + 0.1 && p.z1 >= f.base + f.dh - 0.1 && segD(q, p.p0, p.p1) < 0.05);
      const clear = (q, f) => !propCols.some(c => segD(q, c.a, c.b) < c.r + 0.15) && !(def.chainSpots || []).some(cs => lvOf(cs.room) === f.level && len(sub(cs.at, q)) < 1.0)
        && !frames.some(g => g !== f && g.level === f.level && segD(q, g.p0, g.p1) < 0.3);
      const leaf = (i, sg, mid, yaw, f, hinge, swing) => M('cube', `DoorLeaf_${i}_${sg > 0 ? 'R' : 'L'}`, 'DoorLeaves', [mid[0], mid[1], f.base + 0.04 + (f.dh - 0.09) / 2], [f.w / 2 - 0.04, 0.07, f.dh - 0.09], yaw, 'darkwood', f.level,   /* v6.7: 4 cm clear of the floor, over the rugs */
        { movable: 'door', hinge: [round(hinge[0]), round(hinge[1]), round(f.base)], swing });
      frames.forEach((f, i) => {
        if (f.shutter) return;
        const c = lerp(f.p0, f.p1, 0.5), n = perp(f.u), half = f.w / 2, yaw = yawOf(f.p0, f.p1);
        [-1, 1].forEach(sg => {
          const a = add(c, mul(f.u, sg * (half + 0.14))), b = add(c, mul(f.u, sg * (half + 0.14 + half))), m = lerp(a, b, 0.5);
          if (!onWall(a, f) || !onWall(b, f)) return;
          const side = [1, -1].find(sd => {
            const off = mul(n, sd * (T / 2 + 0.1)), probe = add(m, mul(n, sd * 0.6)), s2 = spaceAt(probe, f.base);
            return s2 && s2.kind !== 'stairs' && Math.abs(floorAt(s2, probe) - f.base) < 0.3 && clear(add(a, off), f) && clear(add(b, off), f) && clear(add(m, off), f);
          });
          if (side !== undefined) {
            const q = add(m, mul(n, side * (T / 2 + 0.1))), h = add(add(c, mul(f.u, sg * half)), mul(n, side * (T / 2 + 0.1)));
            leaf(i, sg, q, yaw, f, h, 180);
          }
        });
        [-1, 1].forEach(sg => {
          if (meshes.some(x => x.name === `DoorLeaf_${i}_${sg > 0 ? 'R' : 'L'}`)) return;
          const j = add(c, mul(f.u, sg * (half - 0.05)));
          const sideSpace = sd => spaceAt(add(j, mul(n, sd * 1.0)), f.base);
          const quiet = sd => { const x = sideSpace(sd); return x && x.kind === 'room' && !x.hub ? 0 : 1; };
          const side = [1, -1].sort((p, q) => quiet(p) - quiet(q)).find(sd => [0.4, 0.9, 1.4, 1.75].every(t => {
            const q = add(j, mul(n, sd * (T / 2 + t))), s2 = spaceAt(q, f.base);
            return s2 && s2.kind !== 'stairs' && Math.abs(floorAt(s2, q) - f.base) < 0.3 && clear(q, f) && !pieces.some(p => p.type !== 'gap' && p.z1 > f.base + 0.3 && p.z0 < f.base + 1.8 && segD(q, p.p0, p.p1) < 0.25);
          }));
          if (side === undefined) return;
          const a2 = add(j, mul(n, side * (T / 2 + 0.05))), b2 = add(j, mul(n, side * (T / 2 + 0.05 + half - 0.04))), m2 = lerp(a2, b2, 0.5);
          leaf(i, sg, m2, yawOf(a2, b2), f, a2, 90);
          colliders.push({ a: a2, b: b2, r: 0.05, z0: f.base, z1: f.base + f.dh });
        });
      });
    }

    // ---------- where props may stand: clear of door swings, machines, vents, chain spots, the chute and stairs ----------
    const skipped = [];   // spots that were not clear (door swing, machine, stairs ...): reported by the walk test
    const lvlsOf = room => room === 'OUT' ? [0] : byId[room].levels;
    const doorBlock = (at, lvls, across, extra) => frames.some(f => lvls.includes(f.level) && (() => { const c = lerp(f.p0, f.p1, 0.5), d = sub(at, c); return Math.abs(cross(f.u, d)) < across && Math.abs(dot(f.u, d)) < f.w + extra; })())
      || def.openings.some(o => o.type === 'gap' && lvls.includes(o.level) && len(sub(o.at, at)) < o.w / 2 + 1.2);
    // opt.wall: stands against a wall (no wall gap needed); opt.span: half its length along the wall
    const free = (room, at, r = 0.4, opt = {}) => {
      const S = room === 'OUT' ? null : byId[room], lvls = lvlsOf(room);
      if (S && (!inside(S, at) || !opt.wall && shapeEdges(S).some(([a, b]) => segD(at, a, b) < r + T / 2 - 0.05))) return 'r2';
      if (!S && !yardOk(at)) return 'r3';
      if (doorBlock(at, lvls, 2.2 + r, 0.6 + (opt.span || 0))) return 'r4';
      if ((def.machines || []).some(m => lvlsOf(m.room).some(l => lvls.includes(l)) && len(sub(m.at, at)) < 1.6 + r)) return 'r5';
      if ((def.vents || []).some(v => lvlsOf(v.room).some(l => lvls.includes(l)) && len(sub(v.at, at)) < 0.9 + r)) return 'r6';
      if ((def.chainSpots || []).some(c => lvlsOf(c.room).some(l => lvls.includes(l)) && len(sub(c.at, at)) < 1.6 + r)) return 'r7';
      if ((def.chutes || []).some(c => (lvls.includes(1) || lvls.includes(0)) && len(sub(c.from.at, at)) < 1.5 + r || lvls.includes(-1) && (len(sub(c.to.land, at)) < 1.4 + r || len(sub(c.to.at, at)) < 1.2 + r))) return 'r8';
      if (sp.some(s => (s.kind === 'stairs' || s.basin) && s.levels.some(l => lvls.includes(l)) && (inPoly(at, s.poly) || edges(s.poly).some(([a, b]) => segD(at, a, b) < r + 0.5)))) return 'r9';
      const fz = S ? floorAt(S, at) : 0;
      if (colliders.slice(propCols0).some(c => c.z1 > fz + 0.05 && c.z0 < fz + 2 && segD(at, c.a, c.b) < c.r + r)) return 'r10';
      if (S && (S.id === 'HALL' || S.id === 'UH') && PILLARS.some(p => len(sub(p, at)) < 0.9 + r + (opt.span || 0))) return 'r11';
      return true;
    };
    const freeWall = (room, at) => !doorBlock(at, lvlsOf(room), 1.9, 0.6) && !(def.chainSpots || []).some(c => len(sub(c.at, at)) < 1.4) && !pilasterSpots.some(p => p.lv === lvOf(room) && len(sub(p.q, at)) < 1.2);
    // one placement: fn gets [x, y, floor z] and the level; skipped quietly when the spot is not free
    const put = (room, at, r, fn, opt) => { const ok = free(room, at, r, opt); if (ok !== true) { skipped.push([room, at, ok]); return false; } const p = P3(room, at); fn(p, lvOf(room), p[2]); return true; };
    const putWall = (room, at, fn) => { if (!freeWall(room, at)) { skipped.push([room, at]); return false; } const p = P3(room, at); fn(p, lvOf(room), p[2]); return true; };
    // wall direction from a point near a wall: which wall of the room is closest, and the inward normal
    const wallNear = (room, at) => {
      let best = null;
      shapeEdges(byId[room]).forEach(([a, b]) => { const d = segD(at, a, b); if (!best || d < best.d) best = { d, a, b }; });
      const u = norm(sub(best.b, best.a)); let n = perp(u); if (!inside(byId[room], add(at, mul(n, 0.3)))) n = mul(n, -1);
      return { u, n, yaw: yawOf(best.a, best.b), d: best.d };
    };

    // ---------- furniture pieces ----------
    const F = room => `Props/${room}`;
    let pid = 0;
    const nm = (room, what) => `${room}_${what}${pid++}`;
    const sofa = (room, at, yaw) => put(room, at, 1.5, (p, lv, z) => {
      box(nm(room, 'Sofa'), F(room), p, z, [3.0, 1.0, 0.45], yaw, 'velvet', lv, 0.9);
      const b = add(p, rot([0, 0.42], yaw)); box(nm(room, 'SofaBack'), F(room), b, z + 0.45, [3.0, 0.22, 0.55], yaw, 'velvet', lv);
      [-1, 1].forEach(sg => { const q = add(p, rot([sg * 1.42, 0], yaw)); box(nm(room, 'SofaArm'), F(room), q, z + 0.45, [0.22, 1.0, 0.3], yaw, 'velvet', lv); });
    });
    const table = (room, at, size, yaw, mat, col) => put(room, at, col || Math.max(size[0], size[1]) / 2, (p, lv, z) => {
      box(nm(room, 'TableTop'), F(room), p, z + size[2] - 0.06, [size[0], size[1], 0.06], yaw, mat || 'darkwood', lv, col || 0.6);
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { const q = add(p, rot([sx * (size[0] / 2 - 0.1), sy * (size[1] / 2 - 0.1)], yaw)); box(nm(room, 'TableLeg'), F(room), q, z, [0.08, 0.08, size[2] - 0.06], 0, mat || 'darkwood', lv); });
    });
    const chair = (room, at, yaw, mat) => put(room, at, 0.35, (p, lv, z) => {
      box(nm(room, 'ChairSeat'), F(room), p, z + 0.42, [0.5, 0.5, 0.06], yaw, mat || 'leather', lv, 0, MORPH);
      const b = add(p, rot([0, 0.24], yaw)); box(nm(room, 'ChairBack'), F(room), b, z + 0.48, [0.5, 0.06, 0.75], yaw, mat || 'leather', lv, 0, MORPH);
      box(nm(room, 'ChairLegs'), F(room), p, z, [0.42, 0.42, 0.42], yaw, 'darkwood', lv, 0, MORPH);
    });
    const plant = (room, at, big) => put(room, at, big ? 0.45 : 0.3, (p, lv, z) => {
      const d = big ? 0.7 : 0.45;
      cyl(nm(room, 'Pot'), F(room), p, z, d, d * 0.9, big ? 'stone' : 'terracotta', lv, 0, MORPH);
      cyl(nm(room, 'PotRim'), F(room), p, z + d * 0.9, d + 0.08, 0.06, big ? 'stone' : 'terracotta', lv, 0, MORPH);
      if (big) cone(nm(room, 'Palm'), F(room), p, z + d * 0.9, 1.5, 1.9, 'plant', lv, MORPH);
      else ball(nm(room, 'Fern'), F(room), p, z + d * 0.9, 0.8, 'plant', lv, MORPH);
    });
    const urn = (room, at) => put(room, at, 0.45, (p, lv, z) => {
      cyl(nm(room, 'UrnFoot'), F(room), p, z, 0.5, 0.15, 'brass', lv, 0, MORPH);
      cyl(nm(room, 'Urn'), F(room), p, z + 0.15, 0.8, 0.7, 'brass', lv, 0, MORPH);
      cyl(nm(room, 'UrnLip'), F(room), p, z + 0.85, 0.9, 0.08, 'brass', lv, 0, MORPH);
      cone(nm(room, 'UrnPalm'), F(room), p, z + 0.9, 1.6, 2.0, 'plant', lv, MORPH);
    });
    // paintings hang on solid wall: never within 2.2 m of a doorway's centre or beside its casing, nor on a pilaster
    const paintSpots = [];
    const wallBehind = (room, at, z0, z1) => pieces.some(p => p.type === 'wall' && lvlsOf(room).includes(p.level) && p.z0 <= z0 + 0.02 && p.z1 >= z1 - 0.02 && segD(at, p.p0, p.p1) < T / 2 + 0.25);
    // paintings (v6 fix): placeholders for art added later in Unreal. A frame of 4 moulded bars with an inner lip, a dark backboard, and a canvas
    // set back inside whose front face gets 0-1 UVs (uv: 'fit'), so an image fills it whole. Shapes: portrait 2:3, landscape 3:2, square.
    const paintings = [];
    const painting = (room, at, w0, h0, zc) => {
      const r = w0 / h0, shape = r > 1.2 ? 'landscape' : r < 0.83 ? 'portrait' : 'square';
      const w = shape === 'portrait' ? round(h0 * 2 / 3) : w0, h = shape === 'landscape' ? round(w0 * 2 / 3) : shape === 'square' ? w0 : h0, z = P3(room, at)[2];
      if (!wallBehind(room, at, z + zc - h / 2, z + zc + h / 2)) { skipped.push([room, at, 'no wall']); return false; }
      if (def.openings.some(o => o.type !== 'rose' && lvlsOf(room).includes(o.level) && len(sub(o.at, at)) < Math.max(2.2, (o.w || OPENING[o.type].w) / 2 + 0.7 + w / 2))) { skipped.push([room, at, 'door']); return false; }
      const it = wallFit(room, at, w / 2 + 0.05, zc - h / 2, zc + h / 2, 'painting'); if (!it) { skipped.push([room, at, 'wall item']); return false; }
      return putWall(room, at, (p, lv, z2) => {
        paintSpots.push({ at, lv, w }); wallItems.push(it);
        const W = wallNear(room, at), F2 = F(room), off = o => add(at, mul(W.n, T / 2 - W.d + o)), bw = round(Math.max(0.08, Math.min(0.16, Math.min(w, h) * 0.08))), cz = z2 + zc;
        const front = dot(W.n, perp(W.u)) > 0 ? 1 : -1;   // which local y face of the boxes looks into the room
        const back = off(0.012); M('cube', nm(room, 'FrameBack'), F2, [back[0], back[1], cz], [w - 0.04, 0.02, h - 0.04], W.yaw, 'darkwood', lv, MORPH);
        [[0, h / 2 - bw / 2, w, bw], [0, -h / 2 + bw / 2, w, bw], [w / 2 - bw / 2, 0, bw, h - 2 * bw], [-w / 2 + bw / 2, 0, bw, h - 2 * bw]].forEach(([al, dz, ww, hh]) => {
          const q = add(off(0.05), mul(W.u, al)); M('cube', nm(room, 'FrameBar'), F2, [q[0], q[1], cz + dz], [ww, 0.08, hh], W.yaw, 'gold', lv, MORPH);
        });
        const li = bw + 0.025;   // the inner lip: a thin step just inside the bars
        [[0, h / 2 - li, w - 2 * bw, 0.03], [0, -h / 2 + li, w - 2 * bw, 0.03], [w / 2 - li, 0, 0.03, h - 2 * bw], [-w / 2 + li, 0, 0.03, h - 2 * bw]].forEach(([al, dz, ww, hh]) => {
          const q = add(off(0.045), mul(W.u, al)); M('cube', nm(room, 'FrameLip'), F2, [q[0], q[1], cz + dz], [ww, 0.05, hh], W.yaw, 'brass', lv, MORPH);
        });
        const cw = round(w - 2 * li - 0.03), ch = round(h - 2 * li - 0.03), cv = off(0.032);
        M('cube', nm(room, 'Canvas'), F2, [cv[0], cv[1], cz], [cw, 0.02, ch], W.yaw, 'canvas', lv, { morph: true, uv: 'fit', fit: front, painting: shape });
        paintings.push({ room, at: [round(cv[0]), round(cv[1]), round(cz)], w: cw, h: ch, yaw: round(W.yaw), facing: rp(W.n), shape, level: lv });
      });
    };
    const crate = (room, at, s) => put(room, at, 0.4, (p, lv, z) => { box(nm(room, 'Crate'), F(room), p, z, [s, s, s], 0, 'wood', lv, 0, MORPH); box(nm(room, 'CrateBand'), F(room), p, z + s * 0.45, [s + 0.03, s + 0.03, 0.08], 0, 'darkwood', lv, 0, MORPH); });
    const drum = (room, at) => put(room, at, 0.35, (p, lv, z) => { cyl(nm(room, 'Drum'), F(room), p, z, 0.6, 0.9, 'rust', lv, 0, MORPH); cyl(nm(room, 'DrumRing'), F(room), p, z + 0.3, 0.64, 0.05, 'metal', lv, 0, MORPH); cyl(nm(room, 'DrumRing'), F(room), p, z + 0.6, 0.64, 0.05, 'metal', lv, 0, MORPH); });
    const small = (room, at, shape, size, mat, lift) => put(room, at, Math.max(size[0], size[1]) / 2, (p, lv, z) => {
      if (shape === 'cylinder') cyl(nm(room, 'Item'), F(room), p, z + (lift || 0), size[0], size[2], mat, lv, 0, MORPH);
      else if (shape === 'sphere') ball(nm(room, 'Item'), F(room), p, z + (lift || 0), size[0], mat, lv, MORPH);
      else box(nm(room, 'Item'), F(room), p, z + (lift || 0), size, 0, mat, lv, 0, MORPH);
    });
    const onTop = (room, at, shape, size, mat, lift) => { const p = P3(room, at), lv = lvOf(room); if (shape === 'cylinder') cyl(nm(room, 'Item'), F(room), p, p[2] + lift, size[0], size[2], mat, lv, 0, MORPH); else box(nm(room, 'Item'), F(room), p, p[2] + lift, size, 0, mat, lv, 0, MORPH); };
    const cluster = (pts, fn) => pts.forEach(fn);
    const shelf = (room, at, w, h, mat) => { const it = wallFit(room, at, w / 2, 0, h, 'shelf'); if (!it) { skipped.push([room, at, 'wall item']); return false; } const ok = shelfAt(room, at, w, h, mat); if (ok) wallItems.push(it); return ok; };
    const shelfAt = (room, at, w, h, mat) => put(room, at, 0.3, (p, lv, z) => {
      const W = wallNear(room, at), q = add(at, mul(W.n, 0.25 - W.d + T / 2));
      box(nm(room, 'Shelf'), F(room), q, z, [w, 0.45, h], W.yaw, mat || 'darkwood', lv, 0);
      colliders.push({ a: add(q, mul(W.u, -w / 2 + 0.2)), b: add(q, mul(W.u, w / 2 - 0.2)), r: 0.25, z0: z, z1: z + h });
      for (let k = 1; k < Math.floor(h / 0.45); k++) { const r2 = add(q, mul(W.n, 0.2)); box(nm(room, 'ShelfBoard'), F(room), r2, z + k * 0.45, [w - 0.1, 0.06, 0.04], W.yaw, 'wood', lv); }
    }, { wall: true, span: w / 2 });
    const fireplace = (room, at) => { const it = wallFit(room, at, 1.5, 0, 3.6, 'fireplace'); if (!it) { skipped.push([room, at, 'wall item']); return false; } const ok = fireplaceAt(room, at); if (ok) wallItems.push(it); return ok; };
    const fireplaceAt = (room, at) => put(room, at, 0.6, (p, lv, z) => {
      const W = wallNear(room, at), b = add(at, mul(W.n, T / 2 - W.d)), fw = mul(W.n, 1);
      const P = (along, out) => add(add(b, mul(W.u, along)), mul(fw, out));
      box(nm(room, 'Hearth'), F(room), P(0, 0.45), z, [2.6, 0.9, 0.1], W.yaw, 'stone', lv);
      [-1, 1].forEach(sg => box(nm(room, 'FireJamb'), F(room), P(sg * 1.05, 0.3), z, [0.4, 0.6, 1.3], W.yaw, 'marble', lv));
      box(nm(room, 'FireBack'), F(room), P(0, 0.08), z, [1.7, 0.16, 1.3], W.yaw, 'slate', lv);
      box(nm(room, 'Fire'), F(room), P(0, 0.35), z + 0.1, [1.0, 0.4, 0.35], W.yaw, 'fire', lv);
      box(nm(room, 'Mantel'), F(room), P(0, 0.38), z + 1.3, [2.9, 0.76, 0.14], W.yaw, 'marble', lv);
      box(nm(room, 'Overmantel'), F(room), P(0, 0.1), z + 1.44, [2.1, 0.2, 1.9], W.yaw, 'marble', lv);
      box(nm(room, 'OvermantelCap'), F(room), P(0, 0.14), z + 3.34, [2.4, 0.28, 0.16], W.yaw, 'marble', lv);
      // andirons, a log stack, ash and embers, a coat of arms on the chimney breast, a woodpile beside
      [-0.45, 0.45].forEach(d => box(nm(room, 'Andiron'), F(room), P(d, 0.45), z + 0.1, [0.08, 0.5, 0.35], W.yaw, 'iron', lv));
      box(nm(room, 'Ash'), F(room), P(0, 0.5), z + 0.1, [1.1, 0.55, 0.03], W.yaw, 'ash', lv);
      [[0, 0.32, 0.22], [-0.12, 0.5, 0.34], [0.14, 0.42, 0.44]].forEach(([d, o, h]) => { const q = P(d, o); M('cylinder', nm(room, 'Log'), F(room), [q[0], q[1], z + h], [0.18, 0.18, 0.9], W.yaw + 90, 'log', lv, { pitch: 90 }); });
      box(nm(room, 'Embers'), F(room), P(0, 0.45), z + 0.13, [0.7, 0.3, 0.04], W.yaw, 'fire', lv);
      box(nm(room, 'ArmsShield'), F(room), P(0, 0.22), z + 2.0, [0.8, 0.06, 0.9], W.yaw, 'gold', lv);
      M('cone', nm(room, 'ArmsPoint'), F(room), [P(0, 0.22)[0], P(0, 0.22)[1], z + 1.85], [0.8, 0.07, 0.3], W.yaw, 'gold', lv, { pitch: 180 });
      box(nm(room, 'ArmsCrest'), F(room), P(0, 0.24), z + 2.9, [0.4, 0.06, 0.3], W.yaw, 'velvet', lv);
      [-1.9, 1.9].forEach((d, j) => { for (let r = 0; r < 2; r++) for (let c = 0; c < 3 - r; c++) { const q = P(d + (c - 1 + r / 2) * 0.22, 0.4); M('cylinder', nm(room, 'Woodpile'), F(room), [q[0], q[1], z + 0.11 + r * 0.2], [0.2, 0.2, 0.7], W.yaw + 90, 'log', lv, { pitch: 90, morph: j === 0 && r === 1 }); } });
      colliders.push({ a: P(-1.2, 0.35), b: P(1.2, 0.35), r: 0.45, z0: z, z1: z + 1.5 });
    }, { wall: true, span: 2.2 });
    const lamp = (room, at) => put(room, at, 0.3, (p, lv, z) => { cyl(nm(room, 'LampBase'), F(room), p, z, 0.35, 0.05, 'brass', lv, 0, MORPH); cyl(nm(room, 'LampPole'), F(room), p, z, 0.05, 1.5, 'brass', lv, 0, MORPH); cone(nm(room, 'LampShade'), F(room), p, z + 1.4, 0.5, 0.4, 'lamp', lv, MORPH); });
    // a grandfather clock with depth (v6.1): plinth, case, a recessed glass waist with a brass pendulum, a hood with a stepped pediment,
    // a dial with a raised bezel, 12 marks and hands
    const clockAt = (room, at) => put(room, at, 0.5, (p, lv, z) => {
      const W = wallNear(room, [p[0], p[1]]), q = add([p[0], p[1]], mul(W.n, 0.27 - W.d + T / 2)), fr = o => add(q, mul(W.n, o)), F2 = F(room);
      box(nm(room, 'ClockPlinth'), F2, q, z, [1.0, 0.55, 0.25], W.yaw, 'darkwood', lv, 0.4);
      box(nm(room, 'Clock'), F2, q, z + 0.25, [0.9, 0.45, 2.0], W.yaw, 'mahogany', lv, 0, MORPH);
      box(nm(room, 'ClockWaist'), F2, fr(0.2), z + 0.6, [0.5, 0.06, 1.2], W.yaw, 'glass', lv);
      cyl(nm(room, 'ClockRod'), F2, fr(0.17), z + 0.9, 0.03, 0.8, 'brass', lv);
      M('cylinder', nm(room, 'ClockBob'), F2, [fr(0.17)[0], fr(0.17)[1], z + 0.9], [0.22, 0.22, 0.03], W.yaw + 90, 'brass', lv, { pitch: 90 });
      box(nm(room, 'ClockHood'), F2, q, z + 2.25, [1.05, 0.55, 0.75], W.yaw, 'mahogany', lv);
      [[1.15, 0.1], [0.85, 0.12], [0.5, 0.14]].forEach(([w, h], k) => box(nm(room, 'ClockPediment'), F2, q, z + 3.0 + k * 0.1, [w, 0.6, h], W.yaw, 'darkwood', lv));
      const d = fr(0.29), dz = z + 2.62;
      M('cylinder', nm(room, 'ClockBezel'), F2, [d[0], d[1], dz], [0.56, 0.56, 0.06], W.yaw + 90, 'gold', lv, { pitch: 90 });
      M('cylinder', nm(room, 'ClockDial'), F2, [fr(0.31)[0], fr(0.31)[1], dz], [0.46, 0.46, 0.02], W.yaw + 90, 'plaster', lv, { pitch: 90 });
      for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, m = add(fr(0.33), mul(W.u, Math.cos(a) * 0.19)); box(nm(room, 'ClockMark'), F2, m, dz + Math.sin(a) * 0.19 - 0.02, [0.03, 0.02, 0.04], W.yaw, 'iron', lv); }
      [[0.16, 30], [0.12, 120]].forEach(([l, a]) => { const c2 = fr(0.34); M('cube', nm(room, 'ClockHand'), F2, [c2[0], c2[1], dz], [l, 0.015, 0.025], W.yaw, 'iron', lv, { pitch: a }); });
    }, { wall: true });
    // a grandfather clock stands only on clear wall: it slides along the wall (up to 3.6 m) until nothing on that face overlaps it
    const clock = (room, at0) => {
      const W0 = wallNear(room, at0);
      for (const o of [0, 0.6, -0.6, 1.2, -1.2, 1.8, -1.8, 2.4, -2.4, 3.0, -3.0, 3.6, -3.6]) {
        const at = add(at0, mul(W0.u, o)), it = wallFit(room, at, 0.62, 0, 3.4, 'clock');
        if (!it || free(room, at, 0.5, { wall: true }) !== true) continue;
        if (clockAt(room, at)) { wallItems.push(it); return true; }
      }
      skipped.push([room, at0, 'clock']); return false;
    };
    // a wall clock with depth: a brass bezel standing 0.14 m off the wall, a recessed face, 12 raised marks, hands
    const wallClock = (room, at, zc) => { const it = wallFit(room, at, 0.75, zc - 0.75, zc + 0.75, 'wallclock'); if (!it) { skipped.push([room, at, 'wall item']); return false; } wallItems.push(it); return wallClockAt(room, at, zc); };
    const wallClockAt = (room, at, zc) => putWall(room, at, (p, lv, z) => {
      const W = wallNear(room, at), fr = o => add(at, mul(W.n, T / 2 - W.d + o)), F2 = F(room), cz = z + zc;
      M('cylinder', nm(room, 'WallClockBezel'), F2, [fr(0.07)[0], fr(0.07)[1], cz], [1.4, 1.4, 0.14], W.yaw + 90, 'brass', lv, { pitch: 90 });
      M('cylinder', nm(room, 'WallClockFace'), F2, [fr(0.12)[0], fr(0.12)[1], cz], [1.2, 1.2, 0.04], W.yaw + 90, 'plaster', lv, { pitch: 90 });
      for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6, m = add(fr(0.15), mul(W.u, Math.cos(a) * 0.48)); box(nm(room, 'WallClockMark'), F2, m, cz + Math.sin(a) * 0.48 - 0.05, [0.06, 0.03, 0.1], W.yaw, 'iron', lv); }
      [[0.42, 60], [0.3, 160]].forEach(([l, a]) => { const c2 = fr(0.18); M('cube', nm(room, 'WallClockHand'), F2, [c2[0], c2[1], cz], [l, 0.03, 0.05], W.yaw, 'iron', lv, { pitch: a }); });
    });
    // a statue on a fluted pedestal (v6.1): a bust, a draped figure or a suit of armour
    const statue = (room, at, kind, yaw = 0) => put(room, at, 0.55, (p, lv, z) => {
      const F2 = F(room);
      box(nm(room, 'StatueBase'), F2, p, z, [0.9, 0.9, 0.15], yaw, 'marble', lv, 0.45);
      cyl(nm(room, 'StatuePedestal'), F2, p, z + 0.15, 0.62, 0.85, 'marble', lv, 0, { sides: 12 });
      [0.18, 0.95].forEach(h => cyl(nm(room, 'StatueTrim'), F2, p, z + h, 0.7, 0.06, 'gold', lv));
      box(nm(room, 'StatueCap'), F2, p, z + 1.0, [0.8, 0.8, 0.12], yaw, 'marble', lv);
      const t = z + 1.12, from = meshes.length;
      if (kind === 'bust') { box(nm(room, 'BustChest'), F2, p, t, [0.55, 0.32, 0.4], yaw, 'marble', lv, 0, MORPH); ball(nm(room, 'BustHead'), F2, p, t + 0.4, 0.34, 'marble', lv, MORPH); }
      if (kind === 'figure') { cone(nm(room, 'FigureRobe'), F2, p, t, 0.6, 1.3, 'marble', lv, MORPH); ball(nm(room, 'FigureHead'), F2, p, t + 1.22, 0.26, 'marble', lv, MORPH); box(nm(room, 'FigureArm'), F2, add(p, rot([0.18, 0], yaw)), t + 0.7, [0.1, 0.1, 0.45], yaw, 'marble', lv, 0, MORPH); }
      if (kind === 'armour') {
        [-0.12, 0.12].forEach(dx => box(nm(room, 'ArmourLeg'), F2, add(p, rot([dx, 0], yaw)), t, [0.14, 0.18, 0.7], yaw, 'steel', lv));
        box(nm(room, 'ArmourTorso'), F2, p, t + 0.7, [0.46, 0.28, 0.6], yaw, 'steel', lv); [-1, 1].forEach(sg => ball(nm(room, 'ArmourPauldron'), F2, add(p, rot([sg * 0.3, 0], yaw)), t + 1.15, 0.2, 'steel', lv));
        ball(nm(room, 'ArmourHelm'), F2, p, t + 1.3, 0.28, 'steel', lv); cone(nm(room, 'ArmourPlume'), F2, p, t + 1.56, 0.1, 0.3, 'velvet', lv);
        const h = add(p, rot([0.34, 0], yaw)); cyl(nm(room, 'ArmourHalberd'), F2, h, t, 0.05, 2.0, 'darkwood', lv); box(nm(room, 'ArmourBlade'), F2, h, t + 1.8, [0.05, 0.3, 0.3], yaw, 'steel', lv);
      }
      toSwap(from, { area: room, at: [p[0], p[1], t], yaw, maxBounds: [1.0, 1.0, 2.2], level: lv });
    });
    // wall art (v6.1), hung only where a real wall stands behind: a stone relief medallion, a stag trophy on a shield board, crossed halberds
    const wallArt = (room, at, kind, zc) => {
      const z = P3(room, at)[2];
      if (!wallBehind(room, at, z + zc - 0.7, z + zc + 0.7) || def.openings.some(o => o.type !== 'rose' && lvlsOf(room).includes(o.level) && len(sub(o.at, at)) < 2.4)) { skipped.push([room, at, 'art']); return false; }
      const it = wallFit(room, at, 0.7, zc - 0.85, zc + 0.85, 'art'); if (!it) { skipped.push([room, at, 'wall item']); return false; }
      wallItems.push(it);
      return putWall(room, at, (p, lv) => {
        const W = wallNear(room, at), fr = o => add(at, mul(W.n, T / 2 - W.d + o)), F2 = F(room), cz = z + zc;
        paintSpots.push({ at, lv, w: 1.2 });
        if (kind === 'medallion') { M('cylinder', nm(room, 'Medallion'), F2, [fr(0.06)[0], fr(0.06)[1], cz], [1.2, 1.2, 0.12], W.yaw + 90, 'stone', lv, { pitch: 90 }); M('cylinder', nm(room, 'MedallionRim'), F2, [fr(0.1)[0], fr(0.1)[1], cz], [1.3, 1.3, 0.05], W.yaw + 90, 'gold', lv, { pitch: 90 }); ball(nm(room, 'MedallionRelief'), F2, fr(0.16), cz - 0.25, 0.5, 'stone', lv); }
        if (kind === 'stag') {
          box(nm(room, 'TrophyBoard'), F2, fr(0.04), cz - 0.4, [0.8, 0.08, 0.95], W.yaw, 'mahogany', lv);
          M('sphere', nm(room, 'TrophyHead'), F2, [fr(0.3)[0], fr(0.3)[1], cz], [0.35, 0.55, 0.45], W.yaw, 'leather', lv, MORPH);
          [-1, 1].forEach(sg => { const a = add(fr(0.25), mul(W.u, sg * 0.18)); M('cone', nm(room, 'TrophyAntler'), F2, [a[0], a[1], cz + 0.45], [0.06, 0.06, 0.6], W.yaw, 'paper', lv, { pitch: sg * 25 }); });
        }
        if (kind === 'halberds') {
          box(nm(room, 'HalberdShield'), F2, fr(0.06), cz - 0.4, [0.6, 0.08, 0.8], W.yaw, 'velvet', lv);
          [-1, 1].forEach(sg => { const a = fr(0.12); M('cube', nm(room, 'Halberd'), F2, [a[0], a[1], cz], [2.2, 0.05, 0.06], W.yaw, 'darkwood', lv, { pitch: sg * 45 }); const b = add(a, mul(W.u, sg * 0.78)); box(nm(room, 'HalberdBlade'), F2, b, cz + 0.62, [0.08, 0.05, 0.4], W.yaw, 'steel', lv); });
        }
      });
    };
    const armchair = (room, at, yaw) => put(room, at, 0.5, (p, lv, z) => {
      box(nm(room, 'ArmchairSeat'), F(room), p, z + 0.3, [0.8, 0.8, 0.2], yaw, 'velvet', lv, 0, MORPH);
      box(nm(room, 'ArmchairBack'), F(room), add(p, rot([0, 0.35], yaw)), z + 0.5, [0.8, 0.15, 0.7], yaw, 'velvet', lv, 0, MORPH);
      [-1, 1].forEach(sg => box(nm(room, 'ArmchairArm'), F(room), add(p, rot([sg * 0.37, 0], yaw)), z + 0.3, [0.12, 0.8, 0.4], yaw, 'velvet', lv, 0, MORPH));
      box(nm(room, 'ArmchairLegs'), F(room), p, z, [0.7, 0.7, 0.3], yaw, 'darkwood', lv, 0, MORPH);
    });
    // a small cluster of things to turn into: a vase, an umbrella stand, stacked books, a globe, a bucket, a toolbox ...
    const VASE = (room, q) => put(room, q, 0.3, (p, lv, z) => { cyl(nm(room, 'Vase'), F(room), p, z, 0.4, 0.7, 'marble', lv, 0, MORPH); ball(nm(room, 'VaseNeck'), F(room), p, z + 0.6, 0.3, 'marble', lv, MORPH); });
    const UMBRELLA = (room, q) => put(room, q, 0.25, (p, lv, z) => { cyl(nm(room, 'UmbrellaStand'), F(room), p, z, 0.35, 0.6, 'brass', lv, 0, MORPH); [-0.07, 0.07].forEach(d => cyl(nm(room, 'Umbrella'), F(room), [p[0] + d, p[1]], z + 0.4, 0.06, 0.6, 'iron', lv, 0, MORPH)); });
    const BOOKS = (room, q) => put(room, q, 0.25, (p, lv, z) => { [0, 1, 2, 3].forEach(k => box(nm(room, 'Book'), F(room), p, z + k * 0.09, [0.36, 0.26, 0.08], k * 17, ['velvet', 'leather', 'canvas', 'plant'][k], lv, 0, MORPH)); });
    const GLOBE = (room, q) => put(room, q, 0.35, (p, lv, z) => { cyl(nm(room, 'GlobeStand'), F(room), p, z, 0.4, 0.8, 'darkwood', lv, 0, MORPH); ball(nm(room, 'Globe'), F(room), p, z + 0.8, 0.55, 'paper', lv, MORPH); });
    const BUCKET = (room, q) => put(room, q, 0.25, (p, lv, z) => cyl(nm(room, 'Bucket'), F(room), p, z, 0.4, 0.4, 'metal', lv, 0, MORPH));
    const TOOLBOX = (room, q) => put(room, q, 0.3, (p, lv, z) => { box(nm(room, 'Toolbox'), F(room), p, z, [0.6, 0.3, 0.3], 0, 'extinguisher', lv, 0, MORPH); box(nm(room, 'ToolboxHandle'), F(room), p, z + 0.3, [0.4, 0.04, 0.06], 0, 'iron', lv, 0, MORPH); });
    const CLUTTER = { vase: VASE, umbrella: UMBRELLA, books: BOOKS, globe: GLOBE, bucket: BUCKET, toolbox: TOOLBOX, crate: (r, q) => crate(r, q, 0.7), drum: (r, q) => drum(r, q), pot: (r, q) => small(r, q, 'cylinder', [0.45, 0.45, 0.45], 'terracotta'), plant: (r, q) => plant(r, q, false) };
    const scatter = (room, at, kinds) => kinds.forEach((k, i) => { const a = i * 2.4, q = i ? add(at, [Math.cos(a) * 0.75, Math.sin(a) * 0.75]) : at; CLUTTER[k](room, rp(q)); });
    const console2 = (room, at, w) => { const it = wallFit(room, at, w / 2, 0, 1.25, 'console'); if (!it) { skipped.push([room, at, 'wall item']); return false; } const ok = console2At(room, at, w); if (ok) wallItems.push(it); return ok; };
    const console2At = (room, at, w) => put(room, at, 0.3, (p, lv, z) => {
      const W = wallNear(room, at), q = add(at, mul(W.n, 0.2 - W.d + T / 2));
      box(nm(room, 'Console'), F(room), q, z + 0.78, [w, 0.4, 0.07], W.yaw, 'darkwood', lv);
      [-1, 1].forEach(sg => box(nm(room, 'ConsoleLeg'), F(room), add(q, mul(W.u, sg * (w / 2 - 0.1))), z, [0.08, 0.36, 0.78], W.yaw, 'darkwood', lv));
      colliders.push({ a: add(q, mul(W.u, -w / 2 + 0.2)), b: add(q, mul(W.u, w / 2 - 0.2)), r: 0.2, z0: z, z1: z + 0.85 });
      [-0.4, 0, 0.4].forEach((d, k) => { const r2 = add(q, mul(W.u, d * (w / 2))); if (k === 1) ball(nm(room, 'Vase'), F(room), r2, z + 0.85, 0.3, 'marble', lv, MORPH); else cyl(nm(room, 'Candle'), F(room), r2, z + 0.85, 0.12, 0.35, 'brass', lv, 0, MORPH); });
    }, { wall: true, span: w / 2 });
    const bench = (room, at, yaw, mat) => put(room, at, 1.0, (p, lv, z) => { box(nm(room, 'Bench'), F(room), p, z + 0.38, [2.2, 0.55, 0.08], yaw, mat || 'darkwood', lv, 0.6); [-1, 1].forEach(sg => box(nm(room, 'BenchLeg'), F(room), add(p, rot([sg * 0.95, 0], yaw)), z, [0.12, 0.5, 0.38], yaw, mat || 'darkwood', lv)); });

    // a row of n things from a to b (inclusive ends)
    const row = (n, a, b, fn) => { for (let k = 0; k < n; k++) fn(lerp(a, b, n === 1 ? 0.5 : k / (n - 1)), k); };
    const monitor = (room, at, yaw, z, lv) => { box(nm(room, 'Monitor'), F(room), at, z, [0.55, 0.45, 0.42], yaw, 'console', lv, 0, MORPH); const f = add(at, rot([0, -0.23], yaw)); box(nm(room, 'MonitorGlass'), F(room), f, z + 0.06, [0.42, 0.02, 0.3], yaw, 'screen', lv); };
    const wallBox = (name, room, at, z, size, mat, depth) => { const W = wallNear(room, at), q = add(at, mul(W.n, T / 2 - W.d + (depth || size[1]) / 2)); M('cube', name, F(room), [q[0], q[1], z + size[2] / 2], size, W.yaw, mat, lvOf(room)); return { W, q }; };

    // ---------- ground floor (+2) ----------
    // Grand Hall: twin fireplaces with sofas, a red runner from the front door, benches, marble side tables, tall portraits, urns, a clock
    fireplace('HALL', [28.4, 16]); fireplace('HALL', [67.6, 18]);
    sofa('HALL', [32.4, 16], -90); sofa('HALL', [63.6, 18], 90);
    // (v6.7: the hall's rugs and runner are now one wall-to-wall rug, see the rugs below)
    bench('HALL', [44.2, 49], 90); bench('HALL', [51.8, 49], 90);
    table('HALL', [36, 54.8], [1.6, 0.6, 0.85], 0, 'marble'); table('HALL', [60, 54.8], [1.6, 0.6, 0.85], 0, 'marble');
    [[35.6, 54.8], [36, 54.8], [36.4, 54.8], [59.6, 54.8], [60, 54.8], [60.4, 54.8]].forEach(q => onTop('HALL', q, 'cylinder', [0.1, 0.1, 0.4], 'brass', 0.85));
    // tall portraits in every other bay between the hall pilasters
    clock('HALL', [28.5, 37]); clock('HALL', [67.5, 37]);   // the clocks claim a clear bay first; paintings and wall art take the others
    { let n = 0; const ART = ['medallion', 'stag', 'halberds']; trimSegs.filter(sg => sg.L === 0 && (sg.A.id === 'HALL' || (sg.B && sg.B.id === 'HALL')) && len(sub(sg.b, sg.a)) > 6).forEach(sg => { const cnt = Math.max(1, Math.round(len(sub(sg.b, sg.a)) / 4.5)); for (let j = 0; j < cnt; j++) { const q = lerp(sg.a, sg.b, (j + 0.5) / cnt); if (j % 2 === 0) painting('HALL', q, 1.6, 2.5, 3.4); else wallArt('HALL', q, ART[n++ % 3], 3.2); } }); }
    [[31, 40], [65, 40], [31, 6], [65, 26]].forEach(q => urn('HALL', q));
    // Cinema (v6.1): straight stadium tiers, a centre aisle with real steps, rows of seats with arms, an exact 21:9 screen (16.8 x 7.2 m) in an
    // extruded proscenium with pleated curtains and a valance, a stage with steps; the pool basin above is boxed in with a plaster soffit
    {
      const S = byId.CIN, sl = S.slope, cy = 14.25, F2 = 'Props/CIN', top = ZG + HG, SWD = 16.8, SHT = 7.2, sb = ZB + 1.5;
      box('Cinema_Stage', F2, [26.75, cy], ZB, [2.5, 19, 1.0], 0, 'darkwood', 0);
      box('Cinema_StageLip', F2, [25.45, cy], ZB + 0.9, [0.12, 19.2, 0.12], 0, 'gold', 0);
      [-1, 1].forEach(sg => { for (let k = 0; k < 5; k++) box(`Cinema_StageStep${sg > 0 ? 'S' : 'N'}${k}`, F2, [26.75, cy + sg * (9.65 + k * 0.3)], ZB, [2.5, 0.3, 1.0 - k * 0.2], 0, 'darkwood', 0); });
      colliders.push({ a: [26.75, cy - 9.4], b: [26.75, cy + 9.4], r: 1.25, z0: ZB, z1: ZB + 1 });
      box('Cinema_Screen', F2, [27.8, cy], sb, [0.08, SWD, SHT], 0, 'bigscreen', 0);
      // proscenium: a gold inner frame 0.3 m deep, a darkwood outer frame 0.6 m deep
      box('Cinema_FrameTop', F2, [27.7, cy], sb + SHT, [0.3, SWD + 0.7, 0.35], 0, 'gold', 0); box('Cinema_FrameBottom', F2, [27.7, cy], sb - 0.35, [0.3, SWD + 0.7, 0.35], 0, 'gold', 0);
      [-1, 1].forEach(sg => box(`Cinema_FrameSide${sg > 0 ? 'S' : 'N'}`, F2, [27.7, cy + sg * (SWD / 2 + 0.175)], sb, [0.3, 0.35, SHT], 0, 'gold', 0));
      box('Cinema_ProsceniumTop', F2, [27.55, cy], sb + SHT + 0.35, [0.6, SWD + 2.1, 0.7], 0, 'darkwood', 0);
      [-1, 1].forEach(sg => box(`Cinema_ProsceniumSide${sg > 0 ? 'S' : 'N'}`, F2, [27.55, cy + sg * (SWD / 2 + 0.7)], sb - 0.35, [0.6, 0.7, SHT + 1.05], 0, 'darkwood', 0));
      // pleated velvet curtains each side of the frame, and a pleated valance across the top
      [-1, 1].forEach(sg => { for (let k = 0; k < 6; k++) box(`Cinema_Curtain${sg > 0 ? 'S' : 'N'}${k}`, F2, [27.1 + (k % 2) * 0.2, cy + sg * (SWD / 2 + 1.25 + k * 0.26)], ZB + 1, [0.12, 0.3, top - ZB - 1.6], 0, 'velvet', 0); });
      for (let y = 3.5, k = 0; y < 25.2; y += 0.42, k++) box(`Cinema_Valance${k}`, F2, [27.2 + (k % 2) * 0.15, y], top - 1.4, [0.12, 0.46, 1.0], 0, 'velvet', 0);
      // seats: on each tier, rows of 7 seats each side of the centre aisle, a gap after the third seat; seats face the screen (east)
      for (let k = 0; k < sl.steps; k++) {
        const x = sl.from[0] - sl.L * (k + 0.55) / sl.steps, z = sl.h0 + (sl.h1 - sl.h0) * (k + 0.5) / sl.steps;
        [-1, 1].forEach(sg => {
          const ys = []; for (let j = 0; j < 7; j++) ys.push(cy + sg * (1.1 + j * 0.62 + (j >= 3 ? 0.55 : 0)));
          ys.forEach((y, j) => {
            const tag = `${k}_${sg > 0 ? 'S' : 'N'}${j}`;
            box(`Cinema_SeatBase${tag}`, F2, [x, y], z, [0.4, 0.42, 0.3], 0, 'darkwood', 0);
            box(`Cinema_Seat${tag}`, F2, [x, y], z + 0.3, [0.5, 0.52, 0.14], 0, 'velvet', 0);
            box(`Cinema_SeatBack${tag}`, F2, [x - 0.27, y], z + 0.3, [0.1, 0.52, 0.8], 0, 'velvet', 0);
            box(`Cinema_SeatArm${tag}`, F2, [x, y + sg * 0.29], z + 0.44, [0.5, 0.06, 0.22], 0, 'mahogany', 0);
          });
          colliders.push({ a: [x, ys[0]], b: [x, ys[ys.length - 1]], r: 0.35, z0: z, z1: z + 1 });
        });
      }
      // the centre aisle: 4 steps of 0.1875 m per tier (0.425 m deep), each with a small step light
      for (let k = 0, n = Math.round((sl.h1 - sl.h0) / 0.1875); k < n; k++) {
        const x1 = sl.from[0] - k * 0.425, x0 = x1 - 0.425, zt = sl.h0 + (k + 1) * 0.1875;
        box(`Cinema_AisleStep${k}`, F2, [(x0 + x1) / 2, cy], ZB - 0.1, [0.43, 1.6, zt - ZB + 0.1], 0, 'velvet', 0);
        if (k % 2 === 0) [-1, 1].forEach(sg => box(`Cinema_AisleLight${k}${sg > 0 ? 'S' : 'N'}`, F2, [x1 - 0.02, cy + sg * 0.75], zt - 0.12, [0.04, 0.08, 0.05], 0, 'lamp', 0));
      }
      // acoustic panels in an even row on the side walls, a fixed height above the floor below them
      [[5.5, 3.1], [21.5, 3.1], [24.5, 3.1], [10, 25.4], [13, 25.4], [16, 25.4], [19, 25.4]].forEach(([x, y], k) => putWall('CIN', [x, y], () => {
        const z = floorAt(S, [x, cy]) + 1.8, o = y < cy ? 0.15 : -0.15;
        M('cube', `Cinema_Panel${k}`, F2, [x, y + o, z + 1.2], [1.6, 0.08, 2.4], 0, 'fabric', 0);
        M('cube', `Cinema_PanelFrame${k}`, F2, [x, y + o * 0.8, z + 1.2], [1.76, 0.05, 2.56], 0, 'gold', 0);
      }));
      // (v6.7: under the pool basin the ceiling is lower, the coffered basin soffit at BASIN - 0.4: the spots there hang from it, not up in the pool)
      [8, cy, 20.5].forEach((y, k) => { const ceil = inPoly([14, y], POOL_BASIN) ? BASIN - 0.7 : top, mount = [14, y, ceil - 0.4], tgt = [27.7, y, sb + SHT / 2], o = aim([mount[0] - tgt[0], mount[1] - tgt[1], mount[2] - tgt[2]]); M('cone', `Cinema_Spot${k}`, F2, mount, [0.45, 0.45, 0.6], o.yaw, 'iron', 0, { pitch: o.pitch }); box(`Cinema_SpotRod${k}`, F2, [14, y], ceil - 0.2, [0.05, 0.05, 0.2], 0, 'iron', 0); });
      [[0.1, 8], [0.1, 10.6], [0.1, 18], [0.1, 20.6]].forEach(q => painting('CIN', q, 0.9, 1.3, 2.0));
      box('Cinema_BoothWindow', F2, [0.14, cy], ZG + 4.2, [0.05, 2.4, 0.9], 0, 'glass', 0);
      [[1.6, 9], [1.6, 19.5]].forEach(q => plant('CIN', q, false));
      put('CIN', [2.2, 22.5], 0.6, (p, lv, z) => {
        box(nm('CIN', 'Counter'), F2, p, z, [0.7, 2.2, 1.05], 0, 'darkwood', lv, 0.6);
        box(nm('CIN', 'CounterTop'), F2, p, z + 1.05, [0.8, 2.3, 0.06], 0, 'marble', lv);
        box(nm('CIN', 'Popcorn'), F2, [p[0], p[1] - 0.5], z + 1.11, [0.5, 0.5, 0.7], 0, 'glass', lv);
        [[0, 0.3], [0.12, 0.55], [-0.1, 0.75]].forEach(([dx, dy]) => cyl(nm('CIN', 'Cup'), F2, [p[0] + dx, p[1] + dy], z + 1.11, 0.12, 0.2, 'paper', lv, 0, MORPH));
      });
      // the pool basin above: plaster cladding round it down to the soffit, downlights in the soffit (no tile shows in the cinema)
      edges(POOL_BASIN).forEach(([a, b], i) => { const L2 = len(sub(b, a)); if (L2 < 0.2) return; const n = perp(norm(sub(b, a))), c = lerp(a, b, 0.5), o = inPoly(add(c, mul(n, 0.3)), POOL_BASIN) ? mul(n, -0.22) : mul(n, 0.22); M('cube', `Cinema_BasinClad${i}`, F2, [c[0] + o[0], c[1] + o[1], (BASIN - 0.5 + top) / 2], [L2 + 0.05, 0.1, top - BASIN + 0.5], yawOf(a, b), 'plaster', 0); });
      for (let x = 8.5; x < 24; x += 3) for (let y = 11.5; y < 21; y += 3) cyl(`Cinema_Downlight_${x}_${y}`, F2, [x, y], BASIN - 0.56, 0.28, 0.06, 'lamp', 0);
    }
    // Discussion room: oval table with 12 high-back chairs, projector wall, status desk, map table, bookshelves, globe, drinks trolley
    {
      const c = [14, 41.75];
      // the projector screen (v6 fix): a dark frame standing 0.18 m off the wall, a bezel, the screen set in it, a valance and a ledge
      [[0, 4.65, 10.4, 0.3], [0, 0.85, 10.4, 0.3]].forEach(([dy, z0, w, hh], k) => box(`Disc_ScreenFrameH${k}`, 'Props/DISC', [0.19, c[1]], ZG + z0, [0.18, w, hh], 0, 'darkwood', 0));
      [-5.05, 5.05].forEach((dy, k) => box(`Disc_ScreenFrameV${k}`, 'Props/DISC', [0.19, c[1] + dy], ZG + 1.15, [0.18, 0.3, 3.5], 0, 'darkwood', 0));
      box('Disc_ScreenBezel', 'Props/DISC', [0.16, c[1]], ZG + 1.05, [0.06, 9.95, 3.7], 0, 'console', 0);
      box('Disc_ProjectorWall', 'Props/DISC', [0.21, c[1]], ZG + 1.15, [0.04, 9.8, 3.5], 0, 'bigscreen', 0);
      box('Disc_ScreenValance', 'Props/DISC', [0.33, c[1]], ZG + 4.95, [0.46, 10.8, 0.45], 0, 'velvet', 0);
      box('Disc_ScreenLedge', 'Props/DISC', [0.3, c[1]], ZG + 0.75, [0.4, 10.6, 0.1], 0, 'darkwood', 0);
      wallItems.push({ at: [0, c[1]], u: [0, 1], n: [1, 0], hw: 5.45, z0: ZG + 0.7, z1: ZG + 5.45, kind: 'screen' });
      box('Disc_Projector', 'Props/DISC', c, ZG + HG - 0.6, [0.6, 0.6, 0.3], 0, 'console', 0);
      M('cylinder', 'Disc_TableTop', 'Props/DISC', [c[0], c[1], ZG + 0.74], [10, 3.6, 0.08], 0, 'mahogany', 0);
      [11, 17].forEach((x, k) => box(`Disc_TablePedestal${k}`, 'Props/DISC', [x, c[1]], ZG, [0.6, 0.6, 0.7], 0, 'mahogany', 0));
      colliders.push({ a: [10, c[1]], b: [18, c[1]], r: 1.6, z0: ZG, z1: ZG + 0.8 });
      for (let k = 0; k < 12; k++) { const a = (k + 0.5) / 12 * 2 * Math.PI, q = [c[0] + Math.cos(a) * 6.2, c[1] + Math.sin(a) * 2.9]; chair('DISC', q, Math.atan2(Math.sin(a), Math.cos(a)) * 180 / Math.PI - 90, 'leather'); }
      [[12, 41.6], [15.5, 42.1], [17.2, 41.4]].forEach(q => onTop('DISC', q, 'cube', [0.5, 0.35, 0.02], 'paper', 0.78));
      box('Disc_Desk', 'Props/DISC', [21, 50.6], ZG, [3.2, 1.0, 0.8], 0, 'darkwood', 0, 0.6);
      box('Disc_DeskScreen', 'Props/DISC', [21, 50.8], ZG + 0.8, [1.6, 0.08, 0.6], 0, 'screen', 0);
      table('DISC', [22.5, 35.5], [2.4, 1.6, 0.9], 0, 'darkwood');
      [[22, 35.2], [23, 35.8]].forEach(q => onTop('DISC', q, 'cube', [0.9, 0.7, 0.02], 'paper', 0.9));
      [[3.6, 30.85], [7.4, 30.85], [20.6, 30.85], [24.4, 30.85], [27.65, 33.6], [27.65, 36.4]].forEach(q => shelf('DISC', q, 2.4, 3.0));
      [[22, 52.9], [25.5, 52.9], [12, 55.4]].forEach(q => painting('DISC', q, 1.4, 1.0, 3.6));
      put('DISC', [9, 52], 0.4, (p, lv, z) => { cyl(nm('DISC', 'GlobeStand'), F('DISC'), p, z, 0.5, 0.8, 'darkwood', lv, 0.3); ball(nm('DISC', 'Globe'), F('DISC'), p, z + 0.8, 0.6, 'paper', lv, MORPH); });
      put('DISC', [16, 52], 0.5, (p, lv, z) => { box(nm('DISC', 'Trolley'), F('DISC'), p, z + 0.7, [1.0, 0.6, 0.05], 0, 'brass', lv, 0.4); [[-0.3, 0], [0, 0.1], [0.3, -0.05]].forEach(([dx, dy]) => cyl(nm('DISC', 'Decanter'), F('DISC'), [p[0] + dx, p[1] + dy], z + 0.75, 0.14, 0.3, 'glass', lv, 0, MORPH)); });
      [[1.6, 32], [26.4, 32], [26.4, 51.2]].forEach(q => plant('DISC', q, true));
    }
    // Vault: round vault door, shops, lockers, deposit wall, gold bars, crates, a counting table with cash stacks
    {
      cyl('Vault_Ring', 'Props/VAULT', [82, 14], ZG, 5, 0.3, 'steel', 0, 2.5);
      M('cylinder', 'Vault_Door', 'Props/VAULT', [82, 14, ZG + 1.4], [2.6, 2.6, 2.2], 0, 'steel', 0);
      box('Vault_PlayerShop', 'Props/VAULT', [72, 17], ZG, [0.9, 5, 1.05], 0, 'darkwood', 0, 0.5);
      box('Vault_DemonShop', 'Props/VAULT', [92.4, 16], ZG, [0.9, 5, 1.05], 0, 'velvet', 0, 0.5);
      for (let i = 0; i < 8; i++) box(`Vault_Locker${i}`, 'Props/VAULT', [80 + i * 1.3, 24.85], ZG, [1.2, 0.6, 2.2], 0, 'steel', 0, 0.4);
      box('Vault_DepositWall', 'Props/VAULT', [95.65, 15], ZG, [0.5, 7, 3.0], 0, 'steel', 0);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) box(`Vault_Deposit_${r}_${c}`, 'Props/VAULT', [95.38, 12 + c], ZG + 0.4 + r * 0.9, [0.06, 0.85, 0.7], 0, 'metal', 0);
      cluster([[80.5, 5], [81.8, 5], [81.1, 6], [83.4, 5.2]], q => small('VAULT', q, 'cube', [0.9, 0.5, 0.35], 'gold'));
      cluster([[71, 22.6], [72.3, 22.6], [71.6, 23.7], [73.6, 22.7]], q => crate('VAULT', q, 0.8));
      table('VAULT', [86, 20], [2.4, 1.2, 0.9], 0, 'steel', 0.8);
      [[85.4, 19.8], [85.9, 20.2], [86.5, 19.9], [87, 20.2]].forEach(q => onTop('VAULT', q, 'cube', [0.4, 0.2, 0.12], 'paper', 0.9));
    }
    // Kitchen: island with a hanging pot rack, stove with a copper hood, counters, cabinets, pantry, a dining table in the bay; pots, sacks, barrels, herbs
    {
      const K = 'KITCH', F2 = 'Props/KITCH';
      box('Kitchen_CounterE', F2, [95.3, 40], ZG, [0.8, 12, 0.95], 0, 'marble', 0, 0.4);
      box('Kitchen_CounterS', F2, [73.5, 52.4], ZG, [10, 0.8, 0.95], 0, 'marble', 0, 0.4);
      box('Kitchen_Island', F2, [82, 41.5], ZG, [6, 2.2, 0.95], 0, 'wood', 0, 1.3);
      box('Kitchen_IslandTop', F2, [82, 41.5], ZG + 0.95, [6.2, 2.4, 0.06], 0, 'marble', 0);
      box('Kitchen_Stove', F2, [89.5, 31.1], ZG, [2.4, 0.8, 0.95], 0, 'stone', 0, 0.5);
      box('Kitchen_HoodLow', F2, [89.5, 31.1], ZG + 2.0, [2.6, 1.0, 0.4], 0, 'copper', 0);
      box('Kitchen_HoodHigh', F2, [89.5, 30.95], ZG + 2.4, [1.4, 0.6, 1.4], 0, 'copper', 0);
      box('Kitchen_Fridge', F2, [93.6, 31.2], ZG, [1.2, 0.8, 2.1], 0, 'steel', 0, 0.6);
      for (let k = 0; k < 5; k++) box(`Kitchen_Cabinet${k}`, F2, [95.5, 34.6 + k * 2.3], ZG + 1.9, [0.4, 2.1, 0.9], 0, 'wood', 0);
      shelf(K, [68.35, 34.5], 2.4, 2.6, 'wood'); shelf(K, [68.35, 50.6], 2.4, 2.6, 'wood');
      box('Kitchen_PotRack', F2, [82, 41.5], ZG + 2.6, [5, 0.1, 0.08], 0, 'metal', 0);
      [79.8, 84.2].forEach((x, k) => box(`Kitchen_RackChain${k}`, F2, [x, 41.5], ZG + 2.66, [0.04, 0.04, HG - 2.66], 0, 'iron', 0));
      [80, 81, 82, 83, 84].forEach((x, k) => box(`Kitchen_Pan${k}`, F2, [x, 41.5], ZG + 2.1, [0.36, 0.04, 0.45], 0, 'copper', 0, 0, MORPH));
      cluster([[80.4, 41.2], [81.4, 41.8], [82.4, 41.2], [83.4, 41.8], [84.2, 41.3]], q => onTop(K, q, 'cylinder', [0.4, 0.4, 0.3], 'copper', 1.01));
      cluster([[70.8, 48.6], [71.6, 48.2], [70.6, 47.8]], q => small(K, q, 'cylinder', [0.4, 0.4, 0.4], 'wood'));
      cluster([[70.2, 37.5], [71, 37.3], [70.5, 38.3], [71.5, 38.1], [71.2, 36.6]], q => small(K, q, 'cube', [0.55, 0.4, 0.7], 'canvas'));
      cluster([[93.5, 49.6], [94.6, 49.6], [94, 50.6]], q => small(K, q, 'cylinder', [0.7, 0.7, 0.9], 'wood'));
      cluster([[70.5, 52.4], [71.5, 52.4], [72.5, 52.4]], q => onTop(K, q, 'cylinder', [0.22, 0.22, 0.22], 'terracotta', 0.95));
      [[75, 52.4], [75.6, 52.4], [77.5, 52.4]].forEach((q, k) => cyl(`Kitchen_Plates${k}`, F2, q, ZG + 0.95, 0.3, 0.16, 'marble', 0, 0, MORPH));
      [[95.3, 36], [95.3, 36.3], [95.3, 36.6], [95.3, 36.9]].forEach((q, k) => { cyl(`Kitchen_Wine${k}`, F2, q, ZG + 0.95, 0.09, 0.3, 'glass_green', 0, 0, MORPH); cyl(`Kitchen_WineNeck${k}`, F2, q, ZG + 1.25, 0.03, 0.1, 'glass_green', 0, 0, MORPH); });
      // the dining table in the bay, a butcher block, a bread oven
      put(K, [84, 52], 0.9, (p, lv, z) => { box(nm(K, 'DiningTop'), F2, p, z + 0.74, [4.6, 1.3, 0.06], 0, 'mahogany', lv, 0.9); [-1.9, 1.9].forEach(dx => box(nm(K, 'DiningLeg'), F2, [p[0] + dx, p[1]], z, [0.2, 1.0, 0.74], 0, 'mahogany', lv)); });
      [[82.2, 50.5], [84, 50.5], [85.8, 50.5], [82.2, 53.6], [84, 53.6], [85.8, 53.6]].forEach((q, k) => chair(K, q, k < 3 ? 180 : 0, 'wood'));
      put(K, [74, 44], 0.6, (p, lv, z) => box(nm(K, 'ButcherBlock'), F2, p, z, [1.2, 1.2, 0.9], 0, 'wood', lv, 0.6));
      put(K, [88, 52.3], 0.8, (p, lv, z) => { box(nm(K, 'BreadOven'), F2, p, z, [1.8, 1.0, 1.6], 0, 'stone', lv, 0.8); cone(nm(K, 'OvenFlue'), F2, p, z + 1.6, 0.9, 0.8, 'stone', lv); });
    }
    // porch: benches, wall lanterns, urns, a coat stand, an umbrella stand
    [[42.6, 63], [53.4, 63]].forEach(q => bench('ENTRY', q, 90, 'stone'));
    [[41.15, 64.5], [54.85, 64.5]].forEach((q, k) => box(`Entry_Lantern${k}`, 'Props/ENTRY', q, ZP + 2.2, [0.25, 0.25, 0.45], 0, 'lamp', 0));
    [[42.4, 67.2], [53.6, 67.2], [42.4, 58.6], [53.6, 58.6]].forEach(q => urn('ENTRY', q));
    small('ENTRY', [42.5, 60.6], 'cylinder', [0.4, 0.4, 1.8], 'darkwood'); small('ENTRY', [53.5, 60.6], 'cylinder', [0.35, 0.35, 0.6], 'brass');
    // passages (v6.1): portraits alternating with wall art on the solid bays between doors (both walls), a console table, planters, clutter
    ['WP', 'EP', 'UWP', 'UEP'].forEach(room => {
      const S = byId[room], xs = S.poly.map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = 25.5, y1 = 30.5, lv = S.levels[0];
      const doorsHere = def.openings.filter(o => o.level === lv && (Math.abs(o.at[1] - y0) < 0.05 || Math.abs(o.at[1] - y1) < 0.05) && o.at[0] > x0 && o.at[0] < x1);
      const ART = ['portrait', 'medallion', 'portrait', 'stag', 'portrait', 'halberds'];
      let n = 0;
      [[y0 + 0.1, y0], [y1 - 0.1, y1]].forEach(([yw, yWall]) => {
        for (let x = x0 + 2.5; x <= x1 - 2.5; x += 4.5) {
          if (doorsHere.some(o => Math.abs(o.at[1] - yWall) < 0.05 && Math.abs(o.at[0] - x) < 3.6)) continue;
          const kind = ART[n++ % ART.length];
          if (kind === 'portrait') painting(room, [x, yw], 1.1, 0.8, 1.9); else wallArt(room, [x, yw], kind, 2.0);
        }
      });
      const inner = x0 < 30 ? x1 : x0, outer = x0 < 30 ? x0 : x1, dir = x0 < 30 ? -1 : 1;
      { const x = [6, 9, 12, 15].map(o => inner + dir * o).find(x2 => !doorsHere.some(o => Math.abs(o.at[1] - y0) < 0.05 && Math.abs(o.at[0] - x2) < 4.6) && !(def.chainSpots || []).some(c => len(sub(c.at, [x2, y0])) < 3)); if (x !== undefined) console2(room, [x, y0 + 0.3], 1.8); }
      plant(room, [outer - dir * 0.8, y1 - 0.8], false); plant(room, [outer - dir * 0.8, y0 + 0.8], false);
      // keep the terrace stair's mouth clear (no blockage on the way up): the cluster stands beside the mouth, along the wall
      const stairMouth = def.spaces.some(st => st.kind === 'stairs' && st.from && Math.abs(st.from[1] - y1) < 0.05 && st.from[0] > x0 && st.from[0] < x1);
      scatter(room, stairMouth ? [inner + dir * 7.6, y1 - 0.7] : [inner + dir * 2.2, y1 - 0.7], ['crate', 'pot', 'books']);
    });
    // statues: the Grand Hall's corners and both sides of each up flight; on the balcony beside the pillars
    [[32, 3.6, 'armour'], [64, 3.6, 'armour'], [32, 52.6, 'figure'], [62.5, 50.5, 'figure'], [38.5, 21.5, 'bust'], [45.5, 21.5, 'bust'], [50.5, 21.5, 'bust'], [57.5, 21.5, 'bust']].forEach(([x, y, k]) => statue('HALL', [x, y], k));
    [[46, 9.6, 'bust'], [50, 9.6, 'bust'], [46, 38.4, 'figure'], [50, 38.4, 'figure']].forEach(([x, y, k]) => statue('UH', [x, y], k));
    wallClock('HALL', [28.1, 24], 4.6); wallClock('UH', [48, 43.9], 3.8);
    // clutter to turn into (clusters of 3-5, off the walking lines)
    [['HALL', [33, 46], ['vase', 'books', 'umbrella']], ['HALL', [63, 46], ['globe', 'vase', 'books']], ['HALL', [34, 8.5], ['vase', 'plant', 'books']], ['HALL', [62, 8.5], ['umbrella', 'vase', 'pot']],
     ['UH', [30.6, 37.6], ['vase', 'books', 'plant']], ['UH', [65.4, 37.6], ['globe', 'vase', 'books']], ['UH', [42, 41.6], ['books', 'vase']], ['UH', [54, 41.6], ['vase', 'umbrella']],
     ['BC', [44, 42.8], ['drum', 'bucket', 'toolbox']], ['BC', [52, 42.8], ['crate', 'drum', 'bucket']], ['BWP', [30, 26.2], ['crate', 'bucket', 'toolbox']], ['BEP', [94.5, 26.2], ['crate', 'drum']],
     ['TER', [29.6, 30], ['crate', 'pot', 'toolbox']], ['TER', [66.4, 30], ['crate', 'plant', 'bucket']], ['TER', [42, 54.6], ['pot', 'crate']], ['TER', [54, 54.6], ['crate', 'pot']]].forEach(([r, q, ks]) => scatter(r, q, ks));
    [['HALL', [33, 30], 90], ['HALL', [63, 30], -90], ['UH', [30.4, 32.5], 90], ['UH', [65.6, 32.5], -90]].forEach(([r, q, y]) => { armchair(r, q, y); table(r, add(q, [0, 1.2]), [0.6, 0.6, 0.6], 0, 'darkwood'); });
    [[45.5, 54.4], [50.5, 54.4]].forEach(q => chair('TER', q, 0, 'wood'));
    put('TER', [36.2, 54.4], 0.8, (p, lv, z) => { box(nm('TER', 'ToolCart'), 'Props/TER', p, z + 0.4, [1.4, 0.8, 0.5], 0, 'wood', lv, 0, MORPH); [-0.55, 0.55].forEach(d => M('cylinder', nm('TER', 'CartWheel'), 'Props/TER', [p[0] + d, p[1], z + 0.25], [0.5, 0.5, 0.08], 90, 'iron', lv, { pitch: 90, morph: true })); });

    // ---------- upper floor (+10) ----------
    // balcony: sofas on the walkways, console tables, grandfather clocks, painting rows, planters at the corner pillars, rugs
    sofa('UH', [31.4, 24], 90); sofa('UH', [64.6, 24], -90);
    table('UH', [33.8, 24], [1.0, 1.6, 0.45], 0, 'wood', 0.6); table('UH', [62.2, 24], [1.0, 1.6, 0.45], 0, 'wood', 0.6);
    console2('UH', [44, 43.55], 1.8); console2('UH', [52, 43.55], 1.8);
    clock('UH', [40.5, 0.5]); clock('UH', [55.5, 0.5]);
    [[38.5, 0.1], [58, 0.1], [62, 0.1], [66, 0.1], [28.1, 10], [28.1, 13.5], [67.9, 10], [67.9, 13.5], [28.1, 32], [67.9, 32]].forEach(q => painting('UH', q, 1.3, 1.0, 2.0));
    [[35.6, 10.6], [60.4, 10.6], [35.6, 37.4], [60.4, 37.4]].forEach(q => plant('UH', q, false));
    // Gallery: pedestals with busts, glass cases, stanchions, a viewing bench, a salon wall of paintings, pedestal ferns
    [[43, 46.4], [48, 46.4], [53, 46.4], [43, 53.6], [53, 53.6]].forEach(q => put('GALL', q, 0.4, (p, lv, z) => {
      box(nm('GALL', 'PedestalBase'), 'Props/GALL', p, z, [0.7, 0.7, 0.15], 0, 'marble', lv, 0.4);
      box(nm('GALL', 'Pedestal'), 'Props/GALL', p, z + 0.15, [0.5, 0.5, 0.8], 0, 'marble', lv);
      box(nm('GALL', 'PedestalTop'), 'Props/GALL', p, z + 0.95, [0.66, 0.66, 0.15], 0, 'marble', lv);
      const from = meshes.length; ball(nm('GALL', 'Bust'), 'Props/GALL', p, z + 1.1, 0.55, 'marble', lv, MORPH);
      toSwap(from, { area: 'GALL', at: [p[0], p[1], z + 1.1], yaw: 0, maxBounds: [0.66, 0.66, 1.0], level: lv });   // a bust on a gallery pedestal
    }));
    [[45.5, 50], [50.5, 50]].forEach(q => put('GALL', q, 0.5, (p, lv, z) => { box(nm('GALL', 'CaseBase'), 'Props/GALL', p, z, [1.0, 0.7, 0.9], 0, 'darkwood', lv, 0.5); box(nm('GALL', 'CaseGlass'), 'Props/GALL', p, z + 0.9, [0.96, 0.66, 0.6], 0, 'glass', lv); }));
    bench('GALL', [48, 52], 0, 'velvet');
    [44, 48, 52].forEach(x => put('GALL', [x, 48], 0.1, (p, lv, z) => { cyl(nm('GALL', 'Stanchion'), 'Props/GALL', p, z, 0.08, 1.0, 'gold', lv); }));
    box('Gallery_Rope', 'Props/GALL', [48, 48], ZU + 0.85, [8, 0.04, 0.04], 0, 'velvet', 1);
    // the salon wall is the Gallery's back (north) wall: the front wall has its 3 windows; one painting in each gap between them
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) { const w = [1.6, 1.0, 1.3, 0.8, 1.4, 1.1, 1.2][(c + r) % 7], h = [1.1, 1.4, 0.9, 1.2, 0.8, 1.0, 1.3][(c * 2 + r) % 7]; painting('GALL', [40.8 + c * 2.4, 44.1], w, h, 1.3 + r * 1.5); }
    [45, 51].forEach(x => painting('GALL', [x, 55.9], 1.2, 1.6, 2.4));
    [[40.4, 54.6], [55.6, 54.6]].forEach(q => plant('GALL', q, true));
    // Pool (v6.1, re-centred): loungers in rows on the north and south decks, towel racks, side tables, brass ladders on the long sides, lane ropes,
    // poolside lanterns, steam, palms
    {
      const P0 = 'POOL', F2 = 'Props/POOL', wz = BASIN + POOL_DEPTH;
      const lounger = (at, yaw) => put(P0, at, 0.5, (p, lv, z) => { box(nm(P0, 'Lounger'), F2, p, z + 0.25, [2, 0.75, 0.12], yaw, 'wood', lv, 0, MORPH); box(nm(P0, 'LoungerBack'), F2, add(p, rot([-0.85, 0], yaw)), z + 0.3, [0.3, 0.7, 0.5], yaw, 'wood', lv, 0, MORPH); box(nm(P0, 'LoungerLegs'), F2, p, z, [1.8, 0.6, 0.25], yaw, 'wood', lv, 0, MORPH); });
      [8, 11, 20, 23].forEach(x => lounger([x, 8.2], 90));
      [14, 17, 20, 23].forEach(x => lounger([x, 23.8], -90));
      [[9.5, 8.2], [21.5, 8.2], [15.5, 23.8]].forEach(q => small(P0, q, 'cylinder', [0.5, 0.5, 0.5], 'marble'));
      [[26.9, 11], [26.9, 14]].forEach(q => put(P0, q, 0.4, (p, lv, z) => { box(nm(P0, 'TowelRack'), F2, p, z, [0.3, 1.2, 1.2], 0, 'wood', lv, 0.4); box(nm(P0, 'Towel'), F2, p, z + 0.5, [0.34, 1.0, 0.6], 0, 'canvas', lv, 0, MORPH); }));
      [[26.6, 7.8], [26.6, 24.4], [5.6, 8.6], [13.4, 5.2], [14.6, 5.2]].forEach(q => plant(P0, q, true));
      // (v6.7, the user's pick: no ladders in the pool; the west and east steps lead in and out)
      [13, 19].forEach((y, k) => { box(`Pool_LaneRope${k}`, F2, [15.75, y], wz - 0.01, [10.8, 0.03, 0.03], 0, 'rope', 1); for (let x = 10.6; x < 21.1; x += 0.5) ball(`Pool_Float${k}_${round(x)}`, F2, [x, y], wz - 0.07, 0.14, 'float', 1); });
      [[4.6, 11], [4.6, 21], [26.9, 21.5], [26, 8.6]].forEach(q => put(P0, q, 0.2, (p, lv, z) => { cyl(nm(P0, 'LanternPost'), F2, p, z, 0.1, 1.6, 'iron', lv); box(nm(P0, 'Lantern'), F2, p, z + 1.6, [0.3, 0.3, 0.4], 0, 'lamp', lv); cone(nm(P0, 'LanternCap'), F2, p, z + 2.0, 0.4, 0.25, 'iron', lv); }));
      [[17, 11, 0.25], [15, 9, 0.55], [12, 6, 0.9]].forEach(([w, d, h], k) => box(`Pool_Steam${k}`, F2, [15.75, 16], wz + h, [w, d, 0.02], 0, 'steam', 1));
    }
    // Security (v6.1, inside the loggia): a wall of CRTs and camera screens, two L-shaped desks with monitors and rolling chairs, server racks,
    // blueprint boards, a lit status map, a radio table in the bay, reel machines, a door-lock panel, a key cabinet, a cable tray, mugs and clipboards
    {
      const R0 = 'SEC', F2 = 'Props/SEC', z0 = ZU;
      // the camera wall (v6 fix): a dark frame standing 0.2 m off the wall, a bezel, the screen set in it, a hood on top, posts at the sides
      box('Sec_CameraBezel', F2, [3.68, 39], z0 + 2.05, [0.12, 9.3, 2.7], 0, 'console', 1);
      box('Sec_CameraWall', F2, [3.76, 39], z0 + 2.2, [0.04, 9, 2.4], 0, 'screen', 1);
      [[z0 + 4.6, 0.25], [z0 + 1.85, 0.2]].forEach(([z, hh], k) => box(`Sec_CameraFrameH${k}`, F2, [3.72, 39], z, [0.24, 9.6, hh], 0, 'darkwood', 1));
      [-4.7, 4.7].forEach((dy, k) => box(`Sec_CameraFrameV${k}`, F2, [3.72, 39 + dy], z0 + 1.85, [0.24, 0.25, 3.0], 0, 'darkwood', 1));
      box('Sec_CameraHood', F2, [3.85, 39], z0 + 4.85, [0.5, 9.9, 0.3], 0, 'console', 1);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) box(`Sec_CameraDivider${r}_${c}`, F2, [3.79, 34.5 + c * 1.5 + 0.75], z0 + 2.2 + r * 0.8, [0.02, 0.04, 0.8], 0, 'console', 1);
      wallItems.push({ at: [3.5, 39], u: [0, 1], n: [1, 0], hw: 4.95, z0: z0 + 1.8, z1: z0 + 5.2, kind: 'screen' });
      box('Sec_CRTCabinet', F2, [4.25, 39], z0, [0.9, 9, 0.8], 0, 'console', 1, 0.5);
      for (let r = 0; r < 2; r++) for (let c = 0; c < 8; c++) { const q = [4.25, 35.4 + c * 1.03]; box(`Sec_CRT${r}_${c}`, F2, q, z0 + 0.8 + r * 0.62, [0.7, 0.9, 0.58], 0, 'console', 1, 0, MORPH); box(`Sec_CRTGlass${r}_${c}`, F2, [4.61, q[1]], z0 + 0.86 + r * 0.62, [0.02, 0.7, 0.44], 0, 'screen', 1); }
      [[9.5, 37], [17.5, 37]].forEach(([x, y], k) => {
        box(`Sec_DeskLong${k}`, F2, [x, y], z0 + 0.74, [5.4, 0.9, 0.06], 0, 'darkwood', 1); box(`Sec_DeskReturn${k}`, F2, [x + 2.25, y + 1.7], z0 + 0.74, [0.9, 2.5, 0.06], 0, 'darkwood', 1);
        [[x - 2.5, y], [x + 2.5, y], [x + 2.5, y + 2.8]].forEach((q, j) => box(`Sec_DeskLeg${k}${j}`, F2, q, z0, [0.08, 0.8, 0.74], 0, 'darkwood', 1));
        colliders.push({ a: [x - 2.5, y], b: [x + 2.5, y], r: 0.5, z0, z1: z0 + 0.8 }, { a: [x + 2.25, y], b: [x + 2.25, y + 2.9], r: 0.5, z0, z1: z0 + 0.8 });
        [-1.6, 0, 1.6].forEach(d => monitor(R0, [x + d, y - 0.15], 180, z0 + 0.8, 1));
        chair(R0, [x, y + 1.2], 0, 'leather');
        [[x - 2, y + 0.1], [x - 1, y + 0.2]].forEach((q, j) => { cyl(`Sec_Mug${k}${j}`, F2, q, z0 + 0.8, 0.1, 0.11, 'canvas', 1, 0, MORPH); box(`Sec_Clipboard${k}${j}`, F2, add(q, [0.3, 0.05]), z0 + 0.8, [0.24, 0.32, 0.02], 15, 'paper', 1, 0, MORPH); });
      });
      [33, 35, 37, 39, 41].forEach((y, k) => { box(`Sec_Rack${k}`, F2, [22.9, y], z0, [1.0, 0.8, 2.1], 0, 'console', 1, 0.5); for (let j = 0; j < 4; j++) box(`Sec_RackLed${k}${j}`, F2, [22.38, y - 0.2 + j * 0.13], z0 + 1.2 + j * 0.2, [0.02, 0.06, 0.04], 0, 'switch', 1); });
      [[7, 30.6], [19, 30.6]].forEach((q, k) => wallBox(`Sec_Blueprint${k}`, R0, q, z0 + 1.4, [2.2, 0.05, 1.4], 'paper'));
      wallBox('SEC_StatusMap', R0, [21, 49.4], z0 + 1.6, [3.0, 0.08, 1.8], 'screen');
      wallBox('Sec_LockPanel', R0, [25.5, 49.4], z0 + 1.2, [1.2, 0.1, 0.8], 'switch');
      { const { W, q } = wallBox('SEC_KeyCabinet', R0, [4.6, 30.6], z0 + 1.7, [0.7, 0.14, 0.9], 'darkwood'); for (let k = 0; k < 6; k++) { const h2 = add(q, mul(W.u, (k - 2.5) * 0.1)); M('cube', `SEC_Key${k}`, F2, [h2[0], h2[1], z0 + 1.6], [0.03, 0.08, 0.12], W.yaw, 'brass', 1, MORPH); } }
      put(R0, [12, 50.8], 0.6, (p, lv, z) => { box(nm(R0, 'RadioTable'), F2, p, z, [2.6, 1.0, 0.8], 0, 'wood', lv, 0.6); [-0.8, 0, 0.8].forEach((dx, j) => box(nm(R0, 'Radio'), F2, [p[0] + dx, p[1]], z + 0.8, [0.6, 0.45, 0.4], 0, j === 1 ? 'console' : 'metal', lv, 0, MORPH)); });
      [[17.6, 48.8], [19.9, 48.8]].forEach((q, k) => { box(`Sec_Reels${k}`, F2, q, z0, [1.0, 0.8, 1.6], 0, 'metal', 1, 0.5); [-0.2, 0.2].forEach((o, j) => M('cylinder', `Sec_Spool${k}${j}`, F2, [q[0] + o, q[1] - 0.42, z0 + 1.25], [0.34, 0.34, 0.03], 90, 'metal', 1, { pitch: 90, morph: true })); });
      put(R0, [21.5, 44.7], 0.4, (p, lv, z) => { box(nm(R0, 'Cabinet'), F2, p, z, [0.6, 0.7, 1.4], 0, 'steel', lv, 0.4); cyl(nm(R0, 'WiltedPlant'), F2, p, z + 1.4, 0.3, 0.35, 'plant', lv, 0, MORPH); });
      cluster([[14, 44], [14.6, 44.6], [13.4, 44.8]], q => small(R0, q, 'cube', [0.6, 0.5, 0.12], 'tyre'));
      box('SEC_CableTray', F2, [13.5, 37], z0 + HR - 0.5, [16, 0.4, 0.1], 0, 'metal', 1);
    }
    // Comms (v6.1): a radio wall on the north wall, a long desk with transceivers and chairs, an antenna rack, a chart table, a status map,
    // a key cabinet, a cable tray, mugs and clipboards
    {
      const R0 = 'COMMS', F2 = 'Props/COMMS', z0 = ZU;
      box('Comms_Radio', F2, [73.5, 7.25], z0, [6, 0.8, 1.1], 0, 'console', 1, 0.5);
      box('Comms_RadioScreen', F2, [73.5, 6.75], z0 + 1.3, [5.4, 0.08, 0.9], 0, 'screen', 1);
      box('Comms_Desk', F2, [81, 13], z0, [7, 1.4, 0.8], 0, 'darkwood', 1, 0.8);
      [[78.6, 13], [81, 13], [83.4, 13]].forEach((q, k) => box(`Comms_Transceiver${k}`, F2, q, z0 + 0.8, [0.9, 0.6, 0.35], 0, 'metal', 1));
      [78.6, 81, 83.4].forEach(x => chair(R0, [x, 14.6], 0, 'leather'));
      [[79.6, 13.2], [82.4, 12.8]].forEach((q, k) => { cyl(`COMMS_Mug${k}`, F2, q, z0 + 0.8, 0.1, 0.11, 'canvas', 1, 0, MORPH); box(`COMMS_Clipboard${k}`, F2, add(q, [0.25, 0.2]), z0 + 0.8, [0.24, 0.32, 0.02], 15, 'paper', 1, 0, MORPH); });
      put(R0, [91.9, 14], 0.4, (p, lv, z) => box(nm(R0, 'Cabinet'), F2, p, z, [0.7, 0.6, 1.4], 0, 'steel', lv, 0.4));
      put(R0, [91.7, 21], 0.6, (p, lv, z) => { box(nm(R0, 'AntennaRack'), F2, p, z, [0.8, 1.6, 2.2], 0, 'metal', lv, 0.6); for (let j = 0; j < 5; j++) box(nm(R0, 'RackLed'), F2, [p[0] - 0.42, p[1] - 0.5 + j * 0.25], z + 1.4, [0.02, 0.08, 0.05], 0, 'switch', lv); });
      table(R0, [75, 20], [2.6, 1.6, 0.9], 0, 'darkwood');
      [[74.5, 19.8], [75.6, 20.2]].forEach(q => onTop(R0, q, 'cube', [1.0, 0.8, 0.02], 'paper', 0.9));
      cluster([[72.6, 23.4], [73.3, 22.8], [72.1, 22.9]], q => small(R0, q, 'cube', [0.6, 0.5, 0.12], 'tyre'));
      wallBox('COMMS_StatusMap', R0, [68.1, 12], z0 + 2.2, [3.0, 0.08, 1.8], 'screen');
      { const { W, q } = wallBox('COMMS_KeyCabinet', R0, [72, 25.4], z0 + 1.7, [0.7, 0.14, 0.9], 'darkwood'); for (let k = 0; k < 6; k++) { const h2 = add(q, mul(W.u, (k - 2.5) * 0.1)); M('cube', `COMMS_Key${k}`, F2, [h2[0], h2[1], z0 + 1.6], [0.03, 0.08, 0.12], W.yaw, 'brass', 1, MORPH); } }
      box('COMMS_CableTray', F2, [80, 10], z0 + HR - 0.5, [12, 0.4, 0.1], 0, 'metal', 1);
    }
    // Lounge (v6.1): chesterfields round a coffee table, fireplace with a landscape above, tall bookshelves with a ladder, armchairs, a chess table
    // in the bay, a piano, a drinks cabinet, lamps
    {
      const R0 = 'LNG', F2 = 'Props/LNG';
      table(R0, [82, 40], [2.4, 1.2, 0.45], 0, 'wood', 0.8);
      sofa(R0, [82, 42.6], 0); sofa(R0, [86.6, 40], -90); sofa(R0, [77.4, 40], 90);
      fireplace(R0, [88, 30.9]); painting(R0, [88, 30.6], 2.4, 1.4, 4.6);
      [74.5, 77.7].forEach(x => shelf(R0, [x, 49.15], 2.6, 5.6)); shelf(R0, [90, 49.15], 2.6, 5.6);
      box('Lounge_Ladder', F2, [76.1, 48.7], ZU, [0.5, 0.1, 5.0], 0, 'wood', 1);
      cluster([[75.5, 35], [90.6, 45], [75.5, 46]], q => lamp(R0, q));
      cluster([[81.4, 39.9], [81.9, 40.1], [82.5, 39.9], [82.9, 40.1]], q => onTop(R0, q, 'cube', [0.3, 0.22, 0.08], 'canvas', 0.45));
      [[74.8, 36.5], [74.8, 39.5]].forEach(q => { armchair(R0, q, 90); small(R0, add(q, [0, 1.4]), 'cylinder', [0.5, 0.5, 0.6], 'darkwood'); });
      table(R0, [84, 50.8], [1.0, 1.0, 0.75], 0, 'mahogany', 0.6); chair(R0, [82.8, 50.8], 90, 'velvet'); chair(R0, [85.2, 50.8], -90, 'velvet');
      onTop(R0, [84, 50.8], 'cube', [0.6, 0.6, 0.04], 'marble', 0.75);
      put(R0, [90, 35.5], 1.2, (p, lv, z) => { box(nm(R0, 'Piano'), F2, p, z + 0.3, [1.5, 2.2, 0.7], 0, 'darkwood', lv, 1.1); box(nm(R0, 'PianoKeys'), F2, [p[0] - 0.85, p[1]], z + 0.78, [0.25, 1.3, 0.05], 0, 'plaster', lv); cyl(nm(R0, 'PianoLeg'), F2, [p[0], p[1] + 0.8], z, 0.15, 0.3, 'darkwood', lv); });
      put(R0, [91.9, 42], 0.5, (p, lv, z) => { box(nm(R0, 'DrinksCabinet'), F2, p, z, [0.6, 1.4, 1.6], 0, 'mahogany', lv, 0.5); [[0, -0.4], [0, 0], [0, 0.4]].forEach(([dx, dy]) => cyl(nm(R0, 'Bottle'), F2, [p[0] + dx, p[1] + dy], z + 1.6, 0.1, 0.3, 'glass_green', lv, 0, MORPH)); });
      cluster([[73.6, 44.8], [91.6, 47.8], [73.6, 31.6]], q => plant(R0, q, false));
    }
    // the loggias: benches, planters, lanterns between the arches; a statue in each bay
    ['LGW', 'LGE'].forEach(id => {
      const mxq = q => id === 'LGW' ? q : [96 - q[0], q[1]];
      [[1.15, 12], [1.0, 20], [1.15, 36], [1.0, 44]].forEach((q, k) => k % 2 ? plant(id, mxq(q), true) : bench(id, mxq(q), 90, 'stone'));   // by the balustrade, clear of the walkway
      [[0.9, 16], [0.9, 40], [24, 1.2], [24, 54.8]].forEach(q => put(id, mxq(q), 0.2, (p, lv, z) => { cyl(nm(id, 'LanternPost'), F(id), p, z, 0.1, 1.6, 'iron', lv); box(nm(id, 'Lantern'), F(id), p, z + 1.6, [0.3, 0.3, 0.4], 0, 'fire', lv); cone(nm(id, 'LanternCap'), F(id), p, z + 2.0, 0.4, 0.25, 'iron', lv); }));
      statue(id, mxq([14, 1.3]), 'figure'); statue(id, mxq([12, 54.7]), 'bust');
    });

    // ---------- basement (-4.5) ----------
    cluster([[48, 40], [48, 22]], q => put('BC', q, 0.4, (p, lv, z) => box(nm('BC', 'Pillar'), 'Props/BC', p, z, [0.6, 0.6, HB], 0, 'concrete', lv, 0.35)));
    cluster([[55, 18], [55.8, 18.2], [55.3, 19], [54.2, 18.4]], q => drum('BC', q));
    cluster([[40.5, 18], [41.5, 18], [41, 19], [42.4, 18.1]], q => crate('BC', q, 0.8));
    // cellar style (v6 fix): old paintings and a few statues in the basement hall, the passages, the Brewery and the Barrel cellar
    cellarBays.filter(b => b.gap > 1.8 && b.k % 2 === 0).forEach((b, j) => { const w = Math.min(1.5, b.gap - 0.5); painting(b.room, add(b.c, mul(b.n, 0.1)), j % 3 ? w : w * 0.66, j % 3 ? w * 0.66 : w, 2.5); });
    [['BC', [44, 19.5], 'bust'], ['BC', [52, 19.5], 'figure'], ['CELL', [82, 49.5], 'armour'], ['BREW', [74, 21.5], 'bust']].forEach(([room, q, kind]) => statue(room, q, kind));
    // reactor hall: the core in its octagon shield, consoles, tanks, a control desk, gauges, tools
    cyl('Reactor_Core', 'Props/REACT', [48, 8], ZB, 4.4, HB - 0.6, 'reactor', -1);
    [ZB + 0.6, ZB + 1.6, ZB + 2.6, ZB + 3.6].forEach((z, k) => cyl(`Reactor_Ring${k}`, 'Props/REACT', [48, 8], z, 5.6, 0.2, 'metal', -1));
    [[38, 6], [58, 6]].forEach(([x, y], i) => box(`Reactor_Console${i}`, 'Props/REACT', [x, y], ZB, [3, 1, 1.1], 0, 'console', -1, 0.8));
    [[38, 6.6], [58, 6.6]].forEach(([x, y], i) => [-0.9, 0, 0.9].forEach((d, j) => box(`Reactor_ConsoleScreen${i}${j}`, 'Props/REACT', [x + d, y], ZB + 1.1, [0.7, 0.05, 0.45], 0, 'screen', -1)));
    [[31.5, 3.2], [64.5, 3.2]].forEach(([x, y], i) => { cyl(`Reactor_Tank${i}`, 'Props/REACT', [x, y], ZB, 2.2, 4.2, 'steel', -1, 1.1); cyl(`Reactor_TankBand${i}`, 'Props/REACT', [x, y], ZB + 2.0, 2.3, 0.15, 'metal', -1); });
    put('REACT', [29.6, 11], 0.6, (p, lv, z) => { box(nm('REACT', 'Workbench'), 'Props/REACT', p, z, [0.8, 2.4, 0.95], 0, 'wood', lv, 0.6); });
    put('REACT', [66.4, 9], 0.5, (p, lv, z) => { box(nm('REACT', 'ToolChest'), 'Props/REACT', p, z, [0.6, 1.2, 1.1], 0, 'rust', lv, 0.5); });
    for (let k = 0; k < 7; k++) cyl(`Reactor_Gauge${k}`, 'Props/REACT', [38 + k * 3.3, 0.35], ZB + 1.6, 0.3, 0.3, 'metal', -1);
    cluster([[30.2, 7.6], [30.9, 7.3], [30.6, 6.6]], q => small('REACT', q, 'cylinder', [0.35, 0.35, 0.4], 'paint'));
    cluster([[29.6, 10.4], [29.9, 11.1], [29.6, 11.7]], q => onTop('REACT', q, 'cube', [0.3, 0.3, 0.18], 'hardhat', 0.95));
    cluster([[42, 0.6], [54, 0.6], [60, 0.6]], q => small('REACT', q, 'cylinder', [0.2, 0.2, 0.6], 'extinguisher'));
    // boiler room: two tanks, the furnace, drums
    [[66.9, 19.5], [66.9, 23.6]].forEach(([x, y], i) => cyl(`Boiler_Tank${i}`, 'Props/BOIL', [x, y], ZB, 1.6, 3.6, 'metal', -1, 0.8));
    box('Boiler_Furnace', 'Props/BOIL', [61.6, 24.6], ZB, [2, 1.2, 2.4], 0, 'slate', -1, 0.8);
    drum('BOIL', [63.9, 25]);
    // electrical shaft: one switch board on the west wall (17 switches, clear of both doors), breakers, a cable tray, spare parts
    // v6.7: the board is centred on its 17 switches (it used to stop short of the last two), on the L's long west wall
    box('Elec_SwitchBoard', 'Props/ELEC', [28.35, 17.4], ZB + 0.9, [0.3, 8.4, 1.6], 0, 'panel', -1, 0); box('Elec_SwitchBoardFrame', 'Props/ELEC', [28.32, 17.4], ZB + 0.82, [0.28, 8.6, 1.76], 0, 'metal', -1, 0);
    colliders.push({ a: [28.35, 13.4], b: [28.35, 21.4], r: 0.3, z0: ZB, z1: ZB + 2 });
    box('Elec_CableTray', 'Props/ELEC', [28.6, 18.25], ZB + HB - 0.5, [0.4, 14.3, 0.1], 0, 'metal', -1); box('Elec_CableTrayN', 'Props/ELEC', [34.2, 11.4], ZB + HB - 0.5, [11.6, 0.4, 0.1], 0, 'metal', -1);
    // the north wall: three breaker cabinets with meters, conduits up to the tray, and a transformer with cooling fins and insulators
    [29.7, 31.5, 33.3].forEach((x, k) => { box(`Elec_Breaker${k}`, 'Props/ELEC', [x, 11.35], ZB, [1.4, 0.5, 2.2], 0, 'panel', -1, 0); box(`Elec_BreakerDoor${k}`, 'Props/ELEC', [x, 11.62], ZB + 0.2, [1.3, 0.04, 1.8], 0, 'metal', -1);
      box(`Elec_BreakerMeter${k}`, 'Props/ELEC', [x - 0.35, 11.65], ZB + 1.6, [0.3, 0.04, 0.3], 0, 'glass', -1); box(`Elec_BreakerLamp${k}`, 'Props/ELEC', [x + 0.4, 11.65], ZB + 1.7, [0.1, 0.04, 0.1], 0, k === 1 ? 'beacon_amber' : 'beacon_green', -1);
      cyl(`Elec_Conduit${k}`, 'Props/ELEC', [x, 11.2], ZB + 2.2, 0.1, HB - 2.7, 'metal', -1, 0, { sides: 6 }); });
    colliders.push({ a: [29.0, 11.35], b: [34.0, 11.35], r: 0.3, z0: ZB, z1: ZB + 2.2 });
    box('Elec_Transformer', 'Props/ELEC', [37.0, 11.75], ZB, [2.0, 1.3, 1.9], 0, 'metal', -1, 0); for (let k = 0; k < 7; k++) box(`Elec_TransformerFin${k}`, 'Props/ELEC', [36.1 + k * 0.3, 12.45], ZB + 0.2, [0.04, 0.12, 1.4], 0, 'metal', -1);
    [36.4, 37.0, 37.6].forEach((x, k) => { cyl(`Elec_Insulator${k}`, 'Props/ELEC', [x, 11.75], ZB + 1.9, 0.16, 0.45, 'glass_green', -1, 0, { sides: 8 }); });
    box('Elec_DangerSign', 'Props/ELEC', [37.0, 12.42], ZB + 1.2, [0.5, 0.02, 0.35], 0, 'beacon_amber', -1); colliders.push({ a: [36.2, 11.75], b: [37.8, 11.75], r: 0.75, z0: ZB, z1: ZB + 2.4 });
    cluster([[29.4, 24.9], [30.2, 25], [29.8, 24.2]], q => small('ELEC', q, 'cube', [0.45, 0.35, 0.45], 'wood'));
    const switches = def.switchRooms.map((id, k) => ({ room: id, at: [28.56, round(13.8 + k * 0.45)] }));
    switches.forEach(s => box(`Elec_Switch_${s.room}`, 'Props/ELEC', s.at, ZB + 1.1, [0.35, 0.12, 0.5], 90, 'switch', -1, 0, { movable: 'switch', hinge: [s.at[0], s.at[1], ZB + 1.35] }));
    // garage: two cars, a workbench, a tyre rack, a pegboard of tools, an engine on a stand, a hoist, drums and boxes
    const car = (tag, c, mat) => {
      box(`Car${tag}_Body`, 'Props/GAR', c, ZB + 0.25, [2.0, 4.6, 0.7], 0, mat, -1, 1.6);
      box(`Car${tag}_Cabin`, 'Props/GAR', [c[0], c[1] - 0.2], ZB + 0.95, [1.5, 1.9, 0.45], 0, 'glass', -1);
      [[-0.95, -1.5], [0.95, -1.5], [-0.95, 1.5], [0.95, 1.5]].forEach(([dx, dy], k) => M('cylinder', `Car${tag}_Wheel${k}`, 'Props/GAR', [c[0] + dx, c[1] + dy, ZB + 0.34], [0.68, 0.68, 0.3], 0, 'tyre', -1));
    };
    car('A', [9, 41], 'car'); car('B', [15, 41], 'steel');
    box('Garage_Bench', 'Props/GAR', [10, 52.4], ZB, [8, 0.8, 0.95], 0, 'metal', -1, 0.5);
    put('GAR', [27.3, 38], 0.5, (p, lv, z) => box(nm('GAR', 'TyreRack'), 'Props/GAR', p, z, [0.6, 2.4, 2.0], 0, 'metal', lv, 0.5), { wall: true, span: 1.2 });
    wallBox('Garage_Pegboard', 'GAR', [27.9, 43], ZB + 1.2, [2.4, 0.05, 1.2], 'wood');
    put('GAR', [22, 45], 0.4, (p, lv, z) => box(nm('GAR', 'Jack'), 'Props/GAR', p, z, [0.5, 1.2, 0.3], 0, 'car', lv, 0.4));
    put('GAR', [21, 36], 0.6, (p, lv, z) => { box(nm('GAR', 'EngineStand'), 'Props/GAR', p, z, [0.8, 0.8, 0.7], 0, 'iron', lv, 0.5); box(nm('GAR', 'Engine'), 'Props/GAR', p, z + 0.7, [0.9, 0.7, 0.6], 0, 'rust', lv, 0, MORPH); });
    put('GAR', [16, 34], 0.6, (p, lv, z) => { [-1.2, 1.2].forEach(dx => box(nm('GAR', 'HoistPost'), 'Props/GAR', [p[0] + dx, p[1]], z, [0.25, 0.25, 3.2], 0, 'hardhat', lv, 0.2)); box(nm('GAR', 'HoistBeam'), 'Props/GAR', p, z + 3.2, [2.7, 0.3, 0.25], 0, 'hardhat', lv); });
    cluster([[24.2, 32.8], [24.9, 33.6], [23.6, 33.8]], q => small('GAR', q, 'cube', [0.6, 0.45, 0.9], 'car'));
    cluster([[3, 33], [3.8, 32.9], [3.3, 33.8], [4.3, 33.7], [3.6, 33.4]], q => small('GAR', q, 'cube', [0.6, 0.5, 0.5], 'paper'));
    cluster([[26.6, 47.6], [26.6, 46.8], [25.8, 47.4]], q => small('GAR', q, 'cylinder', [0.66, 0.66, 0.22], 'tyre'));
    cluster([[1.4, 26.8], [2.3, 26.9], [1.8, 27.7], [3, 27], [1.2, 28.4]], (q, k) => (k % 2 ? drum('BWP', q) : crate('BWP', q, 0.75)));

    // Brewery (v6.1): copper brew kettles with domes and flues, a wooden mash tun, four steel fermenting vats on legs, a cooling coil, copper pipes,
    // a bottling bench with bottles, grain sacks, hop baskets, bottle shelves, crates
    {
      const R0 = 'BREW', F2 = 'Props/BREW', z0 = ZB;
      [[75, 8], [80.5, 8]].forEach((q, k) => {
        cyl(`Brew_KettleBase${k}`, F2, q, z0, 2.8, 0.4, 'stone', -1, 1.45);
        cyl(`Brew_Kettle${k}`, F2, q, z0 + 0.4, 2.6, 2.2, 'copper', -1, 0, { sides: 20 });
        [0.9, 1.8].forEach(h => cyl(`Brew_KettleBand${k}_${h}`, F2, q, z0 + 0.4 + h, 2.7, 0.08, 'brass', -1));
        M('sphere', `Brew_KettleDome${k}`, F2, [q[0], q[1], z0 + 2.6], [2.6, 2.6, 1.3], 0, 'copper', -1);
        cyl(`Brew_KettleFlue${k}`, F2, q, z0 + 3.2, 0.35, HB - 3.2, 'copper', -1);
        cyl(`Brew_KettleHatch${k}`, F2, add(q, [0.6, 0]), z0 + 3.0, 0.5, 0.15, 'brass', -1);
      });
      cyl('Brew_MashTun', F2, [75, 14.5], z0, 2.4, 1.6, 'wood', -1, 1.25); cyl('Brew_MashTunRim', F2, [75, 14.5], z0 + 1.6, 2.5, 0.08, 'copper', -1);
      [[88, 7], [92, 8], [88, 12.5], [92, 13]].forEach((q, k) => {
        [[-0.6, -0.6], [0.6, -0.6], [0.6, 0.6], [-0.6, 0.6]].forEach(([dx, dy], j) => box(`Brew_VatLeg${k}${j}`, F2, [q[0] + dx, q[1] + dy], z0, [0.12, 0.12, 0.8], 0, 'metal', -1));
        cyl(`Brew_Vat${k}`, F2, q, z0 + 0.8, 1.9, 3.0, 'steel', -1, 1.0, { sides: 16 }); M('cone', `Brew_VatTop${k}`, F2, [q[0], q[1], z0 + 4.1], [1.9, 1.9, 0.6], 0, 'steel', -1, { sides: 16 });
        cyl(`Brew_VatValve${k}`, F2, add(q, [-1.0, 0]), z0 + 1.0, 0.2, 0.2, 'brass', -1);
      });
      for (let k = 0; k < 6; k++) cyl(`Brew_Coil${k}`, F2, [81, 14.5], z0 + 0.4 + k * 0.22, 1.2, 0.06, 'copper', -1);
      [[[75, 8], [88, 7]], [[80.5, 8], [92, 8]], [[75, 8], [75, 14.5]]].forEach(([a, b], k) => { const c = lerp(a, b, 0.5); M('cube', `Brew_Pipe${k}`, F2, [c[0], c[1], z0 + HB - 0.7], [len(sub(b, a)), 0.18, 0.18], yawOf(a, b), 'copper', -1); });
      table(R0, [84, 21.2], [3.6, 1.0, 0.9], 0, 'wood', 0.8);
      for (let k = 0; k < 8; k++) onTop(R0, [82.6 + k * 0.4, 21.1 + (k % 2) * 0.2], 'cylinder', [0.09, 0.09, 0.3], 'glass_green', 0.9);
      cluster([[70.6, 22], [71.4, 22.4], [70.9, 23.1], [71.8, 23.2]], q => small(R0, q, 'cube', [0.55, 0.4, 0.7], 'canvas'));
      cluster([[73.8, 22.6], [74.7, 23]], q => put(R0, q, 0.3, (p, lv, z) => { cyl(nm(R0, 'HopBasket'), F2, p, z, 0.55, 0.45, 'wood', lv, 0, MORPH); ball(nm(R0, 'Hops'), F2, p, z + 0.35, 0.45, 'plant', lv, MORPH); }));
      shelf(R0, [95.65, 17], 2.6, 2.4); shelf(R0, [95.65, 20.4], 2.6, 2.4);
      cluster([[90.5, 22.6], [91.4, 22.8], [90.9, 23.7]], q => crate(R0, q, 0.7));
      cluster([[78, 22.8], [78.6, 23.4], [77.4, 23.5]], q => BUCKET(R0, q));
    }
    // Barrel cellar (v6.1): two blocks of cask racks (barrels lying on cradles, two tiers) with aisles between, bottle shelves, a tasting table with
    // candles, crates
    {
      const R0 = 'CELL', F2 = 'Props/CELL', z0 = ZB, bo = aim([0, 1, 0]);
      [[70.6, 77.5], [84, 91]].forEach(([xa, xb], bk) => [35.5, 40.5, 45.5].forEach((y, rk) => {
        box(`Cell_Cradle${bk}${rk}`, F2, [(xa + xb) / 2, y], z0, [xb - xa + 1.2, 1.3, 0.2], 0, 'darkwood', -1);
        box(`Cell_CradleMid${bk}${rk}`, F2, [(xa + xb) / 2, y], z0 + 1.1, [xb - xa + 1.2, 1.3, 0.1], 0, 'darkwood', -1);
        for (let t = 0; t < 2; t++) for (let x = xa; x <= xb + 0.01; x += 1.15) {
          const z = z0 + 0.2 + t * 1.0 + 0.5;
          M('cylinder', `Cell_Cask${bk}${rk}${t}_${round(x)}`, F2, [x, y, z], [1.0, 1.0, 1.3], bo.yaw, 'wood', -1, { pitch: bo.pitch, sides: 12 });
          M('cylinder', `Cell_CaskHoop${bk}${rk}${t}_${round(x)}`, F2, [x, y, z], [1.04, 1.04, 0.1], bo.yaw, 'iron', -1, { pitch: bo.pitch, sides: 12 });
        }
        colliders.push({ a: [xa - 0.5, y], b: [xb + 0.5, y], r: 0.7, z0, z1: z0 + 2.2 });
      }));
      shelf(R0, [68.35, 38], 2.6, 2.4); shelf(R0, [68.35, 47], 2.6, 2.4);
      table(R0, [90, 50], [2.4, 1.2, 0.85], 0, 'mahogany', 0.9);
      [[88.4, 50], [91.6, 50]].forEach((q, k) => chair(R0, q, k ? -90 : 90, 'wood'));
      [[89.4, 49.9], [90.3, 50.1], [90.9, 49.8]].forEach((q, k) => onTop(R0, q, 'cylinder', k === 1 ? [0.1, 0.1, 0.3] : [0.08, 0.08, 0.2], k === 1 ? 'glass_green' : 'glass', 0.85));
      [[90, 50.3]].forEach(q => { onTop(R0, q, 'cylinder', [0.06, 0.06, 0.25], 'plaster', 0.85); cone(`Cell_Flame`, F2, q, ZB + 1.12, 0.05, 0.1, 'fire', -1); });
      cluster([[93.5, 34.5], [94.3, 34.8], [93.8, 35.6]], q => crate(R0, q, 0.75));
      cluster([[70, 51.5], [70.9, 51.6]], q => drum(R0, q));
    }
    // ---------- the gardens in the grounds (v6.3): a formal parterre round the fountain plaza, a hedge maze behind the house ----------
    {
      const GF = 'Outside/Parterre', MF = 'Outside/Maze', SNW = 'Exterior/Snow';
      // v6.5 (rounded shapes, the user asked): a hedge along a closed rounded outline, a round joint at every bend, open where gap(p) says
      const hedgeLoop = (folder, name, poly, h, t, mat, gaps = []) => { const n = poly.length;
        poly.forEach((a, i) => { const b = poly[(i + 1) % n], L = len(sub(b, a)), u = norm(sub(b, a)); let pieces = [[0, L]];
          gaps.forEach(({ c, r }) => { const s = dot(sub(c, a), u), off = Math.abs(cross(u, sub(c, a))); if (off > r) return; const hw = Math.sqrt(r * r - off * off), g0 = s - hw, g1 = s + hw;
            pieces = pieces.flatMap(([p0, p1]) => g1 <= p0 || g0 >= p1 ? [[p0, p1]] : [[p0, Math.max(p0, g0)], [Math.min(p1, g1), p1]].filter(([q0, q1]) => q1 - q0 > 0.05)); });
          pieces.forEach(([p0, p1], k) => { const A = add(a, mul(u, p0)), B = add(a, mul(u, p1)); hedgeRun(folder, `${name}_${i}_${k}`, A, B, h, t, mat);
            if (p0 > 0.01) cyl(`${name}_Cap${i}_${k}a`, folder, A, 0, t, h, mat, 0, 0, { sides: 8 });
            cyl(`${name}_Cap${i}_${k}b`, folder, B, 0, t, h, mat, 0, 0, { sides: 8 }); }); }); };   // a round cap at every piece end and bend
      SITE.roundSlabs = SITE.roundSlabs || [];
      const hedgeRun = (folder, name, a, b, h, t, mat) => { const c = lerp(a, b, 0.5), L = len(sub(b, a)), yw = yawOf(a, b);
        M('cube', name, folder, [c[0], c[1], h / 2], [L, t, h], yw, mat, 0); M('cube', `Snow_${name}`, SNW, [c[0], c[1], h + 0.03], [Math.max(0.1, L - 0.05), t - 0.1, 0.05], yw, 'snow', 0);
        colliders.push({ a, b, r: t / 2, z0: 0, z1: h }); };
      // parterres: four beds of clipped box (0.9 m) round a gravel cross, each open on the cross walk, with a scroll of low box inside;
      // a yew ball in a stone basin at the centre; statues at the four outer corners
      SITE.parterres.forEach(([x, y, w, d], g) => {
        const P = `Parterre${g}`, cx = x + w / 2, cy = y + d / 2, bw = w / 2 - 2.5, bd = d / 2 - 2.5;   // 3 m cross walks
        SITE.roundSlabs.push({ part: `${P}_Gravel`, poly: rrect(x, y, x + w, y + d, 2.5), z1: 0.04 });   // v6.5: rounded corners
        hedgeLoop(GF, `${P}_Border`, rrect(x + 0.3, y + 0.3, x + w - 0.3, y + d - 0.3, 2.2), 0.7, 0.5, 'hedge', [[cx, y + 0.3], [cx, y + d - 0.3], [x + 0.3, cy], [x + w - 0.3, cy]].map(c => ({ c, r: 1.8 })));
        cyl(`${P}_Apron`, GF, [cx, cy], 0, 5.0, 0.05, 'path', 0, 0, { sides: 24 });
        [[x + 1, y + 1], [cx + 1.5, y + 1], [x + 1, cy + 1.5], [cx + 1.5, cy + 1.5]].forEach(([qx, qy], j) => {
          const K = `${P}_Bed${j}`, x1 = qx + bw, y1 = qy + bd, cross = qx < cx ? 'E' : 'W', gap = 0.7, my = (qy + y1) / 2, mx = (qx + x1) / 2;
          const open = [cross === 'E' ? x1 : qx, my];   // the bed opens onto the cross walk in the middle of that side
          hedgeLoop(GF, `${K}_Border`, rrect(qx, qy, x1, y1, 1.2), 0.9, 0.5, 'hedge', [{ c: open, r: gap }]);
          const sc = []; for (let t = 0; t <= 1.0001; t += 0.1) sc.push([mx - bw * 0.36 + bw * 0.72 * t, my - Math.sin(t * Math.PI * 2) * bd * 0.28]);
          for (let i = 0; i + 1 < sc.length; i++) hedgeRun(GF, `${K}_Scroll${i}`, sc[i], sc[i + 1], 0.45, 0.3, 'hedge');
          ball(`${K}_Topiary`, GF, [qx + 0.9, qy + 0.9], 0, 0.9, 'hedge', 0);
        });
        cyl(`${P}_Basin`, GF, [cx, cy], 0, 1.2, 0.6, 'stone', 0, 0.6); ball(`${P}_Yew`, GF, [cx, cy], 0.6, 1.2, 'yew', 0);
        [[x - 0.2, y - 0.2], [x + w + 0.2, y - 0.2], [x - 0.2, y + d + 0.2], [x + w + 0.2, y + d + 0.2]].forEach(q => statue('OUT', q, 'figure'));   // at the outer corners, clear of the walks
      });
      // yew cones (2.6 m) round the fountain plaza, clear of the drive, the gate road and the fire posts
      [30, 60, 120, 150, 210, 240, 300, 330].forEach((a, k) => { const r = a * Math.PI / 180, q = [SITE.plaza.c[0] + 17.2 * Math.cos(r), SITE.plaza.c[1] + 17.2 * Math.sin(r)];
        cyl(`YewCone${k}_Root`, GF, q, 0, 1.3, 0.25, 'dirt', 0); cone(`YewCone${k}`, GF, q, 0.25, 1.5, 2.6, 'yew', 0); colliders.push({ a: q, b: q, r: 0.65, z0: 0, z1: 2.6 }); });
      // the hedge maze: yew hedges 2.6 m tall and 1 m thick, walks about 3.3 m wide, two entrances with stone arches, a gravel floor
      {
        const Z = SITE.maze, { x0, y0, w, d, cw, ch } = Z, H = Z.H, Tk = Z.T, run = (name, a, b) => hedgeRun(MF, name, a, b, H, Tk, 'yew');
        M('cube', 'Maze_Gravel', MF, [x0 + w / 2, y0 + d / 2, 0.02], [w, d, 0.04], 0, 'path', 0);
        const ext = (a, b) => [a, b];   // v6.5: hedges stop at their nodes; a round cap on every node closes the joints (no square corners)
        run('Maze_OuterN', ...ext([x0, y0], [x0 + w, y0])); run('Maze_OuterE', [x0 + w, y0], [x0 + w, y0 + d]);
        run('Maze_OuterS0', ...ext([x0, y0 + d], [x0 + Z.south * cw, y0 + d])); run('Maze_OuterS1', ...ext([x0 + (Z.south + 1) * cw, y0 + d], [x0 + w, y0 + d]));
        run('Maze_OuterW0', [x0, y0], [x0, y0 + Z.west * ch]); run('Maze_OuterW1', [x0, y0 + (Z.west + 1) * ch], [x0, y0 + d]);
        Z.walls.forEach(k => { const [c, r] = k.slice(1).split(',').map(Number);
          if (k[0] === 'v') run(`Maze_${k}`, ...ext([x0 + (c + 1) * cw, y0 + r * ch], [x0 + (c + 1) * cw, y0 + (r + 1) * ch]));
          else run(`Maze_${k}`, ...ext([x0 + c * cw, y0 + (r + 1) * ch], [x0 + (c + 1) * cw, y0 + (r + 1) * ch])); });
        // v6.5 (no square corners, the user asked): a round cap on every hedge node (ends, bends, junctions), and a curved fillet of three
        // short hedge pieces (r 0.8 m) in every inner turn
        { const E = [];
          for (let c = 0; c < Z.cols; c++) { E.push([[c, 0], [c + 1, 0]]); if (c !== Z.south) E.push([[c, Z.rows], [c + 1, Z.rows]]); }
          for (let r = 0; r < Z.rows; r++) { E.push([[Z.cols, r], [Z.cols, r + 1]]); if (r !== Z.west) E.push([[0, r], [0, r + 1]]); }
          Z.walls.forEach(k => { const [c, r] = k.slice(1).split(',').map(Number); E.push(k[0] === 'v' ? [[c + 1, r], [c + 1, r + 1]] : [[c, r + 1], [c + 1, r + 1]]); });
          const nodes = {}; E.forEach(([a, b]) => { const d = [b[0] - a[0], b[1] - a[1]]; (nodes[a.join(',')] = nodes[a.join(',')] || []).push(d); (nodes[b.join(',')] = nodes[b.join(',')] || []).push([-d[0], -d[1]]); });
          const XY = ([i, j]) => [x0 + i * cw, y0 + j * ch], h2 = Tk / 2, rF = 0.8, th = 0.35;
          Object.entries(nodes).forEach(([key, ds], ni) => { const c0 = XY(key.split(',').map(Number));
            cyl(`Maze_Cap${ni}`, MF, c0, 0, Tk, H, 'yew', 0, 0, { sides: 10 }); M('cylinder', `Snow_Maze_Cap${ni}`, 'Exterior/Snow', [c0[0], c0[1], H + 0.03], [Tk - 0.1, Tk - 0.1, 0.05], 0, 'snow', 0, { sides: 10 });
            [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sy], q) => { if (!ds.some(d => d[0] === sx && d[1] === 0) || !ds.some(d => d[0] === 0 && d[1] === sy)) return;
              const C = [c0[0] + sx * (h2 + rF), c0[1] + sy * (h2 + rF)], P = [0, 1, 2, 3].map(k => { const f = k * Math.PI / 6; return [C[0] - sx * rF * Math.cos(f), C[1] - sy * rF * Math.sin(f)]; });
              for (let k = 0; k < 3; k++) { const m = lerp(P[k], P[k + 1], 0.5), inw = norm(sub(c0, m)), cc = add(m, mul(inw, th / 2));
                M('cube', `Maze_Fillet${ni}_${q}_${k}`, MF, [cc[0], cc[1], H / 2], [len(sub(P[k + 1], P[k])) + 0.05, th, H], yawOf(P[k], P[k + 1]), 'yew', 0);
                colliders.push({ a: P[k], b: P[k + 1], r: 0.1, z0: 0, z1: H }); } }); }); }
        // stone arches at the two entrances: two piers and a pointed head
        [[[x0 + (Z.south + 0.5) * cw, y0 + d], [1, 0], cw], [[x0, y0 + (Z.west + 0.5) * ch], [0, 1], ch]].forEach(([c, u, span], k) => {
          const hw = span / 2 - 0.05, yw = Math.atan2(u[1], u[0]) * 180 / Math.PI;
          [-1, 1].forEach(sg => { const q = add(c, mul(u, sg * hw)); box(`MazeArch${k}_Pier${sg > 0 ? 'R' : 'L'}`, MF, q, 0, [0.8, 1.2, 3.0], yw, 'stone', 0, 0.45);
            const m = add(c, mul(u, sg * hw / 2)); M('cube', `MazeArch${k}_Head${sg > 0 ? 'R' : 'L'}`, MF, [m[0], m[1], 3.35], [hw + 0.5, 1.0, 0.35], yw, 'stone', 0, { pitch: sg > 0 ? -22 : 22 }); });
          ball(`MazeArch${k}_Finial`, MF, c, 3.9, 0.45, 'stone', 0); });
        // the clearing: a ruined chapel (a back wall with a pointed window, a broken side wall, fallen stones) and a well with a roof
        const fx0 = x0 + 6 * cw, fx1 = x0 + 8 * cw, fy0 = y0 + ch, fy1 = y0 + 3 * ch, fcx = (fx0 + fx1) / 2, wy = fy0 + 0.6, CF = 'Outside/Maze';
        const wallPc = (name, xa, xb, z0, z1) => { box(name, CF, [(xa + xb) / 2, wy], z0, [xb - xa, 0.6, z1 - z0], 0, 'stone', 0); if (z0 < 0.1) colliders.push({ a: [xa, wy], b: [xb, wy], r: 0.3, z0: 0, z1 }); };
        wallPc('Folly_WallL', fx0 + 0.8, fcx - 0.7, 0, 3.6); wallPc('Folly_WallR', fcx + 0.7, fx1 - 0.8, 0, 2.5); wallPc('Folly_Sill', fcx - 0.7, fcx + 0.7, 0, 1.0); wallPc('Folly_Lintel', fcx - 0.7, fcx + 0.7, 2.9, 3.6);
        [-1, 1].forEach(sg => M('cube', `Folly_ArchHead${sg > 0 ? 'R' : 'L'}`, CF, [fcx + sg * 0.35, wy, 2.75], [0.8, 0.62, 0.22], 0, 'stone', 0, { pitch: sg > 0 ? -35 : 35 }));
        box('Folly_SideWall', CF, [fx0 + 0.8, wy + 1.4], 0, [0.6, 2.8, 2.2], 0, 'stone', 0); colliders.push({ a: [fx0 + 0.8, wy], b: [fx0 + 0.8, wy + 2.8], r: 0.3, z0: 0, z1: 2.2 });
        [[fcx + 2.2, wy + 1.2, 25], [fcx + 2.9, wy + 1.9, -40], [fx0 + 1.8, wy + 3.4, 10]].forEach(([x, y, a], k) => box(`Folly_Stone${k}`, CF, [x, y], 0, [0.7, 0.45, 0.35], a, 'stone', 0));
        { const wc = [fcx, (fy0 + fy1) / 2];   // in the middle of the clearing, off the walking lines cyl('Well_Ring', CF, wc, 0, 1.8, 0.8, 'stone', 0, 0.95); cyl('Well_Water', CF, wc, 0.45, 1.3, 0.04, 'water', 0);
          [-1, 1].forEach(sg => box(`Well_Post${sg > 0 ? 'R' : 'L'}`, CF, [wc[0] + sg * 0.85, wc[1]], 0.8, [0.14, 0.14, 1.5], 0, 'darkwood', 0));
          M('cube', 'Well_Beam', CF, [wc[0], wc[1], 2.25], [1.9, 0.12, 0.12], 0, 'darkwood', 0);
          [-1, 1].forEach(sg => M('cube', `Well_Roof${sg > 0 ? 'N' : 'S'}`, CF, [wc[0], wc[1] + sg * 0.45, 2.55], [0.95, 2.3, 0.08], 90, 'slate', 0, { pitch: sg > 0 ? 32 : -32 }));
          cyl('Well_Bucket', CF, [wc[0], wc[1]], 1.5, 0.3, 0.3, 'darkwood', 0); }
        // small props to hide as in the maze's dead ends
        const openSides = (c, r) => { let n = 0; if (c < Z.cols - 1 && !Z.walls.includes(`v${c},${r}`)) n++; if (c > 0 && !Z.walls.includes(`v${c - 1},${r}`)) n++; if (r < Z.rows - 1 && !Z.walls.includes(`h${c},${r}`)) n++; if (r > 0 && !Z.walls.includes(`h${c},${r - 1}`)) n++;
          if (r === Z.rows - 1 && c === Z.south) n++; if (c === 0 && r === Z.west) n++; return n; };
        let props = 0;
        for (let c = 0; c < Z.cols && props < 6; c++) for (let r = 0; r < Z.rows && props < 6; r++) { if (Z.clear.some(([a, b]) => a === c && b === r) || openSides(c, r) !== 1 || (c + r) % 2) continue;
          scatter('OUT', [x0 + (c + 0.5) * cw, y0 + (r + 0.5) * ch], props % 2 ? ['pot', 'bucket'] : ['crate', 'pot']); props++; }
      }
    }
    // outside clutter (v6.1: props outside are allowed now; the cold still drains you): benches, barrels, carts, pots, lanterns, wood piles
    {
      const cart = q => put('OUT', q, 0.8, (p, lv, z) => { box(nm('OUT', 'Cart'), 'Props/OUT', p, z + 0.5, [1.6, 1.0, 0.45], 20, 'wood', lv, 0, MORPH); [-0.6, 0.6].forEach(d => M('cylinder', nm('OUT', 'CartWheel'), 'Props/OUT', [p[0] + d, p[1], z + 0.45], [0.9, 0.9, 0.08], 90, 'darkwood', lv, { pitch: 90, morph: true })); });
      const woodpile = q => put('OUT', q, 0.8, (p, lv, z) => { for (let r = 0; r < 3; r++) for (let c = 0; c < 4 - r; c++) M('cylinder', nm('OUT', 'Log'), 'Props/OUT', [p[0] + (c - 1.5 + r / 2) * 0.32, p[1], z + 0.16 + r * 0.28], [0.3, 0.3, 1.4], 90, 'log', lv, { pitch: 90, morph: true }); });
      const lantern = q => put('OUT', q, 0.3, (p, lv, z) => { box(nm('OUT', 'GroundLantern'), 'Props/OUT', p, z, [0.35, 0.35, 0.5], 0, 'fire', lv, 0, MORPH); cone(nm('OUT', 'GroundLanternCap'), 'Props/OUT', p, z + 0.5, 0.45, 0.25, 'iron', lv, MORPH); });
      const SPOTS = [
        [[39, 72], ['pot', 'pot', 'lantern']], [[57, 72], ['pot', 'lantern', 'pot']], [[38.5, 104.5], ['bench', 'pot']], [[57.5, 104.5], ['bench', 'pot']],
        [[-44.5, 45], ['woodpile', 'drum', 'cart']], [[-41.5, 34.5], ['crate', 'drum', 'pot']], [[-31.5, 92.5], ['woodpile', 'lantern', 'crate']],
        [[159.5, 37], ['crate', 'drum', 'cart']], [[159.5, 9.5], ['crate', 'crate', 'drum']], [[98.5, 94], ['lantern', 'pot']], [[104.5, 121], ['pot', 'lantern']],
        [[139.5, 120.5], ['crate', 'lantern']], [[70, 84.5], ['bench', 'pot']], [[26, 84.5], ['bench', 'pot']], [[-24, 60], ['drum', 'crate']], [[121.5, 42], ['cart', 'crate']],
      ];
      SPOTS.forEach(([q, ks]) => ks.forEach((k, i) => {
        const a = i * 2.3, at = rp(i ? add(q, [Math.cos(a) * 1.2, Math.sin(a) * 1.2]) : q);
        if (k === 'bench') bench('OUT', at, 0, 'darkwood'); else if (k === 'cart') cart(at); else if (k === 'woodpile') woodpile(at); else if (k === 'lantern') lantern(at); else CLUTTER[k]('OUT', at);
      }));
    }

    // ---------- terrace (+19): helipad on a raised octagonal deck with beacons and a windsock, a detailed chopper, mast, tank, planters, benches ----------
    const beaconLights = [];
    {
      const h = def.helipad.at, F2 = 'Props/TER', dz = ZT + 0.6, R = def.helipad.r;
      const ring = (r, k, n = 8) => { const a = (k + 0.5) * Math.PI / 4; return [h[0] + r * Math.cos(a), h[1] + r * Math.sin(a)]; };
      // the deck: an octagon of steel on stone, a grated walkway round its edge, steps on the south side
      M('cylinder', 'Helipad_Base', F2, [h[0], h[1], ZT + 0.25], [2 * R + 0.6, 2 * R + 0.6, 0.5], 22.5, 'stone', 2, { sides: 8 });
      M('cylinder', 'Helipad', F2, [h[0], h[1], ZT + 0.55], [2 * R, 2 * R, 0.1], 22.5, 'helipad', 2, { sides: 8 });
      for (let k = 0; k < 8; k++) { const a = ring(R - 0.6, k), b = ring(R - 0.6, k + 1), c = lerp(a, b, 0.5); M('cube', `Helipad_Grate${k}`, F2, [c[0], c[1], dz + 0.02], [len(sub(b, a)), 1.0, 0.04], yawOf(a, b), 'iron', 2); }
      for (let k = 0; k < 3; k++) box(`Helipad_Step${k}`, F2, [h[0], h[1] + R + 0.45 + k * 0.4], ZT, [3, 0.4, 0.6 - k * 0.2], 0, 'stone', 2);
      colliders.push({ a: h, b: h, r: R - 0.2, z0: ZT, z1: ZT + 0.45 });
      // the H in a circle
      for (let k = 0; k < 32; k++) { const a0 = 2 * Math.PI * k / 32, a1 = 2 * Math.PI * (k + 1) / 32, p0 = [h[0] + 5.6 * Math.cos(a0), h[1] + 5.6 * Math.sin(a0)], p1 = [h[0] + 5.6 * Math.cos(a1), h[1] + 5.6 * Math.sin(a1)], c = lerp(p0, p1, 0.5); M('cube', `Helipad_Circle${k}`, F2, [c[0], c[1], dz + 0.02], [len(sub(p1, p0)) + 0.02, 0.4, 0.02], yawOf(p0, p1), 'hmark', 2); }
      box('Helipad_H1', F2, [h[0] - 1.6, h[1]], dz, [0.6, 4.4, 0.03], 0, 'hmark', 2);
      box('Helipad_H2', F2, [h[0] + 1.6, h[1]], dz, [0.6, 4.4, 0.03], 0, 'hmark', 2);
      box('Helipad_H3', F2, h, dz, [3.2, 0.6, 0.03], 0, 'hmark', 2);
      // 16 beacons round the edge: amber on the corners, green between
      for (let k = 0; k < 16; k++) { const q = k % 2 ? lerp(ring(R - 0.15, (k - 1) / 2), ring(R - 0.15, (k + 1) / 2), 0.5) : ring(R - 0.15, k / 2), mat = k % 2 ? 'beacon_green' : 'beacon_amber';
        cyl(`Helipad_Beacon${k}`, F2, q, dz, 0.22, 0.18, mat, 2); beaconLights.push({ id: `BEACON_${k}`, kind: 'beacon', x: round(q[0]), y: round(q[1]), z: round(dz + 0.3), level: 2, lumens: 300, radius: 4, color: k % 2 ? '#5cff8a' : '#ffb14a' }); }
      // windsock on a pole at the north-east corner of the deck
      { const q = ring(R + 1.6, 7); cyl('Windsock_Pole', F2, q, ZT, 0.12, 5, 'iron', 2, 0.1); M('cone', 'Windsock', F2, [q[0] + 0.9, q[1], ZT + 4.8], [0.6, 0.6, 1.8], 0, 'windsock', 2, { pitch: 100 }); cyl('Windsock_Ring', F2, q, ZT + 4.65, 0.62, 0.08, 'iron', 2); }
      // the chopper: fuselage, cockpit glass, engine housing, twin turbine pods, tail boom with fin and rotor, skids with cross tubes, 4 main blades
      {
        const c = [h[0], h[1] + 0.5], z = dz, CH = 'Props/TER/Chopper';
        M('sphere', 'Chopper_Body', CH, [c[0], c[1], z + 1.65], [2.4, 5.0, 2.1], 0, 'chopper', 2);
        M('sphere', 'Chopper_Nose', CH, [c[0], c[1] - 2.2, z + 1.5], [1.9, 2.0, 1.6], 0, 'chopper', 2);
        M('sphere', 'Chopper_Cockpit', CH, [c[0], c[1] - 2.35, z + 1.95], [1.7, 1.9, 1.2], 0, 'glass', 2);
        box('Chopper_Belly', CH, [c[0], c[1] + 0.3], z + 0.75, [1.6, 3.6, 0.3], 0, 'chopper', 2);
        box('Chopper_EngineHousing', CH, [c[0], c[1] + 0.8], z + 2.6, [1.4, 2.4, 0.6], 0, 'chopper', 2);
        [-0.55, 0.55].forEach((dx, k) => { const o = aim([0, 1, 0]); M('cylinder', `Chopper_Turbine${k}`, CH, [c[0] + dx, c[1] + 0.9, z + 2.7], [0.55, 0.55, 2.0], o.yaw, 'metal', 2, { pitch: o.pitch }); M('cylinder', `Chopper_Exhaust${k}`, CH, [c[0] + dx * 1.3, c[1] + 2.1, z + 2.7], [0.36, 0.36, 0.5], o.yaw, 'iron', 2, { pitch: o.pitch }); });
        { const o = aim([0, 1, 0.04]); M('cylinder', 'Chopper_TailBoom', CH, [c[0], c[1] + 5.4, z + 2.0], [0.5, 0.5, 6], o.yaw, 'chopper', 2, { pitch: o.pitch }); }
        box('Chopper_TailFin', CH, [c[0], c[1] + 8.1], z + 1.9, [0.12, 1.0, 1.6], 0, 'chopper', 2);
        box('Chopper_TailPlane', CH, [c[0], c[1] + 7.6], z + 2.05, [2.0, 0.6, 0.08], 0, 'chopper', 2);
        M('cylinder', 'Chopper_TailRotor', CH, [c[0] + 0.22, c[1] + 8.3, z + 2.9], [1.6, 1.6, 0.05], 0, 'rotor', 2, { pitch: 90 });
        [-1, 1].forEach(sg => {
          box(`Chopper_Skid${sg > 0 ? 'R' : 'L'}`, CH, [c[0] + sg * 1.2, c[1] - 0.2], z + 0.05, [0.14, 4.6, 0.14], 0, 'metal', 2);
          [-1.3, 1.1].forEach((dy, k) => box(`Chopper_SkidStrut${sg > 0 ? 'R' : 'L'}${k}`, CH, [c[0] + sg * 1.0, c[1] + dy], z + 0.12, [0.5, 0.12, 0.7], 0, 'metal', 2));
        });
        [-1.3, 1.1].forEach((dy, k) => box(`Chopper_CrossTube${k}`, CH, [c[0], c[1] + dy], z + 0.7, [2.2, 0.12, 0.12], 0, 'metal', 2));
        cyl('Chopper_Mast', CH, [c[0], c[1] + 0.2], z + 2.9, 0.25, 0.6, 'metal', 2);
        cyl('Chopper_Hub', CH, [c[0], c[1] + 0.2], z + 3.45, 0.6, 0.2, 'rotor', 2);
        [20, 110, 200, 290].forEach((a, k) => { const d = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)], q = add([c[0], c[1] + 0.2], mul(d, 2.6)); M('cube', `Chopper_Blade${k}`, CH, [q[0], q[1], z + 3.55], [5.0, 0.32, 0.05], a, 'rotor', 2); });
        [-1, 1].forEach(sg => box(`Chopper_Door${sg > 0 ? 'R' : 'L'}`, CH, [c[0] + sg * 1.1, c[1] - 0.2], z + 1.0, [0.06, 1.4, 1.3], 0, 'chopper', 2));
        cyl('Chopper_Light', CH, [c[0], c[1] - 3.1], z + 1.0, 0.25, 0.1, 'lamp', 2);
        colliders.push({ a: [c[0], c[1] - 2.6], b: [c[0], c[1] + 2.2], r: 1.4, z0: z, z1: z + 2.8 });
      }
      cyl('Terrace_Mast', F2, [66.6, 20.4], ZT, 0.25, 6, 'metal', 2, 0.3);
      cluster([[29.6, 36], [66.4, 36], [38, 55], [58, 55]], q => plant('TER', q, true));
      // ---------- the chateau roof garden (v6.2) ----------
      {
        const GD = def.garden, GF = 'Exterior/Garden', SNW = 'Exterior/Snow';
        // a hedge run from a to b (box hedge), with a snow cap and a low collider
        const hedge = (name, a, b, h, w) => { const c = lerp(a, b, 0.5), L = len(sub(b, a)), yw = yawOf(a, b);
          M('cube', name, GF, [c[0], c[1], ZT + h / 2], [L, w, h], yw, 'hedge', 2); M('cube', `Snow_${name}`, SNW, [c[0], c[1], ZT + h + 0.03], [L - 0.05, w - 0.1, 0.05], yw, 'snow', 2);
          colliders.push({ a, b, r: w / 2, z0: ZT, z1: ZT + h }); };
        // knot gardens: a 0.9 m border hedge with an opening in the middle of each side, low diagonal hedges, a ring hedge with 4 gaps,
        // topiary balls, and a glass gazebo (6 iron posts, a stepped glass dome) in the middle; paths lead straight in from each opening
        GD.knots.forEach(([x0, y0, w, d], g) => {
          const cx = x0 + w / 2, cy = y0 + d / 2, gap = 0.9, K = `Knot${g}`;
          [[[x0, y0], [x0 + w, y0]], [[x0 + w, y0], [x0 + w, y0 + d]], [[x0 + w, y0 + d], [x0, y0 + d]], [[x0, y0 + d], [x0, y0]]].forEach(([a, b], e) => {
            const u = norm(sub(b, a)), m = lerp(a, b, 0.5);
            hedge(`${K}_Border${e}a`, a, sub(m, mul(u, gap)), 0.9, 0.6); hedge(`${K}_Border${e}b`, add(m, mul(u, gap)), b, 0.9, 0.6); });
          [[x0 + 0.9, y0 + 0.9], [x0 + w - 0.9, y0 + 0.9], [x0 + w - 0.9, y0 + d - 0.9], [x0 + 0.9, y0 + d - 0.9]].forEach((q, k) => {
            const u = norm(sub([cx, cy], q)); hedge(`${K}_Diag${k}`, q, sub([cx, cy], mul(u, 3.5)), 0.5, 0.4); });
          for (let k = 0; k < 16; k++) { const a0 = k * Math.PI / 8, a1 = (k + 1) * Math.PI / 8, mid = (a0 + a1) / 2 * 180 / Math.PI;
            if ([0, 90, 180, 270, 360].some(t => Math.abs(mid - t) < 12)) continue;
            hedge(`${K}_Ring${k}`, [cx + 3.2 * Math.cos(a0), cy + 3.2 * Math.sin(a0)], [cx + 3.2 * Math.cos(a1), cy + 3.2 * Math.sin(a1)], 0.5, 0.35); }
          [[x0 + 1.2, y0 + 3], [x0 + w - 1.2, y0 + 3], [x0 + 1.2, y0 + d - 3], [x0 + w - 1.2, y0 + d - 3]].forEach((q, k) => {
            cyl(`${K}_TopiaryPot${k}`, GF, q, ZT, 0.6, 0.45, 'terracotta', 2, 0.35); ball(`${K}_Topiary${k}`, GF, q, ZT + 0.45, 0.95, 'hedge', 2); });
          cyl(`${K}_GazeboFloor`, GF, [cx, cy], ZT, 3.8, 0.12, 'stone', 2);
          for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, q = [cx + 1.6 * Math.cos(a), cy + 1.6 * Math.sin(a)]; cyl(`${K}_GazeboPost${k}`, GF, q, ZT + 0.12, 0.12, 2.5, 'iron', 2, 0.1); }
          cyl(`${K}_GazeboRing`, GF, [cx, cy], ZT + 2.62, 3.5, 0.15, 'iron', 2);
          [[3.4, 0.35], [2.7, 0.35], [1.8, 0.3], [0.9, 0.25]].forEach(([dd, h], k) => cyl(`${K}_GazeboDome${k}`, GF, [cx, cy], ZT + 2.77 + k * 0.33, dd, h, 'orangery_glass', 2));
          ball(`${K}_GazeboFinial`, GF, [cx, cy], ZT + 4.05, 0.3, 'gold', 2);
          M('cube', `${K}_GazeboBench`, GF, [cx, cy - 0.9, ZT + 0.55], [1.6, 0.45, 0.08], 0, 'darkwood', 2);
        });
        // topiary on stone pots beside the helipad steps
        GD.topiary.forEach((q, k) => { cyl(`Topiary${k}_Pot`, GF, q, ZT, 1.0, 0.7, 'stone', 2, 0.55); ball(`Topiary${k}_Ball`, GF, q, ZT + 0.7, 1.5, 'hedge', 2); ball(`Topiary${k}_Top`, GF, q, ZT + 2.1, 0.7, 'hedge', 2); });
        // the reflecting pool: a stone kerb, water 0.3 m deep, a two-bowl fountain in the middle
        { const [x0, y0, w, d] = GD.pool, cx = x0 + w / 2, cy = y0 + d / 2;
          [[[x0, y0], [x0 + w, y0]], [[x0 + w, y0], [x0 + w, y0 + d]], [[x0 + w, y0 + d], [x0, y0 + d]], [[x0, y0 + d], [x0, y0]]].forEach(([a, b], e) => {
            const c = lerp(a, b, 0.5), L = len(sub(b, a)) + 0.5; M('cube', `Pool_Kerb${e}`, GF, [c[0], c[1], ZT + 0.225], [L, 0.5, 0.45], yawOf(a, b), 'stone', 2);
            M('cube', `Snow_Pool_Kerb${e}`, SNW, [c[0], c[1], ZT + 0.47], [L - 0.1, 0.4, 0.04], yawOf(a, b), 'snow', 2); colliders.push({ a, b, r: 0.25, z0: ZT, z1: ZT + 0.45 }); });
          M('cube', 'Pool_Water', GF, [cx, cy, ZT + 0.3], [w - 0.5, d - 0.5, 0.04], 0, 'water', 2);
          cyl('Pool_FountainBase', GF, [cx, cy], ZT, 1.6, 0.6, 'stone', 2, 0.8); cyl('Pool_FountainStem', GF, [cx, cy], ZT + 0.6, 0.35, 0.7, 'stone', 2);
          cyl('Pool_FountainBowl', GF, [cx, cy], ZT + 1.3, 1.1, 0.2, 'stone', 2); cyl('Pool_FountainJet', GF, [cx, cy], ZT + 1.5, 0.08, 0.7, 'water', 2); ball('Pool_FountainTop', GF, [cx, cy], ZT + 2.1, 0.25, 'stone', 2); }
        // pergolas along the side walls: stone posts, oak beams and rafters, vines on top (benches and planters stand underneath)
        GD.pergolas.forEach(([x0, y0, w, d], g) => {
          const P2 = `Pergola${g}`;
          [x0 + 0.15, x0 + w - 0.15].forEach((x, i) => { for (let k = 0; k <= 4; k++) { const y = y0 + d * k / 4; box(`${P2}_Post${i}_${k}`, GF, [x, y], ZT, [0.3, 0.3, 2.6], 0, 'stone', 2, 0.18); }
            M('cube', `${P2}_Beam${i}`, GF, [x, y0 + d / 2, ZT + 2.72], [0.22, d + 0.6, 0.25], 0, 'darkwood', 2); });
          for (let y = y0; y <= y0 + d + 1e-6; y += 1.5) M('cube', `${P2}_Rafter${round(y)}`, GF, [x0 + w / 2, y, ZT + 2.92], [w + 0.6, 0.12, 0.16], 0, 'darkwood', 2);
          for (let y = y0 + 0.75; y < y0 + d; y += 3) { M('cube', `${P2}_Vine${round(y)}`, GF, [x0 + w / 2, y, ZT + 3.05], [w + 0.2, 1.6, 0.18], 0, 'hedge', 2); M('cube', `Snow_${P2}_Vine${round(y)}`, SNW, [x0 + w / 2, y, ZT + 3.16], [w, 1.4, 0.05], 0, 'snow', 2); }
        });
        // the exedra: a curved stone bench round the north apse, a statue at its heart
        { const { at, r } = GD.exedra; for (let k = 0; k < 12; k++) { const a0 = (12 + k * 13) * Math.PI / 180, a1 = (12 + (k + 1) * 13) * Math.PI / 180, am = (a0 + a1) / 2;
            const p0 = [at[0] + r * Math.cos(a0), at[1] - r * Math.sin(a0)], p1 = [at[0] + r * Math.cos(a1), at[1] - r * Math.sin(a1)], c = lerp(p0, p1, 0.5), out = [Math.cos(am), -Math.sin(am)], yw = yawOf(p0, p1), L = len(sub(p1, p0)) + 0.05;
            M('cube', `Exedra_Seat${k}`, GF, [c[0], c[1], ZT + 0.42], [L, 0.55, 0.12], yw, 'stone', 2); M('cube', `Exedra_Base${k}`, GF, [c[0], c[1], ZT + 0.18], [L, 0.4, 0.36], yw, 'stone', 2);
            const bk = add(c, mul(out, 0.33)); M('cube', `Exedra_Back${k}`, GF, [bk[0], bk[1], ZT + 0.7], [L, 0.14, 0.95], yw, 'stone', 2);
            colliders.push({ a: p0, b: p1, r: 0.35, z0: ZT, z1: ZT + 0.5 }); } }
        statue('TER', [48, -1.6], 'figure');
        GD.statues.forEach(q => statue('TER', q, 'figure'));
        // urns on the balustrade posts every 4 m (not on the stair mouths, not behind the orangery's glass)
        { const P = byId.TER.poly, [ox, oy, ow] = GD.orangery.rect; let n = 0;
          P.forEach((a, i) => { const b = P[(i + 1) % P.length], L = len(sub(b, a));
            if (L < 2 || Math.abs(a[1] - 44) < 0.01 && Math.abs(b[1] - 44) < 0.01) return;
            const k = Math.max(1, Math.round(L / 4));
            for (let j = 0; j <= k; j++) { const q = lerp(a, b, j / k); if (Math.abs(q[1] - 56) < 0.3 && q[0] > ox - 0.5 && q[0] < ox + ow + 0.5) continue;
              const id = `Urn${n++}`; box(`${id}_Cap`, GF, q, ZT + 1.06, [0.42, 0.42, 0.12], 0, 'stone', 2); cyl(`${id}_Foot`, GF, q, ZT + 1.18, 0.24, 0.16, 'stone', 2);
              ball(`${id}_Body`, GF, q, ZT + 1.3, 0.48, 'stone', 2, { sides: 10 }); cyl(`${id}_Lip`, GF, q, ZT + 1.74, 0.36, 0.08, 'stone', 2); } }); }
        // the winter orangery: a glass and iron house on a stone kerb, a pitched glass roof, two doorways on the north, citrus trees in tubs,
        // hanging lanterns; the clock frontispiece of the old pavilion stays on its south side
        { const O = GD.orangery, [x0, y0, w, d] = O.rect, x1 = x0 + w, y1 = y0 + d, OF = 'Exterior/Orangery', H = O.h, RZ = O.ridge, ym = (y0 + y1) / 2;
          const walls = [[[x0, y0], [x1, y0]], [[x1, y0], [x1, y1]], [[x1, y1], [x0, y1]], [[x0, y1], [x0, y0]]];
          const cuts = (a, b) => { // split the north wall at its doorways
            if (Math.abs(a[1] - y0) > 0.01 || Math.abs(b[1] - y0) > 0.01) return [[a, b]];
            const xs = O.doors.flatMap(x => [x - O.doorW / 2, x + O.doorW / 2]); return [[a, [xs[0], y0]], [[xs[1], y0], [xs[2], y0]], [[xs[3], y0], b]]; };
          let m = 0;
          walls.forEach(([a, b]) => cuts(a, b).forEach(([p, q]) => {
            const c = lerp(p, q, 0.5), L = len(sub(q, p)), yw = yawOf(p, q), u = norm(sub(q, p)), k = m++;
            M('cube', `Orangery_Kerb${k}`, OF, [c[0], c[1], ZT + 0.2], [L + 0.3, 0.35, 0.4], yw, 'stone', 2);
            M('cube', `Orangery_Glass${k}`, OF, [c[0], c[1], ZT + 0.4 + (H - 0.4) / 2], [L, 0.04, H - 0.4], yw, 'orangery_glass', 2);
            M('cube', `Orangery_Plate${k}`, OF, [c[0], c[1], ZT + H], [L + 0.2, 0.12, 0.12], yw, 'iron', 2);
            for (let t = 0; t <= L + 1e-6; t += Math.max(1.2, L / Math.max(1, Math.round(L / 1.5)))) { const s2 = add(p, mul(u, t)); box(`Orangery_Mullion${k}_${round(t)}`, OF, s2, ZT, [0.08, 0.08, H], yw, 'iron', 2); }
            colliders.push({ a: p, b: q, r: 0.2, z0: ZT, z1: ZT + H }); }));
          O.doors.forEach((x, k) => { [-1, 1].forEach(sg => box(`Orangery_DoorPost${k}_${sg > 0 ? 'R' : 'L'}`, OF, [x + sg * O.doorW / 2, y0], ZT, [0.16, 0.16, 3.0], 0, 'iron', 2));
            M('cube', `Orangery_DoorHead${k}`, OF, [x, y0, ZT + 3.05], [O.doorW + 0.3, 0.16, 0.14], 0, 'iron', 2);
            M('cube', `Orangery_DoorTransom${k}`, OF, [x, y0, ZT + 3.1 + (H - 3.1) / 2], [O.doorW, 0.04, H - 3.1], 0, 'orangery_glass', 2); });
          // the gable ends (east and west), stepped glass, and the pitched glass roof with iron rafters and a ridge
          [x0, x1].forEach((x, k) => { for (let j = 0; j < 4; j++) { const zz = H + j * (RZ - H) / 4, dd = d * (1 - (j + 0.5) / 4); M('cube', `Orangery_Gable${k}_${j}`, OF, [x, ym, ZT + zz + (RZ - H) / 8], [0.04, dd, (RZ - H) / 4], 0, 'orangery_glass', 2); } });
          const slope = Math.hypot(d / 2, RZ - H), pt = Math.atan2(RZ - H, d / 2) * 180 / Math.PI;
          [[y1, -90], [y0, 90]].forEach(([ye, yw], k) => { const cy2 = (ye + ym) / 2;
            M('cube', `Orangery_Roof${k}`, OF, [(x0 + x1) / 2, cy2, ZT + (H + RZ) / 2], [slope, w, 0.04], yw, 'orangery_glass', 2, { pitch: pt });
            for (let x = x0; x <= x1 + 1e-6; x += 1.5) M('cube', `Orangery_Rafter${k}_${round(x)}`, OF, [x, cy2, ZT + (H + RZ) / 2 + 0.04], [slope, 0.07, 0.07], yw, 'iron', 2, { pitch: pt });
            M('cube', `Snow_Orangery_Eave${k}`, SNW, [(x0 + x1) / 2, ye + (k ? 0.5 : -0.5), ZT + H + 0.2], [w - 0.4, 1.0, 0.05], 0, 'snow', 2); });
          M('cube', 'Orangery_Ridge', OF, [(x0 + x1) / 2, ym, ZT + RZ + 0.05], [w + 0.2, 0.16, 0.16], 0, 'iron', 2);
          for (let x = x0 + 1; x < x1; x += 2) cone(`Orangery_Crest${round(x)}`, OF, [x, ym], ZT + RZ + 0.13, 0.12, 0.35, 'iron', 2);
          // inside: four citrus trees in oak tubs, a wicker table, hanging lanterns (the chairs and pots come from the terrace props)
          [[42, 48.6], [54, 48.6], [44.6, 52.4], [51.4, 52.4]].forEach((q, k) => { box(`Orangery_Tub${k}`, OF, q, ZT, [0.9, 0.9, 0.7], 0, 'darkwood', 2, 0.5);
            cyl(`Orangery_Trunk${k}`, OF, q, ZT + 0.7, 0.16, 1.1, 'bark', 2); ball(`Orangery_Crown${k}`, OF, q, ZT + 1.6, 1.7, 'hedge', 2);
            [[0.5, 0.3], [-0.4, 0.45], [0.1, -0.55], [-0.5, -0.2]].forEach(([dx, dy], j) => ball(`Orangery_Orange${k}_${j}`, OF, [q[0] + dx, q[1] + dy], ZT + 2.2 + j * 0.12, 0.16, 'terracotta', 2)); });
          [43, 48, 53].forEach((x, k) => { cyl(`Orangery_LanternChain${k}`, OF, [x, ym], ZT + 4.4, 0.03, RZ - 4.4, 'iron', 2); ball(`Orangery_Lantern${k}`, OF, [x, ym], ZT + 4.0, 0.4, 'lamp', 2); });
        }
      }
      bench('TER', [29.6, 24], 90, 'stone'); bench('TER', [66.4, 24], 90, 'stone');
      cluster([[66.4, 40.2], [66.5, 41.1], [65.7, 40.7]], q => crate('TER', q, 0.8));
    }

    // chain spots: an iron plate with a ring and hanging chains, on the wall behind the spot
    (def.chainSpots || []).forEach((c, i) => {
      const [x, y, z] = P3(c.room, c.at), lv = lvOf(c.room), off = { N: [0, -0.45], S: [0, 0.45], E: [0.45, 0], W: [-0.45, 0] }[c.wall];
      const p = [x + off[0], y + off[1]], yaw = c.wall === 'N' || c.wall === 'S' ? 0 : 90;
      box(`Chain${i}_Plate`, 'Props/Chains', p, z + 1.1, [0.9, 0.12, 0.9], yaw, 'metal', lv);
      M('cylinder', `Chain${i}_Ring`, 'Props/Chains', [p[0], p[1], z + 1.55], [0.35, 0.35, 0.06], 0, 'steel', lv);
      [-0.25, 0.25].forEach((d, k) => { const q = yaw ? [p[0], p[1] + d] : [p[0] + d, p[1]]; box(`Chain${i}_Links${k}`, 'Props/Chains', q, z + 0.5, [0.06, 0.06, 1.0], 0, 'steel', lv); });
    });
    // laundry chute (one way down): hatch in the balcony floor, a shaft through the hall, a mouth in the boiler room
    (def.chutes || []).forEach((c, i) => {
      const a = c.from.at, b = c.to.at, top = floorAt(byId[c.from.room], a), bot = floorAt(byId[c.to.room], b);
      box(`Chute${i}_Hatch`, 'Props/Chute', a, top, [1.4, 1.4, 0.05], 0, 'vent', 1, 0, { movable: 'vent', hinge: [a[0] - 0.7, a[1], top] });
      box(`Chute${i}_HatchRim`, 'Props/Chute', a, top, [1.8, 1.8, 0.03], 0, 'metal', 1);
      box(`Chute${i}_Shaft`, 'Props/Chute', a, ZG, [1.6, 1.6, top - 0.2 - ZG], 0, 'darkwood', 0, 0.85);
      box(`Chute${i}_Mouth`, 'Props/Chute', b, bot, [1.6, 1.6, 1.2], 0, 'metal', -1);
      box(`Chute${i}_Bin`, 'Props/Chute', c.to.land, bot, [1.2, 1.0, 0.5], 0, 'fabric', -1);
    });
    // machines, vents (vent hatches hinge on one edge)
    (def.machines || []).forEach(m => {
      const [x, y, z] = P3(m.room, m.at), lv = lvOf(m.room);
      box(`Machine_${m.room}`, 'Machines', [x, y], z, [1.3, 0.9, 1.4], 0, 'machine', lv, 0.75);
      box(`Machine_${m.room}_Top`, 'Machines', [x, y], z + 1.4, [0.9, 0.6, 0.25], 0, 'lamp', lv);
    });
    (def.vents || []).forEach(v => { const [x, y, z] = P3(v.room, v.at); box(`Vent_${v.room}`, 'Vents', [x, y], z + 0.01, [1.0, 1.0, 0.04], 0, 'vent', lvOf(v.room), 0, { movable: 'vent', hinge: [x - 0.5, y, z + 0.01] }); });

    // ---------- outside: organic paths, the fountain plaza, lamps, benches, statues, hedges, the shed, pines, graves, fences, campfire ----------
    const pathStrips = [];
    SITE.paths.concat([SITE.loopLine]).forEach((pl, j) => { const PW = SITE.widthOf(pl); pl.slice(0, -1).forEach((a, i) => {
      const b = pl[i + 1], c = lerp(a, b, 0.5), Ls = len(sub(b, a));
      M('cube', `Path_${j}_${i}`, 'Outside/Paths', [c[0], c[1], 0.03], [Ls + 0.6, PW, 0.06], yawOf(a, b), 'path', 0);
      // a round joint wherever the path bends, so the pieces meet without spikes
      const nx = pl[i + 2]; if (nx && Math.abs(yawOf(b, nx) - yawOf(a, b)) % 360 > 2 && Math.abs(yawOf(b, nx) - yawOf(a, b)) % 360 < 358) M('cylinder', `PathJoint_${j}_${i}`, 'Outside/Paths', [b[0], b[1], 0.03], [PW, PW, 0.06], 0, 'path', 0, { sides: 24 });
      pathStrips.push({ a, b, w: PW });
    }); });
    {
      const pz = SITE.plaza, f = SITE.fountain;
      cyl('Plaza', 'Outside/Courtyard', pz.c, 0, pz.r * 2, 0.06, 'path', 0);
      for (let k = 0; k < 48; k++) {
        const a0 = 2 * Math.PI * k / 48, a1 = 2 * Math.PI * (k + 1) / 48, p0 = [pz.c[0] + (pz.r + 0.1) * Math.cos(a0), pz.c[1] + (pz.r + 0.1) * Math.sin(a0)], p1 = [pz.c[0] + (pz.r + 0.1) * Math.cos(a1), pz.c[1] + (pz.r + 0.1) * Math.sin(a1)], m = lerp(p0, p1, 0.5);
        if (SITE.paths.some(pl => pl.some(q => len(sub(q, m)) < SITE.widthOf(pl) / 2 + 0.3))) continue;   // gaps where the drive and arms join
        M('cube', `Plaza_Curb${k}`, 'Outside/Courtyard', [m[0], m[1], 0.08], [len(sub(p1, p0)) + 0.05, 0.25, 0.16], yawOf(p0, p1), 'stone', 0);
      }
      cyl('Fountain_Basin', 'Outside/Courtyard', f.at, 0, f.r * 2, 0.6, 'stone', 0, f.r);
      cyl('Fountain_Rim', 'Outside/Courtyard', f.at, 0.6, f.r * 2 + 0.2, 0.12, 'marble', 0);
      cyl('Fountain_Water', 'Outside/Courtyard', f.at, 0.32, f.r * 2 - 0.6, 0.24, 'water', 0);
      cyl('Fountain_Column', 'Outside/Courtyard', f.at, 0.5, 0.8, 1.2, 'stone', 0);
      cyl('Fountain_Bowl', 'Outside/Courtyard', f.at, 1.7, 3.0, 0.3, 'stone', 0);
      cyl('Fountain_BowlRim', 'Outside/Courtyard', f.at, 2.0, 3.15, 0.08, 'marble', 0);
      cyl('Fountain_BowlWater', 'Outside/Courtyard', f.at, 1.85, 2.6, 0.18, 'water', 0);
      cyl('Fountain_Column2', 'Outside/Courtyard', f.at, 2.0, 0.5, 1.0, 'stone', 0);
      cyl('Fountain_TopBowl', 'Outside/Courtyard', f.at, 3.0, 1.4, 0.25, 'stone', 0);
      ball('Fountain_Finial', 'Outside/Courtyard', f.at, 3.25, 0.45, 'marble', 0);
      SITE.lamps.forEach((p, i) => { cyl(`Lamp_Base${i}`, 'Outside/Lamps', p, 0, 0.4, 0.4, 'metal', 0, 0.25); cyl(`Lamp_Post${i}`, 'Outside/Lamps', p, 0.4, 0.16, 2.8, 'metal', 0); box(`Lamp_${i}`, 'Outside/Lamps', p, 3.2, [0.45, 0.45, 0.55], 0, 'lamp', 0); cone(`Lamp_Cap${i}`, 'Outside/Lamps', p, 3.75, 0.6, 0.35, 'metal', 0); });
      SITE.benches.forEach((b, i) => { box(`Yard_Bench${i}`, 'Outside/Benches', b.at, 0.42, [2.0, 0.55, 0.08], b.yaw, 'darkwood', 0, 0.7); [-1, 1].forEach(sg => box(`Yard_BenchLeg${i}_${sg}`, 'Outside/Benches', add(b.at, rot([sg * 0.85, 0], b.yaw)), 0, [0.14, 0.5, 0.42], b.yaw, 'metal', 0)); });
      SITE.statues.forEach((p, i) => { box(`Statue_Plinth${i}`, 'Outside/Statues', p, 0, [1.1, 1.1, 0.3], 0, 'stone', 0, 0.6); box(`Statue_Pedestal${i}`, 'Outside/Statues', p, 0.3, [0.8, 0.8, 1.1], 0, 'stone', 0); box(`Statue_Cap${i}`, 'Outside/Statues', p, 1.4, [1.0, 1.0, 0.15], 0, 'stone', 0);
        const from = meshes.length, face = Math.atan2(28 - p[1], 48 - p[0]) * 180 / Math.PI; M('sphere', `Statue_${i}`, 'Outside/Statues', [p[0], p[1], 2.4], [0.7, 0.7, 1.8], 0, 'marble', 0);
        toSwap(from, { area: 'GROUNDS', at: [p[0], p[1], 1.55], yaw: 0, facing: face, maxBounds: [1.2, 1.2, 2.6], level: 0 }); });   // faces the house, across the loop
      SITE.hedges.forEach((h, i) => { const c = lerp(h[0], h[1], 0.5); M('cube', `Hedge_${i}`, 'Outside/Hedges', [c[0], c[1], 0.55], [len(sub(h[1], h[0])), 0.9, 1.1], yawOf(h[0], h[1]), 'pine', 0); colliders.push({ a: h[0], b: h[1], r: 0.45, z0: 0, z1: 1.1 }); });
      const sh = SITE.shed;
      box('Shed', 'Outside/Shed', sh, 0, [4, 3, 2.4], 0, 'wood', 0); colliders.push({ a: [sh[0] - 1.5, sh[1]], b: [sh[0] + 1.5, sh[1]], r: 1.5, z0: 0, z1: 2.4 });
      box('Shed_Roof', 'Outside/Shed', sh, 2.4, [4.4, 3.4, 0.2], 0, 'slate', 0); cone('Shed_RoofCap', 'Outside/Shed', sh, 2.6, 4.2, 1.0, 'slate', 0);
      box('Shed_Door', 'Outside/Shed', [sh[0], sh[1] + 1.52], 0, [1.0, 0.06, 2.0], 0, 'darkwood', 0);
      [[sh[0] - 1.4, sh[1] + 3.4], [sh[0] - 0.8, sh[1] + 3.6], [sh[0] + 0.9, sh[1] + 3.5], [sh[0] + 1.5, sh[1] + 3.4]].forEach(q => small('OUT', q, 'cylinder', [0.4, 0.4, 0.4], 'terracotta'));
      [[sh[0] - 3.4, sh[1] + 0.6], [sh[0] + 3.4, sh[1] + 0.6], [sh[0] + 3.4, sh[1] - 0.6]].forEach(q => small('OUT', q, 'cube', [0.3, 0.3, 0.45], 'lamp'));
    }
    SITE.trees.forEach((t, i) => {
      const s = 0.8 + ((i * 37) % 10) / 20;
      cyl(`Pine_${i}_Trunk`, 'Outside/Trees', t, 0, 0.7 * s, 3 * s, 'bark', 0, 0.45);
      [[4.4, 2.4, 4.2], [3.4, 4.6, 3.8], [2.2, 6.8, 3.2]].forEach(([d, z, h], k) => M('cone', `Pine_${i}_C${k}`, 'Outside/TreeCanopies', [t[0], t[1], z * s + h * s / 2], [d * s, d * s, h * s], 0, k === 2 ? 'snow' : 'pine', 0, { sides: 10, collide: false }));   /* v6.7: canopies are seen, not bumped into */
    });
    // the graveyard: 4 rows of 6 headstones (slabs, crosses, obelisks) with mounds, a mausoleum, a low iron fence with stone corner posts and a gate
    {
      const g = SITE.graveyard, [x0, y0, x1, y1] = g.rect, F2 = 'Outside/Graves';
      // five kinds: 0 a Celtic cross with a ring, 1 an obelisk with a pyramid cap, 2 a ledger tomb with a carved border and iron rings,
      // 3 a broken headstone with its fallen piece, 4 a rounded headstone with iron grave rails; snowy mounds, a few candles and lanterns
      SITE.graves.forEach((gr, i) => {
        const p = gr.at, yaw = gr.rot, lean = gr.tilt, G2 = `Grave_${i}`, fw = d => add(p, rot([0, d], yaw)), side = d => add(p, rot([d, 0], yaw));
        if (gr.style === 0) {
          box(`${G2}_Base`, F2, p, 0, [0.9, 0.5, 0.25], yaw, 'grave', 0); box(`${G2}_Base2`, F2, p, 0.25, [0.7, 0.4, 0.2], yaw, 'grave', 0);
          M('cube', `${G2}_Shaft`, F2, [p[0], p[1], 1.25], [0.22, 0.2, 1.6], yaw, 'grave', 0, { pitch: lean * 0.3 });
          M('cube', `${G2}_Arm`, F2, [p[0], p[1], 1.6], [0.85, 0.2, 0.22], yaw, 'grave', 0);
          M('cylinder', `${G2}_Ring`, F2, [p[0], p[1], 1.6], [0.62, 0.62, 0.14], yaw + 90, 'grave', 0, { pitch: 90, sides: 12 });
        }
        if (gr.style === 1) { box(`${G2}_Plinth`, F2, p, 0, [0.9, 0.9, 0.45], yaw, 'grave', 0); box(`${G2}_Die`, F2, p, 0.45, [0.62, 0.62, 0.5], yaw, 'grave', 0); M('cube', `${G2}_Obelisk`, F2, [p[0], p[1], 1.85], [0.42, 0.42, 1.8], yaw, 'grave', 0); M('cone', `${G2}_Cap`, F2, [p[0], p[1], 2.9], [0.46, 0.46, 0.3], yaw + 45, 'grave', 0, { sides: 4 }); }
        if (gr.style === 2) {
          box(`${G2}_Ledger`, F2, fw(0.6), 0, [1.2, 2.2, 0.45], yaw, 'grave', 0); box(`${G2}_LedgerTop`, F2, fw(0.6), 0.45, [1.3, 2.3, 0.1], yaw, 'grave', 0);
          box(`${G2}_Border`, F2, fw(0.6), 0.55, [1.0, 2.0, 0.04], yaw, 'stone', 0);
          [[-0.5, -0.4], [0.5, -0.4], [-0.5, 1.6], [0.5, 1.6]].forEach(([dx, dy], k) => cyl(`${G2}_Ring${k}`, F2, add(p, rot([dx, dy], yaw)), 0.58, 0.14, 0.03, 'iron', 0));
          colliders.push({ a: p, b: fw(1.2), r: 0.65, z0: 0, z1: 0.6 });
        }
        if (gr.style === 3) { M('cube', `${G2}_Stump`, F2, [p[0], p[1], 0.35], [0.8, 0.2, 0.7], yaw, 'grave', 0, { pitch: lean }); M('cube', `${G2}_Break`, F2, [p[0], p[1], 0.75], [0.7, 0.2, 0.18], yaw, 'grave', 0, { pitch: 18 }); const f = fw(0.9); M('cube', `${G2}_Fallen`, F2, [f[0], f[1], 0.12], [0.75, 0.55, 0.2], yaw + 14, 'grave', 0); }
        if (gr.style === 4) {
          M('cube', `${G2}_Stone`, F2, [p[0], p[1], 0.55], [0.8, 0.2, 1.1], yaw, 'grave', 0, { pitch: lean });
          M('cylinder', `${G2}_Top`, F2, [p[0], p[1], 1.1], [0.8, 0.2, 0.2], yaw + 90, 'grave', 0, { pitch: 90 });
          [-0.55, 0.55].forEach((dx, k) => { const a2 = add(p, rot([dx, 0.3], yaw)), b2 = add(p, rot([dx, 2.3], yaw)), c2 = lerp(a2, b2, 0.5); M('cube', `${G2}_Rail${k}`, F2, [c2[0], c2[1], 0.5], [0.04, 2.0, 0.04], yaw, 'iron', 0); for (let t = 0.3; t <= 2.31; t += 0.4) { const q = add(p, rot([dx, t], yaw)); box(`${G2}_RailBar${k}_${round(t)}`, F2, q, 0, [0.03, 0.03, 0.55], 0, 'iron', 0); } });
        }
        if (gr.style !== 1 && gr.style !== 2) colliders.push({ a: p, b: p, r: 0.45, z0: 0, z1: 1.2 });
        if (gr.style !== 2) { const m2 = fw(1.25); box(`${G2}_Mound`, F2, m2, 0, [0.9, 1.8, 0.16], yaw, 'dirt', 0); box(`Snow_Grave_${i}`, 'Exterior/Snow', m2, 0.16, [0.8, 1.6, 0.04], yaw, 'snow', 0); }
        if (i % 4 === 1) { const c = side(-0.6); cyl(`${G2}_Candle`, F2, c, 0, 0.08, 0.22, 'plaster', 0); cone(`${G2}_CandleFlame`, F2, c, 0.22, 0.05, 0.1, 'fire', 0); }
        if (i % 4 === 3) { const c = side(0.65); box(`${G2}_Lantern`, F2, c, 0, [0.28, 0.28, 0.4], yaw, 'fire', 0); cone(`${G2}_LanternCap`, F2, c, 0.4, 0.36, 0.2, 'iron', 0, { sides: 4 }); }
      });
      // the withered oak: a thick trunk, bare branches reaching out and up
      {
        const o = g.oak; cyl('Oak_Trunk', F2, o, 0, 1.1, 5.5, 'bark', 0, 0.6, { sides: 10 }); cyl('Oak_Root', F2, o, 0, 1.8, 0.5, 'bark', 0, 0, { sides: 10 });
        [[0, 3.5, 40], [70, 4.2, 35], [150, 3.8, 45], [220, 4.6, 30], [290, 5.0, 38], [110, 5.4, 25]].forEach(([a, z, pt], k) => {
          const d = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)], o2 = aim([d[0] * Math.sin(pt * Math.PI / 180) * 2, d[1] * Math.sin(pt * Math.PI / 180) * 2, Math.cos(pt * Math.PI / 180) * 2]), c = add(o, mul(d, 0.9));
          M('cone', `Oak_Branch${k}`, F2, [c[0], c[1], z + 0.6], [0.32, 0.32, 3.2], o2.yaw, 'bark', 0, { pitch: o2.pitch, sides: 6 });
        });
        box('Snow_Oak', 'Exterior/Snow', o, 5.5, [1.0, 1.0, 0.06], 0, 'snow', 0);
      }
      { const m = g.mausoleum, [w, d] = m.size; box('Mausoleum', F2, m.at, 0, [w, d, 4.2], 0, 'stone', 0); colliders.push({ a: [m.at[0], m.at[1] - d / 2 + w / 2], b: [m.at[0], m.at[1] + d / 2 - w / 2], r: w / 2, z0: 0, z1: 4.2 });
        box('Mausoleum_Roof', F2, m.at, 4.2, [w + 0.6, d + 0.6, 0.4], 0, 'slate', 0); cone('Mausoleum_Spire', F2, m.at, 4.6, 3, 3.2, 'slate', 0); box('Snow_Mausoleum', 'Exterior/Snow', m.at, 4.6, [w + 0.4, d + 0.4, 0.06], 0, 'snow', 0);
        box('Mausoleum_Door', F2, [m.at[0] - w / 2 - 0.03, m.at[1]], 0, [0.06, 1.6, 2.6], 0, 'iron', 0);
        [-1, 1].forEach(sg => column(`Mausoleum_Column${sg > 0 ? 'R' : 'L'}`, F2, [m.at[0] - w / 2 - 0.6, m.at[1] + sg * 1.3], 0, 3.6, 0.4, 0, 'stone')); }
      // the fence (v6.5: a rounded outline, r 4 m, the user asked): stone kerb, iron bars with spear tips, posts along the outline about
      // every 2.5 m and at each end of a curve; open at the gate (west side)
      const ring = g.poly, nR = ring.length;
      let sincePost = 99, lastU = null;
      ring.forEach((a, k) => {
        const b = ring[(k + 1) % nR], u = norm(sub(b, a)), Ls = len(sub(b, a)), yaw = yawOf(a, b);
        const turn = lastU ? Math.abs(cross(lastU, u)) : 1; lastU = u;
        // posts about every 3 m along the curve, and where it bends more sharply
        if (sincePost >= 3.0 || (turn > 0.25 && sincePost >= 1.2)) { box(`GraveFence_Post${k}`, F2, a, 0, [0.5, 0.5, 1.6], 0, 'stone', 0, 0.3); ball(`GraveFence_PostCap${k}`, F2, a, 1.6, 0.36, 'stone', 0); sincePost = 0; }
        sincePost += Ls;
        // open 3.2 m round the gate
        const sG = dot(sub(g.gateAt, a), u), offG = Math.abs(cross(u, sub(g.gateAt, a)));
        let runs = [[0, Ls]]; if (offG < 1.6) { const hw = Math.sqrt(1.6 * 1.6 - offG * offG); runs = [[0, Math.min(Ls, sG - hw)], [Math.max(0, sG + hw), Ls]].filter(([p0, p1]) => p1 - p0 > 0.05); }
        runs.forEach(([t0, t1], j) => { const c = add(a, mul(u, (t0 + t1) / 2)), L2 = t1 - t0;
          M('cube', `GraveFence_Kerb${k}_${j}`, F2, [c[0], c[1], 0.12], [L2 + 0.06, 0.35, 0.25], yaw, 'stone', 0); [0.4, 1.15].forEach((z, r) => M('cube', `GraveFence_Rail${k}_${j}_${r}`, F2, [c[0], c[1], z], [L2 + 0.04, 0.05, 0.05], yaw, 'iron', 0));
          colliders.push({ a: add(a, mul(u, t0)), b: add(a, mul(u, t1)), r: 0.2, z0: 0, z1: 1.3 });
          for (let tb = t0 + 0.16; tb < t1 - 0.08; tb += 0.32) { const q = add(a, mul(u, tb)); box(`GraveFence_Bar${k}_${j}_${round(tb)}`, F2, q, 0.25, [0.03, 0.03, 1.05], 0, 'iron', 0); cone(`GraveFence_Tip${k}_${j}_${round(tb)}`, F2, q, 1.3, 0.07, 0.14, 'iron', 0, { sides: 4 }); } });
      });
      // stone gate piers either side of the opening
      [-1, 1].forEach(sg => { const q = add(g.gateAt, mul(g.gateU, sg * 1.75)); box(`GraveGate_Pier${sg > 0 ? 'R' : 'L'}`, F2, q, 0, [0.6, 0.6, 1.9], 0, 'stone', 0, 0.35); ball(`GraveGate_PierCap${sg > 0 ? 'R' : 'L'}`, F2, q, 1.9, 0.42, 'stone', 0); });
      // the open gate leaves
      [-1, 1].forEach(sg => { const h = add(g.gateAt, mul(g.gateU, sg * 1.6)), dir = norm(add(mul(g.gateU, -sg * 0.5), mul(g.gateN, 0.866))), ang = Math.atan2(dir[1], dir[0]) * 180 / Math.PI, m2 = add(h, mul(dir, 0.75)); M('cube', `GraveGate${sg > 0 ? 'R' : 'L'}`, F2, [m2[0], m2[1], 0.7], [1.5, 0.05, 1.1], ang, 'iron', 0, { movable: 'gate', hinge: [h[0], h[1], 0.15] }); });   // standing open, swung outwards
    }
    // the boundary wall round the estate (v6.3, design A of the grounds proposal: grand ironwork): a 0.9 m stone base and coping with a
    // band of dog bars, iron bars every 0.3 m to 3.9 m with gilded spear tips, three rails and a band of iron rings, rusticated stone piers
    // every 6 m with stone urns (a lantern on every 3rd), and a clipped yew hedge 2 m tall just inside; snow on the caps; only two openings
    const wallPiers = [];
    {
      const W = SITE.wall, n = W.length, F2 = 'Outside/Wall', gy = SITE.graveyard.rect;
      const inwardOf = (p, nn) => len(sub(add(p, nn), [48, 40])) < len(sub(p, [48, 40])) ? nn : mul(nn, -1);
      const nearGrave = p => p[0] > gy[0] - 3 && p[0] < gy[2] + 3 && p[1] > gy[1] - 3 && p[1] < gy[3] + 3;
      let acc = 0;
      for (let j = 0; j < n; j++) {
        if (j > 0) acc += len(sub(W[j], W[j - 1]));
        const g = SITE.gates.find(g2 => j >= g2.i0 && j <= g2.i1);
        if (g) { if (j === g.i0 || j === g.i1) wallPiers.push({ p: W[j], j, acc, gate: true }); continue; }
        const lastP = wallPiers[wallPiers.length - 1];
        if (!lastP || acc - lastP.acc >= 6) wallPiers.push({ p: W[j], j, acc });
      }
      wallPiers.forEach((q, k) => {
        const r = wallPiers[(k + 1) % wallPiers.length];
        if (q.gate && r.gate && SITE.gates.some(g => g.i0 === q.j && g.i1 === r.j)) return;   // the gate opening
        const a = q.p, b = r.p, c = lerp(a, b, 0.5), L2 = len(sub(b, a)), yaw = yawOf(a, b), u = norm(sub(b, a)), nn = perp(u), at = t => add(a, mul(u, t)), o = aim([nn[0], nn[1], 0]);
        M('cube', `Wall_Base${k}`, F2, [c[0], c[1], 0.45], [L2, 0.6, 0.9], yaw, 'stone', 0);
        M('cube', `Wall_Coping${k}`, F2, [c[0], c[1], 0.975], [L2 + 0.05, 0.75, 0.15], yaw, 'stone', 0);
        M('cube', `Snow_WallCoping${k}`, 'Exterior/Snow', [c[0], c[1], 1.08], [L2, 0.65, 0.05], yaw, 'snow', 0);
        M('cube', `Wall_DogBars${k}`, F2, [c[0], c[1], 1.25], [L2, 0.04, 0.4], yaw, 'grille', 0);
        [1.45, 3.15, 3.55].forEach((z, r2) => M('cube', `Wall_Rail${k}_${r2}`, F2, [c[0], c[1], z], [L2, 0.05, 0.06], yaw, 'iron', 0));
        for (let t = 0.6; t < L2 - 0.55; t += 0.3) { const q2 = at(t); box(`Wall_Bar${k}_${round(t)}`, F2, q2, 1.05, [0.035, 0.035, 2.85], 0, 'iron', 0); cone(`Wall_Spear${k}_${round(t)}`, F2, q2, 3.9, 0.08, 0.26, 'gold', 0, { sides: 4 }); }
        for (let t = 1.0; t < L2 - 0.6; t += 1.0) { const q2 = at(t); M('cylinder', `Wall_Ring${k}_${round(t)}`, F2, [q2[0], q2[1], 3.35], [0.34, 0.34, 0.03], o.yaw, 'grille', 0, { pitch: o.pitch, sides: 6 }); }
        colliders.push({ a, b, r: 0.32, z0: 0, z1: 3.9, wall: true });
        // the yew hedge just inside the railings (not by the gates, not round the graveyard's fence)
        if (!q.gate && !r.gate && !nearGrave(c)) { const inw = inwardOf(c, nn), h0 = add(a, mul(inw, 1.35)), h1 = add(b, mul(inw, 1.35)), hc = lerp(h0, h1, 0.5);
          M('cube', `Wall_Hedge${k}`, F2, [hc[0], hc[1], 1.0], [L2 + 0.1, 0.9, 2.0], yaw, 'yew', 0); M('cube', `Snow_WallHedge${k}`, 'Exterior/Snow', [hc[0], hc[1], 2.03], [L2, 0.8, 0.05], yaw, 'snow', 0);
          colliders.push({ a: h0, b: h1, r: 0.45, z0: 0, z1: 2.0 }); }
      });
      // rusticated piers with stone urns (gilt finials); a lantern on every 3rd
      wallPiers.forEach((q, i) => {
        if (q.gate) return;
        const p = q.p;
        box(`WallPier${i}`, F2, p, 0, [1.1, 1.1, 4.6], 0, 'stone', 0, 0.65);
        for (let z = 1.2; z < 4.4; z += 1.2) box(`WallPier${i}_Band${round(z)}`, F2, p, z, [1.16, 1.16, 0.06], 0, 'stone', 0);
        box(`WallPier${i}_Cap`, F2, p, 4.6, [1.4, 1.4, 0.25], 0, 'stone', 0); box(`Snow_WallPier${i}`, 'Exterior/Snow', p, 4.85, [1.3, 1.3, 0.05], 0, 'snow', 0);
        if (i % 3 === 0) { box(`WallPier${i}_Lantern`, F2, p, 4.85, [0.4, 0.4, 0.6], 0, 'fire', 0); cone(`WallPier${i}_LanternCap`, F2, p, 5.45, 0.55, 0.35, 'iron', 0); }
        else { cyl(`WallPier${i}_UrnFoot`, F2, p, 4.85, 0.4, 0.2, 'stone', 0); ball(`WallPier${i}_Urn`, F2, p, 5.05, 0.7, 'stone', 0, { sides: 10 }); cyl(`WallPier${i}_UrnLip`, F2, p, 5.7, 0.5, 0.08, 'stone', 0); ball(`WallPier${i}_UrnFinial`, F2, p, 5.78, 0.2, 'gold', 0); }
      });
    }
    // the gates: the main gate has grand urn piers, a scrolled iron overthrow with a gilt crest and iron gates standing open (v6.3); the east gate has iron gates to the station path
    SITE.gates.forEach((g, gi) => {
      const F2 = gi ? 'Outside/EastGate' : 'Outside/Gatehouse', u = norm(sub(g.b, g.a)), n = perp(u), W2 = len(sub(g.b, g.a)), tag = gi ? 'EastGate' : 'Gatehouse';
      [g.a, g.b].forEach((p, i) => {
        const sg = i ? 1 : -1;
        if (!gi) {
          // a grand gate pier (v6.3, design A): rusticated stone 1.6 m square and 5.6 m tall, a stone urn with a gilt finial, a lantern inside
          box(`${tag}_Plinth${i}`, F2, p, 0, [2.0, 2.0, 0.4], 0, 'stone', 0, 1.0);
          box(`${tag}_Pier${i}`, F2, p, 0.4, [1.6, 1.6, 5.2], 0, 'stone', 0);
          for (let z = 1.0; z < 5.4; z += 0.6) box(`${tag}_Band${i}_${round(z)}`, F2, p, z, [1.68, 1.68, 0.06], 0, 'stone', 0);
          box(`${tag}_Cap${i}`, F2, p, 5.6, [2.0, 2.0, 0.3], 0, 'stone', 0); box(`Snow_${tag}${i}`, 'Exterior/Snow', p, 5.9, [1.9, 1.9, 0.06], 0, 'snow', 0);
          cyl(`${tag}_UrnFoot${i}`, F2, p, 5.9, 0.6, 0.3, 'stone', 0); ball(`${tag}_Urn${i}`, F2, p, 6.2, 1.0, 'stone', 0); cyl(`${tag}_UrnLip${i}`, F2, p, 7.1, 0.7, 0.1, 'stone', 0); ball(`${tag}_UrnFinial${i}`, F2, p, 7.2, 0.3, 'gold', 0);
          const inward = len(sub(add(p, mul(n, 3)), [48, 40])) < len(sub(add(p, mul(n, -3)), [48, 40])) ? n : mul(n, -1), lp = add(p, mul(inward, 1.15)), yaw = yawOf(g.a, g.b);
          box(`${tag}_Bracket${i}`, F2, add(p, mul(inward, 0.95)), 3.9, [0.08, 0.5, 0.08], yaw + 90, 'iron', 0);
          box(`${tag}_Lantern${i}`, F2, lp, 3.3, [0.36, 0.36, 0.55], 0, 'fire', 0); cone(`${tag}_LanternCap${i}`, F2, lp, 3.85, 0.46, 0.28, 'iron', 0);
        } else {
          box(`${tag}_Pier${i}`, F2, p, 0, [1.4, 1.4, 4.6], 0, 'stone', 0, 0.75);
          box(`${tag}_Cap${i}`, F2, p, 4.6, [1.7, 1.7, 0.3], 0, 'stone', 0); ball(`${tag}_Ball${i}`, F2, p, 4.9, 0.6, 'stone', 0);
          box(`Snow_${tag}${i}`, 'Exterior/Snow', p, 4.9, [1.6, 1.6, 0.06], 0, 'snow', 0);
        }
        if (!gi && i === 1) {
          // the overthrow: two iron arches over the opening, iron rings between them, a gilt crest at the top
          const mid = lerp(g.a, g.b, 0.5), yaw = yawOf(g.a, g.b), half = W2 / 2 - 0.8, arc = (t, z0, A) => z0 + A * (1 - (t / half) ** 2);
          [[5.0, 1.5, 'O'], [5.5, 1.3, 'I']].forEach(([z0, A, tg]) => { for (let k = 0; k < 10; k++) { const t0 = -half + 2 * half * k / 10, t1 = -half + 2 * half * (k + 1) / 10, za = arc(t0, z0, A), zb = arc(t1, z0, A), m = add(mid, mul(u, (t0 + t1) / 2));
            M('cube', `${tag}_Overthrow${tg}${k}`, F2, [m[0], m[1], (za + zb) / 2], [Math.hypot(t1 - t0, zb - za) + 0.02, 0.07, 0.08], yaw, 'iron', 0, { pitch: Math.atan2(zb - za, t1 - t0) * 180 / Math.PI }); } });
          const o2 = aim([n[0], n[1], 0]);
          for (let t = -half + 0.7; t < half - 0.5; t += 0.9) { const m = add(mid, mul(u, t)); M('cylinder', `${tag}_OverthrowRing${round(t + W2)}`, F2, [m[0], m[1], (arc(t, 5.0, 1.5) + arc(t, 5.5, 1.3)) / 2], [0.4, 0.4, 0.03], o2.yaw, 'grille', 0, { pitch: o2.pitch, sides: 10 }); }
          M('cylinder', `${tag}_Crest`, F2, [mid[0], mid[1], 7.25], [0.8, 0.8, 0.06], o2.yaw, 'gold', 0, { pitch: o2.pitch }); ball(`${tag}_CrestTop`, F2, mid, 7.6, 0.3, 'gold', 0);
          [-1, 1].forEach(sg2 => { const e = add(mid, mul(u, sg2 * (half + 0.2))); box(`${tag}_OverthrowPost${sg2 > 0 ? 'R' : 'L'}`, F2, e, 3.2, [0.1, 0.1, 1.8], 0, 'iron', 0); });
        }
        // a gate leaf hinged at the pier, standing open inward (towards the estate)
        const inward = len(sub(add(p, mul(n, 3)), [48, 40])) < len(sub(add(p, mul(n, -3)), [48, 40])) ? n : mul(n, -1);
        const hinge = add(p, mul(u, -sg * (gi ? 0.75 : 0.95))), dir = norm(add(mul(inward, 0.94), mul(u, sg * 0.34))), Lg = W2 / 2 - (gi ? 0.75 : 0.95), m2 = add(hinge, mul(dir, Lg / 2)), ang = yawOf(hinge, add(hinge, dir));
        M('cube', `${tag}_Gate${i}`, F2, [m2[0], m2[1], 1.5], [Lg, 0.06, 2.6], ang, 'iron', 0, { movable: 'gate', hinge: [round(hinge[0]), round(hinge[1]), 0.2] });
        for (let t = 0.3; t < Lg; t += 0.35) { const q = add(hinge, mul(dir, t)); cone(`${tag}_GateSpear${i}_${round(t)}`, F2, q, 2.8, 0.08, 0.22, 'iron', 0, { sides: 4 }); }
        colliders.push({ a: hinge, b: add(hinge, mul(dir, Lg)), r: 0.06, z0: 0, z1: 2.8 });
      });
    });
    // the low garden railing round the house: a stone kerb, iron bars, posts every 3 m, open at the drive, the back steps, the garage stair and the ramp
    {
      const R2 = SITE.garden.poly.concat([SITE.garden.poly[0]]), F2 = 'Outside/GardenRail', gap = p => SITE.garden.gaps.some(([x0, y0, x1, y1]) => p[0] >= x0 && p[0] <= x1 && p[1] >= y0 && p[1] <= y1);
      let k = 0;
      for (let i = 0; i + 1 < R2.length; i++) {
        const a = R2[i], b = R2[i + 1], Ls = len(sub(b, a)), u = norm(sub(b, a)), yaw = yawOf(a, b);
        const n2 = Math.max(1, Math.round(Ls / 3));
        for (let s2 = 0; s2 < n2; s2++) {
          const p0 = add(a, mul(u, Ls * s2 / n2)), p1 = add(a, mul(u, Ls * (s2 + 1) / n2)), c = lerp(p0, p1, 0.5), L2 = len(sub(p1, p0));
          if (gap(c) || gap(p0) || gap(p1)) continue;
          M('cube', `GardenKerb${k}`, F2, [c[0], c[1], 0.15], [L2 + 0.02, 0.4, 0.3], yaw, 'stone', 0);
          M('cube', `GardenRailTop${k}`, F2, [c[0], c[1], 1.15], [L2, 0.04, 0.05], yaw, 'iron', 0);
          for (let t = 0.2; t < L2; t += 0.4) { const q = add(p0, mul(u, t)); box(`GardenBar${k}_${round(t)}`, F2, q, 0.3, [0.025, 0.025, 0.9], 0, 'iron', 0); }
          box(`GardenPost${k}`, F2, p0, 0, [0.22, 0.22, 1.35], 0, 'iron', 0); box(`GardenPostCap${k}`, F2, p0, 1.35, [0.18, 0.18, 0.12], 0, 'brass', 0);
          colliders.push({ a: p0, b: p1, r: 0.2, z0: 0, z1: 1.2 });
          k++;
        }
      }
    }
    // fire lamps: iron posts with a caged flame, and wall torches beside the outside doors; each is a flickering light for Unreal
    const fireLights = [];
    SITE.fire.forEach((f, i) => {
      const F2 = 'Outside/FireLamps', p = f.at;
      if (f.kind === 'post') {
        cyl(`FireLamp${i}_Base`, F2, p, 0, 0.5, 0.3, 'stone', 0, 0.25); cyl(`FireLamp${i}_Post`, F2, p, 0.3, 0.14, 2.5, 'iron', 0);
        [0, 90].forEach(a => box(`FireLamp${i}_Cage${a}`, F2, p, 2.8, [0.5, 0.04, 0.6], a, 'iron', 0)); cone(`FireLamp${i}_Flame`, F2, p, 2.85, 0.3, 0.45, 'fire', 0); cone(`FireLamp${i}_Cap`, F2, p, 3.4, 0.6, 0.35, 'iron', 0);
        fireLights.push({ id: `FIRE_${i}`, kind: 'fire', x: p[0], y: p[1], z: 3.1, level: 0, lumens: 1800, radius: 10, color: '#ff9a4a' });
      } else {
        const z = p[1] < 1 ? ZG + 2.6 : 2.8, W2 = Math.abs(p[0]) < 1 ? [-1, 0] : p[1] < 1 ? [0, -1] : [0, 1], q = add(p, mul(W2, 0.35)), yaw = Math.atan2(W2[1], W2[0]) * 180 / Math.PI;
        box(`Torch${i}_Plate`, F2, p, z - 0.3, [0.08, 0.25, 0.4], yaw, 'iron', 0); M('cube', `Torch${i}_Arm`, F2, [q[0], q[1], z - 0.05], [0.4, 0.05, 0.05], yaw, 'iron', 0, { pitch: -20 });
        cyl(`Torch${i}_Cup`, F2, add(p, mul(W2, 0.55)), z, 0.2, 0.15, 'iron', 0); cone(`Torch${i}_Flame`, F2, add(p, mul(W2, 0.55)), z + 0.15, 0.22, 0.4, 'fire', 0);
        const fp = add(p, mul(W2, 0.55)); fireLights.push({ id: `FIRE_${i}`, kind: 'fire', x: round(fp[0]), y: round(fp[1]), z: round(z + 0.35), level: 0, lumens: 1200, radius: 8, color: '#ff9a4a' });
      }
    });
    // grass (v6.7): no placeholder tufts in the model; the clusters are foliage spots only (layout.json foliage.grass), for grass with no collision in Unreal
    // ---------- v6.7: campfires (7 more, the user's pick): a ring of real stones, a log teepee with flames and a light, a kettle on a tripod,
    //            log benches, a wood stack and a lantern post; the forest camps outside the wall sit on the ground there ----------
    const rock = (name, folder, q, z, d, yaw, lv, snow, lowPoly) => { M('sphere', name, folder, [q[0], q[1], z + d * 0.22], [d * 1.25, d, d * 0.72], yaw, 'stone', lv, { sides: lowPoly ? 5 : 6, lat: lowPoly ? 2 : 3 });
      if (snow) M('sphere', `Snow_${name}`, folder === 'Valley/Rocks' ? folder : 'Exterior/Snow', [q[0], q[1], z + d * 0.5], [d * 0.9, d * 0.7, d * 0.22], yaw, 'snow', lv, { sides: 5, lat: 2 }); };
    const campFx = [];   // the new campfires' lights and scorch marks (added with the others below)
    SITE.campfires.forEach((c, k) => { const F = inPoly(c, SITE.wall) ? 'Outside/Campfire' : 'Valley/Camps',   /* the forest camps outside the wall go with the forest */ T = k ? `Campfire${k}` : 'Campfire', g0 = Math.min(...[[0, 0], [1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5]].map(([dx, dy]) => terrainHeight(c[0] + dx, c[1] + dy)));
      const z = inPoly(c, SITE.wall) ? 0 : round(g0 - 0.05);
      for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + k, q = add(c, [Math.cos(a) * 1.15, Math.sin(a) * 1.15]); rock(`${T}_RingStone${i}`, F, q, z - 0.05, 0.42 + ((i * 7 + k) % 3) * 0.06, a * 57.3, 0, false); }
      C(c, 1.4, z, z + 0.4);
      [0, 120, 240].forEach((a, j) => { const q = add(c, [Math.cos((a + 30 * k) * Math.PI / 180) * 0.32, Math.sin((a + 30 * k) * Math.PI / 180) * 0.32]); M('cylinder', `${T}_Teepee${j}`, F, [q[0], q[1], z + 0.55], [0.14, 0.14, 1.2], a + 30 * k, 'log', 0, { pitch: 25, sides: 6 }); });   /* leaning in */
      M('cone', `${T}_Fire`, F, [c[0], c[1], z + 0.75], [0.9, 0.9, 1.1], 0, 'fire', 0); M('cone', `${T}_FireTip`, F, [c[0] + 0.2, c[1] - 0.1, z + 0.7], [0.45, 0.45, 0.9], 0, 'fire', 0);
      [0, 120, 240].forEach((a, j) => { const q = add(c, [Math.cos(a * Math.PI / 180) * 0.85, Math.sin(a * Math.PI / 180) * 0.85]); M('cube', `${T}_Tripod${j}`, F, [(q[0] + c[0]) / 2, (q[1] + c[1]) / 2, z + 1.05], [2.27, 0.04, 0.04], a + 180, 'iron', 0, { pitch: 68 }); });   /* from the foot up to the apex over the fire */
      box(`${T}_Chain`, F, c, z + 1.35, [0.03, 0.03, 0.75], 0, 'iron', 0); cyl(`${T}_Kettle`, F, c, z + 1.08, 0.38, 0.32, 'iron', 0, 0, { sides: 8 });
      [[-1, 2.9], [1, 2.9]].forEach(([sg, d], j) => { const a = (k * 47 + j * 180) * Math.PI / 180, q = add(c, [Math.cos(a) * d, Math.sin(a) * d]); M('cylinder', `${T}_LogBench${j}`, F, [q[0], q[1], z + 0.22], [0.45, 0.45, 2.2], a * 57.3 + 90, 'log', 0, { pitch: 90, sides: 8, morph: true }); C(q, 1.0, z, z + 0.45); });
      { const a = (k * 47 + 90) * Math.PI / 180, q = add(c, [Math.cos(a) * 3.2, Math.sin(a) * 3.2]); for (let r0 = 0; r0 < 3; r0++) for (let i = 0; i < 4 - r0; i++) M('cylinder', `${T}_Wood${r0}${i}`, F, [q[0] + Math.cos(a + 1.57) * (i - (3 - r0) / 2) * 0.3, q[1] + Math.sin(a + 1.57) * (i - (3 - r0) / 2) * 0.3, z + 0.14 + r0 * 0.25], [0.26, 0.26, 1.1], a * 57.3, 'log', 0, { pitch: 90, sides: 6 }); C(q, 0.8, z, z + 0.8);
        const lp = add(c, [Math.cos(a + 3.14) * 3.0, Math.sin(a + 3.14) * 3.0]); cyl(`${T}_LanternPost`, F, lp, z, 0.1, 1.7, 'iron', 0, 0.1, { sides: 6 }); box(`${T}_Lantern`, F, lp, z + 1.7, [0.24, 0.24, 0.34], 0, 'lamp', 0); }
      if (k) campFx.push({ k, c, z }); });
    // ---------- v6.7: stones in the grounds (groups of 2-5, snow on the big ones) ----------
    SITE.stones.forEach((g, i) => g.rocks.forEach((r, k) => { rock(`Stone_${i}_${k}`, 'Outside/Stones', r.q, -0.06 - r.d * 0.08, r.d, r.yaw, 0, r.d > 0.8, r.d < 0.5); if (r.d > 0.6) C(r.q, r.d * 0.6, 0, r.d * 0.6); }));
    // ---------- v6.7: the forest on the mountains (the user's pick): pines, birches and dead trees in groves with glades, thick on the
    //            foothills, thinning to a tree line at 58 m; off the estate wall (14 m), the railway (16 m), the station and the tunnel
    //            mouths, and off slopes over 33°. Boulders over the hills. All go to valley.glb (8 sectors), layout.json lists every spot. ----------
    {
      let sd = 7; const r3 = () => (sd = (sd * 16807) % 2147483647) / 2147483647, Hh = (x, y) => terrainHeight(x, y), lineD = (p, L) => { let m = Infinity; for (let i = 0; i + 1 < L.length; i++) m = Math.min(m, segD(p, L[i], L[i + 1])); return m; };
      const slope = (x, y) => Math.atan(Math.hypot((Hh(x + 2, y) - Hh(x - 2, y)) / 4, (Hh(x, y + 2) - Hh(x, y - 2)) / 4)) * 180 / Math.PI;
      const wallL = SITE.wall.concat([SITE.wall[0]]), tps = tunnelPortals(), stB = [140, -30, 222, 92], grid = new Map(), K = (x, y) => Math.floor(x / 6) + ',' + Math.floor(y / 6);
      const near = (p, d) => { const gx = Math.floor(p[0] / 6), gy = Math.floor(p[1] / 6); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const q of grid.get((gx + i) + ',' + (gy + j)) || []) if (len(sub(q, p)) < d) return true; return false; };
      const noise = (x, y) => Math.sin(x / 47) + Math.cos(y / 39) + Math.sin((x + y) / 63) + 0.6 * Math.sin((x - 2 * y) / 29);
      const clearOf = (p, pad) => !inPoly(p, SITE.wall) && lineD(p, wallL) >= 14 + pad && !(p[0] > stB[0] && p[0] < stB[2] && p[1] > stB[1] && p[1] < stB[3]) && lineD(p, SITE.railway) >= 16 + pad && !tps.some(tp => len(sub(p, tp.at)) < 35 + pad) && !SITE.campfires.some(c => len(sub(p, c)) < 9);
      SITE.forest = []; SITE.boulders = [];
      for (let x = -650; x <= 760; x += 7) for (let y = -660; y <= 740; y += 7) {
        const p = [x + (r3() - 0.5) * 5, y + (r3() - 0.5) * 5], s = round(0.7 + r3() * 0.7), kr = r3(), kind = kr < 0.78 ? 'pine' : r3() < 0.6 ? 'birch' : 'dead';
        if (!clearOf(p, 0)) continue; const h = Hh(...p); if (h > 58 || slope(...p) > 33) continue;
        if (noise(...p) + (h > 3 ? 1.2 : 0.1) - Math.max(0, h - 35) / 18 < 0.75 || near(p, 5.2)) continue;
        SITE.forest.push({ at: rp(p), s, kind }); const k = K(...p); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(p); }
      for (let x = -650; x <= 760; x += 34) for (let y = -660; y <= 740; y += 34) { const p = rp([x + (r3() - 0.5) * 24, y + (r3() - 0.5) * 24]); if (r3() < 0.35 || !clearOf(p, -2) || Hh(...p) > 140) continue;
        SITE.boulders.push({ c: p, rocks: stoneGroup(p, 8, r3, [['tiny', 0.1], ['small', 0.2], ['big', 0.3], ['huge', 0.25], ['heavy', 0.15]]) }); }
      const sector = p => `Valley/Forest${Math.floor(((Math.atan2(p[1] - 37.5, p[0] - 50) + Math.PI) / (2 * Math.PI)) * 8) % 8}`;
      const ground = (p, r) => Math.min(Hh(p[0], p[1]), Hh(p[0] + r, p[1]), Hh(p[0] - r, p[1]), Hh(p[0], p[1] + r), Hh(p[0], p[1] - r)) - 0.3;   // sunk 0.3 m into the lowest side
      SITE.forest.forEach((t2, i) => { const F = sector(t2.at), s = t2.s, z = round(ground(t2.at, 0.5 * s)), q = t2.at;
        const LP = { sides: 4, caps: false }, LC = { sides: 5, caps: false }, rod = (name, a, zc, L2, d, mat, pitch) => { const b = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];   // a thin branch: a 3-sided rod, its axis tilted out
          M('cylinder', name, F, [q[0] + b[0] * L2 * 0.4, q[1] + b[1] * L2 * 0.4, zc], [d, d, L2], a + 180, mat, 0, { sides: 3, caps: false, pitch: 90 - pitch }); };
        if (t2.kind === 'pine') { cyl(`Fir_${i}_Trunk`, F, q, z, 0.5 * s, 2.6 * s + 0.3, 'bark', 0, 0, LP); [[4.0, 2.0, 3.8], [3.1, 4.1, 3.4], [2.0, 6.1, 2.9]].forEach(([d, zb, hh], k) => cone(`Fir_${i}_C${k}`, F, q, z + 0.3 + zb * s, d * s, hh * s, k === 2 ? 'snow' : 'pine', 0, LC)); }
        else if (t2.kind === 'birch') { cyl(`Birch_${i}_Trunk`, F, q, z, 0.3 * s, 7 * s + 0.3, 'plaster', 0, 0, LC); [3.6, 4.6, 5.6].forEach((zz, k) => rod(`Birch_${i}_Branch${k}`, (i * 53 + k * 120) % 360, z + 0.3 + (zz + 0.45) * s, 1.5 * s, 0.08 * s, 'plaster', 38)); }
        else { cyl(`Snag_${i}_Trunk`, F, q, z, 0.42 * s, 6 * s + 0.3, 'bark', 0, 0, LP); [[3.2, 0], [4.4, 150]].forEach(([zz, da], k) => rod(`Snag_${i}_Branch${k}`, (i * 71 + da) % 360, z + 0.3 + (zz + 0.35) * s, 1.3 * s, 0.12 * s, 'bark', 30)); } });
      SITE.boulders.forEach((g, i) => g.rocks.forEach((r, k) => rock(`Boulder_${i}_${k}`, 'Valley/Rocks', r.q, round(ground(r.q, r.d * 0.5) + 0.3 - r.d * 0.08), r.d, r.yaw, 0, k === 0 && r.d > 0.8, true)));
    }
    // tunnel portals (v6.7): a castellated, rusticated stone face set into the hill, a semicircular arch in a ring of voussoirs with a
    // keystone and a date stone, turrets with arrow slits, a corbel table and crenellated parapet, iron lamps, icicles; a brick-lined vault
    // 4 m deep going dark; in front, a 30 m cutting with stone retaining walls stepping down (11.2 / 8.5 / 5.7 / 3.0 m) away from the mouth
    tunnelPortals().forEach((tp, j) => {
      const F = 'Outside/Tunnels', n = perp(tp.u), z = railBed().portalZ[j], yawN = Math.atan2(n[1], n[0]) * 180 / Math.PI, T = `Tunnel${j}`;
      const P = (s, q) => add(add(tp.at, mul(tp.u, -s)), mul(n, q));   // s into the mountain, q across
      const blk = (name, q0, q1, z0, z1, s0, s1, mat, opts) => { const c = P((s0 + s1) / 2, (q0 + q1) / 2); M('cube', `${T}_${name}`, F, [c[0], c[1], z + (z0 + z1) / 2], [q1 - q0, s1 - s0, z1 - z0], yawN, mat, 0, opts); };
      const HW = 2.7, SPR = 4.2, TOP = 10.6, FW = 5.5, D0 = 0, D1 = 1.8;
      // the face: piers beside the arch, spandrels in 0.25 m courses following the arch, the wall over it; coursing lines
      [-1, 1].forEach(sg => { blk(`Pier${sg > 0 ? 'R' : 'L'}`, sg > 0 ? HW : -FW, sg > 0 ? FW : -HW, 0, TOP, D0, D1, 'stone'); for (let zz = 0.6; zz < TOP; zz += 0.6) blk(`Course${sg}_${round(zz)}`, sg > 0 ? HW + 0.6 : -FW, sg > 0 ? FW : -HW - 0.6, zz, zz + 0.04, D0 - 0.03, D0, 'dressing'); });
      for (let zz = SPR, k = 0; zz < SPR + HW; zz += 0.25, k++) { const zm = Math.min(SPR + HW, zz + 0.25), hw = Math.sqrt(Math.max(0, HW * HW - (zz + 0.125 - SPR) ** 2)); [-1, 1].forEach(sg => blk(`Spandrel${k}${sg > 0 ? 'R' : 'L'}`, sg > 0 ? hw : -HW, sg > 0 ? HW : -hw, zz, zm, D0, D1, 'stone')); }
      blk('Over', -HW, HW, SPR + HW, TOP, D0, D1, 'stone');
      for (let k = 0; k <= 14; k++) { const a = Math.PI * k / 14, r = HW + 0.33, c = P(D0 - 0.08, Math.cos(a) * r); M('cube', `${T}_Voussoir${k}`, F, [c[0], c[1], z + SPR + Math.sin(a) * r], [0.68, 0.36, k === 7 ? 0.62 : 0.5], yawN, k === 7 ? 'marble' : 'dressing', 0, { pitch: round(a * 180 / Math.PI) }); }
      [-1, 1].forEach(sg => blk(`Impost${sg > 0 ? 'R' : 'L'}`, sg > 0 ? HW - 0.1 : -HW - 0.6, sg > 0 ? HW + 0.6 : -HW + 0.1, SPR - 0.25, SPR, D0 - 0.2, D1, 'dressing'));
      blk('DateStone', -0.9, 0.9, 7.6, 8.6, D0 - 0.15, D0, 'marble'); blk('DateStoneFrame', -1.0, 1.0, 7.5, 8.7, D0 - 0.08, D0, 'dressing');
      // corbel table, parapet and merlons; turrets with caps, merlons and arrow slits
      for (let q = -5.2, k = 0; q <= 5.21; q += 0.45, k++) blk(`Corbel${k}`, q - 0.12, q + 0.12, TOP - 0.7, TOP - 0.3, D0 - 0.35, D0, 'dressing');
      blk('Parapet', -FW, FW, TOP - 0.3, TOP + 0.1, D0 - 0.35, D1, 'dressing');
      for (let q = -5.2, k = 0; q < 5.3; q += 1.3, k++) blk(`Merlon${k}`, q, Math.min(FW, q + 0.75), TOP + 0.1, TOP + 1.0, D0 - 0.3, D0 + 0.5, 'stone');
      [-1, 1].forEach(sg => { const q0 = sg > 0 ? FW : -7.7, q1 = sg > 0 ? 7.7 : -FW, tg = sg > 0 ? 'R' : 'L';
        blk(`Turret${tg}`, q0, q1, 0, 12.6, D0 - 0.5, D1, 'stone'); blk(`TurretCap${tg}`, q0 - 0.2, q1 + 0.2, 12.6, 13.0, D0 - 0.7, D1 + 0.2, 'dressing');
        [-0.85, 0, 0.85].forEach((o, k) => blk(`TurretMerlon${tg}${k}`, (q0 + q1) / 2 + o - 0.32, (q0 + q1) / 2 + o + 0.32, 13.0, 13.9, D0 - 0.5, D0 - 0.1, 'stone'));
        blk(`ArrowSlit${tg}`, (q0 + q1) / 2 - 0.09, (q0 + q1) / 2 + 0.09, 7.5, 9.6, D0 - 0.52, D0 - 0.48, 'vent');
        for (let zz = 0.6; zz < 12.6; zz += 0.6) blk(`TurretCourse${tg}${round(zz)}`, q0, q1, zz, zz + 0.04, D0 - 0.53, D0 - 0.5, 'dressing');
        // an iron lamp on a bracket each side of the arch
        const lq = sg * (HW + 0.75), lc = P(D0 - 0.35, lq); blk(`LampArm${tg}`, lq - 0.03, lq + 0.03, 3.95, 4.0, D0 - 0.4, D0, 'iron'); M('cube', `${T}_Lamp${tg}`, F, [lc[0], lc[1], z + 3.6], [0.28, 0.28, 0.42], yawN, 'lamp', 0);
        fireLights.push({ id: `GASLAMP_${T}${tg}`, kind: 'fire', x: round(lc[0]), y: round(lc[1]), z: round(z + 3.7), level: 0, lumens: 500, radius: 7, color: '#ffc27a' }); });
      icicleRow(`${T}Ice`, 'Exterior/Icicles', P(D0 - 0.05, -2.2), P(D0 - 0.05, 2.2), z + SPR + HW - 0.15, 0, 0.6);
      // the brick-lined vault, 4 m deep, then dark
      [-1, 1].forEach(sg => blk(`VaultWall${sg > 0 ? 'R' : 'L'}`, sg > 0 ? HW : -HW - 0.5, sg > 0 ? HW + 0.5 : -HW, 0, SPR, D1, D1 + 4, 'brick'));
      for (let k = 0; k < 10; k++) { const a = Math.PI * (k + 0.5) / 10, r = HW + 0.25, c = P(D1 + 2, Math.cos(a) * r); M('cube', `${T}_Vault${k}`, F, [c[0], c[1], z + SPR + Math.sin(a) * r], [0.5, 4, 0.9], yawN, 'brick', 0, { pitch: round(a * 180 / Math.PI) }); }
      blk('Dark', -HW, HW, 0, SPR, D1 + 4, D1 + 4.3, 'vent'); for (let zz = SPR, k = 0; zz < SPR + HW; zz += 0.3, k++) { const hw = Math.sqrt(Math.max(0, HW * HW - (zz - SPR) ** 2)); blk(`DarkArch${k}`, -hw, hw, zz, zz + 0.3, D1 + 4, D1 + 4.3, 'vent'); }
      // the cutting: retaining walls along the curving track, stepping down away from the mouth, with coping, snow and piers at the steps
      const B = railBed(), dP = portalDist(j), step = [11.2, 8.5, 5.7, 3.0];
      for (let d = 0, k = 0; d < PORTAL.cut - 0.01; d += 1.5, k++) { const along = j ? dP - d - 0.75 : dP + d + 0.75, fr = B.at(along), un = perp(fr.u), zb = B.zAt(along), hh = step[Math.min(3, Math.floor(d / 7.5))], yaw = Math.atan2(fr.u[1], fr.u[0]) * 180 / Math.PI;
        [-1, 1].forEach(sg => { const c = add(fr.p, mul(un, sg * (PORTAL.wall + 0.8))), tg = sg > 0 ? 'R' : 'L';
          box(`${T}_CutWall${tg}${k}`, F, c, zb - 0.3, [1.55, 1.6, hh + 0.3], yaw, 'stone', 0); box(`${T}_CutCoping${tg}${k}`, F, c, zb + hh, [1.55, 1.9, 0.3], yaw, 'dressing', 0); box(`Snow_${T}_Cut${tg}${k}`, 'Exterior/Snow', c, zb + hh + 0.3, [1.5, 1.8, 0.05], yaw, 'snow', 0);
          colliders.push({ a: add(add(fr.p, mul(fr.u, -0.78)), mul(un, sg * (PORTAL.wall + 0.8))), b: add(add(fr.p, mul(fr.u, 0.78)), mul(un, sg * (PORTAL.wall + 0.8))), r: 0.8, z0: zb - 0.3, z1: zb + hh });
          if (k % 5 === 0) box(`${T}_CutPier${tg}${k}`, F, add(fr.p, mul(un, sg * (PORTAL.wall + 0.25))), zb - 0.3, [0.8, 0.6, hh + 0.9], yaw, 'facade', 0); }); }
    });

    // ---------- facade (v6.4, the user's pick): gothic-revival walls with second-empire windows ----------
    //   walls: a 0.5 m granite skin outside every ground and upper wall (rooms keep their size), a battered plinth, long-and-short quoins on
    //   sharp outer corners, stepped buttresses with pinnacles between the window axes, lancet niches with statues (ground) and roundel
    //   panels (upper) on blank stretches, a corbel table, a cornice and a plain parapet (no crosses, the user asked).
    //   windows: ground ones under fanned voussoirs with a keystone; upper ones with an architrave, a balconette and a triangular pediment.
    const windows = [], cornices = [], plinthWins = {};   // plinthWins: at most 3 small barred windows per basement room
    {
      const SK = 0.5, FF = 'Exterior/Facade', FB = 'Exterior/Buttresses', FN = 'Exterior/Niches', FW = 'Exterior/Windows', SNW = 'Exterior/Snow';
      const outN = e => { const n = perp(e.u), m = lerp(e.p0, e.p1, 0.5); return inside(e.A, add(m, mul(n, 0.3))) ? mul(n, -1) : n; };
      const openNear = (p, lv, d) => def.openings.some(o => o.level === lv && len(sub(o.at, p)) < (o.w || 3.2) / 2 + d);
      // a run whose outside is really another space (a room wall that only nearly meets the loggia's edge) gets no skin, just its window glass
      const facesSpace = e => { const n = outN(e), m = lerp(e.p0, e.p1, 0.5); return [0.6, 1.2].some(d => sp.some(s => s !== e.A && s.levels.includes(e.level) && !s.overYard && !s.outdoor && inside(s, add(m, mul(n, T / 2 + d))))); };
      const inner = exterior.filter(e => e.level >= 0 && e.level <= 1 && !e.A.open && e.L > 0.15 && facesSpace(e));
      inner.forEach((e, i) => { const n = outN(e), yaw = yawOf(e.p0, e.p1), wz = e.level === 0 ? ZG + 1.0 : ZU + 1.0, wh = e.level === 0 ? 4.2 : 4.0;
        (e.wins || []).forEach((t, j) => { const w = (e.winW || {})[t] || 1.5, blind = (e.blindWins || []).includes(t), p = add(e.p0, mul(e.u, t)), g = add(p, mul(n, blind ? T / 2 + 0.025 : 0));
          windows.push({ at: add(p, mul(n, T / 2)), level: e.level, z0: wz, z1: wz + wh, n, wall: e });
          M('cube', `WindowIn_${i}_${j}`, FW, [g[0], g[1], wz + wh / 2], [w, 0.04, wh], yaw, blind ? 'window' : 'window_glass', e.level, blind ? { blind: true } : undefined); }); });
      const runs = exterior.filter(e => e.level >= 0 && e.level <= 1 && !e.A.open && e.L > 0.15 && !inner.includes(e));
      // how far a run's skin reaches past its end: at an outer corner, far enough to close the corner; at an inner corner or a straight join, not at all
      const joint = (e, end) => {
        const J = end ? e.p1 : e.p0, f = runs.find(g2 => g2 !== e && g2.level === e.level && (len(sub(g2.p0, J)) < 0.05 || len(sub(g2.p1, J)) < 0.05));
        if (!f) return { ext: 0, sharp: false };
        const dF = len(sub(f.p0, J)) < 0.05 ? f.u : mul(f.u, -1), dE = end ? mul(e.u, -1) : e.u, phi = Math.acos(Math.max(-1, Math.min(1, dot(dE, dF)))), th = Math.PI - phi;
        if (dot(dF, outN(e)) > -0.01 || th < 0.05) return { ext: 0, sharp: false };
        return { ext: Math.min(2, (T / 2 + SK) * Math.tan(th / 2)), sharp: th > 1.0 };
      };
      const lowerButts = [];   // ground-floor buttress spots, so the upper tiers stand on them
      // free stretches of a wall (clear of window surrounds, doors and the wall's ends) are laid out as buttress, niche, buttress, ... buttress;
      // a short stretch gets just a buttress or just a niche (ground) / panel (upper)
      const layoutLine = (Ln, wins, doors, lv) => {
        const blanks = [], spots = [], NW = lv === 0 ? 1.5 : 1.1, BW = lv === 0 ? 1.0 : 0.6;
        const busy = wins.map(w => [w.t - Math.max(1.35, w.w / 2 + 0.5), w.t + Math.max(1.35, w.w / 2 + 0.5)])
          .concat(doors.map(o => [o.s0 - 0.6, o.s1 + 0.6]), [[-9, 0.7], [Ln - 0.7, Ln + 9]]).sort((p2, q2) => p2[0] - q2[0]);
        let a = -9; busy.forEach(([b0, b1]) => { const g = b0 - a;
          if (a > -9 && g >= 1.1) {
            if (g < 1.9) spots.push(a + g / 2);
            else if (g < 3.0) blanks.push(a + g / 2);
            else { const kN = Math.max(1, Math.floor((g - 1.0) / 2.9)), gap = (g - (kN + 1) * BW - kN * NW) / (2 * kN + 2); let pos = a + gap;
              for (let q = 0; q < 2 * kN + 1; q++) { const w = q % 2 ? NW : BW; (q % 2 ? blanks : spots).push(pos + w / 2); pos += w + gap; } }
          }
          a = Math.max(a, b1); });
        return { blanks, spots };
      };
      // a straight wall of one room may come in several runs (the garage ramp splits the Discussion room's west wall): lay it out whole,
      // so it matches its mirror twin, then give each run the niches and buttresses that fall on it
      const chainPlan = new Map();
      { const cand = runs.filter(e => !e.arcade && !e.stairs && e.A.id !== 'ENTRY'), seen = new Set();
        cand.forEach(e0 => { if (seen.has(e0)) return; const ch = [e0]; seen.add(e0);
          for (let grew = true; grew;) { grew = false; cand.forEach(f => { if (seen.has(f) || f.level !== e0.level || f.A !== e0.A || Math.abs(cross(f.u, e0.u)) > 0.01 || Math.abs(cross(e0.u, sub(f.p0, e0.p0))) > 0.05) return;
            if (ch.some(g => [g.p0, g.p1].some(a => [f.p0, f.p1].some(b => len(sub(a, b)) < 0.05)))) { ch.push(f); seen.add(f); grew = true; } }); }
          const O = e0.p0, U = e0.u, R = ch.map(g => { const a = dot(sub(g.p0, O), U), d = Math.sign(dot(g.u, U)) || 1; return { g, a, d, lo: Math.min(a, a + d * g.L), hi: Math.max(a, a + d * g.L) }; });
          const T0 = Math.min(...R.map(r => r.lo)), T1 = Math.max(...R.map(r => r.hi)), toT = (r, t) => r.a + r.d * t - T0, toLocal = (r, T) => (T + T0 - r.a) * r.d;
          const wins = R.flatMap(r => (r.g.wins || []).map(t => ({ t: toT(r, t), w: (r.g.winW || {})[t] || 1.5 })));
          const doors = R.flatMap(r => (r.g.ops || []).map(o => { const x0 = toT(r, o.s0), x1 = toT(r, o.s1); return { s0: Math.min(x0, x1), s1: Math.max(x0, x1) }; }));
          const lay = layoutLine(T1 - T0, wins, doors, e0.level);
          R.forEach(r => { const own = T => { const t = toLocal(r, T); return t >= -0.01 && t <= r.g.L + 0.01; };
            chainPlan.set(r.g, { blanks: lay.blanks.filter(own).map(T => toLocal(r, T)), spots: lay.spots.filter(own).map(T => toLocal(r, T)),
              nicheAt: lay.blanks.map(T => toLocal(r, T)).filter(t => t > -0.7 && t < r.g.L + 0.7), chained: ch.length > 1 }); });
        });
      }
      let k = 0;
      // ground runs first (their buttress spots guide the upper floor)
      runs.slice().sort((a, b) => a.level - b.level).forEach(e => {
        const n = outN(e), lv = e.level, A = e.A, yaw = yawOf(e.p0, e.p1), id = k++, ct = A.wallTop ?? A.top;
        const at = (t, off) => add(add(e.p0, mul(e.u, t)), mul(n, T / 2 + SK + off));   // off: out from the skin's face
        const run = (name, t0, t1, off, z0, z1, depth, mat, folder) => { if (t1 - t0 < 0.02 || z1 - z0 < 0.02) return; const c = at((t0 + t1) / 2, off + depth / 2); M('cube', name, folder || FF, [c[0], c[1], (z0 + z1) / 2], [t1 - t0, depth, z1 - z0], yaw, mat, lv); };
        const snowOn = (name, t0, t1, z, off, depth) => run(`Snow_${name}`, t0 + 0.04, t1 - 0.04, off + 0.02, z, z + 0.07, depth - 0.04, 'snow', SNW);
        const tilt = (name, t, off, z, size, pitch, mat, folder) => { const c = at(t, off); M('cube', name, folder || FF, [c[0], c[1], z], size, yaw, mat, lv, { pitch: round(pitch) }); };
        const J0 = joint(e, false), J1 = joint(e, true), t0 = -J0.ext, t1 = e.L + J1.ext;
        const plTop = A.levels.includes(-1) || A.floor > 1 ? ZG : A.floor;
        const zb = lv === 0 ? plTop : ZU - 0.2, zt = lv === 0 ? Math.min(ct + 0.2, ZU - 0.2) : ct;
        const fz = lv === 0 ? ZG : ZU, wz = lv === 0 ? ZG + 1.0 : ZU + 1.0, wh = lv === 0 ? 4.2 : 4.0;
        // ----- openings in the skin: windows, doors, niches -----
        const wins = (e.wins || []).map(t => ({ t, w: (e.winW || {})[t] || 1.5, blind: (e.blindWins || []).includes(t) }));
        const doors = e.ops || [];
        const holes = wins.map(w => ({ a: w.t - w.w / 2, b: w.t + w.w / 2, z0: wz, z1: wz + wh }))
          .concat(doors.map(o => ({ a: o.s0, b: o.s1, z0: o.type === 'rose' ? o.bot : zb - 1, z1: o.top })));
        // free stretches (clear of window surrounds, doors and the run's ends) are laid out as buttress, niche, buttress, niche, ... buttress:
        // a short stretch gets just a buttress or just a niche (ground) / panel (upper)
        const lay0 = chainPlan.get(e) || { blanks: [], spots: [], nicheAt: [] };
        const blanks = lay0.blanks.slice(), spots = lay0.spots.slice();
        if (lv === 0) lay0.nicheAt.forEach(t => holes.push({ a: t - 0.65, b: t + 0.65, z0: fz + 1.3, z1: fz + 5.6, niche: true }));
        // ----- the skin, cut round its openings -----
        if (e.arcade) {
          // the loggia arcade keeps its open bays: skin on the piers and on the spandrel band above the arch heads
          const f = A.floor, nP = e.piers || 1, pw = e.pw || 0.7;
          for (let j = 0; j <= nP; j++) { const t = e.L * j / nP; run(`SkinPier_${id}_${j}`, Math.max(t0, t - pw / 2 - 0.15), Math.min(t1, t + pw / 2 + 0.15), -SK, zb, f + 4.4, SK, 'facade'); }
          run(`SkinSpandrel_${id}`, t0, t1, -SK, f + 4.4, zt, SK, 'facade');
          for (let j = 0; j < nP; j++) { const s0 = e.L * j / nP + pw / 2, s1 = e.L * (j + 1) / nP - pw / 2; if (s1 - s0 < 0.6) run(`SkinBay_${id}_${j}`, s0, s1, -SK, zb, f + 4.4, SK, 'facade'); }   // too narrow to open: solid wall
        } else {
          const hs = holes.filter(h => h.b > t0 && h.a < t1).sort((p2, q2) => p2.a - q2.a);
          let t = t0, j = 0, solid = t0;
          hs.forEach(h => {
            if (h.a > t) run(`Skin_${id}_${j++}`, t, h.a, -SK, zb, zt, SK, 'facade');
            const a = Math.max(h.a, t, t0), b = Math.min(h.b, t1);
            run(`Skin_${id}_${j++}`, a, b, -SK, zb, Math.max(zb, h.z0), SK, 'facade'); run(`Skin_${id}_${j++}`, a, b, -SK, Math.min(zt, h.z1), zt, SK, 'facade');
            if (h.z0 < zb + 0.1) { if (h.a > solid + 0.05) colliders.push({ a: at(solid, -SK / 2), b: at(h.a, -SK / 2), r: SK / 2, z0: zb, z1: zt }); solid = h.b; }   // doors stay open
            t = Math.max(t, h.b);
          });
          if (t < t1) run(`Skin_${id}_${j++}`, t, t1, -SK, zb, zt, SK, 'facade');
          if (t1 > solid + 0.05) colliders.push({ a: at(solid, -SK / 2), b: at(t1, -SK / 2), r: SK / 2, z0: zb, z1: zt });
        }
        // ----- ground floor: battered plinth in two courses and a cap, basement windows in it -----
        if (lv === 0) {
          const doorAt = (ta, tb) => doors.some(o => tb > o.s0 - 0.1 && ta < o.s1 + 0.1);
          const spans = []; { let a = t0; doors.filter(o => o.s1 > t0 && o.s0 < t1).sort((p2, q2) => p2.s0 - q2.s0).forEach(o => { if (o.s0 > a) spans.push([a, o.s0]); a = Math.max(a, o.s1); }); if (a < t1) spans.push([a, t1]); }
          spans.forEach(([a, b], j) => {
            run(`Plinth_${id}_${j}_0`, a, b, -SK, -0.3, 0.9, SK + 0.8, 'facade'); run(`Plinth_${id}_${j}_1`, a, b, -SK, 0.9, plTop - 0.3, SK + 0.6, 'facade');
            run(`PlinthCap_${id}_${j}`, a, b, -SK, plTop - 0.3, plTop, SK + 0.65, 'dressing'); snowOn(`PlinthCap_${id}_${j}`, a, b, plTop, 0.3, 0.35);
            colliders.push({ a: at(a, 0.15), b: at(b, 0.15), r: 0.65, z0: -0.3, z1: plTop });
          });
          for (let t0 = 2; t0 < e.L - 1.5; t0 += 4.8) { const t = [t0, t0 + 1.2, t0 - 1.2, t0 + 2.4].find(t2 => t2 > 1 && t2 < e.L - 1 && spots.every(s2 => Math.abs(s2 - t2) > 1.2)); if (t === undefined) continue; const q = at(t, -SK - 0.8), s2 = spaceAt(q, ZB); if (s2 && s2.levels.includes(-1) && s2.kind !== 'stairs' && !openNear(at(t, -SK), 0, 1) && !openNear(at(t, -SK), -1, 1.2) && !sp.some(s => s.open === 'cut' && inside(s, at(t, 0.5))) && !doorAt(t - 0.7, t + 0.7) && (plinthWins[s2.id] = (plinthWins[s2.id] || 0) + 1) <= 3) { const g = at(t, 0.81); M('cube', `PlinthWindow_${id}_${round(t)}`, FW, [g[0], g[1], 0.55], [1.0, 0.04, 0.5], yaw, 'window', 0); run(`PlinthWindowFrame_${id}_${round(t)}`, t - 0.62, t + 0.62, 0.78, 0.22, 0.28, 0.1, 'dressing');
            for (let b = 0; b < 6; b++) run(`Grille_${id}_${round(t)}_${b}`, t - 0.45 + b * 0.18 - 0.012, t - 0.45 + b * 0.18 + 0.012, 0.86, 0.28, 0.82, 0.025, 'iron', 'Exterior/Grilles');
            run(`GrilleRail_${id}_${round(t)}`, t - 0.5, t + 0.5, 0.86, 0.7, 0.73, 0.03, 'iron', 'Exterior/Grilles'); } }
        }
        // ----- upper floor: string course, corbel table, cornice, a plain parapet with a coping -----
        if (lv === 1) {
          run(`StringCourse1_${id}`, t0 - 0.05, t1 + 0.05, -SK, ZU - 0.3, ZU + 0.1, SK + 0.45, 'dressing'); snowOn(`SC1_${id}`, t0, t1, ZU + 0.1, 0.25, 0.2);
        }
        if (lv === 1 && !e.stairs) {
          const nC = Math.max(1, Math.round((t1 - t0) / 0.9)); for (let j = 0; j < nC; j++) { const t = t0 + (t1 - t0) * (j + 0.5) / nC; run(`Corbel_${id}_${j}`, t - 0.12, t + 0.12, 0, ct - 1.25, ct - 0.85, 0.5, 'dressing'); }
          run(`Cornice_${id}`, t0 - 0.05, t1 + 0.05, -SK, ct - 0.85, ct - 0.25, SK + 0.65, 'dressing'); snowOn(`Cornice_${id}`, t0, t1, ct - 0.25, 0.25, 0.4);
          run(`Parapet_${id}`, t0, t1, -SK, ct - 0.25, ct + 0.8, SK + 0.25, 'facade');
          run(`ParapetCoping_${id}`, t0 - 0.05, t1 + 0.05, -SK, ct + 0.8, ct + 0.98, SK + 0.35, 'dressing'); snowOn(`Coping_${id}`, t0, t1, ct + 0.98, -SK, SK + 0.35);
          cornices.push({ e, n, at, ct });
        }
        // ----- long-and-short quoins on sharp outer corners -----
        if (!e.arcade) [[J0, false], [J1, true]].forEach(([J, end]) => { if (!J.sharp) return;
          const zq0 = lv === 0 ? plTop + 0.15 : ZU + 0.25, zq1 = lv === 0 ? ZU - 0.4 : ct - 1.35;
          for (let z = zq0, q = 0; z + 0.5 <= zq1; z += 0.62, q++) { const l = q % 2 ? 0.45 : 0.8, a = end ? t1 - l : t0, b = end ? t1 : t0 + l; run(`Quoin_${id}_${end ? 1 : 0}_${q}`, a, b, 0, z, z + 0.52, 0.1, 'dressing'); } });
        // ----- the loggia arcade, gothic: a buttress on every pier rising to a pinnacle, a pointed arch ring over each bay, a roundel above it -----
        if (e.arcade) {
          const f = A.floor, nP = e.piers || 1, pw = e.pw || 0.7, bay = e.L / nP;
          for (let j = 0; j <= nP; j++) { const t = e.L * j / nP; if (t < 0.3 || t > e.L - 0.3) continue;
            run(`ArcadeButtress_${id}_${j}`, t - 0.32, t + 0.32, 0, f - 0.2, ct + 1.3, 0.35, 'facade', FB);
            run(`ArcadeButtressTop_${id}_${j}`, t - 0.4, t + 0.4, 0, ct + 1.3, ct + 1.6, 0.42, 'dressing', FB);
            const p = at(t, 0.2); M('cone', `ArcadePinnacle_${id}_${j}`, FB, [p[0], p[1], ct + 2.6], [0.6, 0.6, 2.0], yaw + 45, 'dressing', lv, { sides: 4 });
            M('sphere', `ArcadeFinial_${id}_${j}`, FB, [p[0], p[1], ct + 3.62], [0.16, 0.16, 0.16], 0, 'dressing', lv); }
          for (let j = 0; j < nP; j++) {
            const s0 = bay * j + pw / 2 + 0.15, s1 = bay * (j + 1) - pw / 2 - 0.15; if (s1 - s0 < 1.0) continue;
            [[0.25, 3.5, 3.8], [0.55, 3.8, 4.1], [0.95, 4.1, 4.4]].forEach(([inset, za, zc], q) => { const ins = Math.min(inset, (s1 - s0) / 2); run(`ArcadeHead_${id}_${j}_${q}L`, s0, s0 + ins, -SK, f + za, f + zc, SK, 'facade'); run(`ArcadeHead_${id}_${j}_${q}R`, s1 - ins, s1, -SK, f + za, f + zc, SK, 'facade'); });
            // the ring: a two-centred pointed arch from the springing (f + 3.3) to the apex (f + 4.6), in short tilted stones
            const w = s1 - s0, zs = f + 3.3, za = f + 4.6, kz = (za - zs) / (w * Math.sin(Math.PI / 3)), pts = [];
            for (let i = 0; i <= 4; i++) { const a = Math.PI - i / 4 * Math.PI / 3; pts.push([s1 + Math.cos(a) * w, zs + Math.sin(a) * w * kz]); }
            for (let i = 3; i >= 0; i--) { const a = i / 4 * Math.PI / 3; pts.push([s0 + Math.cos(a) * w, zs + Math.sin(a) * w * kz]); }
            for (let i = 0; i + 1 < pts.length; i++) { const [ta, za2] = pts[i], [tb, zb2] = pts[i + 1], Ls = Math.hypot(tb - ta, zb2 - za2);
              tilt(`ArcadeRing_${id}_${j}_${i}`, (ta + tb) / 2, 0.08, (za2 + zb2) / 2, [Ls + 0.06, 0.16, 0.24], Math.atan2(zb2 - za2, tb - ta) * 180 / Math.PI, 'dressing'); }
            run(`ArcadeImpostL_${id}_${j}`, s0 - 0.1, s0 + 0.15, 0, zs - 0.18, zs, 0.2, 'dressing'); run(`ArcadeImpostR_${id}_${j}`, s1 - 0.15, s1 + 0.1, 0, zs - 0.18, zs, 0.2, 'dressing');
            const m = (s0 + s1) / 2, rz = f + 5.75, c = at(m, 0.05);
            M('cylinder', `ArcadeRoundel_${id}_${j}`, FN, [c[0], c[1], rz], [0.95, 0.95, 0.1], yaw + 90, 'dressing', lv, { pitch: 90 });
          }
          return;
        }
        if (A.id === 'ENTRY' || e.stairs) return;
        // ----- windows (second empire) -----
        wins.forEach(({ t, w, blind }, j) => {
          windows.push({ at: at(t, -SK), level: lv, z0: wz, z1: wz + wh, n, wall: e });
          const g = at(t, blind ? -SK + 0.025 : -SK - T / 2);
          M('cube', `Window_${id}_${j}`, FW, [g[0], g[1], wz + wh / 2], [w, 0.04, wh], yaw, blind ? 'window' : 'window_glass', lv, blind ? { blind: true } : undefined);
          const gOff = blind ? -SK + 0.03 : -SK - T / 2 - 0.05;
          (w >= 2.1 ? [-w / 6, w / 6] : [0]).forEach((dm, q) => run(`WindowMullion_${id}_${j}_${q}`, t + dm - 0.04, t + dm + 0.04, gOff, wz, wz + wh, 0.08, 'dressing', FW));
          run(`WindowTransom_${id}_${j}`, t - w / 2, t + w / 2, gOff, wz + wh * 0.72, wz + wh * 0.72 + 0.08, 0.08, 'dressing', FW);
          if (lv === 0) {
            run(`WindowJambL_${id}_${j}`, t - w / 2 - 0.22, t - w / 2, 0, wz, wz + wh, 0.18, 'dressing');
            run(`WindowJambR_${id}_${j}`, t + w / 2, t + w / 2 + 0.22, 0, wz, wz + wh, 0.18, 'dressing');
            run(`WindowSill_${id}_${j}`, t - w / 2 - 0.35, t + w / 2 + 0.35, 0, wz - 0.25, wz, 0.4, 'dressing'); snowOn(`Sill_${id}_${j}`, t - w / 2 - 0.35, t + w / 2 + 0.35, wz, 0, 0.4);
            // a segmental arch of fanned voussoirs over the head, and a big keystone
            const R = 1.55 * w / 1.9, cz = wz + wh + 0.45 - R;
            const nv = w > 2.1 ? 4 : 3; Array.from({ length: 2 * nv }, (_, q) => q < nv ? q - nv : q - nv + 1).forEach(i => { const a = i / (nv + 1) * 0.75; tilt(`Voussoir_${id}_${j}_${i + 3}`, t + Math.sin(a) * R, 0.15, cz + Math.cos(a) * R, [0.34, 0.3, 0.75], -a * 180 / Math.PI, 'dressing'); });
            run(`WindowKey_${id}_${j}`, t - 0.25, t + 0.25, 0, cz + R - 0.45, cz + R + 0.45, 0.36, 'marble');
            snowOn(`Key_${id}_${j}`, t - 0.25, t + 0.25, cz + R + 0.45, 0, 0.36);
          } else {
            // architrave all round, a balconette on the string course, a triangular pediment
            run(`WindowJambL_${id}_${j}`, t - w / 2 - 0.22, t - w / 2, 0, wz, wz + wh + 0.22, 0.2, 'dressing');
            run(`WindowJambR_${id}_${j}`, t + w / 2, t + w / 2 + 0.22, 0, wz, wz + wh + 0.22, 0.2, 'dressing');
            run(`WindowHead_${id}_${j}`, t - w / 2, t + w / 2, 0, wz + wh, wz + wh + 0.22, 0.2, 'dressing');
            const bh = w / 2 + 0.4, nb = Math.round(bh * 2 / 0.3) - 1;
            run(`BalconetteBase_${id}_${j}`, t - bh, t + bh, 0, ZU + 0.1, ZU + 0.25, 0.45, 'dressing');
            for (let b = 0; b < nb; b++) { const c = at(t - bh + 0.3 * (b + 1), 0.3); M('cylinder', `Baluster_${id}_${j}_${b}`, FF, [c[0], c[1], (ZU + 0.25 + wz - 0.15) / 2], [0.13, 0.13, wz - 0.15 - ZU - 0.25], 0, 'dressing', lv, { sides: 6 }); }
            run(`WindowSill_${id}_${j}`, t - bh, t + bh, 0, wz - 0.15, wz, 0.42, 'dressing'); snowOn(`Sill_${id}_${j}`, t - bh, t + bh, wz, 0, 0.42);
            const pz = wz + wh + 0.22;
            const half = w / 2 + 0.45, rise = Math.min(1.0, half * 0.55);
            run(`PedimentBed_${id}_${j}`, t - half + 0.1, t + half - 0.1, 0, pz, pz + 0.23, 0.4, 'dressing');
            const Lr = Math.hypot(half, rise), th = Math.atan2(rise, half) * 180 / Math.PI;
            tilt(`PedimentRakeL_${id}_${j}`, t - half / 2, 0.2, pz + 0.23 + rise / 2, [Lr, 0.4, 0.16], th, 'dressing');
            tilt(`PedimentRakeR_${id}_${j}`, t + half / 2, 0.2, pz + 0.23 + rise / 2, [Lr, 0.4, 0.16], -th, 'dressing');
            run(`Tympanum_${id}_${j}`, t - half * 0.62, t + half * 0.62, 0, pz + 0.23, pz + 0.23 + rise * 0.35, 0.12, 'dressing'); run(`Tympanum2_${id}_${j}`, t - half * 0.3, t + half * 0.3, 0, pz + 0.23 + rise * 0.35, pz + 0.23 + rise * 0.68, 0.12, 'dressing');
          }
        });
        // ----- blank axes: lancet niches with statues (ground), roundel panels (upper) -----
        blanks.forEach((t, j) => {
          if (lv === 0) {
            const z0 = fz + 1.3, z1 = fz + 5.6;
            run(`NicheBack_${id}_${j}`, t - 0.65, t + 0.65, -SK, z0, z1, 0.06, 'niche', FN);
            [[0.25, z1 - 1.0, z1 - 0.7], [0.45, z1 - 0.7, z1 - 0.35], [0.58, z1 - 0.35, z1]].forEach(([inset, za, zc], q) => { run(`NicheHead_${id}_${j}_${q}L`, t - 0.65, t - 0.65 + inset, -SK, za, zc, SK, 'facade', FN); run(`NicheHead_${id}_${j}_${q}R`, t + 0.65 - inset, t + 0.65, -SK, za, zc, SK, 'facade', FN); });
            run(`NicheSill_${id}_${j}`, t - 0.75, t + 0.75, -SK, z0 - 0.25, z0, SK + 0.25, 'dressing', FN); snowOn(`NicheSill_${id}_${j}`, t - 0.75, t + 0.75, z0, 0, 0.25);
            const s = at(t, -0.25); M('cube', `NichePlinth_${id}_${j}`, FN, [s[0], s[1], z0 + 0.25], [0.6, 0.36, 0.5], yaw, 'dressing', lv);
            const from = meshes.length;
            M('sphere', `NicheFigure_${id}_${j}`, FN, [s[0], s[1], z0 + 1.32], [0.5, 0.36, 1.7], yaw, 'marble', lv);
            M('sphere', `NicheHeadStone_${id}_${j}`, FN, [s[0], s[1], z0 + 2.3], [0.34, 0.32, 0.38], yaw, 'marble', lv);
            toSwap(from, { area: 'NICHE', at: [s[0], s[1], z0 + 0.5], yaw, facing: Math.atan2(n[1], n[0]) * 180 / Math.PI, maxBounds: [1.1, 0.45, 2.4], level: lv });   // the niche: 1.3 x 4.3 m, 0.5 m deep
          } else {
            const z0 = fz + 1.6, z1 = fz + 4.4;
            [[t - 0.5, t - 0.38, z0, z1], [t + 0.38, t + 0.5, z0, z1], [t - 0.38, t + 0.38, z0, z0 + 0.12], [t - 0.38, t + 0.38, z1 - 0.12, z1]].forEach(([a, b, za, zc], q) => run(`Panel_${id}_${j}_${q}`, a, b, 0, za, zc, 0.12, 'dressing', FN));
            const c = at(t, 0.05), cz = (z0 + z1) / 2; M('cylinder', `PanelRoundel_${id}_${j}`, FN, [c[0], c[1], cz], [0.8, 0.8, 0.1], yaw + 90, 'dressing', lv, { pitch: 90 });
          }
        });
        // ----- stepped buttresses on the spots (ground tiers on the yard; upper tiers on the ground ones where they line up, else on the string course) -----
        const axes = wins.map(w => ({ t: w.t, half: lv === 0 ? Math.max(1.3, w.w / 2 + 0.45) : w.w / 2 + 0.5 })).concat(blanks.map(t => ({ t, half: lv === 0 ? 0.75 : 0.55 })));
        const clearT = t => (lay0.chained || (t > 0.6 && t < e.L - 0.6)) && !doors.some(o => t + 0.5 > o.s0 - 0.3 && t - 0.5 < o.s1 + 0.3) && axes.every(a2 => Math.abs(a2.t - t) >= a2.half + (lv === 0 ? 0.5 : 0.3));
        if (lv === 1) lowerButts.forEach(p => { const d = dot(sub(p, at(0, 0)), e.u); if (Math.abs(dot(sub(p, at(0, 0)), n)) < 0.3 && clearT(d) && !spots.some(s2 => Math.abs(s2 - d) < 1.2)) spots.push(d); });
        spots.filter(clearT).forEach((t, j) => {
          if (lv === 0) {
            const overT = (dt, dn) => sp.find(s => s.open === 'cut' && s.outdoor && inside(s, at(t + dt, dn))), trench = overT(0, 0.5);
            // v6.7: a buttress straddling a trench's edge would hang a corner over it: none there, nor at its mirror (the west and east walls match);
            // one wholly over a trench keeps its corbels, and its mirror stays
            const cutAt = p => sp.find(s => s.open === 'cut' && s.outdoor && inside(s, p)), mir = p => [96 - p[0], p[1]], edges = [-0.55, 0.55].flatMap(dt => [0.1, 0.6, 1.2].map(dn => at(t + dt, dn)));
            const ownEdge = !trench && edges.some(p => cutAt(p)), mirEdge = !cutAt(mir(at(t, 0.5))) && edges.some(p => cutAt(mir(p)));
            if (ownEdge || mirEdge) return;
            if (!trench && (!yardOk(at(t, 1.2)) || !yardOk(at(t, 0.5)))) return;
            if (trench) { run(`ButtressCorbel_${id}_${j}_0`, t - 0.45, t + 0.45, -SK, -0.75, -0.3, SK + 0.7, 'dressing', FB); run(`ButtressCorbel_${id}_${j}_1`, t - 0.35, t + 0.35, -SK, -1.15, -0.75, SK + 0.4, 'dressing', FB); }
            lowerButts.push(at(t, 0));
            [[1.0, 0.9, -0.3, fz + 4.0], [0.8, 0.6, fz + 4.5, ZU - 0.3]].forEach(([w, dp, z0, z1], q) => {
              run(`Buttress_${id}_${j}_${q}`, t - w / 2, t + w / 2, -SK, z0, z1, SK + dp, 'facade', FB);
              const cap = at(t, dp - 0.12); M('cube', `ButtressCap_${id}_${j}_${q}`, FB, [cap[0], cap[1], z1 + 0.12], [0.42, w + 0.06, 0.16], yaw + 90, 'dressing', lv, { pitch: -30 });
              snowOn(`Buttress_${id}_${j}_${q}`, t - w / 2, t + w / 2, z1, 0, dp - 0.3);
            });
            colliders.push({ a: at(t, 0), b: at(t, 0.85), r: 0.5, z0: -0.3, z1: ZU - 0.3 });
          } else {
            run(`Buttress_${id}_${j}_2`, t - 0.3, t + 0.3, -SK, ZU + 0.1, ct + 1.3, SK + 0.45, 'facade', FB);
            run(`ButtressTop_${id}_${j}`, t - 0.38, t + 0.38, -SK + 0.1, ct + 1.3, ct + 1.6, SK + 0.43, 'dressing', FB);
            const p = at(t, 0.12); M('cone', `Pinnacle_${id}_${j}`, FB, [p[0], p[1], ct + 2.6], [0.6, 0.6, 2.0], yaw + 45, 'dressing', lv, { sides: 4 });
            M('sphere', `PinnacleFinial_${id}_${j}`, FB, [p[0], p[1], ct + 3.62], [0.16, 0.16, 0.16], 0, 'dressing', lv);
          }
        });
      });
      // basement walls seen from outside (v6.4): where a basement wall stands above the yard with no plinth in front (the garage's round
      // corner is rounder than the wing above it), and where it faces the open garage ramp or stair trench, it gets a granite face
      {
        const plinths = meshes.filter(m => /^Plinth_/.test(m.name));
        const coveredBy = (p, z) => plinths.some(s => { const a = s.yaw * Math.PI / 180, dx = p[0] - s.pos[0], dy = p[1] - s.pos[1], lx = dx * Math.cos(a) + dy * Math.sin(a), ly = -dx * Math.sin(a) + dy * Math.cos(a);
          return Math.abs(lx) <= s.size[0] / 2 + 0.1 && Math.abs(ly) <= s.size[1] / 2 + 0.35 && z >= s.pos[2] - s.size[2] / 2 - 0.05 && z <= s.pos[2] + s.size[2] / 2 + 0.05; });
        pieces.forEach((pc, i) => {
          if (pc.type !== 'wall' || pc.level !== -1 || pc.mat || pc.z1 < -0.2) return;
          const u = norm(sub(pc.p1, pc.p0)), nn = perp(u), m = lerp(pc.p0, pc.p1, 0.5), Lp = len(sub(pc.p1, pc.p0)), yaw = yawOf(pc.p0, pc.p1);
          [1, -1].forEach(sg => {
            const q = add(m, mul(nn, sg * (T / 2 + 0.2))), trench = sp.find(s => s.open === 'cut' && s.outdoor && inside(s, q));
            if (!trench && sp.some(s => s.levels.some(l => l <= 0) && !s.overYard && inside(s, q))) return;   // a room or the yard's spaces on that side
            if (!trench && (pc.z1 < 0.2 || coveredBy(q, Math.min(pc.z1, 1.0) - 0.1))) return;
            const d = trench ? 0.08 : 0.3, z0 = trench ? pc.z0 : -0.3, c = add(m, mul(nn, sg * (T / 2 + d / 2)));
            M('cube', `BasementFace_${i}_${sg > 0 ? 'A' : 'B'}`, 'Exterior/Facade', [c[0], c[1], (z0 + pc.z1) / 2], [Lp + (trench ? 0 : 0.12), d, pc.z1 - z0], yaw, 'facade', -1);
            if (!trench) { const k2 = add(m, mul(nn, sg * (T / 2 + 0.2))); M('cube', `BasementFaceCap_${i}_${sg > 0 ? 'A' : 'B'}`, 'Exterior/Facade', [k2[0], k2[1], pc.z1 + 0.08], [Lp + 0.15, 0.45, 0.16], yaw, 'dressing', -1); }
          });
        });
      }
      // ---------- the roof, a gothic chateau: slate mansards with dormers over the wings, a glass lantern over the pool, round turrets with cone roofs,
      //            a pavilion with a clock gable over the gallery, stair-tower hoods; snow on every tier ----------
      const RF = 'Exterior/Roofs', SN = 'Exterior/Snow';
      const mansard = (tag, [x0, y0, x1, y1], tiers) => {
        for (let k = 0; k < tiers; k++) {
          const ins = k * 1.15, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0 - 2 * ins, d = y1 - y0 - 2 * ins, z = ZT - 0.3 + k * 1.05;
          if (w < 1 || d < 1) break;
          M('cube', `Roof_${tag}_${k}`, RF, [cx, cy, z + 0.525], [w, d, 1.05], 0, 'slate', 2);
          M('cube', `Snow_Roof_${tag}_${k}`, SN, [cx, cy - 0.25, z + 1.08], [w - 0.2, d - 0.7, 0.08], 0, 'snow', 2);   // drifts lie on the sheltered side
          if (k === tiers - 1) { M('cube', `Roof_${tag}_Cresting`, RF, [cx, cy, z + 1.3], [Math.max(0.2, w - 2), 0.12, 0.4], 0, 'metal', 2); for (let t = -w / 2 + 1.5; t < w / 2 - 1; t += 1.2) cone(`Roof_${tag}_Spike${round(t)}`, RF, [cx + t, cy], z + 1.5, 0.12, 0.45, 'metal', 2); }
        }
      };
      mansard('WS', [0, 25.5, 23.5, 53], 4); mansard('E', [72.5, 3, 96, 53], 4);
      [['WP', [23.5, 25.5, 28, 30.5]], ['EN', [68, 3, 72.5, 30.5]]].forEach(([tag, r]) => mansard(tag, r, 2));
      // the slate rim round the pool's glass lantern (west wing, north half)
      [[0, 3, 28, 8], [0, 24, 28, 25.5], [0, 8, 4.75, 24], [26.75, 8, 28, 24]].forEach((r, k) => mansard(`WN${k}`, r, 1));
      // bay roofs: a low slate hip over every canted bay
      [[14, 1.75], [82, 1.75], [12, 54.25], [84, 54.25]].forEach(([x, y], k) => { M('cube', `BayRoof_${k}`, RF, [x, y, ZT - 0.3], [9, 2.5, 0.6], 0, 'slate', 2); M('cube', `Snow_BayRoof_${k}`, SN, [x, y, ZT + 0.04], [8.6, 2.2, 0.07], 0, 'snow', 2); icicleRow(`BayIce_${k}`, 'Exterior/Icicles', [x - 4.3, y + (y < 10 ? -1.3 : 1.3)], [x + 4.3, y + (y < 10 ? -1.3 : 1.3)], ZT - 0.6, 1, 0.5); });
      // dormers with framed windows on the mansard faces
      [[4, 52, 0], [21, 52, 0], [76, 52, 0], [92, 52, 0], [1, 33, 90], [1, 41, 90], [1, 48, 90], [95, 10, -90], [95, 20, -90], [95, 33, -90], [95, 41, -90], [95, 48, -90], [75, 4, 180], [91, 4, 180]].forEach(([x, y, a], i) => {
        const d = [Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180)], f = add([x, y], mul(d, 0.85));
        M('cube', `Dormer_${i}`, RF, [x, y, ZT + 0.6], [2, 1.6, 1.8], a, 'facade', 2);
        // v6.4: a round oeil-de-boeuf in a stone ring (second empire)
        M('cylinder', `DormerWindow_${i}`, 'Exterior/Windows', [f[0], f[1], ZT + 0.7], [0.9, 0.9, 0.04], 90 - a, 'window', 2, { pitch: 90 });
        M('cylinder', `DormerRing_${i}`, RF, [f[0] - d[0] * 0.03, f[1] - d[1] * 0.03, ZT + 0.7], [1.2, 1.2, 0.1], 90 - a, 'dressing', 2, { pitch: 90 });
        M('cube', `DormerFrame_${i}`, RF, [f[0], f[1], ZT + 1.28], [1.4, 0.12, 0.14], a, 'stone', 2);
        M('cube', `Snow_DormerFrame_${i}`, SN, [f[0], f[1], ZT + 1.39], [1.4, 0.14, 0.06], a, 'snow', 2);
        M('cone', `DormerCap_${i}`, RF, [x, y, ZT + 2.0], [2.4, 2.4, 1.2], 45, 'slate', 2, { sides: 4 });
      });
      // chimneys on the mansards
      [[8, 40], [17, 46], [80, 12], [90, 22], [80, 44], [89, 47]].forEach((p, k) => {
        box(`Chimney${k}`, 'Exterior/Chimneys', p, ZT + 1, [1.4, 1.0, 4.2], 0, 'facade', 2, 0.85);
        box(`ChimneyBand${k}`, 'Exterior/Chimneys', p, ZT + 3.6, [1.55, 1.15, 0.15], 0, 'stone', 2);
        box(`ChimneyCap${k}`, 'Exterior/Chimneys', p, ZT + 5.2, [1.7, 1.3, 0.22], 0, 'stone', 2);
        box(`Snow_Chimney${k}`, SN, p, ZT + 5.42, [1.6, 1.2, 0.06], 0, 'snow', 2);
        [-0.35, 0.35].forEach((d, j) => cyl(`ChimneyPot${k}_${j}`, 'Exterior/Chimneys', [p[0] + d, p[1]], ZT + 5.42, 0.32, 0.6, 'terracotta', 2));
      });
      // the glass lantern over the pool: stone curb, stepped glass tiers, iron bars, a ridge
      {
        const c = [15.75, 16], lz = ZT;
        edges(LANTERN).forEach(([a, b], i) => { if (len(sub(b, a)) < 0.3) return; const m = lerp(a, b, 0.5); M('cube', `Lantern_Curb${i}`, 'Exterior/Lantern', [m[0], m[1], lz - 0.05], [len(sub(b, a)) + 0.3, 0.4, 0.9], yawOf(a, b), 'stone', 2); });
        [[21.4, 15.4, 0.4, 0.6], [18, 12, 1.0, 0.55], [14, 8.4, 1.55, 0.5], [9, 4, 2.05, 0.35]].forEach(([w, d, z, h], k) => M('cube', `Lantern_Glass${k}`, 'Exterior/Lantern', [c[0], c[1], lz + z + h / 2], [w, d, h], 0, 'glass', 2));
        for (let x = 5.75; x <= 25.76; x += 2) M('cube', `Lantern_BarX${round(x)}`, 'Exterior/Lantern', [x, c[1], lz + 1.02], [0.08, 15.5, 0.08], 0, 'metal', 2);
        for (let y = 9; y <= 23.01; y += 2) M('cube', `Lantern_BarY${round(y)}`, 'Exterior/Lantern', [c[0], y, lz + 1.02], [21.5, 0.08, 0.08], 0, 'metal', 2);
        M('cube', 'Lantern_Ridge', 'Exterior/Lantern', [c[0], c[1], lz + 2.45], [9.4, 0.15, 0.12], 0, 'metal', 2);
        [1.6, 2.1].forEach((z, k) => M('cube', `Snow_Lantern${k}`, SN, [c[0], c[1] - 1, lz + z + 0.3], [14 - k * 5, 2.4, 0.05], 0, 'snow', 2));
      }
      // hoods over the two terrace stair towers
      [[25.75, 35.45], [70.25, 35.45]].forEach((p, k) => {
        M('cube', `StairHood_${k}`, RF, [p[0], p[1], ZT + 3.1], [5.4, 10.3, 0.25], 0, 'slate', 2); M('cube', `Snow_StairHood_${k}`, SN, [p[0], p[1], ZT + 3.26], [5.2, 10.1, 0.07], 0, 'snow', 2);
        [[-2.4, -5.1], [2.4, -5.1], [-2.4, 4.8], [2.4, 4.8]].forEach(([dx, dy], j) => box(`StairHood_${k}_Post${j}`, RF, [p[0] + dx, p[1] + dy], ZT + 1.1, [0.25, 0.25, 1.9], 0, 'stone', 2));
      });
      // belvederes over the stair tops (v6.2 roof garden): four columns standing on the tower walls, an entablature, a stepped stone dome
      def.garden.belvederes.forEach(([x0, y0, w, d], k) => { const BV = 'Exterior/Garden', cx = x0 + w / 2, cy = y0 + d / 2;
        [[x0, y0 + 0.4], [x0 + w, y0 + 0.4], [x0, y0 + d - 0.4], [x0 + w, y0 + d - 0.4]].forEach((q, j) => { cyl(`Belvedere${k}_Column${j}`, BV, q, ZT + 1.1, 0.36, 2.3, 'stone', 2); box(`Belvedere${k}_Capital${j}`, BV, q, ZT + 3.4, [0.5, 0.5, 0.15], 0, 'stone', 2); });
        box(`Belvedere${k}_Entablature`, BV, [cx, cy], ZT + 3.55, [w + 0.8, d + 0.4, 0.4], 0, 'stone', 2);
        [[w + 0.2, 0.35], [w - 0.7, 0.35], [w - 1.8, 0.3], [w - 2.9, 0.3]].forEach(([dd, h], j) => cyl(`Belvedere${k}_Dome${j}`, BV, [cx, cy], ZT + 3.95 + j * 0.33, dd, h, 'slate', 2));
        ball(`Belvedere${k}_Finial`, BV, [cx, cy], ZT + 5.25, 0.35, 'gold', 2); M('cube', `Snow_Belvedere${k}`, SN, [cx, cy, ZT + 3.97], [w + 0.6, d + 0.2, 0.05], 0, 'snow', 2); });
      // round turrets just outside the wing corners and the hall corners (v6.1: moved out so the loggias pass): plinth, bands at each storey, corbel rings, slit windows, a top window row, cone roofs with finials
      [[-0.6, 2.4, 4.2], [96.6, 2.4, 4.2], [-0.6, 53.6, 4.2], [96.6, 53.6, 4.2], [27.4, -0.6, 3.2], [68.6, -0.6, 3.2], [27.4, 56.6, 3.2], [68.6, 56.6, 3.2]].forEach(([x, y, D], i) => {
        const p = [x, y], TW = 'Exterior/Towers', big = D > 4, top = ZT + (big ? 3.3 : 2.2);
        cyl(`TowerPlinth_${i}`, TW, p, -0.3, D + 0.6, ZG + 0.3, 'facade', 2);
        cyl(`Tower_${i}`, TW, p, -0.3, D, top + 0.3, 'facade', 2);
        [ZG, ZU, ZT].forEach((z, k) => { cyl(`TowerBand_${i}_${k}`, TW, p, z - 0.15, D + 0.4, 0.3, 'dressing', 2); cyl(`Snow_TowerBand_${i}_${k}`, SN, p, z + 0.15, D + 0.35, 0.05, 'snow', 2); });
        [0, 1, 2].forEach(k => cyl(`TowerCorbel_${i}_${k}`, TW, p, top - 0.9 + k * 0.3, D + 0.15 + k * 0.2, 0.3, 'dressing', 2));
        cyl(`TowerCornice_${i}`, TW, p, top, D + 0.7, 0.45, 'dressing', 2);
        cyl(`Snow_TowerCornice_${i}`, SN, p, top + 0.45, D + 0.65, 0.08, 'snow', 2);
        icicleRing(`TowerIce_${i}`, 'Exterior/Icicles', p, D / 2 + 0.32, top, 2, 22);
        for (let a = 0; a < 4; a++) { const ang = (a + 0.5) * Math.PI / 2, q = [x + Math.cos(ang) * (D / 2 + 0.02), y + Math.sin(ang) * (D / 2 + 0.02)]; M('cube', `TowerWindow_${i}_${a}`, 'Exterior/Windows', [q[0], q[1], top - 1.9], [0.7, 0.06, 1.4], ang * 180 / Math.PI + 90, 'window', 2);
          [ZG + 2.2, ZU + 2.0].forEach((z, k) => { const s2 = [x + Math.cos(ang + 0.6) * (D / 2 + 0.02), y + Math.sin(ang + 0.6) * (D / 2 + 0.02)]; M('cube', `TowerSlit_${i}_${a}_${k}`, 'Exterior/Windows', [s2[0], s2[1], z], [0.18, 0.06, 1.1], (ang + 0.6) * 180 / Math.PI + 90, 'window', k); }); }
        colliders.push({ a: p, b: p, r: D / 2 + 0.3, z0: -0.3, z1: top + 0.5 });
        if (big) {
          const sh = 7.5;
          cone(`Spire_${i}`, TW, p, top + 0.45, D + 0.6, sh, 'slate', 2);
          ball(`SpireFinial_${i}`, TW, p, top + 0.45 + sh - 0.1, 0.4, 'gold', 2);
          cone(`SpireNeedle_${i}`, TW, p, top + 0.75 + sh, 0.15, 1.4, 'iron', 2);
        } else {
          // a cupola belvedere (v6.2 roof garden): six columns, a ring, a stepped dome, a small lantern and a gold finial
          const b0 = top + 0.45;
          for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; cyl(`Cupola_${i}_Column${k}`, TW, [x + Math.cos(a) * (D / 2 - 0.3), y + Math.sin(a) * (D / 2 - 0.3)], b0, 0.24, 1.5, 'stone', 2); }
          cyl(`Cupola_${i}_Ring`, TW, p, b0 + 1.5, D + 0.2, 0.3, 'stone', 2);
          [[D + 0.1, 0.4], [D * 0.78, 0.4], [D * 0.55, 0.35], [D * 0.3, 0.3]].forEach(([dd, h], k) => cyl(`Cupola_${i}_Dome${k}`, TW, p, b0 + 1.8 + k * 0.38, dd, h, 'slate', 2));
          cyl(`Cupola_${i}_Lantern`, TW, p, b0 + 3.3, 0.45, 0.5, 'orangery_glass', 2); ball(`Cupola_${i}_Finial`, TW, p, b0 + 3.8, 0.35, 'gold', 2);
          cyl(`Snow_Cupola_${i}`, SN, p, b0 + 2.2, D * 0.8, 0.05, 'snow', 2);
        }
      });
      // the clock frontispiece facing the front (v6.2: the solid pavilion behind it is now the glass winter orangery of the roof garden)
      {
        const c = [48, 50], PV = 'Exterior/Pavilion';
        M('cube', 'Pavilion_ClockGable', PV, [48, 56.2, ZT + 2.4], [5, 0.5, 4.4], 0, 'facade', 2);
        [[5.4, 0.3], [4, 0.3], [2.4, 0.3]].forEach(([w, h], k) => M('cube', `Pavilion_GableStep${k}`, PV, [48, 56.25, ZT + 4.6 + k * 0.3 + h / 2], [w, 0.6, h], 0, 'stone', 2));
        // the clock (v6.1): a deep stone surround (0.5 m), a brass bezel standing 0.14 m proud, a recessed face, 12 raised numeral blocks,
        // hour and minute hands off the face, under a small slate hood
        { const cz = ZT + 2.6;
          M('cylinder', 'Pavilion_ClockSurround', PV, [48, 56.7, cz], [3.0, 3.0, 0.5], 90, 'stone', 2, { pitch: 90 });
          M('cylinder', 'Pavilion_ClockRim', PV, [48, 57.0, cz], [2.5, 2.5, 0.14], 90, 'brass', 2, { pitch: 90 });
          M('cylinder', 'Pavilion_ClockFace', PV, [48, 56.97, cz], [2.2, 2.2, 0.04], 90, 'plaster', 2, { pitch: 90 });
          for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; M('cube', `Pavilion_ClockNumeral${k}`, PV, [48 + Math.cos(a) * 0.88, 57.0, cz + Math.sin(a) * 0.88], [k % 3 ? 0.08 : 0.14, 0.06, k % 3 ? 0.16 : 0.24], 0, 'iron', 2, { pitch: -k * 30 }); }
          [[0.12, 0.85, 60, 57.06], [0.08, 0.62, 150, 57.09]].forEach(([w, h, a, y], k) => { const q = [48 + Math.cos(a * Math.PI / 180) * h / 2, y, cz + Math.sin(a * Math.PI / 180) * h / 2]; M('cube', `Pavilion_ClockHand${k}`, PV, q, [h, 0.03, w], 0, 'iron', 2, { pitch: a }); });
          M('cylinder', 'Pavilion_ClockHub', PV, [48, 57.1, cz], [0.18, 0.18, 0.06], 90, 'brass', 2, { pitch: 90 });
          M('cube', 'Pavilion_ClockHood', PV, [48, 56.95, cz + 1.75], [1.2, 3.6, 0.14], 90, 'slate', 2, { pitch: -20 });
          M('cube', 'Snow_ClockHood', SN, [48, 56.95, cz + 1.84], [1.1, 3.4, 0.05], 90, 'snow', 2, { pitch: -20 }); }
      }
      // front portal: paired columns either side of the porch steps, an arched lintel and a stepped pediment, the porch roof and spire
      {
        const PT = 'Exterior/Portal', fy = 69, cx = 48;
        [40.7, 41.6, 54.4, 55.3].forEach((x, k) => column(`Portal_Column${k}`, PT, [x, fy + 0.7], 0, ZP + HP, 0.5, 0, 'stone'));
        [[10.4, 0.5, 5.8, 0.9], [8.8, 0.4, 5.5, 0.3], [6.6, 0.4, 5.2, 0.3]].forEach(([w, d, z, h], k) => M('cube', `Portal_Arch${k}`, PT, [cx, fy, ZP + z + h / 2 - 0.9], [w, d, h], 0, 'stone', 0));
        M('cube', 'Portal_Keystone', PT, [cx, fy + 0.05, ZP + 4.7], [0.5, 0.6, 0.8], 0, 'stone', 0);
        const ped = [[16.8, 0.8, 0, 0.5], [11.8, 0.7, 0.5, 0.6], [7, 0.7, 1.1, 0.6], [2.5, 0.7, 1.7, 0.5]];
        ped.forEach(([w, d, z, h], k) => { M('cube', `Portal_Pediment${k}`, PT, [cx, fy + 0.6, ZP + HP + z + h / 2], [w, d, h], 0, 'stone', 0); M('cube', `Snow_Pediment${k}`, SN, [cx, fy + 0.6, ZP + HP + z + h + 0.03], [w - 0.1, d - 0.1, 0.06], 0, 'snow', 0); });
        M('cube', 'Porch_Roof', RF, [cx, 62.5, ZP + HP + 0.5], [15.2, 13.6, 1.0], 0, 'slate', 1);
        M('cube', 'Snow_PorchRoof', SN, [cx, 62.1, ZP + HP + 1.04], [14.8, 12.2, 0.08], 0, 'snow', 1);
        [[[40.6, fy + 0.4], [55.4, fy + 0.4]], [[40.6, 55.8], [40.6, fy + 0.4]], [[55.4, 55.8], [55.4, fy + 0.4]]].forEach(([a, b], k) => icicleRow(`PorchIce_${k}`, 'Exterior/Icicles', a, b, ZP + HP, 1, 0.45));
        [[13.2, 11.6, 1.0, 1.2], [9.8, 8.2, 2.2, 1.2]].forEach(([w, d, z, h], k) => M('cube', `Porch_Mansard${k}`, RF, [cx, 62.5, ZP + HP + z + h / 2], [w, d, h], 0, 'slate', 1));
        cone('Porch_Spire', RF, [cx, 62.5], ZP + HP + 3.4, 5, 6, 'slate', 1);
        ball('Porch_Finial', RF, [cx, 62.5], ZP + HP + 9.4, 0.35, 'gold', 1);
      }
    }

    // ============================================================
    //  v5.1 DETAIL: gargoyles, gatehouse, rose window, alcoves, sconces, cables, room props, railway, decals
    // ============================================================
    // parapet snow on the terrace coping
    pieces.forEach((p, i) => { if (p.type === 'rail' && p.level === 2 && !p.balustrade) { const c = lerp(p.p0, p.p1, 0.5); M('cube', `Snow_Coping_${i}`, 'Exterior/Snow', [c[0], c[1], p.z0 + 0.15], [len(sub(p.p1, p.p0)), 0.26, 0.06], yawOf(p.p0, p.p1), 'snow', 2); } });
    // gargoyle spouts at the cornice: body, head, a spout leaning out, icicles under the spout
    [[28.6, -0.6, -135], [67.4, -0.6, -45], [28.6, 56.6, 135], [67.4, 56.6, 45], [24, 3, -90], [72, 3, -90], [22, 53, 90], [74, 53, 90]].forEach(([x, y, a], i) => {
      const d = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)], z = ZT - 0.55, b = add([x, y], mul(d, 1.65)), h = add([x, y], mul(d, 2.05)), sp2 = add([x, y], mul(d, 2.55));   // v6.4: out past the skin and cornice
      M('cube', `Gargoyle_${i}_Body`, 'Exterior/Gargoyles', [b[0], b[1], z], [0.7, 0.45, 0.45], a, 'stone', 1);
      M('sphere', `Gargoyle_${i}_Head`, 'Exterior/Gargoyles', [h[0], h[1], z + 0.12], [0.42, 0.36, 0.38], a, 'stone', 1);
      [-0.13, 0.13].forEach((o, k) => { const e = add(h, mul([-d[1], d[0]], o)); M('cone', `Gargoyle_${i}_Ear${k}`, 'Exterior/Gargoyles', [e[0], e[1], z + 0.38], [0.1, 0.1, 0.2], 0, 'stone', 1); });
      M('cylinder', `Gargoyle_${i}_Spout`, 'Exterior/Gargoyles', [sp2[0], sp2[1], z - 0.05], [0.14, 0.14, 0.7], a, 'stone', 1, { pitch: 75 });
      M('cube', `Snow_Gargoyle_${i}`, 'Exterior/Snow', [b[0], b[1], z + 0.26], [0.6, 0.38, 0.06], a, 'snow', 1);
      icicleRow(`GargoyleIce_${i}`, 'Exterior/Icicles', sub(sp2, mul([-d[1], d[0]], 0.12)), add(sp2, mul([-d[1], d[0]], 0.12)), z - 0.18, 1, 0.08);
    });
    // rose window: stone frame and spandrels round a disk of stained glass, 8 coloured petals, a ring and radial tracery
    windowHoles.filter(h => h.type === 'rose').forEach((h, i) => {
      const yaw = Math.atan2(h.u[1], h.u[0]) * 180 / Math.PI, nrm = yaw + 90, c = h.c, cz = (h.z0 + h.z1) / 2, R = h.w / 2, F2 = 'Interior/RoseWindow';
      const at2 = (along, up, out) => { const q = add(add(c, mul(h.u, along)), mul(perp(h.u), out || 0)); return [q[0], q[1], cz + up]; };
      [[0, R + 0.1, 2 * R + 0.4, 0.2], [0, -R - 0.1, 2 * R + 0.4, 0.2]].forEach(([a, u, w, t], k) => M('cube', `Rose${i}_FrameH${k}`, F2, at2(a, u), [w, T + 0.24, t], yaw, 'stone', h.level));
      [[-R - 0.1], [R + 0.1]].forEach(([a], k) => M('cube', `Rose${i}_FrameV${k}`, F2, at2(a, 0), [0.2, T + 0.24, 2 * R + 0.4], yaw, 'stone', h.level));
      [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sa, su], k) => M('cube', `Rose${i}_Spandrel${k}`, F2, at2(sa * (R - 0.32), su * (R - 0.32)), [0.9, T, 0.9], yaw, 'stone', h.level, { pitch: 45 }));
      M('cylinder', `Rose${i}_Glass`, F2, at2(0, 0), [2 * R - 0.3, 2 * R - 0.3, 0.04], nrm, 'glass_blue', h.level, { pitch: 90 });
      ['glass_red', 'glass_gold', 'glass_green', 'glass_blue', 'glass_red', 'glass_gold', 'glass_green', 'glass_purple'].forEach((g2, k) => {
        const t = k * Math.PI / 4; [-1, 1].forEach(s2 => M('cylinder', `Rose${i}_Petal${k}${s2 > 0 ? 'a' : 'b'}`, F2, at2(Math.cos(t) * R * 0.55, Math.sin(t) * R * 0.55, s2 * 0.035), [R * 0.5, R * 0.5, 0.02], nrm, g2, h.level, { pitch: 90 }));
      });
      [-1, 1].forEach(s2 => M('cylinder', `Rose${i}_Eye${s2 > 0 ? 'a' : 'b'}`, F2, at2(0, 0, s2 * 0.05), [R * 0.36, R * 0.36, 0.03], nrm, 'glass_gold', h.level, { pitch: 90 }));
      for (let k = 0; k < 16; k++) {
        const t = k * Math.PI / 8;
        M('cube', `Rose${i}_Spoke${k}`, F2, at2(Math.cos(t) * R * 0.58, Math.sin(t) * R * 0.58), [R * 0.82, 0.12, 0.07], yaw, 'stone', h.level, { pitch: t * 180 / Math.PI });
        M('cube', `Rose${i}_Ring${k}`, F2, at2(Math.cos(t) * (R - 0.12), Math.sin(t) * (R - 0.12)), [2 * Math.PI * R / 16 + 0.05, 0.16, 0.12], yaw, 'stone', h.level, { pitch: t * 180 / Math.PI + 90 });
      }
      box(`Rose${i}_Sill`, F2, at2(0, 0, 0.25), h.z0 - 0.05, [2 * R + 0.3, 0.45, 0.1], yaw, 'stone', h.level);
    });

    // windows from inside (v6.1): a darkwood frame, a deep sill, mullion and transom, a brass rod with finials, two pleated curtains tied back
    // at waist height; windows onto the loggias also get their glass here (outer windows get it from the facade)
    windowHoles.filter(h => h.type === 'window').forEach((h, i) => {
      const S = byId[h.host], F2 = 'Interior/Windows', lv = h.level, yaw = Math.atan2(h.u[1], h.u[0]) * 180 / Math.PI;
      let n = perp(h.u); if (!inside(S, add(h.c, mul(n, 0.6)))) n = mul(n, -1);
      const at2 = (along, out) => add(add(h.c, mul(h.u, along)), mul(n, out)), W = h.w, z0 = h.z0, z1 = h.z1, fl = floorAt(S, at2(0, 0.6));
      if (!h.outside) { const g = at2(0, 0); M('cube', `WinGlass${i}`, F2, [g[0], g[1], (z0 + z1) / 2], [W, 0.04, z1 - z0], yaw, 'window_glass', lv); }
      const f = at2(0, T / 2 + 0.04);
      M('cube', `WinHead${i}`, F2, [f[0], f[1], z1 + 0.08], [W + 0.36, 0.1, 0.16], yaw, 'darkwood', lv);
      const sl = at2(0, T / 2 + 0.12); M('cube', `WinSill${i}`, F2, [sl[0], sl[1], z0 - 0.04], [W + 0.5, 0.3, 0.08], yaw, 'darkwood', lv);
      [-1, 1].forEach(sg => { const q = at2(sg * (W / 2 + 0.06), T / 2 + 0.04); M('cube', `WinJamb${i}${sg > 0 ? 'R' : 'L'}`, F2, [q[0], q[1], (z0 + z1) / 2], [0.12, 0.1, z1 - z0], yaw, 'darkwood', lv); });
      const m2 = at2(0, T / 2 + 0.02); M('cube', `WinMullion${i}`, F2, [m2[0], m2[1], (z0 + z1) / 2], [0.06, 0.05, z1 - z0], yaw, 'darkwood', lv); M('cube', `WinTransom${i}`, F2, [m2[0], m2[1], z0 + (z1 - z0) * 0.68], [W, 0.05, 0.06], yaw, 'darkwood', lv);
      const rz = z1 + 0.3, rod = at2(0, T / 2 + 0.22);
      M('cube', `WinRod${i}`, F2, [rod[0], rod[1], rz], [W + 1.7, 0.05, 0.05], yaw, 'brass', lv);
      [-1, 1].forEach(sg => { const e = at2(sg * (W / 2 + 0.9), T / 2 + 0.22); ball(`WinFinial${i}${sg > 0 ? 'R' : 'L'}`, F2, e, rz - 0.07, 0.14, 'brass', lv); });
      // curtains: 5 strips each side, alternately 0.12 m in and out (pleats), from the rod to just above the floor; a tie-back band at waist height
      [-1, 1].forEach(sg => {
        for (let k = 0; k < 5; k++) { const al = sg * (W / 2 + 0.12 + k * 0.15), off = T / 2 + 0.16 + (k % 2) * 0.12, q = at2(al, off), zb = fl + 0.05; M('cube', `WinCurtain${i}${sg > 0 ? 'R' : 'L'}${k}`, F2, [q[0], q[1], (zb + rz) / 2], [0.16, 0.05, rz - zb], yaw, 'curtain', lv); }
        const tb = at2(sg * (W / 2 + 0.42), T / 2 + 0.3); M('cube', `WinTieback${i}${sg > 0 ? 'R' : 'L'}`, F2, [tb[0], tb[1], fl + 1.05], [0.8, 0.06, 0.07], yaw, 'gold', lv);
      });
    });

    // outside-only windows onto the loggia (v6 fix): seen from the loggia (glass, frame, sill, head), solid wall inside the room
    blindInner.forEach((h, i) => {
      const S = byId[h.host], F2 = 'Exterior/Windows', yaw = Math.atan2(h.u[1], h.u[0]) * 180 / Math.PI;
      let n = perp(h.u); if (inside(S, add(h.c, mul(n, 0.6)))) n = mul(n, -1);   // towards the loggia
      const at2 = (along, out) => add(add(h.c, mul(h.u, along)), mul(n, out)), W = h.w, g = at2(0, T / 2 + 0.02);
      M('cube', `BlindWin${i}_Glass`, F2, [g[0], g[1], (h.z0 + h.z1) / 2], [W, 0.04, h.z1 - h.z0], yaw, 'window', h.level, { blind: true });
      const f = at2(0, T / 2 + 0.06);
      M('cube', `BlindWin${i}_Head`, F2, [f[0], f[1], h.z1 + 0.08], [W + 0.36, 0.12, 0.16], yaw, 'stone', h.level);
      const sl = at2(0, T / 2 + 0.14); M('cube', `BlindWin${i}_Sill`, F2, [sl[0], sl[1], h.z0 - 0.04], [W + 0.5, 0.3, 0.08], yaw, 'stone', h.level);
      [-1, 1].forEach(sg => { const q = at2(sg * (W / 2 + 0.06), T / 2 + 0.06); M('cube', `BlindWin${i}_Jamb${sg > 0 ? 'R' : 'L'}`, F2, [q[0], q[1], (h.z0 + h.z1) / 2], [0.12, 0.12, h.z1 - h.z0], yaw, 'stone', h.level); });
      const m2 = at2(0, T / 2 + 0.05); M('cube', `BlindWin${i}_Mullion`, F2, [m2[0], m2[1], (h.z0 + h.z1) / 2], [0.06, 0.05, h.z1 - h.z0], yaw, 'stone', h.level); M('cube', `BlindWin${i}_Transom`, F2, [m2[0], m2[1], h.z0 + (h.z1 - h.z0) * 0.68], [W, 0.05, 0.06], yaw, 'stone', h.level);
    });

    // walk-in alcoves under the up flights: arched posts along the open sides, panelling, chests, wine racks, a clock
    const alcoves = [];
    {
      const runs = {}, posts = [], cand = [];
      alcoveEdges.forEach(e => { const key = `${e.A.id}|${round(e.iv.p0[0])},${round(e.iv.p0[1])}`; (runs[key] = runs[key] || []).push(e); });
      Object.values(runs).forEach((run2, r) => {
        run2.forEach((e, k) => {
          const u = norm(sub(e.b, e.a)), out = (() => { const n = perp(u), m = lerp(e.a, e.b, 0.5); return inPoly(add(m, mul(n, 0.3)), e.A.poly) ? mul(n, -1) : n; })();
          const zt = e.f - 0.9;
          if (k === 0 && r % 2 === 0 && !posts.some(q => len(sub(q, e.a)) < 0.3)) { posts.push(e.a); box(`Alcove${r}_Post${k}`, 'Stairs/Alcoves', e.a, e.base, [0.32, 0.32, zt - e.base], yawOf(e.a, e.b), 'darkwood', 0, 0.18); }
          M('cube', `Alcove${r}_Arch${k}`, 'Stairs/Alcoves', [...lerp(e.a, e.b, 0.5), zt - 0.2], [len(sub(e.b, e.a)) + 0.02, 0.26, 0.4], yawOf(e.a, e.b), 'darkwood', 0);
          if (zt - e.base >= 2.4) cand.push({ stair: e.A.id, m: lerp(e.a, e.b, 0.5), out, headroom: round(zt - e.base) });
        });
      });
      // furniture inside each alcove, along the stair's centre line where the underside is high
      sp.filter(s => s.alcove).forEach(s => {
        let j = 0;
        for (let d = s.L * 0.55; d < s.L - 0.8; d += 1.3, j++) {
          const f = pathFrame(s, d), z = s.room.floor, yaw = Math.atan2(f.t[1], f.t[0]) * 180 / Math.PI, q = f.p;   // along the centre line, clear of both arch sides
          if (floorAt(s, f.p) - 0.4 - z < ALCOVE_H) continue;
          const kind = j % 3;
          if (kind === 0) { box(`Alcove_${s.id}_Chest${j}`, 'Stairs/Alcoves', q, z, [1.1, 0.6, 0.55], yaw, 'wood', 0, 0.4); box(`Alcove_${s.id}_ChestLid${j}`, 'Stairs/Alcoves', q, z + 0.55, [1.14, 0.64, 0.08], yaw, 'darkwood', 0); box(`Alcove_${s.id}_Casket${j}`, 'Stairs/Alcoves', add(q, mul(f.t, 0.25)), z + 0.63, [0.4, 0.3, 0.25], yaw, 'brass', 0, 0, MORPH); }
          if (kind === 1) { box(`Alcove_${s.id}_WineRack${j}`, 'Stairs/Alcoves', q, z, [1.4, 0.45, 1.8], yaw, 'wood', 0, 0.4); for (let rr = 0; rr < 3; rr++) for (let cc = 0; cc < 4; cc++) { const b = add(add(q, mul(f.t, (cc - 1.5) * 0.3)), mul(f.n, 0.24)); M('cylinder', `Alcove_${s.id}_Bottle${j}_${rr}${cc}`, 'Stairs/Alcoves', [b[0], b[1], z + 0.35 + rr * 0.5], [0.09, 0.09, 0.32], yaw + 90, 'glass_green', 0, { pitch: 90, morph: true }); } }
          if (kind === 2) { box(`Alcove_${s.id}_Clock${j}`, 'Stairs/Alcoves', q, z, [0.6, 0.45, 2.2], yaw, 'darkwood', 0, 0.35, MORPH); box(`Alcove_${s.id}_ClockFace${j}`, 'Stairs/Alcoves', add(q, mul(f.n, -0.24)), z + 1.6, [0.4, 0.03, 0.4], yaw, 'gold', 0, 0, MORPH); }
        }
      });
      // entries: arch midpoints clear of the posts and of the furniture inside
      const clearAt = q => !colliders.some(c => c.z1 > ZG + 0.3 && c.z0 < ZG + 1.8 && segD(q, c.a, c.b) < c.r + 0.45);
      cand.forEach(c => {
        const entry = rp(add(c.m, mul(c.out, 0.9))), ins = rp(sub(c.m, mul(c.out, 0.7)));
        if (posts.every(q => len(sub(q, c.m)) > 0.65) && clearAt(entry) && clearAt(ins) && !alcoves.some(a => len(sub(a.m, c.m)) < 2.5)) alcoves.push({ stair: c.stair, m: c.m, entry, inside: ins, headroom: c.headroom });
      });
    }

    // ---------- candles (v6.5, the user asked): floor candle stands (1.8 m, 5 candles, each with a small flickering light), table candelabra
    //            (3 candles), candle groups (3-7 candles of mixed heights on a stone tray) and single candles in brass dishes. put() keeps them off
    //            doors, stairs and stair mouths, machines, vents, chain spots, pillars and other props; small pieces are morphable props.
    {
      const flame = (room, q, z, lv) => cone(nm(room, 'CandleFlame'), F(room), q, z, 0.05, 0.11, 'lamp', lv, { sides: 5 });
      const candle = (room, q, z, h, lv, d = 0.06) => { cyl(nm(room, 'Candle'), F(room), q, z, d, h, 'wax', lv, 0, { sides: 6 }); flame(room, q, z + h, lv); };
      const stand = (room, at) => put(room, at, 0.3, (p, lv, z) => { const R = F(room);
        [0, 120, 240].forEach(a => { const q = add(p, rot([0.18, 0], a)); M('cube', nm(room, 'CandleStandLeg'), R, [q[0], q[1], z + 0.12], [0.42, 0.05, 0.05], a, 'iron', lv, { pitch: -30 }); });
        cyl(nm(room, 'CandleStandShaft'), R, p, z + 0.2, 0.05, 1.45, 'iron', lv, 0, { sides: 6 });
        const top = z + 1.65; cyl(nm(room, 'CandleStandPan'), R, p, top - 0.03, 0.22, 0.03, 'brass', lv, 0, { sides: 10 }); candle(room, p, top, 0.26, lv, 0.07);
        [[0.32, 0], [-0.32, 0], [0, 0.32], [0, -0.32]].forEach(([dx, dy]) => { const q = [p[0] + dx, p[1] + dy], m = lerp(p, q, 0.5);
          M('cube', nm(room, 'CandleStandArm'), R, [m[0], m[1], top - 0.115], [0.34, 0.03, 0.03], Math.atan2(dy, dx) * 180 / Math.PI, 'iron', lv);
          cyl(nm(room, 'CandleStandCup'), R, q, top - 0.1, 0.12, 0.03, 'brass', lv, 0, { sides: 8 }); candle(room, q, top - 0.07, 0.2, lv); });
        candleLights.push({ id: `CANDLE_${candleLights.length}`, kind: 'candle', room, x: round(p[0]), y: round(p[1]), z: round(top + 0.4), level: lv, lumens: 220, radius: 4, color: '#ffb35c' });
        colliders.push({ a: p, b: p, r: 0.18, z0: z, z1: z + 1.95 }); });   // the shaft; the low tripod and the arms stay out of the walking height
      const group = (room, at, n = 5) => put(room, at, 0.35, (p, lv, z) => { const R = F(room), s0 = pid % 7;
        cyl(nm(room, 'CandleTray'), R, p, z, 0.62, 0.04, 'stone', lv, 0, { sides: 10, morph: true });
        for (let k = 0; k < n; k++) { const q = add(p, rot([k ? 0.12 + (k % 3) * 0.06 : 0, 0], (k * 137 + s0 * 40) % 360)); candle(room, q, z + 0.04, 0.15 + ((k * 3 + s0) % 7) * 0.045, lv, 0.07); } });
      const candelabrum = (room, q, z, lv, yaw = 0) => { const R = F(room);
        cyl(nm(room, 'CandelabrumBase'), R, q, z, 0.16, 0.03, 'brass', lv, 0, { sides: 10, morph: true }); cyl(nm(room, 'CandelabrumStem'), R, q, z + 0.03, 0.03, 0.27, 'brass', lv, 0, { sides: 6, morph: true });
        M('cube', nm(room, 'CandelabrumArm'), R, [q[0], q[1], z + 0.3], [0.38, 0.025, 0.025], yaw, 'brass', lv);
        [-0.17, 0, 0.17].forEach(dx => { const c = add(q, rot([dx, 0], yaw)); cyl(nm(room, 'CandelabrumCup'), R, c, z + 0.31, 0.06, 0.03, 'brass', lv, 0, { sides: 6 }); candle(room, c, z + 0.34, dx ? 0.16 : 0.2, lv, 0.04); }); };
      const single = (room, q, z, lv) => { cyl(nm(room, 'CandleDish'), F(room), q, z, 0.14, 0.02, 'brass', lv, 0, { sides: 8, morph: true }); candle(room, q, z + 0.02, 0.18, lv, 0.05); };
      // on a table (or desk) in the room: its biggest top
      const onTable = (room, re, fn) => { const tb = meshes.filter(m => m.folder === F(room) && re.test(m.name)).sort((a, b) => b.size[0] * b.size[1] - a.size[0] * a.size[1])[0];
        if (!tb) { skipped.push([room, 'no table for candles']); return; } fn([tb.pos[0], tb.pos[1]], tb.pos[2] + tb.size[2] / 2, lvOf(room), tb); };
      const bb = id => { const ps = byId[id].poly; return [Math.min(...ps.map(p => p[0])), Math.min(...ps.map(p => p[1])), Math.max(...ps.map(p => p[0])), Math.max(...ps.map(p => p[1]))]; };
      // spots along the walls of a space: on a 0.5 m grid inside its real outline, dE..dE+0.5 m from a wall, free for a prop of radius r,
      // then picked far apart from each other (farthest first)
      const spotsIn = (id, n, dE, r) => { const S = byId[id], b = bb(id), cand = [];
        for (let x = b[0]; x <= b[2]; x += 0.5) for (let y = b[1]; y <= b[3]; y += 0.5) { const q = [x, y]; if (!inside(S, q)) continue;
          const d = Math.min(...shapeEdges(S).map(([a, c]) => segD(q, a, c))); if (d < dE || d > dE + 0.5 || free(id, q, r) !== true) continue; cand.push(q); }
        const out = []; while (out.length < n && cand.length) { let best = 0, bd = -1; cand.forEach((q, k) => { const d = out.length ? Math.min(...out.map(o => len(sub(o, q)))) : -(q[0] + q[1] * 0.01); if (d > bd) { bd = d; best = k; } }); out.push(cand.splice(best, 1)[0]); }
        return out; };
      // spots tight against the walls (passages keep their 3.9 m lane): edges offset inward by d, every 0.5 m, inside and free, far apart
      // nothing in the way to a stair or the terrace: 5 m clear of every stair on the same level
      const stairDoors = def.openings.filter(o => sp.some(s => s.kind === 'stairs' && s.levels.includes(o.level) && edges(s.poly).some(([e0, e1]) => segD(o.at, e0, e1) < 0.3)));
      const clearOfStairs = (id, q) => sp.every(s => s.kind !== 'stairs' || !s.levels.some(l => byId[id].levels.includes(l)) || Math.min(...edges(s.poly).map(([e0, e1]) => segD(q, e0, e1))) > 5.0)
        && !stairDoors.some(o => byId[id].levels.includes(o.level) && len(sub(o.at, q)) < 5.2);   // not across the passage from a stair door either
      const wallSpots = (id, n, d, r) => { const S = byId[id], cand = [];
        shapeEdges(S).forEach(([a, c]) => { const L = len(sub(c, a)); if (L < 6) return; /* long walls only, 1.5 m clear of the corners */ const u = norm(sub(c, a)); let nn = perp(u); if (!inside(S, add(lerp(a, c, 0.5), mul(nn, 0.3)))) nn = mul(nn, -1);
          for (let s = 1.5; s < L - 1.5; s += 0.5) { const q = add(add(a, mul(u, s)), mul(nn, d)); if (inside(S, q) && Math.min(...shapeEdges(S).map(([e0, e1]) => segD(q, e0, e1))) >= d - 0.01 && free(id, q, r) === true && clearOfStairs(id, q)) cand.push(q); } });
        const out = []; while (out.length < n && cand.length) { let best = 0, bd = -1; cand.forEach((q, k) => { const dd = out.length ? Math.min(...out.map(o => len(sub(o, q)))) : -(q[0] + q[1] * 0.01); if (dd > bd) { bd = dd; best = k; } }); out.push(cand.splice(best, 1)[0]); }
        return out; };
      const VC = [48, 24];
      PILLARS.forEach((p, i) => { const d = norm(sub(p, VC)); if (i % 3 !== 2) stand('HALL', add(p, mul(d, 1.4))); if (i % 2 === 0) group('UH', add(p, mul(d, 1.4))); });
      spotsIn('HALL', 4, 1.2, 0.35).forEach(q => group('HALL', q, 7));
      ['WP', 'EP', 'UWP', 'UEP', 'BWP', 'BEP'].forEach(id => wallSpots(id, 2, 0.36, 0.25).forEach(q => stand(id, q)));
      ['LGW', 'LGE'].forEach(id => spotsIn(id, 2, 0.6, 0.35).forEach(q => group(id, q, 4)));
      onTable('DISC', /^Disc_TableTop$/, (q, z, lv) => { candelabrum('DISC', [q[0] - 2.5, q[1]], z, lv); candelabrum('DISC', [q[0] + 2.5, q[1]], z, lv); });
      onTable('KITCH', /IslandTop/, (q, z, lv) => candelabrum('KITCH', q, z, lv, 90));
      onTable('LNG', /TableTop/, (q, z, lv) => candelabrum('LNG', q, z, lv));
      onTable('SEC', /DeskLong/, (q, z, lv) => single('SEC', [q[0] + 1.8, q[1]], z, lv));
      onTable('COMMS', /TableTop/, (q, z, lv) => single('COMMS', q, z, lv));
      onTable('VAULT', /TableTop/, (q, z, lv) => candelabrum('VAULT', q, z, lv));
      onTable('CELL', /TableTop/, (q, z, lv) => single('CELL', q, z, lv));
      onTable('BREW', /TableTop/, (q, z, lv) => single('BREW', [q[0] - 1.2, q[1]], z, lv));
      spotsIn('VAULT', 2, 0.6, 0.3).forEach(q => stand('VAULT', q));
      spotsIn('GALL', 3, 0.6, 0.3).forEach(q => stand('GALL', q));
      spotsIn('LNG', 1, 0.6, 0.35).forEach(q => group('LNG', q, 5));
      spotsIn('BC', 3, 0.6, 0.35).forEach(q => group('BC', q, 6));
      spotsIn('CELL', 3, 0.6, 0.35).forEach(q => group('CELL', q, 6));
      spotsIn('BREW', 2, 0.6, 0.35).forEach(q => group('BREW', q, 5));
      // outside: the maze chapel's altar, the mausoleum step, three graves
      { const Z = SITE.maze, fcx = Z.x0 + 7 * Z.cw, fy0 = Z.y0 + Z.ch; group('OUT', [fcx, fy0 + 2.2], 7); }
      { const m = SITE.graveyard.mausoleum; group('OUT', [m.at[0] - m.size[0] / 2 - 1.0, m.at[1]], 6); }
      SITE.graves.slice(0, 3).forEach(g => group('OUT', [g.at[0] + 1.1, g.at[1] + 0.2], 3));
    }
    // wall sconces: iron bracket and candle lamp on hall pilasters and every 4.5 m in passages, the balcony and the gallery; lit with the room
    const sconceLights = [];
    {
      const SCONCE_ROOMS = new Set(['WP', 'EP', 'UWP', 'UEP', 'UH', 'GALL']);
      const sconce = (q, n, z, lv, room) => {
        const k = sconceLights.length, b = add(q, mul(n, T / 2 + 0.03)), arm = add(q, mul(n, T / 2 + 0.2)), yaw = Math.atan2(n[1], n[0]) * 180 / Math.PI;
        M('cube', `Sconce${k}_Plate`, 'Interior/Sconces', [b[0], b[1], z], [0.06, 0.18, 0.3], yaw, 'iron', lv);
        M('cube', `Sconce${k}_Arm`, 'Interior/Sconces', [arm[0], arm[1], z - 0.05], [0.34, 0.05, 0.05], yaw, 'iron', lv);
        M('cylinder', `Sconce${k}_Cup`, 'Interior/Sconces', [add(q, mul(n, T / 2 + 0.36))[0], add(q, mul(n, T / 2 + 0.36))[1], z + 0.02], [0.14, 0.14, 0.08], 0, 'iron', lv);
        const fl = add(q, mul(n, T / 2 + 0.36)); M('cone', `Sconce${k}_Flame`, 'Interior/Sconces', [fl[0], fl[1], z + 0.16], [0.09, 0.09, 0.2], 0, 'lamp', lv);
        sconceLights.push({ id: `SCONCE_${k}`, kind: 'sconce', room, x: round(fl[0]), y: round(fl[1]), z: round(z + 0.2), level: lv, lumens: 400, radius: 6, color: '#ffb066' });
      };
      pilasterSpots.forEach(p => sconce(p.q, p.n, p.f + 2.9, p.lv, p.room));
      trimSegs.forEach(seg => [seg.A, seg.B].forEach(S => {
        if (!S || !SCONCE_ROOMS.has(S.id)) return;
        const Ls = len(sub(seg.b, seg.a)); if (Ls < 1.5) return;
        const n = into(seg, S), cnt = Math.max(1, Math.round(Ls / 4.5));
        for (let j = 0; j < cnt; j++) {
          const q = lerp(seg.a, seg.b, (j + 0.5) / cnt);
          if (nearFrame(q, seg.L, 2.0) || def.openings.some(o => o.level === seg.L && len(sub(o.at, q)) < (o.w || 3.2) / 2 + 0.8) || (def.chainSpots || []).some(c => len(sub(c.at, q)) < 1.4)) continue;
          const it = { at: q, u: norm(sub(seg.b, seg.a)), n, hw: 0.25, z0: S.floor + 2.7, z1: S.floor + 3.25, kind: 'sconce' }; if (wallHit(it)) continue; wallItems.push(it);
          sconce(q, n, S.floor + 2.9, seg.L, S.id);
        }
      }));
    }

    // conduits and black power cables at the top of the walls, from the Electrical shaft switchboard to the reactor and the machines
    const cables = [];
    {
      const B = ZB + HB - 0.35, H = ZG + HG - 0.4, mz = ZG + 1.7;   // basement and ground cable heights
      const routes = [
        { name: 'Reactor', pts: [[28.6, 13.8, ZB + 2.5], [28.6, 13.8, B], [28.6, 11.7, B], [39.4, 11.7, B], [39.4, 13.5, B], [44.4, 13.5, B], [44.4, 8, B], [44.4, 8, ZB + 1.1]] },   /* v6.7: along the shaft's north arm, out by its east door */
        { name: 'Main', pts: [[29.4, 24.6, ZB + 2.5], [29.4, 24.6, B], [35.6, 24.6, B], [35.6, 20.5, B], [36.4, 20.5, B], [36.4, 41.4, B], [36.4, 41.4, H], [36.4, 55.6, H], [65, 55.6, H], [65, 55.6, mz], [65, 53.95, mz]] },
        { name: 'Vault', pts: [[65, 55.6, H], [67.6, 53.6, H], [67.6, 10, H], [68.4, 10, H], [68.4, 6.2, H], [68.4, 3.4, H], [91.6, 3.4, H], [91.6, 3.4, mz], [91.6, 6.05, mz]] },
        { name: 'Discussion', pts: [[36.4, 44, H], [27.6, 44, H], [27.6, 52.6, H], [4, 52.6, H], [4, 52.6, mz], [4, 49.95, mz]] },
        { name: 'Garage', pts: [[36.4, 28, B], [14, 28, B], [14, 30.9, B], [0.4, 30.9, B], [0.4, 49, B], [0.4, 49, ZB + 1.7], [3.2, 49, ZB + 1.7]] },
        { name: 'Brewery', pts: [[36.4, 26, B], [59.6, 26, B], [81, 26, B], [81, 24.6, B], [81, 24.6, ZB + 2.2]] },
        { name: 'Cinema', pts: [[24, 28, B], [24, 25.1, B], [24, 25.1, ZG + HG - 1.3], [0.4, 25.1, ZG + HG - 1.3], [0.4, 7, ZG + HG - 1.3], [0.4, 7, mz], [3.2, 7, mz]] },
      ];
      routes.forEach(r => r.pts.slice(0, -1).forEach((a, i) => {
        const b = r.pts[i + 1], L3 = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (L3 < 0.02) return;
        const c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], lv = c[2] < ZG - 0.2 ? -1 : 0;
        const o = aim([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
        M('cube', `Cable_${r.name}_${i}`, 'Interior/Cables', c, [0.14, 0.14, L3 + 0.1], o.yaw, 'metal', lv, { pitch: o.pitch });
        M('cube', `CableWire_${r.name}_${i}`, 'Interior/Cables', [c[0], c[1], c[2] - 0.12], [0.06, 0.06, L3 + 0.1], o.yaw, 'cable', lv, { pitch: o.pitch });
        cables.push({ route: r.name, a, b });
      }));
    }

    // ---------- railway: a curved through line on a ballast bed (sleepers along the curve, spikes, rails), a passing loop at the platform,
    //            the station (platform, canopy with trusses, building, clock, benches, carts), the steam train, two semaphore signals ----------
    const sockets = [...statueSockets], railJoints = [];
    { const [x0, y0, w, d] = def.garden.pool; sockets.push({ name: 'FountainEmitter', kind: 'fountain', at: [x0 + w / 2, y0 + d / 2, ZT + 2.2] }); }   // the roof garden's fountain (a small Niagara water jet)
    {
      const F3 = 'Outside/Railway', FS = 'Outside/Station', FT = 'Outside/Train', tps = tunnelPortals(), tr = SITE.railway;
      const gz = p => Math.max(0, terrainHeight(p[0], p[1]));
      const bed = railBed();
      const track = (L, tag, zf) => {
        const cum = [0]; for (let i = 1; i < L.length; i++) cum.push(cum[i - 1] + len(sub(L[i], L[i - 1])));
        const at = d => { let i = 0; while (i < cum.length - 2 && cum[i + 1] < d) i++; const u = norm(sub(L[i + 1], L[i])); return { p: add(L[i], mul(u, d - cum[i])), u }; };
        for (let i = 0; i + 1 < L.length; i++) {
          const a = L[i], b = L[i + 1], c = lerp(a, b, 0.5), yaw = yawOf(a, b), Ls = len(sub(b, a)), u = norm(sub(b, a));
          const z0 = zf(cum[i]), z1 = zf(cum[i + 1]), z = (z0 + z1) / 2, tilt = { pitch: round(Math.atan2(z1 - z0, Ls) * 180 / Math.PI) };   // pieces meet end to end
          M('cube', `${tag}Ballast_${i}`, F3, [c[0], c[1], z + 0.15], [Ls + 0.15, 3.4, 0.3], yaw, 'ballast', 0, tilt);
          M('cube', `${tag}BallastShoulder_${i}`, F3, [c[0], c[1], z + 0.05], [Ls + 0.15, 4.6, 0.1], yaw, 'ballast', 0, tilt);
          [-0.72, 0.72].forEach((o, k) => { const q = add(c, mul(perp(u), o)); M('cube', `${tag}Rail_${i}_${k}`, F3, [q[0], q[1], z + 0.51], [Ls + 0.04, 0.08, 0.12], yaw, 'railsteel', 0, tilt); });
          railJoints.push({ tag, i, z0, z1, Ls });
        }
        const total = cum[cum.length - 1];
        for (let d = 0.4, k = 0; d < total; d += 0.8, k++) {
          const m = at(d), z = zf(d), yaw = Math.atan2(m.u[1], m.u[0]) * 180 / Math.PI;
          M('cube', `${tag}Sleeper_${k}`, F3, [m.p[0], m.p[1], z + 0.375], [0.3, 2.6, 0.15], yaw, 'sleeper', 0);
          if (k % 2 === 0) [-0.82, -0.62, 0.62, 0.82].forEach((o, j) => { const q = add(m.p, mul(perp(m.u), o)); M('cube', `${tag}Spike_${k}_${j}`, F3, [q[0], q[1], z + 0.47], [0.05, 0.05, 0.06], yaw, 'iron', 0); });
        }
        return { at, total, cum, L };
      };
      const iA = tps[0] ? Math.max(0, tps[0].i - 1) : 0, iB = tps[1] ? Math.min(tr.length - 1, tps[1].i + 1) : tr.length - 1;
      const main = track(tr.slice(iA, iB + 1), '', d => bed.zAt(d));
      { const cl = [0]; for (let i = 1; i < SITE.railLoop.length; i++) cl.push(cl[i - 1] + len(sub(SITE.railLoop[i], SITE.railLoop[i - 1]))); const pAt = d => { let i = 0; while (i < cl.length - 2 && cl[i + 1] < d) i++; return add(SITE.railLoop[i], mul(norm(sub(SITE.railLoop[i + 1], SITE.railLoop[i])), d - cl[i])); }; track(SITE.railLoop, 'Loop', d => gz(pAt(d))); }
      // ---------- the station building's rooms (v6.7): booking hall, booking office, first-class and general waiting rooms, stationmaster ----------
      function stationInterior(o) {
        const F = 'Outside/StationInterior', z = o.Z0, xi0 = o.X0 + o.WT, xi1 = o.X1 - o.WT, seg = (a, b, r, h) => colliders.push({ a, b, r, z0: 0, z1: z + h });
        const lampP = (name, q) => { cyl(`${name}_Rod`, F, q, o.CEIL - 0.9, 0.03, 0.9, 'brass', 0, 0, { sides: 4 }); box(`${name}_Shade`, F, q, o.CEIL - 1.2, [0.36, 0.36, 0.32], 45, 'lamp', 0); cone(`${name}_Cap`, F, q, o.CEIL - 0.9, 0.5, 0.18, 'brass', 0, { sides: 4 });
          fireLights.push({ id: `GASLAMP_${name}`, kind: 'fire', x: round(q[0]), y: round(q[1]), z: round(o.CEIL - 1.05), level: 0, lumens: 700, radius: 7, color: '#ffc27a' }); };
        const chair = (name, q, yaw, mat) => { box(`${name}_Seat`, F, q, z + 0.4, [0.7, 0.7, 0.14], yaw, mat || 'velvet', 0, 0.4); const b = add(q, mul([Math.cos((yaw + 180) * Math.PI / 180), Math.sin((yaw + 180) * Math.PI / 180)], 0.3));
          box(`${name}_Back`, F, b, z + 0.54, [0.12, 0.7, 0.62], yaw, mat || 'velvet', 0); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy], k) => box(`${name}_Leg${k}`, F, [q[0] + sx * 0.28, q[1] + sy * 0.28], z, [0.06, 0.06, 0.4], 0, 'darkwood', 0)); };
        const bench = (name, a, b, back) => { const c = lerp(a, b, 0.5), L = len(sub(b, a)), yaw = yawOf(a, b); box(`${name}_Seat`, F, c, z + 0.42, [L, 0.48, 0.07], yaw, 'darkwood', 0);
          for (let s = 0.2; s < L; s += Math.max(0.9, (L - 0.4) / Math.round((L - 0.4) / 1.2))) { const q = add(a, mul(norm(sub(b, a)), s)); box(`${name}_Leg${round(s)}`, F, q, z, [0.08, 0.44, 0.42], yaw, 'iron', 0); }
          if (back) { const n = mul(perp(norm(sub(b, a))), back), q = add(c, mul(n, 0.22)); box(`${name}_Back`, F, q, z + 0.5, [L, 0.06, 0.55], yaw, 'darkwood', 0); } seg(a, b, 0.3, 1.0); };
        const table = (name, q, w, d, round2) => { if (round2) { cyl(`${name}_Top`, F, q, z + 0.72, w, 0.05, 'mahogany', 0, w / 2, { sides: 16 }); cyl(`${name}_Stem`, F, q, z, 0.14, 0.72, 'darkwood', 0, 0, { sides: 8 }); cyl(`${name}_Foot`, F, q, z, 0.6, 0.05, 'darkwood', 0, 0, { sides: 8 }); return; }
          box(`${name}_Top`, F, q, z + 0.72, [w, d, 0.05], 0, 'mahogany', 0, Math.max(w, d) / 2.4); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy], k) => box(`${name}_Leg${k}`, F, [q[0] + sx * (w / 2 - 0.08), q[1] + sy * (d / 2 - 0.08)], z, [0.07, 0.07, 0.72], 0, 'darkwood', 0)); };
        const stove = (name, q) => { cyl(`${name}_Body`, F, q, z + 0.15, 0.62, 0.9, 'iron', 0, 0.38, { sides: 12 }); cyl(`${name}_Base`, F, q, z, 0.72, 0.15, 'iron', 0, 0, { sides: 12 }); cyl(`${name}_Top`, F, q, z + 1.05, 0.7, 0.08, 'iron', 0, 0, { sides: 12 });
          box(`${name}_Grate`, F, [q[0], q[1] - 0.3], z + 0.35, [0.3, 0.04, 0.22], 0, 'fire', 0); cyl(`${name}_Pipe`, F, q, z + 1.13, 0.16, o.CEIL - z - 1.13, 'iron', 0, 0, { sides: 8 });
          fireLights.push({ id: `FIRE_${name}`, kind: 'fire', x: round(q[0]), y: round(q[1] - 0.4), z: round(z + 0.45), level: 0, lumens: 300, radius: 4, color: '#ff9a4a' }); };
        const frame = (name, q, yawN, w, h, zc, mat) => { const n = [Math.cos(yawN * Math.PI / 180), Math.sin(yawN * Math.PI / 180)], p = add(q, mul(n, 0.03)); M('cube', `${name}_Frame`, F, [p[0], p[1], zc], [0.05, w + 0.12, h + 0.12], yawN, 'gold', 0); const p2 = add(q, mul(n, 0.06)); M('cube', `${name}_Pic`, F, [p2[0], p2[1], zc], [0.02, w, h], yawN, mat || 'paint', 0); };
        // first-class waiting room (y 12..17.5): a fireplace with a mirror under the chimney, armchairs round a table, a sofa, portraits, a clock
        { const fy = o.Y0 + o.WT; box('SI_Fireplace', F, [171, fy + 0.25], z, [1.9, 0.5, 1.25], 0, 'marble', 0, 0.9); box('SI_FireplaceOpening', F, [171, fy + 0.5], z + 0.12, [0.9, 0.04, 0.7], 0, 'vent', 0); box('SI_FireplaceFire', F, [171, fy + 0.35], z + 0.14, [0.6, 0.2, 0.22], 0, 'fire', 0);
          box('SI_Mantel', F, [171, fy + 0.3], z + 1.25, [2.1, 0.6, 0.08], 0, 'marble', 0); box('SI_Mirror', F, [171, fy + 0.04], z + 1.5, [1.2, 0.04, 1.0], 0, 'glass', 0); box('SI_MirrorFrame', F, [171, fy + 0.02], z + 1.44, [1.36, 0.03, 1.12], 0, 'gold', 0);
          fireLights.push({ id: 'FIRE_StationFirstClass', kind: 'fire', x: 171, y: round(fy + 0.6), z: round(z + 0.4), level: 0, lumens: 900, radius: 6, color: '#ff9a4a' });
          table('SI_FCTable', [167.8, 14.9], 0.9, 0.9, true); [[0, -1.05, 90], [0, 1.05, -90], [-1.05, 0, 0], [1.05, 0, 180]].forEach(([dx, dy, yaw], k) => chair(`SI_FCChair${k}`, [167.8 + dx, 14.9 + dy], yaw));
          box('SI_Sofa', F, [169.6, 16.9], z, [2.8, 0.8, 0.45], 0, 'velvet', 0); box('SI_SofaBack', F, [169.6, 17.22], z + 0.45, [2.8, 0.16, 0.5], 0, 'velvet', 0); [-1, 1].forEach(sg => box(`SI_SofaArm${sg}`, F, [169.6 + sg * 1.35, 16.9], z + 0.45, [0.14, 0.8, 0.22], 0, 'velvet', 0)); seg([168.3, 16.9], [170.9, 16.9], 0.42, 0.9);
          frame('SI_Portrait0', [xi0, 15.7], 0, 0.9, 1.1, z + 1.9, 'paint'); frame('SI_Portrait1', [xi0, 12.9], 0, 0.6, 0.8, z + 1.8, 'paper'); box('SI_Clock', F, [165.4, 17.38], z + 2.1, [0.5, 0.06, 0.5], 0, 'brass', 0);
          lampP('StationFirstClass', [168.8, 14.8]); }
        // booking office (y 17.5..22.5): a pigeonhole ticket rack, a counter under the two ticket windows, a desk with the telegraph, a safe, a stool
        { box('SI_RackBase', F, [166.6, 17.85], z, [3.6, 0.45, 0.9], 0, 'darkwood', 0); box('SI_Rack', F, [166.6, 17.78], z + 0.9, [3.6, 0.32, 1.5], 0, 'darkwood', 0); seg([164.8, 17.85], [168.4, 17.85], 0.25, 2.4);
          for (let k = 1; k < 9; k++) box(`SI_RackV${k}`, F, [164.8 + k * 0.4, 17.97], z + 0.9, [0.02, 0.06, 1.5], 0, 'paper', 0); for (let k = 1; k < 6; k++) box(`SI_RackH${k}`, F, [166.6, 17.97], z + 0.9 + k * 0.25, [3.6, 0.06, 0.02], 0, 'paper', 0);
          box('SI_Counter', F, [170.5, 22.1], z, [3.8, 0.6, 1.0], 0, 'darkwood', 0); box('SI_CounterTop', F, [170.5, 22.1], z + 1.0, [3.9, 0.7, 0.05], 0, 'mahogany', 0); seg([168.6, 22.1], [172.4, 22.1], 0.32, 1.05);
          [[169.8, 22.0], [171.2, 22.1]].forEach((q, k) => box(`SI_Ledger${k}`, F, q, z + 1.05, [0.4, 0.3, 0.08], 12 * k, 'leather', 0)); box('SI_TicketDater', F, [172.0, 22.0], z + 1.05, [0.25, 0.2, 0.3], 0, 'brass', 0);
          chair('SI_Stool', [170.5, 21.2], 90, 'leather'); table('SI_Desk', [171.6, 19.2], 1.6, 0.8); box('SI_Telegraph', F, [171.3, 19.2], z + 0.77, [0.4, 0.25, 0.18], 0, 'brass', 0); box('SI_TelegraphKey', F, [171.8, 19.1], z + 0.77, [0.16, 0.1, 0.06], 0, 'iron', 0); chair('SI_DeskChair', [171.6, 20.1], -90, 'leather');
          box('SI_Safe', F, [164.4, 18.65], z, [0.8, 0.8, 1.1], 0, 'iron', 0, 0.5); box('SI_SafeDial', F, [164.4, 19.07], z + 0.7, [0.16, 0.04, 0.16], 0, 'brass', 0);
          lampP('StationOffice', [168.8, 20.0]); }
        // booking hall (y 22.5..27.5): ticket windows with brass grilles and shelves, train boards, a big clock, benches, a stove, a luggage scale, a dado rail
        { o.tw.forEach((x, k) => { box(`SI_TicketShelf${k}`, F, [x, 22.75], z + 1.0, [1.4, 0.3, 0.06], 0, 'brass', 0); for (let j = 0; j < 7; j++) box(`SI_TicketBar${k}_${j}`, F, [x - 0.54 + j * 0.18, 22.62], z + 1.06, [0.02, 0.02, 1.2], 0, 'brass', 0);
            box(`SI_TicketSign${k}`, F, [x, 22.62], z + 2.45, [1.2, 0.04, 0.3], 0, 'paper', 0); });
          [166.0, 169.2].forEach((x, k) => { box(`SI_TrainBoard${k}`, F, [x, 27.38], z + 1.5, [1.6, 0.05, 1.3], 0, 'slate', 0); for (let j = 0; j < 6; j++) box(`SI_TrainLine${k}_${j}`, F, [x, 27.35], z + 1.65 + j * 0.18, [1.3, 0.02, 0.03], 0, 'paper', 0); bench(`SI_HallBench${k}`, [x - 1.2, 26.95], [x + 1.2, 26.95], -1); });
          M('cylinder', 'SI_HallClock', F, [167.4, 22.65, z + 3.0], [0.8, 0.8, 0.08], 90, 'plaster', 0, { pitch: 90 }); M('cylinder', 'SI_HallClockRim', F, [167.4, 22.62, z + 3.0], [0.92, 0.92, 0.06], 90, 'brass', 0, { pitch: 90 });
          stove('SI_HallStove', [166.6, 23.75]); box('SI_ScaleBase', F, [172.6, 26.7], z, [0.9, 0.7, 0.12], 0, 'iron', 0, 0.5); box('SI_ScalePost', F, [172.6, 27.0], z + 0.12, [0.1, 0.1, 1.1], 0, 'brass', 0); M('cylinder', 'SI_ScaleDial', F, [172.6, 26.95, z + 1.3], [0.35, 0.35, 0.05], 90, 'plaster', 0, { pitch: 90 });
          [[xi0 + 0.02, 22.6, xi0 + 0.02, 27.4], [xi1 - 0.02, 22.6, xi1 - 0.02, 27.4]].forEach(([a, b, c, d], k) => { const y0 = b, y1 = d; [[y0, 23.9], [26.1, y1]].forEach(([p0, p1], j) => box(`SI_Dado${k}${j}`, F, [a + (k ? -0.02 : 0.02), (p0 + p1) / 2], z, [0.04, p1 - p0, 1.05], 0, 'darkwood', 0)); });
          lampP('StationHallN', [169.8, 24.2]); lampP('StationHallS', [165.6, 25.8]); }
        // general waiting room (y 27.5..33): benches round the walls, a stove, a table, a notice board
        { bench('SI_WaitBenchN', [164.6, 27.95], [170.8, 27.95], 1); bench('SI_WaitBenchS', [167.0, 32.55], [173.2, 32.55], -1); bench('SI_WaitBenchW', [164.25, 28.6], [164.25, 32.4], 0);
          stove('SI_WaitStove', [168.6, 30.3]); table('SI_WaitTable', [171.6, 30.0], 1.6, 1.0); box('SI_Notices', F, [xi1 - 0.03, 28.7], z + 1.3, [0.04, 1.0, 0.8], 0, 'paper', 0); box('SI_NoticesFrame', F, [xi1 - 0.02, 28.7], z + 1.25, [0.03, 1.1, 0.9], 0, 'darkwood', 0);
          lampP('StationWaiting', [169.0, 29.6]); }
        // the stationmaster's office (y 33..38): a desk and chair, a safe, a cabinet, a fireplace under the chimney, a map of the line, an armchair in the bay
        { table('SI_SMDesk', [166.2, 35.6], 2.4, 1.2); box('SI_SMLedger', F, [165.8, 35.5], z + 0.77, [0.5, 0.35, 0.08], 20, 'leather', 0); box('SI_SMLamp', F, [167.1, 35.3], z + 0.77, [0.2, 0.2, 0.4], 0, 'lamp', 0); chair('SI_SMChair', [166.2, 36.7], -90, 'leather');
          box('SI_SMSafe', F, [172.9, 33.8], z, [0.9, 0.9, 1.2], 0, 'iron', 0, 0.55); box('SI_SMCabinet', F, [173.15, 37.05], z, [0.75, 0.9, 1.9], 0, 'darkwood', 0, 0.5);
          const fy = o.Y1 - o.WT; box('SI_SMFireplace', F, [171, fy - 0.25], z, [1.8, 0.5, 1.2], 0, 'marble', 0, 0.85); box('SI_SMFire', F, [171, fy - 0.35], z + 0.14, [0.6, 0.2, 0.22], 0, 'fire', 0); box('SI_SMMantel', F, [171, fy - 0.3], z + 1.2, [2.0, 0.6, 0.08], 0, 'marble', 0);
          fireLights.push({ id: 'FIRE_StationMaster', kind: 'fire', x: 171, y: round(fy - 0.6), z: round(z + 0.4), level: 0, lumens: 700, radius: 6, color: '#ff9a4a' });
          box('SI_LineMap', F, [169.5, 33.13], z + 1.3, [2.0, 0.04, 1.2], 0, 'paper', 0); box('SI_LineMapFrame', F, [169.5, 33.12], z + 1.24, [2.12, 0.03, 1.32], 0, 'darkwood', 0);
          chair('SI_BayArmchair', [o.X0 - 0.8, 36.3], 0); lampP('StationMaster', [168.6, 35.4]); }
      }
      // ---------- the station (v6.6, the user's pick from the station proposal): two platforms, a concourse under a glazed canopy, a covered
      //            lattice footbridge and a barrow crossing, a booking hall with a clock tower and two wings, a signal box, a lamp room, a water
      //            tower and water crane, a coal stage, a goods siding with a stone goods shed and wagons; gas lamps and platform props.
      //            Gothic stone and iron with raised detail, like the house. Platforms stand 0.9 m high (solid to the walk test, as before).
      const FB2 = 'Outside/Footbridge', FG = 'Outside/GoodsYard', FSB = 'Outside/SignalBox', FWT = 'Outside/WaterTower', SNS = 'Exterior/Snow', PH = 0.9;
      const segs = L => L.slice(0, -1).map((a, i) => { const b = L[i + 1]; return { a, b, c: lerp(a, b, 0.5), u: norm(sub(b, a)), n: perp(norm(sub(b, a))), yaw: yawOf(a, b), L: len(sub(b, a)) }; });
      const offL = (L, d) => L.map((p, i) => { const a = L[Math.max(0, i - 1)], b = L[Math.min(L.length - 1, i + 1)]; return rp(add(p, mul(perp(norm(sub(b, a))), d))); });
      const lamp = (name, folder, q, z0, h = 3.4) => {   // a gas lamp: fluted post, ladder bar, lantern with glass, a small flickering light
        cyl(`${name}_Base`, folder, q, z0, 0.32, 0.3, 'iron', 0, 0, { sides: 8 }); cyl(`${name}_Post`, folder, q, z0 + 0.3, 0.12, h - 0.3, 'iron', 0, 0.12, { sides: 8 });
        M('cube', `${name}_Bar`, folder, [q[0], q[1], z0 + h - 0.35], [0.6, 0.05, 0.05], 0, 'iron', 0);
        box(`${name}_Lantern`, folder, q, z0 + h, [0.34, 0.34, 0.45], 45, 'lamp', 0); cone(`${name}_Cap`, folder, q, z0 + h + 0.45, 0.46, 0.3, 'iron', 0, { sides: 4 });
        fireLights.push({ id: `GASLAMP_${name}`, kind: 'fire', x: round(q[0]), y: round(q[1]), z: round(z0 + h + 0.2), level: 0, lumens: 600, radius: 7, color: '#ffc27a' }); };
      // ----- platform 1 (west of the main line, along its curve) and platform 2 (east of the loop): brick faces with pilasters, stone coping
      //       overhanging the track by 0.3 m with a white edge, ramps at both ends -----
      const PL = SITE.platform.line, pw = SITE.platform.w, P1 = segs(PL), front1 = offL(PL, -pw / 2), back1 = offL(PL, pw / 2);
      const L2 = SITE.railLoop.filter(p => p[1] >= 14 && p[1] <= 48), P2L = offL(L2, -4.4), P2 = segs(P2L), pw2 = 4;
      // v6.7: the platforms and the concourse are curved slabs that follow the track (no stepped boxes), and walkable decks at 0.9 m
      const band = (L, d0, d1) => offL(L, d0).concat(offL(L, d1).reverse());   // a strip along a line between two offsets
      const platform = (tag, L, w, t1, name) => { const S2 = segs(L), sl = (part, d0, d1, z0, z1, mat) => slabs.push({ id: 'STATION', part: `${tag}_${part}`, poly: band(L, d0, d1), z0, z1, mat, level: 0 });
        sl('Body', t1 * (w / 2 - 0.22), -t1 * w / 2, 0, PH - 0.12, 'stone'); sl('Face', t1 * (w / 2 - 0.22), t1 * w / 2, 0, PH - 0.16, 'brick');
        sl('Coping', t1 * (w / 2 - 0.4), t1 * (w / 2 + 0.3), PH - 0.16, PH, 'dressing'); sl('Edge', t1 * (w / 2 - 0.15), t1 * (w / 2 + 0.25), PH, PH + 0.01, 'hmark');
        sl('Paving', t1 * (w / 2 - 0.4), -t1 * w / 2, PH - 0.12, PH, 'path'); sl('Snow', -0.3, 0.3, PH, PH + 0.03, 'snow');
        S2.forEach((s, i) => { if (i % 2 === 0) { const pl = add(s.a, mul(s.n, t1 * (w / 2 + 0.06))); M('cube', `${tag}_Pilaster${i}`, FS, [pl[0], pl[1], (PH - 0.16) / 2], [0.4, 0.15, PH - 0.16], s.yaw, 'brick', 0); } });
        addDeck({ id: tag, name, poly: band(L, t1 * (w / 2 + 0.3), -t1 * w / 2), floor: PH }); return S2; };
      platform('Platform', PL, pw, -1, 'Platform 1'); platform('Platform2', P2L, pw2, 1, 'Platform 2');
      // ramps (1 in 8) at both ends of both platforms, with a handrail each side; each is a sloped deck
      // (v6.7: platform 2's south ramp is 2.2 m wide on its track side, so the goods siding can curve past it gently)
      [[P1[0], -1, pw, 0], [P1[P1.length - 1], 1, pw, 0], [P2[0], -1, pw2, 0], [P2[P2.length - 1], 1, 2.2, pw2 / 2 - 1.1]].forEach(([s0, end, w, shift], k) => {
        const s = { ...s0, a: add(s0.a, mul(s0.n, shift)), b: add(s0.b, mul(s0.n, shift)) };
        const e = end < 0 ? s.a : s.b, d = mul(s.u, end), c = add(e, mul(d, 3.6)), far = add(e, mul(d, 7.2)), th = Math.atan2(PH, 7.2) * 180 / Math.PI;
        M('cube', `PlatformRamp${k}`, FS, [c[0], c[1], PH / 2 - 0.06], [7.3, w, 0.2], s.yaw, 'stone', 0, { pitch: round(end > 0 ? -th : th) });
        [-1, 1].forEach(sg => { const r = add(c, mul(s.n, sg * (w / 2 - 0.1))); M('cube', `PlatformRampRail${k}_${sg > 0 ? 'A' : 'B'}`, FS, [r[0], r[1], PH / 2 + 0.95], [7.3, 0.05, 0.05], s.yaw, 'iron', 0, { pitch: round(end > 0 ? -th : th) });
          colliders.push({ a: add(e, mul(s.n, sg * (w / 2 - 0.1))), b: add(add(far, mul(d, -0.6)), mul(s.n, sg * (w / 2 - 0.1))), r: 0.05, z0: 0, z1: PH + 1.0 }); });
        addDeck({ id: `PlatformRamp${k}`, name: 'Platform ramp', poly: [add(e, mul(s.n, w / 2)), add(far, mul(s.n, w / 2)), add(far, mul(s.n, -w / 2)), add(e, mul(s.n, -w / 2))].map(rp), slope: { from: e, to: far, h0: PH, h1: 0 } }); });
      // ----- the concourse: one paved slab from the building (x 174) to platform 1's back edge, y 12..38, a kerb on its open ends -----
      { const yAt = (L, y) => { for (let i = 0; i + 1 < L.length; i++) if ((L[i][1] - y) * (L[i + 1][1] - y) <= 0) { const k = (y - L[i][1]) / ((L[i + 1][1] - L[i][1]) || 1); return rp(lerp(L[i], L[i + 1], k)); } return L[L.length - 1]; };
        const back = offL(PL, pw / 2 - 0.2), mid = back.filter(p => p[1] > 12 && p[1] < 38).sort((a, b) => a[1] - b[1]), poly = [[174, 12], yAt(back, 12), ...mid, yAt(back, 38), [174, 38]];
        slabs.push({ id: 'STATION', part: 'Concourse', poly, z0: 0, z1: PH, mat: 'path', level: 0 });
        [[12, -1], [38, 1]].forEach(([y, sg]) => { const x1 = yAt(back, y)[0]; box(`Concourse_Kerb${sg > 0 ? 'S' : 'N'}`, FS, [(174 + x1) / 2, y + sg * 0.12], 0, [x1 - 174, 0.24, PH + 0.04], 0, 'dressing', 0); });
        addDeck({ id: 'Concourse', name: 'Concourse', poly, floor: PH }); }
      // ----- the canopy over the concourse and platform 1: cast-iron columns with capitals and fretted brackets, iron beams, a glazed
      //       ridge-and-furrow roof, a timber valance of dagger boards; snow on the ridges, icicles at the eaves -----
      P1.forEach((s, i) => { if (s.c[1] < 12.5 || s.c[1] > 37.5) return;
        const fr = front1[i], xE = fr[0] - 0.6, xW = 174.4, mid = (xE + xW) / 2, half = (xE - xW) / 2;
        [[xW + half / 2, 1], [mid + half / 2, -1]].forEach(([cx, k], j) => { M('cube', `Canopy_Roof${i}${j ? 'b' : ''}`, FS, [cx, s.c[1], 4.95 + half * 0.105], [half / Math.cos(0.21) + 0.05, s.L + 0.05, 0.06], 0, 'glass', 0, { pitch: round(k * 12) }); });
        [[xW + half / 2, 1], [mid + half / 2, -1]].forEach(([cx, k], j) => M('cube', `Canopy_Furrow${i}_${j}`, FS, [cx, s.c[1], 4.98 + half * 0.105], [half / Math.cos(0.21) + 0.05, 0.08, 0.1], 0, 'iron', 0, { pitch: round(k * 12) }));
        M('cube', `Canopy_Ridge${i}`, FS, [mid, s.c[1], 5.0 + half * 0.21 + 0.05], [0.12, s.L + 0.05, 0.12], 0, 'iron', 0); M('cube', `Snow_CanopyRidge${i}`, SNS, [mid, s.c[1], 5.0 + half * 0.21 + 0.13], [0.3, s.L, 0.05], 0, 'snow', 0);
        [xW, xE].forEach((x, j) => { M('cube', `Canopy_Gutter${i}_${j}`, FS, [x, s.c[1], 4.82], [0.2, s.L + 0.05, 0.16], 0, 'iron', 0);
          for (let t = -s.L / 2; t < s.L / 2 - 0.05; t += 0.3) M('cube', `Canopy_Valance${i}_${j}_${round(t)}`, FS, [x + (j ? 0.08 : -0.08), s.c[1] + t + 0.15, 4.55], [0.03, 0.22, 0.4], 0, 'plaster', 0);
          icicleRow(`CanopyIce${i}_${j}`, 'Exterior/Icicles', [x + (j ? 0.12 : -0.12), s.a[1]], [x + (j ? 0.12 : -0.12), s.b[1]], 4.35, 0, 0.6); });
        if (i % 2 === 0) [175.6, xE - 1.0].forEach((x, j) => { const q = [x, s.a[1]];
          cyl(`Canopy_Post_${i}_${j}`, FS, q, PH, 0.36, 0.25, 'iron', 0, 0, { sides: 8 }); cyl(`Canopy_Column_${i}_${j}`, FS, q, PH + 0.25, 0.2, 3.5, 'iron', 0, 0.15, { sides: 10 }); cyl(`Canopy_Capital_${i}_${j}`, FS, q, PH + 3.75, 0.34, 0.15, 'iron', 0, 0, { sides: 8 });
          [-1, 1].forEach(sg => M('cube', `Canopy_Bracket${i}_${j}_${sg > 0 ? 'E' : 'W'}`, FS, [x + sg * 0.55, s.a[1], PH + 3.55], [1.3, 0.05, 0.05], 0, 'iron', 0, { pitch: round(-sg * 38) })); });
        if (i % 2 === 0) M('cube', `Canopy_Beam${i}`, FS, [mid, s.a[1], 4.78], [xE - xW + 0.2, 0.14, 0.24], 0, 'iron', 0); });
      // the hanging station clock under the canopy (two faces in a brass case)
      { const q = [176.8, 25], cz = 3.6; box('Station_ClockBracket', FS, q, 4.2, [0.08, 0.08, 0.6], 0, 'iron', 0);
        M('cylinder', 'Station_ClockCase', FS, [q[0], q[1], cz], [0.95, 0.95, 0.24], 0, 'brass', 0, { pitch: 90 });
        [-1, 1].forEach(sg => { const f = [q[0] + sg * 0.13, q[1]], tag = sg > 0 ? 'A' : 'B'; M('cylinder', `Station_ClockFace${tag}`, FS, [f[0], f[1], cz], [0.78, 0.78, 0.03], 0, 'plaster', 0, { pitch: 90 });
          for (let j = 0; j < 12; j++) { const a = j * Math.PI / 6; M('cube', `Station_ClockMark${tag}${j}`, FS, [q[0] + sg * 0.15, q[1] + Math.cos(a) * 0.3, cz + Math.sin(a) * 0.3], [0.03, 0.03, 0.05], 0, 'iron', 0); }
          [[0.28, 70], [0.2, 160]].forEach(([l, a], j) => M('cube', `Station_ClockHand${tag}${j}`, FS, [q[0] + sg * 0.16, q[1] + Math.cos(a * Math.PI / 180) * l / 2, cz + Math.sin(a * Math.PI / 180) * l / 2], [l, 0.02, 0.03], 90, 'iron', 0, { pitch: a })); }); }
      // ----- the covered lattice footbridge (y 40): twin iron columns at each end, lattice girders, a timber deck 4.7 m over the rails,
      //       a slate roof with a valance; stairs down onto both platforms (24 risers of 0.196 m, 0.33 m treads) -----
      { const y = 40, DZ = 5.6, xa = 180.0, xb = 197.6, w = 2.4, span = xb - xa, cx = (xa + xb) / 2;
        box('Footbridge_Deck', FB2, [cx, y], DZ - 0.25, [span, w, 0.25], 0, 'wood', 0);
        [-1, 1].forEach(sg => { const yy = y + sg * (w / 2 - 0.06);
          M('cube', `Footbridge_ChordLow${sg > 0 ? 'S' : 'N'}`, FB2, [cx, yy, DZ + 0.05], [span, 0.12, 0.16], 0, 'iron', 0); M('cube', `Footbridge_ChordTop${sg > 0 ? 'S' : 'N'}`, FB2, [cx, yy, DZ + 1.55], [span, 0.12, 0.16], 0, 'iron', 0);
          for (let x = xa + 0.4, k = 0; x < xb - 0.3; x += 0.8, k++) M('cube', `Footbridge_Lattice${sg > 0 ? 'S' : 'N'}${k}`, FB2, [x, yy, DZ + 0.8], [1.6, 0.06, 0.06], 0, 'iron', 0, { pitch: k % 2 ? 62 : -62 });
          for (let x = xa + 0.2; x < xb; x += 2.4) M('cube', `Footbridge_Post${sg > 0 ? 'S' : 'N'}${round(x)}`, FB2, [x, yy, DZ + 1.25], [0.1, 0.1, 1.4], 0, 'iron', 0);
          M('cube', `Footbridge_Roof${sg > 0 ? 'S' : 'N'}`, FB2, [cx, y + sg * 0.85, DZ + 2.0], [1.95, span + 0.6, 0.12], 90, 'slate', 0, { pitch: -sg * 22 });
          M('cube', `Snow_FootbridgeRoof${sg > 0 ? 'S' : 'N'}`, SNS, [cx, y + sg * 0.85, DZ + 2.09], [1.8, span + 0.5, 0.05], 90, 'snow', 0, { pitch: -sg * 22 });
          for (let x = xa - 0.2; x < xb + 0.2; x += 0.3) M('cube', `Footbridge_Valance${sg > 0 ? 'S' : 'N'}${round(x)}`, FB2, [x, y + sg * 1.72, DZ + 1.45], [0.22, 0.03, 0.36], 0, 'plaster', 0);
          icicleRow(`FootbridgeIce${sg}`, 'Exterior/Icicles', [xa, y + sg * 1.76], [xb, y + sg * 1.76], DZ + 1.62, 0, 0.5); });
        M('cube', 'Footbridge_RoofRidge', FB2, [cx, y, DZ + 2.4], [span + 0.6, 0.2, 0.12], 0, 'iron', 0);
        [xa + 0.9, xb - 0.9].forEach((x, k) => [-0.7, 0.7].forEach((dy, j) => { const q = [x, y + dy]; cyl(`Footbridge_Column${k}${j}`, FB2, q, PH, 0.24, DZ - PH - 0.25, 'iron', 0, 0.15, { sides: 10 }); cyl(`Footbridge_ColumnCap${k}${j}`, FB2, q, DZ - 0.45, 0.38, 0.2, 'iron', 0, 0, { sides: 8 }); }));
        // stairs on both platforms, going south from the deck's ends; solid steps with stringers and handrails
        // v6.7: the west flight comes down south onto platform 1, the east flight north onto platform 2 (clear of its ramp)
        [[xa, 'W', 1], [xb - 1.8, 'E', -1]].forEach(([x0, tag, dir]) => { const n = 24, rise = (DZ - PH) / n, tread = 0.33, y0 = y + dir * w / 2;
          for (let k = 0; k < n; k++) { const top = DZ - k * rise, yc = y0 + dir * (k * tread + tread / 2); box(`Footbridge_Step${tag}${k}`, FB2, [x0 + 0.9, yc], PH, [1.8, tread + 0.01, top - PH], 0, 'stone', 0); M('cube', `Footbridge_Nosing${tag}${k}`, FB2, [x0 + 0.9, yc - dir * (tread / 2 - 0.03), top + 0.02], [1.8, 0.06, 0.04], 0, 'iron', 0); }
          const L = n * tread, th = Math.atan2(DZ - PH, L) * 180 / Math.PI;
          [x0 - 0.04, x0 + 1.84].forEach((x, j) => { M('cube', `Footbridge_Stringer${tag}${j}`, FB2, [x, y0 + dir * L / 2, (DZ + PH) / 2], [0.08, Math.hypot(L, DZ - PH), 0.35], 90, 'iron', 0, { pitch: round(-dir * th) });
            M('cube', `Footbridge_Handrail${tag}${j}`, FB2, [x, y0 + dir * L / 2, (DZ + PH) / 2 + 1.0], [0.06, Math.hypot(L, DZ - PH), 0.06], 90, 'iron', 0, { pitch: round(-dir * th) });
            colliders.push({ a: [x, y0], b: [x, y0 + dir * (L - 0.4)], r: 0.05, z0: 0, z1: DZ + 1.1 }); });
          // the flight is a sloped deck over the platform (24 risers of 0.196 m: the slope is the line of the nosings)
          addDeck({ id: `FootbridgeStair${tag}`, name: 'Footbridge stairs', poly: [[x0, y0], [x0 + 1.8, y0], [x0 + 1.8, y0 + dir * L], [x0, y0 + dir * L]], slope: { from: [x0 + 0.9, y0], to: [x0 + 0.9, y0 + dir * L], h0: DZ, h1: PH }, hides: ['Platform', 'Platform2'] }); });
        // the deck: walkable at 5.6 m (the yard and the platforms stay walkable under it); the lattice sides and the ends are its railings
        addDeck({ id: 'FootbridgeDeck', name: 'Footbridge', poly: [[xa, y - w / 2], [xb, y - w / 2], [xb, y + w / 2], [xa, y + w / 2]], floor: DZ, solid: false });
        colliders.push({ a: [xa, y - w / 2 + 0.06], b: [xb - 1.85, y - w / 2 + 0.06], r: 0.08, z0: DZ, z1: DZ + 1.6 }, { a: [xa + 1.85, y + w / 2 - 0.06], b: [xb, y + w / 2 - 0.06], r: 0.08, z0: DZ, z1: DZ + 1.6 },
          { a: [xa + 0.06, y - w / 2], b: [xa + 0.06, y + w / 2], r: 0.08, z0: DZ, z1: DZ + 1.6 }, { a: [xb - 0.06, y - w / 2], b: [xb - 0.06, y + w / 2], r: 0.08, z0: DZ, z1: DZ + 1.6 }); }
      // ----- the barrow crossing: planks across both tracks at the north end of platform 1 -----
      for (let x = 184.6; x < 195.2; x += 0.36) M('cube', `BarrowCrossing_${round(x)}`, F3, [x, 4, 0.5], [0.3, 2.8, 0.08], 0, 'wood', 0);
      // ----- the station building: a booking hall with a clock tower (west front) between two wings; stone ground floor with segmental
      //       windows and keystones, a jettied half-timbered upper floor on brackets, steep slate roofs with bargeboards, dormers, chimneys;
      //       a porch with steps under the tower, a bay window on the south wing; doors onto the concourse -----
      { const X0 = 163.5, X1 = 174, Y0 = 12, Y1 = 38, Z0 = PH, GF = 4.9, UF = 8.2, BF = 'Outside/StationHouse', W = X1 - X0, cxB = (X0 + X1) / 2;
        const wing = [[Y0, 22.5, 'N'], [27.5, Y1, 'S']];
        box('Station_Plinth', BF, [cxB, (Y0 + Y1) / 2], 0, [W + 0.6, Y1 - Y0 + 0.6, Z0], 0, 'facade', 0);
        box('Station_PlinthCap', BF, [cxB, (Y0 + Y1) / 2], Z0 - 0.15, [W + 0.75, Y1 - Y0 + 0.75, 0.15], 0, 'dressing', 0);
        // v6.7: a real ground floor. Outer walls 0.45 m with window and door openings, plaster partitions, floors at 0.92 m, a ceiling
        const WT = 0.45, FL = Z0 + 0.02, WINY = [[Y0, 22.5], [27.5, Y1]].flatMap(([a, b]) => [0.2, 0.5, 0.8].map(f => round(a + (b - a) * f)));
        const inBay = y => y > 33.3 && y < 37.7, BYC = 35.5;   // the bay window (stationmaster's office)
        // a straight wall from a to b with openings {s: centre along, w, z0, z1, door}: solid between, sill and head pieces round windows
        const wallRun = (tag, a, b, ops, mat, th, zTop, col) => { const L = len(sub(a, b)), u = norm(sub(b, a)), yaw = yawOf(a, b), at = s => add(a, mul(u, s)), INF = Z0;
          const piece = (k, s0, s1, z0, z1) => { if (s1 - s0 < 0.02 || z1 - z0 < 0.02) return; const c = at((s0 + s1) / 2); M('cube', `${tag}_${k}`, BF, [c[0], c[1], (z0 + z1) / 2], [s1 - s0, th, z1 - z0], yaw, mat, 0); };
          const os = ops.slice().sort((p, q) => p.s - q.s); let s = 0, k = 0;
          os.forEach(o => { piece(k++, s, o.s - o.w / 2, INF, zTop); if (!o.door) piece(k++, o.s - o.w / 2, o.s + o.w / 2, INF, o.z0); piece(k++, o.s - o.w / 2, o.s + o.w / 2, o.z1, zTop);
            if (col && !o.door) colliders.push({ a: at(o.s - o.w / 2), b: at(o.s + o.w / 2), r: th / 2, z0: 0, z1: zTop });
            if (col) colliders.push({ a: at(s), b: at(Math.max(s, o.s - o.w / 2)), r: th / 2, z0: 0, z1: zTop }); s = o.s + o.w / 2; });
          piece(k++, s, L, INF, zTop); if (col) colliders.push({ a: at(s), b: at(L), r: th / 2, z0: 0, z1: zTop }); };
        const winOp = y => ({ s: 0, y, w: 1.2, z0: Z0 + 0.8, z1: Z0 + 2.95 });
        const xW = X0 + WT / 2, xE = X1 - WT / 2, yN = Y0 + WT / 2, yS = Y1 - WT / 2;
        const DOORS_E = [{ y: 15.68, w: 1.6, h: 2.8 }, { y: 25, w: 2.6, h: 3.0 }, { y: 31.2, w: 1.6, h: 2.8 }];
        wallRun('Station_WallW', [xW, Y0], [xW, Y1], [...WINY.filter(y => !inBay(y)).map(y => ({ ...winOp(y), s: y - Y0 })), { s: 25 - Y0, w: 2.0, z0: 0, z1: Z0 + 2.9, door: true }, { s: BYC - Y0, w: 3.8, z0: 0, z1: GF - 0.45, door: true }], 'facade', WT, GF, true);
        wallRun('Station_WallE', [xE, Y0], [xE, Y1], [...WINY.map(y => ({ ...winOp(y), s: y - Y0 })), ...DOORS_E.map(d => ({ s: d.y - Y0, w: d.w, z0: 0, z1: Z0 + d.h, door: true }))], 'facade', WT, GF, true);
        wallRun('Station_WallN', [X0, yN], [X1, yN], [], 'facade', WT, GF, true); wallRun('Station_WallS', [X0, yS], [X1, yS], [], 'facade', WT, GF, true);
        // partitions (0.2 m plaster): first-class | booking office | booking hall | general waiting | stationmaster
        const PT = 0.2, px0 = X0 + WT, px1 = X1 - WT, CEIL = GF - 0.25;
        wallRun('Station_Part1', [px0, 17.5], [px1, 17.5], [], 'plaster', PT, CEIL, true);
        wallRun('Station_Part2', [px0, 22.5], [px1, 22.5], [{ s: 165.2 - px0, w: 1.2, z0: 0, z1: Z0 + 2.4, door: true }, { s: 169.4 - px0, w: 1.2, z0: Z0 + 1.05, z1: Z0 + 2.3 }, { s: 171.6 - px0, w: 1.2, z0: Z0 + 1.05, z1: Z0 + 2.3 }], 'plaster', PT, CEIL, true);
        wallRun('Station_Part3', [px0, 27.5], [px1, 27.5], [{ s: 171.8 - px0, w: 1.4, z0: 0, z1: Z0 + 2.4, door: true }], 'plaster', PT, CEIL, true);
        wallRun('Station_Part4', [px0, 33], [px1, 33], [{ s: 166 - px0, w: 1.2, z0: 0, z1: Z0 + 2.4, door: true }], 'plaster', PT, CEIL, true);
        // door frames (architraves) on the interior doorways
        [[165.2, 22.5, 1.2], [171.8, 27.5, 1.4], [166, 33, 1.2]].forEach(([x, y, w], k) => { [-1, 1].forEach(sg => box(`Station_DoorFrame${k}${sg}`, BF, [x + sg * (w / 2 + 0.05), y], Z0, [0.1, PT + 0.08, 2.45], 0, 'darkwood', 0)); box(`Station_DoorHead${k}`, BF, [x, y], Z0 + 2.4, [w + 0.2, PT + 0.08, 0.12], 0, 'darkwood', 0); });
        // floors: boards in the rooms, black-and-white tiles in the hall; the ceiling with beams
        [[Y0 + WT, 22.4], [27.6, Y1 - WT]].forEach(([a, b], k) => box(`Station_Floorboards${k}`, BF, [cxB, (a + b) / 2], Z0, [W - 2 * WT, b - a, 0.02], 0, 'wood', 0));
        box('Station_HallFloor', BF, [cxB, 25], Z0, [W - 2 * WT, 4.8, 0.02], 0, 'marble', 0);
        for (let x = px0, i = 0; x < px1 - 0.05; x += 0.6, i++) for (let y = 22.6, j = 0; y < 27.35; y += 0.6, j++) if ((i + j) % 2) box(`Station_HallTile${i}_${j}`, BF, [Math.min(x + 0.3, px1 - 0.3), Math.min(y + 0.3, 27.1)], Z0 + 0.02, [0.6, 0.6, 0.004], 0, 'slate', 0);
        box('Station_Ceiling', BF, [cxB, (Y0 + Y1) / 2], CEIL, [W - 2 * WT, Y1 - Y0 - 2 * WT, 0.25], 0, 'ceiling', 0);
        for (let y = Y0 + 1.5; y < Y1 - 1; y += 1.6) box(`Station_CeilBeam${round(y)}`, BF, [cxB, y], CEIL - 0.18, [W - 2 * WT, 0.16, 0.18], 0, 'darkwood', 0);
        addDeck({ id: 'StationHouse', name: 'Station building', poly: [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], floor: FL });
        box('Station_StringCourse', BF, [cxB, (Y0 + Y1) / 2], GF, [W + 0.7, Y1 - Y0 + 0.7, 0.3], 0, 'dressing', 0);
        // quoins on the eight outer corners of the ground floor
        [[X0, Y0], [X1, Y0], [X0, Y1], [X1, Y1], [X0, 22.5], [X1, 22.5], [X0, 27.5], [X1, 27.5]].forEach(([x, y], k) => { for (let z = Z0 + 0.1, q = 0; z < GF - 0.3; z += 0.5, q++) { const l = q % 2 ? 0.35 : 0.6; box(`Station_Quoin${k}_${q}`, BF, [x, y], z, [l + 0.16, l + 0.16, 0.44], 0, 'dressing', 0); } });
        // ground-floor windows (segmental head, keystone, sill) on both long faces of each wing
        const win = (tag, x, y, side) => { const out = side * 0.06, xc = x - side * WT / 2;   // v6.7: glass in the opening, a frame round it outside
          [-1, 1].forEach(sg => box(`${tag}_Jamb${sg > 0 ? 'R' : 'L'}`, BF, [x + out, y + sg * 0.68], Z0 + 0.7, [0.12, 0.16, 2.4], 0, 'dressing', 0)); box(`${tag}_Head`, BF, [x + out, y], Z0 + 2.95, [0.12, 1.5, 0.15], 0, 'dressing', 0);
          box(`${tag}_Glass`, BF, [xc, y], Z0 + 0.8, [0.04, 1.2, 2.15], 0, 'window_glass', 0);
          box(`${tag}_Mullion`, BF, [xc + side * 0.03, y], Z0 + 0.8, [0.04, 0.06, 2.15], 0, 'dressing', 0); box(`${tag}_Key`, BF, [x + side * 0.12, y], Z0 + 3.0, [0.2, 0.32, 0.45], 0, 'marble', 0);
          box(`${tag}_Sill`, BF, [x + side * 0.32, y], Z0 + 0.55, [0.26, 1.8, 0.15], 0, 'dressing', 0); box(`Snow_${tag}_Sill`, SNS, [x + side * 0.34, y], Z0 + 0.7, [0.2, 1.7, 0.04], 0, 'snow', 0); };
        wing.forEach(([a, b, t]) => [-1, 1].forEach(side => [0.2, 0.5, 0.8].forEach((f, k) => { const y = round(a + (b - a) * f); if (side < 0 && inBay(y)) return; win(`Station_Win${t}${side > 0 ? 'E' : 'W'}${k}`, side > 0 ? X1 : X0, y, side); })));
        // jettied upper floors on the wings: brackets, a beam, plaster panels with timber studs and braces, windows; stone over the hall
        wing.forEach(([a, b, t]) => { const L = b - a, cy = (a + b) / 2;
          box(`Station_Jetty${t}`, BF, [cxB, cy], GF + 0.3, [W + 1.0, L, 0.3], 0, 'darkwood', 0);
          [-1, 1].forEach(side => { const x = side > 0 ? X1 + 0.45 : X0 - 0.45;
            for (let y = a + 0.5; y < b - 0.2; y += 1.0) M('cube', `Station_JettyBracket${t}${side}_${round(y)}`, BF, [x - side * 0.2, y, GF + 0.15], [0.5, 0.12, 0.12], 0, 'darkwood', 0, { pitch: round(side * 35) });
            box(`Station_Plaster${t}${side > 0 ? 'E' : 'W'}`, BF, [x, cy], GF + 0.6, [0.12, L, UF - GF - 0.6], 0, 'plaster', 0);
            const nS = Math.round(L / 1.2); for (let k = 0; k <= nS; k++) { const y = a + L * k / nS; box(`Station_Stud${t}${side}_${k}`, BF, [x + side * 0.07, y], GF + 0.6, [0.08, 0.14, UF - GF - 0.6], 0, 'darkwood', 0);
              if (k < nS) { const ym = a + L * (k + 0.5) / nS, ang = Math.atan2(UF - GF - 0.8, L / nS) * 180 / Math.PI; M('cube', `Station_Brace${t}${side}_${k}`, BF, [x + side * 0.08, ym, (GF + 0.6 + UF) / 2], [0.08, Math.hypot(L / nS, UF - GF - 0.8), 0.12], 90, 'darkwood', 0, { pitch: round(k % 2 ? ang : -ang) }); } }
            [UF - 0.07, GF + 0.67].forEach((z, k) => box(`Station_Rail${t}${side}_${k}`, BF, [x + side * 0.08, cy], z - 0.07, [0.08, L, 0.14], 0, 'darkwood', 0));
            [0.28, 0.72].forEach((f, k) => { const y = a + L * f; box(`Station_UpWin${t}${side}_${k}`, BF, [x + side * 0.09, y], GF + 1.1, [0.04, 1.3, 1.4], 0, 'window_glass', 0); box(`Station_UpWinFrame${t}${side}_${k}`, BF, [x + side * 0.1, y], GF + 1.0, [0.08, 1.6, 0.12], 0, 'darkwood', 0); }); });
          // steep slate roof (ridge along the wing), bargeboards with drops, snow, a dormer each side, icicles
          [-1, 1].forEach(side => { const run = W / 2 + 0.6, th = 38, cx2 = cxB + side * run / 2;
            M('cube', `Station_Roof${t}${side > 0 ? 'E' : 'W'}`, BF, [cx2, cy, UF + run * Math.tan(th * Math.PI / 180) / 2], [run / Math.cos(th * Math.PI / 180) + 0.2, L + 0.6, 0.25], 0, 'slate', 0, { pitch: round(-side * th) });
            M('cube', `Snow_StationRoof${t}${side > 0 ? 'E' : 'W'}`, SNS, [cx2, cy, UF + run * Math.tan(th * Math.PI / 180) / 2 + 0.16], [run / Math.cos(th * Math.PI / 180), L + 0.4, 0.06], 0, 'snow', 0, { pitch: round(-side * th) });
            icicleRow(`StationIce${t}${side}`, 'Exterior/Icicles', [cxB + side * (run + 0.1), a - 0.2], [cxB + side * (run + 0.1), b + 0.2], UF - 0.1, 0, 0.5);
            const dq = [cxB + side * (W / 2 - 0.6), cy]; box(`Station_Dormer${t}${side}`, BF, dq, UF + 0.6, [1.2, 1.8, 1.5], 0, 'facade', 0); box(`Station_DormerGlass${t}${side}`, BF, [dq[0] + side * 0.62, cy], UF + 0.8, [0.04, 1.1, 1.0], 0, 'window_glass', 0);
            M('cone', `Station_DormerRoof${t}${side}`, BF, [dq[0], cy, UF + 2.5], [1.7, 2.4, 0.9], 0, 'slate', 0, { sides: 4 }); });
          // closed gables at both ends of the wing (stone below, plaster with timber above), stepped to the roof line
          [a, b].forEach((y, ge) => { const gh = (W / 2) * Math.tan(38 * Math.PI / 180); for (let k2 = 0; k2 < 6; k2++) box(`Station_Gable${t}${ge}_${k2}`, BF, [cxB, y + (ge ? -0.1 : 0.1)], UF + gh * k2 / 6, [W * (1 - k2 / 6) + 0.05, 0.2, gh / 6 + 0.02], 0, k2 % 2 ? 'plaster' : 'darkwood', 0); });
          [Y0, Y1].filter(y => y > a - 0.1 && y < b + 0.1).forEach(y => { const sy = y < 25 ? -1 : 1; for (let k = 0; k < 2; k++) [-1, 1].forEach(side => M('cube', `Station_Barge${t}${k}${side}`, BF, [cxB + side * (W / 4 + 0.15), y + sy * (0.34 + k * 0.08), UF + (W / 2) * Math.tan(38 * Math.PI / 180) / 2], [(W / 2 + 0.6) / Math.cos(38 * Math.PI / 180), 0.08, 0.3], 0, 'darkwood', 0, { pitch: round(-side * 38) }));
            box(`Station_GableFinial${t}`, BF, [cxB, y + sy * 0.4], UF + (W / 2 + 0.6) * Math.tan(38 * Math.PI / 180) - 0.1, [0.14, 0.14, 1.0], 0, 'iron', 0); }); });
        // the hall between the wings: stone to the eaves, doors onto the concourse, a stone parapet
        box('Station_Hall', BF, [cxB, 25], GF, [W, 5, UF - GF], 0, 'facade', 0); box('Station_HallCornice', BF, [cxB, 25], UF, [W + 0.5, 5.4, 0.3], 0, 'dressing', 0); box('Station_HallRoof', BF, [cxB + 1.5, 25], UF + 0.3, [W - 3, 5, 0.25], 0, 'slate', 0); box('Snow_StationHallRoof', SNS, [cxB + 1.5, 25], UF + 0.55, [W - 3.2, 4.8, 0.05], 0, 'snow', 0);
        // the concourse doors (v6.7): stone frames outside, two leaves each standing open inward
        DOORS_E.forEach((d, k) => { [-1, 1].forEach(sg => { box(`Station_DoorJamb${k}${sg > 0 ? 'S' : 'N'}`, BF, [X1 + 0.12, d.y + sg * (d.w / 2 + 0.15)], Z0, [0.24, 0.3, d.h + 0.3], 0, 'dressing', 0);
            const hy = d.y + sg * d.w / 2; box(`Station_DoorLeaf${k}${sg > 0 ? 'S' : 'N'}`, BF, [X1 - WT - d.w / 4, hy - sg * 0.05], Z0 + 0.04, [d.w / 2 - 0.04, 0.06, d.h - 0.06], 0, 'darkwood', 0, { movable: 'door', hinge: [X1 - WT, round(hy), Z0] }); });
          box(`Station_DoorHead${k}E`, BF, [X1 + 0.12, d.y], Z0 + d.h, [0.24, d.w + 0.6, 0.3], 0, 'dressing', 0); });
        box('Station_HallDoorKey', BF, [X1 + 0.36, 25], Z0 + 3.2, [0.2, 0.36, 0.5], 0, 'marble', 0);
        // the clock tower on the west front: quoins, a clock face each side, belfry openings with louvres, a corbel table, a cornice, a slate spire
        { const tx = 166, ty = 25, TW = 4.4, top = 14.6;
          box('StationTower_Shaft', BF, [tx, ty], GF, [TW, TW, top - GF], 0, 'facade', 0);   // v6.7: on four piers in the hall
          [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy], k) => { const q = [tx + sx * (TW / 2 - 0.35), ty + sy * (TW / 2 - 0.35)]; box(`StationTower_Pier${k}`, BF, q, Z0, [0.7, 0.7, CEIL - Z0], 0, 'facade', 0, 0.42); box(`StationTower_PierCap${k}`, BF, q, CEIL - 0.3, [0.85, 0.85, 0.3], 0, 'dressing', 0); });
          for (let z = UF, q = 0; z < top - 0.6; z += 0.5, q++) [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy], k) => { const l = q % 2 ? 0.3 : 0.55; box(`StationTower_Quoin${q}_${k}`, BF, [tx + sx * (TW / 2 - l / 2 + 0.06), ty + sy * (TW / 2 + 0.03)], z, [l + 0.12, 0.12, 0.44], 0, 'dressing', 0); });
          [[1, 0, 'E'], [-1, 0, 'W'], [0, 1, 'S'], [0, -1, 'N']].forEach(([sx, sy, t]) => { const f = [tx + sx * (TW / 2 + 0.06), ty + sy * (TW / 2 + 0.06)], yawF = sx ? 0 : 90;
            M('cylinder', `StationTower_ClockRing${t}`, BF, [f[0], f[1], 10.6], [2.1, 2.1, 0.16], yawF, 'dressing', 0, { pitch: 90 });
            M('cylinder', `StationTower_ClockFace${t}`, BF, [f[0] + sx * 0.06, f[1] + sy * 0.06, 10.6], [1.75, 1.75, 0.04], yawF, 'plaster', 0, { pitch: 90 });
            [[0.7, 35], [0.5, 120]].forEach(([l, a], j) => { const along = sx ? [0, 1] : [1, 0], c2 = add([f[0] + sx * 0.1, f[1] + sy * 0.1], mul(along, Math.cos(a * Math.PI / 180) * l / 2)); M('cube', `StationTower_ClockHand${t}${j}`, BF, [c2[0], c2[1], 10.6 + Math.sin(a * Math.PI / 180) * l / 2], [l, 0.04, 0.05], sx ? 90 : 0, 'iron', 0, { pitch: a }); });
            [-0.95, 0.95].forEach((o, j) => { const q = [tx + sx * (TW / 2 + 0.03) + (sx ? 0 : o), ty + sy * (TW / 2 + 0.03) + (sx ? o : 0)]; box(`StationTower_Belfry${t}${j}`, BF, q, 12.4, [sx ? 0.06 : 1.0, sx ? 1.0 : 0.06, 1.6], 0, 'vent', 0);
              for (let k = 0; k < 6; k++) box(`StationTower_Louvre${t}${j}_${k}`, BF, [q[0] + sx * 0.04, q[1] + sy * 0.04], 12.5 + k * 0.25, [sx ? 0.08 : 0.95, sx ? 0.95 : 0.08, 0.05], 0, 'dressing', 0); }); });
          box('StationTower_Band', BF, [tx, ty], 12.0, [TW + 0.4, TW + 0.4, 0.3], 0, 'dressing', 0);
          for (let k = 0; k < 9; k++) [-1, 1].forEach(sg => { box(`StationTower_CorbelEW${k}${sg}`, BF, [tx + sg * (TW / 2 + 0.15), ty - TW / 2 + 0.25 + k * 0.49], top - 0.4, [0.3, 0.22, 0.4], 0, 'dressing', 0); box(`StationTower_CorbelNS${k}${sg}`, BF, [tx - TW / 2 + 0.25 + k * 0.49, ty + sg * (TW / 2 + 0.15)], top - 0.4, [0.22, 0.3, 0.4], 0, 'dressing', 0); });
          box('StationTower_Cornice', BF, [tx, ty], top, [TW + 0.8, TW + 0.8, 0.4], 0, 'dressing', 0); box('Snow_StationTowerCornice', SNS, [tx, ty], top + 0.4, [TW + 0.7, TW + 0.7, 0.05], 0, 'snow', 0);
          M('cone', 'StationTower_Spire', BF, [tx, ty, top + 0.4 + 2.6], [TW * 1.35, TW * 1.35, 5.2], 45, 'slate', 0, { sides: 4 });
          [[1, 0], [-1, 0]].forEach(([sx], k) => { box(`StationTower_Lucarne${k}`, BF, [tx + sx * 1.1, ty], top + 1.2, [0.7, 0.9, 1.0], 0, 'slate', 0); box(`StationTower_LucarneGlass${k}`, BF, [tx + sx * 1.47, ty], top + 1.35, [0.04, 0.5, 0.6], 0, 'window', 0); });
          cyl('StationTower_Finial', BF, [tx, ty], top + 5.6, 0.1, 1.4, 'iron', 0, 0, { sides: 6 }); ball('StationTower_FinialBall', BF, [tx, ty], top + 6.5, 0.28, 'gold', 0); icicleRow('StationTowerIce', 'Exterior/Icicles', [tx - TW / 2 - 0.4, ty - TW / 2 - 0.4], [tx + TW / 2 + 0.4, ty - TW / 2 - 0.4], top - 0.05, 0, 0.5);
          // the entrance porch under the tower (west): a pointed doorway with a hood mould, steps (5 risers of 0.18 m), lanterns, a name board
          [-1, 1].forEach(sg => { box(`Station_PorchJamb${sg > 0 ? 'S' : 'N'}`, BF, [X0 - 0.3, ty + sg * 1.35], Z0, [0.6, 0.7, 3.9], 0, 'dressing', 0, 0.4);
            box(`Station_EntranceDoor${sg > 0 ? 'S' : 'N'}`, BF, [X0 + WT + 0.5, ty + sg * 0.95], Z0 + 0.04, [0.96, 0.06, 2.84], 0, 'darkwood', 0, { movable: 'door', hinge: [X0 + WT, round(ty + sg * 1.0), Z0] }); });
          box('Station_PorchLintel', BF, [X0 - 0.3, ty], Z0 + 3.0, [0.6, 2.0, 0.9], 0, 'dressing', 0);
          addDeck({ id: 'StationPorch', name: 'Station porch', poly: [[X0 - 0.6, ty - 1.0], [X0, ty - 1.0], [X0, ty + 1.0], [X0 - 0.6, ty + 1.0]], floor: Z0 });
          addDeck({ id: 'StationSteps', name: 'Station steps', poly: [[X0 - 2.25, ty - 2.1], [X0 - 0.6, ty - 2.1], [X0 - 0.6, ty + 2.1], [X0 - 2.25, ty + 2.1]], slope: { from: [X0 - 2.25, ty], to: [X0 - 0.6, ty], h0: 0, h1: Z0 } });
          [-1, 1].forEach(sg => M('cube', `Station_HoodMould${sg > 0 ? 'S' : 'N'}`, BF, [X0 - 0.66, ty + sg * 0.6, Z0 + 3.5], [0.1, 1.5, 0.14], 90, 'marble', 0, { pitch: round(sg * 30) }));
          for (let k = 0; k < 5; k++) box(`Station_EntranceStep${k}`, BF, [X0 - 0.6 - 0.33 * (5 - k) + 0.165, ty], 0, [0.34, 4.2 + (5 - k) * 0.3, 0.18 * (k + 1)], 0, 'stone', 0);
          [-1, 1].forEach(sg => { const q = [X0 - 0.7, ty + sg * 2.4]; M('cube', `Station_EntranceLampArm${sg}`, BF, [q[0] - 0.15, q[1], Z0 + 2.9], [0.4, 0.05, 0.05], 0, 'iron', 0); box(`Station_EntranceLamp${sg}`, BF, [q[0] - 0.35, q[1]], Z0 + 2.5, [0.25, 0.25, 0.4], 0, 'lamp', 0);
            fireLights.push({ id: `GASLAMP_Entrance${sg}`, kind: 'fire', x: round(q[0] - 0.35), y: round(q[1]), z: round(Z0 + 2.7), level: 0, lumens: 500, radius: 6, color: '#ffc27a' }); });
          box('Station_NameBoard', BF, [X0 - 0.36, ty], Z0 + 4.05, [0.06, 3.6, 0.6], 0, 'paper', 0); box('Station_NameBoardFrame', BF, [X0 - 0.33, ty], Z0 + 3.98, [0.04, 3.8, 0.74], 0, 'darkwood', 0); }
        // the stationmaster's bay window (south wing, west face)
        box('Station_BayFloor', BF, [X0 - 0.85, BYC], 0, [1.7, 4.4, FL], 0, 'facade', 0); box('Station_BaySill', BF, [X0 - 1.6, BYC], FL, [0.2, 4.4, 0.6], 0, 'facade', 0, 0); box('Station_BayCeiling', BF, [X0 - 0.85, BYC], CEIL, [1.7, 4.4, GF - CEIL], 0, 'facade', 0);
        [BYC - 2.05, BYC + 2.05].forEach((y, k) => box(`Station_BaySide${k}`, BF, [X0 - 0.85, y], FL, [1.7, 0.3, GF - FL], 0, 'facade', 0));
        colliders.push({ a: [X0 - 1.6, BYC - 2], b: [X0 - 1.6, BYC + 2], r: 0.15, z0: 0, z1: GF }, { a: [X0 - 1.7, BYC - 2.05], b: [X0, BYC - 2.05], r: 0.15, z0: 0, z1: GF }, { a: [X0 - 1.7, BYC + 2.05], b: [X0, BYC + 2.05], r: 0.15, z0: 0, z1: GF });
        addDeck({ id: 'StationBay', name: 'Station bay window', poly: [[X0 - 1.5, BYC - 1.9], [X0, BYC - 1.9], [X0, BYC + 1.9], [X0 - 1.5, BYC + 1.9]], floor: FL }); box('Station_BayCornice', BF, [X0 - 0.85, BYC], GF, [1.9, 4.6, 0.3], 0, 'dressing', 0); M('cube', 'Station_BayRoof', BF, [X0 - 0.75, BYC, GF + 0.55], [1.9, 4.6, 0.12], 0, 'slate', 0, { pitch: 28 });
        [BYC - 1.5, BYC, BYC + 1.5].forEach((y, k) => { box(`Station_BayGlass${k}`, BF, [X0 - 1.72, y], Z0 + 0.6, [0.04, 1.3, 2.6], 0, 'window_glass', 0); box(`Station_BayMullion${k}`, BF, [X0 - 1.74, y + 0.68], Z0 + 0.5, [0.1, 0.14, 2.8], 0, 'dressing', 0); });
        // chimney stacks with oversailing caps and pots
        [[cxB + 2.2, 15.5], [cxB + 2.2, 34.5]].forEach((q, k) => { box(`Station_Chimney${k}`, BF, q, UF + 1.5, [0.9, 0.9, 4.0], 0, 'facade', 0); box(`Station_ChimneyCap${k}`, BF, q, UF + 5.3, [1.2, 1.2, 0.25], 0, 'dressing', 0);
          [-0.22, 0.22].forEach((d, j) => cyl(`Station_ChimneyPot${k}${j}`, BF, [q[0] + d, q[1]], UF + 5.55, 0.26, 0.6, 'terracotta', 0, 0, { sides: 8 })); });
        // poster boards and a fire-bucket board on the concourse wall
        [18.8, 28.2, 34.35].forEach((y, k) => { box(`Station_PosterFrame${k}`, BF, [X1 + 0.06, y], Z0 + 1.0, [0.06, 1.1, 1.5], 0, 'darkwood', 0); box(`Station_Poster${k}`, BF, [X1 + 0.1, y], Z0 + 1.08, [0.02, 0.95, 1.34], 0, 'paper', 0); });
        box('Station_BucketBoard', BF, [X1 + 0.06, 37.2], Z0 + 1.2, [0.06, 1.2, 0.25], 0, 'velvet', 0); [-0.4, 0, 0.4].forEach((d, k) => cyl(`Station_FireBucket${k}`, BF, [X1 + 0.25, 37.2 + d], Z0 + 0.95, 0.3, 0.32, 'velvet', 0, 0, { sides: 8 }));
        stationInterior({ X0, X1, Y0, Y1, Z0: FL, CEIL, WT, PT, cxB, tw: [169.4, 171.6] }); }
      // ----- the signal box at the north end: brick base with arched windows, a timber cab with windows on three sides, a lever frame,
      //       a hipped slate roof with deep eaves and a valance, a chimney, an outside stair with a landing -----
      { const x0 = 177.5, x1 = 181.5, y0 = -9.5, y1 = -4, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, d = y1 - y0;
        box('SignalBox_Base', FSB, [cx, cy], 0, [w, d, 3.5], 0, 'brick', 0); colliders.push({ a: [cx, y0 + 1.5], b: [cx, y1 - 1.5], r: 2.2, z0: 0, z1: 6.3 });
        [y0 + 1.2, cy, y1 - 1.2].forEach((y, k) => { box(`SignalBox_LockWin${k}`, FSB, [x1 + 0.03, y], 1.0, [0.06, 0.8, 1.3], 0, 'vent', 0); box(`SignalBox_LockArch${k}`, FSB, [x1 + 0.08, y], 2.3, [0.12, 1.0, 0.25], 0, 'dressing', 0); box(`SignalBox_LockSill${k}`, FSB, [x1 + 0.1, y], 0.9, [0.16, 1.0, 0.1], 0, 'dressing', 0); });
        box('SignalBox_Band', FSB, [cx, cy], 3.5, [w + 0.3, d + 0.3, 0.25], 0, 'dressing', 0);
        box('SignalBox_Cab', FSB, [cx, cy], 3.75, [w, d, 0.65], 0, 'wood', 0); box('SignalBox_CabTop', FSB, [cx, cy], 5.9, [w, d, 0.4], 0, 'wood', 0);
        [[x1 + 0.03, cy, 0.04, d - 0.3], [cx, y0 - 0.03, w - 0.3, 0.04], [cx, y1 + 0.03, w - 0.3, 0.04]].forEach(([x, y, sx, sy], k) => { box(`SignalBox_Window${k}`, FSB, [x, y], 4.4, [sx, sy, 1.5], 0, 'window_glass', 0);
          const n = Math.round(Math.max(sx, sy) / 0.47); for (let j = 0; j <= n; j++) { const t = -0.5 + j / n; box(`SignalBox_Glazing${k}_${j}`, FSB, [x + (sx > 0.1 ? t * sx : 0.02 * Math.sign(x - cx)), y + (sy > 0.1 ? t * sy : 0.02 * Math.sign(y - cy))], 4.4, [sx > 0.1 ? 0.05 : 0.06, sy > 0.1 ? 0.05 : 0.06, 1.5], 0, 'plaster', 0); } });
        for (let k = 0; k < 10; k++) box(`SignalBox_Lever${k}`, FSB, [x1 - 0.9, y0 + 0.8 + k * 0.42], 4.05, [0.05, 0.08, 1.0], 0, k % 4 === 0 ? 'machine' : k % 3 ? 'velvet' : 'iron', 0);
        box('SignalBox_Frame', FSB, [x1 - 0.9, cy], 3.8, [0.5, d - 0.8, 0.25], 0, 'iron', 0);
        box('SignalBox_Eaves', FSB, [cx, cy], 6.3, [w + 1.2, d + 1.2, 0.15], 0, 'darkwood', 0); M('cone', 'SignalBox_Roof', FSB, [cx, cy, 7.25], [(w + 1.2) * 1.42, (d + 1.2) * 1.42, 1.75], 45, 'slate', 0, { sides: 4 });
        M('cone', 'Snow_SignalBoxRoof', SNS, [cx, cy, 7.35], [(w + 1.0) * 1.42, (d + 1.0) * 1.42, 1.6], 45, 'snow', 0, { sides: 4 });
        for (let t = -(w + 1.2) / 2; t < (w + 1.2) / 2; t += 0.3) [-1, 1].forEach(sg => box(`SignalBox_Valance${sg}_${round(t)}`, FSB, [cx + t + 0.15, cy + sg * (d / 2 + 0.62)], 5.95, [0.22, 0.03, 0.35], 0, 'plaster', 0));
        box('SignalBox_Chimney', FSB, [x0 + 0.6, y0 + 0.7], 6.3, [0.6, 0.6, 2.4], 0, 'brick', 0);
        box('SignalBox_NameBoard', FSB, [cx, y1 + 0.62], 6.35, [2.4, 0.05, 0.4], 0, 'paper', 0);
        // the outside stair (west side, 13 risers of 0.27 m would be too steep for players; it is a service stair: 18 risers of 0.194 m)
        { const n = 18, rise = 3.5 / n, tread = 0.27, xs = x0 - 0.9; for (let k = 0; k < n; k++) box(`SignalBox_Step${k}`, FSB, [xs, y1 - 0.3 - k * tread], 0, [1.0, tread, (k + 1) * rise], 0, 'wood', 0);
          box('SignalBox_Landing', FSB, [xs, y1 - 0.3 - n * tread - 0.5], 0, [1.0, 1.0, 3.5], 0, 'wood', 0); [xs - 0.5, xs + 0.5].forEach((x, j) => M('cube', `SignalBox_StairRail${j}`, FSB, [x, y1 - 0.3 - n * tread / 2, 2.6], [0.05, Math.hypot(n * tread, 3.5), 0.05], 90, 'iron', 0, { pitch: round(-Math.atan2(3.5, n * tread) * 180 / Math.PI) })); } }
      // ----- the lamp room on platform 1's north end: a small brick hut with a lean-to roof -----
      { const s = P1.find(t => t.c[1] > 4) || P1[1], q = add(s.c, mul(s.n, pw / 2 - 1.2)), yw = s.yaw; box('LampRoom_Walls', FS, q, PH, [3.5, 2.0, 2.6], yw, 'brick', 0, 1.2); box('LampRoom_Door', FS, add(q, mul(s.n, -1.02)), PH, [0.9, 0.05, 2.0], yw, 'darkwood', 0);
        M('cube', 'LampRoom_Roof', FS, [q[0], q[1], PH + 2.8], [3.9, 2.6, 0.12], yw, 'slate', 0); box('Snow_LampRoomRoof', SNS, q, PH + 2.87, [3.6, 2.3, 0.05], yw, 'snow', 0); }
      // ----- the water tower (stone pier with a blind arch, a riveted iron tank with ribs and a walkway rail, a ladder) and the water crane -----
      { const x0 = 176, x1 = 180, y0 = 63, y1 = 67, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = 4;
        box('WaterTower_Pier', FWT, [cx, cy], 0, [w, w, 5.0], 0, 'facade', 0); colliders.push({ a: [cx, cy], b: [cx, cy], r: 2.3, z0: 0, z1: 7.8 });
        box('WaterTower_Arch', FWT, [x1 + 0.03, cy], 0, [0.06, 1.6, 3.4], 0, 'vent', 0); box('WaterTower_ArchHead', FWT, [x1 + 0.08, cy], 3.4, [0.14, 1.9, 0.4], 0, 'dressing', 0);
        for (let z = 0.2, q = 0; z < 4.8; z += 0.5, q++) [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy], k) => box(`WaterTower_Quoin${q}_${k}`, FWT, [cx + sx * (w / 2 - 0.2), cy + sy * (w / 2 - 0.2)], z, [q % 2 ? 0.5 : 0.62, q % 2 ? 0.62 : 0.5, 0.44], 0, 'dressing', 0));
        box('WaterTower_Cap', FWT, [cx, cy], 5.0, [w + 0.4, w + 0.4, 0.3], 0, 'dressing', 0);
        box('WaterTower_Tank', FWT, [cx, cy], 5.3, [w + 0.2, w + 0.2, 2.5], 0, 'iron', 0);
        for (let k = 0; k < 5; k++) [-1, 1].forEach(sg => { box(`WaterTower_RibX${k}${sg}`, FWT, [cx - w / 2 + 0.1 + k * (w / 4), cy + sg * (w / 2 + 0.13)], 5.3, [0.08, 0.06, 2.5], 0, 'metal', 0); box(`WaterTower_RibY${k}${sg}`, FWT, [cx + sg * (w / 2 + 0.13), cy - w / 2 + 0.1 + k * (w / 4)], 5.3, [0.06, 0.08, 2.5], 0, 'metal', 0); });
        [5.95, 6.65, 7.35].forEach((z, k) => box(`WaterTower_Band${k}`, FWT, [cx, cy], z, [w + 0.32, w + 0.32, 0.07], 0, 'metal', 0));
        box('WaterTower_Walkway', FWT, [cx, cy], 7.8, [w + 1.0, w + 1.0, 0.1], 0, 'iron', 0); box('Snow_WaterTower', SNS, [cx, cy], 7.9, [w + 0.1, w + 0.1, 0.05], 0, 'snow', 0);
        for (let t = -(w + 1) / 2; t <= (w + 1) / 2 + 0.01; t += 0.6) [-1, 1].forEach(sg => { cyl(`WaterTower_RailPost${sg}_${round(t)}`, FWT, [cx + t, cy + sg * (w + 1) / 2], 7.9, 0.04, 0.9, 'iron', 0, 0, { sides: 4 }); cyl(`WaterTower_RailPostB${sg}_${round(t)}`, FWT, [cx + sg * (w + 1) / 2, cy + t], 7.9, 0.04, 0.9, 'iron', 0, 0, { sides: 4 }); });
        [-1, 1].forEach(sg => { box(`WaterTower_RailTop${sg}`, FWT, [cx, cy + sg * (w + 1) / 2], 8.8, [w + 1, 0.05, 0.05], 0, 'iron', 0); box(`WaterTower_RailTopB${sg}`, FWT, [cx + sg * (w + 1) / 2, cy], 8.8, [0.05, w + 1, 0.05], 0, 'iron', 0); });
        [-0.25, 0.25].forEach((d, j) => box(`WaterTower_LadderRail${j}`, FWT, [x1 + 0.35, cy + d], 0, [0.05, 0.05, 8.8], 0, 'iron', 0)); for (let z = 0.4; z < 8.7; z += 0.4) box(`WaterTower_Rung${round(z)}`, FWT, [x1 + 0.35, cy], z, [0.04, 0.5, 0.04], 0, 'iron', 0);
        // the water crane at platform 1's south end: base, fluted column, swinging arm, a leather hose, a frost brazier beside it
        const q = [187.45, 62.8]; box('WaterCrane_Base', FWT, q, 0, [0.7, 0.7, 0.3], 0, 'iron', 0, 0.4); cyl('WaterCrane_Column', FWT, q, 0.3, 0.32, 3.1, 'iron', 0, 0, { sides: 10 }); cyl('WaterCrane_Cap', FWT, q, 3.4, 0.45, 0.2, 'iron', 0, 0, { sides: 8 });
        M('cube', 'WaterCrane_Arm', FWT, [q[0] + 1.05, q[1], 3.5], [2.2, 0.22, 0.22], 0, 'iron', 0); cyl('WaterCrane_Hose', FWT, [q[0] + 2.05, q[1]], 1.9, 0.22, 1.5, 'leather', 0, 0, { sides: 8 });
        cyl('WaterCrane_Brazier', FWT, [187.3, 60.3], 0, 0.5, 0.9, 'iron', 0, 0.3, { sides: 8 }); cyl('WaterCrane_BrazierFire', FWT, [187.3, 60.3], 0.9, 0.42, 0.12, 'fire', 0, 0, { sides: 8 });
        fireLights.push({ id: 'FIRE_Brazier', kind: 'fire', x: 187.3, y: 60.3, z: 1.3, level: 0, lumens: 900, radius: 7, color: '#ff8a3a' }); }
      // ----- the coal stage: a timber deck on posts, a coal heap, baskets, a small jib crane; a snow plough beside it -----
      { const x0 = 176, x1 = 182, y0 = 70, y1 = 75, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        box('CoalStage_Deck', FG, [cx, cy], 1.1, [x1 - x0, y1 - y0, 0.15], 0, 'wood', 0); colliders.push({ a: [x0 + 0.8, cy], b: [x1 - 0.8, cy], r: 2.6, z0: 0, z1: 1.25 });
        [[x0 + 0.2, y0 + 0.2], [x1 - 0.2, y0 + 0.2], [x0 + 0.2, y1 - 0.2], [x1 - 0.2, y1 - 0.2], [cx, y0 + 0.2], [cx, y1 - 0.2]].forEach((q, k) => box(`CoalStage_Post${k}`, FG, q, 0, [0.25, 0.25, 1.1], 0, 'darkwood', 0));
        [[cx - 1.2, cy, 2.6], [cx + 1.1, cy - 0.6, 2.0], [cx + 0.6, cy + 1.2, 1.6]].forEach(([x, y, d], k) => cone(`CoalStage_Heap${k}`, FG, [x, y], 1.25, d, d * 0.45, 'coal', 0, { sides: 7 }));
        [[x1 - 0.6, y0 + 0.7], [x1 - 0.6, y0 + 1.5], [x1 - 1.3, y0 + 0.7]].forEach((q, k) => cyl(`CoalStage_Basket${k}`, FG, q, 1.25, 0.5, 0.45, 'wood', 0, 0, { sides: 8, morph: true }));
        cyl('CoalStage_JibPost', FG, [x1 - 0.3, y1 - 0.3], 1.25, 0.18, 2.6, 'iron', 0, 0, { sides: 8 }); M('cube', 'CoalStage_Jib', FG, [x1 + 0.6, y1 - 0.3, 3.7], [2.0, 0.12, 0.12], 0, 'iron', 0, { pitch: 10 });
        box('Snow_CoalStage', SNS, [cx, cy], 1.25, [x1 - x0 - 0.4, y1 - y0 - 0.4, 0.04], 0, 'snow', 0);
        M('cone', 'SnowPlough_Wedge', FG, [x0 - 1.6, cy, 1.0], [2.4, 2.8, 2.0], 0, 'iron', 0, { sides: 3, pitch: 90 }); box('SnowPlough_Frame', FG, [x0 - 1.6, cy + 1.8], 0, [1.6, 2.4, 1.0], 0, 'chopper', 0, 1.0); }
      // ----- platform 2: a glazed timber waiting shelter with a bench, benches, a name board, a picket fence at the back -----
      { const s = P2[4], c = add(s.c, mul(s.n, -(pw2 / 2 - 1.1))), yaw = s.yaw;   // v6.7: south of the footbridge stairs
        box('Shelter_Floor', FS, c, PH, [6.5, 1.9, 0.08], yaw, 'wood', 0);
        [-3.1, -1.55, 0, 1.55, 3.1].forEach((t, k) => [-0.85, 0.85].forEach((o, j) => { const q = add(add(c, mul(s.u, t)), mul(s.n, o)); box(`Shelter_Post${k}${j}`, FS, q, PH, [0.12, 0.12, 2.5], yaw, 'darkwood', 0); }));
        box('Shelter_Back', FS, add(c, mul(s.n, -0.85)), PH, [6.3, 0.06, 2.5], yaw, 'window_glass', 0); [-1, 1].forEach(sg => box(`Shelter_End${sg}`, FS, add(c, mul(s.u, sg * 3.1)), PH, [0.06, 1.6, 2.5], yaw, 'window_glass', 0));
        box('Shelter_Dado', FS, add(c, mul(s.n, -0.85)), PH, [6.3, 0.1, 0.9], yaw, 'wood', 0); box('Shelter_Bench', FS, add(c, mul(s.n, -0.5)), PH + 0.45, [5.6, 0.45, 0.08], yaw, 'darkwood', 0);
        M('cube', 'Shelter_Roof', FS, [c[0], c[1], PH + 2.7], [7.0, 2.6, 0.12], yaw, 'slate', 0, { pitch: 0 }); box('Snow_ShelterRoof', SNS, c, PH + 2.78, [6.8, 2.4, 0.05], yaw, 'snow', 0);
        for (let t = -3.4; t < 3.5; t += 0.3) { const q = add(add(c, mul(s.u, t)), mul(s.n, 1.3)); box(`Shelter_Valance${round(t)}`, FS, q, PH + 2.3, [0.22, 0.03, 0.35], yaw, 'plaster', 0); }
        colliders.push({ a: add(c, mul(s.u, -3.2)), b: add(c, mul(s.u, 3.2)), r: 1.0, z0: PH, z1: PH + 2.6 });
        P2.forEach((s2, i) => { const f = add(s2.a, mul(s2.n, -(pw2 / 2 + 0.05))); if (i % 1 === 0) for (let t = 0; t < s2.L; t += 0.3) { const q = add(f, mul(s2.u, t)); box(`Platform2_Picket${i}_${round(t)}`, FS, q, PH, [0.06, 0.04, 1.0], s2.yaw, 'plaster', 0); }
          M('cube', `Platform2_FenceRail${i}`, FS, [f[0] + s2.u[0] * s2.L / 2, f[1] + s2.u[1] * s2.L / 2, PH + 0.75], [s2.L, 0.05, 0.08], s2.yaw, 'wood', 0); }); }
      // ----- gas lamps along both platforms (back edge), platform name boards, benches, barrows, churns, mail sacks -----
      P1.forEach((s, i) => { if (i % 4 === 1 && (s.c[1] < 11 || s.c[1] > 52)) lamp(`GasLampP1_${i}`, FS, add(s.c, mul(s.n, pw / 2 - 0.4)), PH); });
      [15, 22, 29, 36].forEach((y, k) => lamp(`GasLampConcourse_${k}`, FS, [176.4, y], PH, 3.1));
      P2.forEach((s, i) => { if (i % 4 === 1 && (s.c[1] < 28 || s.c[1] > 42)) lamp(`GasLampP2_${i}`, FS, add(s.c, mul(s.n, -(pw2 / 2 - 0.4))), PH); });
      [[P1[2], 1], [P1[P1.length - 3], 1], [P2[1], 1]].forEach(([s, side], k) => { const q = add(s.c, mul(s.n, side * (k < 2 ? pw / 2 - 0.6 : -(pw2 / 2 - 0.6))));
        [-0.9, 0.9].forEach((d, j) => cyl(`Station_SignPost${k}${j}`, FS, add(q, mul(s.u, d)), PH, 0.08, 2.2, 'iron', 0, 0, { sides: 6 })); box(`Station_SignBoard${k}`, FS, q, PH + 2.2, [2.2, 0.08, 0.55], s.yaw, 'paper', 0); box(`Station_SignBoardFrame${k}`, FS, q, PH + 2.15, [2.35, 0.1, 0.65], s.yaw, 'darkwood', 0); });
      const pAt = (k, o) => { const s = P1[Math.min(k, P1.length - 1)]; return add(s.c, mul(s.n, o)); };
      [6, 23, 27].forEach((k, j) => { const s = P1[k], q = pAt(k, 1.4); box(`Platform_Bench${j}`, FS, q, PH + 0.42, [2.0, 0.5, 0.08], s.yaw, 'darkwood', 0, 0, MORPH); box(`Platform_BenchBack${j}`, FS, add(q, mul(s.n, 0.25)), PH + 0.5, [2.0, 0.06, 0.55], s.yaw, 'darkwood', 0);
        [-0.85, 0.85].forEach((d, m2) => box(`Platform_BenchLeg${j}${m2}`, FS, add(q, mul(s.u, d)), PH, [0.08, 0.5, 0.42], s.yaw, 'iron', 0)); });
      [9, 21].forEach((k, j) => { const s = P1[k], q = pAt(k, 0.6); box(`Platform_Cart${j}`, FS, q, PH + 0.4, [1.8, 0.9, 0.12], s.yaw, 'wood', 0, 0, MORPH); [-0.7, 0.7].forEach((d, m2) => M('cylinder', `Platform_CartWheel${j}${m2}`, FS, [...add(q, mul(s.u, d)), PH + 0.25], [0.5, 0.5, 0.08], s.yaw + 90, 'iron', 0, { pitch: 90 }));
        box(`Platform_CartTrunk${j}`, FS, q, PH + 0.52, [0.9, 0.6, 0.45], s.yaw, 'leather', 0, 0, MORPH); });
      [0.4, 0.9, 1.4].forEach((o, j) => cyl(`Platform_MilkCan${j}`, FS, pAt(26, o), PH, 0.35, 0.65, 'steel', 0, 0.2, { sides: 10, morph: true }));
      [[4, 0.5], [4, 1.2], [5, 0.8]].forEach(([k, o], j) => box(`Platform_Crate${j}`, FS, pAt(k + 3, o), PH + (j === 2 ? 0.7 : 0), [0.7, 0.7, 0.7], 0, 'wood', 0, j === 2 ? 0 : 0.4, MORPH));
      [0, 1, 2].forEach(j => ball(`Platform_MailSack${j}`, FS, add(pAt(20, 0.9), [0.45 * j - 0.45, 0]), PH, 0.55, 'paper', 0, MORPH));
      // ----- the goods siding and goods shed: stone walls with buttresses, arched ends over the track (voussoirs), roundels in the gables,
      //       a slate roof with vents, a timber loading dock inside with a hand crane; two wagons on the siding; a buffer stop -----
      track(SITE.siding, 'Siding', () => 0);
      { const Lb = SITE.siding, e = Lb[Lb.length - 1]; box('Siding_BufferBeam', FG, [e[0], e[1] - 0.6], 0.3, [2.4, 0.4, 0.5], 0, 'velvet', 0); [-0.7, 0.7].forEach((d, j) => cyl(`Siding_Buffer${j}`, FG, [e[0] + d, e[1] - 0.3], 0.45, 0.25, 0.3, 'steel', 0, 0, { sides: 8 }));
        box('Siding_BufferStop', FG, [e[0], e[1] - 1.2], 0, [2.6, 0.8, 0.9], 0, 'darkwood', 0, 0.8); }
      { const x0 = 199.6, x1 = 207, y0 = 14, y1 = 36, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, H = 6, w = x1 - x0, tx = SITE.siding[SITE.siding.length - 1][0];
        [-1, 1].forEach(sg => { const x = sg < 0 ? x0 + 0.25 : x1 - 0.25; box(`GoodsShed_Wall${sg > 0 ? 'E' : 'W'}`, FG, [x, cy], 0, [0.5, y1 - y0, H], 0, 'facade', 0); colliders.push({ a: [x, y0], b: [x, y1], r: 0.25, z0: 0, z1: H });
          for (let y = y0 + 2.75; y < y1 - 1; y += 5.5) { box(`GoodsShed_Buttress${sg}_${round(y)}`, FG, [x + sg * 0.55, y], 0, [0.6, 0.9, 2.6], 0, 'facade', 0); box(`GoodsShed_ButtressUp${sg}_${round(y)}`, FG, [x + sg * 0.45, y], 2.6, [0.4, 0.7, 2.0], 0, 'facade', 0);
            M('cube', `GoodsShed_ButtressCap${sg}_${round(y)}`, FG, [x + sg * 0.62, y, 4.65], [0.5, 0.74, 0.14], 0, 'dressing', 0, { pitch: round(-sg * 30) }); } });
        box('GoodsShed_Cornice', FG, [cx, cy], H, [w + 0.4, y1 - y0 + 0.4, 0.3], 0, 'dressing', 0);
        [y0, y1].forEach((y, k) => { const sy = k ? 1 : -1, yy = y + sy * -0.25, aw = 3.8, ah = 4.6;
          [[x0, tx - aw / 2], [tx + aw / 2, x1]].forEach(([a, b], j) => { box(`GoodsShed_End${k}${j}`, FG, [(a + b) / 2, yy], 0, [b - a, 0.5, H], 0, 'facade', 0); colliders.push({ a: [a, yy], b: [b, yy], r: 0.25, z0: 0, z1: H }); });
          box(`GoodsShed_EndHead${k}`, FG, [tx, yy], ah, [aw, 0.5, H - ah], 0, 'facade', 0);
          for (let i = 0; i <= 8; i++) { const a = Math.PI * (1 - i / 8) * 0.8 + Math.PI * 0.1, px = tx + Math.cos(a) * (aw / 2 + 0.2), pz = ah - 0.4 + Math.sin(a) * 0.6; M('cube', `GoodsShed_Voussoir${k}_${i}`, FG, [px, y + sy * 0.05, pz], [0.36, 0.3, 0.6], 0, i === 4 ? 'marble' : 'dressing', 0, { pitch: round((a - Math.PI / 2) * 180 / Math.PI) }); }
          const gh = w / 2 * Math.tan(30 * Math.PI / 180); for (let k2 = 0; k2 < 6; k2++) { const zt = H + gh * (1 - k2 / 6) * 0.5, wd = w * (1 - k2 / 6); box(`GoodsShed_Gable${k}_${k2}`, FG, [cx, yy], H + gh * k2 / 6, [wd, 0.5, gh / 6 + 0.02], 0, 'facade', 0); }
          M('cylinder', `GoodsShed_Roundel${k}`, FG, [cx, y + sy * 0.05, H + 1.2], [0.9, 0.9, 0.12], 90, 'dressing', 0, { pitch: 90 }); M('cylinder', `GoodsShed_RoundelGlass${k}`, FG, [cx, y + sy * 0.1, H + 1.2], [0.66, 0.66, 0.04], 90, 'window', 0, { pitch: 90 }); });
        [-1, 1].forEach(sg => { const run = w / 2 + 0.5, th = 30; M('cube', `GoodsShed_Roof${sg > 0 ? 'E' : 'W'}`, FG, [cx + sg * run / 2, cy, H + run * Math.tan(th * Math.PI / 180) / 2], [run / Math.cos(th * Math.PI / 180) + 0.2, y1 - y0 + 0.6, 0.22], 0, 'slate', 0, { pitch: round(-sg * th) });
          M('cube', `Snow_GoodsShedRoof${sg > 0 ? 'E' : 'W'}`, SNS, [cx + sg * run / 2, cy, H + run * Math.tan(th * Math.PI / 180) / 2 + 0.15], [run / Math.cos(th * Math.PI / 180), y1 - y0 + 0.4, 0.05], 0, 'snow', 0, { pitch: round(-sg * th) });
          icicleRow(`GoodsShedIce${sg}`, 'Exterior/Icicles', [cx + sg * (run + 0.1), y0], [cx + sg * (run + 0.1), y1], H - 0.05, 0, 0.5); });
        [19, 25, 31].forEach((y, k) => { box(`GoodsShed_Vent${k}`, FG, [cx, y], H + w / 2 * Math.tan(30 * Math.PI / 180) - 0.1, [1.2, 1.6, 0.7], 0, 'slate', 0); });
        // the loading dock inside along the west wall, with a hand crane
        box('GoodsShed_Dock', FG, [x0 + 1.3, cy], 0, [1.6, y1 - y0 - 1.2, 1.1], 0, 'wood', 0); colliders.push({ a: [x0 + 1.3, y0 + 1], b: [x0 + 1.3, y1 - 1], r: 0.8, z0: 0, z1: 1.1 });
        cyl('GoodsShed_CranePost', FG, [x0 + 1.6, cy], 1.1, 0.3, 3.4, 'iron', 0, 0, { sides: 8 }); M('cube', 'GoodsShed_CraneJib', FG, [x0 + 2.8, cy, 4.2], [2.6, 0.16, 0.16], 0, 'iron', 0, { pitch: 8 }); cyl('GoodsShed_CraneHook', FG, [x0 + 3.9, cy], 2.6, 0.04, 1.4, 'iron', 0, 0, { sides: 4 });
        [[x0 + 1.0, y0 + 3], [x0 + 1.3, y0 + 4.2], [x0 + 1.0, y1 - 4]].forEach((q, k) => box(`GoodsShed_Crate${k}`, FG, q, 1.1, [0.8, 0.8, 0.7], 0, 'wood', 0, 0, MORPH));
        // the side door with a small canopy (east)
        box('GoodsShed_SideDoor', FG, [x1 + 0.03, cy], 0, [0.06, 2.4, 2.8], 0, 'darkwood', 0); M('cube', 'GoodsShed_SideCanopy', FG, [x1 + 0.6, cy, 3.2], [1.2, 3.0, 0.1], 0, 'slate', 0, { pitch: -15 }); }
      // two goods wagons in the shed: a covered van and an open wagon with coal
      [[30, 'van'], [19, 'open']].forEach(([y, kind], j) => { const x = SITE.siding[SITE.siding.length - 1][0], q = [x, y], z = 0.57;
        box(`Wagon${j}_Frame`, FG, q, z + 0.3, [2.3, 6.4, 0.25], 0, 'iron', 0); colliders.push({ a: [x, y - 2.8], b: [x, y + 2.8], r: 1.3, z0: 0, z1: 3.2 });
        [-2.1, 2.1].forEach((dy, k) => [-0.72, 0.72].forEach((dx, m2) => M('cylinder', `Wagon${j}_Wheel${k}${m2}`, FG, [x + dx, y + dy, z + 0.45], [0.9, 0.9, 0.12], 0, 'iron', 0, { pitch: 90 })));
        [-3.25, 3.25].forEach((dy, k) => [-0.75, 0.75].forEach((dx, m2) => M('cylinder', `Wagon${j}_Buffer${k}${m2}`, FG, [x + dx, y + dy, z + 0.55], [0.26, 0.26, 0.3], 90, 'steel', 0, { pitch: 90 })));
        if (kind === 'van') { box(`Wagon${j}_Body`, FG, q, z + 0.55, [2.5, 6.2, 2.3], 0, 'wagon', 0); M('cylinder', `Wagon${j}_Roof`, FG, [x, y, z + 2.85], [0.5, 2.6, 6.3], 90, 'rust', 0, { pitch: 90 });
          [-1, 1].forEach(sg => { box(`Wagon${j}_Door${sg}`, FG, [x + sg * 1.27, y], z + 0.7, [0.05, 1.8, 2.0], 0, 'wood', 0); for (let k = 0; k < 4; k++) box(`Wagon${j}_Strap${sg}${k}`, FG, [x + sg * 1.28, y - 2.6 + k * 1.75], z + 0.6, [0.04, 0.12, 2.2], 0, 'iron', 0); }); }
        else { [-1, 1].forEach(sg => { box(`Wagon${j}_Side${sg}`, FG, [x + sg * 1.18, y], z + 0.55, [0.14, 6.2, 1.1], 0, 'wood', 0); box(`Wagon${j}_End${sg}`, FG, [x, y + sg * 3.03], z + 0.55, [2.4, 0.14, 1.1], 0, 'wood', 0); });
          box(`Wagon${j}_Coal`, FG, q, z + 0.6, [2.2, 6.0, 0.9], 0, 'coal', 0); [-1.5, 0, 1.5].forEach((dy, k) => cone(`Wagon${j}_CoalHeap${k}`, FG, [x, y + dy], z + 1.5, 1.8, 0.45, 'coal', 0, { sides: 6 })); } });
      // the train at the platform, heading south: a steam locomotive, its tender, 3 passenger coaches
      let dHead = 0; for (let d = 0, best = 1e9; d < main.total; d += 0.5) { const q = main.at(d); if (Math.abs(q.p[1] - 57) < best) { best = Math.abs(q.p[1] - 57); dHead = d; } }
      const car = (dc, Lc, build2) => { const m = main.at(dc), z = bed.zAt(dc) + 0.57, yaw = Math.atan2(m.u[1], m.u[0]) * 180 / Math.PI; build2(m, z, yaw); colliders.push({ a: sub(m.p, mul(m.u, Lc / 2 - 1.4)), b: add(m.p, mul(m.u, Lc / 2 - 1.4)), r: 1.4, z0: z - 0.6, z1: z + 4 }); };
      const wheel = (name, q, z, yaw, dia, spokes, mat) => {
        M('cylinder', name, FT, [q[0], q[1], z + dia / 2], [dia, dia, 0.16], yaw + 90, mat || 'iron', 0, { pitch: 90 });
        M('cylinder', `${name}Hub`, FT, [q[0], q[1], z + dia / 2], [dia * 0.3, dia * 0.3, 0.22], yaw + 90, 'brass', 0, { pitch: 90 });
        for (let s2 = 0; s2 < spokes; s2++) M('cube', `${name}Spoke${s2}`, FT, [q[0], q[1], z + dia / 2], [dia * 0.92, 0.05, 0.05], yaw, 'iron', 0, { pitch: s2 * 180 / spokes });
      };
      car(dHead - 5.4, 10.6, (m, z, yaw) => {
        const P2 = (al, up, sd) => { const q = add(add(m.p, mul(m.u, al)), mul(perp(m.u), sd || 0)); return [q[0], q[1], z + up]; }, ax = aim([m.u[0], m.u[1], 0]);
        M('cube', 'Loco_Frame', FT, P2(0, 0.85), [10.4, 2.3, 0.3], yaw, 'iron', 0);
        M('cylinder', 'Loco_Boiler', FT, P2(1.2, 2.2), [1.8, 1.8, 6], ax.yaw, 'chopper', 0, { pitch: ax.pitch });
        [-0.8, 1.2, 3.2].forEach((al, k) => M('cylinder', `Loco_BoilerBand${k}`, FT, P2(al, 2.2), [1.88, 1.88, 0.12], ax.yaw, 'brass', 0, { pitch: ax.pitch }));
        M('cylinder', 'Loco_Smokebox', FT, P2(4.55, 2.2), [1.95, 1.95, 0.9], ax.yaw, 'iron', 0, { pitch: ax.pitch });
        M('cylinder', 'Loco_SmokeboxDoor', FT, P2(5.04, 2.2), [1.5, 1.5, 0.08], ax.yaw, 'metal', 0, { pitch: ax.pitch });
        M('cylinder', 'Loco_Headlight', FT, P2(5.15, 3.35), [0.45, 0.45, 0.35], ax.yaw, 'iron', 0, { pitch: ax.pitch });
        M('cylinder', 'Loco_HeadlightGlass', FT, P2(5.34, 3.35), [0.36, 0.36, 0.04], ax.yaw, 'lamp', 0, { pitch: ax.pitch });
        M('cylinder', 'Loco_Chimney', FT, P2(4.4, 3.55), [0.5, 0.5, 1.1], 0, 'iron', 0);
        M('cylinder', 'Loco_ChimneyCap', FT, P2(4.4, 4.15), [0.75, 0.75, 0.14], 0, 'iron', 0);
        M('sphere', 'Loco_Dome', FT, P2(1.6, 3.15), [0.8, 0.8, 0.6], 0, 'brass', 0);
        M('cube', 'Loco_SandBox', FT, P2(2.8, 3.2), [0.9, 0.7, 0.4], yaw, 'chopper', 0);
        M('cylinder', 'Loco_SafetyValve', FT, P2(-0.6, 3.3), [0.18, 0.18, 0.5], 0, 'brass', 0);
        M('cylinder', 'Loco_Whistle', FT, P2(-1.4, 3.45), [0.12, 0.12, 0.4], 0, 'brass', 0);
        [-1, 1].forEach(sg => { M('cylinder', `Loco_Cylinder${sg > 0 ? 'R' : 'L'}`, FT, P2(3.6, 1.1, sg * 1.05), [0.6, 0.6, 1.4], ax.yaw, 'iron', 0, { pitch: ax.pitch }); M('cube', `Loco_Rod${sg > 0 ? 'R' : 'L'}`, FT, P2(0.2, 0.95, sg * 1.02), [4.4, 0.08, 0.14], yaw, 'steel', 0); M('cube', `Loco_Running${sg > 0 ? 'R' : 'L'}`, FT, P2(1.2, 1.55, sg * 1.25), [7.4, 0.5, 0.06], yaw, 'iron', 0); });
        M('cone', 'Loco_Cowcatcher', FT, P2(5.4, 0.55), [1.6, 2.2, 0.9], yaw, 'iron', 0, { pitch: -90 });
        [-0.8, 0.8].forEach((sd, k) => M('cylinder', `Loco_Buffer${k}`, FT, P2(5.3, 1.0, sd), [0.3, 0.3, 0.4], ax.yaw, 'steel', 0, { pitch: ax.pitch }));
        M('cube', 'Loco_CabRoof', FT, P2(-3.5, 3.65), [3.2, 2.9, 0.15], yaw, 'chopper', 0);
        M('cube', 'Loco_CabFront', FT, P2(-1.95, 2.3), [0.12, 2.6, 2.7], yaw, 'chopper', 0);
        [-0.7, 0.7].forEach((sd, k) => M('cube', `Loco_CabWindow${k}`, FT, P2(-1.88, 2.9, sd), [0.04, 0.6, 0.6], yaw, 'window', 0));
        M('cube', 'Loco_CabBack', FT, P2(-5.0, 1.7), [0.12, 2.6, 1.4], yaw, 'chopper', 0);
        [-1, 1].forEach(sg => { M('cube', `Loco_CabSide${sg > 0 ? 'R' : 'L'}`, FT, P2(-3.5, 1.55, sg * 1.3), [3.0, 0.1, 1.1], yaw, 'chopper', 0); M('cube', `Loco_CabPost${sg > 0 ? 'R' : 'L'}`, FT, P2(-4.95, 2.65, sg * 1.3), [0.12, 0.12, 2.0], yaw, 'chopper', 0); });
        M('cube', 'Loco_Firebox', FT, P2(-2.3, 1.6), [0.6, 1.3, 1.0], yaw, 'iron', 0);
        M('cube', 'Loco_FireboxGlow', FT, P2(-2.62, 1.55), [0.05, 0.7, 0.45], yaw, 'fire', 0);
        M('cube', 'Snow_LocoCab', 'Exterior/Snow', P2(-3.5, 3.76), [3.0, 2.7, 0.07], yaw, 'snow', 0);
        [-1, 1].forEach(sg => [-1.6, 0, 1.6].forEach((al, k) => wheel(`Loco_Driver${k}${sg > 0 ? 'R' : 'L'}`, P2(al, 0, sg * 0.82), z - 0.57 + 0.45, yaw, 1.5, 8)));
        [-1, 1].forEach(sg => [3.6, 4.6].forEach((al, k) => wheel(`Loco_Pony${k}${sg > 0 ? 'R' : 'L'}`, P2(al, 0, sg * 0.82), z - 0.57 + 0.45, yaw, 0.8, 6)));
        const ch = P2(4.4, 4.3); sockets.push({ name: 'SteamEmitter', kind: 'steam', at: ch.map(round) });
        const sv = P2(-0.6, 3.6); sockets.push({ name: 'SteamEmitter_Valve', kind: 'steam', at: sv.map(round) });
        const fb = P2(-2.7, 1.55); fireLights.push({ id: 'FIRE_LOCO', kind: 'fire', x: round(fb[0]), y: round(fb[1]), z: round(fb[2]), level: 0, lumens: 900, radius: 5, color: '#ff7a2a' });
        sockets.push({ name: 'FireLight_Firebox', kind: 'fire', at: fb.map(round) });
      });
      car(dHead - 14, 6.4, (m, z, yaw) => {
        const P2 = (al, up, sd) => { const q = add(add(m.p, mul(m.u, al)), mul(perp(m.u), sd || 0)); return [q[0], q[1], z + up]; };
        M('cube', 'Tender_Body', FT, P2(0, 1.7), [6, 2.8, 2.2], yaw, 'chopper', 0); M('cube', 'Tender_Coal', FT, P2(0.6, 2.85), [4.4, 2.4, 0.3], yaw, 'coal', 0); M('cube', 'Snow_Tender', 'Exterior/Snow', P2(0.6, 3.05), [4.2, 2.2, 0.08], yaw, 'snow', 0);
        M('cylinder', 'Tender_WaterHatch', FT, P2(-2.2, 2.85), [0.8, 0.8, 0.2], 0, 'iron', 0);
        [-1, 1].forEach(sg => [-1.8, -0.8, 0.8, 1.8].forEach((al, k) => wheel(`Tender_Wheel${k}${sg > 0 ? 'R' : 'L'}`, P2(al, 0, sg * 0.82), z - 0.57 + 0.45, yaw, 0.95, 6)));
      });
      [dHead - 23, dHead - 34, dHead - 45].forEach((dc, j) => car(dc, 10.4, (m, z, yaw) => {
        const P2 = (al, up, sd) => { const q = add(add(m.p, mul(m.u, al)), mul(perp(m.u), sd || 0)); return [q[0], q[1], z + up]; }, ax = aim([m.u[0], m.u[1], 0]);
        M('cube', `Coach${j}_Body`, FT, P2(0, 2.0), [10, 2.8, 2.6], yaw, 'wagon', 0);
        M('cube', `Coach${j}_Underframe`, FT, P2(0, 0.6), [10, 2.4, 0.3], yaw, 'iron', 0);
        M('cylinder', `Coach${j}_Roof`, FT, P2(0, 3.3), [0.9, 2.9, 10.1], ax.yaw, 'rust', 0, { pitch: ax.pitch });
        M('cube', `Snow_Coach${j}`, 'Exterior/Snow', P2(0, 3.72), [9.8, 1.8, 0.08], yaw, 'snow', 0);
        [-1, 1].forEach(sg => { for (let k = 0; k < 6; k++) M('cube', `Coach${j}_Window${k}${sg > 0 ? 'R' : 'L'}`, FT, P2(-3.9 + k * 1.56, 2.35, sg * 1.42), [1.0, 0.04, 0.8], yaw, 'window', 0); [-4.6, 4.6].forEach((al, k) => M('cube', `Coach${j}_Door${k}${sg > 0 ? 'R' : 'L'}`, FT, P2(al, 1.9, sg * 1.42), [0.7, 0.05, 1.9], yaw, 'darkwood', 0)); M('cube', `Coach${j}_Step${sg > 0 ? 'R' : 'L'}`, FT, P2(0, 0.5, sg * 1.5), [9.4, 0.3, 0.06], yaw, 'iron', 0); });
        [-3.4, 3.4].forEach((al, b2) => { M('cube', `Coach${j}_Bogie${b2}`, FT, P2(al, 0.45, 0), [2.6, 2.0, 0.3], yaw, 'iron', 0); [-1, 1].forEach(sg => [-0.8, 0.8].forEach((d2, k) => wheel(`Coach${j}_Wheel${b2}${k}${sg > 0 ? 'R' : 'L'}`, P2(al + d2, 0, sg * 0.82), z - 0.57 + 0.45, yaw, 0.85, 6))); });
        M('cube', `Coach${j}_Gangway`, FT, P2(5.15, 2.0), [0.3, 1.4, 2.2], yaw, 'leather', 0);
        M('cube', `Coach${j}_Lamp`, FT, P2(0, 2.0, 1.45), [0.2, 0.06, 0.3], yaw, 'lamp', 0);
      }));
      // two semaphore signals beside the line, at the ends of the passing loop
      [SITE.railLoop[1], SITE.railLoop[SITE.railLoop.length - 2]].forEach((p, k) => {
        const q = add(p, [-3.2, 0]), z = gz(q);
        cyl(`Signal${k}_Post`, F3, q, z, 0.2, 5.2, 'iron', 0, 0.15);
        M('cube', `Signal${k}_Arm`, F3, [q[0], q[1] + 0.4, z + 4.8], [0.16, 0.9, 0.06], 0, 'velvet', 0, { pitch: 0 });
        box(`Signal${k}_Lamp`, F3, q, z + 4.4, [0.22, 0.22, 0.22], 0, 'lamp', 0);
        for (let r = 0; r < 8; r++) box(`Signal${k}_Rung${r}`, F3, add(q, [0.25, 0]), z + 0.5 + r * 0.55, [0.06, 0.4, 0.04], 0, 'iron', 0);
      });
    }
    SITE.fire.forEach((f, i) => sockets.push({ name: `FireLight_${i}`, kind: 'fire', at: [f.at[0], f.at[1], f.kind === 'post' ? 3.1 : (f.at[1] < 1 ? ZG + 2.95 : 3.15)] }));

    // ---------- decal spots for Unreal (no geometry): drag marks to the chains, scorch, puddles, snowy footprints ----------
    const decals = [];
    (def.chainSpots || []).forEach((c, i) => {
      if (c.room === 'OUT') return;
      const inward = { N: [0, 1], S: [0, -1], E: [-1, 0], W: [1, 0] }[c.wall], m = add(c.at, mul(inward, 2.2));
      decals.push({ kind: 'dragmarks', at: [...rp(m), round(floorAt(byId[c.room], c.at))], size: [4, 1.2], yaw: round(Math.atan2(inward[1], inward[0]) * 180 / Math.PI), level: lvOf(c.room) });
    });
    decals.push({ kind: 'scorch', at: [...SITE.campfire, 0], size: [4.5, 4.5], yaw: 0, level: 0 });
    campFx.forEach(({ c, z }) => decals.push({ kind: 'scorch', at: [...c, z], size: [3.6, 3.6], yaw: 0, level: 0 }));
    decals.push({ kind: 'scorch', at: [61.6, 23.6, ZB], size: [2.6, 2.6], yaw: 0, level: -1 });
    [[6, 6], [12, 6.6], [22, 6], [24.6, 14], [14, 22.6], [3.6, 14]].forEach(q => decals.push({ kind: 'puddle', at: [...q, ZU], size: [1.6, 1.1], yaw: (q[0] * 37) % 180, level: 1 }));
    decals.push({ kind: 'footprints', at: [48, 64, ZP], size: [8, 1.6], yaw: 90, level: 0 });
    decals.push({ kind: 'footprints', at: [48, 78, 0], size: [10, 1.6], yaw: 90, level: 0 });

    // columns: under the balcony and the outdoor stair wherever nothing solid stands below
    const columns = [];
    const solidBelow = (p, z) => sp.some(s => s !== undefined && s.kind !== 'stairs' && !s.open && s.top <= z + 0.3 && s.top >= z - 0.6 && inPoly(p, s.poly));
    sp.filter(s => s.columns).forEach(s => {
      const cand = [];
      if (s.kind === 'stairs') {
        for (let d = 3; d < s.L - 0.5; d += 3) [-1, 1].forEach(sg => cand.push(add(add(s.from, mul(s.u, d)), mul(s.n, sg * (s.width / 2 - 0.3)))));
      } else {
        edges(s.poly).forEach(([a, b]) => {
          const L = len(sub(b, a)); if (L < 1.5) return;
          const u = norm(sub(b, a)); let n = perp(u); if (!inPoly(add(lerp(a, b, 0.5), mul(n, 0.1)), s.poly)) n = mul(n, -1);
          for (let t = 0.6; t <= L - 0.6 + 1e-6; t += Math.max(3, (L - 1.2) / Math.ceil((L - 1.2) / 4.5))) cand.push(add(add(a, mul(u, t)), mul(n, 0.35)));
        });
      }
      cand.forEach(p => {
        const z = floorAt(s, p);
        if (z < 1 || solidBelow(p, z) || columns.some(q => len(sub(p, q.at)) < 2.5)) return;
        if (def.openings.some(o => len(sub(o.at, p)) < 1.6)) return;
        columns.push({ at: p, z });
      });
    });
    columns.forEach((c, i) => { cyl(`Column_${i}`, 'Columns', c.at, -0.2, 0.45, c.z - 0.2 + 0.2, 'beam', 0, 0.25); });

    // ---------- rugs (v6.7, the user's pick): wall to wall (about 90% of each floor), a runner down every passage, one square ring round the
    //            balcony; utility rooms, the pool, the vault, the cinema and the loggias stay bare; the stairs keep their velvet runners ----------
    const rugs = [];
    {
      const STY = { HALL: 'red', ENTRY: 'green', WP: 'red', EP: 'red', DISC: 'navy', KITCH: 'terra', UH: 'red', GALL: 'red', UWP: 'red', UEP: 'red', SEC: 'navy', COMMS: 'green', LNG: 'red', BC: 'jute', BWP: 'jute', BEP: 'jute' };
      const PAL = { red: ['rug', 'rug_navy'], navy: ['rug_navy', 'rug'], green: ['rug_green', 'rug_navy'], terra: ['rug_terra', 'rug_navy'], jute: ['rug_jute', 'rug_jute_dark'] };
      const BUILTIN = /Pillar|Column|Jamb|FireBack|_Fire$|Hearth|Overmantel|Stove|Counter|Hood|Fridge|Cabinet|Island|Locker|Fireplace|Mantel/;
      const stairsAll = sp.filter(s => s.kind === 'stairs'), ext = (a, b, d) => add(b, mul(norm(sub(b, a)), d));
      Object.keys(STY).forEach(id => { const s = byId[id]; if (!s) return; const lv = s.levels[0], fl = s.slope ? s.slope.h0 : s.floor, cuts = [];
        const wallD = p => { let d = 1e9; for (let k = 0; k < s.poly.length; k++) d = Math.min(d, segD(p, s.poly[k], s.poly[(k + 1) % s.poly.length])); return d; };
        stairsAll.forEach(st => { if (!st.levels.includes(lv)) return; cuts.push({ poly: st.poly, pad: 0.25 }); const path = st.path || [st.from, st.to], n = path.length;
          [[path[0], path[1]], [path[n - 1], path[n - 2]]].forEach(([e, nb]) => { const atDoor = wallD(e) < 0.5; if (!atDoor && !inPoly(e, s.poly)) return;
            if (!atDoor) { cuts.push({ a: e, b: ext(nb, e, 1.2), r: st.width / 2 + 0.25 }); return; }
            const f = ext(nb, e, 0.8), d = sub(f, e), q = mul(perp(norm(d)), st.width / 2 + 0.1); cuts.push({ poly: [add(add(e, mul(d, -0.6)), q), add(f, q), sub(f, q), sub(add(e, mul(d, -0.6)), q)] }); }); });
        (def.vents || []).filter(v => v.room === id).forEach(v => cuts.push({ c: v.at, r: 0.9 }));
        (def.chutes || []).forEach(c => { if (c.from.room === id) cuts.push({ c: c.from.at, r: 1.1 }); });
        meshes.forEach(m => { if (!BUILTIN.test(m.name) || m.level !== lv || m.size[2] < 0.3 || Math.abs(m.pos[2] - m.size[2] / 2 - fl) > 0.35 || !inPoly([m.pos[0], m.pos[1]], s.poly)) return;
          const a = (m.yaw || 0) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), hx = m.size[0] / 2 + 0.15, hy = m.size[1] / 2 + 0.15;
          cuts.push({ poly: [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]].map(([u, v]) => [m.pos[0] + u * c - v * sn, m.pos[1] + u * sn + v * c]) }); });
        const keep = s.slope ? (p => dot(sub(p, s.slope.from), s.slope.u) < -0.6) : undefined;   // a room with a sloped floor: the rug only on its flat part
        const pass = /^(WP|EP|UWP|UEP|BWP|BEP)$/.test(id), r = rugShape({ poly: s.poly, holes: s.holes }, { cuts, keep, mMin: pass ? 0.25 : 0.3, round: pass ? 0.8 : 1.2, simple: true }), [FLD] = PAL[STY[id]];
        // v6.7 (the user's pick, for Unreal): ONE piece per rug: its outline (holes round stairs and wells kept), 1 cm thick, in its main
        // colour, UVs 0-1 across the rug (uv: 'fit', bounds) so one rug texture covers it, no collision; the pattern comes from the material
        r.outline.forEach((g, k) => { const xs = g.poly.map(p => p[0]), ys = g.poly.map(p => p[1]);
          slabs.push({ id: 'RUG', part: `Rug_${id}_Rug${k}`, poly: g.holes.length ? keyhole(g.poly, g.holes) : g.poly, outer: g.poly, inner: g.holes, z0: fl, z1: fl + 0.01, mat: FLD, level: lv, rug: id,
            uv: 'fit', bounds: [round(Math.min(...xs)), round(Math.min(...ys)), round(Math.max(...xs)), round(Math.max(...ys))], collide: false }); });
        rugs.push({ id, cover: r.cover, area: r.area, margin: r.margin, floor: fl, level: lv, pieces: r.outline.length }); });
    }

    // 5. slabs: floors, ceilings, cinema tiers, pool water
    sp.forEach(s => {
      if (s.kind === 'stairs') return;
      const lv = s.levels[0];
      slabs.push({ id: s.id, part: 'Floor', poly: s.poly, holes: s.holes, z0: s.floor - (s.basin ? 0.4 : 0.2), z1: s.floor, level: lv,
        mat: s.kind === 'room' ? 'floor_' + s.id : s.basin ? 'tile' : s.id === 'UH' ? 'gallery' : s.id === 'TER' ? 'terrace' : s.id === 'ENTRY' ? 'stone' : 'lobby' });
      if (!s.open && s.ceil !== 'none') slabs.push({ id: s.id, part: 'Ceiling', poly: s.ceilPoly || s.poly, holes: s.ceilHoles, z0: s.top, z1: s.top + 0.1, mat: s.ceilMat || 'ceiling', level: s.levels[s.levels.length - 1], ceiling: true });
    });
    const clipConvex = (poly, clip) => {
      const c = centroid(clip);
      edges(clip).forEach(([a, b]) => { let n = perp(norm(sub(b, a))); if (dot(sub(c, a), n) > 0) n = mul(n, -1); poly = poly.length ? clipHalf(poly, n, dot(a, n)) : poly; });
      return poly;
    };
    sp.filter(s => s.slope).forEach(s => {
      const { from, u, n, L, h0, h1, steps, curve, half } = s.slope;
      const arc = d => { const out = []; for (let t = -half - 20; t <= half + 20.01; t += 1) out.push(add(add(from, mul(n, t)), mul(u, d - curve * (t / half) ** 2))); return out; };   // wide enough to reach the bay
      for (let k = 0; k <= steps; k++) {
        const top = k < steps ? h0 + (h1 - h0) * (k + 0.5) / steps : h1;
        const far = k < steps ? arc(L * (k + 1) / steps) : arc(L + 30);
        // each tier is a straight band (convex); the Cinema's outline is NOT convex (the canted bay), so clip the room's outline by the band,
        // not the band by the room (that cut away the north-west corner where the machine stands, leaving a hole down to the basement)
        const poly = clean(clipConvex(s.poly, arc(L * k / steps).concat(far.reverse())), 0.01, 0.05);
        if (poly.length > 2 && area(poly) > 0.2) slabs.push({ id: s.id, part: k < steps ? `Tier${k}` : 'Platform', poly, z0: Math.min(h0, h1, 0) - 0.2, z1: round(top), mat: s.slope.mat || 'velvet', level: s.levels[0] });
      }
    });
    (SITE.pathFillets || []).forEach((poly, i) => slabs.push({ id: 'PATH', part: `Fillet${i}`, poly, z0: 0, z1: 0.06, mat: 'path', level: 0 }));   // curved path joins
    (SITE.roundSlabs || []).forEach(s => slabs.push({ id: 'PATH', part: s.part, poly: s.poly.map(rp), z0: 0, z1: s.z1, mat: 'path', level: 0 }));   // v6.5: rounded garden gravel
    // (v6.7: the pool is empty, no solid water slab; layout.json `pool` gives the basin and the water level for real water in Unreal)
    // strips (rectangles) cover a slab minus its holes: used by Unreal when Geometry Script is off
    slabs.forEach(sl => {
      if (!sl.holes || !sl.holes.length) { sl.strips = strips(sl.poly, 0.5); return; }
      const ys = sl.poly.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), out = [];
      for (let y = y0; y < y1 - 1e-6; y += 0.5) {
        const yb = Math.min(y + 0.5, y1), ym = (y + yb) / 2, cuts = sl.holes.flatMap(h => scan(h, ym)).sort((a, b) => a[0] - b[0]);
        scan(sl.poly, ym).forEach(([a, b]) => { let x = a; cuts.forEach(([c0, c1]) => { if (c1 <= x || c0 >= b) return; if (c0 > x + 0.01) out.push([round(x), round(y), round(c0), round(yb)]); x = Math.max(x, c1); }); if (b > x + 0.01) out.push([round(x), round(y), round(b), round(yb)]); });
      }
      sl.strips = out;
    });

    // 6. lights (rooms start dark in the game; these are for the draft view)
    const lights = sp.filter(s => walkable(s) && s.kind !== 'stairs' && !s.open).map(s => {
      const c = s.c || centroid(s.poly), a = area(s.poly);
      return { id: s.id, x: round(c[0]), y: round(c[1]), z: round(s.top - 0.5), level: s.levels[0], lumens: Math.round(Math.min(20000, Math.max(1200, a * 45))), radius: round(Math.sqrt(a) * 1.4 + 4), color: s.id === 'REACT' ? '#9fe3ff' : '#ffd9a0' };
    });
    lights.push({ id: 'FIRE', x: SITE.campfire[0], y: SITE.campfire[1], z: 1.5, level: 0, lumens: 6000, radius: 16, color: '#ff9a4a' });
    campFx.forEach(({ k, c, z }) => lights.push({ id: `FIRE${k}`, x: c[0], y: c[1], z: round(z + 1.5), level: 0, lumens: 5000, radius: 14, color: '#ff9a4a' }));
    lights.push(...sconceLights);   // sconces: small lights that switch with their room (dark at start)
    lights.push(...candleLights);   // v6.5: one small flickering light per floor candle stand (no shadows)
    lights.push(...fireLights, ...beaconLights);   // fire lamps outside (flicker) and the helipad beacons (pulse)

    // stairs that start on a room floor join that room; outdoor stairs that reach the ground join the yard
    sp.filter(s => s.inRoom && Math.min(Math.abs(s.h0 - s.room.floor), Math.abs(s.h1 - s.room.floor)) < 0.05).forEach(s => link(s.id, s.inRoom));
    sp.filter(s => s.outdoor && Math.min(Math.abs(s.h0), Math.abs(s.h1)) < 0.05).forEach(s => link(s.id, 'OUT'));
    sp.filter(s => s.basinStep).forEach(s => link(s.id, s.openTo));   // pool steps come up onto the deck

    // 7. checks
    // stairs: at most 31 degrees (slope 0.6), risers 0.18-0.20 m, so the camera and CharacterMovement climb smoothly
    sp.filter(s => s.kind === 'stairs').forEach(s => {
      if (Math.abs(s.h1 - s.h0) / s.L > 0.6 + 1e-9) errors.push(`${s.name} is too steep (over 31°): ${(Math.abs(s.h1 - s.h0) / s.L).toFixed(2)}`);
      if (s.riser && (s.riser < 0.18 - 1e-6 || s.riser > 0.2 + 1e-6)) errors.push(`${s.name}: risers ${s.riser.toFixed(3)} m, must be 0.18-0.20 m`);
    });
    // windows sit in the wall of a room or hall (a real hole with wall above and below; no floating glass beside stairs or open areas)
    windows.forEach(w => {
      const above = pieces.some(p => p.type === 'wall' && p.z0 <= w.z1 + 0.05 && p.z1 > w.z1 + 0.3 && segD(w.at, p.p0, p.p1) < T / 2 + 0.05);
      const room = spaceAt(add(w.at, mul(w.n, -0.6)), w.level === 0 ? ZG : ZU);
      if (!above || !room || room.kind === 'stairs') errors.push(`window at (${rp(w.at)}) on level ${w.level} is not in a room wall`);
    });
    // cables run along walls: they cross a wall only at a door, gap or window opening
    cables.forEach(c => {
      const L3 = Math.hypot(c.b[0] - c.a[0], c.b[1] - c.a[1], c.b[2] - c.a[2]), n = Math.max(1, Math.ceil(L3 / 0.25));
      for (let k = 0; k <= n; k++) {
        const t = k / n, p = [c.a[0] + (c.b[0] - c.a[0]) * t, c.a[1] + (c.b[1] - c.a[1]) * t], z = c.a[2] + (c.b[2] - c.a[2]) * t;
        const hit = pieces.some(w => w.type === 'wall' && !w.basin && z >= w.z0 && z <= w.z1 && segD(p, w.p0, w.p1) < T / 2 - 0.02);
        if (hit && !def.openings.some(o => len(sub(o.at, p)) < (o.w || 3.2) / 2 + 0.3)) { errors.push(`cable "${c.route}" passes through a wall at (${rp(p)}, ${round(z)})`); break; }
      }
    });
    // under-stair alcoves: every up flight has some, each with at least 2.4 m of headroom
    sp.filter(s => s.alcove).forEach(s => { const a = alcoves.filter(x => x.stair === s.id); if (!a.length) errors.push(`${s.name} has no walk-in alcove`); a.forEach(x => { if (x.headroom < 2.4) errors.push(`${s.name}: alcove headroom ${x.headroom} m is under 2.4 m`); }); });
    // the pool basin is deep (1.7 m of water) and can be left by its steps
    { const b = sp.find(s => s.basin); if (b && Math.abs(ZU - 0.2 - b.floor - POOL_DEPTH) > 0.01) errors.push('pool water is not 1.7 m deep'); }
    const seen = new Set(['ENTRY']), q = ['ENTRY'];
    while (q.length) adj[q.shift()].forEach(n => { if (!seen.has(n)) { seen.add(n); q.push(n); } });
    sp.filter(walkable).forEach(s => { if (!seen.has(s.id)) errors.push(`${s.name} cannot be reached from the entry passage`); });
    if (!seen.has('OUT')) errors.push('the outside cannot be reached');
    sp.filter(s => s.kind === 'room').forEach(s => { if (!doorCount[s.id]) errors.push(`${s.name} has no door`); });
    // machines: one per room that has one (10 incl. outside), none on the terrace, each inside its room
    const mRooms = (def.machines || []).map(m => m.room);
    const needM = sp.filter(s => s.kind === 'room' && s.machine !== false).map(s => s.id).concat(['OUT']);
    sp.filter(s => s.machine === false).forEach(s => { if (mRooms.includes(s.id)) errors.push(`${s.name} is marked as having no machine but has one`); });
    needM.forEach(id => { const n = mRooms.filter(r => r === id).length; if (n !== 1) errors.push(`${id} must have exactly 1 machine, has ${n}`); });
    if (mRooms.length !== 10) errors.push(`there must be 10 machines, found ${mRooms.length}`);
    if (mRooms.includes('TER')) errors.push('the terrace must have no machine');
    (def.machines || []).forEach(m => { if (m.room !== 'OUT' && !inside(byId[m.room], m.at)) errors.push(`machine for ${m.room} is outside its room`); if (m.room === 'OUT' && !yardOk(m.at)) errors.push('outside machine is not in the open'); });
    // terrace: exactly 2 stairs up, far apart
    const up = sp.filter(s => s.kind === 'stairs' && adj.TER && adj.TER.has(s.id));
    if (up.length !== 2) errors.push(`terrace needs 2 separate entrances, has ${up.length}`);
    else if (len(sub(up[0].from, up[1].from)) < 15) errors.push('the two terrace entrances are too close');
    // chain spots: exactly 9, each where a player can stand, none on the terrace
    const cs = def.chainSpots || [];
    if (cs.length !== 9) errors.push(`there must be 9 chain spots, found ${cs.length}`);
    cs.forEach(c => {
      if (c.room === 'OUT') { if (!yardOk(c.at)) errors.push(`chain spot at (${c.at}) is not in the open`); return; }
      if (!byId[c.room] || !inside(byId[c.room], c.at)) errors.push(`chain spot at (${c.at}) is not inside ${c.room}`);
      else if (byId[c.room].levels[0] === 2) errors.push('a chain spot is on the terrace');
    });
    (def.chutes || []).forEach(c => {
      if (!inside(byId[c.from.room], c.from.at)) errors.push(`${c.name}: hatch is not inside ${c.from.room}`);
      if (!inside(byId[c.to.room], c.to.land)) errors.push(`${c.name}: landing is not inside ${c.to.room}`);
    });
    // cinema: no door on the screen wall (east, x = 28); one door at ground level and one at basement level
    (doorsOf.CIN || []).forEach(o => { if (Math.abs(o.at[0] - 28) < 0.05) errors.push('cinema door on the screen wall'); });
    if (!(doorsOf.CIN || []).some(o => o.level === 0) || !(doorsOf.CIN || []).some(o => o.level === -1)) errors.push('cinema needs one door at ground level and one at basement level');
    // nothing floats: every upper floor point has something solid below, a wall nearby, or a column nearby
    const supportPts = columns.map(c => c.at);
    sp.filter(s => !s.inRoom && s.kind !== 'stairs' && s.levels[0] >= 1).forEach(s => {
      const xs = s.poly.map(p => p[0]), ys = s.poly.map(p => p[1]);
      for (let y = Math.min(...ys) + 1; y < Math.max(...ys); y += 2) for (let x = Math.min(...xs) + 1; x < Math.max(...xs); x += 2) {
        const p = [x, y]; if (!inPoly(p, s.poly)) continue;
        const below = sp.some(b => b !== s && !b.inRoom && b.levels.some(l => l < s.levels[0]) && b.kind !== 'stairs' && inPoly(p, b.poly));
        const nearCol = supportPts.some(c => len(sub(c, p)) < 5);
        const nearWall = pieces.some(w => w.type === 'wall' && w.z1 >= s.floor - 0.3 && w.z0 <= s.floor && segD(p, w.p0, w.p1) < 4);
        if (!below && !nearCol && !nearWall) { errors.push(`${s.name} floats at (${x}, ${y})`); return; }
      }
    });

    // cutaway levels (v6.1): every part inside the house belongs to the level its height sits in (a two-level room's props and long stair flights
    // no longer all count as the lower level), so the 3D view's "show levels" cut and Unreal's level instances split them correctly.
    // Steps go by their tread, everything else by its bottom. Outside and facade parts keep their level.
    const levelAt = z => (LEVELS.slice().reverse().find(Lv => z >= Lv.band[0] - 1e-6) || LEVELS[0]).id;
    meshes.forEach(m => {
      if (/^(Exterior|Outside)/.test(m.folder)) return;
      const z = /^Stairs/.test(m.folder) ? m.pos[2] + m.size[2] / 2 - 0.05 : m.pos[2] - m.size[2] / 2 + 0.05;
      m.level = levelAt(z);
    });
    slabs.forEach(sl => { if (/^Tier|^Platform/.test(sl.part)) sl.level = levelAt(sl.z1 - 0.05); });

    const allX = sp.flatMap(s => s.poly.map(p => p[0])), allY = sp.flatMap(s => s.poly.map(p => p[1]));
    const bounds = { x0: Math.floor(Math.min(...allX)) - 1, y0: Math.floor(Math.min(...allY)) - 1, x1: Math.ceil(Math.max(...allX)) + 1, y1: Math.ceil(Math.max(...allY)) + 1 };
    // v6.7: what a player passes through is not a part (nor is snow, ice or tree foliage: the user adds those in Unreal). Water, fire, flames and steam become effect spots (layout.json `effects`) for real
    // water and Niagara in Unreal; the pool's floats and lane ropes (nothing to float on now) and icicles hanging at body height go
    const effects = [];
    { const keep = [], kindOf = m => {
        if (/^Pool_(Float|LaneRope|Steam)/.test(m.name)) return 'drop';   // (the pool is empty: no floats, ropes or steam)
        // valley forest: no canopy cones (foliage.forest holds every tree); no bare branch lower than 2.2 m, where you would walk into it
        if (/^Valley\/Forest/.test(m.folder) && (/^Fir_\d+_C\d/.test(m.name) || (/Branch/.test(m.name) && m.pos[2] - m.size[2] / 2 - terrainHeight(m.pos[0], m.pos[1]) < 2.2))) return 'drop';
        // the user's pick: no snow or ice in the model (snow on everything, on stones and trees, icicles) and no tree canopies (trunks stay,
        // foliage.trees keeps every tree's spot): Unreal adds snow, ice and foliage with its own materials and foliage tools
        if (m.mat === 'snow' || m.folder === 'Exterior/Icicles' || m.folder === 'Outside/TreeCanopies') return 'drop';
        if (m.mat === 'steam' || /^Pool_Steam/.test(m.name)) return 'steam';
        if (m.mat === 'water') return /Jet/.test(m.name) ? 'jet' : 'water';
        if (m.mat === 'fire' && !/Lantern/.test(m.name)) return /CandleFlame/.test(m.name) ? 'candle' : /Flame/.test(m.name) ? 'flame' : 'fire';
        if (m.mat === 'lamp' && /Flame/.test(m.name)) return /CandleFlame/.test(m.name) ? 'candle' : 'flame';
        if (m.folder === 'Exterior/Icicles') { const p = [m.pos[0], m.pos[1]], tip = m.pos[2] - m.size[2] / 2, s = spaceAt(p, tip), f = s ? floorAt(s, p) : -1e9; if (s && f <= tip && tip - f < 2.2) return 'drop'; }   // the floor right under its tip
        return null; };
      meshes.forEach(m => { const k = kindOf(m); if (!k) { keep.push(m); return; } if (k !== 'drop') effects.push({ kind: k, name: m.name, at: m.pos.slice(), size: m.size.slice(), level: m.level }); });
      // lanterns made of 'fire' are lantern glass (their lights stay); thin cables have no collision
      keep.forEach(m => { if (m.mat === 'fire') m.mat = 'lantern_glass'; if (/^CableWire_/.test(m.name)) m.collide = false; });
      meshes.length = 0; keep.forEach(m => meshes.push(m));
      for (let i = slabs.length - 1; i >= 0; i--) if (slabs[i].mat === 'snow') slabs.splice(i, 1); }   // the snow strips on the platforms
    // v6.5 mounds: the house (and outdoor steps and trenches), and everything that stands on the ground outside, stay flat
    MOUND.src = { house: sp.filter(s => s.levels.some(l => l <= 0)).map(s => s.poly),
      parts: meshes.filter(m => (/^Outside\//.test(m.folder) && !/^Outside\/(Grass|Trees|TreeCanopies|Pines|Mountains|Railway)/.test(m.folder) || m.folder === 'Props/OUT' || m.folder === 'Swap/Statues' && m.level === 0) && m.pos[2] - m.size[2] / 2 < 0.4)
        .map(m => [m.pos[0], m.pos[1], Math.hypot(m.size[0], m.size[1]) / 2 + 1.2]) };
    MOUND.grid = null;
    return { spaces: sp, byId, pieces, plan, frames, meshes, slabs, lights, columns, switches, poolWater: POOL_BASIN, pathStrips, windows, exterior, skipped, pillars: PILLARS, voidPoly: VOID, cables, alcoves, decals, sockets, paintSpots, paintings, wallItems, blindInner, railJoints, railBed: railBed(), wallPiers, windowHoles, arches, colliders, decks, rugs, effects, errors, warnings, doorCount, doorsOf, adj, spaceAt, floorAt, yardOk, materials: MATERIALS, bounds, levels: LEVELS, site: SITE };
  }

  // ============================================================
  //  TERRAIN: flat valley floor, snowy mountains around (same idea as v7)
  // ============================================================
  const TERRAIN = { center: SITE.mountains.c, valley: [SITE.mountains.rx, SITE.mountains.ry], size: 4000, floor: -0.03, foothills: 6, seed: 11 };
  const hash2 = (ix, iy, sd) => { let h = (ix * 374761393 + iy * 668265263 + sd * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const smooth = t => t * t * (3 - 2 * t);
  const vnoise = (x, y, sd) => {
    const ix = Math.floor(x), iy = Math.floor(y), fx = smooth(x - ix), fy = smooth(y - iy);
    const a = hash2(ix, iy, sd), b = hash2(ix + 1, iy, sd), c = hash2(ix, iy + 1, sd), d = hash2(ix + 1, iy + 1, sd);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
  const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // ridge noise with rounded crests (a parabola, not a crease) and few fine octaves: broad alpine ridges, no needle peaks (0 .. about 1)
  const ridged = (x, y, sd) => { let v = 0, amp = 0.6, f = 1; for (let o = 0; o < 4; o++) { const t = vnoise(x * f, y * f, sd + o) * 2 - 1, n = 1 - t * t; v += amp * n * n; amp *= 0.42; f *= 1.9; } return v; };
  // how tall the mountains get at a distance beyond the valley edge: small close by, big far away
  const mountainAmp = out => 12 + 390 * sstep(120, 1500, out);
  // height at a world point: flat valley floor (not deep), low foothills, then the ring of peaks
  function rawTerrain(x, y) {
    const Tt = TERRAIN, dx = (x - Tt.center[0]) / Tt.valley[0], dy = (y - Tt.center[1]) / Tt.valley[1], d = Math.hypot(dx, dy);
    // gentle rolling ground outside the flat grounds (0 at the grounds' edge, up to about 7 m further out)
    const f = SITE.flat, gx = Math.max(f.x0 - x, 0, x - f.x1), gy = Math.max(f.y0 - y, 0, y - f.y1), roll = vnoise(x / 55, y / 55, Tt.seed + 7) * 7 * sstep(0, 45, Math.hypot(gx, gy));
    if (d <= 1) return Tt.floor + roll;
    const out = (d - 1) * (Tt.valley[0] + Tt.valley[1]) / 2;
    let h = Tt.floor + roll + sstep(0, 80, out) * Tt.foothills + vnoise(x / 60, y / 60, Tt.seed) * 8 * sstep(0, 60, out);
    // peaks blend by their highest value plus a little of the rest, so ridges join without piling up
    let top = 0, rest = 0;
    SITE.peaks.forEach(p => { const r2 = (x - p.at[0]) ** 2 + (y - p.at[1]) ** 2, v = p.h * Math.exp(-r2 / (2 * p.r * p.r)); rest += v; top = Math.max(top, v); });
    h += (top + (rest - top) * 0.2 + top * 0.15 * (ridged(x / 70, y / 70, Tt.seed + 9) - 0.45)) * sstep(0, 90, out);   // a little rocky detail on the near peaks
    // mountains all across the land beyond the valley: ridged ranges, bigger the further out
    const sc = 240 + out * 0.15;   // wide ridges
    h += ridged(x / sc, y / sc, Tt.seed + 20) * mountainAmp(out) * sstep(20, 160, out);
    return h + (vnoise(x / 40, y / 40, Tt.seed + 3) - 0.5) * 5 * sstep(40, 160, out);
  }
  // how icy the ground is at a point (0 rock .. 1 ice): from the nearest peak's ice and the height
  function iceAt(x, y, h) {
    const Tt = TERRAIN, d = Math.hypot((x - Tt.center[0]) / Tt.valley[0], (y - Tt.center[1]) / Tt.valley[1]);
    const out = Math.max(0, (d - 1) * (Tt.valley[0] + Tt.valley[1]) / 2), amp = mountainAmp(out);
    // high parts of the big far ranges are icy; mid ranges get patchy snow; the low near ones stay mostly rock
    let best = amp > 120 ? sstep(amp * 0.55, amp * 0.85, h) : amp > 70 ? 0.5 * sstep(amp * 0.6, amp * 0.9, h) : 0;
    SITE.peaks.forEach(p => { const r = Math.hypot(x - p.at[0], y - p.at[1]); if (r < p.r * 1.4) best = Math.max(best, p.ice * sstep(p.h * 0.45, p.h * 0.75, h)); });
    return best;
  }

  // the railway tunnels: where the line comes out of the mountain at each end (the first point, from each end, where the ground is low enough)
  // u points from the tunnel towards the grounds
  // the railway bed (v6 fix): ONE smooth height line along the through track between the two tunnel mouths, so ballast, sleepers, rails and
  // the train sit on a continuous grade instead of stepping with the ground. Ground heights along the line are smoothed (31 m), the bed is
  // level (0) beside the platform, and no stretch is steeper than 2%. The ground is then cut and filled to the bed within 3.5 m of the line,
  // blending back to the natural ground by 12 m, so it never pokes through the track.
  let BED = null;
  function railBed() {
    if (BED) return BED;
    const tr = SITE.railway, tps = tunnelPortals();
    const iA = tps[0] ? Math.max(0, tps[0].i - 1) : 0, iB = tps[1] ? Math.min(tr.length - 1, tps[1].i + 1) : tr.length - 1;
    const L = tr.slice(iA, iB + 1), cum = [0]; for (let i = 1; i < L.length; i++) cum.push(cum[i - 1] + len(sub(L[i], L[i - 1])));
    const total = cum[cum.length - 1], step = 1, n = Math.ceil(total / step);
    const at = d => { d = Math.max(0, Math.min(total, d)); let i = 0; while (i < cum.length - 2 && cum[i + 1] < d) i++; const u = norm(sub(L[i + 1], L[i])); return { p: add(L[i], mul(u, d - cum[i])), u }; };
    const PL = (SITE.platform && SITE.platform.line) || [];
    const nearPlat = p => PL.slice(0, -1).some((a, i) => segD(p, a, PL[i + 1]) < 8);
    const raw = [], lock = [];
    for (let k = 0; k <= n; k++) { const p = at(k * step).p; raw.push(Math.max(0, rawTerrain(p[0], p[1]))); lock.push(nearPlat(p)); }
    let z = raw.map((_, k) => { let sm = 0, c = 0; for (let j = Math.max(0, k - 15); j <= Math.min(n, k + 15); j++) { sm += raw[j]; c++; } return sm / c; });
    z = z.map((v, k) => lock[k] ? 0 : v);
    const g = 0.02 * step;
    for (let it = 0; it < 4; it++) {
      for (let k = 1; k <= n; k++) if (!lock[k]) z[k] = Math.max(z[k - 1] - g, Math.min(z[k - 1] + g, z[k]));
      for (let k = n - 1; k >= 0; k--) if (!lock[k]) z[k] = Math.max(z[k + 1] - g, Math.min(z[k + 1] + g, z[k]));
    }
    const zAt = d => { const f = Math.max(0, Math.min(n, d / step)), k = Math.min(n - 1, Math.floor(f)), t = f - k; return z[k] + (z[k + 1] - z[k]) * t; };
    const xs = L.map(p => p[0]), ys = L.map(p => p[1]);
    // the tunnel mouths are set at the bed's height (the ground in front of them is cut down to it), not at the raw ground height
    const portalZ = tps.map(tp => zAt(cum[Math.max(0, Math.min(L.length - 1, tp.i - iA))]));
    BED = { L, cum, total, step, z, zAt, at, portalZ, box: [Math.min(...xs) - 33, Math.min(...ys) - 33, Math.max(...xs) + 33, Math.max(...ys) + 33] };
    return BED;
  }
  // v6.7 tunnel mouths: behind each portal face the mountain closes over the track (11 m over it, rising, narrowing to the sides; no
  // trench past the mouth); in front, a 30 m cutting: the bed between stone retaining walls 4.6 m each side, the hill held behind them
  const PORTAL = { cover: 11, cut: 30, wall: 4.6, back: 6.2, edge: 5.4, peak: 17.4, sigma: 22, behind: 20 };
  let PD = null; const portalDist = j => { if (!PD || PD.B !== railBed()) { const B = railBed(), tps = tunnelPortals(), iA = Math.max(0, tps[0].i - 1); PD = { B, d: tps.map(tp => B.cum[Math.max(0, Math.min(B.cum.length - 1, tp.i - iA))]) }; } return PD.d[j]; };
  // v6.7: the natural ground plus a rounded mound over each tunnel mouth (a bell 17.4 m high centred 20 m behind the face: about 11 m over
  // the track at the face, fading out 50-60 m round), merged smoothly into the mountain
  function groundWithMounds(x, y) {
    let h = rawTerrain(x, y) + moundHeight(x, y); const B = railBed();
    tunnelPortals().forEach((tp, j) => { const c = add(tp.at, mul(tp.u, -PORTAL.behind)), r2 = (x - c[0]) ** 2 + (y - c[1]) ** 2, bump = PORTAL.peak * Math.exp(-r2 / (2 * PORTAL.sigma ** 2));
      if (bump < 0.02) return; const top = B.portalZ[j] + bump, w = 1 - Math.exp(-bump / 2), d = top - h; h += w * Math.log(1 + Math.exp(Math.min(30, d))) * (d > 30 ? d / Math.min(30, d) : 1); });
    return h; }
  function terrainHeight(x, y) {
    const h = groundWithMounds(x, y), B = railBed(), bx = B.box, tps = tunnelPortals();
    // behind a portal face the mound covers the track: no trench into the mountain
    if (tps.some(tp => { const q = sub([x, y], tp.at); return -dot(q, tp.u) > 0 && Math.abs(dot(q, perp(tp.u))) < 40 && -dot(q, tp.u) < 90; })) return h;
    if (x < bx[0] || y < bx[1] || x > bx[2] || y > bx[3]) return h;
    let best = 1e9, dAt = 0;
    for (let i = 0; i + 1 < B.L.length; i++) {
      const a = B.L[i], b = B.L[i + 1], ab = sub(b, a), L2 = dot(ab, ab), t = L2 ? Math.max(0, Math.min(1, dot(sub([x, y], a), ab) / L2)) : 0, d = len(sub([x, y], add(a, mul(ab, t))));
      if (d < best) { best = d; dAt = B.cum[i] + t * Math.sqrt(L2); }
    }
    if (best >= 32) return h;
    const bz = B.zAt(dAt) - 0.02, cut = best >= 12 ? h : bz + (h - bz) * sstep(3.5, 12, best);
    // in front of a mouth: a 30 m cutting, the bed between the retaining walls, the mound's own slopes held behind them
    for (let j = 0; j < tps.length; j++) { const d = j ? portalDist(j) - dAt : dAt - portalDist(j);
      if (d > -0.5 && d < PORTAL.cut + 6) { const f = 1 - sstep(PORTAL.cut, PORTAL.cut + 6, d), w = sstep(PORTAL.wall + 0.2, PORTAL.back - 0.2, best), inner = bz + (Math.max(cut, h) - bz) * w; return cut + (inner - cut) * f; } }   // the rise from the bed to the banks lies inside the walls (4.6-6.2 m out)
    return cut;
  }
  // v6.7: fine ground patches round the tunnel mouths, aligned to a coarse grid (cell, origin gx0/gy0). Inside, the true heights on a
  // `step` grid; on the border, heights interpolated along the coarse cells' edges, so the patch meets the coarse ground with no cracks.
  const inFlatR = (x, y) => { const R = SITE.flat; return x > R.x0 && x < R.x1 && y > R.y0 && y < R.y1; };
  // v6.7: the ground's normal, the same for every mesh that draws it (central differences of terrainHeight, 3 m apart), so pieces drawn at
  // different resolutions shade and colour alike where they meet
  function terrainNormal(x, y, d = 3) { const dx = terrainHeight(x + d, y) - terrainHeight(x - d, y), dy = terrainHeight(x, y + d) - terrainHeight(x, y - d), l = Math.hypot(dx, dy, 2 * d); return [-dx / l, -dy / l, 2 * d / l]; }
  // v6.7: how the ground is drawn on a coarse grid (cell, origin gx0/gy0), shared by the 3D view and valley.glb, so the pieces meet exactly:
  //  - patches: a fine grid (step) round each tunnel mouth: 70 m into the mountain, 40 m towards the grounds, 45 m each side, kept outside the
  //    estate wall and off the station; heights ease over their last 12 m to what is drawn next to them;
  //  - flatSkip(i, j): a cell wholly inside the flat grounds (SITE.flat) and not under a patch: drawn by the flat sheet, not the grid;
  //  - coarseZ(i, j): a grid point's drawn height: on the edge of the flat sheet it is the sheet's height (no step), else the true ground;
  //  - normal(x, y, w, flat): the shared normal, blended to straight up where a patch eases into the flat sheet.
  function groundGrid(cell, gx0, gy0, step = 1, flatZ = -0.03) {
    const R = SITE.flat, wallX = Math.max(...SITE.wall.map(p => p[0]));
    const boxes = tunnelPortals().map(tp => { const n = perp(tp.u), cs = [[-70, -45], [-70, 45], [40, -45], [40, 45]].map(([s, q]) => add(add(tp.at, mul(tp.u, s)), mul(n, q)));
      let x0 = Math.max(Math.min(...cs.map(p => p[0])), wallX + 5), x1 = Math.max(...cs.map(p => p[0])), y0 = Math.min(...cs.map(p => p[1])), y1 = Math.max(...cs.map(p => p[1]));
      if (tp.at[1] < 37.5) y1 = Math.min(y1, -22); else y0 = Math.max(y0, 90);   // off the station (signal box at y -9.5, coal stage at y 75)
      return { i0: Math.ceil((x0 - gx0) / cell), i1: Math.floor((x1 - gx0) / cell), j0: Math.ceil((y0 - gy0) / cell), j1: Math.floor((y1 - gy0) / cell) }; });
    const inBox = (i, j) => boxes.some(b => i >= b.i0 && i < b.i1 && j >= b.j0 && j < b.j1);
    const wouldFlat = (i, j) => { const x = gx0 + i * cell, y = gy0 + j * cell; return x >= R.x0 && x + cell <= R.x1 && y >= R.y0 && y + cell <= R.y1; };   // a cell wholly inside the flat grounds
    const flatSkip = (i, j) => wouldFlat(i, j) && !inBox(i, j);
    const cz = {}, coarseZ = (i, j) => cz[i + ',' + j] ?? (cz[i + ',' + j] = (wouldFlat(i - 1, j - 1) || wouldFlat(i, j - 1) || wouldFlat(i - 1, j) || wouldFlat(i, j)) ? flatZ : terrainHeight(gx0 + i * cell, gy0 + j * cell));
    const normal = (x, y, w = 1, flat = false) => { const t = terrainNormal(x, y); if (!flat || w >= 1) return t; const v = [t[0] * w, t[1] * w, t[2] * w + (1 - w)], l = Math.hypot(...v); return v.map(c => c / l); };
    const patches = boxes.map(({ i0, i1, j0, j1 }) => {
      const X0 = gx0 + i0 * cell, Y0 = gy0 + j0 * cell, k = Math.round(cell / step), nx = (i1 - i0) * k, ny = (j1 - j0) * k, W = nx + 1, h = new Float32Array(W * (ny + 1)), wt = new Float32Array(W * (ny + 1)), fl = new Uint8Array(W * (ny + 1));
      const coarse = (a, b) => { const ci = i0 + Math.min(i1 - i0 - 1, Math.floor(a / k)), cj = j0 + Math.min(j1 - j0 - 1, Math.floor(b / k)), fx = a / k - (ci - i0), fy = b / k - (cj - j0), C = coarseZ;
        return fx + fy <= 1 ? C(ci, cj) + (C(ci + 1, cj) - C(ci, cj)) * fx + (C(ci, cj + 1) - C(ci, cj)) * fy : C(ci + 1, cj + 1) + (C(ci, cj + 1) - C(ci + 1, cj + 1)) * (1 - fx) + (C(ci + 1, cj) - C(ci + 1, cj + 1)) * (1 - fy); };
      // under the patch, the ground the grid would draw without it: the flat sheet in a flat cell, else the coarse surface (so at the border
      // the patch meets exactly what is drawn next to it)
      for (let b = 0; b <= ny; b++) for (let a = 0; a <= nx; a++) { const x = X0 + a * step, y = Y0 + b * step, w = sstep(0, 12, Math.min(a, nx - a, b, ny - b) * step), flat = wouldFlat(i0 + Math.min(i1 - i0 - 1, Math.floor(a / k)), j0 + Math.min(j1 - j0 - 1, Math.floor(b / k))), lo = flat ? flatZ : coarse(a, b);
        h[b * W + a] = w > 0 ? lo + (terrainHeight(x, y) - lo) * w : lo; wt[b * W + a] = w; fl[b * W + a] = flat ? 1 : 0; }
      return { i0, i1, j0, j1, x0: X0, y0: Y0, x1: X0 + nx * step, y1: Y0 + ny * step, nx, ny, step, h, w: wt, flat: fl };
    });
    return { patches, flatSkip, coarseZ, normal, inPatchCell: inBox };
  }
  function terrainPatches(cell, gx0, gy0, step = 1, flatZ = -0.03) { return groundGrid(cell, gx0, gy0, step, flatZ).patches; }



  let TPS = null;   // v6.7: found once (terrainHeight asks for them at every point)
  function tunnelPortals() {
    if (TPS && TPS.src === SITE.railway) return TPS.out;
    const tr = SITE.railway, out = []; TPS = { src: tr, out };
    const find = order => order.find(i => rawTerrain(tr[i][0], tr[i][1]) < 2.5);
    const iA = find(tr.map((_, i) => i)), iB = find(tr.map((_, i) => tr.length - 1 - i));
    [[iA, 1], [iB, -1]].forEach(([i, dir]) => {
      if (i === undefined) return;
      const p = tr[i], q = tr[Math.max(0, Math.min(tr.length - 1, i + dir))], u = norm(sub(q, p));
      out.push({ at: rp(p), u, yaw: Math.atan2(u[1], u[0]) * 180 / Math.PI, i, z: rawTerrain(p[0], p[1]) });
    });
    return out;
  }
  function tunnelPortal() { return tunnelPortals()[0] || null; }

  // square height grid around the valley (cell metres)
  function terrainGrid(cell) {
    const Tt = TERRAIN, n = Math.round(Tt.size / cell), x0 = Tt.center[0] - Tt.size / 2, y0 = Tt.center[1] - Tt.size / 2;
    const h = new Float32Array((n + 1) * (n + 1));
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) h[j * (n + 1) + i] = terrainHeight(x0 + i * cell, y0 + j * cell);
    return { x0, y0, n, cell, h };
  }

  // ---------- snow mounds (v6.5, the user asked for bumpy ground): gentle mounds inside the boundary wall, up to 0.6 m, slopes about 12 deg
  //            at most. They only rise, so nothing that stands on the ground can float, and they are exactly 0 in every flat zone: the house
  //            and 3 m round it, outdoor steps and trenches, every path plus 1 m, the plaza, the gardens, the maze, the graveyard, the walls
  //            and railings, and 1.2 m round everything that stands on the ground outside (grass and pines may sink a little). From a flat
  //            edge the ground rises over 6.5 m. A 1 m grid, aligned with the ground strips; build() hands over the house and the outside parts.
  const MOUND = { h: 0.6, ramp: 6.5, src: null, grid: null };
  const moundNoise = (x, y) => 0.7 * Math.sin(x * 0.24 + 1.2 * Math.sin(y * 0.12)) * Math.cos(y * 0.22 + 1.0 * Math.sin(x * 0.11)) + 0.3 * Math.sin(x * 0.4 + y * 0.17 + 2) * Math.cos(y * 0.38 - x * 0.13);
  function moundGrid() {
    if (MOUND.grid || !MOUND.src) return MOUND.grid;
    const R = SITE.flat, W = SITE.wall, wx = W.map(p => p[0]), wy = W.map(p => p[1]);
    const gx0 = R.x0 + Math.floor(Math.min(...wx) - R.x0) - 1, gy0 = R.y0 + Math.floor(Math.min(...wy) - R.y0) - 1, nx = Math.ceil(Math.max(...wx) - gx0) + 2, ny = Math.ceil(Math.max(...wy) - gy0) + 2;
    const flat = new Uint8Array((nx + 1) * (ny + 1)), id = (i, j) => j * (nx + 1) + i;
    const mark = (cx, cy, r, test) => { for (let j = Math.max(0, Math.floor(cy - r - gy0)); j <= Math.min(ny, Math.ceil(cy + r - gy0)); j++) for (let i = Math.max(0, Math.floor(cx - r - gx0)); i <= Math.min(nx, Math.ceil(cx + r - gx0)); i++) if (test([gx0 + i, gy0 + j])) flat[id(i, j)] = 1; };
    const markSeg = (a, b, r) => mark((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, len(sub(b, a)) / 2 + r, q => segD(q, a, b) <= r);
    const markLine = (L, r) => { for (let i = 0; i + 1 < L.length; i++) markSeg(L[i], L[i + 1], r); };
    const markPoly = (P, r) => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]); mark((Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2, Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2 + r, q => inPoly(q, P) || edges(P).some(([a, b]) => segD(q, a, b) <= r)); };
    MOUND.src.house.forEach(P => markPoly(P, 3));
    SITE.paths.concat([SITE.loopLine]).forEach(L => markLine(L, SITE.widthOf(L) / 2 + 1));
    (SITE.pathFillets || []).forEach(P => markPoly(P, 1));
    mark(SITE.plaza.c[0], SITE.plaza.c[1], SITE.plaza.r + 1, q => len(sub(q, SITE.plaza.c)) <= SITE.plaza.r + 1);
    SITE.parterres.forEach(([x, y, w, d]) => markPoly([[x, y], [x + w, y], [x + w, y + d], [x, y + d]], 1));
    { const Z = SITE.maze; markPoly([[Z.x0, Z.y0], [Z.x0 + Z.w, Z.y0], [Z.x0 + Z.w, Z.y0 + Z.d], [Z.x0, Z.y0 + Z.d]], 1); }
    markPoly(SITE.graveyard.poly, 1); markLine(W.concat([W[0]]), 2); markLine(SITE.garden.poly.concat([SITE.garden.poly[0]]), 1.5);
    MOUND.src.parts.forEach(([x, y, r]) => mark(x, y, r, q => len(sub(q, [x, y])) <= r));
    // distance (m) from each node to the nearest flat node, two chamfer passes; then the mounds
    const D = new Float32Array((nx + 1) * (ny + 1)).map((_, k) => flat[k] ? 0 : 1e9), s2 = Math.SQRT2;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { let v = D[id(i, j)]; if (i) v = Math.min(v, D[id(i - 1, j)] + 1); if (j) v = Math.min(v, D[id(i, j - 1)] + 1); if (i && j) v = Math.min(v, D[id(i - 1, j - 1)] + s2); if (i < nx && j) v = Math.min(v, D[id(i + 1, j - 1)] + s2); D[id(i, j)] = v; }
    for (let j = ny; j >= 0; j--) for (let i = nx; i >= 0; i--) { let v = D[id(i, j)]; if (i < nx) v = Math.min(v, D[id(i + 1, j)] + 1); if (j < ny) v = Math.min(v, D[id(i, j + 1)] + 1); if (i < nx && j < ny) v = Math.min(v, D[id(i + 1, j + 1)] + s2); if (i && j < ny) v = Math.min(v, D[id(i - 1, j + 1)] + s2); D[id(i, j)] = v; }
    const sm = v => v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v), H = new Float32Array((nx + 1) * (ny + 1));
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = gx0 + i, y = gy0 + j; if (flat[id(i, j)] || !inPoly([x, y], W)) continue;
      H[id(i, j)] = Math.round(MOUND.h * sm((moundNoise(x, y) + 0.35) / 1.3) * sm(D[id(i, j)] / MOUND.ramp) * 1000) / 1000; }
    return (MOUND.grid = { gx0, gy0, nx, ny, H, id });
  }
  // the mound height at a point (bilinear between the 1 m nodes; 0 outside the grid)
  function moundHeight(x, y) {
    const g = moundGrid(); if (!g) return 0;
    const fx = x - g.gx0, fy = y - g.gy0, i = Math.floor(fx), j = Math.floor(fy); if (i < 0 || j < 0 || i >= g.nx || j >= g.ny) return 0;
    const u = fx - i, v = fy - j, H = g.H, id = g.id;
    return H[id(i, j)] * (1 - u) * (1 - v) + H[id(i + 1, j)] * u * (1 - v) + H[id(i, j + 1)] * (1 - u) * v + H[id(i + 1, j + 1)] * u * v;
  }
  // the 1 m ground cells that carry a mound: [x0, y0, h00, h10, h01, h11] (corners NW, NE, SW, SE); the ground strips leave them out
  function moundCells() {
    const g = moundGrid(), out = []; if (!g) return out; const { H, id } = g;
    for (let j = 0; j < g.ny; j++) for (let i = 0; i < g.nx; i++) { const c = [H[id(i, j)], H[id(i + 1, j)], H[id(i, j + 1)], H[id(i + 1, j + 1)]]; if (Math.max(...c) > 0.001) out.push([g.gx0 + i, g.gy0 + j, ...c]); }
    return out;
  }
  const moundCellAt = (x, y) => { const g = moundGrid(); if (!g) return false; const i = Math.floor(x - g.gx0 + 1e-6), j = Math.floor(y - g.gy0 + 1e-6); if (i < 0 || j < 0 || i >= g.nx || j >= g.ny) return false; const { H, id } = g; return Math.max(H[id(i, j)], H[id(i + 1, j)], H[id(i, j + 1)], H[id(i + 1, j + 1)]) > 0.001; };
  // the flat ground of the grounds as 1 m row strips [x0, y0, x1, y1], with holes over every basement space (rooms reach up to +1.5 m above the
  // yard, so ground at 0 must not run through them) and over sunken stairs. Used by the 3D view, valley.glb and the STL (v6.1).
  function groundRuns(spaces, step = 1, patches = []) {
    const R = SITE.flat, sunk = spaces.filter(s => s.levels.includes(-1)), out0 = [], out = out0, inPatch = () => false;
    const hole = (x, y) => sunk.some(s => s.kind === 'stairs' ? [[x, y], [x + step, y], [x, y + step], [x + step, y + step], [x + step / 2, y + step / 2]].some(q => inPoly(q, s.poly)) : inPoly([x + step / 2, y + step / 2], s.poly));
    for (let y = R.y0; y < R.y1; y += step) {
      let start = null;
      for (let x = R.x0; x <= R.x1; x += step) {
        const solid = x < R.x1 && !hole(x, y) && !(step === 1 && moundCellAt(x, y)) && !inPatch(x, y);
        if (solid && start === null) start = x;
        if (!solid && start !== null) { out.push([start, y, x, y + step]); start = null; }
      }
    }
    // v6.7: cut the tunnel patches out of the strips exactly (the patch draws the ground there; no overlap, no gap)
    let res = out0; patches.forEach(q => { const nxt = []; res.forEach(r => { const [x0, y0, x1, y1] = r; if (x1 <= q.x0 || x0 >= q.x1 || y1 <= q.y0 || y0 >= q.y1) { nxt.push(r); return; }
      if (y0 < q.y0) nxt.push([x0, y0, x1, q.y0]); if (y1 > q.y1) nxt.push([x0, q.y1, x1, y1]); const ya = Math.max(y0, q.y0), yb = Math.min(y1, q.y1);
      if (x0 < q.x0) nxt.push([x0, ya, q.x0, yb]); if (x1 > q.x1) nxt.push([q.x1, ya, x1, yb]); }); res = nxt; });
    return res;
  }
  // a point under a basement space (for the Unreal landscape hole mask)
  const underHouse = (spaces, p) => spaces.some(s => s.levels.includes(-1) && inPoly(p, s.poly));

  // everything Unreal needs, in the same format as map/ue5/layout.json (read by ue5/build_mansion.py)
  function exportForUnreal(def) {
    def = def || MAP;
    const g = build(def);
    const t = terrainGrid(20);
    return {
      name: def.name, units: 'metres (script converts to cm)', axes: 'x east -> UE +X, y south -> UE +Y, z up -> UE +Z, yaw degrees',
      materials: { ...MATERIALS, terrain: { color: '#cfd5da' } },
      roomColors: Object.fromEntries(g.spaces.filter(s => s.kind === 'room').map(s => ['floor_' + s.id, s.color])),
      rooms: g.spaces.filter(s => s.kind === 'room' || s.kind === 'lobby').map(s => ({ id: s.id, name: s.name, note: s.note || '', level: s.levels[0], floor: s.floor, height: s.height, poly: s.poly })),
      slabs: g.slabs.map(({ clipTo, ...s }) => s), meshes: g.meshes.filter(m => !/^Valley\//.test(m.folder)), lights: g.lights,   /* v6.7: the forest comes with valley.glb */
      machines: def.machines.map(m => ({ ...m, z: m.room === 'OUT' ? 0 : g.floorAt(g.byId[m.room], m.at) })),
      vents: def.vents, switches: g.switches,
      // sockets for effects: SteamEmitter (Niagara steam on the locomotive), FireLight (flickering point lights); foliage spots for grass and pines
      effects: g.effects,   // v6.7: water, fire, flames and steam: spots for real water and Niagara (no geometry in the model)
      pool: { basin: POOL_BASIN, floor: BASIN, waterLevel: round(BASIN + POOL_DEPTH), depth: POOL_DEPTH },   // v6.7: the empty basin: where to add water (a water body, no collision)
      sockets: g.sockets, foliage: { grass: SITE.grass, trees: SITE.trees, forest: SITE.forest, boulders: SITE.boulders, stones: SITE.stones },   // v6.7: the forest and boulders are in valley.glb; their spots for Unreal foliage
      // empty doorways (centre on the floor, width, height, yaw) so Blueprint doors can snap in; leaves in meshes carry movable + hinge
      // painting placeholders: where art goes in Unreal (canvas centre, size, yaw, facing, shape); the canvas meshes have 0-1 UVs
      paintings: g.paintings,
      decals: g.decals, cables: g.cables.map(c => ({ route: c.route, a: c.a, b: c.b })),
      doorways: g.frames.filter(f => !f.shutter).map(f => { const c = [(f.p0[0] + f.p1[0]) / 2, (f.p0[1] + f.p1[1]) / 2]; return { at: [round(c[0]), round(c[1]), round(f.base)], w: f.w, h: f.dh, yaw: round(Math.atan2(f.u[1], f.u[0]) * 180 / Math.PI), level: f.level }; }),
      playerStart: { x: def.lobbyStart.at[0], y: def.lobbyStart.at[1], z: g.floorAt(g.byId.ENTRY, def.lobbyStart.at), yaw: -90 },
      bounds: { ...g.bounds, z0: ZB - 2, z1: ZT + 7 },
      terrain: { x0: t.x0, y0: t.y0, n: t.n, cell: t.cell, h: Array.from(t.h, v => Math.round(v * 100) / 100) },
      errors: g.errors,
    };
  }

  const api = { moundHeight, moundCells, MOUND, rawTerrain, railBed, terrainPatches, groundGrid, terrainNormal, PORTAL, MAP, SITE, LEVELS, ZB, ZG, ZU, ZT, ZP, BASIN, POOL_DEPTH, MATERIALS, TERRAIN, build, exportForUnreal, meshFrame, aim, terrainHeight, terrainGrid, iceAt, tunnelPortal, tunnelPortals, groundRuns, underHouse, centroid, area, inPoly, inside, roundPoly, rrect, clean };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MapData = api;
})(this);
