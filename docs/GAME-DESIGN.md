# NotMe: game design

The living design doc. Each section stands alone, so a task can point to one section.
- **Change an idea:** edit its section, then add a line to the **Change log** at the end.
- **Status tags:** **[done]** built, **[map]** in the layout only, **[todo]** not started, **[decide]** still open, **[tune]** a starting number, to change after playtests.
- **Build tasks:** see `docs/BUILD-PLAN.md`. To start one, say `Do task X.Y`.

---

## 1. The game in one look
- **What:** a **third-person (TPP)** 3D horror survival game for 4–15 players, in the same genre as Propnight.
  - **Camera:** behind and above the player's shoulder, **80° horizontal FOV**, spring arm about **3.4 m** [tune]. The player sees their own avatar (and their prop disguise). The camera pulls in when a wall is behind it.
  - Players fix machines, start a reactor, call a chopper and escape.
  - One or more **demons** hunt them.
  - Players can hide by turning into props.
- **Original:** our own design. No copied characters, art, names, maps or music from any other game.
- **Setting:** a dark mansion in a cold, snowy mountain valley. The whole game feels dark.
- **Engine:** Unreal Engine 5.9.
- **Multiplayer:**
  - One player hosts (a listen server).
  - Players connect through Epic Online Services (free). No paid servers.
- **Cost: $0.** Every tool, asset, service and step must be free (§14).
- **Targets:**
  - MacBooks with M4 or newer.
  - At least 60 fps on every M4 Mac, including the Air (Medium preset).
  - 120 fps on M4 Pro/Max.
  - Game size under 15 GB.

## 2. Lobby and host settings  [todo]
- **Sessions:** the host creates a session and makes it **public** or **private**.
- **Lobby:** players wait on the front porch until enough players have joined (§5).
- **Leaving:** a player who leaves mid-match counts as dead.

| Setting | Set by | Rule |
|---------|--------|------|
| Number of demons | Host | 1–3 [tune] |
| Max players | Host | 4–15 [tune] |
| Public or private | Host | |
| Who becomes a demon | Host | The host picks the players, or leaves it random |
| Vent uses per match | Host | One number for demons and one for engineers (§13) |
| Avatar | Each player | Pick a ready avatar or create one. [decide] how much can be customised |
| Class | Each player | Engineer, Mechanic or Scientist (§6) |
| Speed | **Nobody** | Fixed in the game (§6, §9) |

## 3. Map  [done in 2D/3D, greybox next]
- **Source:** `map/map-data.js`. The full guide, with every room size, route and Unreal step, is `map/README.md`.
  - Run after any change: `node map/build.js && node map/tests/walk.js && node map/tests/sightlines.js && node map/tests/export.js`.
  - Outputs: plans `map/out/plan-*.png`, models `map/out/mansion.glb` (mansion and grounds) and `map/out/valley.glb` (mountains, kept apart so Unreal can cull them indoors), Unreal data `map/ue5/layout.json`, heightmap `map/ue5/terrain_heightmap.png`.
  - **Every part has raised detail and UVs:** walls, ceilings, columns, doors, stairs, furniture and the façade are built from real boxes, disks and cones (plinths, mouldings, frames, coffers), and every face gets box-projected UVs in metres, so textures tile without stretching. Door leaves, vent hatches and light switches are separate parts pivoted at their hinge.
