# Build plan

Step-by-step order to build the game. Each phase is small enough for one agent to pick up.
Rules for every phase:
- Everything must be free: tools, assets, plugins, servers (design doc §14).
- Read `docs/GAME-DESIGN.md` first.
- Tick the boxes as you finish them.
- Add a line to the design doc's change log.

## Why this order (and not scenery → lighting → logic)
- **Multiplayer first.** Adding networking late means rewriting most features, so movement, roles and replication come before art.
- **Greybox first.** Gameplay is tested on the plain blockout. Heavy art slows every test, so it comes after the game is fun.
- **Speed checks from day one.** Test on the MacBook Air M4 from the first playable build, so speed problems show up early.

---

## Tests (every phase)
- Every new feature adds its test (see design doc §15).
- A phase is done only when all tests pass.
- Map: run `node map/build.js && node map/tests/walk.js && node map/tests/sightlines.js`.

## Phase 0: Setup
- [ ] Do everything in `docs/SETUP.md` (Git LFS, disk space, plugins).
- [ ] Create the Unreal project `unreal/NotMe.uproject`:
  - UE 5.9, First Person template, C++ (so we can write C++ as well as Blueprints).
- [ ] Turn on the plugins listed in `docs/SETUP.md`.
- [ ] Add a project `.gitignore`. Check that `git lfs track` covers `.uasset` and `.umap`.

**Done when:** the empty project opens and runs (Play in editor), and git shows LFS tracking.

## Phase 1: Playable greybox
- [ ] Run `node map/build.js`, then run `map/ue5/build_station.py` in the editor. Save the level as `/Game/Maps/Station`.
- [ ] Import the mountains: `map/ue5/terrain_heightmap.png` as a Landscape, using the scale in the `.json` next to it.
- [ ] **First-person character:**
  - Walk and sprint. No jump (remove the jump input).
  - Eye height 1.7 m.
- [ ] Collision on every greybox piece. Add a Nav Mesh Bounds Volume.
- [ ] **Speed baseline:** measure fps on the MacBook Air M4 and on an M4 Pro/Max. Use `stat unit` and Unreal Insights.

- [ ] **First Unreal test scripts** (`unreal/Tests/`):
  - wall clipping;
  - fall-through;
  - collision present;
  - textures and materials;
  - Map Check.
  - See design doc §15.

**Done when:**
- All Unreal tests pass.
- You can walk every room on both floors: both stair arms, both Reactor ramps, the walkway to the Pool.
- The fps numbers are written in this file.

## Phase 2: Multiplayer foundation
- [ ] **Sessions:** host, join, lobby.
  - Start with LAN or a local listen server.
  - Then Epic Online Services (Online Subsystem EOS, free). A player hosts; no paid servers.
- [ ] Movement replicates (the built-in Character movement does this).
- [ ] **Game state:**
  - Roles: Crew or Impostor. Assigned on the server, private to each player.
  - States: alive, dead (ghost) or left.
- [ ] Spawn everyone in the Main Hall.
- [ ] Test with 2 or more game windows ("Play as Listen Server", 3 players) and on 2 Macs.

**Done when:** 3 players see each other move, and each one sees only their own role.

## Phase 3: Core loop
- [ ] **Tasks framework:** solo, pair and whole-team tasks. One placeholder task of each type. Task progress bar.
- [ ] **Kill:**
  - Server-checked: in range, and the cooldown has passed.
  - The animation plays only on the killer's and victim's screens.
  - Everyone else sees only the body.
- [ ] **Blood stain decal:** stays for the rest of the match. The janitor kit can clean it.
- [ ] Report a body and call an emergency meeting. Everyone is moved to the Main Hall table.
- [ ] **Meeting UI:**
  - Discussion timer, then voting.
  - Show the result, then eject the voted player.
- [ ] **Graves:**
  - The Graveyard starts empty.
  - A grave with the player's name appears in the next free slot when someone dies, is voted out or leaves.
- [ ] **Escape ending:**
  - All tasks done → the door under the grand stair opens.
  - Crew can escape. Impostors get a gun.
- [ ] Win checks (see design doc §8).

**Done when:** a full match with 4 players runs from lobby to win screen, with no crashes.

## Phase 4: Player tools
- [ ] **Phone camera:**
  - A Scene Capture 2D renders to a render target. Save it as a small JPEG (about 512 px).
  - Send it to the server, which stores the match's photos.
- [ ] **Storyboard (meeting screen):**
  - Pin photos, tag them (player, room, time), and draw links between them.
  - Everyone sees the same board.
