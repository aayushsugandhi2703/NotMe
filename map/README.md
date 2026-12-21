# NotMe map: the mansion (final)

**Status:** final, approved by the user on 2026-12-21. `map-data.js` is the single source.
**Based on:**
- The user's blueprint `out/inspiration/Mountain Mansion Blueprint.png`, cut into one image per floor in `reference/`.
- The user's own description of the stairs, passages and doors.

**View:** the game is **third person (TPP)**. The camera sits behind the shoulder on a spring arm (about 3.4 m, 80° horizontal FOV) and pulls in at walls. So:
- ground rooms are 7 m tall, upper rooms 6 m, basement 5 m; the Grand Hall is open about 13.5 m through the balcony void;
- every doorway is a double door, 3.2 m wide and 4.2 m tall;
- stairs are 3.5–4 m wide (down stairs 3.6 m, up flights 4 m), at most 31°, risers 0.18–0.20 m;
- passages are 5 m wide and keep 3.9 m clear (no pillars in them).

**v5.1 (2026-12-21):** snow caps and icicles, buttresses, gargoyles, window bars and shutters, an entrance gatehouse, walk-in alcoves under the up flights, stair runners, sconces, cables to follow, a rose window, fireplace and room props, and the whole railway (track, locomotive, tender, wagons, canopy, signals) now in the model. Meshes can tilt (`pitch`).

**v5 (2026-12-21):** the ground floor stands on a 1.5 m plinth above the yard (porch +0.9 with steps), a square balcony looks down into the Grand Hall, the pool is 1.7 m deep with steps and a glass lantern, the terrace stairs are in solid towers, the path is an organic curve with a fountain plaza, every part has raised detail and box UVs, doors / vents / switches are hinged parts, and every room has furniture placeholders.

## Files
| File | What it is |
|---|---|
| `reference/0-exterior.png` … `5-outside.png` | The blueprint, one picture per floor |
| `map-data.js` | **The source.** Every room, stair, door, machine, vent, roof and outside item, in metres |
| `tests/walk.js`, `tests/sightlines.js`, `tests/export.js` | Tests: layout rules, walk routes, balcony, passages, stairs; sightlines; the GLB export (UVs, hinges, valley apart). Run after every change |
| `build.js` | Writes the Unreal files and plan pictures below |
| `ue5/layout.json` | Everything Unreal needs: slabs (with holes), meshes (`yaw` and `pitch` in degrees; movable parts carry `movable` + `hinge`, small props `morph: true`), `doorways`, lights (sconces have `kind: "sconce"` and their `room`), `decals` (drag marks, scorch, puddles, footprints), `cables`, machines, vents, switches, spawn, terrain |
| `ue5/build_mansion.py` | Unreal Python script: builds the whole greybox from `layout.json` |
| `ue5/terrain_heightmap.png` + `.json` | 16-bit heightmap of the valley and the mountain ranges (Landscape), 4 km square, 2017 × 2017 |
| `out/mansion.glb` | The mansion and grounds: one node per folder, box UVs (TEXCOORD_0, 1 unit per metre) on every face; each door leaf, vent hatch and switch is its own node with its origin at the hinge |
| `out/valley.glb` | The valley and mountains only, apart from the mansion so Unreal can cull them indoors |
| `out/mansion-valley.stl` | The mansion with the valley and mountains (2.4 km square) as STL, so GitHub shows it in 3D |
| `out/plan-*.png` | Plan pictures of every floor, the grounds and the valley |
| `map-2d.html` (also `index.html` in the artifact), `map-3d.html` | Plans and the 3D view, with a third-person walk |

**Alcoves:** under the high part of each up flight the steps are a 0.4 m slab on arched posts; walk in from the hall (spots in `build().alcoves`, tested by `walk.js`).

**After any change:** `node map/build.js && node map/tests/walk.js && node map/tests/sightlines.js && node map/tests/export.js`.

**Look at it locally:** `cd map && python3 -m http.server 8765`, then open http://127.0.0.1:8765/map-2d.html (plans) or `map-3d.html` (3D).

