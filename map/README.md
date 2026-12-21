# NotMe map: the mansion (final)

**Status:** final, approved by the user on 2026-12-21. `map-data.js` is the single source.
**Based on:**
- The user's blueprint `out/inspiration/Mountain Mansion Blueprint.png`, cut into one image per floor in `reference/`.
- The user's own description of the stairs, passages and doors.

**View:** the game is **third person (TPP)**. The camera sits behind the shoulder on a spring arm (about 4 m) and pulls in at walls. So:
- rooms are 6 m tall (Grand Hall 6.5 m, basement 5 m);
- doors are 2.8 m tall (double 3.4 m);
- stairs are 3 m wide;
- passages are 5 m wide.

## Files
| File | What it is |
|---|---|
| `reference/0-exterior.png` … `5-outside.png` | The blueprint, one picture per floor |
| `map-data.js` | **The source.** Every room, stair, door, machine, vent, roof and outside item, in metres |
| `tests/walk.js`, `tests/sightlines.js` | Tests: layout rules and walk routes; sightlines. Run after every change |
| `build.js` | Writes the Unreal files and plan pictures below |
| `ue5/layout.json` | Everything Unreal needs: slabs (with stair holes), meshes, lights, machines, vents, switches, spawn, terrain |
| `ue5/build_mansion.py` | Unreal Python script: builds the whole greybox from `layout.json` |
| `ue5/terrain_heightmap.png` + `.json` | 16-bit heightmap of the valley and the mountain ranges (Landscape), 4 km square, 2017 × 2017 |
| `out/mansion-layout.glb` | The whole mansion and valley as one model |
| `out/mansion-valley.stl` | The mansion with the valley and mountains (2.4 km square) as STL, so GitHub shows it in 3D |
| `out/plan-*.png` | Plan pictures of every floor, the grounds and the valley |
| `map-2d.html` (also `index.html` in the artifact), `map-3d.html` | Plans and the 3D view, with a third-person walk |

**After any change:** `node map/build.js && node map/tests/walk.js && node map/tests/sightlines.js`.

**Look at it locally:** `cd map && python3 -m http.server 8765`, then open http://127.0.0.1:8765/map-2d.html (plans) or `map-3d.html` (3D).

## Units and axes
- Metres. x grows east, y grows south, z grows up.
- Unreal: X = x × 100, Y = y × 100, Z = z × 100 (cm). Yaw in degrees, 0 = east.
- Footprint:
  - Wings x 2..22 and 50..70, Grand Hall x 22..50, depth y 0..36.
  - The front porch sticks out south to y 44.
  - The front faces south.

## Levels
| Level | Floor | Room height | Spaces |
|---|---|---|---|
| Basement | −5.5 m | 5 m | Basement hall, basement passage, Garage, Electrical shaft, Nuclear reactor hall, Boiler room, the low end of the Cinema |
| Ground | 0 m | 6 m (hall 6.5 m) | Grand Hall, the high end of the Cinema, Discussion room, Vault, Kitchen, 2 passages (5 m wide), front porch |
| Upper | +6.5 m | 6 m | Upper hall, Gallery room, Pool, Security, Comms, Lounge, 2 passages |
| Terrace | +13 m | open | Helipad, chopper, Terrace stairs 1 and 2 arrive here |

## How you move through it
1. **Front porch** (lobby): players wait here.
2. **Front door:** about 11 m in, two curved stairs start facing you and go **down**, one on each side. They curve inwards to the basement hall under the middle.
3. **Further in, with a 5 m gap:** two curved flights go **up** into the upper hall, one to each side.
4. **Wings:** each has two rooms with a wide (5 m) passage between them. **Every room has 2 doors:** one on its passage, one on the hall. The Cinema is the exception: one door at ground level (passage) and one at basement level.
   - Ground: Cinema / passage / Discussion room (west); Vault / passage / Kitchen (east).
   - Upper: Pool / passage / Security (west); Comms / passage / Lounge (east).
5. **Terrace stairs:** stair 1 starts in the upper west passage (Security side), stair 2 in the upper east passage (Lounge side). Each has a gate at the bottom and rises 6.5 m to the roof.
6. **Basement:**
   - Both down stairs land in the basement hall.
   - From there: Reactor hall, Electrical shaft, Boiler room, and the basement passage, which leads to the Garage and the Cinema's lower door.
7. **Chain spots (9):** iron rings on walls where demons chain players: Grand Hall, west and east passages, basement hall, Garage, upper hall, upper west and east passages, graveyard fence. None on the terrace (`map-data.js` → `chainSpots`).
8. **Laundry chute:** a hatch in the upper hall drops you one way to the Boiler room (positions in `map-data.js` → `chutes`). In the 3D view, press E on the hatch.
9. **Ways out:**
   - Front porch.
   - Back door (north wall of the hall, under the upper hall).
   - Garage stair, from the garage's south wall up to the yard.
   - The garage ramp is outside, but its shutter is half closed, so there is no way through.

## Rooms
Sizes are W × D in metres. "M" is the machine number on the plans.

