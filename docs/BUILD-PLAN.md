# Build plan

The order to build the game. Each task has an ID, so one line starts it: **`Do task 3.4`**.

**How to do a task:**
1. Read `CLAUDE.md`. Then read the design doc sections (GD §) the task names.
2. Build it, and add its test (GD §15).
3. Run all tests. A task is done only when they pass.
4. Tick its box here, and add a dated line to the GD change log.

**Rules for every task:**
- Everything is free (GD §14).
- The server runs the game rules (GD §13, Privacy).
- Keep 60 fps on a MacBook Air M4, Medium preset (GD §18).

## Why this order
- **Multiplayer first.** Adding networking late means rewriting most features, so sessions and replication come before art.
- **Greybox first.** Gameplay is tested on plain blocks. Art comes after the game is fun.
- **Speed checks from day one.** Test on the MacBook Air M4 from the first playable build.

---

## Phase 0: Setup
- [ ] **0.1** Do everything in `docs/SETUP.md` (Git LFS, disk space, plugins).
- [ ] **0.2** Create `unreal/NotMe.uproject`: UE 5.9, **Third Person** template, C++.
- [ ] **0.3** Turn on the plugins in `docs/SETUP.md`.
- [ ] **0.4** Add a project `.gitignore`. Check that `git lfs track` covers `.uasset` and `.umap`.

**Done when:** the empty project opens and runs, and git shows LFS tracking.

## Phase 1: Playable greybox
Builds the final mansion map (`map/README.md`, steps under "Building it in Unreal").
- [ ] **1.1** Run `node map/build.js`, then run `map/ue5/build_mansion.py` in the editor. Save the level as `/Game/Maps/Mansion`. Read: GD §3, `map/README.md`.
- [ ] **1.2** Import `map/ue5/terrain_heightmap.png` as a Landscape (4 km square), using the scale and location in the `.json` next to it. Read: GD §16.
- [ ] **1.3** Third-person character: camera on a spring arm behind the shoulder (about 3.4 m, 80° horizontal FOV, pulls in at walls); walk 4.5 m/s, sprint 6.5 m/s, jump; steps up to 0.20 m. Read: GD §1, §6.
- [ ] **1.4** Collision on every greybox piece. Add a Nav Mesh Bounds Volume.
- [ ] **1.5** Speed baseline: measure fps on the MacBook Air M4 and an M4 Pro/Max (`stat unit`, Unreal Insights). Write the numbers here.
- [ ] **1.6** First engine tests in `unreal/Tests/`: wall clipping, fall-through, collision present, textures and materials, Map Check. Read: GD §15.
- [ ] **1.7** Camera clipping test: the camera never ends up inside or behind walls. Read: GD §15.

**Done when:** all engine tests pass, every room can be walked, and the fps numbers are written here.

## Phase 2: Multiplayer, lobby, host settings
- [ ] **2.1** Sessions: host, join, public or private. Start with LAN, then Epic Online Services. Read: GD §2.
- [ ] **2.2** Lobby on the front porch; the front door opens when enough players have joined. Read: GD §2, §5.
- [ ] **2.3** Host settings: number of demons, max players, demon pick (host picks or random), vent uses for demons and engineers. Read: GD §2.
- [ ] **2.4** Player picks an avatar (ready-made first, creator later) and a class. Read: GD §2, §6.
- [ ] **2.5** Movement replicates. Fixed speeds for players and demons. Read: GD §6, §9.
- [ ] **2.6** Game state on the server: role (player or demon), class, state (alive, chained, dead, escaped, left). Roles stay private. Read: GD §13.
- [ ] **2.7** Test with 3 game windows ("Play as Listen Server") and on 2 Macs.
- [ ] **2.8** Proximity voice: EOS voice, volume by distance (silent beyond about 30 m), Grand Hall reverb; kill and chain sounds reach everyone; ghosts talk only to ghosts. Read: GD §13.

**Done when:** 3 players join a lobby, the host changes settings, everyone enters, and each player sees only their own role.

