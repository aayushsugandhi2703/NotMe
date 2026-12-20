# NotMe: game design

The living design doc. Each part has its own section. Add new ideas to the right section, then add a line to the **Change log** at the end.
Status tags: **[done]** built, **[map]** in the layout only, **[todo]** not started, **[decide]** still open.

---

## 1. The game in one look
- A first-person 3D social-deduction game. Players are crew or impostors (like Among Us), but everything else is different: new map, new tasks, new tools.
- **Open world feel:** players can explore freely. They are not stuck on fixed paths.
- **Multiplayer:** many players join one session.
- **Graphics menu:** settings go up or down to fit each player's Mac.
- **Engine:** Unreal Engine 5.9.
- **Cost: $0.** Every tool, asset, service and step must be free (see §14).
- **Targets:**
  - MacBooks with M4 or newer.
  - At least 60 fps on every M4 Mac, including the Air.
  - 120 fps on M4 Pro/Max.
  - Game size under 15 GB.

## 2. Players, roles, session  [decide]
- **Roles:** Crew and Impostor.
  - [decide] Player count per session. Among-Us-like games use 4–15.
  - [decide] How many impostors.
- **Joining:** host a session or join one, in a lobby. Matchmaking comes later.
- **Servers:** one player hosts (a listen server). Players connect through Epic Online Services (free). No paid servers.
- **Leaving:** a player who leaves mid-game counts as gone (they get a grave, see §8).

## 3. Map  [map]
- **Source:** `map/map-data.js` is the single source. Run `node map/build.js` after any change.
  - Plans: `map/out/map.png`.
  - 3D model: `map/out/station-layout.glb`.
  - Walk-through: `map/map-3d.html`.
- **Floors:**
  - Ground 0 m: Main Hall, Vault, Graveyard, Reactor at −3 m, Cinema.
  - Upper +6 m: Upper Lobby, Hall gallery, Cinema top, Security, Pool.
  - One flat roof covers the ground floor.
- **Main Hall:**
  - 12 m tall, with exactly 2 doors.
  - A bifurcated grand stair goes up to the lobby.
- **Reactor:** two curved one-way ramps, in by the west, out by the east.
- **Rules:**
  - Rooms have clear, planned shapes. Corners and bends are rounded, not sharp (see Shape quality below).
  - Corridors bend: no straight run over 12 m, about 4 m wide.
  - Each room is entered only by its own doors.
  - No end-to-end sightlines.
  - Nothing floats.
- **Shape quality**  [todo]
  - **Problem:** the current map is too sharp and blocky: hard 45° and 90° corners, mitred corridor bends.
  - **Rounded shapes (polygon approximation):** draw each curve or rounded corner as many short straight segments, about every 0.5–1 m along the curve. Unreal walls stay straight pieces, but the eye sees a curve.
  - **Corridor bends:** turn the corridor centre lines (polylines) into smooth curves with rounded bends of 2–4 m radius, instead of sharp mitred corners.
  - **Line simplification:** run Ramer–Douglas–Peucker on every polygon and polyline. It removes points that add nothing (tolerance about 5 cm) but keeps the curves. Keep every segment at least 0.5 m long, so walls and doors stay clean.
  - **Checks:** after smoothing, all map checks and tests still pass (doors on walls, no overlaps, no sightlines, walk tests).
- **Layout changes still to make:**
  - [todo] **Garage:** a new room on the way between the Graveyard and the Cinema, with a hypercar inside (§4).
  - [todo] **Escape door under the grand stair:** locked until all tasks are done (§8).
  - [todo] **Vents:** a network linking a few rooms (§10).
  - [todo] **Graves:** replace the 7 fixed graves with about 15 empty grave slots, filled during play (§8).

## 4. Rooms

| Room | Look | What is in it | What players do there |
|------|------|---------------|-----------------------|
| Main Hall | Palace hall: marble, gold trim, chandeliers | Round meeting table, pillars, grand stair | Emergency meetings, the storyboard, voting |
| Upper Lobby + gallery | Marble balcony, rugs | Railings over the hall | Crossroads upstairs |
| Cinema | Royal theatre: red velvet, gold | Curved 21:9 screen, tiered seats | Turn the video on or off (§10) |
| Security | Dark control room | Camera wall, consoles | Watch and hack the cameras (§10) |
| Vault | Stone and steel strongroom | Item lockers (§9) | Take items |
| Reactor (with electrical bay) | Industrial, glowing core | Core, power panels | Tasks |
| Graveyard (open air) | Overgrown: falling leaves, bushes, few graves | Dead trees, crypt, grave slots | Graves appear as players are lost (§8) |
| Pool (rooftop, open air) | Marble deck | Realistic water, steps into the water | Swim, dive, float (§7) |
| Garage [todo] | Polished stone, spot lights | A hypercar in the style of the McLaren P1 | [decide] use, e.g. a task or hiding spot |