## Units and axes
- Metres. x grows east, y grows south, z grows up.
- Unreal: X = x × 100, Y = y × 100, Z = z × 100 (cm). Yaw in degrees, 0 = east.
- Footprint:
  - Wings x 2..22 and 50..70, Grand Hall x 22..50, depth y 0..36.
  - The front porch sticks out south to y 44; its steps reach y 47.2. The back steps reach y −3.
  - The front faces south.

## Levels
| Level | Floor | Room height | Spaces |
|---|---|---|---|
| Yard | 0 m | open | The grounds; the porch is at +0.9 m |
| Basement | −4 m | 5 m | Basement hall, basement passage, Garage, Electrical shaft, Nuclear reactor hall, Boiler room, the low end of the Cinema |
| Ground | +1.5 m | 7 m (hall open to +15) | Grand Hall, the high end of the Cinema, Discussion room, Vault, Kitchen, 2 passages (5 m wide), front porch |
| Upper | +9 m | 6 m | Upper hall (balcony), Gallery room, Pool (basin floor +7.1), Security, Comms, Lounge, 2 passages |
| Terrace | +15.5 m | open | Helipad, chopper, the pool's glass lantern, Terrace stairs 1 and 2 arrive here |

## How you move through it
1. **Front porch** (lobby, +0.9): players wait here. 5 wide steps (7 m) lead up from the yard; 3 threshold steps lead up to the front door (+1.5).
2. **Front door:** about 11 m in, two curved stairs start facing you and go **down**, one on each side. They curve inwards to the basement hall under the middle.
3. **Further in:** two curved flights (4 m wide, 13.7 m long) go **up** to the balcony, one to each side.
   - **Balcony:** the upper hall is a walkway round a 12 × 12 m void (x 30–42, y 13–25) over the Grand Hall: 8 pillars (3 per side), a 1.05 m balustrade (1.0 m collider) players can jump over, a 7.5 m drop (35 HP). The chandelier hangs in the middle, its bottom 4.5 m above the hall floor. Six matching columns stand below; the side middles sit over the down stairs, so a deep beam spans there.
4. **Wings:** each has two rooms with a wide (5 m) passage between them. **Every room has 2 doors:** one on its passage, one on the hall. The Cinema is the exception: one door at ground level (passage) and one at basement level.
   - Ground: Cinema / passage / Discussion room (west); Vault / passage / Kitchen (east).
   - Upper: Pool / passage / Security (west); Comms / passage / Lounge (east).
5. **Terrace stairs:** stair 1 starts in the upper west passage (Security side), stair 2 in the upper east passage (Lounge side). Each is 3.5 m wide, inside a solid stair tower (so no windows float beside it), has a gate at the bottom and rises 6.5 m to the roof.
6. **Basement:**
   - Both down stairs land in the basement hall.
   - From there: Reactor hall, Electrical shaft, Boiler room, and the basement passage, which leads to the Garage and the Cinema's lower door.
7. **Chain spots (9):** iron rings on walls where demons chain players: Grand Hall, west and east passages, basement hall, Garage, balcony, upper west and east passages, graveyard fence. None on the terrace (`map-data.js` → `chainSpots`).
8. **Laundry chute:** a hatch on the balcony's east walkway drops you one way to the Boiler room (positions in `map-data.js` → `chutes`). In the 3D view, press E on the hatch.
9. **Ways out:**
   - Front porch steps.
   - Back door (north wall of the hall), with 8 steps down to the yard.
   - Garage stair, from the garage's south wall up to the yard.
   - The garage ramp is outside, but its shutter is half closed, so there is no way through.

## Rooms
Sizes are W × D in metres. "M" is the machine number on the plans.