## Phase 3: Core loop
- [ ] **3.1** Sting: about 15 s after entering, the chosen players become demons, with the transform animation. Read: GD §5, §9.
- [ ] **3.2** Match timer: 6 min from the transform, +1 min per fixed machine; at 0 with under 6 machines fixed, demons win. After 6 machines: pause it and start a 2-minute escape countdown. Read: GD §5.
- [ ] **3.3** Machines: 10 fixed spots, keep E pressed to fix (Space hits checks), shared progress bar with sub-sections, 60 / 50 / 40 s for 1 / 2 / 3 fixers, at most 3. Read: GD §7.
- [ ] **3.4** Space-bar check: a random pop-up; a miss makes a sound and highlights the player to demons for 2 s. Read: GD §7.
- [ ] **3.5** Demon hit (50 HP); downed at 0 HP: crawl, bleed out after 60 s, help-up (E 5 s), get up alone (30 Space presses). Read: GD §8.
- [ ] **3.6** Carry and chain: pick up, break free (60 presses, demon stunned 2 s), 2 self-escapes per match, chain only at chain spots (local animation), rescue E 5 s, death after 20 s, one chain only; the body darkens and stays. Read: GD §8.
- [ ] **3.7** Spectate mode for dead and escaped players. Read: GD §5, §8.
- [ ] **3.10** Ghost actions: dead and escaped players flicker lights or haunt props (noise), once every 20 s. Read: GD §8.
- [ ] **3.8** Endgame: 6 machines → start the reactor (Electrical shaft) → call the chopper (Comms) → open both terrace doors → boarding ends that player's match. Read: GD §5.
- [ ] **3.9** Match end and result screen: all escaped or dead, or the timer at 0. Read: GD §5.

**Done when:** a full 4-player match runs from the lobby to the result screen with no crashes, and all gameplay tests for this phase pass.

## Phase 4: Player actions
- [ ] **4.1** Jump and fall damage: none up to 4 m, then 10 HP per extra metre; the balcony balustrade (1 m) can be jumped, a 9 m drop = 50 HP. Read: GD §6.
- [ ] **4.2** Prop disguise: F on a hovered prop; move (7.5 m/s) and double jump as the prop; health shell by size (30/60/100), break it and the player pops out; after 15 s a noise plus a 2 s position ping to demons, then the 15 s timer restarts; no cooldown, F on another object switches props at once and restarts the timer; works inside and outside. Read: GD §6.
- [ ] **4.3** Door stun: a shut door stuns a demon for 2 s. Read: GD §6.
- [ ] **4.4** Cold: body heat drops outside, then HP drains (2.5 min max); indoors and the campfire warm you. Read: GD §12.
- [ ] **4.5** Classes: Engineer (vents), Mechanic (+20% fix speed), Scientist (sees cursed machines, +25% medkit). Read: GD §6.
- [ ] **4.6** Pool: a water volume in the 1.7 m deep basin; swim at 3 m/s (no sprint, no jump), float, dive in with no fall damage, climb out by the corner steps; demons swim too; splashes (Niagara). Read: GD §6.

**Done when:** each action works in a 3-player session and has its test.

## Phase 5: Demon powers
- [ ] **5.1** Death blow: an area hit that breaks prop shells, pushes them back, deals 25 HP; cooldown 20 s. Read: GD §9.
- [ ] **5.1b** Speed burst (+20% for 1.5 s after Hit, Death blow or Scream) and the Scream power (heard within 30 m, cooldown 20 s). Read: GD §9, §13.
- [ ] **5.2** Shapeshift: look like a player for max 20 s; attacking ends it; cooldown 40 s. Read: GD §9.
- [ ] **5.3** Curse machine: 50% repair speed until the next sub-section, plus one sound; cooldown 30 s. Read: GD §7, §9.
- [ ] **5.4** Crows: 1 charge, refills every 15 s, lowers body heat by 25. Read: GD §9, §12.
- [ ] **5.5** Lights off and curse switch (5 s fix). Read: GD §9, §11.

**Done when:** each power works in a 3-player session and has its test.

## Phase 6: NM, shops, Vault safe room
- [ ] **6.1** NM points: fix 10, rescue 20, kill 15, bring down 5. Shown on the HUD. Read: GD §10.
- [ ] **6.2** Vault safe room: demons cannot harm anyone inside; 30 s limit per visit; 2 s safety after leaving. Read: GD §10.
- [ ] **6.3** Player shop and items: flashlight, medkit, stone thrower, flash camera, vision spell, armour, invisibility pill. Use Gameplay Abilities for timed effects. Read: GD §10.
- [ ] **6.4** Demon shop: speed boost, tracker. Read: GD §10.