- **Hypercar:** use a free original model in the P1 style (CC0 or a free Fab asset). Use no real brand name or logo, because a carmaker's licence costs money.

## 5. World and scenery  [todo]
- **Sky:**
  - Weather is cloudy or clear.
  - A full day–night cycle.
  - The sun and the moon move on real paths: the sun rises east and sets west, the moon is opposite.
- **Valley:**
  - The station sits on a flat valley floor.
  - Mountains rise around it, up to about 270 m.
  - The mountains are rock, with random patches of ice and snow, mostly high up.
- **Railway:**
  - Rail tracks come down from the mountains to near the station.
  - A few rusty metal wagons stand on the tracks, plus some other old railway props.
- **Outside the station:** only visible, not walkable. [decide] Can players ever go outside?

## 6. Look and style  [todo]
- **Theme:** a royal palace.
  - Materials: gold, marble and stone finishes.
  - Props: rugs and mats, chandeliers, lamps, curtains, pots and urns, kingly furniture.
- [decide] **Condition:** pristine palace, or an abandoned or ruined palace? Earlier notes said "ruins".
- **Industrial exceptions:** the Reactor, Security and Garage stay technical, with palace touches.

## 7. What a player can do

| Feature | Notes |
|---------|-------|
| Walk, sprint, look | First person. **No jumping.** |
| Swim in the Pool | Swim, dive in, float. Splashes and ripples. Steps lead into the water. |
| Phone camera | Take photos of what you see. Photos are kept for the meeting. |
| Storyboard | In meetings, pin photos to a board and tag them (who, where, when). Link photos so others can follow the story. Everyone can see the board. |
| Minimap | Side panel showing the map and where you are. Same plan as `map/out/map.png`. |
| Tasks | Solo, pair and whole-team tasks. Details come later, per room. |
| Report and meeting | Report a body or call a meeting, discuss, vote. |

## 8. Core loop and rules
1. **Start:** players spawn in the Main Hall.
2. **Play:** crew do tasks. Impostors try to kill without being caught.
3. **Kill:**
   - A kill animation plays only for the people involved: the killer and the victim. [decide] Is it just the killer?
   - Everyone else sees only the body.
   - A **blood stain stays** on the floor in the next rounds.
4. **Meeting:**
   - Someone reports a body or calls a meeting.
   - Players discuss with photos on the storyboard, then vote.
5. **Graves:**
   - The Graveyard starts with **0 graves**.
   - Each player who is killed, voted out or leaves gets a grave, with their name.
6. **Endgame escape:**
   - When all tasks are done, the **door under the grand stair** opens.
   - Crew run for it.
   - An impostor gets a **gun** and can still win by shooting them before they escape.
7. **Win:**
   - Crew win when everyone escapes, or when every impostor is voted out.
   - Impostors win by kills, or by shooting enough crew in the escape.
   - [decide] exact numbers.

## 9. Items (from the Vault)  [decide who can use what]

| Item | Does |
|------|------|
| Knife | Weapon. [decide] Impostor only? |
| Janitor kit (mop, bucket) | Clean stains and evidence |
| Graveyard kit (shovel, lantern) | [decide] use |
| Invisibility pill | Invisible for a short time |
| Speed pill | Run faster for a short time |
| Torch | Light in dark areas or when the power is out |
| Camera trap | A hidden camera that sends photos to the phone |
| Tracker | Shows a tagged player on the minimap for a while |

## 10. Systems
- **Security cameras:**
  - Watch from the Security room.
  - **Hack** a camera to use or block it by solving a short puzzle:
    - a simple code (e.g. a shift or substitution cipher);
    - or a grid code-matching game (pick a sequence from a matrix in a time limit).
  - The puzzles are our own designs, not copies of another game.
- **Vents:**
  - Hidden hatches link a few rooms. You hop in, pick an exit, and come out there.
  - [decide] Impostors only, or everyone?
- **Cinema screen:**
  - Plays a video file on loop.
  - A player can turn it on or off, and every player sees the same state.
  - The video ships with the game, and we need the rights to it.

## 11. Graphics and performance
- **Settings menu:**
  - Preset: Low, Medium, High, Epic.
  - Resolution and upscaling.
  - Frame cap: 60 or 120.
  - Shadows, global illumination, reflections, textures, effects, foliage and view distance.
- **Lighting:** the day–night cycle needs dynamic light, so there is no baked lighting.
  - Lumen on High and Epic.
  - A cheaper mode on Low (sky light plus distance-field shadows).
- **Budget:** test the MacBook Air M4 on Low and Medium from the first playable build.