- [ ] **Minimap side panel:**
  - Use the map plan with a player marker, and switch floors automatically.
  - Map coords: Unreal X = x × 100, Y = y × 100 (see `map/map-data.js`).

**Done when:** a photo taken before a meeting can be pinned on the board and seen by all players.

## Phase 5: Systems
- [ ] **Security cameras:**
  - View screens in Security.
  - Hack puzzles: a cipher puzzle, and a grid code-matching puzzle with a time limit.
- [ ] **Vents:** hatches in a few rooms, a pick-exit screen, enter and exit animations.
- [ ] **Items:**
  - Vault lockers hold the items, with a pickup and a small inventory.
  - Items: knife, janitor kit, graveyard kit, invisibility pill, speed pill, torch, camera trap, tracker.
  - Use the Gameplay Abilities plugin for timed effects.
- [ ] **Cinema:**
  - Media Player, Media Texture and Media Sound show a looping video.
  - The on/off switch is replicated, so everyone sees the same state.
- [ ] **Pool:**
  - A water volume (a Physics Volume set to "Water Volume") switches the character to swimming.
  - Swim, float, dive in, and get out by the steps.
  - Splash and ripple effects (Niagara). A water material.

**Done when:** each system works in a 3-player session.

## Phase 6: Layout updates (in `map/map-data.js`)
- [ ] **Shape quality** (design doc §3):
  - Add helpers: round corners (arc approximated by short segments), smooth corridor bends, Ramer–Douglas–Peucker simplify, minimum segment 0.5 m.
  - Apply them to rooms and corridors.
  - Add `map/tests/shapes.js`.
- [ ] **Garage:** a new room between the Graveyard and the Cinema routes. Run all checks; keep sightlines blocked.
- [ ] **Escape door:** under the grand stair (the empty space behind the arms) leads out.
- [ ] **Vent network:** mark the vent spots and their links in the data.
- [ ] **Graves:** about 15 grave slots instead of fixed graves.
- [ ] Rebuild with `node map/build.js`, then re-run the Unreal script and update the 2D plans.

**Done when:** `node map/build.js` passes with no errors, and the walk tests pass.

## Phase 7: World and sky
- [ ] **Landscape material:** rock, with snow and ice by height and slope plus random noise. Megascans rock, snow and ice.
- [ ] **Sky:**
  - Sky Atmosphere, Volumetric Clouds, Exponential Height Fog and a Sky Light.
  - Two directional lights: sun and moon. Only one casts shadows at a time.
- [ ] **Day–night controller:**
  - The sun and the moon move on opposite arcs (Sun Position Calculator plugin, or our own).
  - Set the length of one day.
  - Weather states: clear or cloudy, with smooth blends.
- [ ] **Railway:**
  - A spline track from the mountains to near the station.
  - Rusty wagons and old railway props.

**Done when:** a full day–night loop runs at the target fps on the MacBook Air M4 (Low preset).

## Phase 8: Interiors (palace style)
- [ ] **Modular kit:** walls, floors, columns, trims in marble, gold and stone, on a 50 cm grid. Replace the greybox room by room.
- [ ] **Props:** rugs, mats, chandeliers, lamps, curtains, pots, royal furniture.
- [ ] **Room themes** from design doc §4:
  - Cinema: velvet and gold.
  - Vault: stone and steel.
  - Reactor: industrial.
  - Garage: hypercar.
- [ ] **Graveyard:** dead and leafless trees, bushes, falling-leaf effect (Niagara), grave models.
- [ ] Log every asset in `docs/ASSETS.md`.

**Done when:** every room matches its row in design doc §4.

## Phase 9: Lighting and performance
- [ ] **Presets:**
  - Lumen settings for each preset (Low, Medium, High, Epic).
  - Low uses a cheaper mode without Lumen.
- [ ] **Settings menu:**
  - Preset, resolution scale, upscaler, frame cap, shadows, global illumination, reflections, textures, effects, view distance.
  - Saved per player.
- [ ] **Profiling:**
  - Nanite for high-detail meshes. Streaming and HLOD for distant mountains.
  - Check texture memory.
- [ ] **Size check:** the packaged game is under 15 GB.

**Done when:**
- 60 fps or more on the MacBook Air M4 (Medium).
- 120 fps on M4 Pro/Max (High).

## Phase 10: Polish and ship
- [ ] Audio: footsteps, ambience, water, kill, meeting alarm.
- [ ] Menus, HUD, tutorial.
- [ ] Playtests with real groups. Fix balance.
- [ ] **Mac app:**
  - Package the game.
  - Ad-hoc sign it (free).
  - Add a short "how to open" note, because macOS warns once without notarization.
- [ ] **Release for free** on itch.io, or as a direct download.