**Done when:** a player and a demon can each earn NM, buy every item and use it.

## Phase 7: Systems
- [ ] **7.1** Lights: all off at start; one switch per room in the Electrical shaft; a room stays lit 3 min. Dim but readable in the dark. Read: GD §11, §18.
- [ ] **7.2** Security room: live cameras for every room (Scene Capture 2D → Render Target); a 10 s door lock button. Read: GD §13.
- [ ] **7.3** Discussion room: the projector shows goals and progress; the desk shows players left and where they are. Read: GD §13.
- [ ] **7.4** Cinema: Media Player plays videos from a list; same state for everyone. Read: GD §13.
- [ ] **7.5** Vents: hatches, a pick-exit screen; demons and engineers only, with the host's use limit. Read: GD §13.
- [ ] **7.6** Phone camera: Scene Capture 2D → a small JPEG (about 512 px), sent to the server and kept for the team. Players can project a photo on the Discussion room or Cinema screen. Read: GD §6, §13.

**Done when:** each system works in a 3-player session and has its test.

## Phase 8: Mansion map in Unreal
- [x] **8.1** Mansion layout designed and approved: 2D plans, 3D view, Unreal data (2026-12-21). All doorways double doors (3.2 × 4.2 m). Read: GD §3, `map/README.md`.
- [x] **8.1b** Mansion v5 (2026-12-21): ground floor +1.5 on a plinth with porch and back steps, floors −4 / +1.5 / +9 / +15.5 m, ground rooms 7 m; stairs ≤31° with 0.18–0.20 m risers and wider; square balcony with 8 pillars over the hall; 1.7 m deep pool with steps and a glass lantern; terrace stair towers; curved path and fountain plaza; raised detail and box UVs on every part; hinged doors, vents and switches; `mansion.glb` + `valley.glb`; furniture placeholders in every room (MorphableProp tags). Tests: `map/tests/walk.js`, `sightlines.js`, `export.js`. Read: GD §3, §4, `map/README.md`.
- [ ] **8.2** Curved stairs as spline meshes along the centre lines in `map/map-data.js`, with balustrades. Read: `map/README.md` (Art pass).
- [ ] **8.3** Place the gameplay actors from `map/ue5/layout.json`: machines, vents, light switches, terrace gates (folding, `Fold0`..`Fold3` panels; folded open in the map, shut until the chopper call), reactor core, chopper exit, Vault safe room, player start. Read: `map/README.md`.
- [ ] **8.4** One Level Instance per floor (Basement, Ground, Upper, Terrace), plus Outside and Valley. Read: `map/README.md`.
- [ ] **8.5** Both tunnel portals and the railway on the Landscape (the station and platform sit flat beside the line); the garage stair and ramp cut into it. A Niagara steam plume at each `SteamEmitter` socket in `layout.json`. Read: GD §16.
- [ ] **8.6** Laundry chute: hatch on the balcony, one-way drop to the Boiler room (positions in `map/map-data.js` → `chutes`). Read: GD §3, §13.
- [ ] **8.7** Chain spots: place 9 `BP_ChainSpot` actors (positions in `map/map-data.js` → `chainSpots`). Read: GD §3, §8.
- [ ] **8.8** Doors: a `BP_DoubleDoor` that rotates the `Hinge_` points made by `build_mansion.py` (or snaps into the `doorways` list in `layout.json`); same for vent hatches and light switches. Read: GD §6, `map/README.md`.
- [x] **8.1c** Mansion v5.1 detail pass (2026-12-21): winter exterior (snow, icicles, buttresses, gargoyles, bars, shutters, gatehouse), alcoves under the up flights, stair runners, sconces, cables, rose window, fireplace and room props, the railway and train in the model, `pitch` on meshes, `decals` in `layout.json`. Read: GD §3, §11, §16, §17.
- [x] **8.1d** Mansion v6 (2026-12-21): 96 × 56 m with rounded corners, set-back wings, canted bays and an apse; floors −4.5 / +2 / +10 / +17 (porch +1.2); 22 × 24 m balcony opening with 12 pillars; basement re-planned; pool centred under its lantern; château roof, turrets, clock pavilion; raised helipad with beacons and a detailed chopper; walled grounds with 2 gates, a station, a curved through railway with a passing loop and a steaming locomotive; graveyard rows, tree groves, grass, fire lamps; smoother mountains; more furniture. Tests: `walk.js` (grounds, paintings, switches, pool), `export.js` (wall, station, grass nodes, sockets). Read: GD §3, §4, §16, §17, `map/README.md`.
- [x] **8.1e** Mansion v6.1 (2026-12-22): rooms 1 m taller (−5.5 / +2 / +11 / +19, 50 HP balcony drop); loggias round the upper wings; 12 pillars on the rounded opening's edge; Brewery and Barrel cellar (17 switches); cinema rebuilt (21:9); real windows with curtains (max 3 per room); iron terrace gates; statues, wall art, clocks, clutter inside and out; 14 scattered graves; terrain hole mask (`ue5/terrain_holes.png`). Then: wing rooms' middle side window moved to the middle of the bay (both floors); terrace way cleared (folding gates stand open, props off the stair mouths and the way to the helipad; tested).
- [x] **8.1f** Mansion v6.2 (2026-12-22): château roof garden on the terrace (knot gardens with gazebos, reflecting pool, pergolas, glass winter orangery with the clock front, belvederes over the stair tops, cupolas on the hall turrets, exedra, urns); routes and checks in walk.js. In Unreal: a small Niagara jet at the `FountainEmitter` socket.
- [x] **8.1g** Mansion v6.3 (2026-12-22): gardens in the grounds (formal parterre by the plaza, hedge maze behind the house with a ruined chapel and a well) and the grand ironwork boundary wall (iron railings with gilded tips, urn piers, a yew hedge inside) with an iron overthrow at the main gate; routes and checks in walk.js. In Unreal: the maze hedges and wall as instanced meshes.
- [x] **8.1h** Mansion v6.4 (2026-12-22): Gothic walls, Second Empire windows. In Unreal: granite on `facade`, limestone on `dressing`.
- [x] **8.1i** Mansion v6.5 (2026-12-22): statue sockets, rounded gardens, irregular graveyard, 5 m paths, candles, snow mounds.
- [x] **8.1j** Mansion v6.6 (2026-12-22): the station rebuilt (two platforms, footbridge, booking hall with clock tower, signal box, water tower, goods shed).
- [x] **8.1k** Mansion v6.7 (2026-12-22): walkable station and its rooms, smooth curves, tunnel portals, rugs, forest, stones, campfires, L-shaped electrical shaft.
- [ ] **8.15** Forest foliage: place the `layout.json` `foliage.forest` and `foliage.boulders` spots as instanced foliage with free pine, birch and rock meshes (distance culling, LODs), and hide the `valley.glb` forest placeholders.
- [ ] **8.14** `BP_ArtSocket`: on each `StatueSocket`, place a Fab statue (pivot at its bottom centre), scale it to fit `MaxBounds`, face it, and hide the `SwapPlaceholder`.
- [ ] **8.13** Audio and air: a reverb volume in the Grand Hall and thin fog in the basement (check the cost on the M4 Air). Read: GD §3.
- [ ] **8.12** Fire lamps and beacons: one Point Light per `layout.json` light with `kind: "fire"` (flicker) or `"beacon"` (pulse), no shadows; grass and pines as foliage from `layout.json` → `foliage`. Check the cost on the M4 Air. Read: GD §16, §18.
- [ ] **8.10** Sconces: one small Point Light per `layout.json` light with `kind: "sconce"`, inside its room's `BP_RoomLights`, so it switches with the room. No shadows (cheap on the M4 Air). Read: GD §11.
- [ ] **8.11** Rose window: a light function or projected light so moonlight throws the stained-glass colours onto the balcony; check the cost on the M4 Air. Read: GD §3.
- [x] **8.1l** v6 fix list (2026-12-22): stair wells open, Cinema walls and base without gaps, chain spot on a wall, cellar-style basement, medallions removed, wall register (no overlaps), framed screen, window swap (Cinema outside only), painting placeholders, smooth railway bed with cut and fill, curved path joins. Read: GD §3, §15.
- [ ] **8.16** Paintings: drop free public-domain or CC0 art onto the painting placeholders (`layout.json` → `paintings`; canvases tagged `Painting` + shape, UVs fill 0–1). Log each in `docs/ASSETS.md`. Read: GD §17, §19.
- [ ] **8.9** Furniture dressing: swap the placeholders for free assets (Fab free listings incl. Megascans, Poly Haven, ambientCG; commercial licence only), keep the `MorphableProp` tag on small items, log each in `docs/ASSETS.md`. Read: GD §4, §19.

