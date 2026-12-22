# NotMe map: the mansion (final)

**Status:** final, approved by the user on 2026-12-21; v6 (bigger house, walled grounds, station) approved the same day. `map-data.js` is the single source.
**Based on:**
- The user's "Mountain Mansion" blueprint, cut into one image per floor in `reference/`.
- The user's own description of the stairs, passages and doors.

**View:** the game is **third person (TPP)**. The camera sits behind the shoulder on a spring arm (about 3.4 m, 80° horizontal FOV) and pulls in at walls. So:
- ground rooms are 8.5 m tall, upper rooms 7.5 m, basement 7 m; the Grand Hall is open about 16.5 m through the balcony opening;
- every doorway is a double door, 3.2 m wide and 4.2 m tall;
- stairs are 3.5–4 m wide (down stairs 3.6 m, up flights 4 m), at most 31°, risers 0.18–0.20 m;
- passages are 5 m wide and keep 3.9 m clear (no pillars in them).

**v6.7 (2026-12-22):** fixes and additions (the user's picks):
- **Walkable station:** platforms, ramps, concourse, footbridge and the station building are walkable decks (a 0.9 m jump lands on a platform). The booking hall, booking office, two waiting rooms and the stationmaster's office are furnished rooms with open doorways.
- **Smooth curves:** curved platform and concourse slabs; the loop's turnouts and the goods siding turn at most 5° per piece.
- **Tunnels:** a castellated stone portal set into a hill (11 m over the mouth), a 30 m cutting with stepped retaining walls, a 1 m ground patch round each mouth, no trench past the mouth.
- **Rugs:** 16 wall-to-wall rugs (about 90% of each floor), cut round stairs, wells, vents and built-ins; one square ring round the balcony. Under 3 cm, so you walk over them; door leaves clear them.
- **Forest and stones:** 5,689 trees on the hills (in `valley.glb`, 8 sectors; spots in `layout.json` foliage), boulders, stones in the grounds from tiny to heavy, 7 new campfires.
- **Electrical shaft:** an L (136 m²): breakers and a transformer on the north wall, the full switch board on the west wall.

**Effects (v6.7):** water, fire, flames and steam are not geometry, since players pass through them. Each is a spot in `ue5/layout.json` `effects` (an `EffectSpot` marker in Unreal) for Niagara or a water body; the empty pool is `pool`. Snow, ice and tree foliage are not in the model either: add them in Unreal (trunks stay; every tree's spot is in `foliage.trees`). Glass is clear and nothing glows (the lights in `layout.json` light the rooms); valley trees are trunks and branches only (`foliage.forest` has every tree). Rugs are one 1 cm piece each (UVs 0–1 across the rug, no collision): give them a rug material. The grounds' ground is the Landscape from `ue5/terrain_heightmap.png`; `valley.glb` leaves that area open.

**v6.6 (2026-12-22):** the station rebuilt (the user's pick):
- **Buildings:** a booking hall with a clock tower and two half-timbered wings; a raised concourse under a glazed canopy on cast-iron columns.
- **Platforms:** platform 1 (brick face, stone coping, ramps) and platform 2 east of the loop with a glazed shelter; a covered lattice footbridge (4.7 m over the rails) and a barrow crossing.
- **Working parts:** a signal box, lamp room, water tower and water crane, coal stage, a goods siding with a stone goods shed, a crane and two wagons; 13 gas lamps.

**v6.5 (2026-12-22):**
- **Statues:** 73 sockets (spot, facing, max size). Pedestals and niches stay; figures are placeholders in `Swap/Statues`, so Fab statues can replace them in Unreal (BUILD-PLAN 8.14). Max sizes: hall 1.0 × 1.0 × 2.2 m, niche 1.1 × 0.45 × 2.4 m, outside 1.2 × 1.2 × 2.6 m, gallery bust 0.66 × 0.66 × 1.0 m.
- **No sharp corners:** rounded parterres; maze with round caps and curved inner turns; an irregular graveyard.
- **Paths:** the loop and the paths by the house are 5 m (far paths 3 m); the loop bends off the maze.
- **Candles:** 61 spots (24 floor stands with a small light, candelabra, groups, single candles).
- **Snow mounds:** up to 0.6 m inside the wall, flat on paths, gardens and round anything standing outside. Ground, heightmap and the walkable yard share the heights.
- Terrace stair side boards stand 3 cm off the walls.

**v6.4 (2026-12-22):** new façade (the user's pick): Gothic Revival walls with Second Empire windows.
- **Walls:** a 0.5 m granite skin outside (rooms unchanged), battered plinth, quoins, buttresses with pinnacles, niches with statues, roundel panels, corbel table, cornice, plain parapet; gothic arches on the loggias.
- **Windows:** same spots, 2.2–2.6 m wide, 3 panes, 0.7 m deep; voussoirs and keystone below, pediment and balconette above; round dormers.
- Stair towers, turret bases, garage trenches and step cheeks are granite too; west and east walls mirror each other.

**v6.3 (2026-12-22):** two parterres by the plaza; a hedge maze behind the house (2.6 m hedges, 3.3 m walks, two arched entrances, a ruined chapel and a well); the boundary wall becomes grand ironwork (3.9 m railings with gilt tips, urn piers every 6 m, a yew hedge inside) with an iron overthrow at the main gate.

**v6.2 (2026-12-22):** the terrace becomes a château roof garden: urn balustrade, two knot gardens with glass gazebos, a reflecting pool with a fountain, pergolas, a glass orangery, belvederes over the stairs, cupolas on the hall turrets.

**v6.1 (2026-12-22):** every room is 1 m taller (floors −5.5 / +2 / +11 / +19; balcony drop 9 m = 50 HP); a loggia (open stone arcade) runs round each upper wing, and the upper rooms shrink 3.5 m but keep their bays and rounded corners; the balcony opening keeps its rounded corners with all 12 pillars on its edge (the up flights moved 1 m in); a Brewery and a Barrel cellar fill the basement under the east wing (17 switches); the cinema is rebuilt (straight tiers, aisle steps, stage, 16.8 × 7.2 m 21:9 screen, curtains); real windows (at most 3 per room, glass, curtains, inside and out); iron bar gates on the terrace stairs, whose steps sit 0.2 m inside their towers; paintings only where a wall stands behind; statues, wall art, clocks with real depth, and prop clutter in the hall, balcony, passages, basement, terrace and outside; about 14 graves scattered round a withered oak; no ground under the basement (3D view, valley and a Landscape hole mask).

**v6 (2026-12-21):** the house is 96 × 56 m with rounded corners, set-back wings, canted bays and a polygonal apse; every room is 0.5 m taller on a higher plinth (floors −4.5 / +2 / +10 / +17, porch +1.2); the balcony opening is 22 × 24 m with 12 pillars; the basement is re-planned; the pool basin is centred under its lantern; the roof is a gothic château (slate mansards with dormers, turrets, a clock pavilion) with a raised octagonal helipad (16 beacons, a windsock) and a detailed chopper. The grounds are walled (stone base, iron railings, 2 gates) with a station outside the east gate on a curved through railway (passing loop, 2 tunnels) and a steaming locomotive; the graveyard has neat rows; pines grow in groves; grass, fire lamps and smoother mountains. More furniture in every room, and paintings keep clear of doors.

**v5.1 (2026-12-21):** snow caps and icicles, buttresses, gargoyles, window bars and shutters, an entrance gatehouse, walk-in alcoves under the up flights, stair runners, sconces, cables to follow, a rose window, fireplace and room props, and the whole railway (track, locomotive, tender, wagons, canopy, signals) now in the model. Meshes can tilt (`pitch`).

**v5 (2026-12-21):** the ground floor stands on a 1.5 m plinth above the yard (porch +0.9 with steps), a square balcony looks down into the Grand Hall, the pool is 1.7 m deep with steps and a glass lantern, the terrace stairs are in solid towers, the path is an organic curve with a fountain plaza, every part has raised detail and box UVs, doors / vents / switches are hinged parts, and every room has furniture placeholders.

## Files
| File | What it is |
|---|---|
| `reference/0-exterior.png` … `5-outside.png` | The blueprint, one picture per floor |
| `map-data.js` | **The source.** Every room, stair, door, machine, vent, roof and outside item, in metres |
| `tests/walk.js`, `tests/sightlines.js`, `tests/export.js` | Tests: layout rules, walk routes, balcony, passages, stairs, grounds (wall openings, station, railway curves, clearances), paintings, switches, pool; sightlines; the GLB export (UVs, hinges, valley apart, new grounds nodes, sockets). Run after every change |
| `build.js` | Writes the Unreal files and plan pictures below |
| `ue5/layout.json` | Everything Unreal needs: slabs (with holes), meshes (`yaw` and `pitch` in degrees; movable parts carry `movable` + `hinge`, small props `morph: true`), `doorways`, lights (sconces have `kind: "sconce"` and their `room`; fire lamps `kind: "fire"`; helipad beacons `kind: "beacon"`), `sockets` (`statue`, `fountain`, `steam`, `fire`), `effects` (water, fire, flame, jet and candle spots), `pool` (basin and water level), `foliage` (grass, trees, forest, boulders, stones), `paintings`, `decals` (drag marks, scorch, puddles, footprints), `cables`, machines, vents, switches, spawn, terrain |
| `ue5/build_mansion.py` | Unreal Python script: builds the whole greybox from `layout.json` |
| `ue5/terrain_heightmap.png` + `.json` | 16-bit heightmap of the valley and the mountain ranges (Landscape), 4 km square, 2017 × 2017 |
| `out/mansion.glb` | The mansion and grounds: one node per folder, box UVs (TEXCOORD_0, 1 unit per metre) on every face; each door leaf, vent hatch and switch is its own node with its origin at the hinge. About 38,300 parts in 100 folder nodes plus 103 socket nodes (empty, with extras), about 70 MB (tiny parts like spear tips and grass use 4–6 sided cones to keep it small) |
| `out/valley.glb` | The valley and mountains only, apart from the mansion so Unreal can cull them indoors |
| `out/mansion-valley.stl` | The mansion with the valley and mountains (2.4 km square) as STL, so GitHub shows it in 3D |
| `out/plan-*.png` | Plan pictures of every floor, the grounds and the valley (made by `build.js` with Google Chrome, or with macOS Quick Look when Chrome is missing) |
| `map-2d.html` (also `index.html` in the artifact), `map-3d.html` | Plans and the 3D view, with a third-person walk |

**Alcoves:** under the high part of each up flight the steps are a 0.4 m slab on arched posts; walk in from the hall (spots in `build().alcoves`, tested by `walk.js`).

**After any change:** `node map/build.js && node map/tests/walk.js && node map/tests/sightlines.js && node map/tests/export.js`.

**Look at it locally:** `cd map && python3 -m http.server 8765`, then open http://127.0.0.1:8765/map-2d.html (plans) or `map-3d.html` (3D).

## Units and axes
- Metres. x grows east, y grows south, z grows up.
- Unreal: X = x × 100, Y = y × 100, Z = z × 100 (cm). Yaw in degrees, 0 = east.
- Footprint (96 × 56 m):
  - Grand Hall x 28..68, y 0..56, with a polygonal apse at the back (to y −5.5). Wings x 0..28 and 68..96, y 3..53 (set back 3 m), with rounded outer corners (4 m) and canted bays: north rooms on the north wall, south rooms on the front wall.
  - The front porch sticks out south to y 69; its steps reach y 73. The back steps reach y −4.5.
  - The front faces south. The boundary wall runs round the grounds on a curved line (about x −72..158, y −55..138).

## Levels
| Level | Floor | Room height | Spaces |
|---|---|---|---|
| Yard | 0 m | open | The grounds; the porch is at +1.2 m |
| Basement | −5.5 m | 7 m | Basement hall, basement passage and east passage, Garage, Electrical shaft, Nuclear reactor hall, Boiler room, Brewery, Barrel cellar, the low end of the Cinema |
| Ground | +2 m | 8.5 m (hall open to +18.5) | Grand Hall, the high end of the Cinema, Discussion room, Vault, Kitchen, 2 passages (5 m wide), front porch |
| Upper | +11 m | 7.5 m | Upper hall (balcony), Gallery room, Pool (basin floor +9.1), Security, Comms, Lounge, 2 passages, 2 loggias |
| Terrace | +19 m | open | Helipad, chopper, terrace stairs 1 and 2 arrive here; slate mansards (with the pool's glass lantern) over the wings |

## How you move through it
1. **Front porch** (lobby, +1.2): players wait here. 6 wide steps (10 m) lead up from the yard; 4 threshold steps lead up to the front door (+2).
2. **Front door:** about 14 m in, two curved stairs start facing you and go **down**, one on each side. They curve inwards and land facing each other in the basement hall.
3. **Further in:** beside the balcony opening, two curved flights (4 m wide, 18.4 m long) go **up** and curve back to the north-west and north-east walkways.
   - **Balcony:** the upper hall is a walkway (8–12 m wide) round a 22 × 24 m opening with rounded corners (x 37–59, y 12–36) over the Grand Hall: 12 pillars on its edge (4 on the corner curves), a 1.05 m balustrade (1.0 m collider) that stops at each pillar, players can jump over it: a 9 m drop (50 HP). The three-tier chandelier hangs in the middle, its bottom 6 m above the hall floor. Matching columns stand below where the hall floor is solid.
4. **Wings:** each has two rooms with a wide (5 m) passage between them. **Every room has 2 doors:** one on its passage, one on the hall. The Cinema is the exception: one door at ground level (passage) and one at basement level.
   - Ground: Cinema / passage / Discussion room (west); Vault / passage / Kitchen (east).
   - Upper: Pool / passage / Security (west); Comms / passage / Lounge (east).
   - **Loggias (upper):** a 3.5 m covered walkway with stone arches runs round each wing's north, outer and south sides. It joins the upper hall at both ends and the upper passage at its outer end, so players can loop round a wing and look out over the grounds.
5. **Terrace stairs:** stair 1 starts in the upper west passage, stair 2 in the upper east passage. Each is 4.5 m wide, rises 7 m in a solid tower at the inner end of Security / the Lounge (walled off from the upper hall), has a folding iron gate at the bottom that stands folded open against its posts, so nothing blocks the way up (props stay clear of both stairs and the way to the helipad) and comes out on a roof walk beside the central terrace.
6. **Basement:**
   - Both down stairs land in the basement hall.
   - From there: Reactor hall (north), Electrical shaft (west, all 17 switches on one board on its west wall, clear of both doors), Boiler room (east), the basement passage, which leads to the Garage and the Cinema's lower door, and the basement east passage, which leads to the **Brewery** (copper kettles, mash tun, vats, bottling bench; a second door into the Reactor hall) and the **Barrel cellar** (cask racks two tiers high, bottle shelves, a tasting table; 2 doors).
7. **Chain spots (9):** iron rings on walls where demons chain players: Grand Hall, west and east passages, basement hall, Garage, balcony, upper west and east passages, graveyard fence. None on the terrace (`map-data.js` → `chainSpots`).
8. **Laundry chute:** a hatch on the balcony's east walkway drops you one way to the Boiler room (positions in `map-data.js` → `chutes`). In the 3D view, press E on the hatch.
9. **Ways out:**
   - Front porch steps.
   - Back door (north wall of the hall), with 10 steps down to the yard.
   - Garage stair, from the garage's south wall up to the yard.
   - The garage ramp is outside, but its shutter is half closed, so there is no way through.

## Rooms
Sizes are W × D in metres. "M" is the machine number on the plans.

| Room | Level | Size | M | What is in it |
|---|---|---|---|---|
| Grand Hall | Ground | 40 × 56 (+ apse) | 3 | Two curved stairs down (about 14 m in), two curved flights up, open to the balcony; three-tier chandelier, twin fireplaces with sofas, red runner, benches, marble side tables, tall portraits between the pilasters, urns, clocks, raised panels |
| Cinema | Basement to ground | 28 × 22.5 (+ bay) | 4 | Seats step down 7.5 m in 10 tiers from the back (west, ground level) to the front (east, basement level). 21:9 screen, 16.8 × 7.2 m, on the east wall, in a gold proscenium on a stage; aisle lights, rope barriers, acoustic panels, spotlights, posters, booth window and projector beam, a refreshment counter. The ceiling drops under the pool basin. Doors on the south side wall only: one at ground level, one at basement level |
| Discussion room | Ground | 28 × 22.5 (+ bay) | 6 | Projector wall, oval table with 12 chairs, bookshelves, a map table, a globe, a drinks trolley, desk with the player map |
| Vault | Ground | 28 × 22.5 (+ bay) | 5 | Round vault door, player shop, demon shop, lockers, deposit wall, gold bars, crates, a counting table with cash. Safe room |
| Kitchen | Ground | 28 × 22.5 (+ bay) | – | Counters, island with a hanging pot rack on chains, stove with copper hood, fridge, cabinets, pantry shelves, butcher block, bread oven, dining table with 6 chairs in the bay; pots, pans, plates, wine, sacks, barrels, herbs (props to hide as) |
| Upper hall (balcony) | Upper | 40 × 56 | – | Walkways round the opening, 12 pillars, balustrade, sofas with side tables, console tables, grandfather clocks, painting rows, planters, rugs |
| Gallery room | Upper | 18 × 12 | – | Above the front door. Busts on pedestals, glass cases, stanchions, a bench, a salon wall of paintings, red carpet; doors on both sides |
| Pool | Upper | 24.5 × 19 (+ bay) | 8 | Basin 18 × 12 m centred in the room, water 1.7 m deep, steps at both short ends with brass ladders, lane ropes; even decks with rows of loungers, towel racks, lanterns, palms; the glass lantern above is the basin plus a 2 m border |
| Security | Upper | 24.5 × 19 (+ bay, less the stair tower) | 9 | Camera wall over 16 CRTs, two L-shaped desks with monitors and rolling chairs, 5 server racks, blueprint boards, a lit status map, radio table, reel machines, key cabinet, door-lock panel, cable tray |
| Comms | Upper | 24.5 × 19 (+ bay) | 7 | Radio wall in the bay, long desk with transceivers and 3 chairs, antenna rack, chart table, cabinet, status map, key cabinet; call the chopper here |
| Lounge | Upper | 24.5 × 19 (+ bay, less the stair tower) | – | Chesterfields round a coffee table, fireplace with a landscape above, 5.6 m bookshelves with a ladder, armchairs, a piano, a drinks cabinet, a chess table in the bay, lamps |
| Garage | Basement | 28 × 22.5 | 2 | Two cars (one P1-style hypercar, no brand), workbench, tyre rack, tool pegboard, an engine on a stand, a hoist. Two exits: the basement passage and a stair up to the yard (south). The west shutter is half closed (no way through) |
| Electrical shaft | Basement | L, 12 × 14.5 (136 m²) | 1 | Switch board on the west wall: one light switch per room (17); breakers and a transformer on the north wall; cable tray, spare parts |
| Nuclear reactor hall | Basement | 40 × 16 | – | Reactor core in an octagon shield (final mission), consoles with screens, two tanks, workbench, tool chest, gauges |
| Boiler room | Basement | 8 × 9.5 | – | Tanks, furnace; the laundry chute lands here |
| Brewery | Basement | 28 × 22.5 (+ bay) | – | Copper kettles with domes and pipes, mash tun, 4 fermenting vats, cooling coil, bottling bench, sacks, hop baskets, bottle shelves, crates |
| Barrel cellar | Basement | 28 × 22.5 (+ bay) | – | Cask racks (2 tiers), bottle shelves, tasting table with a candle, crates, drums |
| Basement hall | Basement | 24 × 28 | – | Both down stairs land here, facing each other |
| Terrace | Roof | 40 × 56 (+ roof walks) | – | Raised octagonal helipad (16 m, H circle, 16 beacons, windsock) with a detailed chopper and mast. A château roof garden round it: two knot gardens with glass gazebos, a reflecting pool and fountain, oak pergolas with benches and planters, a glass winter orangery (citrus trees in tubs, wicker chairs, pots; walk in by its 2 doorways), belvederes over the stair tops, an exedra with a statue, statues and urns on the balustrade. Slate mansards over the wings |

**Machines:** 10 in total: 9 in rooms and 1 outside (power box, west of the path loop).

## Outside and the valley
- **Boundary wall:** round the whole estate on a curved, irregular line: grand ironwork: a 0.9 m stone base and coping with a band of dog bars, iron railings to 3.9 m (bars every 0.3 m, three rails, a band of iron rings, gilded spear tips), rusticated stone piers 1.1 × 4.6 m every 6 m topped with stone urns (a lantern on every 3rd), and a clipped yew hedge 2 m tall just inside; snow on the caps. Nothing to climb (tested: bars 3.9 m everywhere). Only two openings (tested): the **main gate** to the south (urn piers 1.6 × 5.6 m, a scrolled iron overthrow with a gilt crest, iron gates standing open, lanterns) and the **east gate** to the station (iron gates on stone piers).
- **Grounds:**
  - South: a drive from the porch steps (hedges, lamps) to a round stone plaza (r 14) with a tiered fountain, then the gate road through a pine avenue to the main gate. A formal parterre either side of the plaza (box beds round 3 m gravel cross walks, statues, yew cones round the plaza).
  - North, behind the house: a hedge maze (yew 2.6 m, walks about 3.3 m, two entrances, a ruined chapel and a well in the middle), reached by a path from the back steps.
  - A low iron railing on a stone kerb rings the house, open at the drive, the back steps, the garage stair and the ramp.
  - Campfire to the west; a garden shed to the west; the graveyard to the south-east: about 14 graves scattered at random round a withered oak (Celtic crosses, obelisks, ledger tombs, broken headstones, rounded headstones with iron rails), snowy mounds, candles and lanterns, a mausoleum, its own iron fence and gate.
  - 117 snowy pines in groves (clear of the house, paths, walls and rails), 234 grass patches over the lawns and the valley, and the irregular curved stone path (5 m wide loop and near-house paths, far paths 3 m) round the mansion, with lamps every 20 m, benches and statues.
  - Fire lamps: iron posts and wall torches at every outside door, the porch, round the plaza, at both gates and the graveyard gate, and along the platform (each a `fire` light and a `FireLight` socket).
- **Railway:** a curved through line (tightest curve about 190 m, tested ≥ 150 m) out of a stone tunnel in the north-east, past the station with a passing loop (2 tracks, turnouts at both ends), into a second tunnel in the south-east. Gravel ballast with shoulders, sleepers every 0.8 m along the curve, spikes, rails; 2 semaphore signals at the ends of the loop.
- **Station** (outside the wall, by the east gate): a booking hall with a clock tower, two platforms, a footbridge, a signal box, a water tower and a goods shed (v6.6); the steam train stands at platform 1.
- **Train:** a steam locomotive (boiler with brass bands, smokebox door, headlight, chimney with a `SteamEmitter` socket, dome, sand box, safety valve, whistle, cylinders and rods, 3 spoked drivers a side, pony wheels, cowcatcher, buffers, cab with a glowing firebox), its tender and 3 passenger coaches (windows, doors, bogies) at the platform, heading south.
- **Valley and mountains:**
  - The grounds are flat. Beyond them, the snowy valley floor rolls gently. The valley is about 350 m across.
  - Low hills close by (8–30 m), snowy with dark forest patches, so the terrace sees over them.
  - Mountain ranges in every direction across the land (4 km square): broad rounded ridges (no needle peaks), taller the further away, up to about 530 m. The high far ranges are icy; mid ranges have patchy snow; slopes have a rock-and-snow texture.
  - One big icy peak about 1 km to the north-east, as in the exterior picture.
- **Rules:** small props stand outside too (benches, barrels, carts, pots, lanterns, wood piles near the porch, plaza, shed, station and graveyard), so players can hide as one outside. The cold still applies (design doc §12).

## Exterior look (from `reference/0-exterior.png`)
- Gothic Revival walls (v6.4): dark granite with a 0.5 m skin over the structure, a battered plinth (with small barred basement windows), limestone string course, quoins, stepped buttresses with pinnacles, niches with statues and roundel panels on blank stretches, a corbel table, cornice and parapet; rounded corners, canted bays and a polygonal apse break up the long walls.
- Second Empire windows, lit, 2.2–2.6 m wide with 3 lights in 0.7 m deep reveals: ground ones under fanned voussoirs and a big keystone, upper ones with an architrave, a balconette and a pediment.
- A gothic château roof: steep slate mansards (4 tiers, cresting) with framed dormers over the wings, low hip roofs over the bays, a glass lantern over the pool in a slate rim, hoods over the terrace stair towers, chimneys on the mansards; a balustrade parapet round the central terrace.
- Eight round turrets (four large on the wing corners, four smaller on the hall corners) with bands, corbel rings, slit windows, top windows, cone roofs and iron finials; the four hall turrets carry domed cupolas (six columns, a stepped dome, a glass lantern); a stone clock front facing the south, with the glass winter orangery behind it on the terrace; a pillared portal with an arched lintel and a pediment over the porch steps. These are decoration only, not walkable.
- Snow caps on roofs, sills, ledges, cornices and tower bands; icicles under the porch eaves, the canopy, the gargoyles and the tower cornices. 8 gargoyle spouts; iron bars on the basement windows; round dormer windows; a gothic arcade (pointed arch rings, pier pinnacles) round each upper loggia; a stained-glass rose window in the apse behind the balcony. Warm window light against the dark night.

## Building it in Unreal (step by step)
1. Run `node map/build.js`.
2. Turn on the plugins (Edit > Plugins), then restart:
   - Python Editor Script Plugin;
   - Geometry Script.
3. Make the project from the **Third Person** template (see BUILD-PLAN 0.2).
4. Make a new level: File > New Level > Basic. Save it as `/Game/Maps/Mansion`.
5. Run the script: Tools > Execute Python Script > `map/ue5/build_mansion.py`.
   - Everything lands in the Outliner folder **MansionBlockout**.
   - Running it again rebuilds only its own actors.
6. Landscape:
   - Import `ue5/terrain_heightmap.png` in Landscape mode.
   - Use the scale and location in `terrain_heightmap.json` (Z scale 256).
   - Paint the Landscape **Visibility** layer from `ue5/terrain_holes.png` (same grid; white = hole), so no ground shows inside the basement.
7. Add a Nav Mesh Bounds Volume over the grounds. The player start is on the porch, facing the front door.
8. Camera:
   - Use the template's spring-arm camera.
   - Turn on collision test (probe size about 12 cm) so it pulls in at walls.
   - Arm length about 340 cm, socket offset Y 55 cm, FOV 80°. CharacterMovement max step height 20 cm (stairs use 0.18–0.20 m risers).
9. Doors, vents and switches: each leaf, hatch and switch is a Movable mesh attached to a `Hinge_` TargetPoint; a Blueprint rotates the hinge. Or snap your own door Blueprints into `layout.json` → `doorways`.
10. Optional: import `out/mansion.glb` (and `out/valley.glb`) as reference meshes while you replace the greybox. Their UVs are in metres, so tiling materials line up.

## Art pass
- **Structure:** one Level Instance per floor (Basement, Ground, Upper, Terrace), plus one for Outside and one for the Valley.
- **Modular kit** (Nanite, 50 cm grid):
  - Rooms 8.5 m high on the ground floor, 7.5 m upstairs, 7 m in the basement; walls 20 cm thick (plus the 0.5 m granite skin outside). Stairs are at most 31° steep with 0.18–0.20 m risers.
  - **Raised detail everywhere** (already in the greybox): baseboards, chair rails, crown mouldings, raised panels, hall pilasters, coffered ceilings, medallions, door casings and caps, thresholds, stair nosings, stringers, newel posts, balusters, column plinths and capitals, the whole façade. Keep it when swapping in final meshes, so textures read with depth.
  - **Every doorway is a double door:** 3.2 m wide, 4.2 m tall (garage yard-stair door 2.8 m). Two leaves (`DoorLeaves` folder) stand open flat against the wall, or at 90° into the room where the wall has no space.
  - Window bays every 3.6 m.
- **Curved stairs:** make them as spline meshes, following the centre lines in `map-data.js` (`DOWN_W`, `DOWN_E`, `UP_W`, `UP_E`). Use balustrades on the open sides.
- **Interior look:**
  - Grand Hall and balcony: dark marble, red carpet, gold trim, chandelier.
  - Cinema: red velvet.
  - Vault: steel and stone.
  - Basement: concrete, pipes, a blue-glowing reactor.
- **Third-person readability:** keep ceilings as they are (8.5 m ground, 7.5 m upper, 7 m basement). Keep tall furniture away from doorways, so the camera stays clear (the placement code keeps door swings, machines, vents, chain spots and stairs free).
- **Windows:** at most 3 per room, inside and out. A wing room has 1 centred on its outer west/east wall and 2 on its north/south side, one each side of the canted bay (north rooms north, south rooms south), on both floors; where a flank is too short (the upper south rooms) that one sits in the bay front. The Cinema's 3, the Discussion room's side window and the Security room's loggia window are outside only (glass and surround on the facade, solid wall inside). The rest are real holes with warm glass, a frame, a brass rod and tied-back curtains.
- **Wall register:** every wall-mounted thing (pilasters, door zones, windows, paintings, wall art, clocks, sconces, screens, fireplaces, shelves) takes its own piece of wall; `walk.js` fails on any overlap.
- **Paintings:** placeholders with moulded frames and a canvas whose front face has 0–1 UVs; `layout.json` → `paintings` lists each (centre, size, yaw, facing, shape: portrait 2:3, landscape 3:2, square) for the art in Unreal.
- **Railway bed:** one smooth line between the tunnel mouths (smoothed ground, ≤ 2% grade, level by the platform); the ground is cut and filled to it within 3.5 m, blending out by 12 m; the tunnel mouths sit at the bed height.
- **Paths:** where a side path meets or crosses another path or the plaza, curved paving patches round the corners (`SITE.pathFillets`); bends get round joints.
- **Furniture:** placeholders in every room (`Props/<room>` folders). Big pieces are static cover; small items stand in clusters of 3–5 with `morph: true` (Unreal tag `MorphableProp`); paintings hang at 1.6–2.2 m.
- **Foliage:** grass, pines, the forest and boulders as foliage instances (`layout.json` → `foliage`). Snow and falling leaves with Niagara.
- **Free sources only:** Fab free listings, Megascans, Poly Haven. Log every asset in `docs/ASSETS.md`.

## Lights (game rule: dark at start)
- Every room starts dark. Each room's lights sit in `BP_RoomLights_<ID>`.
- The matching switch in the Electrical shaft turns them on for 3 min. The switch positions are in `layout.json` → `switches`.
- Moonlight, the campfire, courtyard lamps and lit windows outside. Players carry a small lantern glow, as in the 3D view.

## Gameplay actors to place (positions in `layout.json`)
| Actor | Count | Source field |
|---|---|---|
| `BP_Machine` | 10 | `machines` |
| `BP_Vent` (demons and engineers) | 6 | `vents` |
| `BP_LightSwitch` | 17 | `switches` |
| `BP_TerraceGate` | 2 | stairs `TSW`, `TSE` (`gate`): a folding iron gate, 4 panels per leaf tagged `gate` and `Fold0`..`Fold3`, each on a `Hinge_` point at its post. It stands folded open (nothing blocks the stair); the Blueprint unfolds it to close the stair until the chopper call |
| `BP_ReactorCore` | 1 | reactor hall (48, 8, −5.5) |
| `BP_ChopperExit` | 1 | helipad (48, 13, 19.6) |
| `BP_SafeRoom` | 1 | room `VAULT` |
| `BP_ChainSpot` | 9 | `chainSpots` in `map-data.js` (`wall` says which wall the ring is on) |
| `BP_LaundryChute` | 1 | `chutes` in `map-data.js` (hatch on the balcony, exit in the Boiler room) |
| `BP_DoubleDoor` | 31 | `doorways` (or the `Hinge_` points the script makes) |
| Sconce lights | 76 | `lights` with `kind: "sconce"`, inside their room's `BP_RoomLights` |
| Fire lamps / beacons / candle stands | 52 / 16 / 24 | `lights` with `kind: "fire"` or `"candle"` (flicker) or `"beacon"` (pulse); `sockets` mark the steam and fire effects |
| Decals (CC0) | 25 | `decals` |
| Morphable props | 1,865 items | meshes with `morph: true` (tag `MorphableProp`) |
| Player start (lobby) | 1 | `playerStart` (porch, 48, 64, +1.2) |
| Room lights | 36 | `lights` without a `kind` (one or more per room, inside `BP_RoomLights`) |
| Statue sockets | 73 | `sockets` with `kind: "statue"` (BUILD-PLAN 8.14) |
| Paintings | 87 | `paintings` |

## Still to decide
- Should any room without a machine get one: Kitchen, Lounge, Gallery room, Reactor hall, Boiler room?
- The blueprint's front-centre stair to the upper floor is left out, as the user asked. (The v5 balcony is round the hall void, not a front stair.)