- **The mansion:** wide and symmetric, facing south, 96 × 56 m, from the user's "Mountain Mansion" blueprint (`map/reference/`). The Grand Hall runs the full 56 m with a polygonal apse at the back; the wings sit 3 m back and have rounded corners and canted bays.
- **Levels:** yard 0, basement −5.5 m, ground **+2 m** (on a stone plinth), upper +11 m, terrace (roof) +19 m.
- **Tall rooms:** ground rooms 8.5 m high, upper rooms 7.5 m, basement 7 m. The Grand Hall is open about 16.5 m up through the balcony opening. Plenty of room for the third-person camera; the chandelier (three tiers, widest at the bottom) hangs 6 m above the hall floor.
- **Raised porch:** the porch is at +1.2 m: 6 wide steps up from the yard, then 4 threshold steps up to the front door (+2). The back door has 10 steps down to the yard.
- **Stairs:** at most 31°, risers 0.18–0.20 m. Down stairs 3.6 m wide, up flights 4 m, terrace stairs 4.5 m (in solid stair towers, no windows beside them).
- **Balcony:** the upper hall is a balcony round a 22 × 24 m opening (rounded corners) over the Grand Hall, with 12 pillars on its edge and a waist-high balustrade players can jump over (a 9 m drop).
- **Façade (v6.4):** Gothic Revival walls (0.5 m granite skin, buttresses, niches, parapet) with Second Empire windows (2.2–2.6 m wide, deep).
- **Grounds (v6.5):** 5 m loop and near-house paths; rounded gardens and maze; an irregular graveyard; snow mounds up to 0.6 m off the paths; 61 candle spots. Statues sit on sockets so Fab statues can replace them.
- **Loggias:** an open stone arcade (3.5 m walkway) runs round each upper wing; players can loop round a wing and look out over the grounds.
- **Windows:** at most 3 per room, real openings with glass and curtains. Wing rooms: **1 on the outer west/east wall, 2 on the north/south side, one each side of the bay** (both floors; where a flank is too short, that one sits in the bay). The Cinema's windows are **outside only** (it stays dark); so are the Discussion room's side window behind the projector screen and the Security room's loggia window behind its camera wall.
- **Basement walls:** cellar style in the basement hall, passages, Brewery and Barrel cellar (stone wainscot, brick pilasters and arches, a top band, old paintings, statues); the Reactor hall, Boiler room, Garage and Electrical shaft stay industrial (pipes, panels, gauges).
- **Wall items never overlap:** paintings, clocks, wall art, sconces, pilasters, screens, windows and door zones each take their own clear piece of wall.
- **Terrace way:** nothing blocks the terrace stairs or the way to the helipad; the folding gates stand folded open.
- **Roof garden (terrace):** knot gardens with glass gazebos, a reflecting pool, pergolas, a glass winter orangery (a sheltered spot with small props to hide as), belvederes over the stair tops, cupolas on the hall turrets. Hedges are low (0.9 m): cover, not walls.
- **Pool:** an 18 × 12 m basin centred in the room, water 1.7 m deep (head height), steps at both short ends. The glass lantern in the roof is the basin plus a 2 m border. The basin sits over the Cinema's tall ceiling, not over the hall.
- **Double doors everywhere:** every doorway is a double door, 3.2 m wide and 4.2 m tall (the garage's yard-stair door is 2.8 m). The two leaves stand open against the wall or swing into the room.
- **Routes:**
  - The front porch is the lobby.
  - About 14 m inside the front door, two curved stairs go down (one each side) to the basement hall.
  - Beside the balcony opening, two curved flights (4 m wide) go up and curve back to the balcony. A red runner with brass rods runs up every indoor stair.
  - **Under-stair alcoves:** under the high part of each up flight, arched openings lead into walk-in alcoves (chests, wine racks, a clock): places to hide as a prop.
  - **Cables to follow:** conduits and black cables run along the top of the walls from the Electrical shaft to the reactor, the basement machines and up into the hall to its machines. Players can follow them.
  - **Rose window:** a round stained-glass window, about 4 m across, in the apse behind the balcony (centre about +14 m).
  - Each wing has two rooms with a 5 m wide passage between them. Every room has 2 doors.
  - Terrace stairs 1 and 2 start in the upper passages and rise in towers at the inner ends of Security and the Lounge, each with a folding iron gate. In the map the gates stand folded open and nothing blocks the stairs or the way to the helipad; in the game they stay shut until the chopper call (§ endgame).
  - **Laundry chute:** a one-way drop from a hatch on the balcony down to the basement Boiler room. A risky escape when chased.
  - **Chain spots (9):** Grand Hall, west and east passages, basement hall, Garage, the balcony, upper west and east passages, and outside on the graveyard fence. None on the terrace (§8).
  - Ways out: front porch steps, back steps (north), garage stair to the yard. The garage ramp's shutter is half closed.
- **Rules:**
  - Planned shapes with rounded corners.
  - Each room is entered only by its own doors.
  - No end-to-end sightlines between the tested room pairs.
  - Nothing floats.
  - Open areas get only a low edge.

## 4. Rooms
| Room | Level | What is in it | Machine |
|------|-------|---------------|---------|
| Grand Hall | Ground | Front door, curved stairs down and up, open to the balcony, chandelier, twin fireplaces, red runner, benches, tall portraits, urns with palms | Yes |
| Cinema | Basement to ground | Seats step down 7.5 m to a 21:9 screen (16.8 × 7.2 m) in a gold arch; aisle lights, posters, ferns; one door on each level | Yes |
| Discussion room | Ground | Projector wall (goals, progress), oval table with 12 chairs, bookshelves, map table, globe, drinks trolley, desk (players left and where) | Yes |
| Vault | Ground | Round vault door, player shop, demon shop, deposit boxes, gold bars, crates; safe room; no plants or paintings | Yes |
| Kitchen | Ground | Island with a hanging pot rack, stove with copper hood, counters, dining table in the bay, bread oven, pots, pans, sacks, barrels, herbs | No |
| Porch | Ground (+1.2) | Lobby: benches, lanterns, urns, coat stand | No |
| Upper hall (balcony) | Upper | Balcony round the void, pillars, balustrade, sofas, console tables, grandfather clocks, painting rows | No |
| Gallery room | Upper | Busts on pedestals, glass cases, a salon wall of paintings, above the front door | No |
| Pool | Upper | 1.7 m deep pool with steps, loungers, towel racks, palms; glass lantern | Yes |
| Security room | Upper | Camera wall and CRT banks, two L-shaped desks with monitors, server racks, blueprint boards, radios, reel machines, door-lock button | Yes |
| Comms room | Upper | Call the chopper here; radio wall in the bay, desk with transceivers, antenna rack, chart table | Yes |
| Lounge | Upper | Chesterfields, fireplace, tall bookshelves with a ladder, armchairs, a piano, a chess table in the bay, lamps (above the Kitchen) | No |
| Garage | Basement | P1-style hypercar (no brand) and a second car, tyre rack, tool carts, boxes; two exits; half-closed shutter | Yes |
| Electrical shaft | Basement | An L (v6.7). One light switch per room (17) on the west wall; breakers and a transformer on the north wall; cable trays | Yes |
| Nuclear reactor hall | Basement | Reactor core (final mission), workbench, tool chest, drums, hard hats | No |
| Boiler room | Basement | Tanks, furnace, drums | No |
| Brewery | Basement | Copper kettles, mash tun, fermenting vats, bottling bench, sacks, shelves of bottles | No |
| Barrel cellar | Basement | Cask racks two tiers high, bottle shelves, tasting table | No |
| Terrace | Roof | Raised octagonal helipad (beacons, windsock) and a detailed chopper, in a château roof garden: knot gardens with gazebos, a reflecting pool, pergolas, a glass winter orangery with the clock on its front, belvederes over the stair tops | No |
| Outside | Grounds | Power box near the west path | Yes |

- **Machines:** 10 in total (9 rooms and outside). [decide] Should any "No" room get one?
- **Furniture:** big pieces (sofas, tables, shelves, beds) are static cover. Small items stand in **clusters of 3–5** and are tagged `MorphableProp`. Paintings hang at 1.6–2.2 m and count as props. The map places placeholders; Unreal swaps in free assets.
- **Hypercar:** a free original model in the P1 style (CC0 or a free Fab asset). No real brand name or logo, because a carmaker's licence costs money.

## 5. Match flow  [todo]
1. **Lobby:** players gather on the front porch. They wait until enough players have joined.
2. **Enter:** the doors open and everyone walks into the mansion. The lights are off (§11).
3. **Sting:** about **15 s** later, the chosen players are stung by something. They turn into demons.
   - The transform animation goes from their avatar to the demon form.
   - Until the sting, nobody knows who the demons are (§13, Privacy).
4. **Timer:** it starts when the demons transform.
   - It starts at **6 min**.
   - Each fixed machine adds **+1 min**.
   - If it reaches 0 before 6 machines are fixed, the match ends and the **demons win**.
5. **Fix:** players fix machines (§7). There are 10 machines, one per room. Fixing any **6 of 10** unlocks the final mission.
6. **Reactor:** players go to the Electrical shaft and start the nuclear reactor.
7. **Call:** players go to the Comms room and call the chopper. This opens the doors to the terrace. There are 2 separate entrances, so a demon cannot block both.
8. **Escape:** a player who boards the chopper on the helipad is safe. Their match is over, and they spectate the others.
9. **Escape countdown:** once 6 machines are fixed, the main timer **pauses** and a **2-minute** "chopper fuel" countdown starts [tune]. Survivors must start the reactor, call the chopper and board it before it hits 0. Anyone not on board when it ends is lost, so nobody can hold the game hostage.
10. **End:** the match ends when every player has escaped or died, or when a timer runs out.

## 6. Player role  [todo]
- **Goal:** survive. Fix machines, start the reactor, call the chopper and escape.
- **Health:** max **100 HP**. Armour adds a **+50** shield (§10).
- **Speed (fixed per form):** walk **4.5 m/s**, sprint **6.5 m/s**; as a prop **7.5 m/s**, just faster than a demon [tune]. Nobody can change them.
- **View:** third person (§1). Demons also play in third person.
- **Jump:** from anywhere, for example off the roof terrace's edge, or over the balcony balustrade into the Grand Hall.
  - A high drop costs health. No damage up to 4 m, then **10 HP per extra metre** [tune]. The balcony drop is 9 m: **50 HP**.
- **Prop disguise:**
  - Hover over an object (bucket, vase, flask, machine part…) and press **F** to turn into it. Press **F** again to turn back.
  - **Move as the prop:** a prop can move anywhere the player wants, and can **double jump**. It moves at **7.5 m/s**, faster than a demon (7.0).
  - **Prop health (a shell):** small props **30 HP**, medium **60**, big **100** (never more than 100) [tune].
    - Hits damage the prop first.
    - If the prop breaks, the player pops out with their own HP unchanged.
  - **No time limit, but staying hidden gets risky:** after **15 s** as a prop, the prop makes a noise and demons see its position for 2 s. Then the timer starts again: another noise 15 s later, and so on [tune].
  - **No cooldown:** a player can turn back and hide again at once, and can switch **straight from one prop to another** (hover a new object, press F). **Switching resets the 15 s noise timer**, whether to a new prop or back to the old one.
  - Works **inside and outside**: there are small props outside too (benches, barrels, carts, pots, lanterns, wood piles). The cold still applies outside (§12).
  - Small props stand in **clusters of 3–5** (pots, crates, books, chairs), so one more fits in. Paintings on walls are props too.
- **Door stun:** slam a double door shut in a demon's face, or as it comes through. The demon is stunned for 2 s [tune].
- **Swim:** swim, dive in and float in the Pool (1.7 m deep). Swimming is **3 m/s**, with no sprint and no jump [tune]. Dropping into the pool causes no fall damage. Demons swim too.
- **Phone camera:** take photos, for example to catch a demon that is shapeshifted. The team keeps the photos.
  - **Show your evidence:** project a photo onto the Discussion room screen or the Cinema's 21:9 screen, so everyone near it sees who looked suspicious.
- **Classes:** picked in the lobby. More classes come later.

| Class | Perk |
|-------|------|
| Engineer | Can use vents, up to the host's limit (§13) |
| Mechanic | Fixes machines 20% faster [tune] |
| Scientist | Sees cursed machines. Medkits heal 25% more [tune] |

## 7. Machines and fixing  [todo]
- **10 machines.** Each room has one machine at a fixed spot. The terrace has none.
  - All 10 are on in every match.
  - Every player sees the same machines and the same progress.
- **Fix:** stand at a machine and **keep E pressed**. Letting go stops fixing; progress stays. **Space** hits the checks.
- **Fix time:**
  - Alone: **60 s**.
  - Up to **3 players** can fix one machine together: 2 players **50 s** [tune], 3 players **40 s**.
- **Progress bar:**
  - The bar has sub-sections.
  - A player can walk away (for example, when a demon comes) and continue later from the same point.
- **Space-bar check:**
  - At random moments a pop-up marks a zone on the bar. Press **Space** while it is in the zone.
  - **Hit:** no sound. Keep fixing.
  - **Miss:** the machine makes a loud sound. The player is highlighted to demons for **2 s**.
- **Curse:** a demon can curse a machine (§9).
  - Repair runs at 50% speed until the next sub-section [tune].
  - The machine makes one sound.
- **Reward:** each player who helped fix a machine gets **10 NM** (§10).

## 8. Downed, carried and chained  [todo]
- **Hit:** a demon hit deals **50 HP** [tune]. At 0 HP the player is **downed**.
- **Downed:**
  - The player falls but can still **crawl** slowly (about 1.5 m/s [tune]).
  - **Bleed-out:** with no help, they die after **60 s**.
  - **Help up:** a teammate holds **E** for 5 s [tune]. The player is back with 50 HP; the helper gets **10 NM**.
- **Get up alone:** mash **Space 30 times** fast [tune]. The player stands up with 50 HP.
- **Carried:**
  - A demon picks up a downed player and carries them to a **chain spot**.
  - **Break free:** mash **Space 60 times** fast [tune]; slowing down loses progress. The demon drops the player and is **stunned for 2 s**. The player gets up and runs.
- **Two self-escapes per match:** getting up alone and breaking free both count.
  - After 2, the next time this player hits 0 HP they **die at once**: no downed state.
- **Chain spots:** **9 fixed places** in halls, passages, rooms and outside, never on the terrace (§3).
- **Chained:**
  - The demon chains the player to the wall at a chain spot. They cannot move.
  - The animation plays only for the demon and the victim. Everyone else sees only the chained player.
  - **Rescue:** another player holds **E** for 5 s [tune]. The rescued player comes back with 50 HP, and the rescuer gets **20 NM**.
  - **One chain only:** a player who was freed from a chain dies at once if chained again.
- **Death:**
  - Chained with no rescue within **20 s**, a bleed-out, or a third downing: the player dies.
  - The body turns dark and stays where it fell or hung for the rest of the match.
  - A dead player spectates the others.
- **Ghost actions** (dead and escaped players):
  - **Flicker** a room's lights, or **haunt** a prop to make a small noise. Use them to help survivors, or to prank them.
  - Once every **20 s** [tune]. Ghosts cannot hurt, block or reveal roles.
  - Ghosts talk only with other ghosts (§13, Voice).

## 9. Demon role  [todo]
- **Goal:** catch and kill players, or run the timer out (§5).
- **Transform:** the avatar turns into our own demon design: blades and chains, made by us. No copy of another game's character.
- **Speed (fixed):** **7.0 m/s** [tune], a little faster than a sprinting player, a little slower than a prop.
- **Speed burst:** after a **Hit**, a **Death blow** or a **Scream**, the demon is **20% faster for 1.5 s** [tune].
- **Powers:**

| Power | What it does | Limit |
|-------|--------------|-------|
| Hit | 50 HP to a player (§8) | |
| Pick up and carry | Carry a downed player to a chain spot. They can break free (§8) | |
| Chain | Chain a carried player at a chain spot (§8) | Only at the 9 chain spots |
| Death blow | Area hit: breaks prop shells (players pop out), pushes them back, deals 25 HP | Cooldown 20 s [tune] |
| Scream | A loud roar heard nearby. Gives the speed burst | Cooldown 20 s [tune] |
| Shapeshift | Look like one of the players | Max **20 s**. Attacking ends it at once. Cooldown 40 s [tune] |
| Curse machine | Slower repair and one sound (§7) | Cooldown 30 s [tune] |
| Lights off | Switch a room's lights off at its switch (§11) | |
| Curse switch | That room's switch needs a 5 s fix before it works again [tune] | |
| Crows | Thrown at a player: lowers their body heat by 25 (§12) [tune] | Default power, not sold. **1 charge, refills every 15 s** |
| Vents | Move between vent hatches (§13) | Host's limit per match |

- **Earning NM:** **15** per kill, **5** per player downed (§10).

## 10. NM points and shops  [todo]
- **NM ("NotMe points"):** earned during the match and spent in the shops.

| Action | NM |
|--------|----|
| Fix a machine (each helper) | 10 |
| Rescue a chained player | 20 |
| Help a downed player up | 10 |
| Demon kills a player | 15 |
| Demon downs a player | 5 |

- **The Vault is both shops and a safe room:**
  - Players and demons both shop there.
  - Demons cannot harm anyone inside.
  - A player is safe for up to **30 s** per visit, and for **2 s** after leaving. Then they are back to normal.
  - [decide] What happens after 30 s inside: pushed out, or just no longer protected?
- **Player shop** (prices [tune]):

| Item | Effect | NM |
|------|--------|----|
| Flashlight | A light cone; battery runs out | 10 |
| Medkit | +50 HP, up to max | 15 |
| Stone thrower | 3 stones. A hit roots a demon in place for 2 s | 15 |
| Flash camera | 2 flashes. Blinds a demon for 2 s | 20 |
| Vision spell | See clearly in the dark for 10 s | 20 |
| Armour | +50 HP shield | 25 |
| Invisibility pill | Invisible for 10 s | 30 |

- **Demon shop** (prices [tune]):

| Item | Effect | NM |
|------|--------|----|
| Speed boost | +15% speed for 10 s | 15 |
| Tracker | Shows one player for 6 s, even if they are a prop | 20 |

## 11. Lights and darkness  [todo]
- **Start:** every light is off.
- **Sconces:** iron candle sconces on the hall pilasters and every 4.5 m in the passages, the balcony and the gallery. They light and go dark **with their room's switch**; they never stay on by themselves.
- **Switches:** the Electrical shaft has **one switch per room**.
  - A switch lights its room for **3 min**. Then the room goes dark again.
  - Switch it again to relight.
- **Demons:** can switch a room off early and curse its switch (§9).
- **Power:** the nuclear reactor powers the building: lights, comms and security.
- **Seeing in the dark:**
  - Dark is still playable: players see dimly.
  - More light means seeing farther and more clearly.
  - Light comes from room lights, the flashlight and the vision spell.

## 12. Cold outside  [todo]
- **Rule:** outside, players lose body heat. They can last **at most 2.5 min** outside before their health is gone.
  - Body heat drops from 100 to 0 in **60 s** [tune].
  - At 0 heat, HP drains from 100 to 0 in **90 s** [tune].
- **Warming up:** being indoors, or standing near a campfire (8 on the map), restores body heat.
- **Crows:** a demon's crows lower body heat (§9).

## 13. Systems  [todo]
- **Security room:**
  - Live cameras show every room.
  - A button locks a room's door from there for 10 s [tune].
- **Discussion room:**
  - A wall projector shows the exit plan, what still needs doing, and the progress.
  - A desk shows how many players are left and where they are.
- **Cinema:**
  - The screen plays videos from a list in the game's assets.
  - Every player sees the same video.
  - We need the rights to each video (§19).
- **Vents:**
  - Hidden hatches link a few rooms. Hop in, pick an exit and come out there.
  - Only **demons** and **engineers** can use them, up to the host's limit per match.
- **Proximity voice chat:**
  - Voices are spatial: they come from where the speaker stands and fade with distance (silent beyond about 30 m [tune]).
  - Big rooms echo: the Grand Hall has strong reverb.
  - A teammate who suddenly turns into a vase or a demon is heard up close, which makes for panic and comedy.
  - **Kills and chains are heard by everyone**, at any distance: a scream and a chain sound.
  - A demon's **Scream** is heard by everyone nearby (about 30 m) [tune].
  - Ghosts (dead or escaped) talk only with other ghosts.
  - Free: Epic Online Services voice, with each player's volume set by distance, plus Unreal reverb in the Grand Hall.
- **Laundry chute:** a hatch on the balcony drops you straight to the Boiler room. One way only.
- **Privacy:**
  - The server runs every game rule.
  - Each client sees only what it is allowed to see.
  - Roles stay private. The host knows the demons only if the host picked them.
  - Kill and chain animations play only on the screens of the people involved.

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
| Layout checks | [done], in `build.js` and `walk.js` | No overlaps; doors on walls; rooms open only onto the hall or a lobby; every space reachable; 10 machines; 2 terrace entrances; cinema has a door on each level and none on the screen wall; stairs ≤ 51%; nothing floats |
| `walk.js` | [done] | A simulated player walks every route: both curved flights up, both stairs down, terrace stairs, cinema, garage exits, passages, rooms. The garage shutter must block. |
| `sightlines.js` | [done] | No clear line of sight between room pairs that must not see each other |

**Gameplay tests** (Unreal Automation and Functional Tests, in `unreal/Tests/`)

| Test | Checks |
|------|--------|
| Timer | Starts at 6:00 when the demons transform; +1:00 per fixed machine; demons win at 0 with under 6 machines fixed |
| Fixing | Fixing runs only while E is held; 60 / 50 / 40 s for 1 / 2 / 3 fixers; a 4th player cannot join; progress stays after letting go |
| Space-bar check | A miss makes a sound and highlights the player to demons for 2 s; a hit does neither |
| Downed | At 0 HP a player crawls; dies after 60 s alone; a 5 s help-up gives 50 HP |
| Get up alone | 30 fast Space presses stand the player up |
| Break free | 60 fast Space presses while carried drop the player; the demon is stunned 2 s |
| Two self-escapes | After 2 get-ups or break-frees, the next 0 HP kills at once |
| Chain | Only at the 9 chain spots; dies after 20 s; a 5 s rescue gives 50 HP; a second chain kills at once |
| Endgame | 6 machines → reactor → comms → both terrace doors open → boarding ends that player's match |
| Prop disguise | F starts and ends it; no cooldown, and F on another object switches props at once; works outside too; the prop can move and double jump; after 15 s it makes a noise and shows its position to demons, then the 15 s timer restarts; switching props (new or old) restarts it too |
| Fall damage | No damage up to 4 m; 10 HP per extra metre |
| Double doors | Every doorway is a double door; the open leaves never block a route |
| Prop speed | A prop moves at 7.5 m/s, faster than a demon |
| Prop health | Small 30, medium 60, big 100 HP; hits break the shell first; the player pops out with their own HP |
| Demon burst | Hit, Death blow or Scream gives +20% speed for 1.5 s |
| Scream | Heard by players within about 30 m; cooldown 20 s |
| Lights | Off at start; a switch lights one room for 3 min (its sconces too); a demon can switch it off and curse it |
| Alcoves | A player can walk into the alcoves under both up flights and hide as a prop there |
| Cold | Outside, a full-health player dies in 2.5 min at most; indoors and the campfire warm them |
| Vault | Demons cannot harm anyone inside; 30 s limit; 2 s safety after leaving |
| NM and shops | Points match the table in §10; buying takes the right price; crows refill every 15 s |
| Vents | Only demons and engineers can use them, up to the host's limit |
| Escape countdown | After 6 machines the main timer pauses and a 2-minute countdown starts; anyone not on the chopper at 0 is lost |
| Voice | Voices fade with distance and echo in the Grand Hall; kill and chain sounds reach every player; ghosts only hear ghosts |
| Ghost actions | Dead and escaped players can flicker lights or haunt props once every 20 s; they cannot hurt or block anyone |
| Photo evidence | A photo projected in the Discussion room or Cinema shows on that screen for every player |
| Laundry chute | The hatch drops a player from the balcony to the Boiler room; it cannot be climbed back up |
| Balcony jump | A player can jump the 1 m balustrade; the 9 m drop costs 50 HP |
| Swim | In the pool a player swims at 3 m/s, cannot sprint or jump, and takes no damage dropping in; the corner steps lead in and out |

**Engine tests** (Automation tests and editor Python scripts in `unreal/Tests/`)

| Test | Checks |
|------|--------|
| **Camera clipping** | The third-person camera never goes inside or behind a wall, floor or ceiling; it pulls in towards the player instead. |
| **Wall clipping** | A test pawn sweeps its capsule hard into every wall, corner, door frame and railing, and tries to run through. Fails if it ends up inside or behind a wall. |
| **Fall-through** | The pawn walks the nav mesh over every floor, stair and ramp. Fails if it drops below the floor. |
| **Collision present** | Every static mesh in the level has collision set up (no meshes without a collision shape). |
| **Textures and materials** | Every mesh slot has a real material: no empty slots, no default grey or checker material, no missing textures. Texture sizes stay within budget (2K default, 4K only for hero assets). |
| **Screenshot compare** | Fixed cameras in each room take screenshots and compare them with approved ones. Catches stretched, flickering or wrongly applied textures. |
| **Map Check** | Unreal's Map Check reports no errors or warnings. |
| **Multiplayer** | 3 clients play a short scripted match. Roles stay private; machines, timer, chains, deaths and escapes stay in sync. |
| **Speed** | A camera flies a fixed path. Fails if the frame time goes over budget (16.6 ms on MacBook Air M4, Medium). |

**Map tests** (`map/tests/`, run after every map change)

| Test | Checks |
|------|--------|
| Walk routes | A simulated player walks every route: porch steps, back steps, all stairs, round the balcony, into and out of the pool |
| Stairs | Every flight is at most 31° with 0.18–0.20 m risers |
| Balcony | The balustrade can be jumped; the drop lands in the hall (50 HP); the opening is 22 × 24 m; the chandelier stays up, widest tier lowest; 12 pillars on the opening's edge, the balustrade stops at each |
| Clear passages | The 5 m passages keep 3.9 m clear, with no pillars or pilasters in them |
| Windows | Every window sits in a room wall; at most 3 per room |
| v6.1 details | Wing rooms have 1 window on the side wall and 2 front/back (Cinema outside only); nothing blocks the way from either upper passage up the terrace stair to the helipad; loggia loops walkable; Brewery and Barrel cellar reachable; 17 switches; terrace steps inside their walls; 21:9 cinema screen; about 14 scattered graves; no ground through the basement; interior parts on their own level |
| v6 fix list | The Cinema's stepped floor covers the whole room; no ceiling or beam over a stair well; every chain spot has a wall behind; no wall items overlap; no gaps in the outer wall behind the stone base; wing rooms have 1 side + 2 front/back windows; painting canvases have 0–1 UVs and are listed; track grade ≤ 2%, pieces meet, ground under the bed; curved path joins |
| Roof garden and grounds (v6.2–v6.3) | The roof garden is complete (gazebos, pool, pergolas, orangery with 2 doorways, belvederes, cupolas, urns) and nothing in it floats; the boundary railings reach 3.9 m everywhere with gilded tips, urn piers and a yew hedge; the main gate has its overthrow and two iron gates; the parterres and the maze are in place, pine-free, with props in the maze |
| Façade (v6.4) | Granite skin 0.5 m and never inside a room; wide, deep windows; buttresses, pinnacles, niche statues; a parapet on every cornice; no "+" crosses; no beige wall outside; west and east walls mirror |
| Grounds and sockets (v6.5) | Statue sockets with sizes; graveyard and maze without sharp corners; path widths 5 m / 3 m; 60+ candles, none on stairs; mounds ≤ 0.6 m and about 12°, flat on paths and under outside parts; one GLB node per socket |
| Part checks (export.js) | Nothing glows, clear glass, no valley canopies or low branches, soft cables; no water, fire, flame or steam parts (effect spots instead), no icicle at body height, tree canopies without collision, no snow inside a room, no grass meshes or grass spots in the house, chains above their floors, no buttress hanging over a sunken stair (corbelled ones allowed), every statue socket on its pedestal |
| v6.7 | Station walks (ramp, jump, footbridge, every station room); rugs ≥ 85% (60% beside stairs), never on stairs or wells; track turns ≤ 5°; hills over both tunnel mouths, cutting at bed level; forest trunks on the ground, off the wall and railway; 5 stone sizes, none on a path; 8 campfires; the shaft is an L with all switches on the board |
| Station (v6.6) | Platforms clear of the tracks; footbridge 4.7 m over the rails, steps 0.196 m and under 31°; siding clear of platforms and ramps; buildings off ramps and track beds; nothing at platform height off a platform |
| Sightlines | No clear line between the tested room pairs |
| Export | Every GLB primitive has UVs; doors, vents and switches are their own nodes at the hinge; the valley is in its own file; layout.json lists doorways and morphable props |
| Detail pass | Tilted parts export the right way (icicles hang tip-down); the track and train are in mansion.glb; layout.json has sconce lights and decal spots; cables cross walls only at openings; alcoves have at least 2.4 m headroom |

- **How to run:**
  - Map tests: `node map/build.js && node map/tests/walk.js && node map/tests/sightlines.js && node map/tests/export.js`.
  - Unreal tests: Session Frontend > Automation in the editor, or headless with `UnrealEditor-Cmd` and `-ExecCmds="Automation RunTests NotMe"`.
- **Bugs:** any glitch found by hand gets a new test, so it can't come back.

## 16. World and scenery  [todo]
- **Outside is walkable**, but it is cold (§12).
- **Sky:**
  - Weather is cloudy or clear.
  - A full day–night cycle.
  - The sun and the moon move on real paths: the sun rises east and sets west, the moon is opposite.
  - Matches start at dusk or night, to keep the game dark [tune].
- **Grounds** (flat, walled):
  - A boundary wall on a curved, irregular line: grand iron railings 3.9 m high with gilded tips, urn-topped stone piers and a yew hedge inside. Only two openings: the main gate (urn piers and an iron overthrow with a gilt crest) and the east gate to the station.
  - Gardens: a formal parterre either side of the fountain plaza (low box: cover, not walls) and a hedge maze behind the house (yew 2.6 m: no seeing over, two entrances so a demon cannot trap a survivor, a ruined chapel and a well in the middle).
  - A round stone plaza in front with a tiered fountain, a short drive up to the porch steps, and the gate road.
  - A low iron railing round the house; 8 campfires (the main one to the west); stones from small to heavy; a graveyard to the south-east (about 14 graves scattered round a withered oak, a mausoleum, its own iron fence); a garden shed.
  - Snowy pines in groves (clear of the house, paths, walls and rails), grass tufts over the lawns and the valley, and an irregular curved stone path round the mansion, lined with lamps, benches and statues.
  - Fire lamps (iron posts and wall torches) at every outside door, the porch, round the plaza, at both gates, on wall piers, at the graveyard gate and along the platform.
- **Valley:** snowy, about 350 m across, rolling gently beyond the grounds. Low hills close by (8–30 m), with dark forest patches.
- **Mountains:**
  - Ranges in every direction, taller the further away (up to about 530 m), with broad rounded ridges (no needle peaks).
  - The high far ranges are icy, mid ones have patchy snow, and slopes are rock and snow.
  - One big icy peak about 1 km to the north-east.
  - The terrace sees over the near hills to the ranges.
- **Railway:** a curved through line (curves of 150 m radius or more) out of a stone tunnel in the north-east, past the station with a passing loop, into a second tunnel in the south-east. Ballast, sleepers along the curve, spikes, two semaphore signals.
- **Station** (outside the wall, by the east gate; v6.6): a booking hall with a clock tower and two half-timbered wings; a raised concourse under a glazed canopy; platform 1 (the train stands here) and platform 2 with a shelter; a covered footbridge and a barrow crossing; a signal box, lamp room, water tower and crane, coal stage; a goods siding with a stone goods shed and two wagons; gas lamps. The steam train (locomotive, tender, 3 coaches) stands at platform 1.
- **Main gate:** where the gate road meets the boundary wall: urn piers 1.6 × 5.6 m, a scrolled iron overthrow with a gilt crest, iron gates standing open, lanterns.

## 17. Look and style  [todo]
- **Theme:** a dark, grand gothic mansion (see `map/reference/0-exterior.png`).
  - Outside (v6.4): Gothic Revival walls (dark granite skin, battered plinth, quoins, buttresses with pinnacles, niches with statues, a corbel table and plain parapet) with Second Empire windows (deep, pedimented, with balconettes), a gothic château roof (slate mansards with dormers, a glass lantern over the pool, round turrets on the corners, cone roofs on the wings and domed cupolas on the hall, a roof garden with a glass orangery and the clock front), chimneys, and a pillared portal with a pediment over the porch steps.
  - Winter: snow caps on roofs, sills, ledges, cornices and tower bands; icicles under the porch eaves, the station canopy, the gargoyles and the tower cornices; stepped buttresses between the ground-floor windows; 8 gargoyle spouts; iron bars on the basement windows; half-open shutters on the side windows.
  - In Unreal: a master material adds snow and frost on upward faces outdoors and damp moss and grime near the ground; free CC0 decals add drag marks to the chains, scorch marks, pool puddles and snowy footprints (spots in `layout.json` → `decals`).
  - Materials: marble, gold, stone and dark wood.
  - Props: rugs, chandeliers, lamps, curtains, pots and urns, vases, buckets, flasks, grand furniture. Many props must be ones players can turn into (§6).
- **Mood:** dark and scary. Most light comes from room lights (when on), flashlights and the campfire.
- **Condition: partly decayed and abandoned.** Dust sheets over furniture, cracked marble, vines creeping in. Broken busts, buckets and old crates make hiding as a prop feel natural.
- **Technical rooms:** the Electrical shaft, Security and the Garage stay technical, with mansion touches.

## 18. Graphics and performance
- **Settings menu:**
  - Preset: Low, Medium, High, Epic.
  - Resolution and upscaling.
  - Frame cap: 60 or 120.
  - Shadows, global illumination, reflections, textures, effects, foliage and view distance.
- **Lighting:** the day–night cycle and room switches need dynamic light, so there is no baked lighting.
  - Lumen on High and Epic.
  - A cheaper mode on Low (sky light plus distance-field shadows).
- **Darkness:** the game must stay playable in the dark on every preset (§11). Tune exposure so dim rooms are dark but readable.
- **Budget:** test the MacBook Air M4 on Low and Medium from the first playable build.

## 19. Assets and licences
- **Sources:** only free assets. Fab's free listings (includes Megascans, free since Nov 2026), Poly Haven (CC0) for textures and HDRIs, plus other free sources. See `docs/ASSETS.md`.
- **Needed:** player avatars, the demon model and its animations, props to disguise as, machines, a chopper, a P1-style hypercar (no brand), Cinema videos.
- **Licence log:** every asset that enters the game gets a row in `docs/ASSETS.md` (name, source, licence).

## 20. Open questions
- How much players can customise their avatar (§2).
- What happens after 30 s in the Vault (§10)?
- Which videos play in the Cinema, and their rights (§13).
- Every **[tune]** number, after playtests.

## Change log
- 2026-12-22: Docs brought up to v6.7: notme.md §11–13 rewritten (was v5); map/README room sizes, heights, counts and Unreal actor table fixed; GD cinema drop (7.5 m), graveyard, façade and campfires; BUILD-PLAN lobby on the porch, 9 m = 50 HP, props inside and outside, duplicate task ids (8.1l, 8.16), railway task; map name v6.7; no links to the removed inspiration images.
- 2026-12-22: No placeholder glow or pretend effects: every window is clear glass (the rose window keeps its colours), no material glows (lights stay), the 52 fire-box lanterns are lantern glass, the pool's steam spots are gone, cables have no collision, the valley firs lost their canopy cones (trunks, branches and forest spots stay; 9 low branches removed). The 3D view draws no flame, steam, water or leaf effects.
- 2026-12-22: Rugs are one piece each for Unreal: a 1 cm slab in the rug's outline (holes kept), its main colour, UVs 0–1 across the rug for one rug texture, no collision. The layered borders, stripes, medallions and fringe are gone.
- 2026-12-22: The empty pool is clear: two cinema spotlights that poked up through the basin floor now hang from the cinema's lower ceiling under it, and the two pool ladders are gone (the west and east steps stay). export.js checks nothing else stands in the pool.
- 2026-12-22: No snow, ice or tree foliage in the model (the user adds them in Unreal): the snow layers, the snow on stones and trees, all icicles and the estate pines' canopies are gone (trunks and tree spots stay); valley.glb has no ground sheet over the grounds (the Landscape from terrain_heightmap.png is the ground there). The 3D view's ground is a neutral stand-in.
- 2026-12-22: Pass-through things are not parts: water (fountains), fire, flames (candles, sconces, chandeliers, torches, campfires), steam and the pool's floats are gone; 454 effect spots in layout.json `effects` (EffectSpot markers in Unreal) for Niagara or water. 12 icicles at body height removed. Tree canopies have no collision. Checks in export.js.
- 2026-12-22: Pool emptied: the solid water slab is gone (in Unreal it was a floor you could not swim through); layout.json `pool` gives the basin, its floor and the 1.7 m water level for a real water body. The roof-garden and courtyard fountains keep their water.
- 2026-12-22: Grass placeholder meshes removed (they would block players in Unreal); grass is foliage spots only (layout.json foliage.grass) for walk-through grass with a shader. export.js checks no grass meshes remain.
- 2026-12-22: Checked 4 reported mansion.glb overlaps (snow/grass, chains, buttresses, terrace statue socket): all false alarms from folder bounding boxes, except one buttress corner hanging 11 cm over the garage ramp trench (and its mirror), now left out. Part checks added to export.js.
- 2026-12-22: v6.7 fix: ground patches. Tunnel patches were too big (they ran into the grounds, under the snow-mound tiles: flicker) and the flat grounds sheet had its own plain material and hard edges. Now one ground layout for the 3D view and valley.glb (groundGrid): small patches off the grounds and station, exact holes, shared normals and colours, the sheet's edge at the valley's height. Ground-layers check in walk.js.
- 2026-12-22: v6.7 fix: tunnel hills. The flat grounds sheet ran through them (flicker) and the hill had seams; now each mouth sits in one natural mound (a bell 20 m behind the face), the cutting rises inside its walls, the fine ground eases into the valley and the flat sheet has a hole for it. Seam check in walk.js.
- 2026-12-22: Mansion v6.7: walkable station (decks, booking hall rooms), smooth track curves, new tunnel portals in their hills, wall-to-wall rugs, a forest on the hills, stones of all sizes, 7 more campfires, the electrical shaft made an L. New v6.7 checks in walk.js.
- 2026-12-22: Mansion v6.6: the station rebuilt from the station proposal (booking hall with clock tower, concourse and canopy, two platforms, footbridge, signal box, water tower, coal stage, goods siding and shed, wagons, 13 gas lamps). New station checks in walk.js.
- 2026-12-22: Mansion v6.5: statue sockets (73, swappable placeholders); rounded parterres and maze, an irregular graveyard; 5 m loop and near-house paths; 61 candle spots; snow mounds up to 0.6 m; stair side boards off the walls. The pasted notes on the cinema screen and snow were already fine. New checks in walk.js and export.js.
- 2026-12-22: Mansion v6.4: Gothic Revival walls with Second Empire windows (0.5 m granite skin, buttresses, niches, parapet; wider, deeper windows); no old beige wall left outside; west and east walls mirror. Fixed: façade parts under 0.2 m were never built. New checks in walk.js.
- 2026-12-22: Mansion v6.3: parterres, a hedge maze, and a grand ironwork boundary wall with an iron overthrow at the main gate. Routes and checks in walk.js.
- 2026-12-22: Mansion v6.2: the terrace becomes a château roof garden (knot gardens, gazebos, pool and fountain, pergolas, orangery, belvederes, cupolas). Checks in walk.js.
- 2026-12-22: Security room: its west (loggia) window is outside only, so it no longer cuts through the camera wall; the camera wall is a framed screen bank with depth.
- 2026-12-22: Cinema floor fix: the stepped floor now covers the whole Cinema, including the north-west corner where its machine stands (it had a hole down to the basement). Test added.
- 2026-12-22: v6 fix list: the basement ceiling no longer covers the down stairs; the Cinema's outer walls reach the basement floor and the stone base has no gaps; the basement chain spot moved onto a wall; cellar-style basement walls with old paintings and statues; the glowing ceiling medallions removed; a wall register so nothing on a wall overlaps (clocks moved); a framed projector screen; windows swapped to 1 side + 2 front/back, Cinema windows outside only; painting placeholders (moulded frames, canvases with 0–1 UVs, listed in `layout.json`) for art added in Unreal; one smooth railway bed (≤ 2%) with the ground cut and filled along it; curved joins where paths meet. Tests added.
- 2026-12-22: Plan pictures (`map/out/plan-*.png`) rebuilt for v6.1; `build.js` now makes them with macOS Quick Look when Chrome is missing. The 2D plan shows the terrace gates folded open.
- 2026-12-22: Wing rooms' middle side window moved to the middle of the bay (both floors). Terrace way cleared: folding gates stand open, props moved off the stair mouths and the way to the helipad (tested).
- 2026-12-22: Mansion v6.1: rooms 1 m taller (floors −5.5 / +2 / +11 / +19; balcony drop 9 m = 50 HP); loggias round the upper wings; 12 pillars on the rounded opening's edge; Brewery and Barrel cellar (17 switches); cinema rebuilt (21:9 screen, straight tiers); real windows with curtains, at most 3 per room; iron gates on the terrace stairs; statues, wall art, deeper clocks, prop clutter inside and outside (props allowed outside now); about 14 scattered graves round an oak; no ground through the basement.
- 2026-12-21: Mansion v6: 96 × 56 m with rounded corners, set-back wings, canted bays and an apse; every room 0.5 m taller on a higher plinth (floors −4.5 / +2 / +10 / +17, porch +1.2); balcony opening 22 × 24 m with 12 pillars (8 m drop, 40 HP); basement re-planned; pool basin centred under its lantern; château roof with turrets, mansards and a clock pavilion; raised helipad with beacons and a detailed chopper; walled grounds (2 gates) with a station, a curved through railway and a steaming locomotive; graveyard rows, tree groves, grass, fire lamps; smoother mountains; more furniture (Security, Kitchen, Lounge, Discussion); paintings keep clear of doors.
- 2026-12-21: Mansion v5.1 detail pass: snow caps and icicles, buttresses, gargoyles, window bars and shutters, entrance gatehouse; walk-in alcoves under the up flights, stair runners, sconces (lit with their room), cables to follow, a rose window, fireplace details; cinema, security, comms, kitchen and pool props; the railway with a steam locomotive, canopy and signals is now in the model; decal spots and material notes for Unreal. Meshes can now tilt (pitch).
- 2026-12-21: Mansion v5: ground floor raised to +1.5 on a plinth (yard 0, porch +0.9 with steps), ground rooms 7 m, upper +9, terrace +15.5, basement −4. Wider, gentler stairs (≤31°, 0.18–0.20 m risers). Square balcony with 8 pillars over the Grand Hall (jumpable, 35 HP drop). Pool 1.7 m deep with steps and a glass lantern; swimming 3 m/s. Terrace stairs in solid towers. Curved path and fountain plaza. Raised detail and box UVs on every part; doors, vents and switches hinged; mountains in their own file. Furniture in every room (clusters of 3–5, MorphableProp). Camera 80° FOV, 3.4 m arm.
- 2026-12-21: Prop disguise: props can move anywhere and double jump; no time limit, but after 15 s the prop makes a noise and shows its position to demons, repeating every 10 s (§6).
- 2026-12-21: Prop disguise has no cooldown: players can switch from one prop to another instantly. Switching, or a noise alert, restarts the 15 s noise timer.
- 2026-12-21: All doorways are double doors (3.2 × 4.2 m) with two leaves that stand open against the wall or into the room.
- 2026-12-21: Taller mansion: floors at −5.5 / 0 / +6.5 / +13 m, rooms 6 m (hall 6.5, basement 5). Props move at 7.5 m/s with a size-based health shell (30/60/100). Demons get +20% speed for 1.5 s after a Hit, Death blow or new Scream.
- 2026-12-21: New down, carry and chain rules: downed players crawl, get up alone (30 presses) or break free from a carry (60 presses, demon stunned 2 s), 2 self-escapes per match, one chain only, 9 chain spots on the map. Fixing: keep E pressed; 60 / 50 / 40 s for 1 / 2 / 3 fixers.
- 2026-12-21: Added: proximity voice chat (kills and chains heard by all), photos shown on the Discussion and Cinema screens, ghost actions for dead and escaped players, a decayed look, a one-way laundry chute (map), and a 2-minute escape countdown after 6 machines.
- 2026-12-21: Added `docs/notme.md`, a short guide to the whole game. Lobby is the front porch; no balcony.
- 2026-12-21: The mansion map is final (user approved). It replaced the v7 station map in `map/`: four levels (basement to terrace), curved stairs, wide passages, cinema from basement to ground, two-exit garage, valley with ranges, tunnel railway. §3, §4 and §16 rewritten; full guide in `map/README.md`.
- 2026-12-21: The game is third person (TPP), not first person: camera behind the shoulder (§1, §6). Camera clipping test added (§15).
- 2026-12-21: Game changed to mansion horror survival (Propnight genre, original design). New sections: lobby and host settings, match flow with timer, player, machines and fixing, caught and rescue, demon, NM and shops, lights, cold, systems. Dropped: meetings, voting, storyboard, graves per death, blood stains, knife and gun escape, camera hacking, old items, the no-jump rule. Map (§3) and Rooms (§4) unchanged for now.
- 2026-12-21: Shape quality plan (rounded shapes, polygon approximation, line simplification) and Testing section (§15) added. Map walk and sightline tests added in `map/tests/`.
- 2026-12-21: Free-only rule added (§14): no paid assets, tools, servers or fees.
- 2026-12-21: Doc created. Map v7 brought in (two floors, bifurcated stair, curved Reactor ramps, flat roof, taller spaces).