**Done when:** every route in `map/tests/walk.js` can be walked in Unreal, and all engine tests pass.

## Phase 9: World and sky
- [ ] **9.0** Mansion master material, 2 layers: snow and frost on outdoor faces whose normal Z is over 0.7; damp moss and grime below 1 m world Z. Translucent materials for steam, the projector beam and the stained glass. Read: GD §17.
- [ ] **9.0b** Decals: free CC0 decals (ambientCG, Poly Haven) at the `layout.json` → `decals` spots: drag marks, scorch, puddles, snowy footprints. Log each in `docs/ASSETS.md`. Read: GD §17, §19.
- [ ] **9.1** Landscape material: rock, with snow and ice by height and slope plus random noise (Megascans). Read: GD §16.
- [ ] **9.2** Sky: Sky Atmosphere, Volumetric Clouds, Exponential Height Fog, Sky Light; sun and moon lights, only one casting shadows at a time. Read: GD §16.
- [ ] **9.3** Day–night controller: opposite sun and moon arcs, day length, clear or cloudy blends; matches start at dusk or night. Read: GD §16.
- [ ] **9.4** Railway: swap the greybox track for a spline track along the bed between the two tunnels; dress the station, train and goods yard. Read: GD §16.

**Done when:** a full day–night loop runs at the target fps on the MacBook Air M4 (Low preset).

