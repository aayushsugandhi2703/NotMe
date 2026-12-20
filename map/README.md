# Station layout v7 (hand-designed, two floors)

Planned by hand: defined room shapes, corridors that bend, two floors. Today corners are sharp (0°/45°/90°); next step is rounding them (see `../docs/GAME-DESIGN.md` §3, Shape quality).
Station about 72 × 67 m, in a flat valley surrounded by mountains (`TERRAIN` in `map-data.js`). Everything comes from one file: `map-data.js`.

| File | What it is |
|------|------------|
| `map-data.js` | Layout: every room, corridor, stair and door with hand-set coordinates. Edit this. |
| `map-2d.html` + `map-2d.js` | Ground and upper floor plans side by side + room list + routes + Unreal plan. Export SVG / PNG. |
| `map-3d.html` | First-person walk-through (WASD, mouse, Shift, T top view, C ceilings, U upper floor). Export `.glb`. |
| `build.js` | **Run after every change.** Rebuilds `out/station-layout.glb`, `ue5/layout.json`, `ue5/terrain*`, `out/map.png/svg`. |
| `ue5/build_station.py` | Unreal Python script: builds the whole greybox in your level. |

## Rooms
| Room | Floor | Doors | Notes |
|------|-------|-------|-------|
| Main Hall | ground, 12 m tall | 2 (west, east, offset so they don't line up) | 275 m² of open floor around the meeting table; bifurcated grand stair inside (6 m centre flight to a landing, then west and east arms to flat top landings, joined by a gallery to the Upper Lobby) is the main way upstairs. East door moved 8 m south to clear the stair |
| Vault | ground | 1 | Off the east corridor, under the Pool |
| Graveyard | ground, open area | 1 | Open yard outside the building's east wall; low 0.6 m edge; 7 graves |
| Reactor | −3 m | 2 | Curved ramps off the south corridor: in (west), out (east); electrical bay inside |
| Cinema | both floors | 2 (upstairs main, small ground door) | Rectangle with a curved 21:9 screen wall (west); 10 curved tiers of seats; small front door off the Cinema side corridor |
| Security | upper | 1 | North-east wing |
| Pool | upper, open area | 1 | Rooftop with a low 0.8 m edge; open gap at the end of the walkway |

Upper Lobby: big landing at the top of the grand stair, railing over the hall; Cinema, Security and the Pool walkway leave from it. The walkway hugs the Main Hall's outside wall.
Heights: upper floor +6 m; corridors 4.2 m; Vault 5.6 m; Reactor 8.6 m (from −3 m); Cinema 10.8 m; upstairs rooms 4.2–4.5 m. One flat roof (top +5.9 m) covers the ground floor inside a hand-drawn outline (`FOOT`), with outer walls, a low parapet and a door hole where the Graveyard door sits. Only the Main Hall, the Cinema and the upstairs rise above it. Upstairs parts stand on the roof; columns appear only where there is no roof. A ground plane surrounds the station.

## How the data works
- `spaces`: rooms (`poly`), corridors (`path` + `width`, bends are mitred), stairs (`from`/`to`, or a curved `path`, plus `width`/`h0`/`h1`; `oneWay: 'in'|'out'`).
- `level`: 0 ground, 1 upper, `[0, 1]` for the grand stair parts and the Cinema. A stair with `h0 = h1` is a flat landing. `slope` gives a room a stepped, rising floor (Cinema tiers). `open: 'sky'` (no roof) or `'rail'` (bridge). `FOOT` is the building outline under the roof.
- `openings`: door positions with their level. Doors may only join a room to a corridor, lobby or stairs.
- Sizes: corridors, walkways and Reactor ramps 4 m wide; doors 1.5 m, double 3 m, small 1 m.
- Checks: no overlaps per level, no room-to-room door, Main Hall exactly 2 doors, every room reachable,
  stairs ≤ 50% slope, no corridor straight for more than 12 m.

## View it
```
cd map && python3 -m http.server 8765
```
Open http://127.0.0.1:8765/map-2d.html

## Build it in Unreal Engine 5
UE 5.9 is installed (`/Users/Shared/Epic Games/UE_5.9`). The game project lives in `../unreal/`.
1. Create a project (Games > First Person template works well, Blueprint is fine).
2. Edit > Plugins: enable **Python Editor Script Plugin** and **Geometry Script**. Restart.
3. File > New Level > Basic. Save it (e.g. `/Game/Maps/Station`).
4. After any change to `map-data.js`: `node build.js`.
5. Tools > Execute Python Script… > `ue5/build_station.py`.
6. Add a **Nav Mesh Bounds Volume** over the map. Move the template's player start or use `PlayerStart_Atrium`. Press Play.

Running the script again removes only what it built before (tag `StationBlockout`) and rebuilds.
If Geometry Script is off, floors and ceilings are built from box strips instead.
Not tested inside Unreal yet: check the Output Log for `[Station]` lines on the first run.

## Next in Unreal
- Swap greybox boxes for a modular kit (Nanite meshes, 50 cm grid snapping).
- One Level Instance per room; Packed Level Actors later.
- Trees from Fab + Foliage tool or PCG; cabinets/racks as instanced meshes.
- Lumen lighting; replace point lights with ceiling Rect Lights.
- Security screens: Scene Capture 2D → Render Target.
- Doors/locks and vents as Blueprints.