| Room | Level | Size | M | What is in it |
|---|---|---|---|---|
| Grand Hall | Ground | 28 × 36 | 3 | Two curved stairs down (about 11 m in), two curved flights up, open to the balcony; chandelier, twin fireplaces, red runner, benches, marble side tables, tall portraits, urns with palms, pilasters and raised panels |
| Cinema | Basement to ground | 20 × 14 | 4 | Seats step down 5.5 m from the back (west, ground level) to the front (east, basement level). 21:9 screen, 14 × 6 m, on the east wall, in a gold proscenium; aisle lights, posters, booth window. The ceiling drops to +6.9 under the pool basin. Doors on the south side wall only: one at ground level, one at basement level |
| Discussion room | Ground | 20 × 13 | 6 | Projector wall, oval table with 10 chairs, bookshelves, valley maps, desk with the player map |
| Vault | Ground | 20 × 14 | 5 | Round vault door, player shop, demon shop, lockers, deposit boxes, gold bars, crates. Safe room |
| Kitchen | Ground | 20 × 13 | – | Counters, island, stove with copper hood, cabinets, pantry shelf; pots, pans, buckets, sacks, barrels, herbs (props to hide as) |
| Upper hall (balcony) | Upper | 28 × 36 | – | Walkways round the void, pillars, balustrade, sofas, console tables, grandfather clocks, painting rows, ivy planters |
| Gallery room | Upper | 14 × 8 | – | Above the front door. Busts on pedestals, glass cases, stanchions, a bench, a salon wall of paintings, red carpet; doors on both sides |
| Pool | Upper | 20 × 14 | 8 | Basin 14 × 9 m, water 1.7 m deep, steps at the north-west and south-east; 2 m stone border round a glass lantern; loungers, towel racks, palms |
| Security | Upper | 16.5 × 13 | 9 | Camera wall, consoles, reel machines, chairs, cabinet, door-lock panel |
| Comms | Upper | 20 × 14 | 7 | Radio wall and desk; call the chopper here |
| Lounge | Upper | 16.5 × 13 | – | Chesterfields round a coffee table, fireplace, 5.4 m bookshelves with a ladder, lamps |
| Garage | Basement | 20 × 13 | 2 | Two cars (one P1-style hypercar, no brand), bench. Two exits: the basement passage and a stair up to the yard (south). The west shutter is half closed (no way through) |
| Electrical shaft | Basement | 8 × 6 | 1 | Switch board: one light switch per room (15) |
| Nuclear reactor hall | Basement | 28 × 10 | – | Reactor core in an octagon shield (final mission), consoles |
| Boiler room | Basement | 10 × 6 | – | Tanks, furnace |
| Basement hall | Basement | 8 × 18 | – | Both down stairs land here |
| Terrace | Roof | – | – | Helipad (r 10 m) with the chopper, mast, water tank, chimneys, planters, the pool lantern, the pavilion roof, balustrade parapet |

**Machines:** 10 in total: 9 in rooms and 1 outside (power box, west of the path loop).

## Outside and the valley
- **Grounds:**
  - South: a short drive from the porch steps (hedges, two lamps) to a round stone plaza (r 12) with a tiered fountain, then the gate.
  - Campfire to the west; graves in a fenced plot to the south-east; a garden shed to the west.
  - 70 snowy pines, patches of tall grass, and an irregular curved stone path (3 m wide, a Catmull-Rom curve) round the mansion, with lamps every 20 m, benches and statues.
- **Railway** (in the model since v5.1): comes out of a stone tunnel portal in a mountain to the north-east and crosses the rolling ground on a gravel ballast bed (sleepers every 0.8 m, rails, spikes near the platform) to a buffer stop just east of the mansion. A steam locomotive with a glowing firebox, a tender and 3 wagons stand there; the platform has a snowy canopy with icicles, crates and milk cans; 2 semaphore signals stand by the line.
- **Gatehouse:** two stone piers (lanterns, stone lions) with open iron gates where the gate road meets the plaza.
- **Valley and mountains:**
  - The grounds are flat. Beyond them, the snowy valley floor rolls gently. The valley is about 340 m across.
  - Low hills close by (8–30 m), snowy with dark forest patches, so the terrace sees over them.
  - Mountain ranges in every direction across the land (4 km square): ridged, and taller the further away, up to about 520 m. The high far ranges are icy; mid ranges have patchy snow; slopes have a rock-and-snow texture.
  - One big icy peak about 1 km to the north-east, as in the exterior picture.
- **Rules:** no props to hide as outside. The cold applies (design doc §12).

