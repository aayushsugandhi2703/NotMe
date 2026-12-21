/*
  NotMe mansion (final, approved 2026-12-21). The single source for the 2D plans, the 3D view, the tests and the Unreal build.
  Units: metres. x grows east, y grows south (top-down). z grows up.
  Unreal: X = x*100, Y = y*100, Z = z*100 (cm). Three.js: X = x, Y = z, Z = y.

  Levels: -1 basement (-4.5 m), 0 ground (0), 1 upper (+5 m), 2 terrace (+10 m).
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

  // ---------- seeded random (repeatable layout) ----------
  let seed = 20261221;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ============================================================
  //  LEVELS
  // ============================================================
  // floor heights (m) and room heights: tall ceilings for the third-person camera
  const ZB = -5.5, ZU = 6.5, ZT = 13;            // basement, upper floor, terrace (ground = 0)
  const HB = 5, HR = 6, HH = 6.5, HP = 5.8;      // basement rooms, ground/upper rooms, Grand Hall, front porch
  const LEVELS = [
    { id: -1, name: 'Basement', z: ZB, band: [ZB - 3, -0.15] },
    { id: 0, name: 'Ground', z: 0, band: [-0.15, ZU - 0.1] },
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
  const DOWN_W = arcPath([31, 25], 5.5, 180, 270).concat([[32, 19.5]]), DOWN_E = arcPath([41, 25], 5.5, 0, -90).concat([[40, 19.5]]); // down stairs
  const UP_W = arcPath([28, 11.5], 5.5, 0, -90, [[33.5, 13]]).concat([[27, 6]]), UP_E = arcPath([44, 11.5], 5.5, 180, 270, [[38.5, 13]]).concat([[45, 6]]); // up flights
  const UPPER_HALL = [[22, 0], [50, 0], [50, 36], [43, 36], [43, 28], [29, 28], [29, 36], [22, 36]];
  const TERRACE = roundPoly([[2, 2], [22, 2], [22, 0], [50, 0], [50, 2], [70, 2], [70, 21], [67, 21], [67, 31.5], [70, 31.5], [70, 34], [64, 34], [64, 22], [50, 22],
    [50, 36], [22, 36], [22, 22], [8, 22], [8, 34], [2, 34], [2, 31.5], [5, 31.5], [5, 21], [2, 21]], [2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);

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
      { id: 'SDW', name: 'Curved stair down (west)', kind: 'stairs', level: [-1, 0], path: DOWN_W, width: 2.6, h0: 0, h1: ZB, height: 3, openTo: 'HALL' },
      { id: 'SDE', name: 'Curved stair down (east)', kind: 'stairs', level: [-1, 0], path: DOWN_E, width: 2.6, h0: 0, h1: ZB, height: 3, openTo: 'HALL' },
      { id: 'GST', name: 'Garage stair to the yard', kind: 'stairs', level: [-1, 0], from: [16, 34], to: [16, 44], width: 3, h0: ZB, h1: 0, height: 3, open: 'cut', outdoor: true },
      { id: 'RAMP', name: 'Garage ramp (outside)', kind: 'stairs', level: [-1, 0], from: [2, 27.5], to: [-8, 27.5], width: 5.5, h0: ZB, h1: 0, height: 3, open: 'cut', outdoor: true },

      // ---------------- ground (0) ----------------
      { id: 'HALL', name: 'Grand Hall', kind: 'room', hub: true, color: '#6b2a35', level: 0, floor: 0, height: HH, poly: [[22, 0], [50, 0], [50, 36], [22, 36]],
        holes: [pathPoly(DOWN_W, 2.6), pathPoly(DOWN_E, 2.6)], ceilHoles: [pathPoly(UP_W, 3), pathPoly(UP_E, 3)],
        note: 'Front door at the south. About 11 m in, two curved stairs go down (one each side); further in, two curved flights go up. A machine.' },
      { id: 'SUW', name: 'Curved flight up (west)', kind: 'stairs', level: [0, 1], inRoom: 'HALL', openTo: 'UH', path: UP_W, width: 3, h0: 0, h1: ZU, height: 3 },
      { id: 'SUE', name: 'Curved flight up (east)', kind: 'stairs', level: [0, 1], inRoom: 'HALL', openTo: 'UH', path: UP_E, width: 3, h0: 0, h1: ZU, height: 3 },
      { id: 'CIN', name: 'Cinema', kind: 'room', color: '#4a2f5c', level: [-1, 0], floor: ZB, height: HR - ZB, poly: rrect(2, 2, 22, 16, [3, 0, 0, 0]),
        slope: { from: [17, 9], to: [6, 9], h0: ZB, h1: 0, steps: 8, curve: 0.6, half: 7 },
        note: 'Steps down from the ground floor (back, west) to the basement (front, east). 21:9 screen on the east wall. One door at ground level (west passage), one at basement level (basement passage). A machine.' },
      { id: 'WP', name: 'West passage', kind: 'lobby', level: 0, floor: 0, height: HR, poly: [[2, 16], [22, 16], [22, 21], [2, 21]],
        note: 'Between the Cinema and the Discussion room, 5 m wide. Opens onto the hall.' },
      { id: 'DISC', name: 'Discussion room', kind: 'room', color: '#2f5a6b', level: 0, floor: 0, height: HR, poly: rrect(2, 21, 22, 34, [0, 0, 0, 3]),
        note: 'Projector wall (goals, progress), desk (players left and where). Doors: passage and hall. A machine.' },
      { id: 'VAULT', name: 'Vault', kind: 'room', color: '#5d5a7a', level: 0, floor: 0, height: HR, poly: rrect(50, 2, 70, 16, [0, 3, 0, 0]),
        note: 'Round vault door. Player shop + demon shop. Safe room. Doors: passage and hall. A machine.' },
      { id: 'EP', name: 'East passage', kind: 'lobby', level: 0, floor: 0, height: HR, poly: [[50, 16], [70, 16], [70, 21], [50, 21]],
        note: 'Between the Vault and the Kitchen, 5 m wide. Opens onto the hall.' },
      { id: 'KITCH', name: 'Kitchen', kind: 'room', machine: false, color: '#6b5a2f', level: 0, floor: 0, height: HR, poly: rrect(50, 21, 70, 34, [0, 0, 3, 0]),
        note: 'Pots, buckets, flasks: many props to hide as. Doors: passage and hall. No machine (decide).' },
      { id: 'ENTRY', name: 'Front porch (lobby)', kind: 'lobby', level: 0, floor: 0, height: HP, poly: rrect(31, 36, 41, 44, [0, 0, 1.5, 1.5]),
        note: 'Players wait here until enough have joined. Then the front door opens.' },

      // ---------------- upper (+5) ----------------
      { id: 'UH', name: 'Upper hall', kind: 'lobby', level: 1, floor: ZU, height: HR, poly: UPPER_HALL, holes: [pathPoly(UP_W, 3), pathPoly(UP_E, 3)],
        note: 'Solid floor over the Grand Hall, with a chandelier. The two curved flights arrive here, one each side.' },
      { id: 'GALL', name: 'Gallery room', kind: 'room', machine: false, color: '#7a2f2f', level: 1, floor: ZU, height: HR, poly: [[29, 28], [43, 28], [43, 36], [29, 36]],
        note: 'Paintings and busts on a red carpet, above the front door. Doors on both sides. No machine.' },
      { id: 'POOL', name: 'Pool', kind: 'room', color: '#2f7a8a', level: 1, floor: ZU, height: HR, ceilMat: 'glass', poly: rrect(2, 2, 22, 16, [3, 0, 0, 0]),
        note: 'Indoor pool under a glass roof. Doors: passage and upper hall. A machine.' },
      { id: 'UWP', name: 'Upper west passage', kind: 'lobby', level: 1, floor: ZU, height: HR, poly: [[2, 16], [22, 16], [22, 21], [2, 21]],
        note: 'Between the Pool and Security, 5 m wide. Terrace stair 1 starts here.' },
      { id: 'SEC', name: 'Security room', kind: 'room', color: '#7a3434', level: 1, floor: ZU, height: HR, poly: rrect(5, 21, 22, 34, [0, 0, 0, 2]),
        note: 'Cameras of every room; button to lock a room door for 10 s. Doors: passage and upper hall. A machine.' },
      { id: 'COMMS', name: 'Comms room', kind: 'room', color: '#2f6b4f', level: 1, floor: ZU, height: HR, poly: rrect(50, 2, 70, 16, [0, 3, 0, 0]),
        note: 'Call the chopper here after the reactor is on. Doors: passage and upper hall. A machine.' },
      { id: 'UEP', name: 'Upper east passage', kind: 'lobby', level: 1, floor: ZU, height: HR, poly: [[50, 16], [70, 16], [70, 21], [50, 21]],
        note: 'Between Comms and the Lounge, 5 m wide. Terrace stair 2 starts here.' },
      { id: 'LNG', name: 'Lounge', kind: 'room', machine: false, color: '#5a4a6b', level: 1, floor: ZU, height: HR, poly: rrect(50, 21, 67, 34, [0, 0, 2, 0]),
        note: 'Above the Kitchen. Sofas and books. Doors: passage and upper hall. No machine (decide).' },
      { id: 'TSW', name: 'Terrace stair 1 (west)', kind: 'stairs', level: [1, 2], from: [3.5, 21], to: [3.5, 31.5], width: 3, h0: ZU, h1: ZT, height: 2.6, open: 'rail', gate: [3.5, 21.6] },
      { id: 'TSE', name: 'Terrace stair 2 (east)', kind: 'stairs', level: [1, 2], from: [68.5, 21], to: [68.5, 31.5], width: 3, h0: ZU, h1: ZT, height: 2.6, open: 'rail', gate: [68.5, 21.6] },

      // ---------------- terrace (+10) ----------------
      { id: 'TER', name: 'Terrace', kind: 'lobby', level: 2, floor: ZT, height: 3, open: 'rail', poly: TERRACE,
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
      { at: [36, 44], type: 'gap', w: 4, level: 0, outside: true }, // Porch, open to the courtyard
      { at: [24, 0], type: 'double', level: 0, outside: true },    // Hall back door (north) -> yard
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
    pathLoop: loopPath([[-16, -12], [88, -12], [88, 52], [-16, 52]], 8),
    pathWidth: 2.6,
    ring: { c: [36, 64], r: 9, w: 5 },
    fountain: { at: [36, 64], r: 2.6 },
    gate: [[32, 90], [40, 90]],
    lamps: [[33, 47], [39, 47], [33, 53], [39, 53]],
    paths: [
      [[36, 44], [36, 55]], [[36, 73], [36, 92]], [[24, 0], [24, -12]],
      [[-8, 27.5], [-16, 27.5]], [[16, 44], [16, 52]], [[27, 64], [18, 62]],
    ],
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
    const allPaths = () => SITE.paths.concat([SITE.pathLoop.concat([SITE.pathLoop[0]])]);
    const nearPath = (p, d) => allPaths().some(pl => pl.slice(0, -1).some((a, i) => segD(p, a, pl[i + 1]) < d)) || Math.abs(len(sub(p, SITE.ring.c)) - SITE.ring.r) < SITE.ring.w / 2 + d - 1;
    const nearFence = (p, d) => SITE.fences.some(f => f.slice(0, -1).some((a, i) => segD(p, a, f[i + 1]) < d));
    const inBox = p => p[0] > box.x0 && p[0] < box.x1 && p[1] > box.y0 && p[1] < box.y1;
    for (let k = 0; k < 500 && SITE.graves.length < 18; k++) {
      const p = [54 + rnd() * 26, 59 + rnd() * 27].map(round);
      if (nearFence(p, 1.6) || SITE.graves.some(g => len(sub(g.at, p)) < 3)) continue;
      SITE.graves.push({ at: p, rot: Math.round((rnd() - 0.5) * 24) });
    }
    for (let k = 0; k < 3000 && SITE.trees.length < 70; k++) {
      const a = rnd() * Math.PI * 2, d = 0.55 + rnd() * 0.45, p = [36 + Math.cos(a) * 98 * d, 26 + Math.sin(a) * 88 * d].map(round);
      if (inBox(p) || nearPath(p, 4) || nearFence(p, 2.5) || len(sub(p, SITE.campfire)) < 7 || len(sub(p, SITE.fountain.at)) < 14) continue;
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
      const push = (iv, s0, s1, z0, z1, type, ext0, ext1) => {
        z0 = Math.max(z0, band[0]); z1 = Math.min(z1, band[1]);
        if (s1 - s0 < 0.01 || z1 - z0 < 0.01) return;
        const piece = { p0: P(iv, s0), p1: P(iv, s1), z0, z1, type, ext0, ext1, level: L };
        pieces.push(piece);
        if (z1 - z0 >= 0.15) colliders.push({ a: piece.p0, b: piece.p1, r: T / 2, z0, z1 });   // thin slivers at a level edge are steps, not walls
      };
      const rail = (iv, s0, s1, base) => {
        const z0 = base + 1.0;
        if (z0 < band[0] - 0.5 || z0 > band[1]) return;
        pieces.push({ p0: P(iv, s0), p1: P(iv, s1), z0, z1: z0 + 0.08, type: 'rail', level: L });
        colliders.push({ a: P(iv, s0), b: P(iv, s1), r: 0.06, z0: base, z1: base + 1.08 });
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
          if (s < o.s0) plan.push({ p0: P(iv, s), p1: P(iv, o.s0), type: 'wall', level: L });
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
        if (s < iv.L) plan.push({ p0: P(iv, s), p1: iv.p1, type: 'wall', level: L });
      };

      intervals.forEach(iv => {
        const A = iv.a, B = iv.b;
        const fl = s => [floorAt(s, iv.p0), floorAt(s, iv.p1)];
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
              rail(iv, s0, s1, f); any = true;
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
          wallWithDoors(iv, lowA, A.top, A, null);
          return;
        }
        const lowest = Math.min(...fl(A), ...fl(B)) - 0.2, highest = Math.max(A.top, B.top);
        const sealed = (A.sealedFrom || []).includes(B.id) || (B.sealedFrom || []).includes(A.id);
        const openTo = A.openTo === B.id || B.openTo === A.id;
        const openPair = (flowKind(A) && flowKind(B) && !sealed) || A.inRoom === B.id || B.inRoom === A.id || (A.inRoom && A.inRoom === B.inRoom) || openTo;
        if (openPair) {
          let linked = false, anyRail = false;
          each1m(iv, (s0, s1, m) => {
            const fa = floorAt(A, m), fb = floorAt(B, m), base = Math.max(fa, fb), passTop = Math.min(A.top, B.top);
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
    const M = (shape, name, folder, pos, size, yaw, mat, level) => meshes.push({ shape, name, folder, pos: pos.map(round), size: size.map(round), yaw: round(yaw || 0), mat, level });
    pieces.forEach((p, i) => {
      const u = norm(sub(p.p1, p.p0));
      const a = p.ext0 ? sub(p.p0, mul(u, T / 2)) : p.p0, b = p.ext1 ? add(p.p1, mul(u, T / 2)) : p.p1;
      const c = lerp(a, b, 0.5), Lp = len(sub(b, a));
      M('cube', `${p.type === 'rail' ? 'Rail' : 'Wall'}_${i}`, p.type === 'wall' ? 'Walls' : 'Railings',
        [c[0], c[1], (p.z0 + p.z1) / 2], [Lp, p.type === 'rail' ? 0.08 : T, p.z1 - p.z0], yawOf(a, b), p.type === 'rail' ? 'rail' : 'wall', p.level);
      if (p.type === 'rail') M('cube', `RailPost_${i}`, 'Railings', [a[0], a[1], p.z0 - 0.46], [0.06, 0.06, 1.0], 0, 'rail', p.level);
    });
    frames.forEach((f, i) => {
      const c = lerp(f.p0, f.p1, 0.5), yaw = yawOf(f.p0, f.p1), F = T + 0.06;
      M('cube', `DoorFrame_${i}_Top`, 'DoorFrames', [c[0], c[1], f.base + f.dh + 0.06], [f.w + 0.24, F, 0.12], yaw, 'frame', f.level);
      [-1, 1].forEach(sg => {
        const q = add(c, mul(f.u, sg * (f.w / 2 + 0.06)));
        M('cube', `DoorFrame_${i}_Post${sg > 0 ? 'R' : 'L'}`, 'DoorFrames', [q[0], q[1], f.base + f.dh / 2], [0.12, F, f.dh], yaw, 'frame', f.level);
      });
    });
    shutters.forEach((s, i) => { const c = lerp(s.p0, s.p1, 0.5); M('cube', `Shutter_${i}`, 'Garage', [c[0], c[1], (s.z0 + s.z1) / 2], [len(sub(s.p1, s.p0)), 0.12, s.z1 - s.z0], yawOf(s.p0, s.p1), 'shutter', s.level); });
    sp.filter(s => s.kind === 'stairs').forEach(s => {
      const N = Math.ceil(Math.abs(s.h1 - s.h0) / 0.18), lo = s.inRoom ? s.room.floor - 0.2 : s.open === 'rail' ? null : Math.min(s.h0, s.h1) - 0.2;
      const lv = s.levels[0], mat = s.open ? 'stone' : 'stair';
      if (!N) { const c = lerp(s.from, s.to, 0.5), b = lo === null ? s.h0 - 0.4 : lo; M('cube', `${s.id}_Landing`, 'Stairs', [c[0], c[1], (b + s.h0) / 2], [s.L + 0.01, s.width, s.h0 - b], yawOf(s.from, s.to), mat, lv); return; }
      for (let k = 0; k < N; k++) {
        const f = pathFrame(s, s.L * (k + 0.5) / N), c = f.p;
        const topZ = s.h0 + (s.h1 - s.h0) * ((s.h1 > s.h0 ? k + 1 : k) / N), b = lo === null ? topZ - 0.35 : lo;
        M('cube', `${s.id}_Step${k}`, 'Stairs', [c[0], c[1], (b + topZ) / 2], [s.L / N * (s.path ? 1.35 : 1) + 0.01, s.width, topZ - b], Math.atan2(f.t[1], f.t[0]) * 180 / Math.PI, mat, lv);
      }
      if (s.roof) M('cube', `${s.id}_Roof`, 'Stairs', [(s.from[0] + s.to[0]) / 2, (s.from[1] + s.to[1]) / 2, s.top + 0.05], [s.L + T, s.width + T, 0.1], yawOf(s.from, s.to), 'ceiling', 0);
      if (s.gate) M('cube', `${s.id}_Gate`, 'Gates', [s.gate[0], s.gate[1], s.h0 + 1.3], [s.width - 0.2, 0.08, 2.6], 0, 'gate', 1);
    });

    // props: every room's furniture, machines, vents, switches (v3)
    const P3 = (room, at) => [at[0], at[1], room === 'OUT' ? 0 : floorAt(byId[room], at)];
    const C = (at, r, z0, z1) => colliders.push({ a: at, b: at, r, z0, z1 });
    const box = (name, folder, at, z, size, yaw, mat, lv, col) => { M('cube', name, folder, [at[0], at[1], z + size[2] / 2], size, yaw, mat, lv); if (col) C(at, col, z, z + size[2]); };
    const cyl = (name, folder, at, z, d, h, mat, lv, col) => { M('cylinder', name, folder, [at[0], at[1], z + h / 2], [d, d, h], 0, mat, lv); if (col) C(at, col, z, z + h); };
    const lvOf = id => id === 'OUT' ? 0 : byId[id].levels[0];
    const sofa = (name, folder, at, z, yaw, lv) => { box(name, folder, at, z, [3.0, 1.0, 0.5], yaw, 'velvet', lv, 0.9); const b = [at[0] - Math.sin(yaw * Math.PI / 180) * 0.4, at[1] + Math.cos(yaw * Math.PI / 180) * 0.4]; box(name + '_Back', folder, b, z + 0.5, [3.0, 0.25, 0.5], yaw, 'velvet', lv); };

    // Grand Hall: big chandelier hanging in the open middle, red runner from the door, statues, sofas under the gallery
    cyl('Hall_Chandelier', 'Props/Hall', [36, 22], HH - 1.1, 3.2, 0.8, 'gold', 0); cyl('Hall_ChandelierLight', 'Props/Hall', [36, 22], HH - 1.3, 2.0, 0.25, 'lamp', 0);
    cyl('UH_Rug', 'Props/UpperHall', [36, 20], ZU, 6, 0.02, 'rug', 1);
    sofa('UH_SofaA', 'Props/UpperHall', [36, 16.5], ZU, 0, 1); sofa('UH_SofaB', 'Props/UpperHall', [36, 23.5], ZU, 180, 1);
    cyl('UH_Chandelier', 'Props/UpperHall', [36, 20], ZU + HR - 1.1, 3, 0.7, 'gold', 1); cyl('UH_ChandelierLight', 'Props/UpperHall', [36, 20], ZU + HR - 1.3, 1.8, 0.25, 'lamp', 1);
    box('Hall_Runner', 'Props/Hall', [36, 33.5], 0, [3, 5, 0.02], 0, 'rug', 0);
    box('Hall_Rug', 'Props/Hall', [36, 22], 0, [6, 5, 0.02], 0, 'rug', 0);
    sofa('Hall_SofaW', 'Props/Hall', [32.5, 3.5], 0, 180, 0); sofa('Hall_SofaE', 'Props/Hall', [39.5, 3.5], 0, 180, 0);
    [[24, 13], [48, 13]].forEach(([x, y], i) => { cyl(`Hall_Plinth${i}`, 'Props/Hall', [x, y], 0, 0.9, 1.0, 'marble', 0, 0.5); M('sphere', `Hall_Statue${i}`, 'Props/Hall', [x, y, 1.8], [0.6, 0.6, 1.6], 0, 'marble', 0); });
    // Cinema: screen on the west wall, seat rows on steps facing west
    {
      // 21:9 screen on the east wall at the low (basement) end: 14 m wide, 6 m tall
      box('Cinema_Screen', 'Props/Cinema', [21.7, 9], ZB + 1.2, [0.12, 14, 6], 0, 'bigscreen', 0);
      const s = byId.CIN.slope;
      for (let k = 0; k < s.steps; k++) {
        const d = s.L * (k + 0.55) / s.steps, z = s.h0 + (s.h1 - s.h0) * (k + 0.5) / s.steps;
        [[-6, -0.8], [0.8, 6]].forEach(([t0, t1], side) => {
          const pts = []; for (let t = t0; t <= t1 + 0.01; t += 0.5) pts.push(add(add(s.from, mul(s.n, t)), mul(s.u, d - s.curve * (t / s.half) ** 2)));
          for (let i = 0; i + 1 < pts.length; i += 2) {
            const a = pts[i], b = pts[Math.min(i + 2, pts.length - 1)], c = lerp(a, b, 0.5);
            M('cube', `Cinema_Seat${k}_${side}_${i}`, 'Props/Cinema', [c[0], c[1], z + 0.25], [len(sub(b, a)), 0.7, 0.5], yawOf(a, b), 'velvet', 0);
            colliders.push({ a, b, r: 0.35, z0: z, z1: z + 1 });
          }
        });
      }
    }
    // Discussion room: projector wall (west), long table, desk with the player map
    box('Disc_ProjectorWall', 'Props/Discussion', [2.3, 27.5], 1.0, [0.06, 9, 3.0], 0, 'bigscreen', 0);
    box('Disc_Projector', 'Props/Discussion', [12, 27.5], HR - 0.5, [0.6, 0.6, 0.3], 0, 'console', 0);
    box('Disc_Table', 'Props/Discussion', [12, 27.5], 0, [9, 2.4, 0.78], 0, 'darkwood', 0, 1.3);
    box('Disc_Desk', 'Props/Discussion', [17, 32.4], 0, [3.2, 1.0, 0.8], 0, 'darkwood', 0, 0.6);
    box('Disc_DeskScreen', 'Props/Discussion', [17, 32.6], 0.8, [1.6, 0.08, 0.6], 0, 'screen', 0);
    // Vault: round vault door in the middle, shop counters, lockers, gold
    cyl('Vault_Ring', 'Props/Vault', [60, 9], 0, 5, 0.3, 'steel', 0, 2.5);
    M('cylinder', 'Vault_Door', 'Props/Vault', [60, 9, 1.4], [2.6, 2.6, 2.2], 0, 'steel', 0);
    box('Vault_PlayerShop', 'Props/Vault', [53.5, 6], 0, [0.9, 5, 1.05], 0, 'darkwood', 0, 0.5);
    box('Vault_DemonShop', 'Props/Vault', [66.5, 6], 0, [0.9, 5, 1.05], 0, 'velvet', 0, 0.5);
    for (let i = 0; i < 5; i++) box(`Vault_Locker${i}`, 'Props/Vault', [56 + i * 1.3, 2.5], 0, [1.2, 0.6, 2.2], 0, 'steel', 0, 0.4);
    // Kitchen: counters, island, stove, fridge, pots (props to hide as)
    box('Kitchen_CounterE', 'Props/Kitchen', [69.3, 27.5], 0, [0.8, 10, 0.95], 0, 'marble', 0, 0.4);
    box('Kitchen_CounterS', 'Props/Kitchen', [60, 33.3], 0, [12, 0.8, 0.95], 0, 'marble', 0, 0.4);
    box('Kitchen_Island', 'Props/Kitchen', [60, 27.5], 0, [5, 2, 0.95], 0, 'darkwood', 0, 1.2);
    box('Kitchen_Stove', 'Props/Kitchen', [64, 21.6], 0, [2.4, 0.8, 0.95], 0, 'metal', 0, 0.5);
    box('Kitchen_Fridge', 'Props/Kitchen', [67.5, 21.7], 0, [1.2, 0.8, 2.1], 0, 'steel', 0, 0.6);
    [[58.5, 27.5], [61.5, 27.9], [54, 32]].forEach(([x, y], i) => cyl(`Kitchen_Pot${i}`, 'Props/Kitchen', [x, y], i < 2 ? 0.95 : 0, 0.45, 0.4, 'metal', 0));
    // Gallery room: paintings, busts, red carpet
    box('Gallery_Carpet', 'Props/Gallery', [36, 32], ZU, [12, 3, 0.02], 0, 'rug', 1);
    [[32, 35.7], [36, 35.7], [40, 35.7]].forEach(([x, y], i) => box(`Gallery_Painting${i}`, 'Props/Gallery', [x, y], 6, [2.2, 0.08, 1.6], 0, 'gold', 1));
    [[31, 29.5], [41, 29.5]].forEach(([x, y], i) => { cyl(`Gallery_Plinth${i}`, 'Props/Gallery', [x, y], ZU, 0.8, 1.0, 'marble', 1, 0.45); M('sphere', `Gallery_Bust${i}`, 'Props/Gallery', [x, y, ZU + 1.4], [0.6, 0.6, 0.8], 0, 'marble', 1); });
    // Pool: water, loungers; Security: camera wall, consoles; Comms: radios; Lounge: sofas, books
    const poolWater = rrect(5, 4.5, 19, 13.5, 1.5);
    [[6, 15], [9, 15], [12, 15], [15, 15]].forEach(([x, y], i) => box(`Pool_Lounger${i}`, 'Props/Pool', [x, y], ZU, [2, 0.8, 0.4], 0, 'tile', 1, 0.5));
    box('Sec_CameraWall', 'Props/Security', [5.3, 27.5], ZU + 1.0, [0.08, 10, 2.4], 0, 'screen', 1);
    box('Sec_Console', 'Props/Security', [8, 27.5], ZU, [1.0, 8, 1.0], 0, 'console', 1, 0.6);
    box('Sec_LockPanel', 'Props/Security', [14, 33.7], ZU + 1.2, [1.2, 0.1, 0.8], 0, 'switch', 1);
    box('Comms_Radio', 'Props/Comms', [60, 2.6], ZU, [8, 0.8, 1.1], 0, 'console', 1, 0.5);
    box('Comms_RadioScreen', 'Props/Comms', [60, 2.3], 6.1, [7, 0.08, 0.9], 0, 'screen', 1);
    box('Comms_Desk', 'Props/Comms', [60, 9], ZU, [6, 1.4, 0.8], 0, 'darkwood', 1, 0.8);
    sofa('Lounge_Sofa', 'Props/Lounge', [58, 27.5], ZU, 0, 1);
    for (let i = 0; i < 4; i++) box(`Lounge_Books${i}`, 'Props/Lounge', [53 + i * 3.2, 33.6], ZU, [2.6, 0.5, 2.4], 0, 'darkwood', 1, 0.3);
    // Porch: benches
    [[32, 39], [40, 39]].forEach(([x, y], i) => box(`Entry_Bench${i}`, 'Props/Entry', [x, y], 0, [0.6, 2.2, 0.45], 0, 'darkwood', 0, 0.4));
    // Basement: switch board (one switch per room), reactor core, boiler tanks, garage cars
    box('Elec_SwitchBoard', 'Props/Electrical', [28, 17.65], ZB + 0.9, [7, 0.3, 1.6], 0, 'panel', -1, 0);
    colliders.push({ a: [24.5, 17.65], b: [31.5, 17.65], r: 0.3, z0: ZB, z1: ZB + 2 });
    const switches = def.switchRooms.map((id, k) => ({ room: id, at: [24.8 + k * 0.45, 17.4] }));
    switches.forEach(s => box(`Elec_Switch_${s.room}`, 'Props/Electrical', s.at, ZB + 1.1, [0.35, 0.12, 0.5], 0, 'switch', -1));
    cyl('Reactor_Core', 'Props/Reactor', [36, 6.5], ZB, 4.4, HB - 0.6, 'reactor', -1);
    [ZB + 0.6, ZB + 1.6, ZB + 2.6].forEach((z, k) => cyl(`Reactor_Ring${k}`, 'Props/Reactor', [36, 6.5], z, 5.4, 0.2, 'metal', -1));
    [[26, 5], [46, 5]].forEach(([x, y], i) => box(`Reactor_Console${i}`, 'Props/Reactor', [x, y], ZB, [3, 1, 1.1], 0, 'console', -1, 0.8));
    [[42.5, 16.9], [42.5, 13.1]].forEach(([x, y], i) => cyl(`Boiler_Tank${i}`, 'Props/Boiler', [x, y], ZB, 1.6, 3.6, 'metal', -1, 0.8));
    box('Boiler_Furnace', 'Props/Boiler', [45.5, 16.8], ZB, [2, 1.2, 2.4], 0, 'panel', -1, 0.8);
    const car = (tag, c, mat) => {
      box(`Car${tag}_Body`, 'Props/Garage', c, ZB + 0.25, [2.0, 4.6, 0.7], 0, mat, -1, 1.6);
      box(`Car${tag}_Cabin`, 'Props/Garage', [c[0], c[1] - 0.2], ZB + 0.95, [1.5, 1.9, 0.45], 0, 'glass', -1);
      [[-0.95, -1.5], [0.95, -1.5], [-0.95, 1.5], [0.95, 1.5]].forEach(([dx, dy], k) => M('cylinder', `Car${tag}_Wheel${k}`, 'Props/Garage', [c[0] + dx, c[1] + dy, ZB + 0.34], [0.68, 0.68, 0.3], 0, 'tyre', -1));
    };
    car('A', [9, 26.5], 'car'); car('B', [14, 26.5], 'steel');
    box('Garage_Bench', 'Props/Garage', [12, 33.4], ZB, [8, 0.8, 0.95], 0, 'metal', -1, 0.5);
    // Terrace: helipad with an H, the chopper, an antenna mast
    {
      const h = def.helipad.at;
      cyl('Helipad', 'Props/Terrace', h, ZT, def.helipad.r * 2, 0.06, 'helipad', 2);
      box('Helipad_H1', 'Props/Terrace', [h[0] - 1.5, h[1]], ZT + 0.06, [0.5, 4, 0.02], 0, 'hmark', 2);
      box('Helipad_H2', 'Props/Terrace', [h[0] + 1.5, h[1]], ZT + 0.06, [0.5, 4, 0.02], 0, 'hmark', 2);
      box('Helipad_H3', 'Props/Terrace', h, ZT + 0.06, [3, 0.5, 0.02], 0, 'hmark', 2);
      M('sphere', 'Chopper_Body', 'Props/Terrace', [h[0], h[1] - 4, ZT + 1.4], [2.6, 4.6, 2.4], 0, 'chopper', 2);
      box('Chopper_Tail', 'Props/Terrace', [h[0], h[1] - 8], ZT + 1.6, [0.4, 4.6, 0.5], 0, 'chopper', 2);
      box('Chopper_Rotor', 'Props/Terrace', [h[0], h[1] - 4], ZT + 2.75, [11, 0.3, 0.06], 30, 'rotor', 2);
      [-1, 1].forEach(sg => box(`Chopper_Skid${sg}`, 'Props/Terrace', [h[0] + sg * 1.2, h[1] - 4], ZT + 0.1, [0.15, 4, 0.15], 0, 'metal', 2));
      C([h[0], h[1] - 5], 2.2, ZT, ZT + 2.5);
      cyl('Terrace_Mast', 'Props/Terrace', [66, 6], ZT, 0.25, 6, 'metal', 2, 0.3);
    }
    // chain spots: an iron plate with a ring and hanging chains, on the wall behind the spot
    (def.chainSpots || []).forEach((c, i) => {
      const [x, y, z] = P3(c.room, c.at), lv = lvOf(c.room), off = { N: [0, -0.45], S: [0, 0.45], E: [0.45, 0], W: [-0.45, 0] }[c.wall];
      const p = [x + off[0], y + off[1]], yaw = c.wall === 'N' || c.wall === 'S' ? 0 : 90;
      box(`Chain${i}_Plate`, 'Props/Chains', p, z + 1.1, [0.9, 0.12, 0.9], yaw, 'metal', lv);
      M('cylinder', `Chain${i}_Ring`, 'Props/Chains', [p[0], p[1], z + 1.55], [0.35, 0.35, 0.06], 0, 'steel', lv);
      [-0.25, 0.25].forEach((d, k) => { const q = yaw ? [p[0], p[1] + d] : [p[0] + d, p[1]]; box(`Chain${i}_Links${k}`, 'Props/Chains', q, z + 0.5, [0.06, 0.06, 1.0], 0, 'steel', lv); });
    });

    // laundry chute (one way down): hatch in the upper hall floor, a shaft through the hall, a mouth in the boiler room
    (def.chutes || []).forEach((c, i) => {
      const a = c.from.at, b = c.to.at, top = floorAt(byId[c.from.room], a), bot = floorAt(byId[c.to.room], b);
      box(`Chute${i}_Hatch`, 'Props/Chute', a, top, [1.4, 1.4, 0.05], 0, 'vent', 1);
      box(`Chute${i}_HatchRim`, 'Props/Chute', a, top, [1.8, 1.8, 0.03], 0, 'metal', 1);
      box(`Chute${i}_Shaft`, 'Props/Chute', a, 0, [1.6, 1.6, top - 0.2], 0, 'darkwood', 0, 0.85);
      box(`Chute${i}_Mouth`, 'Props/Chute', b, bot, [1.6, 1.6, 1.2], 0, 'metal', -1);
      box(`Chute${i}_Bin`, 'Props/Chute', c.to.land, bot, [1.2, 1.0, 0.5], 0, 'fabric', -1);
    });

    // machines, vents
    (def.machines || []).forEach(m => {
      const [x, y, z] = P3(m.room, m.at), lv = lvOf(m.room);
      box(`Machine_${m.room}`, 'Machines', [x, y], z, [1.3, 0.9, 1.4], 0, 'machine', lv, 0.75);
      box(`Machine_${m.room}_Top`, 'Machines', [x, y], z + 1.4, [0.9, 0.6, 0.25], 0, 'lamp', lv);
    });
    // double doors: two leaves per doorway, standing open flat against the wall on one side (so they never block a path)
    {
      const propCols = colliders.filter(c => !pieces.some(p => p.p0 === c.a && p.p1 === c.b));
      const onWall = (q, f) => pieces.some(p => p.type === 'wall' && p.z0 <= f.base + 0.1 && p.z1 >= f.base + f.dh - 0.1 && segD(q, p.p0, p.p1) < 0.05);
      const clear = (q, f) => !propCols.some(c => segD(q, c.a, c.b) < c.r + 0.15) && !(def.chainSpots || []).some(cs => len(sub(cs.at, q)) < 1.0)
        && !frames.some(g => g !== f && g.level === f.level && segD(q, g.p0, g.p1) < 0.3);
      frames.forEach((f, i) => {
        if (f.shutter) return;
        const c = lerp(f.p0, f.p1, 0.5), n = perp(f.u), half = f.w / 2, yaw = yawOf(f.p0, f.p1);
        [-1, 1].forEach(sg => {
          const a = add(c, mul(f.u, sg * (half + 0.14))), b = add(c, mul(f.u, sg * (half + 0.14 + half))), m = lerp(a, b, 0.5);
          if (!onWall(a, f) || !onWall(b, f)) return;
          const side = [1, -1].find(sd => {
            const off = mul(n, sd * (T / 2 + 0.05)), probe = add(m, mul(n, sd * 0.6)), s2 = spaceAt(probe, f.base);
            return s2 && s2.kind !== 'stairs' && Math.abs(floorAt(s2, probe) - f.base) < 0.3 && clear(add(a, off), f) && clear(add(b, off), f) && clear(add(m, off), f);
          });
          if (side !== undefined) {
            const q = add(m, mul(n, side * (T / 2 + 0.05)));
            M('cube', `DoorLeaf_${i}_${sg > 0 ? 'R' : 'L'}`, 'DoorLeaves', [q[0], q[1], f.base + (f.dh - 0.05) / 2], [half - 0.04, 0.07, f.dh - 0.05], yaw, 'darkwood', f.level);
            return;
          }
        });
        // a leaf with no flat wall beside it stands open at 90° from its jamb, into whichever side has room
        [-1, 1].forEach(sg => {
          if (meshes.some(x => x.name === `DoorLeaf_${i}_${sg > 0 ? 'R' : 'L'}`)) return;
          const j = add(c, mul(f.u, sg * (half - 0.05)));
          const sideSpace = sd => spaceAt(add(j, mul(n, sd * 1.0)), f.base);
          const quiet = sd => { const x = sideSpace(sd); return x && x.kind === 'room' && !x.hub ? 0 : 1; };   // swing into a room, not into a hall or passage
          const side = [1, -1].sort((p, q) => quiet(p) - quiet(q)).find(sd => [0.4, 0.9, 1.4, 1.75].every(t => {
            const q = add(j, mul(n, sd * (T / 2 + t))), s2 = spaceAt(q, f.base);
            return s2 && s2.kind !== 'stairs' && Math.abs(floorAt(s2, q) - f.base) < 0.3 && clear(q, f) && !pieces.some(p => p.type !== 'gap' && p.z1 > f.base + 0.3 && p.z0 < f.base + 1.8 && segD(q, p.p0, p.p1) < 0.25);
          }));
          if (side === undefined) return;
          const a2 = add(j, mul(n, side * (T / 2 + 0.05))), b2 = add(j, mul(n, side * (T / 2 + 0.05 + half - 0.04))), m2 = lerp(a2, b2, 0.5);
          M('cube', `DoorLeaf_${i}_${sg > 0 ? 'R' : 'L'}`, 'DoorLeaves', [m2[0], m2[1], f.base + (f.dh - 0.05) / 2], [half - 0.04, 0.07, f.dh - 0.05], yawOf(a2, b2), 'darkwood', f.level);
          colliders.push({ a: a2, b: b2, r: 0.05, z0: f.base, z1: f.base + f.dh });
        });
      });
    }
    (def.vents || []).forEach(v => { const [x, y, z] = P3(v.room, v.at); box(`Vent_${v.room}`, 'Vents', [x, y], z + 0.01, [1.0, 1.0, 0.04], 0, 'vent', lvOf(v.room)); });

    // outside: paths, courtyard ring and fountain, gate, pines, graves, fences, campfire
    const pathStrips = [];
    const pathLines = SITE.paths.concat([SITE.pathLoop.concat([SITE.pathLoop[0]])]);
    pathLines.forEach((pl, j) => pl.slice(0, -1).forEach((a, i) => {
      const b = pl[i + 1], c = lerp(a, b, 0.5), L = len(sub(b, a));
      M('cube', `Path_${j}_${i}`, 'Outside/Paths', [c[0], c[1], 0.01], [L + SITE.pathWidth * 0.5, SITE.pathWidth, 0.04], yawOf(a, b), 'path', 0);
      pathStrips.push({ a, b });
    }));
    {
      const { c, r, w } = SITE.ring, N = 36;
      for (let k = 0; k < N; k++) {
        const a0 = 2 * Math.PI * k / N, a1 = 2 * Math.PI * (k + 1) / N, p0 = [c[0] + r * Math.cos(a0), c[1] + r * Math.sin(a0)], p1 = [c[0] + r * Math.cos(a1), c[1] + r * Math.sin(a1)], m = lerp(p0, p1, 0.5);
        M('cube', `Courtyard_${k}`, 'Outside/Courtyard', [m[0], m[1], 0.012], [len(sub(p1, p0)) + 0.3, w, 0.04], yawOf(p0, p1), 'path', 0);
      }
      const f = SITE.fountain;
      cyl('Fountain_Basin', 'Outside/Courtyard', f.at, 0, f.r * 2, 0.6, 'stone', 0, f.r);
      cyl('Fountain_Water', 'Outside/Courtyard', f.at, 0.4, f.r * 2 - 0.4, 0.22, 'water', 0);
      cyl('Fountain_Column', 'Outside/Courtyard', f.at, 0.6, 0.6, 1.6, 'stone', 0);
      cyl('Fountain_Bowl', 'Outside/Courtyard', f.at, 2.2, 1.8, 0.3, 'stone', 0);
      SITE.gate.forEach((g, i) => box(`Gate_Post${i}`, 'Outside/Courtyard', g, 0, [0.8, 0.8, 2.6], 0, 'stone', 0, 0.5));
      SITE.lamps.forEach((p, i) => { cyl(`Lamp_Post${i}`, 'Outside/Courtyard', p, 0, 0.18, 3.2, 'metal', 0, 0.2); box(`Lamp_${i}`, 'Outside/Courtyard', p, 3.2, [0.45, 0.45, 0.5], 0, 'lamp', 0); });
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
        // a stone portal set into the mountain face: pillars, arch, dark mouth, and a retaining wall either side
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
      colliders.push({ a: pa, b: pb, r: w / 2, z0: 0, z1: 0.9 });
    }
    // exterior dressing from the blueprint's exterior view: lit windows, slate roofs, corner towers with spires
    {
      const openAt = (p, lv) => def.openings.some(o => o.level === lv && len(sub(o.at, p)) < 2.2);
      const facades = [ // [a, b, outward normal]
        [[4, 34], [20, 34], [0, 1]], [[52, 34], [68, 34], [0, 1]], [[22, 36], [31, 36], [0, 1]], [[41, 36], [50, 36], [0, 1]],
        [[4, 2], [20, 2], [0, -1]], [[52, 2], [68, 2], [0, -1]], [[24, 0], [48, 0], [0, -1]],
        [[2, 5], [2, 31], [-1, 0]], [[70, 5], [70, 31], [1, 0]],
      ];
      let wi = 0;
      facades.forEach(([a, b, n]) => {
        const L = len(sub(b, a)), cnt = Math.floor(L / 3.6), u = norm(sub(b, a));
        for (let k = 0; k <= cnt; k++) {
          const p = add(add(a, mul(u, (L * k) / Math.max(1, cnt))), mul(n, 0.14));
          [[0, 1.4], [1, ZU + 1.4]].forEach(([lv, z]) => { if (!openAt(p, lv)) M('cube', `Window_${wi++}`, 'Exterior/Windows', [p[0], p[1], z + 1.4], [1.3, 0.06, 2.8], yawOf(a, b), 'window', lv); });
        }
      });
      // slate roofs over the south of the wings (stepped, like a mansard)
      [[8, 22, 22, 34], [50, 22, 64, 34]].forEach(([x0, y0, x1, y1], i) => [0, 1, 2, 3].forEach(k => {
        const ins = k * 1.6;
        M('cube', `Roof_${i}_${k}`, 'Exterior/Roofs', [(x0 + x1) / 2, (y0 + y1) / 2, ZT - 0.3 + k * 0.9 + 0.45], [x1 - x0 - 2 * ins, y1 - y0 - 2 * ins, 0.9], 0, 'slate', 2);
      }));
      // dormers on those roofs, facing south
      [[12, 33], [18, 33], [54, 33], [60, 33]].forEach((p, i) => { M('cube', `Dormer_${i}`, 'Exterior/Roofs', [p[0], p[1] - 1, ZT + 0.6], [2, 1.6, 1.8], 0, 'facade', 2); M('cone', `DormerCap_${i}`, 'Exterior/Roofs', [p[0], p[1] - 1, ZT + 2.0], [2.4, 2.4, 1.2], 0, 'slate', 2); });
      // corner towers with spires (decoration only, not walkable)
      [[1, 1], [71, 1], [1, 35], [71, 35]].forEach((p, i) => {
        M('cylinder', `Tower_${i}`, 'Exterior/Towers', [p[0], p[1], (ZT + 3) / 2 + 0.5], [4.2, 4.2, ZT + 3], 0, 'facade', 2);
        colliders.push({ a: p, b: p, r: 2.1, z0: -0.2, z1: ZT + 3.5 });
        M('cone', `Spire_${i}`, 'Exterior/Towers', [p[0], p[1], ZT + 3.5 + 3], [4.8, 4.8, 6], 0, 'slate', 2);
      });
      // front pavilion over the porch: a steep roof and a spire, like the blueprint's centre tower
      M('cube', 'Porch_Roof', 'Exterior/Roofs', [36, 40, HP + 0.5], [11, 9, 1.0], 0, 'slate', 1);
      M('cone', 'Porch_Spire', 'Exterior/Roofs', [36, 40, HP + 3], [6, 6, 4], 0, 'slate', 1);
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
      slabs.push({ id: s.id, part: 'Floor', poly: s.poly, holes: s.holes, z0: s.floor - 0.2, z1: s.floor, level: lv,
        mat: s.kind === 'room' ? 'floor_' + s.id : s.id === 'UH' ? 'gallery' : s.id === 'TER' ? 'terrace' : s.id === 'BALC' ? 'balcony' : 'lobby' });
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
        if (poly.length > 2 && area(poly) > 0.2) slabs.push({ id: s.id, part: k < steps ? `Tier${k}` : 'Platform', poly, z0: Math.min(h0, h1, 0) - 0.2, z1: round(top), mat: 'velvet', level: s.levels[0] });
      }
    });
    slabs.push({ id: 'POOL', part: 'Water', poly: poolWater, z0: ZU + 0.02, z1: ZU + 0.1, mat: 'water', level: 1 });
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

    // 7. checks
    sp.filter(s => s.kind === 'stairs').forEach(s => { if (Math.abs(s.h1 - s.h0) / s.L > 0.65) errors.push(`${s.name} is too steep (over 33°)`); });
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
    return { spaces: sp, byId, pieces, plan, frames, meshes, slabs, lights, columns, switches, poolWater, pathStrips, colliders, errors, warnings, doorCount, doorsOf, adj, spaceAt, floorAt, yardOk, materials: MATERIALS, bounds, levels: LEVELS, site: SITE };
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
      playerStart: { x: def.lobbyStart.at[0], y: def.lobbyStart.at[1], z: 0, yaw: -90 },
      bounds: { ...g.bounds, z0: ZB - 2, z1: ZT + 7 },
      terrain: { x0: t.x0, y0: t.y0, n: t.n, cell: t.cell, h: Array.from(t.h, v => Math.round(v * 100) / 100) },
      errors: g.errors,
    };
  }

  const api = { MAP, SITE, LEVELS, ZB, ZU, ZT, MATERIALS, TERRAIN, build, exportForUnreal, terrainHeight, terrainGrid, iceAt, tunnelPortal, centroid, area, inPoly, inside, roundPoly, rrect, clean };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MapData = api;
})(this);
