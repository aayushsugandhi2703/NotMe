/*
  Station layout v7 — hand-designed, two floors. Single source of truth for the 2D map, the 3D preview
  and the Unreal build script.
  Units: metres. x grows east, y grows south (top-down). Height z grows up.
  Unreal: X = x*100, Y = y*100, Z = z*100 (cm). Three.js: X = x, Y = z, Z = y.

  Levels: 0 = ground (Reactor pit sits at -3 inside it), 1 = upper floor at +6.
  Rooms have straight walls at 0/45/90 degrees. Corridors are polylines with bends.
  Each room is entered only through its own doors from a corridor or the lobby.
*/
(function (root) {
  const T = 0.2;      // wall thickness
  const SPLIT = 5.8;  // height where the ground band ends and the upper band starts
  const UP = 6;       // upper floor level
  const ROOF = 5.9;   // top of the flat roof over the whole ground floor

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
  const dir = deg => [Math.cos(deg * Math.PI / 180), Math.sin(deg * Math.PI / 180)];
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

  // ---------- shape helpers (design grid, then shifted south by SY so nothing is negative) ----------
  const SY = 8;
  const P = (x, y) => [x, y + SY];
  const pts = (...a) => a.map(([x, y]) => P(x, y));
  const chamferRect = (x0, y0, x1, y1, c) => pts([x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]);

  // ============================================================
  //  THE LAYOUT (hand-designed, see the plan)
  // ============================================================
  // Cinema: rectangle x -6..13, y 5..27; its long west wall bows out 1.5 m (the screen wall)
  const CINEMA_BOW = 1.5;
  const cinemaWallX = y => -6 - CINEMA_BOW * (1 - ((y - 16) / 11) ** 2);
  const CINEMA = pts([13, 5], [13, 27], [-6, 27], ...Array.from({ length: 11 }, (_, i) => { const y = 27 - 22 * (i + 1) / 12; return [round(cinemaWallX(y)), round(y)]; }), [-6, 5]);
  // Reactor ramps: two curved 4 m ramps off the south corridor, one in (west), one out (east).
  // Each runs south 2 m, bends 45 deg on an 8 m arc, then meets the Reactor's angled north face square.
  const RAMP = { x: 23.5, y: 42, R: 8, mid: 32.5 };
  const rampPath = mirror => {
    const { x, y, R, mid } = RAMP, out = [[x, y], [x, y + 2]];
    for (let k = 1; k <= 6; k++) { const a = Math.PI - (Math.PI / 4) * k / 6; out.push([x + R + R * Math.cos(a), y + 2 + R * Math.sin(a)]); }
    const e = out[out.length - 1]; out.push([e[0] + Math.SQRT1_2, e[1] + Math.SQRT1_2]);
    return out.map(([px, py]) => P(round(mirror ? 2 * mid - px : px), round(py)));
  };
  const RAMP_IN = rampPath(false), RAMP_OUT = rampPath(true);
  const rampEnd = RAMP_IN[RAMP_IN.length - 1], FACE = rampEnd[0] + rampEnd[1] - SY; // NW face: x + y = FACE (design grid)
  const REACTOR = pts([22, FACE - 22], [FACE - 47, 47], [65 - (FACE - 47), 47], [43, FACE - 22], [43, 56], [46, 56], [46, 61], [43, 61], [40, 64], [25, 64], [22, 61]);
  // Building outline: one flat roof covers every ground-floor space inside it (straight 0/45/90 edges).
  // The Graveyard stays outside, as an open yard against the east wall. Main Hall and Cinema rise through the roof.
  const FOOT = pts([-9, 3], [32, 3], [32, -1], [38, -7], [54, -7], [54, 5], [51, 8], [51, 30], [64, 30], [65, 31], [65, 44], [63, 46],
    [48, 46], [48, 63], [45, 66], [23, 66], [20, 63], [20, 48], [12, 40], [12, 36], [-9, 36]);
  // Grand stair (bifurcated): a 6 m centre flight climbs north to a landing, then splits into a west arm and an
  // east arm that climb outward to flat top landings in the hall's corners. A gallery along the north wall
  // joins both tops to the Upper Lobby. HALL leaves a notch for the stair.
  const GS = { band: [17, 21], cx: 32, half: 3, armTo: 24, bottom: 28.7, mid: 3.6 };
  const HALL = pts([21, 21], [29, 21], [29, 28.7], [35, 28.7], [35, 21], [43, 21], [43, 33], [40, 36], [24, 36], [21, 33]);

  const MAP = {
    name: 'Station layout v7',
    wallThickness: T,
    doorHeight: 2.8,
    doubleDoorHeight: 3.2,
    smallDoorHeight: 2.4,
    upperFloor: UP,

    // kind: room | corridor | lobby | stairs | air (open air above the hall, not walkable)
    // level: 0 ground, 1 upper, [0, 1] both. open: 'sky' (no roof) or 'rail' (no roof, railings instead of walls)
    spaces: [
      // ---------------- ground floor ----------------
      { id: 'R1', name: 'Main Hall', kind: 'room', size: 'hub', color: '#2f7a6d', level: 0, floor: 0, height: 12, poly: HALL,
        ceil: pts([24, 14], [40, 14], [43, 17], [43, 33], [40, 36], [24, 36], [21, 33], [21, 17]),
        note: 'Two storeys tall. Only 2 doors (west, east). The bifurcated grand stair inside is the main way upstairs.',
        fill: [{ kind: 'at', type: 'table_round', at: P(32, 32.3) },
          { kind: 'at', type: 'pillar', at: P(24.5, 25) }, { kind: 'at', type: 'pillar', at: P(39.5, 25) },
          { kind: 'at', type: 'pillar', at: P(24.5, 33) }, { kind: 'at', type: 'pillar', at: P(39.5, 33) }] },
      { id: 'R4', name: 'Vault', kind: 'room', size: 'medium', color: '#5d5a7a', level: 0, floor: 0, height: 5.6,
        poly: pts([49, 31], [60, 31], [62, 33], [62, 44], [51, 44], [49, 42]),
        note: 'Rows of safes and stacked gold, under the Pool. One door off the east corridor.',
        fill: [{ kind: 'wall', type: 'safes', inset: 0.5, trim: 0.6, prefer: 'east' }, { kind: 'rows', type: 'safes', angle: 'wall', spacing: 3.2, seg: 4, gap: 1.8, margin: 1.6 },
          { kind: 'scatter', type: 'gold', count: 3, margin: 1.4, minDist: 2.5 }] },
      { id: 'R6', name: 'Graveyard', kind: 'room', size: 'large', color: '#4f5a3a', level: 0, floor: 0, height: 0.6, open: 'sky',
        poly: pts([51, 8], [60, 8], [64, 12], [64, 30], [51, 30]),
        note: 'Open yard beside the building, low edge only. Seven graves, a crypt, dead trees.',
        fill: [{ kind: 'center', type: 'crypt', off: [1.5, 2] },
          ...[[54.5, 11.5], [58, 11.5], [54.5, 15.5], [61, 16], [54.5, 26.5], [58, 26.5], [61.5, 26.5]].map(([x, y]) => ({ kind: 'at', type: 'grave', at: P(x, y) })),
          { kind: 'scatter', type: 'deadtree', count: 3, margin: 1.2, minDist: 3, s: [0.8, 1.2] }] },
      { id: 'R3', name: 'Reactor', kind: 'room', size: 'large', color: '#9a5a22', level: 0, floor: -3, height: 8.6,
        poly: REACTOR,
        note: 'Sunken 3 m. Reactor core with an electrical bay of power panels. Two doors: in from the west ramp, out by the east ramp.',
        fill: [{ kind: 'at', type: 'reactor', at: P(32.5, 56) }, { kind: 'wall', type: 'panels', inset: 0.4, trim: 0.8, prefer: 'south' },
          { kind: 'at', type: 'console', at: P(44.8, 58.5), rot: 90 }, { kind: 'at', type: 'console', at: P(32.5, 62.3) }] },

      // ground corridors: a ring around the hall in four bent pieces, plus two stubs to the hall doors
      { id: 'CN', name: 'North corridor', kind: 'corridor', level: 0, floor: 0, height: 4.2, width: 4,
        path: pts([19, 12], [21, 10], [28, 10], [30, 8], [34, 8], [36, 10], [43, 10], [45, 12]) },
      { id: 'CE', name: 'East corridor', kind: 'corridor', level: 0, floor: 0, height: 4.2, width: 4,
        path: pts([45, 12], [47, 14], [49, 16], [49, 22], [47, 24], [47, 36], [45, 38]) },
      { id: 'CS', name: 'South corridor', kind: 'corridor', level: 0, floor: 0, height: 4.2, width: 4,
        path: pts([45, 38], [43, 40], [37.5, 40], [35.5, 42], [29.5, 42], [27.5, 40], [21, 40], [19, 38]) },
      { id: 'CW', name: 'West corridor', kind: 'corridor', level: 0, floor: 0, height: 4.2, width: 4,
        path: pts([19, 38], [17, 36], [15, 34], [15, 27], [17, 25], [17, 14], [19, 12]) },
      { id: 'HW', name: 'Hall west entry', kind: 'corridor', level: 0, floor: 0, height: 4.2, width: 4, path: pts([21, 30.5], [17, 30.5]) },
      { id: 'HE', name: 'Hall east entry', kind: 'corridor', level: 0, floor: 0, height: 4.2, width: 4, path: pts([43, 27], [45, 27]) },
      { id: 'HC', name: 'Cinema side corridor', kind: 'corridor', level: 0, floor: 0, height: 4.2, width: 4, path: pts([13, 31], [2, 31], [0, 29], [-5, 29]) },
      { id: 'SRI', name: 'Reactor ramp (in)', kind: 'stairs', level: 0, path: RAMP_IN, width: 4, h0: 0, h1: -3, height: 4.2, oneWay: 'in' },
      { id: 'SRO', name: 'Reactor ramp (out)', kind: 'stairs', level: 0, path: RAMP_OUT, width: 4, h0: 0, h1: -3, height: 4.2, oneWay: 'out' },

      // grand stair inside the hall, from the hall floor up to the lobby
      { id: 'SG', name: 'Grand stair (centre)', kind: 'stairs', level: [0, 1], from: P(GS.cx, GS.bottom), to: P(GS.cx, GS.band[1]), width: 2 * GS.half, h0: 0, h1: GS.mid, height: 4.5, inRoom: 'R1' },
      { id: 'SGL', name: 'Grand stair landing', kind: 'stairs', level: [0, 1], from: P(GS.cx, GS.band[1]), to: P(GS.cx, GS.band[0]), width: 2 * GS.half, h0: GS.mid, h1: GS.mid, height: 4.5, inRoom: 'R1' },
      ...[-1, 1].map(sg => ({ id: sg < 0 ? 'SGW' : 'SGE', name: `Grand stair (${sg < 0 ? 'west' : 'east'} arm)`, kind: 'stairs', level: [0, 1],
        from: P(GS.cx + sg * GS.half, (GS.band[0] + GS.band[1]) / 2), to: P(GS.cx + sg * (GS.cx - GS.armTo), (GS.band[0] + GS.band[1]) / 2),
        width: GS.band[1] - GS.band[0], h0: GS.mid, h1: UP, height: 4.5, inRoom: 'R1' })),
      ...[-1, 1].map(sg => ({ id: sg < 0 ? 'SGTW' : 'SGTE', name: `Grand stair top (${sg < 0 ? 'west' : 'east'})`, kind: 'stairs', level: [0, 1],
        from: P(GS.cx + sg * (GS.cx - GS.armTo), (GS.band[0] + GS.band[1]) / 2), to: P(GS.cx + sg * 11, (GS.band[0] + GS.band[1]) / 2),
        width: GS.band[1] - GS.band[0], h0: UP, h1: UP, height: 4.5, inRoom: 'R1' })),

      // ---------------- upper floor ----------------
      { id: 'A1', name: 'Hall (open air)', kind: 'air', level: 1, floor: 0, height: 12, poly: HALL },
      // gallery along the hall's north wall: links the two stair tops to the lobby, railing over the stair
      { id: 'GL', name: 'Hall gallery', kind: 'lobby', level: 1, floor: UP, height: 6, ceil: null, poly: pts([24, 14], [40, 14], [43, 17], [21, 17]) },
      { id: 'LB', name: 'Upper Lobby', kind: 'lobby', level: 1, floor: UP, height: 4.5, poly: pts([26, 4], [38, 4], [40, 6], [40, 14], [24, 14], [24, 6]) },
      { id: 'R5', name: 'Cinema', kind: 'room', size: 'large', color: '#4a2f5c', level: [0, 1], floor: 0, height: 10.8, poly: CINEMA,
        // stadium seating: 10 curved tiers rise from the screen (west) to the entry platform (east, +4.5)
        slope: { from: P(-1.5, 16), to: P(9, 16), h0: 0, h1: UP, steps: 10, curve: 1.2, half: 11 },
        note: 'Two floors tall. Rectangle with a curved 21:9 screen wall. Main door at the top (upstairs), small door by the screen (ground).',
        fill: [{ kind: 'at', type: 'curvedscreen', at: P(-7.3, 16), w: 16, bow: 0.79, rot: 90 }, { kind: 'tierseats', aisle: 1.8, margin: 1.0 }] },
      { id: 'R2', name: 'Security', kind: 'room', size: 'medium', color: '#9a3b3b', level: 1, floor: UP, height: 4.2,
        poly: pts([41, -6], [53, -6], [53, 4], [46, 4], [46, 0], [41, 0]),
        note: 'Upstairs, north-east. Camera wall and consoles. One door off its corridor.',
        fill: [{ kind: 'wall', type: 'screens', inset: 0.35, trim: 0.8, prefer: 'north' }, { kind: 'at', type: 'console', at: P(46, -3.6) }, { kind: 'at', type: 'console', at: P(50, -3.6) },
          { kind: 'at', type: 'holo_table', at: P(50, 1) }] },
      { id: 'R7', name: 'Pool', kind: 'room', size: 'large', color: '#3a7f8f', level: 1, floor: UP, height: 0.8, open: 'sky',
        poly: pts([52, 33.5], [64, 33.5], [64, 43], [62, 45], [52, 45], [50, 43], [50, 35.5]),
        note: 'Open rooftop with a low edge. Reached only by the walkway.',
        fill: [{ kind: 'pool', scale: 0.55 }] },

      { id: 'UW', name: 'Cinema corridor', kind: 'corridor', level: 1, floor: UP, height: 4.2, width: 4, path: pts([24, 10], [20, 10], [18, 8], [13, 8]) },
      { id: 'UN', name: 'Security corridor', kind: 'corridor', level: 1, floor: UP, height: 4.2, width: 4, path: pts([35, 4], [35, 0], [38, -3], [41, -3]) },
      // walkway to the Pool: hugs the Main Hall's outside wall (NE corner, east wall), then across to the Pool; on columns, railings
      { id: 'BR', name: 'Pool walkway', kind: 'corridor', level: 1, floor: UP, height: 4.2, width: 4, open: 'rail',
        path: pts([40, 12], [41, 12], [45.15, 16.15], [45.15, 38], [50, 38]) },
    ],

    // doors (only between a room and a corridor/lobby/stairs). level picks the floor.
    openings: [
      { at: P(21, 30.5), type: 'double', level: 0 },    // Main Hall west
      { at: P(43, 27), type: 'double', level: 0 },    // Main Hall east (south of the stair's east top)
      { at: P(49, 33), type: 'door', level: 0 },    // Vault
      { at: P(51, 21.3), type: 'double', level: 0 },  // Graveyard
      { at: RAMP_IN[RAMP_IN.length - 1], type: 'double', level: 0 },    // Reactor in (bottom of the west ramp)
      { at: RAMP_OUT[RAMP_OUT.length - 1], type: 'double', level: 0 },  // Reactor out (bottom of the east ramp)
      { at: P(13, 8), type: 'door', level: 1 },     // Cinema (top of the seating)
      { at: P(-4, 27), type: 'small', level: 0 },   // Cinema (small door by the screen, onto the west corridor)
      { at: P(41, -3), type: 'door', level: 1 },      // Security
      { at: P(50, 38), type: 'gap', w: 4, level: 1 },     // Pool (open gap at the end of the walkway)
    ],
    playerStart: { at: P(24.5, 30.5), yaw: 0 },
  };

  const MATERIALS = {
    wall: { color: '#c9cdd3' }, ceiling: { color: '#8d939c' }, frame: { color: '#ff7a59' },
    rail: { color: '#d0d4da' }, step: { color: '#6b7380' }, glass: { color: '#9fd8ff', opacity: 0.22 },
    beam: { color: '#59616c' }, corridor: { color: '#4a525e' }, balcony: { color: '#5a6270' }, junction: { color: '#525a66' },
    bark: { color: '#5a4030' }, leaf: { color: '#3f8f3a' }, cabinet: { color: '#7d8a99' },
    rack: { color: '#9aa3ad' }, plant: { color: '#5fb84a' }, bench: { color: '#e4e7ea' },
    screen: { color: '#4fc3ff', glow: 2 }, console: { color: '#3a4250' }, holo: { color: '#5ff0ff', glow: 3, opacity: 0.45 },
    tank: { color: '#7dff7a', glow: 2, opacity: 0.55 }, cage: { color: '#2c3138' }, robot: { color: '#e0a030' },
    reactor: { color: '#ff9a3c', glow: 4 }, metal: { color: '#7a828c' }, bed: { color: '#f2f2f2' },
    pod: { color: '#bfe8ff', glow: 0.6, opacity: 0.6 }, alarm: { color: '#ff3b3b', glow: 3 }, vent: { color: '#20252c' },
    lamp: { color: '#fff4dc', glow: 4 }, rubble: { color: '#6a625a' },
    dirt: { color: '#5a4a38' }, tile: { color: '#c9d3d8' }, water: { color: '#3fa7d6', glow: 0.3, opacity: 0.65 }, stone: { color: '#8a8f96' },
    gold: { color: '#e0b84a', glow: 0.4 }, panel: { color: '#d8c04a', glow: 1.2 }, seat: { color: '#7a2a35' }, bigscreen: { color: '#e8f2ff', glow: 2.5 },
    pillar: { color: '#b9b2a6' }, safe: { color: '#7f8790' }, carpet: { color: '#4a2230' }, terrain: { color: '#6b6650' },
    roof: { color: '#8a8478' }, facade: { color: '#a8a39a' },
  };

  // ============================================================
  //  GEOMETRY
  // ============================================================
  // corridor polygon from a polyline: mitred bends, square ends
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
        // curved stairs/ramp: floor follows the distance along the path
        s.poly = pathPoly(s.path, s.width);
        s.cum = [0]; edges(s.path).slice(0, -1).forEach(([a, b]) => s.cum.push(s.cum[s.cum.length - 1] + len(sub(b, a))));
        s.L = s.cum[s.cum.length - 1]; s.from = s.path[0]; s.to = s.path[s.path.length - 1];
        s.floor = Math.min(s.h0, s.h1); s.top = Math.max(s.h0, s.h1) + s.height;
      } else if (s.kind === 'stairs') {
        Object.assign(s, stairsGeom(s));
        s.floor = Math.min(s.h0, s.h1); s.top = Math.max(s.h0, s.h1) + s.height;
      } else {
        if (s.path) s.poly = pathPoly(s.path, s.width);
        s.top = s.floor + s.height;
      }
      if (s.kind === 'room') s.c = centroid(s.poly);
      if (s.slope) { const d = sub(s.slope.to, s.slope.from); s.slope = { curve: 0, half: 1, ...s.slope, L: len(d), u: norm(d), n: perp(norm(d)) }; }
      return s;
    });
    // stairs inside a room are open up to that room's ceiling (no hanging boxes above them)
    out.filter(s => s.inRoom).forEach(s => { const r = out.find(q => q.id === s.inRoom); s.top = Math.max(s.top, r.top); });
    return out;
  }
  const floorAt = (s, p) => {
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
  // distance along a path-stairs to the point nearest p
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
  const flowKind = s => s.kind === 'corridor' || s.kind === 'lobby' || s.kind === 'stairs' || s.kind === 'air';

  const OPENING = { gap: { w: 4, h: null }, small: { w: 1.0, h: 'smallDoorHeight' }, door: { w: 1.5, h: 'doorHeight' }, double: { w: 3.0, h: 'doubleDoorHeight' } };
  const BANDS = [[-20, SPLIT], [SPLIT, 40]];

  // ============================================================
  //  BUILD
  // ============================================================
  function build(def) {
    def = def || MAP;
    const errors = [];
    const sp = prepare(def);
    const byId = Object.fromEntries(sp.map(s => [s.id, s]));
    const rooms = Object.fromEntries(sp.filter(s => s.kind === 'room').map(s => [s.id, s]));
    // the space under a point; with feet given, the one whose floor is closest
    const spaceAt = (p, feet) => {
      const hit = sp.filter(s => walkable(s) && inPoly(p, s.poly));
      if (!hit.length) return null;
      if (feet === undefined) return hit[0];
      return hit.sort((a, b) => Math.abs(floorAt(a, p) - feet) - Math.abs(floorAt(b, p) - feet))[0];
    };
    const segD = (p, a, b) => { const ab = sub(b, a), L2 = dot(ab, ab), t = L2 ? Math.max(0, Math.min(1, dot(sub(p, a), ab) / L2)) : 0; return len(sub(p, add(a, mul(ab, t)))); };

    const pieces = [], plan = [], frames = [], colliders = [];
    const adj = {}; sp.forEach(s => { adj[s.id] = new Set(); });
    const link = (a, b) => { adj[a].add(b); adj[b].add(a); };
    const doorCount = {};

    [0, 1].forEach(L => {
      const band = BANDS[L];
      const lv = sp.filter(s => s.levels.includes(L));
      // 1. shared and exterior intervals on this level
      const intervals = [];
      lv.forEach((A, i) => {
        edges(A.poly).forEach(([e0, e1]) => {
          const EL = len(sub(e1, e0));
          if (EL < 1e-6) return;
          const u = mul(sub(e1, e0), 1 / EL), cuts = [];
          lv.forEach((B, j) => {
            if (j === i) return;
            edges(B.poly).forEach(([f0, f1]) => {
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
            if (j > i) intervals.push({ a: A, b: lv[j], p0: at(Math.max(lo, t)), p1: at(hi) });
            t = Math.max(t, hi);
          });
          if (EL > t + 0.02) intervals.push({ a: A, b: null, p0: at(t), p1: at(EL) });
        });
      });
      intervals.forEach(iv => { iv.L = len(sub(iv.p1, iv.p0)); iv.u = mul(sub(iv.p1, iv.p0), 1 / iv.L); iv.openings = []; });

      // 2. doors on this level
      def.openings.filter(o => o.level === L).forEach(o => {
        const spec = OPENING[o.type], w = o.w || spec.w;
        const iv = intervals.find(iv => iv.b && Math.abs(cross(iv.u, sub(o.at, iv.p0))) < 0.05 &&
          dot(sub(o.at, iv.p0), iv.u) >= w / 2 - 0.02 && dot(sub(o.at, iv.p0), iv.u) <= iv.L - w / 2 + 0.02);
        if (!iv) { errors.push(`${o.type} at (${rp(o.at)}) on level ${L} is not on a shared wall wide enough for it`); return; }
        if (iv.a.kind === 'room' && iv.b.kind === 'room') errors.push(`door between two rooms (${iv.a.name} / ${iv.b.name}) is not allowed`);
        const c = dot(sub(o.at, iv.p0), iv.u);
        iv.openings.push({ ...o, w, s0: c - w / 2, s1: c + w / 2, dh: spec.h ? def[spec.h] : null });
      });

      // 3. walls, railings, door frames
      const P = (iv, s) => add(iv.p0, mul(iv.u, s));
      const push = (iv, s0, s1, z0, z1, type, ext0, ext1) => {
        z0 = Math.max(z0, band[0]); z1 = Math.min(z1, band[1]);
        if (s1 - s0 < 0.01 || z1 - z0 < 0.01) return;
        const piece = { p0: P(iv, s0), p1: P(iv, s1), z0, z1, type, ext0, ext1, level: L };
        pieces.push(piece);
        colliders.push({ a: piece.p0, b: piece.p1, r: type === 'rail' ? 0.06 : T / 2, z0: type === 'rail' ? z0 - 1.0 : z0, z1 });
      };
      const rail = (iv, s0, s1, base) => {
        const z0 = base + 1.0;
        if (z0 < band[0] - 0.5 || z0 > band[1]) return;
        pieces.push({ p0: P(iv, s0), p1: P(iv, s1), z0, z1: z0 + 0.08, type: 'rail', level: L });
        colliders.push({ a: P(iv, s0), b: P(iv, s1), r: 0.06, z0: base, z1: base + 1.08 });
      };
      intervals.forEach(iv => {
        const A = iv.a, B = iv.b;
        const fl = s => [floorAt(s, iv.p0), floorAt(s, iv.p1)];
        if (!B) {
          if (A.kind === 'air') { push(iv, 0, iv.L, band[0], A.top, 'wall', true, true); plan.push({ p0: iv.p0, p1: iv.p1, type: 'wall', level: L }); return; }
          const lowA = Math.min(...fl(A)) - 0.2;
          if (A.open === 'rail') {
            rail(iv, 0, iv.L, floorAt(A, P(iv, iv.L / 2)));
            plan.push({ p0: iv.p0, p1: iv.p1, type: 'rail', level: L });
          } else {
            push(iv, 0, iv.L, lowA, A.top, 'wall', true, true);
            plan.push({ p0: iv.p0, p1: iv.p1, type: 'wall', level: L });
          }
          return;
        }
        const lowest = Math.min(...fl(A), ...fl(B)) - 0.2, highest = Math.max(A.top, B.top);
        const openPair = (flowKind(A) && flowKind(B)) || A.inRoom === B.id || B.inRoom === A.id;
        if (openPair) {
          // walk the shared edge in ~1 m pieces so railings and ledges follow sloped stairs
          const n = Math.max(1, Math.ceil(iv.L / 1));
          let linked = false, anyRail = false;
          for (let k = 0; k < n; k++) {
            const s0 = iv.L * k / n, s1 = iv.L * (k + 1) / n, m = P(iv, (s0 + s1) / 2);
            const fa = floorAt(A, m), fb = floorAt(B, m), base = Math.max(fa, fb), passTop = Math.min(A.top, B.top);
            push(iv, s0, s1, lowest, base, 'wall', false, false);
            push(iv, s0, s1, passTop, highest, 'wall', false, false);
            if (Math.abs(fa - fb) > 0.35) { rail(iv, s0, s1, base); anyRail = true; }
            else if (walkable(A) && walkable(B)) linked = true;
          }
          if (linked) link(A.id, B.id);
          plan.push({ p0: iv.p0, p1: iv.p1, type: anyRail ? 'rail' : 'open', level: L });
          return;
        }
        const ops = iv.openings.slice().sort((p, q) => p.s0 - q.s0);
        let s = 0;
        ops.forEach(o => {
          const base = Math.max(floorAt(A, o.at), floorAt(B, o.at));
          push(iv, s, o.s0, lowest, highest, 'wall', s === 0, false);
          if (s < o.s0) plan.push({ p0: P(iv, s), p1: P(iv, o.s0), type: 'wall', level: L });
          push(iv, o.s0, o.s1, lowest, base, 'wall', false, false);
          if (o.dh) {
            push(iv, o.s0, o.s1, base + o.dh, highest, 'wall', false, false);
            frames.push({ p0: P(iv, o.s0), p1: P(iv, o.s1), u: iv.u, base, dh: o.dh, w: o.w });
          }
          plan.push({ p0: P(iv, o.s0), p1: P(iv, o.s1), type: 'door', level: L });
          link(A.id, B.id);
          [A, B].forEach(x => { if (x.kind === 'room') doorCount[x.id] = (doorCount[x.id] || 0) + 1; });
          s = o.s1;
        });
        push(iv, s, iv.L, lowest, highest, 'wall', s === 0, true);
        if (s < iv.L) plan.push({ p0: P(iv, s), p1: iv.p1, type: 'wall', level: L });
      });

      // overlap check on this level
      const xs = lv.flatMap(s => s.poly.map(p => p[0])), ys = lv.flatMap(s => s.poly.map(p => p[1]));
      outer: for (let y = Math.min(...ys) + 0.25; y < Math.max(...ys); y += 0.5) for (let x = Math.min(...xs) + 0.25; x < Math.max(...xs); x += 0.5) {
        const hit = lv.filter(s => inPoly([x, y], s.poly));
        if (hit.length > 1) { errors.push(`level ${L}: overlap at (${x}, ${y}): ${hit.map(s => s.id).join(', ')}`); break outer; }
      }
    });

    // 4. meshes
    const meshes = [];
    const yawOf = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    const M = (shape, name, folder, pos, size, yaw, mat) => meshes.push({ shape, name, folder, pos: pos.map(round), size: size.map(round), yaw: round(yaw || 0), mat });
    pieces.forEach((p, i) => {
      const u = norm(sub(p.p1, p.p0));
      const a = p.ext0 ? sub(p.p0, mul(u, T / 2)) : p.p0, b = p.ext1 ? add(p.p1, mul(u, T / 2)) : p.p1;
      const c = lerp(a, b, 0.5), Lp = len(sub(b, a));
      M('cube', `${p.type === 'rail' ? 'Rail' : 'Wall'}_${i}`, (p.level ? 'Upper/' : '') + (p.type === 'wall' ? 'Walls' : 'Railings'),
        [c[0], c[1], (p.z0 + p.z1) / 2], [Lp, p.type === 'rail' ? 0.08 : T, p.z1 - p.z0], yawOf(a, b), p.type === 'rail' ? 'rail' : 'wall');
      if (p.type === 'rail') M('cube', `RailPost_${i}`, (p.level ? 'Upper/' : '') + 'Railings', [a[0], a[1], p.z0 - 0.46], [0.06, 0.06, 1.0], 0, 'rail');
    });
    frames.forEach((f, i) => {
      const c = lerp(f.p0, f.p1, 0.5), yaw = yawOf(f.p0, f.p1), F = T + 0.06;
      M('cube', `DoorFrame_${i}_Top`, 'DoorFrames', [c[0], c[1], f.base + f.dh + 0.06], [f.w + 0.24, F, 0.12], yaw, 'frame');
      [-1, 1].forEach(sg => {
        const q = add(c, mul(f.u, sg * (f.w / 2 + 0.06)));
        M('cube', `DoorFrame_${i}_Post${sg > 0 ? 'R' : 'L'}`, 'DoorFrames', [q[0], q[1], f.base + f.dh / 2], [0.12, F, f.dh], yaw, 'frame');
      });
    });
    sp.filter(s => s.kind === 'stairs').forEach(s => {
      const N = Math.ceil(Math.abs(s.h1 - s.h0) / 0.18), lo = Math.min(s.h0, s.h1) - 0.2;
      if (!N) { const c = lerp(s.from, s.to, 0.5); M('cube', `${s.id}_Landing`, 'Stairs', [c[0], c[1], (lo + s.h0) / 2], [s.L + 0.01, s.width, s.h0 - lo], yawOf(s.from, s.to), 'step'); return; }
      for (let k = 0; k < N; k++) {
        const f = pathFrame(s, s.L * (k + 0.5) / N), c = f.p;
        const topZ = s.h0 + (s.h1 - s.h0) * ((s.h1 > s.h0 ? k + 1 : k) / N);
        // on a curve, deepen each step a little so the outer edge has no gaps
        M('cube', `${s.id}_Step${k}`, 'Stairs', [c[0], c[1], (lo + topZ) / 2], [s.L / N * (s.path ? 1.3 : 1) + 0.01, s.width, topZ - lo], Math.atan2(f.t[1], f.t[0]) * 180 / Math.PI, 'step');
      }
    });

    // one flat roof over the ground floor (inside FOOT); holes where rooms rise above it (Main Hall, Cinema)
    const roofHoles = sp.filter(s => s.kind === 'room' && s.levels.includes(0) && s.top > SPLIT + 0.01);
    const roofAt = p => inPoly(p, FOOT) && !roofHoles.some(s => inPoly(p, s.ceil || s.poly));
    // support columns under upper floors wherever nothing solid stands below (no roof, no room)
    const solidBelow = p => roofAt(p) || roofHoles.some(s => inPoly(p, s.ceil || s.poly)) || sp.some(s => s.levels.includes(0) && !s.open && s.kind !== 'air' && inPoly(p, s.poly));
    const edgeD = (p, poly) => Math.min(...edges(poly).map(([a, b]) => segD(p, a, b)));
    const colPts = [];
    sp.filter(s => s.levels.length === 1 && s.levels[0] === 1 && walkable(s)).forEach(s => {
      const cand = [];
      if (s.path) {
        edges(s.path).slice(0, -1).forEach(([a, b]) => {
          const Ls = len(sub(b, a)), u = norm(sub(b, a)), n = perp(u);
          for (let t = 0; t <= Ls + 0.01; t += Math.max(2, Ls / Math.ceil(Ls / 4))) {
            const c = add(a, mul(u, t));
            cand.push(add(c, mul(n, s.width / 2 - 0.35)), sub(c, mul(n, s.width / 2 - 0.35)));
          }
        });
      } else {
        s.poly.forEach(v => { const c = centroid(s.poly), d = norm(sub(c, v)); cand.push(add(v, mul(d, 0.6))); });
        const xs = s.poly.map(p => p[0]), ys = s.poly.map(p => p[1]);
        for (let y = Math.ceil(Math.min(...ys) / 4) * 4; y < Math.max(...ys); y += 4) for (let x = Math.ceil(Math.min(...xs) / 4) * 4; x < Math.max(...xs); x += 4) {
          if (inPoly([x, y], s.poly) && edgeD([x, y], s.poly) > 0.5) cand.push([x, y]);
        }
      }
      cand.forEach(p => {
        if (!solidBelow(p) && colPts.every(q => len(sub(p, q)) > 2.2) && def.openings.every(o => len(sub(o.at, p)) > 2)) colPts.push(p);
      });
    });
    colPts.forEach((p, i) => {
      M('cube', `Column_${i}`, 'Columns', [p[0], p[1], (SPLIT - 0.4) / 2], [0.45, 0.45, SPLIT + 0.4], 0, 'beam');
      colliders.push({ a: p, b: p, r: 0.25, z0: -0.4, z1: SPLIT });
    });

    // ground plane around the station (rows of tiles), leaving the sunken Reactor area open
    let groundRect;
    {
      const xs = sp.flatMap(s => s.poly.map(p => p[0])), ys = sp.flatMap(s => s.poly.map(p => p[1]));
      const x0 = Math.floor(Math.min(...xs)) - 6, x1 = Math.ceil(Math.max(...xs)) + 6, y0 = Math.floor(Math.min(...ys)) - 6, y1 = Math.ceil(Math.max(...ys)) + 6;
      groundRect = { x0, y0, x1, y1 };
      const sunken = sp.filter(s => s.floor < -0.5 || (s.kind === 'stairs' && Math.min(s.h0, s.h1) < -0.5));
      const hole = (x, y) => sunken.some(s => [[x, y], [x + 2, y], [x, y + 2], [x + 2, y + 2], [x + 1, y + 1]].some(q => inPoly(q, s.poly)));
      for (let y = y0; y < y1; y += 2) {
        let start = null;
        for (let x = x0; x <= x1; x += 2) {
          const solid = x < x1 && !hole(x, y);
          if (solid && start === null) start = x;
          if (!solid && start !== null) { M('cube', `Ground_${y}_${start}`, 'Ground', [(start + x) / 2, y + 1, -0.36], [x - start, 2, 0.28], 0, 'dirt'); start = null; }
        }
      }
    }

    // the roof: exact strips of FOOT minus the holes (rows with the same runs are merged)
    {
      const ys = FOOT.map(p => p[1]), rows = [];
      for (let y = Math.min(...ys); y < Math.max(...ys) - 1e-6; y += 0.5) {
        const cuts = roofHoles.flatMap(s => scan(s.ceil || s.poly, y + 0.25)).sort((a, b) => a[0] - b[0]), runs = [];
        scan(FOOT, y + 0.25).forEach(([fa, fb]) => {
          let x = fa;
          cuts.forEach(([a, b]) => { if (b <= x || a >= fb) return; if (a > x + 0.01) runs.push([x, a]); x = Math.max(x, b); });
          if (fb > x + 0.01) runs.push([x, fb]);
        });
        const key = runs.map(r => r.map(round).join(',')).join(';'), last = rows[rows.length - 1];
        if (last && last.key === key) last.y1 = y + 0.5; else rows.push({ key, runs, y0: y, y1: y + 0.5 });
      }
      rows.forEach((r, i) => r.runs.forEach(([a, b], j) => M('cube', `Roof_${i}_${j}`, 'Upper/Roof', [(a + b) / 2, (r.y0 + r.y1) / 2, ROOF - 0.05], [b - a, r.y1 - r.y0, 0.1], 0, 'roof')));
      // outer walls of the building, up to a low parapet on the roof; door holes where a ground door sits on the outline
      edges(FOOT).forEach(([a, b], i) => {
        const Le = len(sub(b, a)), u = norm(sub(b, a)), cuts = [];
        def.openings.filter(o => o.level === 0 && segD(o.at, a, b) < 0.05).forEach(o => {
          const c = dot(sub(o.at, a), u), w = o.w || OPENING[o.type].w;
          cuts.push([c - w / 2, c + w / 2, OPENING[o.type].h ? def[OPENING[o.type].h] : 0]);
        });
        const wall = (s0, s1, z0, z1, tag) => {
          if (s1 - s0 < 0.01) return;
          const c = add(a, mul(u, (s0 + s1) / 2));
          M('cube', `Facade_${i}${tag}`, 'Facade', [c[0], c[1], (z0 + z1) / 2], [s1 - s0 + 0.3, 0.3, z1 - z0], yawOf(a, b), 'facade');
        };
        let t = 0;
        cuts.sort((p, q) => p[0] - q[0]).forEach(([s0, s1, dh], k) => { wall(t, s0, -0.2, ROOF + 0.6, `_${k}`); wall(s0, s1, dh, ROOF + 0.6, `_Door${k}`); t = s1; });
        wall(t, Le, -0.2, ROOF + 0.6, '');
      });
    }

    // props
    const C = { openings: def.openings, rooms };
    const yawOfRoom = () => 0, toWorld = (room, q) => add(room.c, q);
    let curRoom = null;
    const zAtRoom = () => (curRoom ? curRoom.floor : 0);
    // automatic prop placement that fits any room shape and keeps doors clear
    const clearPts = C.openings.map(o => o.at).concat(sp.filter(s => s.kind === 'stairs').flatMap(s => [s.from, s.to]));  // path stairs have from/to too
    const edgeDist = (p, poly) => Math.min(...edges(poly).map(([a, b]) => segD(p, a, b)));
    let pseed = 11;
    const prnd = () => (pseed = (pseed * 16807) % 2147483647) / 2147483647;
    const exteriorEdges = room => edges(room.poly).filter(([a, b]) => !C.openings.some(o => segD(o.at, a, b) < 0.2))
      .sort((p, q) => len(sub(q[1], q[0])) - len(sub(p[1], p[0])));
    const extraSlabs = [];
    function autoProps(r0, room) {
      const out = [], blockers = [];
      const ok = (p, margin, r = 0) => inPoly(p, room.poly) && edgeDist(p, room.poly) >= margin &&
        clearPts.every(q => len(sub(p, q)) >= 2.3 + r) && blockers.every(b => segD(p, b.a, b.b) >= b.r + r);
      const inward = ([a, b]) => { const u = norm(sub(b, a)); let n = perp(u); if (!inPoly(add(lerp(a, b, 0.5), mul(n, 0.05)), room.poly)) n = mul(n, -1); return { u, n }; };
      (r0.fill || []).forEach(f => {
        if (f.kind === 'at') {
          out.push({ ...f, type: f.type, at: f.at, world: true, rot: f.rot || 0, abs: true });
          blockers.push({ a: f.at, b: f.at, r: f.type === 'reactor' ? 3.4 : 1.4 });
        } else if (f.kind === 'center') {
          const p = add(room.c, f.off || [0, 0]);
          out.push({ type: f.type, at: p, world: true }); blockers.push({ a: p, b: p, r: f.type === 'reactor' ? 3.4 : f.type === 'tree_giant' ? 1.6 : 1.4 });
        } else if (f.kind === 'rows') {
          const wl = exteriorEdges(room)[0];
          const u = f.angle === 'wall' && wl ? norm(sub(wl[1], wl[0])) : dir(f.angle), n = perp(u);
          const pn = room.poly.map(p => dot(p, n)), pu = room.poly.map(p => dot(p, u));
          const n0 = Math.min(...pn), n1 = Math.max(...pn), u0 = Math.min(...pu), u1 = Math.max(...pu);
          const count = Math.max(1, Math.floor((n1 - n0 - 2 * f.margin) / f.spacing) + 1), mid = (n0 + n1) / 2;
          for (let i = 0; i < count; i++) {
            const o = mid + (i - (count - 1) / 2) * f.spacing, runs = [];
            let start = null;
            for (let t = u0; t <= u1 + 0.3; t += 0.3) {
              const good = t <= u1 && ok(add(mul(n, o), mul(u, t)), f.margin);
              if (good && start === null) start = t;
              if (!good && start !== null) { runs.push([start, t - 0.3]); start = null; }
            }
            runs.forEach(([t0, t1]) => {
              for (let t = t0; t + 1.4 <= t1; ) {
                const e = Math.min(t + f.seg, t1);
                out.push({ type: f.type, from: add(mul(n, o), mul(u, t)), to: add(mul(n, o), mul(u, e)), world: true });
                t = e + f.gap;
              }
            });
          }
          out.filter(q => q.from).forEach(q => blockers.push({ a: q.from, b: q.to, r: 0.6 }));
        } else if (f.kind === 'scatter') {
          const xs = room.poly.map(p => p[0]), ys = room.poly.map(p => p[1]), placed = [];
          for (let k = 0; k < 600 && placed.length < f.count; k++) {
            const p = [Math.min(...xs) + prnd() * (Math.max(...xs) - Math.min(...xs)), Math.min(...ys) + prnd() * (Math.max(...ys) - Math.min(...ys))];
            if (!ok(p, f.margin, 0.6) || placed.some(q => len(sub(p, q)) < f.minDist)) continue;
            placed.push(p);
            const sc = f.s ? f.s[0] + prnd() * (f.s[1] - f.s[0]) : 1;
            out.push({ type: f.type, at: p, s: sc, world: true });
          }
          placed.forEach(p => blockers.push({ a: p, b: p, r: 1.2 }));
        } else if (f.kind === 'tierseats' && room.slope) {
          // one curved row of seats on each tier (follows the screen), split by a centre aisle
          const { from, u, n, L, steps, curve, half } = room.slope;
          for (let k = 0; k < steps; k++) {
            const d = L * (k + 0.55) / steps;
            const P2 = t => add(add(from, mul(n, t)), mul(u, d - curve * (t / half) ** 2));
            let run = [];
            const flush = () => {
              for (let i = 0; i + 1 < run.length; i += 6) { const a = run[i], b = run[Math.min(i + 6, run.length - 1)]; if (len(sub(b, a)) > 0.9) out.push({ type: 'seats', from: a, to: b, world: true }); }
              run = [];
            };
            for (let t = -half - 2; t <= half + 2; t += 0.25) {
              const p = P2(t);
              const good = inPoly(p, room.poly) && edgeDist(p, room.poly) >= f.margin && Math.abs(t) >= f.aisle / 2 && clearPts.every(q => len(sub(p, q)) >= 2.3);
              if (good) run.push(p); else flush();
            }
            flush();
          }
        } else if (f.kind === 'pool') {
          // water in the middle of the room, a low rim around it
          const poly = room.poly.map(p => rp(add(room.c, mul(sub(p, room.c), f.scale || 0.55))));
          extraSlabs.push({ id: room.id, part: 'Water', poly, z0: 0.02, z1: 0.08, mat: 'water' });
          edges(poly).forEach(([a, b], i) => { out.push({ type: 'rim', from: a, to: b, world: true }); });
          blockers.push(...edges(poly).map(([a, b]) => ({ a, b, r: 1.2 })));
          poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length]; propColliders.push({ a: p, b: q, r: 0.2 }); });
          // keep players out of the water: colliders across the whole pool
          const c0 = centroid(poly); poly.forEach(p => propColliders.push({ a: p, b: c0, r: 0.2 }));
        } else if (f.kind === 'wall' || f.kind === 'wallpoints') {
          const PREF = { west: [-1, 0], east: [1, 0], north: [0, -1], south: [0, 1] };
          let ex = exteriorEdges(room)[0];
          if (f.prefer) ex = exteriorEdges(room).filter(e => len(sub(e[1], e[0])) > 3).sort((e1, e2) => {
            const out = e => { const { n } = inward(e); return -dot(n, PREF[f.prefer]); };
            return out(e2) - out(e1);
          })[0] || ex;
          if (!ex) return;
          const { u, n } = inward(ex), L = len(sub(ex[1], ex[0]));
          if (f.kind === 'wall') {
            const a = add(add(ex[0], mul(u, f.trim)), mul(n, f.inset)), b = add(add(ex[1], mul(u, -f.trim)), mul(n, f.inset));
            out.push({ type: f.type, from: a, to: b, world: true });
            blockers.push({ a, b, r: f.keep || 0.8 });
          } else {
            const cnt = Math.min(f.max || 99, Math.floor((L - 2.4) / f.spacing) + 1), st = (L - (cnt - 1) * f.spacing) / 2;
            const rot = Math.atan2(u[1], u[0]) * 180 / Math.PI;
            for (let i = 0; i < cnt; i++) {
              const p = add(add(ex[0], mul(u, st + i * f.spacing)), mul(n, f.inset));
              if (ok(p, f.inset - 0.15)) { out.push({ type: f.type, at: p, rot, abs: true, world: true }); blockers.push({ a: p, b: p, r: 1 }); }
            }
          }
        }
      });
      return out;
    }

    // props (room-local coordinates, or world coordinates from autoProps)
    const propColliders = [];
    const zAt = p => (curRoom ? floorAt(curRoom, p) : 0);
    sp.filter(s => s.kind === 'room').forEach(r0 => {
      const room = r0;
      curRoom = room;
      const before = propColliders.length;
      const ry = yawOfRoom(room), W = q => toWorld(room, q);
      autoProps(r0, room).concat(r0.props || []).forEach((pr, n) => {
        const nm = `${room.id}_${pr.type}_${n}`;
        if (pr.from) {
          const a = pr.world ? pr.from : W(pr.from), b = pr.world ? pr.to : W(pr.to), c = lerp(a, b, 0.5), L = len(sub(b, a)), yaw = yawOf(a, b), z = zAt(c);
          const line = (folder, mat, depth, h, z0 = 0, tag = '') => M('cube', nm + tag, folder, [c[0], c[1], z + z0 + h / 2], [L, depth, h], yaw, mat);
          if (pr.type === 'cabinets') {
            line('Props/Cabinets', 'cabinet', 0.6, 2.2);
            const k = Math.floor(L / 0.9);
            for (let i = 1; i < k; i++) { const q = lerp(a, b, i / k); M('cube', `${nm}_Seam${i}`, 'Props/Cabinets', [q[0], q[1], z + 1.1], [0.03, 0.62, 2.2], yaw, 'metal'); }
            propColliders.push({ a, b, r: 0.3 });
          } else if (pr.type === 'racks') {
            line('Props/Racks', 'rack', 0.9, 0.08, 2.32, '_Top'); line('Props/Racks', 'rack', 0.9, 0.08, 0.3, '_Low');
            line('Props/Racks', 'plant', 0.7, 0.35, 0.95, '_PlantA'); line('Props/Racks', 'plant', 0.7, 0.35, 1.6, '_PlantB');
            [a, b].forEach((q, e) => M('cube', `${nm}_Leg${e}`, 'Props/Racks', [q[0], q[1], z + 1.2], [0.08, 0.9, 2.4], yaw, 'metal'));
            propColliders.push({ a, b, r: 0.45 });
          } else if (pr.type === 'bench') { line('Props/Lab', 'bench', 0.9, 0.95); propColliders.push({ a, b, r: 0.45 }); }
          else if (pr.type === 'screens') line('Props/Security', 'screen', 0.12, 1.8, 0.9);
          else if (pr.type === 'bigscreen') line('Props/Cinema', 'bigscreen', 0.12, 3.2, 1.2);
          else if (pr.type === 'panels') { line('Props/Reactor', 'panel', 0.5, 2.2); propColliders.push({ a, b, r: 0.25 }); }
          else if (pr.type === 'safes') { line('Props/Vault', 'safe', 0.7, 2.4); propColliders.push({ a, b, r: 0.35 }); }
          else if (pr.type === 'seats') { line('Props/Cinema', 'seat', 0.75, 0.5, 0, '_Base'); line('Props/Cinema', 'seat', 0.15, 0.55, 0.45, '_Back'); propColliders.push({ a, b, r: 0.38 }); }
          else if (pr.type === 'rim') { line('Props/Pool', 'tile', 0.35, 0.45); }
          else if (pr.type === 'graves') {
            const k = Math.max(1, Math.floor(L / 1.5));
            for (let i = 0; i <= k; i++) {
              const q = lerp(a, b, k ? i / k : 0.5);
              M('cube', `${nm}_Stone${i}`, 'Props/Graveyard', [q[0], q[1], z + 0.45], [0.7, 0.18, 0.9], yaw, 'stone');
              const m2 = add(q, mul(perp(norm(sub(b, a))), 0.95));
              M('cube', `${nm}_Mound${i}`, 'Props/Graveyard', [m2[0], m2[1], z + 0.08], [0.8, 1.7, 0.16], yaw, 'dirt');
            }
            propColliders.push({ a, b, r: 0.2 });
          }
          return;
        }
        const [x, y] = pr.world ? pr.at : W(pr.at), z = zAt([x, y]), yaw = pr.abs ? pr.rot : (pr.rot || 0) + ry;
        const Cc = r => propColliders.push({ a: [x, y], b: [x, y], r });
        switch (pr.type) {
          case 'tree_giant':
            M('cylinder', `${nm}_Trunk`, 'Props/Trees', [x, y, z + 3.6], [2.2, 2.2, 7.2], 0, 'bark');
            M('sphere', `${nm}_Canopy`, 'Props/Trees', [x, y, z + 7.6], [10, 10, 4.4], 0, 'leaf');
            M('sphere', `${nm}_Canopy2`, 'Props/Trees', [x + 2.4, y - 1.2, z + 6.6], [5.5, 5.5, 3], 0, 'leaf');
            M('sphere', `${nm}_Canopy3`, 'Props/Trees', [x - 2.6, y + 1.5, z + 6.8], [5, 5, 2.8], 0, 'leaf');
            Cc(1.2); break;
          case 'tree': {
            const s = pr.s || 1;
            M('cylinder', `${nm}_Trunk`, 'Props/Trees', [x, y, z + 1.8 * s], [0.5, 0.5, 3.6 * s], 0, 'bark');
            M('sphere', `${nm}_Canopy`, 'Props/Trees', [x, y, z + 4.6 * s], [4.4 * s, 4.4 * s, 3.4 * s], 0, 'leaf');
            Cc(0.3); break;
          }
          case 'table_round':
            M('cylinder', nm, 'Props/Hollow', [x, y, z + 0.42], [3.2, 3.2, 0.84], 0, 'console');
            M('cylinder', `${nm}_Button`, 'Props/Hollow', [x, y, z + 0.92], [0.5, 0.5, 0.16], 0, 'alarm');
            Cc(1.6); break;
          case 'console':
            M('cube', nm, 'Props/Consoles', [x, y, z + 0.5], [1.8, 0.8, 1.0], yaw, 'console');
            M('cube', `${nm}_Screen`, 'Props/Consoles', [x, y, z + 1.05], [1.6, 0.1, 0.5], yaw, 'screen');
            Cc(0.7); break;
          case 'holo_table':
            M('cylinder', nm, 'Props/Overwatch', [x, y, z + 0.48], [2.2, 2.2, 0.95], 0, 'console');
            M('cone', `${nm}_Holo`, 'Props/Overwatch', [x, y, z + 1.75], [1.8, 1.8, 1.6], 0, 'holo');
            Cc(1.1); break;
          case 'tank':
            M('cylinder', nm, 'Props/Tanks', [x, y, z + 1.3], [1.6, 1.6, 2.6], 0, 'tank');
            M('cylinder', `${nm}_Base`, 'Props/Tanks', [x, y, z + 0.1], [1.9, 1.9, 0.2], 0, 'metal');
            M('cylinder', `${nm}_Cap`, 'Props/Tanks', [x, y, z + 2.65], [1.9, 1.9, 0.2], 0, 'metal');
            Cc(0.9); break;
          case 'cage':
            [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], k) => M('cube', `${nm}_Bar${k}`, 'Props/Overwatch', [x + a, y + b, z + 1], [0.08, 0.08, 2], 0, 'cage'));
            M('cube', `${nm}_Top`, 'Props/Overwatch', [x, y, z + 2], [2.08, 2.08, 0.08], 0, 'cage');
            M('cube', `${nm}_Robot`, 'Props/Overwatch', [x, y, z + 0.45], [1.0, 0.5, 0.6], 30, 'robot');
            Cc(1.1); break;
          case 'reactor':
            M('cylinder', nm, 'Props/Furnace', [x, y, z + 3.3], [5.2, 5.2, 6.6], 0, 'reactor');
            [1.2, 2.9, 4.6, 6.3].forEach((h, k) => M('cylinder', `${nm}_Ring${k}`, 'Props/Furnace', [x, y, z + h], [6.4, 6.4, 0.35], 0, 'metal'));
            Cc(3.2); break;
          case 'bed': M('cube', nm, 'Props/MendWard', [x, y, z + 0.35], [1.0, 2.1, 0.7], yaw, 'bed'); Cc(1.0); break;
          case 'scanner':
            M('cylinder', nm, 'Props/MendWard', [x, y, z + 0.12], [2.2, 2.2, 0.24], 0, 'holo');
            M('cylinder', `${nm}_Ring`, 'Props/MendWard', [x, y, z + 2.6], [2.4, 2.4, 0.2], 0, 'metal');
            break;
          case 'pod': M('cylinder', nm, 'Props/Vault', [x, y, z + 1.15], [1.3, 1.3, 2.3], 0, 'pod'); Cc(0.65); break;
          case 'pillar': M('cylinder', nm, 'Props/MainHall', [x, y, z + (curRoom.top - z) / 2], [1.1, 1.1, curRoom.top - z], 0, 'pillar'); Cc(0.6); break;
          case 'curvedscreen': {
            // 21:9 screen bent toward the audience; built from flat panels along an arc
            const Wd = pr.w, Hd = Wd * 9 / 21, bow = pr.bow || 1, N = 14, ux = dir(yaw), aud = perp(ux).map(v => -v);
            const at = t => add(add([x, y], mul(ux, t)), mul(aud, bow * (2 * t / Wd) ** 2));
            for (let i = 0; i < N; i++) {
              const a = at(-Wd / 2 + Wd * i / N), b = at(-Wd / 2 + Wd * (i + 1) / N), c = lerp(a, b, 0.5);
              M('cube', `${nm}_Panel${i}`, 'Props/Cinema', [c[0], c[1], z + 1.0 + Hd / 2], [len(sub(b, a)) + 0.02, 0.12, Hd], yawOf(a, b), 'bigscreen');
              const back = add(c, mul(aud, -0.15));
              M('cube', `${nm}_Back${i}`, 'Props/Cinema', [back[0], back[1], z + 0.85 + Hd / 2 + 0.15], [len(sub(b, a)) + 0.05, 0.12, Hd + 0.6], yawOf(a, b), 'console');
            }
            break;
          }
          case 'gold':
            M('cube', nm, 'Props/Vault', [x, y, z + 0.3], [1.2, 0.8, 0.6], yaw, 'gold');
            M('cube', `${nm}_Top`, 'Props/Vault', [x, y, z + 0.75], [0.8, 0.5, 0.3], yaw + 20, 'gold'); Cc(0.7); break;
          case 'deadtree': {
            const s2 = pr.s || 1;
            M('cylinder', `${nm}_Trunk`, 'Props/Graveyard', [x, y, z + 2.2 * s2], [0.45, 0.45, 4.4 * s2], 0, 'bark');
            M('cube', `${nm}_Branch`, 'Props/Graveyard', [x + 0.6, y, z + 3.4 * s2], [1.8 * s2, 0.18, 0.18], 35, 'bark');
            M('cube', `${nm}_Branch2`, 'Props/Graveyard', [x - 0.4, y + 0.3, z + 2.8 * s2], [1.4 * s2, 0.16, 0.16], -50, 'bark');
            Cc(0.3); break;
          }
          case 'grave':
            M('cube', `${nm}_Stone`, 'Props/Graveyard', [x, y, z + 0.45], [0.7, 0.18, 0.9], yaw, 'stone');
            M('cube', `${nm}_Mound`, 'Props/Graveyard', [x, y + 0.95, z + 0.08], [0.8, 1.7, 0.16], yaw, 'dirt');
            Cc(0.45); break;
          case 'crypt':
            M('cube', nm, 'Props/Graveyard', [x, y, z + 1.4], [3.2, 2.4, 2.8], yaw, 'stone');
            M('cube', `${nm}_Roof`, 'Props/Graveyard', [x, y, z + 3.0], [3.6, 2.8, 0.4], yaw, 'stone'); Cc(1.9); break;
        }
      });
      propColliders.slice(before).forEach(c => { c.z0 = floorAt(room, lerp(c.a, c.b, 0.5)); c.z1 = c.z0 + 2.4; });
    });


    // 5. slabs: floors, ceilings
    const slabs = [];
    sp.forEach(s => {
      if (s.kind === 'stairs' && s.path) slabs.push({ id: s.id, part: 'Ceiling', poly: s.poly, z0: s.top, z1: s.top + 0.1, mat: 'ceiling', level: 0 });
      if (s.kind === 'air' || s.kind === 'stairs') return;
      slabs.push({ id: s.id, part: 'Floor', poly: s.poly, z0: s.floor - 0.2, z1: s.floor, level: s.levels[0],
        mat: s.kind === 'room' ? 'floor_' + s.id : s.kind === 'lobby' ? 'balcony' : 'corridor' });
      if (!s.open) slabs.push({ id: s.id, part: 'Ceiling', poly: s.ceil || s.poly, z0: s.top, z1: s.top + 0.1, mat: 'ceiling', level: s.levels[0] });
    });
    // stadium tiers for sloped rooms: curved bands that follow the screen, then the top platform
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
        const poly = clipConvex(arc(L * k / steps).concat(far.reverse()), s.poly).map(rp);
        if (poly.length > 2 && area(poly) > 0.2) extraSlabs.push({ id: s.id, part: k < steps ? `Tier${k}` : 'Platform', poly, z0: 0, z1: round(top), mat: 'carpet', level: 0 });
      }
    });
    slabs.push(...extraSlabs);
    slabs.forEach(s => { s.strips = strips(s.poly, 0.5); });

    // 6. lights
    const lights = sp.filter(s => walkable(s) && s.kind !== 'stairs' && !s.open).map(s => {
      const c = s.path ? s.path[Math.floor(s.path.length / 2)] : centroid(s.poly), a = area(s.poly);
      return { id: s.id, x: round(c[0]), y: round(c[1]), z: round(s.top - 0.4), lumens: Math.round(Math.min(30000, Math.max(1500, a * 70))), radius: round(Math.sqrt(a) * 1.6 + 4),
        color: s.id === 'R3' ? '#ffb070' : s.id === 'R2' ? '#ff8f8f' : '#fff4e0' };
    });
    sp.filter(s => s.kind === 'room' && !s.open).forEach(s => M('cube', `${s.id}_Lamp`, 'Lamps', [s.c[0], s.c[1], s.top - 0.03], [1.6, 0.6, 0.06], 0, 'lamp'));

    // 7. checks
    if ((doorCount.R1 || 0) !== 2) errors.push(`Main Hall must have exactly 2 doors, has ${doorCount.R1 || 0}`);
    sp.filter(s => s.path && s.open !== 'rail').forEach(s => edges(s.path).slice(0, -1).forEach(([a, b]) => {
      if (len(sub(b, a)) > 12.01) errors.push(`${s.name} runs straight for ${len(sub(b, a)).toFixed(1)} m (max 12)`);
    }));
    sp.filter(s => s.kind === 'stairs').forEach(s => { if (Math.abs(s.h1 - s.h0) / s.L > 0.51) errors.push(`${s.name} is too steep`); });
    const seen = new Set(['R1']), q = ['R1'];
    while (q.length) adj[q.shift()].forEach(n => { if (!seen.has(n)) { seen.add(n); q.push(n); } });
    sp.filter(walkable).forEach(s => { if (!seen.has(s.id)) errors.push(`${s.name} cannot be reached from the Main Hall`); });

    const allX = sp.flatMap(s => s.poly.map(p => p[0])), allY = sp.flatMap(s => s.poly.map(p => p[1]));
    const bounds = { x0: Math.floor(Math.min(...allX)) - 1, y0: Math.floor(Math.min(...allY)) - 1, x1: Math.ceil(Math.max(...allX)) + 1, y1: Math.ceil(Math.max(...allY)) + 1 };
    return { spaces: sp, rooms, pieces, plan, frames, meshes, slabs, lights, voids: [], vents: [], groundRect,
      colliders: colliders.concat(propColliders), errors, doorCount, adj, spaceAt, floorAt, pathFrame, materials: MATERIALS, bounds, splitHeight: SPLIT, upper: UP, roof: ROOF, footprint: FOOT };
  }

  function exportForUnreal(def) {
    def = def || MAP;
    const g = build(def);
    return {
      name: def.name, units: 'metres (script converts to cm)', axes: 'x east -> UE +X, y south -> UE +Y, z up -> UE +Z, yaw degrees',
      materials: MATERIALS,
      roomColors: Object.fromEntries(g.spaces.filter(s => s.kind === 'room').map(s => ['floor_' + s.id, s.color])),
      rooms: g.spaces.filter(s => s.kind === 'room').map(s => ({ id: s.id, name: s.name, note: s.note, floor: s.floor, height: s.height, poly: s.poly })),
      slabs: g.slabs, meshes: g.meshes, lights: g.lights,
      playerStart: { x: def.playerStart.at[0], y: def.playerStart.at[1], z: 0, yaw: def.playerStart.yaw },
      bounds: { ...g.bounds, z0: -4, z1: 16 },
      terrain: (() => { const t = terrainGrid(g, 8); return { x0: t.x0, y0: t.y0, n: t.n, cell: t.cell, h: Array.from(t.h, v => Math.round(v * 100) / 100) }; })(),
      errors: g.errors,
    };
  }


  // ============================================================
  //  TERRAIN: the station sits on a flat valley floor, ringed by mountains
  // ============================================================
  const TERRAIN = {
    center: [30, 38],     // valley centre (world metres)
    valley: [78, 68],     // flat valley floor radii (x, y)
    size: 900,            // terrain square side (metres)
    floor: -0.3,          // valley floor height (just under the ground tiles)
    foothills: 8,         // height reached by the first slopes (shallow bowl around the station)
    peak: 210,            // extra mountain height from noise (tall peaks further out)
    seed: 7,
  };
  const hash2 = (ix, iy, seed) => { let h = (ix * 374761393 + iy * 668265263 + seed * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const smooth = t => t * t * (3 - 2 * t);
  const vnoise = (x, y, seed) => {
    const ix = Math.floor(x), iy = Math.floor(y), fx = smooth(x - ix), fy = smooth(y - iy);
    const a = hash2(ix, iy, seed), b = hash2(ix + 1, iy, seed), c = hash2(ix, iy + 1, seed), d = hash2(ix + 1, iy + 1, seed);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
  const ridged = (x, y, seed) => { let s = 0, amp = 0.55, f = 1; for (let o = 0; o < 5; o++) { s += amp * (1 - Math.abs(vnoise(x * f, y * f, seed + o) * 2 - 1)); amp *= 0.5; f *= 2.03; } return s; };
  const sstep = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // height at a world point; inside `hide` (the station's ground tiles) the terrain drops out of sight
  function terrainHeight(x, y, hide) {
    const T = TERRAIN;
    if (hide && x > hide.x0 + 3 && x < hide.x1 - 3 && y > hide.y0 + 3 && y < hide.y1 - 3) return -6;
    const dx = (x - T.center[0]) / T.valley[0], dy = (y - T.center[1]) / T.valley[1];
    const d = Math.hypot(dx, dy);
    if (d <= 1) return T.floor;
    const out = (d - 1) * (T.valley[0] + T.valley[1]) / 2; // metres beyond the valley edge
    const slope = sstep(0, 70, out) * T.foothills + Math.max(0, out - 90) * 0.12;
    const peaks = ridged(x / 140, y / 140, T.seed) * T.peak * sstep(70, 230, out);
    return T.floor + slope + peaks;
  }
  // square height grid around the valley (cell metres)
  function terrainGrid(G, cell) {
    const T = TERRAIN, n = Math.round(T.size / cell), x0 = T.center[0] - T.size / 2, y0 = T.center[1] - T.size / 2;
    const h = new Float32Array((n + 1) * (n + 1));
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) h[j * (n + 1) + i] = terrainHeight(x0 + i * cell, y0 + j * cell, G && G.groundRect);
    return { x0, y0, n, cell, h };
  }

  const roomArea = s => Math.round(area(s.poly));
  const labelPoint = s => s.c || centroid(s.poly);

  const api = { MAP, MATERIALS, TERRAIN, build, exportForUnreal, terrainHeight, terrainGrid, roomArea, labelPoint, centroid, area, inPoly };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MapData = api;
})(this);