| Room | Level | Size | M | What is in it |
|---|---|---|---|---|
| Grand Hall | Ground | 28 × 36 | 3 | Two curved stairs down (about 11 m in from the door), two curved flights up (5 m further in), chandelier, statues, sofas |
| Cinema | Basement to ground | 20 × 14 | 4 | Seats step down 4 m from the back (west, ground level) to the front (east, basement level). 21:9 screen, 14 × 6 m, on the east wall. Doors on the south side wall only: one at ground level, one at basement level |
| Discussion room | Ground | 20 × 13 | 6 | Projector wall, long table, desk with the player map |
| Vault | Ground | 20 × 14 | 5 | Round vault door, player shop, demon shop, lockers. Safe room |
| Kitchen | Ground | 20 × 13 | – | Counters, island, stove, fridge, pots (props to hide as) |
| Upper hall | Upper | 28 × 36 | – | Solid floor over the hall; chandelier; the two flights arrive here |
| Gallery room | Upper | 14 × 8 | – | Above the front door. Paintings, busts, red carpet; doors on both sides |
| Pool | Upper | 20 × 14 | 8 | Indoor pool under a glass roof, loungers |
| Security | Upper | 17 × 13 | 9 | Camera wall, consoles, door-lock panel |
| Comms | Upper | 20 × 14 | 7 | Radio wall and desk; call the chopper here |
| Lounge | Upper | 17 × 13 | – | Sofa, bookcases |
| Garage | Basement | 20 × 13 | 2 | Two cars (one P1-style hypercar, no brand), bench. Two exits: the basement passage and a stair up to the yard (south). The west shutter is half closed (no way through) |
| Electrical shaft | Basement | 8 × 6 | 1 | Switch board: one light switch per room (15) |
| Nuclear reactor hall | Basement | 28 × 10 | – | Reactor core in an octagon shield (final mission), consoles |
| Boiler room | Basement | 10 × 6 | – | Tanks, furnace |
| Basement hall | Basement | 8 × 18 | – | Both down stairs land here |
| Terrace | Roof | – | – | Helipad (r 10 m) with the chopper, mast, parapet |

**Machines:** 10 in total: 9 in rooms and 1 outside (power box, west of the path loop).

## Outside and the valley
- **Grounds:**
  - South courtyard: path from the porch to a fountain ring, then the gate.
  - Campfire to the west; graves in a fenced plot to the south-east.
  - 70 snowy pines, patches of tall grass, a stone path loop around the mansion.
- **Railway:** comes out of a stone tunnel portal in a mountain to the north-east, crosses the rolling ground into the grounds, and ends at a platform just east of the mansion, with 3 wagons.
- **Valley and mountains:**
  - The grounds are flat. Beyond them, the snowy valley floor rolls gently. The valley is about 340 m across.
  - Low hills close by (8–30 m), snowy with dark forest patches, so the terrace sees over them.
  - Mountain ranges in every direction across the land (4 km square): ridged, and taller the further away, up to about 520 m. The high far ranges are icy; mid ranges have patchy snow; slopes have a rock-and-snow texture.
  - One big icy peak about 1 km to the north-east, as in the exterior picture.
- **Rules:** no props to hide as outside. The cold applies (design doc §12).

## Exterior look (from `reference/0-exterior.png`)
- Gothic stone façade with lit arched windows on both floors.
- Slate roofs with dormers over the south of the wings.
- Four corner towers with spires, and a steep roof with a spire over the front porch. These are decoration only, not walkable.
- Snow on roofs and ledges. Warm window light against the dark night.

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
   - Arm length about 400 cm, socket offset Y 55 cm.
9. Optional: import `out/mansion-layout.glb` as a reference mesh while you replace the greybox.

## Art pass
- **Structure:** one Level Instance per floor (Basement, Ground, Upper, Terrace), plus one for Outside and one for the Valley.
- **Modular kit** (Nanite, 50 cm grid):
  - Walls 6 m high (hall 6.5 m, basement 5 m), 20 cm thick. Stairs are at most 33° steep.
  - **Every doorway is a double door:** 3.2 m wide, 4.2 m tall (garage yard-stair door 2.8 m). Two leaves (`DoorLeaves` folder) stand open flat against the wall, or at 90° into the room where the wall has no space.
  - Window bays every 3.6 m.
- **Curved stairs:** make them as spline meshes, following the centre lines in `map-data.js` (`DOWN_W`, `DOWN_E`, `UP_W`, `UP_E`). Use balustrades on the open sides.
- **Interior look:**
  - Grand Hall and upper hall: dark marble, red carpet, gold trim, chandeliers.
  - Cinema: red velvet.
  - Vault: steel and stone.
  - Basement: concrete, pipes, a blue-glowing reactor.
- **Third-person readability:** keep ceilings at 6 m or more (5 m in the basement). Keep tall furniture away from doorways, so the camera stays clear.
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
| `BP_ChopperExit` | 1 | helipad (36, 15, 10) |
| `BP_SafeRoom` | 1 | room `VAULT` |
| `BP_ChainSpot` | 9 | `chainSpots` in `map-data.js` (`wall` says which wall the ring is on) |
| `BP_LaundryChute` | 1 | `chutes` in `map-data.js` (hatch in the upper hall, exit in the Boiler room) |
| Player start (lobby) | 1 | `playerStart` |

## Still to decide
- Should any room without a machine get one: Kitchen, Lounge, Gallery room, Reactor hall, Boiler room?
- The blueprint's front-centre stair to the upper floor is left out (no balcony), as the user asked.