## Phase 10: Interiors, avatars, demon
- [ ] **10.1** Modular kit: walls, floors, columns, trims in marble, gold, stone and dark wood, on a 50 cm grid. Read: GD §17.
- [ ] **10.2** Props, including the ones players can turn into. Read: GD §6, §17.
- [ ] **10.3** Machine models (one look per room, same use). Read: GD §7.
- [ ] **10.4** Player avatars (free sources) and the avatar creator. Read: GD §2, §19.
- [ ] **10.5** Our own demon model with blades and chains, plus transform, hit, chain and death blow animations. Read: GD §9.
- [ ] **10.6** Chopper and helipad; P1-style hypercar with no brand. Read: GD §19.
- [ ] **10.7** Log every asset in `docs/ASSETS.md`.
- [ ] **10.8** Decayed look: dust sheets over furniture, cracked marble, vines, broken busts and crates. Read: GD §17.

**Done when:** every room is dressed and every asset is logged.

## Phase 11: Lighting and performance
- [ ] **11.1** Presets: Lumen settings per preset; Low uses a cheaper mode without Lumen. Read: GD §18.
- [ ] **11.2** Settings menu: preset, resolution scale, upscaler, frame cap, shadows, GI, reflections, textures, effects, view distance. Saved per player. Read: GD §18.
- [ ] **11.3** Darkness tuning: dim rooms dark but readable on every preset. Read: GD §11, §18.
- [ ] **11.4** Profiling: Nanite, streaming and HLOD for distant mountains, texture memory.
- [ ] **11.5** Size check: the packaged game is under 15 GB.

**Done when:** 60 fps or more on the MacBook Air M4 (Medium) and 120 fps on M4 Pro/Max (High).

## Phase 12: Polish and ship
- [ ] **12.1** Audio: footsteps, ambience, machine sounds, skill-check miss, demon, crows, chains, chopper.
- [ ] **12.2** Menus, HUD (health, heat, timer, NM, machine progress), tutorial.
- [ ] **12.3** Playtests with real groups. Tune every [tune] number in the GD.
- [ ] **12.4** Mac app: package, ad-hoc sign (free), and add a short "how to open" note. Read: GD §14.
- [ ] **12.5** Release for free on itch.io or as a direct download.