## 12. Assets and licences
- **Sources:** only free assets. Fab's free listings (includes Megascans, free since Nov 2026), Poly Haven (CC0) for textures and HDRIs, plus other free sources. See `docs/ASSETS.md`.
- **Licence log:** every asset that enters the game gets a row in `docs/ASSETS.md` (name, source, licence).

## 13. Open questions
- Player count and number of impostors (§2).
- Pristine or ruined palace (§6).
- Who can use the knife, the vents and each item (§9, §10).
- Kill animation: killer only, or killer and victim (§8).
- Garage: what players do there (§4).
- Can players go outside (§5)?
- Which video plays in the Cinema, and its rights (§10).

## 14. Free-only rule
- **Everything is free:** no paid assets, plugins, tools, servers or store fees.
- **Unreal Engine:** free to use. Epic takes 5% of revenue only above $1M per game.

| Need | Free choice | Paid thing we avoid |
|------|-------------|---------------------|
| Engine and tools | Unreal 5.9, Xcode, Blender, Git, Git LFS | Paid DCC tools |
| 3D assets and textures | Free Fab listings, Megascans, Poly Haven, ambientCG, CC0 Sketchfab | Paid Fab or marketplace packs |
| Sky, weather, water | Unreal's built-in sky, clouds, Water plugin, Niagara | Paid sky or water packs |
| Animations, sound, video | Mixamo, Freesound (CC0/CC-BY), Sonniss GDC bundle, Blender open movies | Paid libraries |
| Multiplayer | Listen server + Epic Online Services (free), including voice | Rented dedicated servers |
| Code hosting | GitHub (free private repo) | Paid tiers |
| Release | itch.io (free to publish) or a direct download | Steam ($100 per game), Epic Store fee, Apple Developer Program ($99 a year) |
| Mac app signing | Ad-hoc signing (free); players allow the app once in System Settings > Privacy & Security | Notarization (needs the paid Apple program) |

- **Trade-off:** without notarization, macOS warns players the first time they open the game. Players allow it once.
- If a paid option ever becomes worth it, record it as a [decide] here first. Never buy anything by default.

## 15. Testing
Every feature comes with a test script. Tests run before each merge and must pass.

**Map tests** (Node, in `map/tests/`, run after `node map/build.js`)

| Test | Status | Checks |
|------|--------|--------|
| Layout checks | [done], inside `build.js` | No overlaps, doors only on shared walls, no room-to-room doors, Main Hall has 2 doors, every room reachable, stairs ≤ 51%, no straight corridor over 12 m |
| `walk.js` | [done] | A simulated player walks set routes (stairs, ramps, walkway, rooms). Fails if stuck. |
| `sightlines.js` | [done] | No clear line of sight between rooms that must not see each other |
| `shapes.js` | [todo] | After smoothing: no self-crossing polygons, no segment under 0.5 m, no gaps between walls |

**Unreal tests** (Automation tests and Functional Tests, plus editor Python scripts in `unreal/Tests/`)

| Test | Checks |
|------|--------|
| **Wall clipping** | A test pawn sweeps its capsule hard into every wall, corner, door frame and railing, and tries to run through. Fails if it ends up inside or behind a wall. |
| **Fall-through** | The pawn walks the nav mesh over every floor, stair and ramp. Fails if it drops below the floor. |
| **Collision present** | Every static mesh in the level has collision set up (no meshes without a collision shape). |
| **Textures and materials** | Every mesh slot has a real material: no empty slots, no default grey or checker material, no missing textures. Texture sizes stay within budget (2K default, 4K only for hero assets). |
| **Screenshot compare** | Fixed cameras in each room take screenshots and compare them with approved ones. Catches stretched, flickering or wrongly applied textures. |
| **Map Check** | Unreal's Map Check reports no errors or warnings. |
| **Multiplayer** | 3 clients play a short scripted match. Roles, kills, meetings and graves stay in sync. |
| **Speed** | A camera flies a fixed path. Fails if the frame time goes over budget (16.6 ms on MacBook Air M4, Medium). |

- **How to run:**
  - Map tests: `node map/tests/walk.js && node map/tests/sightlines.js`.
  - Unreal tests: Session Frontend > Automation in the editor, or headless with `UnrealEditor-Cmd` and `-ExecCmds="Automation RunTests NotMe"`.
- **Bugs:** any glitch found by hand gets a new test, so it can't come back.

## Change log
- 2026-12-21: Shape quality plan (rounded shapes, polygon approximation, line simplification) and Testing section (§15) added. Map walk and sightline tests added in `map/tests/`.
- 2026-12-21: Free-only rule added (§14): no paid assets, tools, servers or fees.
- 2026-12-21: Doc created. Map v7 brought in (two floors, bifurcated stair, curved Reactor ramps, flat roof, taller spaces).