## Exterior look (from `reference/0-exterior.png`)
- Gothic stone façade on a rusticated plinth (with small basement windows), string courses at +1.5 and +9, a dentil cornice, pilasters between bays, quoins at the hall corners.
- Lit windows on both floors with stone surrounds: jambs, sill, stepped arched head, keystone, mullion and transom.
- Slate roofs with framed dormers over the south of the wings; chimneys on the terrace; a balustrade parapet round it.
- Four corner towers with bands, top windows, spires and finials; a central pavilion with an attic, a steep mansard, cresting and three spires; a pillared portal with an arched lintel and a pediment over the porch steps. These are decoration only, not walkable.
- Snow caps on roofs, sills, ledges, cornices and tower bands; icicles under the porch eaves, the canopy, the gargoyles and the tower cornices. Stepped buttresses between the ground-floor windows; 8 gargoyle spouts; iron bars on the basement windows; half-open shutters on the side windows; a stained-glass rose window in the north wall of the balcony. Warm window light against the dark night.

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
  - Walls 7 m high on the ground floor, 6 m upstairs, 5 m in the basement, 20 cm thick. Stairs are at most 31° steep with 0.18–0.20 m risers.
  - **Raised detail everywhere** (already in the greybox): baseboards, chair rails, crown mouldings, raised panels, hall pilasters, coffered ceilings, medallions, door casings and caps, thresholds, stair nosings, stringers, newel posts, balusters, column plinths and capitals, the whole façade. Keep it when swapping in final meshes, so textures read with depth.
  - **Every doorway is a double door:** 3.2 m wide, 4.2 m tall (garage yard-stair door 2.8 m). Two leaves (`DoorLeaves` folder) stand open flat against the wall, or at 90° into the room where the wall has no space.
  - Window bays every 3.6 m.
- **Curved stairs:** make them as spline meshes, following the centre lines in `map-data.js` (`DOWN_W`, `DOWN_E`, `UP_W`, `UP_E`). Use balustrades on the open sides.
- **Interior look:**
  - Grand Hall and balcony: dark marble, red carpet, gold trim, chandelier.
  - Cinema: red velvet.
  - Vault: steel and stone.
  - Basement: concrete, pipes, a blue-glowing reactor.
- **Third-person readability:** keep ceilings at 6 m or more (5 m in the basement). Keep tall furniture away from doorways, so the camera stays clear (the placement code keeps door swings, machines, vents, chain spots and stairs free).
- **Furniture:** placeholders in every room (`Props/<room>` folders). Big pieces are static cover; small items stand in clusters of 3–5 with `morph: true` (Unreal tag `MorphableProp`); paintings hang at 1.6–2.2 m.
- **Foliage:** pines and grass as foliage instances. Snow and falling leaves with Niagara.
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
| `BP_LightSwitch` | 15 | `switches` |
| `BP_TerraceGate` | 2 | stairs `TSW`, `TSE` (`gate`) |
| `BP_ReactorCore` | 1 | reactor hall (36, 6.5, −4) |
| `BP_ChopperExit` | 1 | helipad (36, 15, 15.5) |
| `BP_SafeRoom` | 1 | room `VAULT` |
| `BP_ChainSpot` | 9 | `chainSpots` in `map-data.js` (`wall` says which wall the ring is on) |
| `BP_LaundryChute` | 1 | `chutes` in `map-data.js` (hatch on the balcony, exit in the Boiler room) |
| `BP_DoubleDoor` | 27 | `doorways` (or the `Hinge_` points the script makes) |
| Sconce lights | 69 | `lights` with `kind: "sconce"`, inside their room's `BP_RoomLights` |
| Decals (CC0) | 17 | `decals` |
| Morphable props | ~120 items | meshes with `morph: true` (tag `MorphableProp`) |
| Player start (lobby) | 1 | `playerStart` |

## Still to decide
- Should any room without a machine get one: Kitchen, Lounge, Gallery room, Reactor hall, Boiler room?
- The blueprint's front-centre stair to the upper floor is left out, as the user asked. (The v5 balcony is round the hall void, not a front stair.)
