/*
  NotMe mansion (final, approved 2026-12-21). The single source for the 2D plans, the 3D view, the tests and the Unreal build.
  Units: metres. x grows east, y grows south (top-down). z grows up.
  Unreal: X = x*100, Y = y*100, Z = z*100 (cm). Three.js: X = x, Y = z, Z = y.

  Levels: -1 basement (-4 m), 0 ground (+1.5 m, above the yard at 0), 1 upper (+9 m), 2 terrace (+15.5 m).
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

  // ---------- seeded random (repeatable layout) ----------
  let seed = 20261221;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ============================================================
  //  LEVELS
  // ============================================================
  // floor heights (m) and room heights: tall ceilings for the third-person camera
  // the yard is at 0; the ground floor stands on a 1.5 m stone plinth behind a raised porch (+0.9)
  const ZB = -4, ZG = 1.5, ZU = 9, ZT = 15.5, ZP = 0.9;   // basement, ground, upper floor, terrace, porch
  const HB = 5, HG = 7, HR = 6, HP = 5.8;                 // basement rooms, ground rooms, upper rooms, front porch
  const POOL_DEPTH = 1.7, BASIN = ZU - 1.9;               // pool water 1.7 m deep; basin floor 1.9 m below the deck
  const LEVELS = [
    { id: -1, name: 'Basement', z: ZB, band: [ZB - 3, ZG - 0.15] },
    { id: 0, name: 'Ground', z: ZG, band: [ZG - 0.15, ZU - 0.1] },
    { id: 1, name: 'Upper', z: ZU, band: [ZU - 0.1, ZT - 0.1] },
    { id: 2, name: 'Terrace', z: ZT, band: [ZT - 0.1, ZT + 7] },
  ];

  // ============================================================
  //  THE LAYOUT, v4: the user's reading of the "Mountain Mansion" blueprint (map/reference/)
  // ============================================================
  // Wide, symmetric mansion facing south. Wings x 2..22 and 50..70; Grand Hall x 22..50, y 0..36.
  // Enter by the front door (south). About 11 m in, on both sides: two curved stairs start facing you and go DOWN,
  // curving inwards to a basement hall under the middle. Further in, with a 5 m gap: two curved flights go UP.
  // Each wing has two rooms with a wide (5 m) passage between them; every room has 2 doors.
  //   Basement: Cinema (low end) | basement hall, Electrical shaft, Reactor hall, Boiler room | Garage (south-west)
  //   Ground:   Cinema (high end) / passage / Discussion room (west) | Grand Hall | Vault / passage / Kitchen (east)
  //   Upper:    Pool / passage / Security (west) | Upper hall + Gallery room | Comms / passage / Lounge (east)
  //   Terrace:  two stairs up, one from each upper passage (Security side, Lounge side). Helipad in the middle.
  // The Cinema steps down from the ground floor (back, west) to the basement (front, east, 21:9 screen):
  // one door at ground level onto the west passage, one at basement level onto the basement passage.
  // each curve ends with a short straight piece, so it meets the next space square
  // stairs: wide, at most 31 degrees, risers 0.18-0.20 m. Down stairs 3.6 m wide, up flights 4 m wide (they rise 7.5 m)
  const DOWN_W = arcPath([31.4, 25.4], 5.5, 180, 270).concat([[32, 19.9]]), DOWN_E = arcPath([40.6, 25.4], 5.5, 0, -90).concat([[40, 19.9]]); // down stairs
  const UP_W = arcPath([26.5, 12.5], 6.5, 0, -90, [[33, 15]]).concat([[25.5, 6]]), UP_E = arcPath([45.5, 12.5], 6.5, 180, 270, [[39, 15]]).concat([[46.5, 6]]); // up flights
  const W_DOWN = 3.6, W_UP = 4;
  const UPPER_HALL = [[22, 0], [50, 0], [50, 36], [43, 36], [43, 28], [29, 28], [29, 36], [22, 36]];
  // the square balcony: a 12 x 12 m void in the upper hall floor over the Grand Hall, joined to the two flight wells
  const VOID = [[30, 13], [42, 13], [42, 25], [30, 25]];
  const BALCONY_HOLE = (() => {
    const fw = pathPoly([[33, 13]].concat(UP_W.slice(1)), W_UP), fe = pathPoly([[39, 13]].concat(UP_E.slice(1)), W_UP);
    const around = p => p.slice().reverse();   // from the flight's west corner at the void edge, round its far end, back to its east corner
    return [[30, 13]].concat(around(fw), around(fe), [[42, 13], [42, 25], [30, 25]]);
  })();
  const TERRACE = roundPoly([[2, 2], [22, 2], [22, 0], [50, 0], [50, 2], [70, 2], [70, 21], [66.5, 21], [66.5, 32], [70, 32], [70, 34], [64, 34], [64, 22], [50, 22],
    [50, 36], [22, 36], [22, 22], [8, 22], [8, 34], [2, 34], [2, 32], [5.5, 32], [5.5, 21], [2, 21]], [2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
  const POOL_BASIN = rrect(5, 4.5, 19, 13.5, 1.5);

  const MAP = {
    name: 'NotMe mansion v4 (final)',
    wallThickness: T,
    doorHeight: 3.2, doubleDoorHeight: 4.2, smallDoorHeight: 2.6, shutterHeight: 4.0,
    levels: LEVELS,
    reference: 'map/reference/ (crops of map/out/inspiration/Mountain Mansion Blueprint.png)',

    // kind: room | lobby | stairs. hub: rooms may open straight onto it. inRoom: stairs standing inside a room.
    // openTo: a stair in a hole of that room, open to it. machine: false = no machine in that room.
    spaces: [
      // ---------------- basement (-4 m) ----------------
      { id: 'BC', name: 'Basement hall', kind: 'lobby', level: -1, floor: ZB, height: HB, poly: rrect(32, 12, 40, 30),
        note: 'Under the middle of the Grand Hall. Both curved stairs land here.' },
      { id: 'BWP', name: 'Basement passage', kind: 'lobby', level: -1, floor: ZB, height: HB, poly: [[2, 16], [24, 16], [24, 26], [32, 26], [32, 30], [22, 30], [22, 21], [2, 21]],
        note: 'Under the west passage: the Cinema\'s lower door and the Garage open onto it; it joins the basement hall.' },
      { id: 'REACT', name: 'Nuclear reactor hall', kind: 'room', hub: true, machine: false, color: '#2b6f86', level: -1, floor: ZB, height: HB, poly: rrect(22, 2, 50, 12, [0, 2, 0, 0]),
        note: 'The reactor core: start it after 6 machines are fixed (final mission). No regular machine.' },
      { id: 'ELEC', name: 'Electrical shaft', kind: 'room', color: '#8a5a2b', level: -1, floor: ZB, height: HB, poly: rrect(24, 12, 32, 18),
        note: 'One light switch per room. A machine.' },
      { id: 'BOIL', name: 'Boiler room', kind: 'room', machine: false, color: '#6b4a3a', level: -1, floor: ZB, height: HB, poly: rrect(40, 12, 50, 18),
        note: 'Tanks and furnace. No machine.' },
      { id: 'GAR', name: 'Garage', kind: 'room', color: '#4f5560', level: -1, floor: ZB, height: HB, poly: rrect(2, 21, 22, 34, [0, 0, 2.5, 2.5]),
        note: 'Two cars, one a P1-style hypercar (no brand). Two exits: the basement passage and a stair up to the yard. The west shutter is half closed: no way through. A machine.' },
      { id: 'SDW', name: 'Curved stair down (west)', kind: 'stairs', level: [-1, 0], path: DOWN_W, width: W_DOWN, h0: ZG, h1: ZB, height: 3, openTo: 'HALL' },
      { id: 'SDE', name: 'Curved stair down (east)', kind: 'stairs', level: [-1, 0], path: DOWN_E, width: W_DOWN, h0: ZG, h1: ZB, height: 3, openTo: 'HALL' },
      { id: 'GST', name: 'Garage stair to the yard', kind: 'stairs', level: [-1, 0], from: [16, 34], to: [16, 44], width: 4, h0: ZB, h1: 0, height: 3, open: 'cut', outdoor: true },
      { id: 'RAMP', name: 'Garage ramp (outside)', kind: 'stairs', level: [-1, 0], from: [2, 27.5], to: [-8, 27.5], width: 5.5, h0: ZB, h1: 0, height: 3, open: 'cut', outdoor: true },

      // ---------------- ground (+1.5) ----------------
      { id: 'HALL', name: 'Grand Hall', kind: 'room', hub: true, color: '#6b2a35', level: 0, floor: ZG, height: HG, poly: [[22, 0], [50, 0], [50, 36], [22, 36]],
        holes: [pathPoly(DOWN_W, W_DOWN), pathPoly(DOWN_E, W_DOWN)], ceilHoles: [BALCONY_HOLE],
        note: 'Front door at the south. About 11 m in, two curved stairs go down (one each side); further in, two curved flights go up. Open through the balcony void up to the upper ceiling (+15). A machine.' },
      { id: 'SUW', name: 'Curved flight up (west)', kind: 'stairs', level: [0, 1], inRoom: 'HALL', openTo: 'UH', path: UP_W, width: W_UP, h0: ZG, h1: ZU, height: 3 },
      { id: 'SUE', name: 'Curved flight up (east)', kind: 'stairs', level: [0, 1], inRoom: 'HALL', openTo: 'UH', path: UP_E, width: W_UP, h0: ZG, h1: ZU, height: 3 },
      { id: 'BST', name: 'Back steps (north)', kind: 'stairs', level: 0, from: [24, 0], to: [24, -3], width: 4, h0: ZG, h1: 0, height: HG, open: 'steps', outdoor: true },
      { id: 'CIN', name: 'Cinema', kind: 'room', color: '#4a2f5c', level: [-1, 0], floor: ZB, height: ZG + HG - ZB, poly: rrect(2, 2, 22, 16, [3, 0, 0, 0]), ceilHoles: [POOL_BASIN],
        slope: { from: [17, 9], to: [6, 9], h0: ZB, h1: ZG, steps: 8, curve: 0.6, half: 7 },
        note: 'Steps down from the ground floor (back, west) to the basement (front, east). 21:9 screen on the east wall. One door at ground level (west passage), one at basement level (basement passage). A machine.' },
      { id: 'WP', name: 'West passage', kind: 'lobby', level: 0, floor: ZG, height: HG, poly: [[2, 16], [22, 16], [22, 21], [2, 21]],
        note: 'Between the Cinema and the Discussion room, 5 m wide. Opens onto the hall.' },
      { id: 'DISC', name: 'Discussion room', kind: 'room', color: '#2f5a6b', level: 0, floor: ZG, height: HG, poly: rrect(2, 21, 22, 34, [0, 0, 0, 3]),
        note: 'Projector wall (goals, progress), desk (players left and where). Doors: passage and hall. A machine.' },
      { id: 'VAULT', name: 'Vault', kind: 'room', color: '#5d5a7a', level: 0, floor: ZG, height: HG, poly: rrect(50, 2, 70, 16, [0, 3, 0, 0]),
        note: 'Round vault door. Player shop + demon shop. Safe room. Doors: passage and hall. A machine.' },
      { id: 'EP', name: 'East passage', kind: 'lobby', level: 0, floor: ZG, height: HG, poly: [[50, 16], [70, 16], [70, 21], [50, 21]],
        note: 'Between the Vault and the Kitchen, 5 m wide. Opens onto the hall.' },
      { id: 'KITCH', name: 'Kitchen', kind: 'room', machine: false, color: '#6b5a2f', level: 0, floor: ZG, height: HG, poly: rrect(50, 21, 70, 34, [0, 0, 3, 0]),
        note: 'Pots, buckets, flasks: many props to hide as. Doors: passage and hall. No machine (decide).' },
      { id: 'ENTRY', name: 'Front porch (lobby)', kind: 'lobby', level: 0, floor: ZP, height: HP, poly: rrect(31, 36, 41, 44, [0, 0, 1.5, 1.5]),
        slope: { from: [36, 38.4], to: [36, 36.6], h0: ZP, h1: ZG, steps: 3, curve: 0, half: 5, mat: 'stone' },
        note: 'Raised porch (+0.9): 5 wide steps up from the yard, then 3 threshold steps up to the front door (+1.5). Players wait here until enough have joined. Then the front door opens.' },
      { id: 'PST', name: 'Porch steps', kind: 'stairs', level: 0, from: [36, 47.2], to: [36, 44], width: 7, h0: 0, h1: ZP, height: HP, open: 'steps', outdoor: true },

      // ---------------- upper (+9) ----------------
      { id: 'UH', name: 'Upper hall (balcony)', kind: 'lobby', level: 1, floor: ZU, height: HR, poly: UPPER_HALL, holes: [BALCONY_HOLE], voidPoly: VOID,
        note: 'A square balcony round a 12 x 12 m void over the Grand Hall: 8 pillars, a waist-high balustrade you can jump over (7.5 m drop), the chandelier in the middle. The two curved flights arrive on the west and east walkways.' },
      { id: 'GALL', name: 'Gallery room', kind: 'room', machine: false, color: '#7a2f2f', level: 1, floor: ZU, height: HR, poly: [[29, 28], [43, 28], [43, 36], [29, 36]],
        note: 'Paintings and busts on a red carpet, above the front door. Doors on both sides. No machine.' },
      { id: 'POOL', name: 'Pool', kind: 'room', color: '#2f7a8a', level: 1, floor: ZU, height: HR, poly: rrect(2, 2, 22, 16, [3, 0, 0, 0]), holes: [POOL_BASIN], ceilHoles: [rrect(4, 4, 20, 14)],
        note: 'Indoor pool, water 1.7 m deep (head height) with steps at two corners. A 2 m stone border round a glass lantern on the terrace. Doors: passage and upper hall. A machine.' },
      { id: 'POOLB', name: 'Pool basin', kind: 'lobby', level: 1, inRoom: 'POOL', basin: true, floor: BASIN, height: ZU + HR - BASIN, ceil: 'none', poly: POOL_BASIN,
        note: 'Swim here (3 m/s, no sprint, no jump). No fall damage when you drop in.' },
      { id: 'PSN', name: 'Pool steps (north-west)', kind: 'stairs', level: 1, inRoom: 'POOLB', openTo: 'POOL', basinStep: true, from: [8, 7.7], to: [8, 4.5], width: 2, h0: BASIN, h1: ZU, height: 3 },
      { id: 'PSS', name: 'Pool steps (south-east)', kind: 'stairs', level: 1, inRoom: 'POOLB', openTo: 'POOL', basinStep: true, from: [16, 10.3], to: [16, 13.5], width: 2, h0: BASIN, h1: ZU, height: 3 },
      { id: 'UWP', name: 'Upper west passage', kind: 'lobby', level: 1, floor: ZU, height: HR, poly: [[2, 16], [22, 16], [22, 21], [2, 21]],
        note: 'Between the Pool and Security, 5 m wide. Terrace stair 1 starts here.' },
      { id: 'SEC', name: 'Security room', kind: 'room', color: '#7a3434', level: 1, floor: ZU, height: HR, poly: rrect(5.5, 21, 22, 34, [0, 0, 0, 2]),
        note: 'Cameras of every room; button to lock a room door for 10 s. Doors: passage and upper hall. A machine.' },
      { id: 'COMMS', name: 'Comms room', kind: 'room', color: '#2f6b4f', level: 1, floor: ZU, height: HR, poly: rrect(50, 2, 70, 16, [0, 3, 0, 0]),
        note: 'Call the chopper here after the reactor is on. Doors: passage and upper hall. A machine.' },
      { id: 'UEP', name: 'Upper east passage', kind: 'lobby', level: 1, floor: ZU, height: HR, poly: [[50, 16], [70, 16], [70, 21], [50, 21]],
        note: 'Between Comms and the Lounge, 5 m wide. Terrace stair 2 starts here.' },
      { id: 'LNG', name: 'Lounge', kind: 'room', machine: false, color: '#5a4a6b', level: 1, floor: ZU, height: HR, poly: rrect(50, 21, 66.5, 34, [0, 0, 2, 0]),
        note: 'Above the Kitchen. Sofas and books. Doors: passage and upper hall. No machine (decide).' },
      // terrace stairs stand in solid stair towers (walls up to the terrace parapet), so no windows float beside them
      { id: 'TSW', name: 'Terrace stair 1 (west)', kind: 'stairs', level: [1, 2], from: [3.75, 21], to: [3.75, 32], width: 3.5, h0: ZU, h1: ZT, height: 2.8, sideTop: ZT + 1.1, gate: [3.75, 21.6] },
      { id: 'TSE', name: 'Terrace stair 2 (east)', kind: 'stairs', level: [1, 2], from: [68.25, 21], to: [68.25, 32], width: 3.5, h0: ZU, h1: ZT, height: 2.8, sideTop: ZT + 1.1, gate: [68.25, 21.6] },

      // ---------------- terrace (+15.5) ----------------
      { id: 'TER', name: 'Terrace', kind: 'lobby', level: 2, floor: ZT, height: 3, open: 'rail', poly: TERRACE, holes: [rrect(4, 4, 20, 14)],
        note: 'Roof with the helipad and chopper in the middle. Pitched roofs over the south of the wings are not walkable.' },
    ],

    openings: [
      // basement
      { at: [19, 16], type: 'double', level: -1 },             // Cinema lower door (south side wall, by the screen) -> basement passage
      { at: [12, 21], type: 'double', level: -1 },           // Garage <- basement passage
      { at: [2, 27.5], type: 'shutter', w: 5, level: -1 },   // Garage shutter (half closed, blocks)
      { at: [16, 34], type: 'double', w: 2.8, level: -1 },             // Garage second exit: stair up to the yard (south)
      { at: [36, 12], type: 'double', level: -1 },           // Reactor hall <- basement hall
      { at: [32, 15], type: 'double', level: -1 },             // Electrical shaft <- basement hall
      { at: [28, 12], type: 'double', level: -1 },             // Electrical shaft <- reactor hall
      { at: [40, 15], type: 'double', level: -1 },             // Boiler room <- basement hall
      { at: [45, 12], type: 'double', level: -1 },             // Boiler room <- reactor hall
      // ground
      { at: [36, 36], type: 'double', level: 0 },            // Front door
      { at: [24, 0], type: 'double', level: 0 },                   // Hall back door (north) -> back steps -> yard
      { at: [22, 18.5], type: 'gap', w: 4, level: 0 },       // Hall <-> west passage
      { at: [50, 18.5], type: 'gap', w: 4, level: 0 },       // Hall <-> east passage
      { at: [4.5, 16], type: 'double', level: 0 },             // Cinema upper door (south side wall, back row) <- passage
      { at: [14, 21], type: 'double', level: 0 },              // Discussion <- passage
      { at: [22, 28], type: 'double', level: 0 },              // Discussion <- hall
      { at: [54, 16], type: 'double', level: 0 },              // Vault <- passage
      { at: [50, 9], type: 'double', level: 0 },               // Vault <- hall
      { at: [58, 21], type: 'double', level: 0 },              // Kitchen <- passage
      { at: [50, 28], type: 'double', level: 0 },              // Kitchen <- hall
      // upper
      { at: [29, 32], type: 'double', level: 1 },              // Gallery room (west)
      { at: [43, 32], type: 'double', level: 1 },              // Gallery room (east)
      { at: [8, 16], type: 'double', level: 1 },               // Pool <- passage
      { at: [22, 8], type: 'double', level: 1 },               // Pool <- upper hall
      { at: [16, 21], type: 'double', level: 1 },              // Security <- passage
      { at: [22, 28], type: 'double', level: 1 },              // Security <- upper hall
      { at: [64, 16], type: 'double', level: 1 },              // Comms <- passage
      { at: [50, 8], type: 'double', level: 1 },               // Comms <- upper hall
      { at: [56, 21], type: 'double', level: 1 },              // Lounge <- passage
      { at: [50, 28], type: 'double', level: 1 },              // Lounge <- upper hall
    ],
    // walls no space owns: reactor core shield (octagon)
    extraWalls: [
      ...Array.from({ length: 8 }, (_, k) => {
        const a = (k + 0.5) * Math.PI / 4, b = (k + 1.5) * Math.PI / 4, c = [36, 6.5], r = 2.6;
        return { a: rp([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]), b: rp([c[0] + r * Math.cos(b), c[1] + r * Math.sin(b)]), z0: ZB, z1: ZB + 2.6, level: -1 };
      }),
    ],

    machines: [
      { room: 'ELEC', at: [25.5, 13.5], name: 'Electrical shaft' },
      { room: 'GAR', at: [4.5, 31.5], name: 'Garage' },
      { room: 'HALL', at: [47.5, 33.5], name: 'Grand Hall' },
      { room: 'CIN', at: [4.5, 4.5], name: 'Cinema' },
      { room: 'VAULT', at: [67.5, 13.5], name: 'Vault' },
      { room: 'DISC', at: [4.5, 31.5], name: 'Discussion room' },
      { room: 'COMMS', at: [67.5, 4.5], name: 'Comms room' },
      { room: 'POOL', at: [4.5, 13.5], name: 'Pool' },
      { room: 'SEC', at: [7.5, 31.5], name: 'Security room' },
      { room: 'OUT', at: [-20, 40], name: 'Outside (power box)' },
    ],
    vents: [
      { room: 'CIN', at: [7, 13.5] }, { room: 'DISC', at: [20, 32] }, { room: 'SEC', at: [20, 32] },
      { room: 'COMMS', at: [52, 4] }, { room: 'GAR', at: [19.5, 32] }, { room: 'ELEC', at: [30.5, 13.5] },
    ],
    ventLinks: [['CIN', 'DISC'], ['DISC', 'SEC'], ['SEC', 'COMMS'], ['COMMS', 'GAR'], ['GAR', 'ELEC'], ['ELEC', 'CIN']],
    switchRooms: ['HALL', 'CIN', 'DISC', 'VAULT', 'KITCH', 'UH', 'GALL', 'POOL', 'SEC', 'COMMS', 'LNG', 'GAR', 'ELEC', 'REACT', 'BOIL'],
    lobbyStart: { at: [36, 42], yaw: 0 },
    helipad: { at: [36, 15], r: 10 },
    // 9 fixed chain spots: demons carry a downed player here and chain them to the wall (none on the terrace)
    // wall: which wall the ring is on ('N', 'S', 'E', 'W'); OUT = outside, on the graveyard fence
    chainSpots: [
      { room: 'HALL', at: [22.6, 33], wall: 'W' }, { room: 'WP', at: [12, 16.6], wall: 'N' }, { room: 'EP', at: [62, 16.6], wall: 'N' },
      { room: 'BC', at: [39.4, 26], wall: 'E' }, { room: 'GAR', at: [18, 21.6], wall: 'N' },
      { room: 'UH', at: [36, 0.6], wall: 'N' }, { room: 'UWP', at: [15, 16.6], wall: 'N' }, { room: 'UEP', at: [57, 16.6], wall: 'N' },
      { room: 'OUT', at: [62, 55.4], wall: 'S' },
    ],
    // one-way laundry chute: drop through a hatch in the upper hall, land in the boiler room
    chutes: [{ name: 'Laundry chute', from: { room: 'UH', at: [48.5, 16] }, to: { room: 'BOIL', at: [48.5, 16], land: [47, 15] } }],
  };

  // ============================================================
  //  OUTSIDE: snowy grounds in a valley, mountains all around. Front courtyard to the south.
  // ============================================================
  const SITE = {
    bound: { c: [36, 30], rx: 100, ry: 92 },
    // an irregular curved stone path round the mansion (not a rectangle), joined to a round plaza with a tiered fountain
    pathLoop: catmull([[-14, -9], [8, -16], [36, -12], [62, -17], [85, -6], [91, 16], [86, 40], [66, 53], [48, 51], [36, 53], [24, 51], [8, 55], [-12, 46], [-20, 22]], true),
    pathWidth: 3,
    plaza: { c: [36, 64], r: 12 },
    fountain: { at: [36, 64], r: 3.4 },
    gate: [[32, 90], [40, 90]],
    lamps: [[32.6, 49.6], [39.4, 49.6]],
    paths: [
      catmull([[36, 47.4], [36, 50], [36, 52.6]], false), catmull([[24, 51], [25, 57], [27.5, 60.5]], false), catmull([[48, 51], [47, 57], [44.5, 60.5]], false),
      catmull([[36, 76], [36.6, 84], [36, 92]], false), catmull([[24, -3.2], [23, -8], [21, -13.5]], false),
      catmull([[-8, 27.5], [-14, 26.5], [-19.6, 24.5]], false), catmull([[16, 44.4], [14, 49], [11, 54]], false), catmull([[24.2, 64], [21.5, 63.2], [19, 63]], false),
    ],
    hedges: [[[33.8, 47.8], [33.8, 51.4]], [[38.2, 47.8], [38.2, 51.4]]],
    shed: [-26, 46],
    benches: [], statues: [],
    trees: [],
    fences: [
      [[8, 57], [8, 80], [28, 92]], [[52, 92], [56, 90]],
      [[52, 56], [82, 56], [82, 88], [54, 88]],
      [[-40, -24], [-20, -28], [10, -30]], [[62, -30], [92, -26], [104, -6]],
    ],
    grass: [{ c: [-24, 62], r: 8 }, { c: [96, 62], r: 7 }, { c: [-40, 10], r: 7 }, { c: [100, 12], r: 6 }, { c: [14, -26], r: 6 }, { c: [58, -26], r: 6 }],
    campfire: [12, 62],
    graves: [],
    railway: [[232, -128], [190, -98], [150, -66], [118, -34], [96, -6], [84, 14], [80, 34]],   // comes out of a tunnel in the north-east mountain, into the grounds
    wagons: [0.9, 0.94, 0.975],
    platform: { a: [76.5, 22], b: [76.5, 34], w: 3 },
    mountains: { c: [36, 25], rx: 175, ry: 165 },   // valley edge (about 340 m across): gentle rolling ground inside, foothills and mountains outside
    flat: { x0: -64, y0: -75, x1: 136, y1: 125 },  // the grounds stay flat here; the 3D ground plane covers exactly this
    peaks: [],                                        // { at, h, r, ice }: ice 0 = bare rock, 1 = icy peak
  };
  {
    const box = { x0: -12, y0: -10, x1: 84, y1: 50 };
    // lamps every 20 m along the loop, benches and statues between them, all set 2.5-3 m outside the path
    {
      const L = SITE.pathLoop, cM = [36, 18];
      let d = 0, nextLamp = 6, nextBench = 16, nextStatue = 26, flip = 0;
      L.forEach((p, i) => {
        const q = L[(i + 1) % L.length], seg = len(sub(q, p)), out = norm(sub(p, cM)), t = norm(sub(q, p)), yaw = Math.round(Math.atan2(t[1], t[0]) * 180 / Math.PI);
        const off = k => rp(add(p, mul(out, k)));
        const clearOf = r => SITE.railway.slice(0, -1).every((a, j) => segD(p, a, SITE.railway[j + 1]) > 6) && SITE.fences.every(f => f.slice(0, -1).every((a, j) => segD(p, a, f[j + 1]) > r))
          && len(sub(p, SITE.plaza.c)) > SITE.plaza.r + 4 && SITE.paths.every(pl => pl.slice(0, -1).every((a, j) => segD(p, a, pl[j + 1]) > 4));   // not on the plaza, the drive or a side path
        if (d >= nextLamp) { if (clearOf(3)) SITE.lamps.push(off(2.6)); nextLamp += 20; }
        if (d >= nextBench) { if (clearOf(3)) SITE.benches.push({ at: off(2.6), yaw }); nextBench += 40; }
        if (d >= nextStatue) { if (clearOf(4)) SITE.statues.push(off(3.2 + (flip++ % 2) * 0.4)); nextStatue += 40; }
        d += seg;
      });
    }
    const dressing = () => SITE.lamps.concat(SITE.benches.map(b => b.at), SITE.statues, [SITE.shed]);
    const allPaths = () => SITE.paths.concat([SITE.pathLoop.concat([SITE.pathLoop[0]])]);
    const nearPath = (p, d) => allPaths().some(pl => pl.slice(0, -1).some((a, i) => segD(p, a, pl[i + 1]) < d)) || len(sub(p, SITE.plaza.c)) < SITE.plaza.r + d;
    const nearFence = (p, d) => SITE.fences.some(f => f.slice(0, -1).some((a, i) => segD(p, a, f[i + 1]) < d));
    const inBox = p => p[0] > box.x0 && p[0] < box.x1 && p[1] > box.y0 && p[1] < box.y1;
    for (let k = 0; k < 500 && SITE.graves.length < 18; k++) {
      const p = [54 + rnd() * 26, 59 + rnd() * 27].map(round);
      if (nearFence(p, 1.6) || SITE.graves.some(g => len(sub(g.at, p)) < 3)) continue;
      SITE.graves.push({ at: p, rot: Math.round((rnd() - 0.5) * 24) });
    }
    for (let k = 0; k < 3000 && SITE.trees.length < 70; k++) {
      const a = rnd() * Math.PI * 2, d = 0.55 + rnd() * 0.45, p = [36 + Math.cos(a) * 98 * d, 26 + Math.sin(a) * 88 * d].map(round);
      if (inBox(p) || nearPath(p, 4) || nearFence(p, 2.5) || len(sub(p, SITE.campfire)) < 7 || len(sub(p, SITE.fountain.at)) < SITE.plaza.r + 4 || dressing().some(q => len(sub(q, p)) < 4.5)) continue;
      if (p[0] > 50 && p[0] < 84 && p[1] > 54 && p[1] < 90) continue;
      if (SITE.trees.some(t => len(sub(t, p)) < 6) || SITE.railway.slice(0, -1).some((q, i) => segD(p, q, SITE.railway[i + 1]) < 5)) continue;
      SITE.trees.push(p);
    }
    // a ring of mountains all around: mixed heights; the tallest are icy, mid ones patchy snow, low ones bare rock
    const mt = SITE.mountains, N = 26;
    for (let k = 0; k < N; k++) {
      const a = 2 * Math.PI * (k + rnd() * 0.6) / N, d = 1.15 + rnd() * 0.35;
      const h = Math.round(8 + rnd() * 22 * (0.5 + 0.5 * Math.abs(Math.sin(a * 1.7 + 0.6))));   // near hills stay low (8-30 m) so the terrace sees over them
      SITE.peaks.push({ at: [round(mt.c[0] + Math.cos(a) * mt.rx * d), round(mt.c[1] + Math.sin(a) * mt.ry * d)], h, r: round(h * 2 + 40), ice: 0 });
    }
    // one big icy peak far behind the mansion (north-east, about 1 km away), like the blueprint's exterior view
    SITE.peaks.push({ at: [640, -720], h: 360, r: 230, ice: 1, big: true });
    // the mountain the railway tunnel goes through
    SITE.peaks.push({ at: [212, -116], h: 70, r: 40, ice: 0, tunnel: true });
  }

  const MATERIALS = {
    wall: { color: '#b8ab98' }, ceiling: { color: '#6d6358' }, frame: { color: '#c9a24a' }, rail: { color: '#d8cdb8' }, step: { color: '#9b8f80' },
    lobby: { color: '#7d7062' }, gallery: { color: '#8a6f5a' }, stair: { color: '#a09484' }, terrace: { color: '#8f8a82' }, balcony: { color: '#8a8378' },
    beam: { color: '#9e9282' }, facade: { color: '#a59a8a' },
    wood: { color: '#5a3a26' }, darkwood: { color: '#3a2618' }, velvet: { color: '#7a1f2b' }, gold: { color: '#d9b24c', glow: 0.3 }, marble: { color: '#e4ddd0' },
    fabric: { color: '#5e2a36' }, rug: { color: '#5a1d26' }, glass: { color: '#cfe8f5', glow: 0.6, opacity: 0.5 }, lamp: { color: '#ffe2a8', glow: 3 },
    screen: { color: '#9fd3e6', glow: 2 }, bigscreen: { color: '#dfe9f2', glow: 2 }, console: { color: '#2b2f36' }, metal: { color: '#7c838c' }, steel: { color: '#aab2bb' },
    reactor: { color: '#7fe0ff', glow: 3 }, panel: { color: '#3c4048' }, switch: { color: '#ffcf5a', glow: 1.5 },
    car: { color: '#c8452f' }, tyre: { color: '#151515' }, shutter: { color: '#6e737a' },
    water: { color: '#3fa7d6', glow: 0.3, opacity: 0.7 }, tile: { color: '#d4dde0' }, pine: { color: '#26332a' }, slate: { color: '#2c3138' }, window: { color: '#ffc870', glow: 2.5 },
    machine: { color: '#2e8b57', glow: 1.2 }, vent: { color: '#1d2126' }, gate: { color: '#c9a24a' }, helipad: { color: '#3b3d40' }, hmark: { color: '#f2f2f2' },
    chopper: { color: '#2d3b45' }, rotor: { color: '#1a1d20' },
    stone: { color: '#8d8a84' }, path: { color: '#9a958c' }, grave: { color: '#a3a19b' }, dirt: { color: '#4a3d30' },
    bark: { color: '#4a3526' }, leaf: { color: '#6a4a24' }, leaf2: { color: '#8a5a22' }, grass: { color: '#5d6b3a' }, fire: { color: '#ff8a3c', glow: 4 }, log: { color: '#3e2a1c' },
    railsteel: { color: '#5d5048' }, sleeper: { color: '#3a2e26' }, wagon: { color: '#7a4a32' }, ground: { color: '#cfd5da' }, snow: { color: '#eef2f5' },
    plaster: { color: '#d9d1c2' }, concrete: { color: '#8f8c86' }, rust: { color: '#7a4a2e' }, terracotta: { color: '#b0603a' }, brass: { color: '#b8913a' },
    copper: { color: '#b56a3c' }, leather: { color: '#4a2a1c' }, mahogany: { color: '#4e2318' }, canvas: { color: '#c9b99a' }, plant: { color: '#3f6b3a' },
    paint: { color: '#c8c0a8' }, hardhat: { color: '#e0b020' }, extinguisher: { color: '#b3262b' }, paper: { color: '#a8865a' },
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
  const OPENING = { gap: { w: 4, h: null }, small: { w: 1.0, h: 'smallDoorHeight' }, door: { w: 1.5, h: 'doorHeight' }, double: { w: 3.2, h: 'doubleDoorHeight' }, shutter: { w: 5, h: 'shutterHeight' } };
  const YARD = { id: 'OUT', name: 'Outside', kind: 'yard', floor: 0, levels: [0], top: 99 };

  // ============================================================
  //  BUILD
  // ============================================================
  function build(def) {
    def = def || MAP;
    const errors = [], warnings = [];
    const sp = prepare(def);
    const byId = Object.fromEntries(sp.map(s => [s.id, s]));

    // the space under a point; with feet given, the one whose floor is closest. Outside counts as a space.
    const yardOk = p => inBound(p) && !sp.some(s => s.levels.includes(0) && !s.overYard && inPoly(p, s.poly));
    const spaceAt = (p, feet) => {
      const hit = sp.filter(s => walkable(s) && inside(s, p));
      if (yardOk(p)) hit.push(YARD);
      if (!hit.length) return null;
      if (feet === undefined) return hit[0];
      // stand on the highest floor you can step onto; if none, the closest one
      const reach = hit.filter(s => floorAt(s, p) <= feet + 0.5);
      if (reach.length) return reach.sort((a, b) => floorAt(b, p) - floorAt(a, p))[0];
      return hit.sort((a, b) => Math.abs(floorAt(a, p) - feet) - Math.abs(floorAt(b, p) - feet))[0];
    };

    const pieces = [], plan = [], frames = [], colliders = [], shutters = [];
    const trimSegs = [], exterior = [];   // full-height wall runs (for trim inside) and outer walls (for the facade)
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
        if (o.type !== 'shutter') link(A.id, B ? B.id : 'OUT');
        [A, B].forEach(x => { if (x && x.kind === 'room') { doorCount[x.id] = (doorCount[x.id] || 0) + 1; (doorsOf[x.id] = doorsOf[x.id] || []).push({ ...o, other: x === A ? (B ? B.id : 'OUT') : A.id }); } });
      });

      // 3. walls, railings, door frames
      const P = (iv, s) => add(iv.p0, mul(iv.u, s));
      let lo = band[0];   // lowest wall point on this level; the ground level may reach down to the yard where no basement space shares the wall
      const wt = x => x.wallTop ?? x.top;
      const push = (iv, s0, s1, z0, z1, type, ext0, ext1) => {
        z0 = Math.max(z0, lo); z1 = Math.min(z1, band[1]);
        if (s1 - s0 < 0.01 || z1 - z0 < 0.01) return;
        const piece = { p0: P(iv, s0), p1: P(iv, s1), z0, z1, type, ext0, ext1, level: L };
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
      // a wall with door holes cut into it
      const wallWithDoors = (iv, lowest, highest, A, B) => {
        const ops = iv.openings.slice().sort((p, q) => p.s0 - q.s0);
        let s = 0;
        ops.forEach(o => {
          const base = Math.max(floorAt(A, o.at), B ? floorAt(B, o.at) : 0);
          const bottom = o.outside ? Math.min(lowest, base - 0.2) : lowest;
          push(iv, s, o.s0, bottom, highest, 'wall', s === 0, false);
          if (s < o.s0) { plan.push({ p0: P(iv, s), p1: P(iv, o.s0), type: 'wall', level: L }); trimSegs.push({ a: P(iv, s), b: P(iv, o.s0), A, B, L }); }
          push(iv, o.s0, o.s1, bottom, base, 'wall', false, false);
          if (o.dh) {
            push(iv, o.s0, o.s1, base + o.dh, highest, 'wall', false, false);
            frames.push({ p0: P(iv, o.s0), p1: P(iv, o.s1), u: iv.u, base, dh: o.dh, w: o.w, level: L, shutter: o.type === 'shutter' });
          }
          if (o.type === 'shutter') {
            // half closed: the shutter comes down to 1 m above the floor, so nobody can get through
            shutters.push({ p0: P(iv, o.s0), p1: P(iv, o.s1), z0: base + 1.0, z1: base + o.dh, level: L });
            colliders.push({ a: P(iv, o.s0), b: P(iv, o.s1), r: 0.15, z0: base, z1: base + o.dh });
          }
          plan.push({ p0: P(iv, o.s0), p1: P(iv, o.s1), type: o.type === 'shutter' ? 'shutter' : o.type === 'gap' ? 'gap' : 'door', level: L });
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
          each1m(iv, (s0, s1, m) => { const f = floorAt(A, m); if (f > 0.05) push(iv, s0, s1, -0.3, f, 'wall', false, false); });
          plan.push({ p0: iv.p0, p1: iv.p1, type: 'open', level: L });
          return;
        }
        if (!B) {
          if (A.inRoom) {
            // stairs inside a room: a solid side down to the room floor, a railing on top where it is raised
            let anyRail = false;
            each1m(iv, (s0, s1, m) => {
              const f = floorAt(A, m), base = floorAt(A.room, m);
              push(iv, s0, s1, base - 0.2, f, 'wall', false, false);
              if (f - base > 0.35) { rail(iv, s0, s1, f); anyRail = true; }
            });
            plan.push({ p0: iv.p0, p1: iv.p1, type: anyRail ? 'rail' : 'open', level: L });
            return;
          }
          if (A.open === 'rail' || onVoid(A, iv)) {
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
            each1m(iv, (s0, s1, m) => { const f = floorAt(A, m); if (f > -0.4) return; push(iv, s0, s1, f - 0.2, 0.8, 'wall', false, false); any = true; });
            plan.push({ p0: iv.p0, p1: iv.p1, type: any ? 'wall' : 'open', level: L });
            return;
          }
          const lowA = Math.min(...fl(A)) - 0.2;
          if (A.kind !== 'stairs') exterior.push({ p0: iv.p0, p1: iv.p1, u: iv.u, L: iv.L, A, level: L });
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
    const yawOf = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    const M = (shape, name, folder, pos, size, yaw, mat, level, opts) => meshes.push({ shape, name, folder, pos: pos.map(round), size: size.map(round), yaw: round(yaw || 0), mat, level, ...(opts || {}) });
    pieces.forEach((p, i) => {
      const u = norm(sub(p.p1, p.p0));
      const a = p.ext0 ? sub(p.p0, mul(u, T / 2)) : p.p0, b = p.ext1 ? add(p.p1, mul(u, T / 2)) : p.p1;
      const c = lerp(a, b, 0.5), Lp = len(sub(b, a));
      M('cube', `${p.type === 'rail' ? 'Rail' : 'Wall'}_${i}`, p.type === 'wall' ? 'Walls' : 'Railings',
        [c[0], c[1], (p.z0 + p.z1) / 2], [Lp, p.type === 'rail' ? 0.08 : T, p.z1 - p.z0], yawOf(a, b), p.type === 'rail' ? 'rail' : 'wall', p.level);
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
        for (let k = 0; k < n; k++) { const q = lerp(p.p0, p.p1, (k + 0.5) / n); cyl(`Baluster_${i}_${k}`, 'Railings', q, base + 0.12, 0.13, p.z0 - base - 0.12, 'rail', p.level); }
        const c = lerp(p.p0, p.p1, 0.5), yaw = yawOf(p.p0, p.p1);
        M('cube', `Coping_${i}`, 'Railings', [c[0], c[1], p.z0 + 0.06], [Lr + 0.02, 0.3, 0.12], yaw, 'stone', p.level);
        M('cube', `RailBase_${i}`, 'Railings', [c[0], c[1], base + 0.06], [Lr + 0.02, 0.3, 0.12], yaw, 'stone', p.level);
      } else { const q = lerp(p.p0, p.p1, 0.5); cyl(`Baluster_${i}`, 'Railings', q, base, 0.05, 1.0, 'rail', p.level); }
    });

    // ---------- stairs: steps with a nosing lip, a stepped stringer on each side, newel posts with ball caps ----------
    sp.filter(s => s.kind === 'stairs').forEach(s => {
      const rise = Math.abs(s.h1 - s.h0), N = Math.ceil(rise / 0.2 - 1e-9), lo = s.inRoom ? s.room.floor - 0.2 : s.open === 'rail' ? null : Math.min(s.h0, s.h1) - 0.2;
      const lv = s.levels[0], mat = s.outdoor || s.basinStep ? 'stone' : 'stair';
      if (!N) return;
      s.riser = rise / N;
      for (let k = 0; k < N; k++) {
        const f = pathFrame(s, s.L * (k + 0.5) / N), c = f.p, yaw = Math.atan2(f.t[1], f.t[0]) * 180 / Math.PI, run = s.L / N * (s.path ? 1.35 : 1);
        const topZ = s.h0 + (s.h1 - s.h0) * ((s.h1 > s.h0 ? k + 1 : k) / N), b = lo === null ? topZ - 0.35 : lo;
        M('cube', `${s.id}_Step${k}`, 'Stairs', [c[0], c[1], (b + topZ) / 2], [run + 0.01, s.width, topZ - b], yaw, mat, lv);
        // the nosing sits on the front (downhill) edge of each tread
        const down = s.h1 > s.h0 ? -1 : 1, nz = add(c, mul(f.t, down * (s.L / N) / 2));
        M('cube', `${s.id}_Nosing${k}`, 'Stairs', [nz[0], nz[1], topZ - 0.02], [0.08, s.width + 0.04, 0.05], yaw, 'stone', lv);
        if (!s.outdoor && !s.basinStep) [-1, 1].forEach(sg => { const q = add(c, mul(f.n, sg * (s.width / 2 + 0.05))); M('cube', `${s.id}_Stringer${k}_${sg > 0 ? 'R' : 'L'}`, 'Stairs', [q[0], q[1], topZ - 0.1], [run + 0.02, 0.1, 0.4], yaw, 'darkwood', lv); });
      }
      if (s.inRoom === 'HALL' || s.openTo === 'HALL') [0, s.L].forEach((d, e) => [-1, 1].forEach(sg => {
        const f = pathFrame(s, Math.min(Math.max(d, 0.05), s.L - 0.05)), q = add(f.p, mul(f.n, sg * (s.width / 2 - 0.05))), z = floorAt(s, f.p);
        box(`${s.id}_Newel${e}${sg > 0 ? 'R' : 'L'}`, 'Stairs', q, z, [0.3, 0.3, 1.25], 0, 'darkwood', lv, 0.2);
        ball(`${s.id}_NewelCap${e}${sg > 0 ? 'R' : 'L'}`, 'Stairs', q, z + 1.25, 0.3, 'darkwood', lv);
      }));
      if (s.gate) M('cube', `${s.id}_Gate`, 'Gates', [s.gate[0], s.gate[1], s.h0 + 1.3], [s.width - 0.2, 0.08, 2.6], 0, 'gate', 1);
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
    // balcony: 8 pillars round the void (3 per side), 6 columns below where the hall floor is solid, deep beams under the edge
    const PILLARS = [[29.55, 12.55], [36, 12.55], [42.45, 12.55], [29.55, 19], [42.45, 19], [29.55, 25.45], [36, 25.45], [42.45, 25.45]];
    PILLARS.forEach((p, i) => column(`Balcony_Pillar${i}`, 'Balcony', p, ZU, ZU + HR, 0.7, 1));
    PILLARS.forEach((p, i) => { const s2 = spaceAt(p, ZG); if (s2 && s2.id === 'HALL') column(`Hall_Column${i}`, 'Balcony', p, ZG, ZU - 0.2, 0.7, 0); });
    edges(VOID).forEach(([a, b], i) => { const n = perp(norm(sub(b, a))), c = lerp(a, b, 0.5), q = inPoly(add(c, mul(n, 0.4)), VOID) ? mul(n, -0.3) : mul(n, 0.3); M('cube', `Balcony_Beam${i}`, 'Balcony', [c[0] + q[0], c[1] + q[1], ZU - 0.5], [len(sub(b, a)) + 0.6, 0.6, 0.6], yawOf(a, b), 'plaster', 0); });
    // the chandelier hangs from the upper ceiling into the middle of the void; its bottom stays 4.5 m above the hall floor
    {
      const c = [36, 19], bot = ZG + 4.5;
      box('Chandelier_Chain', 'Props/Hall', c, bot + 1.2, [0.08, 0.08, ZU + HR - bot - 1.2], 0, 'metal', 1);
      cyl('Chandelier_Ring', 'Props/Hall', c, bot, 3.2, 0.25, 'gold', 0);
      cyl('Chandelier_Lights', 'Props/Hall', c, bot + 0.25, 2.8, 0.2, 'lamp', 0);
      cyl('Chandelier_Tier2', 'Props/Hall', c, bot + 0.45, 2.2, 0.35, 'gold', 0);
      cyl('Chandelier_Tier3', 'Props/Hall', c, bot + 0.8, 1.2, 0.4, 'gold', 0);
      cone('Chandelier_Crown', 'Props/Hall', c, bot + 1.2, 0.8, 0.5, 'gold', 0);
      cyl('Chandelier_Medallion', 'Ceilings/Medallions', c, ZU + HR - 0.1, 3.4, 0.1, 'plaster', 1);
      cyl('Chandelier_Medallion2', 'Ceilings/Medallions', c, ZU + HR - 0.2, 2.2, 0.1, 'plaster', 1);
    }

    // ---------- wall trim inside: baseboard, chair rail, crown moulding, raised panels, hall pilasters ----------
    const BARE = new Set(['VAULT', 'GAR']);                           // industrial rooms: no wood trim
    const PANEL = new Set(['HALL', 'LNG', 'DISC', 'GALL']), TALLPANEL = new Set(['HALL', 'GALL']);
    const nearFrame = (q, lv, d) => frames.some(f => f.level === lv && len(sub(lerp(f.p0, f.p1, 0.5), q)) < f.w / 2 + d);
    trimSegs.forEach((seg, k) => [seg.A, seg.B].forEach((S, side) => {
      if (!S || S.kind === 'stairs' || S.open || S.basin || S.levels.length > 1 && seg.L === -1) return;
      const Ls = len(sub(seg.b, seg.a)); if (Ls < 0.5) return;
      const n = into(seg, S), o = T / 2, lv = seg.L, id = `${k}_${side}`, base = S.levels.includes(-1) && !S.levels.includes(0) || BARE.has(S.id);
      const f = S.slope ? null : S.floor, top = S.top, tag = { trim: true };
      if (f !== null) strip(`Base_${id}`, 'Trim', seg.a, seg.b, n, o, f, f + 0.2, 0.03, base ? 'concrete' : 'darkwood', lv, tag);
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
          const pa = sub(q, mul(norm(sub(seg.b, seg.a)), 0.3)), pb = add(q, mul(norm(sub(seg.b, seg.a)), 0.3)), pa2 = sub(q, mul(norm(sub(seg.b, seg.a)), 0.42)), pb2 = add(q, mul(norm(sub(seg.b, seg.a)), 0.42));
          strip(`Pilaster_${id}_${j}`, 'Trim', pa, pb, n, o, f, top - 0.3, 0.15, 'marble', lv, tag);
          strip(`PilasterBase_${id}_${j}`, 'Trim', pa2, pb2, n, o, f, f + 0.45, 0.24, 'marble', lv, tag);
          strip(`PilasterCap_${id}_${j}`, 'Trim', pa2, pb2, n, o, top - 0.75, top - 0.3, 0.24, 'marble', lv, tag);
        }
      }
    }));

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
      const leaf = (i, sg, mid, yaw, f, hinge, swing) => M('cube', `DoorLeaf_${i}_${sg > 0 ? 'R' : 'L'}`, 'DoorLeaves', [mid[0], mid[1], f.base + (f.dh - 0.05) / 2], [f.w / 2 - 0.04, 0.07, f.dh - 0.05], yaw, 'darkwood', f.level,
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
    const freeWall = (room, at) => !doorBlock(at, lvlsOf(room), 1.9, 0.6) && !(def.chainSpots || []).some(c => len(sub(c.at, at)) < 1.4);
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
    const painting = (room, at, w, h, zc) => putWall(room, at, (p, lv, z) => {
      const W = wallNear(room, at), q = add(at, mul(W.n, T / 2 - W.d + 0.05)), q2 = add(at, mul(W.n, T / 2 - W.d + 0.09));
      M('cube', nm(room, 'Frame'), F(room), [q[0], q[1], z + zc], [w, 0.08, h], W.yaw, 'gold', lv, MORPH);
      M('cube', nm(room, 'Canvas'), F(room), [q2[0], q2[1], z + zc], [w - 0.16, 0.02, h - 0.16], W.yaw, 'canvas', lv, MORPH);
    });
    const crate = (room, at, s) => put(room, at, 0.4, (p, lv, z) => { box(nm(room, 'Crate'), F(room), p, z, [s, s, s], 0, 'wood', lv, 0, MORPH); box(nm(room, 'CrateBand'), F(room), p, z + s * 0.45, [s + 0.03, s + 0.03, 0.08], 0, 'darkwood', lv, 0, MORPH); });
    const drum = (room, at) => put(room, at, 0.35, (p, lv, z) => { cyl(nm(room, 'Drum'), F(room), p, z, 0.6, 0.9, 'rust', lv, 0, MORPH); cyl(nm(room, 'DrumRing'), F(room), p, z + 0.3, 0.64, 0.05, 'metal', lv, 0, MORPH); cyl(nm(room, 'DrumRing'), F(room), p, z + 0.6, 0.64, 0.05, 'metal', lv, 0, MORPH); });
    const small = (room, at, shape, size, mat, lift) => put(room, at, Math.max(size[0], size[1]) / 2, (p, lv, z) => {
      if (shape === 'cylinder') cyl(nm(room, 'Item'), F(room), p, z + (lift || 0), size[0], size[2], mat, lv, 0, MORPH);
      else if (shape === 'sphere') ball(nm(room, 'Item'), F(room), p, z + (lift || 0), size[0], mat, lv, MORPH);
      else box(nm(room, 'Item'), F(room), p, z + (lift || 0), size, 0, mat, lv, 0, MORPH);
    });
    const onTop = (room, at, shape, size, mat, lift) => { const p = P3(room, at), lv = lvOf(room); if (shape === 'cylinder') cyl(nm(room, 'Item'), F(room), p, p[2] + lift, size[0], size[2], mat, lv, 0, MORPH); else box(nm(room, 'Item'), F(room), p, p[2] + lift, size, 0, mat, lv, 0, MORPH); };
    const cluster = (pts, fn) => pts.forEach(fn);
    const shelf = (room, at, w, h, mat) => put(room, at, 0.3, (p, lv, z) => {
      const W = wallNear(room, at), q = add(at, mul(W.n, 0.25 - W.d + T / 2));
      box(nm(room, 'Shelf'), F(room), q, z, [w, 0.45, h], W.yaw, mat || 'darkwood', lv, 0);
      colliders.push({ a: add(q, mul(W.u, -w / 2 + 0.2)), b: add(q, mul(W.u, w / 2 - 0.2)), r: 0.25, z0: z, z1: z + h });
      for (let k = 1; k < Math.floor(h / 0.45); k++) { const r2 = add(q, mul(W.n, 0.2)); box(nm(room, 'ShelfBoard'), F(room), r2, z + k * 0.45, [w - 0.1, 0.06, 0.04], W.yaw, 'wood', lv); }
    }, { wall: true, span: w / 2 });
    const fireplace = (room, at) => put(room, at, 0.6, (p, lv, z) => {
      const W = wallNear(room, at), b = add(at, mul(W.n, T / 2 - W.d)), fw = mul(W.n, 1);
      const P = (along, out) => add(add(b, mul(W.u, along)), mul(fw, out));
      box(nm(room, 'Hearth'), F(room), P(0, 0.45), z, [2.6, 0.9, 0.1], W.yaw, 'stone', lv);
      [-1, 1].forEach(sg => box(nm(room, 'FireJamb'), F(room), P(sg * 1.05, 0.3), z, [0.4, 0.6, 1.3], W.yaw, 'marble', lv));
      box(nm(room, 'FireBack'), F(room), P(0, 0.08), z, [1.7, 0.16, 1.3], W.yaw, 'slate', lv);
      box(nm(room, 'Fire'), F(room), P(0, 0.35), z + 0.1, [1.0, 0.4, 0.35], W.yaw, 'fire', lv);
      box(nm(room, 'Mantel'), F(room), P(0, 0.38), z + 1.3, [2.9, 0.76, 0.14], W.yaw, 'marble', lv);
      box(nm(room, 'Overmantel'), F(room), P(0, 0.1), z + 1.44, [2.1, 0.2, 1.9], W.yaw, 'marble', lv);
      box(nm(room, 'OvermantelCap'), F(room), P(0, 0.14), z + 3.34, [2.4, 0.28, 0.16], W.yaw, 'marble', lv);
      colliders.push({ a: P(-1.2, 0.35), b: P(1.2, 0.35), r: 0.45, z0: z, z1: z + 1.5 });
    }, { wall: true, span: 1.4 });
    const lamp = (room, at) => put(room, at, 0.3, (p, lv, z) => { cyl(nm(room, 'LampBase'), F(room), p, z, 0.35, 0.05, 'brass', lv, 0, MORPH); cyl(nm(room, 'LampPole'), F(room), p, z, 0.05, 1.5, 'brass', lv, 0, MORPH); cone(nm(room, 'LampShade'), F(room), p, z + 1.4, 0.5, 0.4, 'lamp', lv, MORPH); });
    const clock = (room, at) => put(room, at, 0.4, (p, lv, z) => {
      const W = wallNear(room, at), q = add(at, mul(W.n, 0.25 - W.d + T / 2)), f2 = add(q, mul(W.n, 0.24));
      box(nm(room, 'Clock'), F(room), q, z, [0.6, 0.45, 2.2], W.yaw, 'darkwood', lv, 0.35, MORPH);
      box(nm(room, 'ClockFace'), F(room), f2, z + 1.6, [0.4, 0.03, 0.4], W.yaw, 'gold', lv, 0, MORPH);
      box(nm(room, 'ClockHood'), F(room), q, z + 2.2, [0.7, 0.5, 0.2], W.yaw, 'darkwood', lv, 0, MORPH);
    }, { wall: true });
    const console2 = (room, at, w) => put(room, at, 0.3, (p, lv, z) => {
      const W = wallNear(room, at), q = add(at, mul(W.n, 0.2 - W.d + T / 2));
      box(nm(room, 'Console'), F(room), q, z + 0.78, [w, 0.4, 0.07], W.yaw, 'darkwood', lv);
      [-1, 1].forEach(sg => box(nm(room, 'ConsoleLeg'), F(room), add(q, mul(W.u, sg * (w / 2 - 0.1))), z, [0.08, 0.36, 0.78], W.yaw, 'darkwood', lv));
      colliders.push({ a: add(q, mul(W.u, -w / 2 + 0.2)), b: add(q, mul(W.u, w / 2 - 0.2)), r: 0.2, z0: z, z1: z + 0.85 });
      [-0.4, 0, 0.4].forEach((d, k) => { const r2 = add(q, mul(W.u, d * (w / 2))); if (k === 1) ball(nm(room, 'Vase'), F(room), r2, z + 0.85, 0.3, 'marble', lv, MORPH); else cyl(nm(room, 'Candle'), F(room), r2, z + 0.85, 0.12, 0.35, 'brass', lv, 0, MORPH); });
    }, { wall: true, span: w / 2 });
    const bench = (room, at, yaw, mat) => put(room, at, 1.0, (p, lv, z) => { box(nm(room, 'Bench'), F(room), p, z + 0.38, [2.2, 0.55, 0.08], yaw, mat || 'darkwood', lv, 0.6); [-1, 1].forEach(sg => box(nm(room, 'BenchLeg'), F(room), add(p, rot([sg * 0.95, 0], yaw)), z, [0.12, 0.5, 0.38], yaw, mat || 'darkwood', lv)); });

    // ---------- ground floor (+1.5) ----------
    // Grand Hall: twin fireplaces, red runner, benches, marble side tables with candlesticks, tall portraits, urns with palms
    fireplace('HALL', [22.4, 13.8]); fireplace('HALL', [49.6, 3.0]);
    box('Hall_Runner', 'Props/HALL', [36, 25.5], ZG, [3, 20, 0.02], 0, 'rug', 0);
    bench('HALL', [31, 31], 90); bench('HALL', [41, 31], 90);
    table('HALL', [28, 34.6], [1.4, 0.6, 0.85], 0, 'marble'); table('HALL', [44, 34.6], [1.4, 0.6, 0.85], 0, 'marble');
    [[27.6, 34.6], [28, 34.6], [28.4, 34.6], [43.6, 34.6], [44, 34.6], [44.4, 34.6]].forEach(q => onTop('HALL', q, 'cylinder', [0.1, 0.1, 0.4], 'brass', 0.85));
    [[25, 35.9], [29, 35.9], [43, 35.9], [47, 35.9], [31, 0.1], [41, 0.1]].forEach(q => painting('HALL', q, 1.6, 2.5, 3.2));
    [[31.5, 35], [40.5, 35], [29.2, 16.4], [42.8, 16.4]].forEach(q => urn('HALL', q));
    // Cinema: gold proscenium round the screen, valance, aisle lights, posters, booth window, ferns
    box('Cinema_ProsceniumTop', 'Props/CIN', [21.55, 9], ZB + 7.3, [0.35, 14, 0.7], 0, 'gold', 0);
    box('Cinema_Valance', 'Props/CIN', [21.4, 9], ZB + 7.6, [0.2, 13.4, 0.9], 0, 'velvet', 0);
    [2.4, 15.6].forEach((y, k) => box(`Cinema_ProsceniumPost${k}`, 'Props/CIN', [21.55, y], ZB, [0.35, 0.5, 8.0], 0, 'gold', 0));
    box('Cinema_Screen', 'Props/CIN', [21.75, 9], ZB + 1.2, [0.1, 13.6, 5.8], 0, 'bigscreen', 0);
    { const s = byId.CIN.slope; for (let d = 0.5; d < s.L; d += 1.4) [-0.75, 0.75].forEach((o, k) => { const q = add(add(s.from, mul(s.u, d)), mul(s.n, o)); box(`Cinema_AisleLight_${round(d)}_${k}`, 'Props/CIN', q, floorAt(byId.CIN, q), [0.2, 0.08, 0.05], 0, 'lamp', 0); }); }
    [[2.1, 6.5], [2.1, 8.6], [2.1, 10.7], [2.1, 12.8]].forEach(q => painting('CIN', q, 0.9, 1.3, 2.0));
    box('Cinema_BoothWindow', 'Props/CIN', [2.14, 9], ZG + 4.2, [0.05, 2, 0.8], 0, 'glass', 0);
    [[20.6, 3.4], [19.6, 3.0], [20.6, 13.6]].forEach(q => plant('CIN', q, false));
    // Cinema seats: rows on the tiers facing the screen (east)
    {
      const s = byId.CIN.slope;
      for (let k = 0; k < s.steps; k++) {
        const d = s.L * (k + 0.55) / s.steps, z = s.h0 + (s.h1 - s.h0) * (k + 0.5) / s.steps;
        [[-6, -0.9], [0.9, 6]].forEach(([t0, t1], side) => {
          const pts = []; for (let t = t0; t <= t1 + 0.01; t += 0.5) pts.push(add(add(s.from, mul(s.n, t)), mul(s.u, d - s.curve * (t / s.half) ** 2)));
          for (let i = 0; i + 1 < pts.length; i += 2) {
            const a = pts[i], b = pts[Math.min(i + 2, pts.length - 1)], c = lerp(a, b, 0.5);
            M('cube', `Cinema_Seat${k}_${side}_${i}`, 'Props/CIN', [c[0], c[1], z + 0.22], [len(sub(b, a)), 0.6, 0.44], yawOf(a, b), 'velvet', 0);
            const bk = add(c, mul(s.u, -0.3)); M('cube', `Cinema_SeatBack${k}_${side}_${i}`, 'Props/CIN', [bk[0], bk[1], z + 0.7], [len(sub(b, a)), 0.12, 0.6], yawOf(a, b), 'velvet', 0);
            colliders.push({ a, b, r: 0.35, z0: z, z1: z + 1 });
          }
        });
      }
    }
    // Discussion room: oval table, 10 high-back chairs, bookshelves, valley maps, projector wall, status desk, plants
    box('Disc_ProjectorWall', 'Props/DISC', [2.3, 27.5], ZG + 1.0, [0.06, 9, 3.0], 0, 'bigscreen', 0);
    box('Disc_Projector', 'Props/DISC', [12, 27.5], ZG + HG - 0.6, [0.6, 0.6, 0.3], 0, 'console', 0);
    M('cylinder', 'Disc_TableTop', 'Props/DISC', [12, 27.5, ZG + 0.74], [8.6, 3.0, 0.08], 0, 'mahogany', 0);
    [9.5, 14.5].forEach((x, k) => box(`Disc_TablePedestal${k}`, 'Props/DISC', [x, 27.5], ZG, [0.6, 0.6, 0.7], 0, 'mahogany', 0));
    colliders.push({ a: [9, 27.5], b: [15, 27.5], r: 1.3, z0: ZG, z1: ZG + 0.8 });
    for (let k = 0; k < 10; k++) { const a = (k + 0.5) / 10 * 2 * Math.PI, q = [12 + Math.cos(a) * 5.2, 27.5 + Math.sin(a) * 2.4]; chair('DISC', q, Math.atan2(Math.sin(a), Math.cos(a)) * 180 / Math.PI - 90, 'leather'); }
    box('Disc_Desk', 'Props/DISC', [17, 32.4], ZG, [3.2, 1.0, 0.8], 0, 'darkwood', 0, 0.6);
    box('Disc_DeskScreen', 'Props/DISC', [17, 32.6], ZG + 0.8, [1.6, 0.08, 0.6], 0, 'screen', 0);
    shelf('DISC', [8, 33.65], 2.4, 2.6); shelf('DISC', [11, 33.65], 2.4, 2.6); shelf('DISC', [6.5, 21.35], 2.4, 2.6); shelf('DISC', [19.6, 21.35], 2.4, 2.6);
    [[6.5, 33.9], [9.5, 33.9], [12.5, 33.9], [15.5, 33.9]].forEach(q => painting('DISC', q, 1.4, 1.0, 3.6));
    [[3.4, 22.2], [20.8, 24.0]].forEach(q => plant('DISC', q, true));
    // Vault: round door, shops, lockers, deposit boxes, gold bars, crates (no plants, no paintings)
    cyl('Vault_Ring', 'Props/VAULT', [60, 9], ZG, 5, 0.3, 'steel', 0, 2.5);
    M('cylinder', 'Vault_Door', 'Props/VAULT', [60, 9, ZG + 1.4], [2.6, 2.6, 2.2], 0, 'steel', 0);
    box('Vault_PlayerShop', 'Props/VAULT', [53.5, 6], ZG, [0.9, 5, 1.05], 0, 'darkwood', 0, 0.5);
    box('Vault_DemonShop', 'Props/VAULT', [66.5, 6], ZG, [0.9, 5, 1.05], 0, 'velvet', 0, 0.5);
    for (let i = 0; i < 5; i++) box(`Vault_Locker${i}`, 'Props/VAULT', [56 + i * 1.3, 2.5], ZG, [1.2, 0.6, 2.2], 0, 'steel', 0, 0.4);
    box('Vault_DepositWall', 'Props/VAULT', [69.65, 7.5], ZG, [0.5, 6, 3.0], 0, 'steel', 0);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) box(`Vault_Deposit_${r}_${c}`, 'Props/VAULT', [69.38, 5 + c], ZG + 0.4 + r * 0.9, [0.06, 0.85, 0.7], 0, 'metal', 0);
    cluster([[63, 3.6], [64.3, 3.6], [63.6, 4.6]], q => small('VAULT', q, 'cube', [0.9, 0.5, 0.35], 'gold'));
    cluster([[57.5, 13.8], [58.8, 13.8], [58.1, 14.9], [60.1, 13.9]], q => crate('VAULT', q, 0.8));
    // Kitchen: island, stove with a copper hood, counters, cabinets, pantry shelf; pots, pans, buckets, sacks, barrels, herbs
    box('Kitchen_CounterE', 'Props/KITCH', [69.3, 27.5], ZG, [0.8, 10, 0.95], 0, 'marble', 0, 0.4);
    box('Kitchen_CounterS', 'Props/KITCH', [60, 33.3], ZG, [12, 0.8, 0.95], 0, 'marble', 0, 0.4);
    box('Kitchen_Island', 'Props/KITCH', [60, 27.5], ZG, [5, 2, 0.95], 0, 'wood', 0, 1.2);
    box('Kitchen_IslandTop', 'Props/KITCH', [60, 27.5], ZG + 0.95, [5.2, 2.2, 0.06], 0, 'marble', 0);
    box('Kitchen_Stove', 'Props/KITCH', [64, 21.6], ZG, [2.4, 0.8, 0.95], 0, 'stone', 0, 0.5);
    box('Kitchen_HoodLow', 'Props/KITCH', [64, 21.6], ZG + 2.0, [2.6, 1.0, 0.4], 0, 'copper', 0);
    box('Kitchen_HoodHigh', 'Props/KITCH', [64, 21.45], ZG + 2.4, [1.4, 0.6, 1.4], 0, 'copper', 0);
    box('Kitchen_Fridge', 'Props/KITCH', [67.5, 21.7], ZG, [1.2, 0.8, 2.1], 0, 'steel', 0, 0.6);
    for (let k = 0; k < 4; k++) box(`Kitchen_Cabinet${k}`, 'Props/KITCH', [69.5, 23.5 + k * 2.3], ZG + 1.9, [0.4, 2.1, 0.9], 0, 'wood', 0);
    shelf('KITCH', [50.35, 33], 2.0, 2.4, 'wood');
    cluster([[58.4, 27.2], [59.4, 27.8], [60.4, 27.2], [61.4, 27.8], [62.2, 27.3]], q => onTop('KITCH', q, 'cylinder', [0.4, 0.4, 0.3], 'copper', 1.01));
    box('Kitchen_PotRack', 'Props/KITCH', [60, 27.5], ZG + 2.6, [4, 0.1, 0.08], 0, 'metal', 0);
    [58.5, 59.5, 60.5, 61.5].forEach((x, k) => box(`Kitchen_Pan${k}`, 'Props/KITCH', [x, 27.5], ZG + 2.1, [0.36, 0.04, 0.45], 0, 'copper', 0, 0, MORPH));
    cluster([[52, 32.6], [52.8, 32.2], [51.6, 31.8]], q => small('KITCH', q, 'cylinder', [0.4, 0.4, 0.4], 'wood'));
    cluster([[51.3, 22.5], [52.1, 22.3], [51.6, 23.3], [52.6, 23.1]], q => small('KITCH', q, 'cube', [0.55, 0.4, 0.7], 'canvas'));
    cluster([[65.5, 30.6], [66.6, 30.6], [66, 31.6]], q => small('KITCH', q, 'cylinder', [0.7, 0.7, 0.9], 'wood'));
    cluster([[56, 33.3], [57, 33.3], [58, 33.3]], q => onTop('KITCH', q, 'cylinder', [0.22, 0.22, 0.22], 'terracotta', 0.95));
    // porch: benches, wall lanterns, urns, a coat stand, an umbrella stand
    [[32.4, 40.2], [39.6, 40.2]].forEach(q => bench('ENTRY', q, 90, 'stone'));
    [[31.1, 41], [40.9, 41]].forEach((q, k) => box(`Entry_Lantern${k}`, 'Props/ENTRY', q, ZP + 2.2, [0.25, 0.25, 0.45], 0, 'lamp', 0));
    [[31.9, 42.7], [40.1, 42.7], [32.0, 37.6], [40.0, 37.6]].forEach(q => urn('ENTRY', q));
    small('ENTRY', [32.1, 41.6], 'cylinder', [0.4, 0.4, 1.8], 'darkwood'); small('ENTRY', [39.9, 41.6], 'cylinder', [0.35, 0.35, 0.6], 'brass');
    // passages: console tables, painting rows, planters
    [['WP', [9.4, 16.3], [[8.5, 16.1], [10.3, 16.1], [5.5, 20.9], [8, 20.9], [19.5, 20.9]], [[2.7, 20.3]]],
     ['EP', [66.5, 16.3], [[65.3, 16.1], [67.7, 16.1], [63.5, 20.9], [66, 20.9], [52.5, 20.9]], [[69.3, 20.3], [69.3, 16.8]]],
     ['UWP', [19.5, 16.3], [[18.3, 16.1], [20.7, 16.1], [9.5, 20.9], [11.5, 20.9], [20.5, 20.9]], [[21.2, 20.2], [12, 16.8]]],
     ['UEP', [52.5, 16.3], [[51.3, 16.1], [53.7, 16.1], [61, 20.9], [63, 20.9], [51.5, 20.9]], [[50.8, 20.2], [60, 16.8]]]].forEach(([room, con, pics, pots]) => {
      console2(room, con, 1.8); pics.forEach(q => painting(room, q, 1.1, 0.8, 1.9)); pots.forEach(q => plant(room, q, false));
    });

    // ---------- upper floor (+9) ----------
    // balcony: sofas on the walkways, console tables, grandfather clocks, painting rows, ivy planters at the corner pillars, rugs
    box('UH_RugW', 'Props/UH', [26, 19], ZU, [3.6, 7, 0.02], 0, 'rug', 1); box('UH_RugE', 'Props/UH', [46, 22], ZU, [3.6, 6, 0.02], 0, 'rug', 1);
    sofa('UH', [25.4, 19], 90); sofa('UH', [46.6, 22], -90);
    console2('UH', [22.45, 15], 1.8); console2('UH', [22.45, 22], 1.8); console2('UH', [49.55, 22.5], 1.8);
    clock('UH', [22.5, 34.8]); clock('UH', [49.5, 34.8]);
    [[27.5, 0.1], [31, 0.1], [41, 0.1], [44.5, 0.1], [22.1, 13], [22.1, 16.5], [22.1, 20], [22.1, 23.5], [49.9, 19.5], [49.9, 23], [49.9, 13]].forEach(q => painting('UH', q, 1.3, 1.0, 2.0));
    [[28.4, 11.4], [43.6, 11.4], [28.4, 26.6], [43.6, 26.6]].forEach(q => plant('UH', q, false));
    // Gallery: pedestals with busts, glass cases, stanchions, a viewing bench, a salon wall of paintings, pedestal ferns
    box('Gallery_Carpet', 'Props/GALL', [36, 32], ZU, [12, 3, 0.02], 0, 'rug', 1);
    [[33.5, 29.4], [36, 29.4], [38.5, 29.4], [33.5, 34.6], [38.5, 34.6]].forEach(q => put('GALL', q, 0.4, (p, lv, z) => {
      box(nm('GALL', 'PedestalBase'), 'Props/GALL', p, z, [0.7, 0.7, 0.15], 0, 'marble', lv, 0.4);
      box(nm('GALL', 'Pedestal'), 'Props/GALL', p, z + 0.15, [0.5, 0.5, 0.8], 0, 'marble', lv);
      box(nm('GALL', 'PedestalTop'), 'Props/GALL', p, z + 0.95, [0.66, 0.66, 0.15], 0, 'marble', lv);
      ball(nm('GALL', 'Bust'), 'Props/GALL', p, z + 1.1, 0.55, 'marble', lv, MORPH);
    }));
    [[34.2, 32], [37.8, 32]].forEach(q => put('GALL', q, 0.5, (p, lv, z) => { box(nm('GALL', 'CaseBase'), 'Props/GALL', p, z, [1.0, 0.7, 0.9], 0, 'darkwood', lv, 0.5); box(nm('GALL', 'CaseGlass'), 'Props/GALL', p, z + 0.9, [0.96, 0.66, 0.6], 0, 'glass', lv); }));
    bench('GALL', [36, 32.9], 0, 'velvet');
    [33, 36, 39].forEach(x => put('GALL', [x, 30.5], 0.1, (p, lv, z) => { cyl(nm('GALL', 'Stanchion'), 'Props/GALL', p, z, 0.08, 1.0, 'gold', lv); }));
    box('Gallery_Rope', 'Props/GALL', [36, 30.5], ZU + 0.85, [6, 0.04, 0.04], 0, 'velvet', 1);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const w = [1.6, 1.0, 1.3, 0.8, 1.4, 1.1][(c + r) % 6], h = [1.1, 1.4, 0.9, 1.2, 0.8, 1.0][(c * 2 + r) % 6]; painting('GALL', [30.4 + c * 2.25, 35.9], w, h, 1.3 + r * 1.5); }
    for (let c = 0; c < 4; c++) painting('GALL', [31.5 + c * 3, 28.1], 1.4, 1.1, 2.0);
    [[32.6, 34.9], [39.4, 34.9]].forEach(q => plant('GALL', q, true));
    // Pool: loungers, towel racks, side tables, palms and ferns in stone pots
    [[3.4, 6.6], [3.4, 9], [3.4, 11.4]].forEach(q => put('POOL', q, 0.5, (p, lv, z) => { box(nm('POOL', 'Lounger'), 'Props/POOL', p, z + 0.25, [2, 0.75, 0.12], 90, 'wood', lv, 0, MORPH); box(nm('POOL', 'LoungerBack'), 'Props/POOL', add(p, [0, -0.85]), z + 0.3, [0.7, 0.3, 0.5], 0, 'wood', lv, 0, MORPH); box(nm('POOL', 'LoungerLegs'), 'Props/POOL', p, z, [1.8, 0.6, 0.25], 90, 'wood', lv, 0, MORPH); }));
    put('POOL', [12, 14.7], 0.5, (p, lv, z) => { box(nm('POOL', 'Lounger'), 'Props/POOL', p, z + 0.25, [2, 0.75, 0.12], 0, 'wood', lv, 0, MORPH); box(nm('POOL', 'LoungerLegs'), 'Props/POOL', p, z, [1.8, 0.6, 0.25], 0, 'wood', lv, 0, MORPH); });
    [[11, 2.9], [14, 2.9]].forEach(q => put('POOL', q, 0.4, (p, lv, z) => { box(nm('POOL', 'TowelRack'), 'Props/POOL', p, z, [1.2, 0.3, 1.2], 0, 'wood', lv, 0.4); box(nm('POOL', 'Towel'), 'Props/POOL', p, z + 0.5, [1.0, 0.34, 0.6], 0, 'canvas', lv, 0, MORPH); }));
    cluster([[3.4, 7.8], [3.4, 10.2], [13.6, 14.7]], q => small('POOL', q, 'cylinder', [0.5, 0.5, 0.5], 'marble'));
    [[20.6, 3.2], [20.6, 14.6], [17.2, 2.8], [19.4, 14.9]].forEach(q => plant('POOL', q, true));
    // Security and Comms: monitor banks, chairs, cabinets, cable piles, chart frames, one wilted plant
    box('Sec_CameraWall', 'Props/SEC', [5.8, 27.5], ZU + 1.0, [0.08, 10, 2.4], 0, 'screen', 1);
    box('Sec_Console', 'Props/SEC', [8.5, 27.5], ZU, [1.0, 8, 1.0], 0, 'console', 1, 0.6);
    box('Sec_LockPanel', 'Props/SEC', [14, 33.7], ZU + 1.2, [1.2, 0.1, 0.8], 0, 'switch', 1);
    [[8.5, 24.5], [8.5, 30.5]].forEach((q, k) => box(`Sec_Reels${k}`, 'Props/SEC', q, ZU + 1.0, [0.6, 0.8, 0.5], 0, 'metal', 1));
    cluster([[9.8, 24.5], [9.8, 27.5], [9.8, 29.6]], q => chair('SEC', q, 90, 'leather'));
    put('SEC', [21.5, 33.2], 0.4, (p, lv, z) => { box(nm('SEC', 'Cabinet'), 'Props/SEC', p, z, [0.6, 0.7, 1.4], 0, 'steel', lv, 0.4); });
    onTop('SEC', [21.5, 33.2], 'cylinder', [0.3, 0.3, 0.35], 'plant', 1.4);
    cluster([[11, 25], [11.4, 28.8], [10.8, 26.8]], q => small('SEC', q, 'cube', [0.6, 0.5, 0.12], 'tyre'));
    [[7, 21.1], [10, 21.1], [12.5, 21.1]].forEach(q => painting('SEC', q, 1.0, 0.7, 1.9));
    cluster([[58, 10.3], [60, 10.3], [62, 10.3]], q => chair('COMMS', q, 180, 'leather'));
    box('Comms_Radio', 'Props/COMMS', [60, 2.6], ZU, [8, 0.8, 1.1], 0, 'console', 1, 0.5);
    box('Comms_RadioScreen', 'Props/COMMS', [60, 2.3], ZU + 1.1, [7, 0.08, 0.9], 0, 'screen', 1);
    box('Comms_Desk', 'Props/COMMS', [60, 9], ZU, [6, 1.4, 0.8], 0, 'darkwood', 1, 0.8);
    [[58, 9], [60, 9], [62, 9]].forEach((q, k) => box(`Comms_Transceiver${k}`, 'Props/COMMS', q, ZU + 0.8, [0.9, 0.6, 0.35], 0, 'metal', 1));
    put('COMMS', [68.6, 10], 0.4, (p, lv, z) => box(nm('COMMS', 'Cabinet'), 'Props/COMMS', p, z, [0.7, 0.6, 1.4], 0, 'steel', lv, 0.4));
    cluster([[56.5, 7.2], [57.2, 6.6], [55.8, 6.8]], q => small('COMMS', q, 'cube', [0.6, 0.5, 0.12], 'tyre'));
    [[69.9, 8], [69.9, 10.5], [69.9, 13]].forEach(q => painting('COMMS', q, 1.0, 0.7, 1.9));
    // Lounge: chesterfields round a coffee table, fireplace, tall bookshelves with a ladder, lamps, books, lilies, a landscape
    table('LNG', [58, 26.6], [2.0, 1.0, 0.45], 0, 'wood', 0.7);
    sofa('LNG', [58, 29.0], 0); sofa('LNG', [61.8, 26.6], -90); sofa('LNG', [54.2, 26.6], 90);
    fireplace('LNG', [62.5, 21.4]);
    painting('LNG', [62.5, 21.1], 2.4, 1.4, 4.4);
    for (let i = 0; i < 4; i++) shelf('LNG', [53 + i * 3.2, 33.65], 2.6, 5.4);
    box('Lounge_Ladder', 'Props/LNG', [57.8, 33.2], ZU, [0.5, 0.1, 4.8], 0, 'wood', 1);
    cluster([[55.3, 24.6], [63.6, 28.8], [55.3, 29]], q => lamp('LNG', q));
    cluster([[57.4, 26.5], [57.9, 26.7], [58.5, 26.5], [58.9, 26.7]], q => onTop('LNG', q, 'cube', [0.3, 0.22, 0.08], 'canvas', 0.45));
    cluster([[51, 32.6], [65.3, 32.2], [51.0, 22.4]], q => plant('LNG', q, false));

    // ---------- basement (-4) ----------
    cluster([[34, 27.5], [38, 27.5]], q => put('BC', q, 0.4, (p, lv, z) => box(nm('BC', 'Pillar'), 'Props/BC', p, z, [0.6, 0.6, HB], 0, 'concrete', lv, 0.35)));
    cluster([[33, 29.2], [33.8, 29.3], [33.3, 28.4], [34.5, 29.4], [32.8, 27.6]], q => drum('BC', q));
    cluster([[38.4, 29.2], [37.5, 29.3], [38.1, 28.3], [36.8, 29.4]], q => crate('BC', q, 0.8));
    cyl('Reactor_Core', 'Props/REACT', [36, 6.5], ZB, 4.4, HB - 0.6, 'reactor', -1);
    [ZB + 0.6, ZB + 1.6, ZB + 2.6].forEach((z, k) => cyl(`Reactor_Ring${k}`, 'Props/REACT', [36, 6.5], z, 5.4, 0.2, 'metal', -1));
    [[26, 5], [46, 5]].forEach(([x, y], i) => box(`Reactor_Console${i}`, 'Props/REACT', [x, y], ZB, [3, 1, 1.1], 0, 'console', -1, 0.8));
    put('REACT', [24.2, 9.4], 0.6, (p, lv, z) => { box(nm('REACT', 'Workbench'), 'Props/REACT', p, z, [0.8, 2.4, 0.95], 0, 'wood', lv, 0.6); });
    put('REACT', [48.6, 9], 0.5, (p, lv, z) => { box(nm('REACT', 'ToolChest'), 'Props/REACT', p, z, [0.6, 1.2, 1.1], 0, 'rust', lv, 0.5); });
    for (let k = 0; k < 5; k++) cyl(`Reactor_Gauge${k}`, 'Props/REACT', [30 + k * 3, 2.15], ZB + 1.6, 0.3, 0.3, 'metal', -1);
    cluster([[24.5, 7.4], [25.2, 7.1], [24.9, 6.4]], q => small('REACT', q, 'cylinder', [0.35, 0.35, 0.4], 'paint'));
    cluster([[24.0, 8.9], [24.3, 9.6], [24.0, 10.2]], q => onTop('REACT', q, 'cube', [0.3, 0.3, 0.18], 'hardhat', 0.95));
    cluster([[33, 2.4], [39, 2.4], [42, 2.4]], q => small('REACT', q, 'cylinder', [0.2, 0.2, 0.6], 'extinguisher'));
    [[42.5, 16.9], [42.5, 13.1]].forEach(([x, y], i) => cyl(`Boiler_Tank${i}`, 'Props/BOIL', [x, y], ZB, 1.6, 3.6, 'metal', -1, 0.8));
    box('Boiler_Furnace', 'Props/BOIL', [45.5, 16.8], ZB, [2, 1.2, 2.4], 0, 'slate', -1, 0.8);
    cluster([[49.2, 12.8], [48.5, 13.0], [49.0, 13.7]], q => drum('BOIL', q));
    box('Elec_SwitchBoard', 'Props/ELEC', [28, 17.65], ZB + 0.9, [7, 0.3, 1.6], 0, 'panel', -1, 0);
    colliders.push({ a: [24.5, 17.65], b: [31.5, 17.65], r: 0.3, z0: ZB, z1: ZB + 2 });
    put('ELEC', [24.4, 16.2], 0.3, (p, lv, z) => box(nm('ELEC', 'Breakers'), 'Props/ELEC', p, z, [0.5, 1.2, 2.2], 0, 'panel', lv, 0.4));
    box('Elec_CableTray', 'Props/ELEC', [28, 16.8], ZB + HB - 0.5, [7.5, 0.4, 0.1], 0, 'metal', -1);
    cluster([[29.2, 16.3], [28.4, 16.4], [28.8, 15.6]], q => small('ELEC', q, 'cube', [0.45, 0.35, 0.45], 'wood'));
    const switches = def.switchRooms.map((id, k) => ({ room: id, at: [24.8 + k * 0.45, 17.4] }));
    switches.forEach(s => box(`Elec_Switch_${s.room}`, 'Props/ELEC', s.at, ZB + 1.1, [0.35, 0.12, 0.5], 0, 'switch', -1, 0, { movable: 'switch', hinge: [s.at[0], s.at[1], ZB + 1.35] }));
    const car = (tag, c, mat) => {
      box(`Car${tag}_Body`, 'Props/GAR', c, ZB + 0.25, [2.0, 4.6, 0.7], 0, mat, -1, 1.6);
      box(`Car${tag}_Cabin`, 'Props/GAR', [c[0], c[1] - 0.2], ZB + 0.95, [1.5, 1.9, 0.45], 0, 'glass', -1);
      [[-0.95, -1.5], [0.95, -1.5], [-0.95, 1.5], [0.95, 1.5]].forEach(([dx, dy], k) => M('cylinder', `Car${tag}_Wheel${k}`, 'Props/GAR', [c[0] + dx, c[1] + dy, ZB + 0.34], [0.68, 0.68, 0.3], 0, 'tyre', -1));
    };
    car('A', [9, 26.5], 'car'); car('B', [14, 26.5], 'steel');
    box('Garage_Bench', 'Props/GAR', [12, 33.4], ZB, [8, 0.8, 0.95], 0, 'metal', -1, 0.5);
    put('GAR', [21.5, 27], 0.5, (p, lv, z) => box(nm('GAR', 'TyreRack'), 'Props/GAR', p, z, [0.6, 2.4, 2.0], 0, 'metal', lv, 0.5), { wall: true, span: 1.2 });
    put('GAR', [18.5, 28.6], 0.4, (p, lv, z) => box(nm('GAR', 'Jack'), 'Props/GAR', p, z, [0.5, 1.2, 0.3], 0, 'car', lv, 0.4));
    cluster([[19.2, 24.3], [19.9, 25.2], [18.6, 25.4]], q => small('GAR', q, 'cube', [0.6, 0.45, 0.9], 'car'));
    cluster([[5.5, 22.5], [6.3, 22.4], [5.8, 23.3], [6.8, 23.2], [6.1, 22.9]], q => small('GAR', q, 'cube', [0.6, 0.5, 0.5], 'paper'));
    cluster([[20.6, 30.4], [20.6, 29.6], [19.8, 30.2], [20.2, 31.2]], q => small('GAR', q, 'cylinder', [0.66, 0.66, 0.22], 'tyre'));
    cluster([[4, 17.2], [4.9, 17.3], [4.4, 18.1], [5.6, 17.4], [3.6, 18.3]], (q, k) => (k % 2 ? drum('BWP', q) : crate('BWP', q, 0.75)));

    // ---------- terrace (+15.5): helipad, chopper, mast, water tank, chimneys, planters, benches, crates, the pool lantern, the pavilion roof ----------
    {
      const h = def.helipad.at;
      cyl('Helipad', 'Props/TER', h, ZT, def.helipad.r * 2, 0.06, 'helipad', 2);
      box('Helipad_H1', 'Props/TER', [h[0] - 1.5, h[1]], ZT + 0.06, [0.5, 4, 0.02], 0, 'hmark', 2);
      box('Helipad_H2', 'Props/TER', [h[0] + 1.5, h[1]], ZT + 0.06, [0.5, 4, 0.02], 0, 'hmark', 2);
      box('Helipad_H3', 'Props/TER', h, ZT + 0.06, [3, 0.5, 0.02], 0, 'hmark', 2);
      M('sphere', 'Chopper_Body', 'Props/TER', [h[0], h[1] - 4, ZT + 1.4], [2.6, 4.6, 2.4], 0, 'chopper', 2);
      box('Chopper_Tail', 'Props/TER', [h[0], h[1] - 8], ZT + 1.6, [0.4, 4.6, 0.5], 0, 'chopper', 2);
      box('Chopper_Rotor', 'Props/TER', [h[0], h[1] - 4], ZT + 2.75, [11, 0.3, 0.06], 30, 'rotor', 2);
      [-1, 1].forEach(sg => box(`Chopper_Skid${sg}`, 'Props/TER', [h[0] + sg * 1.2, h[1] - 4], ZT + 0.1, [0.15, 4, 0.15], 0, 'metal', 2));
      C([h[0], h[1] - 5], 2.2, ZT, ZT + 2.5);
      cyl('Terrace_Mast', 'Props/TER', [66, 6], ZT, 0.25, 6, 'metal', 2, 0.3);
      cyl('Terrace_Tank', 'Props/TER', [60, 6], ZT + 0.8, 2.4, 2.4, 'steel', 2, 1.3);
      [[-0.8, -0.8], [0.8, -0.8], [0.8, 0.8], [-0.8, 0.8]].forEach(([dx, dy], k) => box(`Terrace_TankLeg${k}`, 'Props/TER', [60 + dx, 6 + dy], ZT, [0.15, 0.15, 0.8], 0, 'metal', 2));
      [[24, 1.6], [48, 1.6], [12, 19.6], [60, 19.6]].forEach((p, k) => {
        box(`Chimney${k}`, 'Exterior/Chimneys', p, ZT, [1.4, 1.0, 2.6], 0, 'facade', 2, 0.85);
        box(`ChimneyBand${k}`, 'Exterior/Chimneys', p, ZT + 2.0, [1.55, 1.15, 0.15], 0, 'stone', 2);
        box(`ChimneyCap${k}`, 'Exterior/Chimneys', p, ZT + 2.6, [1.7, 1.3, 0.22], 0, 'stone', 2);
        [-0.35, 0.35].forEach((d, j) => cyl(`ChimneyPot${k}_${j}`, 'Exterior/Chimneys', [p[0] + d, p[1]], ZT + 2.82, 0.32, 0.6, 'terracotta', 2));
      });
      cluster([[24, 4.2], [48, 4.2], [24, 27], [48, 27], [36, 27.4]], q => plant('TER', q, true));
      bench('TER', [27, 27.2], 0, 'stone'); bench('TER', [45, 27.2], 0, 'stone');
      cluster([[47.6, 7.2], [48.5, 7.4], [48, 8.2]], q => crate('TER', q, 0.8));
      // the glass lantern over the pool: stone curb, glass tiers, frame bars, ridge
      const lz = ZT;
      edges(rrect(3.8, 3.8, 20.2, 14.2)).forEach(([a, b], i) => { const c = lerp(a, b, 0.5); M('cube', `Lantern_Curb${i}`, 'Exterior/Lantern', [c[0], c[1], lz - 0.05], [len(sub(b, a)) + 0.4, 0.4, 0.9], yawOf(a, b), 'stone', 2); });
      [[16, 10, 0.4, 0.6], [13, 7, 1.0, 0.5], [10, 4, 1.5, 0.45], [7, 1.2, 1.95, 0.3]].forEach(([w, d, z, h], k) => M('cube', `Lantern_Glass${k}`, 'Exterior/Lantern', [12, 9, lz + z + h / 2], [w, d, h], 0, 'glass', 2));
      for (let x = 5; x <= 19; x += 2) M('cube', `Lantern_BarX${x}`, 'Exterior/Lantern', [x, 9, lz + 1.02], [0.08, 10.1, 0.08], 0, 'metal', 2);
      for (let y = 5; y <= 13; y += 2) M('cube', `Lantern_BarY${y}`, 'Exterior/Lantern', [12, y, lz + 1.02], [16.1, 0.08, 0.08], 0, 'metal', 2);
      M('cube', 'Lantern_Ridge', 'Exterior/Lantern', [12, 9, lz + 2.3], [7.4, 0.15, 0.12], 0, 'metal', 2);
      [4.6, 6.4, 8.2, 10, 11.8, 13.4].forEach(y => colliders.push({ a: [4.6, y], b: [19.4, y], r: 0.9, z0: lz, z1: lz + 2.4 }));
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
    SITE.paths.concat([SITE.pathLoop.concat([SITE.pathLoop[0]])]).forEach((pl, j) => pl.slice(0, -1).forEach((a, i) => {
      const b = pl[i + 1], c = lerp(a, b, 0.5), Ls = len(sub(b, a));
      M('cube', `Path_${j}_${i}`, 'Outside/Paths', [c[0], c[1], 0.03], [Ls + 0.6, SITE.pathWidth, 0.06], yawOf(a, b), 'path', 0);
      pathStrips.push({ a, b });
    }));
    {
      const pz = SITE.plaza, f = SITE.fountain;
      cyl('Plaza', 'Outside/Courtyard', pz.c, 0, pz.r * 2, 0.06, 'path', 0);
      for (let k = 0; k < 48; k++) {
        const a0 = 2 * Math.PI * k / 48, a1 = 2 * Math.PI * (k + 1) / 48, p0 = [pz.c[0] + (pz.r + 0.1) * Math.cos(a0), pz.c[1] + (pz.r + 0.1) * Math.sin(a0)], p1 = [pz.c[0] + (pz.r + 0.1) * Math.cos(a1), pz.c[1] + (pz.r + 0.1) * Math.sin(a1)], m = lerp(p0, p1, 0.5);
        if (SITE.paths.some(pl => pl.some(q => len(sub(q, m)) < 1.8))) continue;   // gaps where the drive and arms join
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
      SITE.gate.forEach((g, i) => { box(`Gate_Post${i}`, 'Outside/Courtyard', g, 0, [0.8, 0.8, 2.6], 0, 'stone', 0, 0.5); box(`Gate_PostCap${i}`, 'Outside/Courtyard', g, 2.6, [1.0, 1.0, 0.2], 0, 'stone', 0); ball(`Gate_PostBall${i}`, 'Outside/Courtyard', g, 2.8, 0.5, 'stone', 0); });
      SITE.lamps.forEach((p, i) => { cyl(`Lamp_Base${i}`, 'Outside/Lamps', p, 0, 0.4, 0.4, 'metal', 0, 0.25); cyl(`Lamp_Post${i}`, 'Outside/Lamps', p, 0.4, 0.16, 2.8, 'metal', 0); box(`Lamp_${i}`, 'Outside/Lamps', p, 3.2, [0.45, 0.45, 0.55], 0, 'lamp', 0); cone(`Lamp_Cap${i}`, 'Outside/Lamps', p, 3.75, 0.6, 0.35, 'metal', 0); });
      SITE.benches.forEach((b, i) => { box(`Yard_Bench${i}`, 'Outside/Benches', b.at, 0.42, [2.0, 0.55, 0.08], b.yaw, 'darkwood', 0, 0.7); [-1, 1].forEach(sg => box(`Yard_BenchLeg${i}_${sg}`, 'Outside/Benches', add(b.at, rot([sg * 0.85, 0], b.yaw)), 0, [0.14, 0.5, 0.42], b.yaw, 'metal', 0)); });
      SITE.statues.forEach((p, i) => { box(`Statue_Plinth${i}`, 'Outside/Statues', p, 0, [1.1, 1.1, 0.3], 0, 'stone', 0, 0.6); box(`Statue_Pedestal${i}`, 'Outside/Statues', p, 0.3, [0.8, 0.8, 1.1], 0, 'stone', 0); box(`Statue_Cap${i}`, 'Outside/Statues', p, 1.4, [1.0, 1.0, 0.15], 0, 'stone', 0); M('sphere', `Statue_${i}`, 'Outside/Statues', [p[0], p[1], 2.4], [0.7, 0.7, 1.8], 0, 'marble', 0); });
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
      [[4.4, 2.4, 4.2], [3.4, 4.6, 3.8], [2.2, 6.8, 3.2]].forEach(([d, z, h], k) => M('cone', `Pine_${i}_C${k}`, 'Outside/Trees', [t[0], t[1], z * s + h * s / 2], [d * s, d * s, h * s], 0, k === 2 ? 'snow' : 'pine', 0));
    });
    SITE.graves.forEach((g, i) => {
      box(`Grave_${i}_Stone`, 'Outside/Graves', g.at, 0, [0.8, 0.22, 1.0], g.rot, 'grave', 0, 0.45);
      const m2 = add(g.at, [Math.sin(g.rot * Math.PI / 180) * -1, Math.cos(g.rot * Math.PI / 180) * 1.1]);
      box(`Grave_${i}_Mound`, 'Outside/Graves', m2, 0, [0.9, 1.8, 0.16], g.rot, 'dirt', 0);
    });
    SITE.fences.forEach((f, j) => f.slice(0, -1).forEach((a, i) => {
      const b = f[i + 1], c = lerp(a, b, 0.5);
      M('cube', `Fence_${j}_${i}`, 'Outside/Fences', [c[0], c[1], 0.6], [len(sub(b, a)), 0.5, 1.2], yawOf(a, b), 'stone', 0);
      M('cube', `FenceCap_${j}_${i}`, 'Outside/Fences', [c[0], c[1], 1.27], [len(sub(b, a)) + 0.1, 0.65, 0.14], yawOf(a, b), 'stone', 0);
      colliders.push({ a, b, r: 0.3, z0: 0, z1: 1.2 });
    }));
    {
      const c = SITE.campfire;
      cyl('Campfire_Ring', 'Outside/Campfire', c, 0, 2.2, 0.3, 'stone', 0, 1.0);
      M('cone', 'Campfire_Fire', 'Outside/Campfire', [c[0], c[1], 0.9], [1.1, 1.1, 1.2], 0, 'fire', 0);
      [0, 120, 240].forEach((a, k) => { const p = add(c, [Math.cos(a * Math.PI / 180) * 3, Math.sin(a * Math.PI / 180) * 3]); box(`Campfire_Log${k}`, 'Outside/Campfire', p, 0, [2.2, 0.5, 0.45], a + 90, 'log', 0, 0.5); });
    }
    {
      const tp = tunnelPortal();
      if (tp) {
        const n = perp(tp.u), z = tp.z;
        [-1, 1].forEach((sg, k) => { const q = add(tp.at, mul(n, sg * 2.8)); M('cube', `Tunnel_Pillar${k}`, 'Outside/Railway', [q[0], q[1], z + 2.4], [2, 1.4, 6.8], tp.yaw + 90, 'stone', 0); });
        M('cube', 'Tunnel_Arch', 'Outside/Railway', [tp.at[0], tp.at[1], z + 6.4], [2, 7, 1.4], tp.yaw, 'stone', 0);
        const back = add(tp.at, mul(tp.u, -1.4));
        M('cube', 'Tunnel_Mouth', 'Outside/Railway', [back[0], back[1], z + 2.5], [0.4, 4.4, 5.8], tp.yaw, 'vent', 0);
        const wall = add(tp.at, mul(tp.u, -3));
        M('cube', 'Tunnel_Wall', 'Outside/Railway', [wall[0], wall[1], z + 4.5], [3, 22, 12], tp.yaw, 'stone', 0);
      }
    }
    if (SITE.platform) {
      const { a: pa, b: pb, w } = SITE.platform, c = lerp(pa, pb, 0.5);
      M('cube', 'Rail_Platform', 'Outside/Railway', [c[0], c[1], 0.45], [len(sub(pb, pa)), w, 0.9], yawOf(pa, pb), 'stone', 0);
      M('cube', 'Rail_PlatformEdge', 'Outside/Railway', [c[0] - w / 2 + 0.15, c[1], 0.95], [0.3, len(sub(pb, pa)) + 0.1, 0.1], 0, 'stone', 0);
      colliders.push({ a: pa, b: pb, r: w / 2, z0: 0, z1: 0.9 });
    }

    // ---------- facade, after the blueprint's exterior view: plinth, string courses, windows with surrounds, pilasters, cornice, quoins ----------
    const windows = [];
    {
      const outN = e => { const n = perp(e.u), m = lerp(e.p0, e.p1, 0.5); return inside(e.A, add(m, mul(n, 0.3))) ? mul(n, -1) : n; };
      const openNear = (p, lv, d) => def.openings.some(o => o.level === lv && len(sub(o.at, p)) < (o.w || 3.2) / 2 + d);
      let k = 0;
      exterior.filter(e => e.level >= 0 && e.level <= 1 && !e.A.open && e.L > 0.6).forEach(e => {
        const n = outN(e), lv = e.level, A = e.A, f0 = lv === 0 ? (A.slope ? Math.min(A.slope.h0, A.slope.h1, ZG) : A.floor) : ZU, yaw = yawOf(e.p0, e.p1), id = k++;
        const at = (t, off) => add(add(e.p0, mul(e.u, t)), mul(n, T / 2 + off));
        const run = (name, t0, t1, off, z0, z1, depth, mat) => { if (t1 - t0 < 0.2) return; const c = at((t0 + t1) / 2, off + depth / 2); M('cube', name, 'Exterior/Facade', [c[0], c[1], (z0 + z1) / 2], [t1 - t0, depth, z1 - z0], yaw, mat, lv); };
        if (lv === 0) {
          // rusticated plinth: blocks in two courses, alternate ones set back, from below the yard to the ground floor
          const top = A.levels.includes(-1) || A.floor > 1 ? ZG : A.floor;
          for (let c = 0; c < 2; c++) for (let t = c * 0.6; t < e.L - 0.05; t += 1.2) { const t1 = Math.min(e.L, t + 1.16); run(`Plinth_${id}_${c}_${round(t)}`, Math.max(0, t), t1, 0, -0.3 + c * (top + 0.3) / 2, -0.3 + (c + 1) * (top + 0.3) / 2 - 0.03, (Math.round(t / 1.2) + c) % 2 ? 0.3 : 0.26, 'stone'); }
          colliders.push({ a: at(0, 0.15), b: at(e.L, 0.15), r: 0.18, z0: -0.3, z1: top });
          run(`StringCourse0_${id}`, -0.15, e.L + 0.15, 0, top - 0.05, top + 0.25, 0.34, 'stone');
          // basement windows in the plinth where a basement room is behind
          for (let t = 2; t < e.L - 1.5; t += 4.8) { const q = at(t, -0.8), s2 = spaceAt(q, ZB); if (s2 && s2.levels.includes(-1) && s2.kind !== 'stairs' && !openNear(at(t, 0), 0, 1)) { const g = at(t, 0.31); M('cube', `PlinthWindow_${id}_${round(t)}`, 'Exterior/Windows', [g[0], g[1], 0.55], [1.0, 0.04, 0.5], yaw, 'window', 0); run(`PlinthWindowFrame_${id}_${round(t)}`, t - 0.62, t + 0.62, 0.28, 0.22, 0.28, 0.1, 'stone'); } }
        }
        if (lv === 1) {
          run(`StringCourse1_${id}`, -0.15, e.L + 0.15, 0, ZU - 0.3, ZU + 0.02, 0.3, 'stone');
          const ct = A.wallTop ?? A.top;
          run(`CorniceA_${id}`, -0.25, e.L + 0.25, 0, ct - 0.45, ct, 0.32, 'stone');
          run(`CorniceB_${id}`, -0.4, e.L + 0.4, 0, ct, ct + 0.2, 0.5, 'stone');
          for (let t = 0.3; t < e.L - 0.2; t += 0.6) run(`Dentil_${id}_${round(t)}`, t - 0.08, t + 0.08, 0, ct - 0.62, ct - 0.45, 0.14, 'stone');
        }
        if (A.id === 'ENTRY') return;
        // windows: evenly spaced, clear of doors and wall ends; pilasters between them
        const wz = lv === 0 ? ZG + 1.2 : ZU + 1.1, wh = lv === 0 ? 3.4 : 3.0, ww = 1.5;
        const cnt = Math.floor((e.L - 1.6) / 3.6), ts = [];
        if (cnt >= 1) for (let j = 0; j < cnt; j++) ts.push(0.8 + (e.L - 1.6) * (j + 0.5) / cnt); else if (e.L > 2.8) ts.push(e.L / 2);
        ts.forEach((t, j) => {
          const p = at(t, 0);
          if (openNear(p, lv, 1.4)) return;
          const g = at(t, 0.02); windows.push({ at: p, level: lv, z0: wz, z1: wz + wh, n, wall: e });
          M('cube', `Window_${id}_${j}`, 'Exterior/Windows', [g[0], g[1], wz + wh / 2], [ww, 0.05, wh], yaw, 'window', lv);
          run(`WindowJambL_${id}_${j}`, t - ww / 2 - 0.18, t - ww / 2, 0, wz, wz + wh, 0.2, 'stone');
          run(`WindowJambR_${id}_${j}`, t + ww / 2, t + ww / 2 + 0.18, 0, wz, wz + wh, 0.2, 'stone');
          run(`WindowSill_${id}_${j}`, t - ww / 2 - 0.3, t + ww / 2 + 0.3, 0, wz - 0.14, wz, 0.32, 'stone');
          run(`WindowHead1_${id}_${j}`, t - ww / 2 - 0.18, t + ww / 2 + 0.18, 0, wz + wh, wz + wh + 0.18, 0.2, 'stone');
          run(`WindowHead2_${id}_${j}`, t - ww * 0.38, t + ww * 0.38, 0, wz + wh + 0.18, wz + wh + 0.36, 0.2, 'stone');
          run(`WindowHead3_${id}_${j}`, t - ww * 0.22, t + ww * 0.22, 0, wz + wh + 0.36, wz + wh + 0.52, 0.2, 'stone');
          run(`WindowKey_${id}_${j}`, t - 0.15, t + 0.15, 0, wz + wh + 0.1, wz + wh + 0.62, 0.26, 'stone');
          run(`WindowMullion_${id}_${j}`, t - 0.04, t + 0.04, 0.02, wz, wz + wh, 0.06, 'stone');
          run(`WindowTransom_${id}_${j}`, t - ww / 2, t + ww / 2, 0.02, wz + wh * 0.68, wz + wh * 0.68 + 0.07, 0.06, 'stone');
        });
        const fz = lv === 0 ? ZG + 0.25 : ZU + 0.02, tz = lv === 0 ? ZU - 0.3 : (A.wallTop ?? A.top) - 0.62;
        for (let j = 0; j + 1 < ts.length; j++) {
          const t = (ts[j] + ts[j + 1]) / 2; if (openNear(at(t, 0), lv, 1.2)) continue;
          run(`Pilaster_${id}_${j}`, t - 0.28, t + 0.28, 0, fz, tz, 0.16, 'facade');
          run(`PilasterBase_${id}_${j}`, t - 0.38, t + 0.38, 0, fz, fz + 0.35, 0.26, 'stone');
          run(`PilasterCap_${id}_${j}`, t - 0.38, t + 0.38, 0, tz - 0.3, tz, 0.26, 'stone');
        }
      });
      // quoins at the hall's outer corners: alternating long and short stone blocks up to the terrace
      [[22, 0, -1, -1], [50, 0, 1, -1], [22, 36, -1, 1], [50, 36, 1, 1]].forEach(([x, y, sx, sy], i) => {
        for (let z = 0, j = 0; z < ZT - 0.2; z += 0.6, j++) {
          const L1 = j % 2 ? 0.6 : 1.0;
          M('cube', `Quoin_${i}_${j}a`, 'Exterior/Facade', [x + sx * (T / 2 + 0.08), y - sy * (L1 / 2 - 0.1), z + 0.27], [0.16, L1, 0.54], 0, 'stone', z < ZU ? 0 : 1);
          M('cube', `Quoin_${i}_${j}b`, 'Exterior/Facade', [x - sx * (L1 / 2 - 0.1), y + sy * (T / 2 + 0.08), z + 0.27], [L1, 0.16, 0.54], 0, 'stone', z < ZU ? 0 : 1);
        }
      });
      // slate roofs over the south of the wings (stepped, like a mansard), dormers with frames
      [[8, 22, 22, 34], [50, 22, 64, 34]].forEach(([x0, y0, x1, y1], i) => [0, 1, 2, 3].forEach(k => {
        const ins = k * 1.6;
        M('cube', `Roof_${i}_${k}`, 'Exterior/Roofs', [(x0 + x1) / 2, (y0 + y1) / 2, ZT - 0.3 + k * 0.9 + 0.45], [x1 - x0 - 2 * ins, y1 - y0 - 2 * ins, 0.9], 0, 'slate', 2);
      }));
      [[12, 33], [18, 33], [54, 33], [60, 33]].forEach((p, i) => {
        M('cube', `Dormer_${i}`, 'Exterior/Roofs', [p[0], p[1] - 1, ZT + 0.6], [2, 1.6, 1.8], 0, 'facade', 2);
        M('cube', `DormerWindow_${i}`, 'Exterior/Windows', [p[0], p[1] - 0.18, ZT + 0.7], [1.0, 0.04, 1.0], 0, 'window', 2);
        M('cube', `DormerFrame_${i}`, 'Exterior/Roofs', [p[0], p[1] - 0.12, ZT + 1.28], [1.4, 0.12, 0.14], 0, 'stone', 2);
        M('cone', `DormerCap_${i}`, 'Exterior/Roofs', [p[0], p[1] - 1, ZT + 2.0], [2.4, 2.4, 1.2], 0, 'slate', 2);
      });
      // corner towers: a plinth, bands at each storey, a top window row, spires with finials (decoration only, not walkable)
      [[1, 1], [71, 1], [1, 35], [71, 35]].forEach((p, i) => {
        cyl(`TowerPlinth_${i}`, 'Exterior/Towers', p, -0.3, 4.8, ZG + 0.3, 'stone', 2);
        cyl(`Tower_${i}`, 'Exterior/Towers', p, -0.3, 4.2, ZT + 3.3, 'facade', 2);
        [ZG, ZU, ZT].forEach((z, k) => cyl(`TowerBand_${i}_${k}`, 'Exterior/Towers', p, z - 0.15, 4.6, 0.3, 'stone', 2));
        cyl(`TowerCornice_${i}`, 'Exterior/Towers', p, ZT + 3, 4.9, 0.45, 'stone', 2);
        for (let a = 0; a < 4; a++) { const ang = (a + 0.5) * Math.PI / 2, q = [p[0] + Math.cos(ang) * 2.12, p[1] + Math.sin(ang) * 2.12]; M('cube', `TowerWindow_${i}_${a}`, 'Exterior/Windows', [q[0], q[1], ZT + 1.5], [0.7, 0.06, 1.4], ang * 180 / Math.PI + 90, 'window', 2); }
        colliders.push({ a: p, b: p, r: 2.4, z0: -0.3, z1: ZT + 3.5 });
        cone(`Spire_${i}`, 'Exterior/Towers', p, ZT + 3.45, 4.8, 6, 'slate', 2);
        ball(`SpireFinial_${i}`, 'Exterior/Towers', p, ZT + 9.35, 0.4, 'gold', 2);
        cone(`SpireNeedle_${i}`, 'Exterior/Towers', p, ZT + 9.7, 0.15, 1.2, 'gold', 2);
      });
      // the central pavilion over the gallery: an attic storey with small windows, a steep stepped mansard, cresting, three spires
      M('cube', 'Pavilion_Attic', 'Exterior/Pavilion', [36, 32.75, ZT + 0.6], [14.4, 7.6, 1.2], 0, 'facade', 2);
      [31, 33.5, 36, 38.5, 41].forEach((x, k) => M('cube', `Pavilion_AtticWindow${k}`, 'Exterior/Windows', [x, 36.57, ZT + 0.65], [0.8, 0.05, 0.7], 0, 'window', 2));
      [[13.6, 6.8, 1.2, 1.4], [12, 5.6, 2.6, 1.4], [10, 4, 4.0, 1.2]].forEach(([w, d, z, h], k) => M('cube', `Pavilion_Mansard${k}`, 'Exterior/Pavilion', [36, 32.75, ZT + z + h / 2], [w, d, h], 0, 'slate', 2));
      M('cube', 'Pavilion_Cresting', 'Exterior/Pavilion', [36, 32.75, ZT + 5.4], [9, 0.15, 0.4], 0, 'metal', 2);
      for (let x = 32; x <= 40; x++) cone(`Pavilion_Spike${x}`, 'Exterior/Pavilion', [x, 32.75], ZT + 5.6, 0.12, 0.45, 'metal', 2);
      [[31, 32.75, 5], [41, 32.75, 5], [36, 32.75, 8]].forEach(([x, y, h], k) => { cone(`Pavilion_Spire${k}`, 'Exterior/Pavilion', [x, y], ZT + 5.2, 1.6, h, 'slate', 2); ball(`Pavilion_Finial${k}`, 'Exterior/Pavilion', [x, y], ZT + 5.2 + h, 0.3, 'gold', 2); });
      [29.6, 31.2, 32.8, 34.4, 36].forEach(y => colliders.push({ a: [29.8, y], b: [42.2, y], r: 0.8, z0: ZT, z1: ZT + 6 }));
      // front portal: paired columns either side of the porch steps, an arched lintel and a stepped pediment, the porch roof and spire
      [30.7, 31.6, 40.4, 41.3].forEach((x, k) => column(`Portal_Column${k}`, 'Exterior/Portal', [x, 44.7], 0, ZP + HP, 0.5, 0, 'stone'));
      [[7.4, 0.5, 5.8, 0.9], [6.2, 0.4, 5.5, 0.3], [4.6, 0.4, 5.2, 0.3]].forEach(([w, d, z, h], k) => M('cube', `Portal_Arch${k}`, 'Exterior/Portal', [36, 44, ZP + z + h / 2 - 0.9], [w, d, h], 0, 'stone', 0));
      M('cube', 'Portal_Keystone', 'Exterior/Portal', [36, 44.05, ZP + 4.7], [0.5, 0.6, 0.8], 0, 'stone', 0);
      [[12, 0.8, 0, 0.5], [8.4, 0.7, 0.5, 0.6], [5, 0.7, 1.1, 0.6], [1.8, 0.7, 1.7, 0.5]].forEach(([w, d, z, h], k) => M('cube', `Portal_Pediment${k}`, 'Exterior/Portal', [36, 44.6, ZP + HP + z + h / 2], [w, d, h], 0, 'stone', 0));
      M('cube', 'Porch_Roof', 'Exterior/Roofs', [36, 40, ZP + HP + 0.5], [11, 9, 1.0], 0, 'slate', 1);
      [[9.4, 7.4, 1.0, 1.2], [7, 5, 2.2, 1.2]].forEach(([w, d, z, h], k) => M('cube', `Porch_Mansard${k}`, 'Exterior/Roofs', [36, 40, ZP + HP + z + h / 2], [w, d, h], 0, 'slate', 1));
      cone('Porch_Spire', 'Exterior/Roofs', [36, 40], ZP + HP + 3.4, 4, 5, 'slate', 1);
      ball('Porch_Finial', 'Exterior/Roofs', [36, 40], ZP + HP + 8.4, 0.35, 'gold', 1);
    }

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

    // 5. slabs: floors, ceilings, cinema tiers, pool water
    const slabs = [];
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
      const arc = d => { const out = []; for (let t = -half - 4; t <= half + 4.01; t += 1) out.push(add(add(from, mul(n, t)), mul(u, d - curve * (t / half) ** 2))); return out; };
      for (let k = 0; k <= steps; k++) {
        const top = k < steps ? h0 + (h1 - h0) * (k + 0.5) / steps : h1;
        const far = k < steps ? arc(L * (k + 1) / steps) : arc(L + 30);
        // the cinema is a rounded rectangle, so it is convex: clip each tier to it
        const poly = clipConvex(arc(L * k / steps).concat(far.reverse()), s.poly).map(rp);
        if (poly.length > 2 && area(poly) > 0.2) slabs.push({ id: s.id, part: k < steps ? `Tier${k}` : 'Platform', poly, z0: Math.min(h0, h1, 0) - 0.2, z1: round(top), mat: s.slope.mat || 'velvet', level: s.levels[0] });
      }
    });
    slabs.push({ id: 'POOL', part: 'Water', poly: POOL_BASIN, z0: BASIN + POOL_DEPTH - 0.02, z1: BASIN + POOL_DEPTH, mat: 'water', level: 1 });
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
    // windows only where a wall stands behind them (no floating glass beside stairs or open areas)
    windows.forEach(w => {
      const backed = pieces.some(p => p.type === 'wall' && p.z0 <= w.z0 + 0.05 && p.z1 >= w.z1 - 0.05 && segD(w.at, p.p0, p.p1) < T / 2 + 0.05);
      const room = spaceAt(add(w.at, mul(w.n, -0.6)), w.level === 0 ? ZG : ZU);
      if (!backed || !room || room.kind === 'stairs') errors.push(`window at (${rp(w.at)}) on level ${w.level} has no room wall behind it`);
    });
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
    // cinema: no door on the screen wall (east, x = 22); one door at ground level and one at basement level
    (doorsOf.CIN || []).forEach(o => { if (Math.abs(o.at[0] - 22) < 0.05) errors.push('cinema door on the screen wall'); });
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

    const allX = sp.flatMap(s => s.poly.map(p => p[0])), allY = sp.flatMap(s => s.poly.map(p => p[1]));
    const bounds = { x0: Math.floor(Math.min(...allX)) - 1, y0: Math.floor(Math.min(...allY)) - 1, x1: Math.ceil(Math.max(...allX)) + 1, y1: Math.ceil(Math.max(...allY)) + 1 };
    return { spaces: sp, byId, pieces, plan, frames, meshes, slabs, lights, columns, switches, poolWater: POOL_BASIN, pathStrips, windows, exterior, skipped, pillars: PILLARS, voidPoly: VOID, colliders, errors, warnings, doorCount, doorsOf, adj, spaceAt, floorAt, yardOk, materials: MATERIALS, bounds, levels: LEVELS, site: SITE };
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
  // ridged noise: sharp ridges and peaks (0 .. about 1.1)
  const ridged = (x, y, sd) => { let v = 0, amp = 0.55, f = 1; for (let o = 0; o < 5; o++) { const n = 1 - Math.abs(vnoise(x * f, y * f, sd + o) * 2 - 1); v += amp * n * n; amp *= 0.5; f *= 2.03; } return v; };
  // how tall the mountains get at a distance beyond the valley edge: small close by, big far away
  const mountainAmp = out => 12 + 390 * sstep(120, 1500, out);
  // height at a world point: flat valley floor (not deep), low foothills, then the ring of peaks
  function terrainHeight(x, y) {
    const Tt = TERRAIN, dx = (x - Tt.center[0]) / Tt.valley[0], dy = (y - Tt.center[1]) / Tt.valley[1], d = Math.hypot(dx, dy);
    // gentle rolling ground outside the flat grounds (0 at the grounds' edge, up to about 7 m further out)
    const f = SITE.flat, gx = Math.max(f.x0 - x, 0, x - f.x1), gy = Math.max(f.y0 - y, 0, y - f.y1), roll = vnoise(x / 55, y / 55, Tt.seed + 7) * 7 * sstep(0, 45, Math.hypot(gx, gy));
    if (d <= 1) return Tt.floor + roll;
    const out = (d - 1) * (Tt.valley[0] + Tt.valley[1]) / 2;
    let h = Tt.floor + roll + sstep(0, 80, out) * Tt.foothills + vnoise(x / 60, y / 60, Tt.seed) * 8 * sstep(0, 60, out);
    // peaks blend by their highest value plus a little of the rest, so ridges join without piling up
    let top = 0, rest = 0;
    SITE.peaks.forEach(p => { const r2 = (x - p.at[0]) ** 2 + (y - p.at[1]) ** 2, v = p.h * Math.exp(-r2 / (2 * p.r * p.r)); rest += v; top = Math.max(top, v); });
    h += (top + (rest - top) * 0.2 + top * 0.35 * (ridged(x / 38, y / 38, Tt.seed + 9) - 0.45)) * sstep(0, 90, out);   // rocky detail on the near peaks
    // mountains all across the land beyond the valley: ridged ranges, bigger the further out
    const sc = 160 + out * 0.12;
    h += ridged(x / sc, y / sc, Tt.seed + 20) * mountainAmp(out) * sstep(20, 160, out);
    return h + (vnoise(x / 22, y / 22, Tt.seed + 3) - 0.5) * 8 * sstep(40, 160, out);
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

  // the railway tunnel: the first point along the track (from the far end) where the ground is low enough to come out
  function tunnelPortal() {
    const tr = SITE.railway;
    for (let i = 0; i < tr.length - 1; i++) {
      const a = tr[i], b = tr[i + 1], L = len(sub(b, a)), u = mul(sub(b, a), 1 / L);
      for (let t = 0; t <= L; t += 1) {
        const p = add(a, mul(u, t));
        const z = terrainHeight(p[0], p[1]);
        if (z < 2.5) return { at: rp(p), u, yaw: Math.atan2(u[1], u[0]) * 180 / Math.PI, seg: i, t, z };
      }
    }
    return null;
  }

  // square height grid around the valley (cell metres)
  function terrainGrid(cell) {
    const Tt = TERRAIN, n = Math.round(Tt.size / cell), x0 = Tt.center[0] - Tt.size / 2, y0 = Tt.center[1] - Tt.size / 2;
    const h = new Float32Array((n + 1) * (n + 1));
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) h[j * (n + 1) + i] = terrainHeight(x0 + i * cell, y0 + j * cell);
    return { x0, y0, n, cell, h };
  }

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
      slabs: g.slabs.map(({ clipTo, ...s }) => s), meshes: g.meshes, lights: g.lights,
      machines: def.machines.map(m => ({ ...m, z: m.room === 'OUT' ? 0 : g.floorAt(g.byId[m.room], m.at) })),
      vents: def.vents, switches: g.switches,
      // empty doorways (centre on the floor, width, height, yaw) so Blueprint doors can snap in; leaves in meshes carry movable + hinge
      doorways: g.frames.filter(f => !f.shutter).map(f => { const c = [(f.p0[0] + f.p1[0]) / 2, (f.p0[1] + f.p1[1]) / 2]; return { at: [round(c[0]), round(c[1]), round(f.base)], w: f.w, h: f.dh, yaw: round(Math.atan2(f.u[1], f.u[0]) * 180 / Math.PI), level: f.level }; }),
      playerStart: { x: def.lobbyStart.at[0], y: def.lobbyStart.at[1], z: g.floorAt(g.byId.ENTRY, def.lobbyStart.at), yaw: -90 },
      bounds: { ...g.bounds, z0: ZB - 2, z1: ZT + 7 },
      terrain: { x0: t.x0, y0: t.y0, n: t.n, cell: t.cell, h: Array.from(t.h, v => Math.round(v * 100) / 100) },
      errors: g.errors,
    };
  }

  const api = { MAP, SITE, LEVELS, ZB, ZG, ZU, ZT, ZP, BASIN, POOL_DEPTH, MATERIALS, TERRAIN, build, exportForUnreal, terrainHeight, terrainGrid, iceAt, tunnelPortal, centroid, area, inPoly, inside, roundPoly, rrect, clean };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MapData = api;
})(this);
