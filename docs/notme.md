# NotMe: the whole game in one doc

A short, plain guide to everything about NotMe. The full rules live in `docs/GAME-DESIGN.md`, and the full map guide in `map/README.md`.
Numbers marked *(tune)* are starting values; they will change after playtests.

---

## 1. The game in a minute
- **What:** a third-person horror survival game for 4–15 players.
- **Story:** players are trapped in a dark mansion in a snowy mountain valley. A few of them are secretly turned into **demons**.
- **Players win** by fixing machines, starting the reactor, calling a chopper and escaping from the roof.
- **Demons win** by catching everyone, or by running out the clock.
- **Hiding:** players can turn into props (a vase, a bucket…) to hide.
- **Genre:** like Propnight, but our own design: our own characters, map and art.

| Quick facts | |
|---|---|
| View | Third person: the camera sits about 3.4 m behind your shoulder, 80° wide |
| Players | 4–15 per match, 1–3 of them demons |
| Engine | Unreal Engine 5.9 |
| Platform | Mac (M4 or newer) |
| Speed target | 60 fps on a MacBook Air M4, 120 fps on M4 Pro/Max |
| Size | About 8–12 GB (limit 15 GB) |
| Cost | $0: only free tools, assets and servers |

---

## 2. How a match works
1. **Lobby:** everyone waits on the front porch until enough players join.
2. **Enter:** the front door opens. All lights inside are off.
3. **The sting:** about 15 s later, the chosen players are stung and turn into demons. Until then, nobody knows who they are.
4. **The clock:**
   - It starts at **6 min**.
   - Each fixed machine adds **+1 min**.
   - If it hits 0 before 6 machines are fixed, the **demons win**.
5. **Fix machines:** there are 10. Fixing any **6** unlocks the final mission.
6. **Start the reactor** in the basement.
7. **Call the chopper** from the Comms room. This opens the gates to the roof.
8. **Escape countdown:** once 6 machines are fixed, the main clock pauses and a **2-minute** countdown starts *(tune)*. Start the reactor, call the chopper and get on board before it hits 0. Anyone left behind is lost.
9. **Escape:** board the chopper on the roof. You are safe, and you watch the rest of the match.
10. **End:** when everyone has escaped or died, or when a clock runs out.

---

## 3. Lobby and host settings
- The host creates the match and makes it **public** or **private**.
- **The host sets:**
  - the number of demons (1–3);
  - the max number of players (4–15);
  - who becomes a demon (picked by the host, or random);
  - how many times demons and engineers may use vents.
- **Each player picks:** an avatar (ready-made, or their own) and a class.
- **Speeds are fixed** for each form (survivor, prop, demon). Nobody can change them.
- A player who leaves mid-match counts as dead.

---

## 4. Playing as a survivor
- **Health:** 100 HP. Armour adds a 50 HP shield.
- **Speed:** walk 4.5 m/s, sprint 6.5 m/s.
- **Jumping:** allowed anywhere. Falls over 4 m cost 10 HP per extra metre *(tune)*. Jumping off the balcony into the Grand Hall is a 9 m drop: 50 HP.
- **Hide as a prop:** look at an object and press **F**.
  - As a prop you can **move anywhere** and **double jump**, and you're **faster than a demon** (7.5 m/s).
  - **Prop health:** small props have 30 HP, medium 60, big 100. Hits break the prop first; if it breaks, you pop out with your own health.
  - **Don't stay too long:** after **15 s**, your prop makes a noise and demons see where you are for 2 s. Then the timer starts again, so another noise comes 15 s later *(tune)*.
  - **No waiting:** hide again right away, or switch **straight from one prop to another** (look at a new object, press F). **Switching restarts the 15 s timer**, whether to a new prop or back to the old one.
  - Inside and outside: there are small props outside too (benches, barrels, carts, pots, lanterns, wood piles). The cold still applies.
  - Small props stand in groups of 3–5 (pots, crates, books, chairs), so one more doesn't stand out. Paintings on walls are props too.
- **Stun a demon:** slam a double door in its face. It is stunned for 2 s.
- **Swim** in the indoor Pool (1.7 m deep): 3 m/s, no sprint, no jump. Dropping in doesn't hurt. Demons swim too.
- **Phone camera:** take photos, for example to catch a demon in disguise. Project a photo on the Discussion room or Cinema screen as evidence.

| Class | Perk |
|---|---|
| Engineer | Can use vents |
| Mechanic | Fixes machines 20% faster *(tune)* |
| Scientist | Sees cursed machines; medkits heal 25% more *(tune)* |

| Key | Does |
|---|---|
| W A S D, Shift | Move, sprint |
| E (keep pressed) | Fix a machine; help up or rescue a player |
| Space | Hit the fixing check; jump (double jump as a prop) |
| Space (mash) | Get up when downed; break free when carried |
| E (on the chute hatch) | Drop down the laundry chute |
| F | Turn into a prop and back |

---

## 5. Fixing machines
- **10 machines**, at fixed spots: 9 in rooms and 1 outside. All are on in every match, and everyone sees the same progress.
- **Keep E pressed** to fix. Let go and fixing stops (progress stays). **Space** hits the checks.
  - Alone: **60 s**. Two players: 50 s. Three players (the most): **40 s**.
- **Progress stays:** you can run away and come back later.
- **Space-bar check:** a pop-up appears now and then.
  - Hit it in time: nothing happens.
  - Miss: the machine makes a loud noise, and demons see you for 2 s.
- **Reward:** each helper gets 10 points.

---

## 6. Downed, carried and chained
- A demon hit takes **50 HP**. At 0 HP you are **downed**: you fall, but you can still crawl.
  - Nobody comes within **60 s**: you bleed out and die.
  - A teammate holds **E for 5 s** to help you up (they get 10 points).
  - Or **mash Space 30 times** to get up yourself.
- **Carried:** a demon can pick you up and take you to a chain spot.
  - **Mash Space 60 times** fast to break free. The demon drops you and is stunned for 2 s, so run.
- **Only 2 self-escapes per match.** Getting up yourself and breaking free both count. After that, the next time you hit 0 HP you die on the spot.
- **Chained:** demons can only chain you at one of **9 chain spots** (halls, passages, rooms, outside; never the terrace).
  - A teammate holds **E for 5 s** to free you (they get 20 points). No rescue in **20 s**: you die.
  - **One chain only:** if you get chained a second time, you die at once.
- Dead: your dark body stays, and you watch the rest of the match.
- **As a ghost** (dead or escaped): flicker a room's lights or make a prop rattle, once every 20 s *(tune)*. Help survivors, or prank them. Ghosts can't hurt anyone and only talk to other ghosts.

---

## 7. Playing as a demon
- **Look:** our own demon, with blades and chains.
- **Speed:** 7.0 m/s, a little faster than survivors but slower than props.
- **Speed burst:** after a hit, a Death blow or a Scream, you're 20% faster for 1.5 s.

| Power | What it does | Limit |
|---|---|---|
| Hit | 50 HP | – |
| Carry | Pick up a downed survivor and take them to a chain spot | They can break free |
| Chain | Chain a survivor at a chain spot | Only at the 9 spots |
| Death blow | Hits everyone nearby, breaks props open, 25 HP | Every 20 s |
| Scream | A loud roar heard nearby; gives the speed burst | Every 20 s |
| Shapeshift | Look like a survivor | Up to 20 s; attacking ends it |
| Curse a machine | Slower repair, plus one loud noise | Every 30 s |
| Lights off | Turn a room dark at its switch, and curse the switch | – |
| Crows | Lower a survivor's body heat | 1 charge, refills every 15 s |
| Vents | Travel between hatches | Host's limit |

- **Points:** 15 per kill, 5 per downed survivor.

---

## 8. Points (NM) and shops
- **Earn:** fix a machine 10, help someone up 10, rescue from chains 20; as a demon, kill 15, down someone 5.
- **Shop and safe room:** both shops are in the **Vault**.
  - Demons cannot hurt anyone inside.
  - You are safe for 30 s per visit, plus 2 s after you leave.

| Survivor item | Effect | Cost |
|---|---|---|
| Flashlight | Light cone | 10 |
| Medkit | +50 HP | 15 |
| Stone thrower | Freezes a demon for 2 s | 15 |
| Flash camera | Blinds a demon for 2 s | 20 |
| Vision spell | See in the dark for 10 s | 20 |
| Armour | +50 HP shield | 25 |
| Invisibility pill | Invisible for 10 s | 30 |

| Demon item | Effect | Cost |
|---|---|---|
| Speed boost | +15% speed for 10 s | 15 |
| Tracker | See one survivor for 6 s, even as a prop | 20 |

---

## 9. Darkness and cold
- **Dark start:** all lights are off at first.
  - Each room has a switch in the basement Electrical shaft. A switch lights its room for **3 min**.
  - Candle sconces on the walls of the hall, passages, balcony and gallery come on and go off with their room's switch.
  - Demons can switch rooms off again.
- **In the dark:** you can still see, dimly. More light means you see further.
- **Cold:** outside you lose body heat. After **2.5 min** at most, you die. Go indoors or stand by a campfire to warm up.

---

## 10. Room features
- **Security room:** cameras of every room, and a button that locks a room's door for 10 s.
- **Discussion room:** a projector shows the goals and progress; a desk shows how many players are left and where.
- **Cinema:** plays videos on a big 21:9 screen.
- **Vents:** hidden hatches between rooms, for demons and engineers only.
- **Laundry chute:** a hatch on the balcony drops you straight to the Boiler room. One way only: a risky escape when chased.
- **Chain spots:** 9 iron rings with chains on walls: Grand Hall, both passages on the ground and upper floors, the balcony, basement hall, Garage, and the graveyard fence outside.
- **Proximity voice chat:**
  - You hear people near you, and they fade with distance (silent beyond about 30 m).
  - The Grand Hall echoes.
  - A scream and chain sound when someone is chained or killed reaches **everyone**, however far away.

---

## 11. The mansion
A wide gothic mansion facing south, 96 × 56 m, with rounded corners, set-back wings and a round apse at the back. The ground floor stands 2 m above the yard on a stone base. Ceilings are tall: 8.5 m on the ground floor, 7.5 m upstairs, 7 m in the basement. The Grand Hall is open about 16.5 m up through the balcony. Every doorway is a big **double door** (3.2 m wide, 4.2 m tall). Stairs are wide and gentle (at most 31°).

| Level | Height | Spaces |
|---|---|---|
| Yard | 0 m | Grounds; the porch is at +1.2 m |
| Basement | −5.5 m | Basement hall, 2 passages, Garage, Electrical shaft, Reactor hall, Boiler room, Brewery, Barrel cellar, the bottom of the Cinema |
| Ground | +2 m | Grand Hall, Cinema, Discussion room, Vault, Kitchen, 2 passages, front porch |
| Upper | +11 m | Balcony (upper hall), Gallery room, Pool, Security, Comms, Lounge, 2 passages, 2 loggias |
| Roof terrace | +19 m | Helipad and chopper in a roof garden |

**Getting around**
- **Porch:** 6 wide steps up from the yard, then 4 more up to the front door.
- **Front door:** about 14 m inside, two curved stairs go **down**, one on each side. They meet in the basement hall.
- **Further in**, two curved flights go **up** to the **balcony**: a walkway round a 22 × 24 m opening over the Grand Hall, with 12 pillars and a waist-high rail you can jump over (a 9 m drop).
- **Wings:** each has two rooms with a wide **5 m passage** between them. Every room has **2 doors**.
- **Loggias:** an open stone arcade runs round each upper wing, so you can loop round it and look out.
- **Cinema:** its seats step down 7.5 m from the ground floor to the basement. It has one door on each level.
- **Roof:** two stairs in walled stair towers, one from each upper passage, each with a folding iron gate. That way one demon can't block both.
- **Shortcut:** the laundry chute, one way from the balcony down to the Boiler room.
- **Hiding nooks:** arched alcoves under both up flights, full of chests, wine racks and a clock.
- **Follow the cables:** black cables along the tops of the walls lead from the Electrical shaft to the reactor and the machines.
- **Rose window:** a round stained-glass window high in the apse behind the balcony.
- **Ways out:** the front porch steps, the back door's steps, and the garage stair to the yard. The garage's big shutter is stuck half-closed.

| Room | Level | What's there | Machine |
|---|---|---|---|
| Grand Hall | Ground | Curved stairs, open to the balcony, chandelier, two fireplaces, portraits, palms | Yes |
| Cinema | Basement–ground | Stepped seats, 21:9 screen | Yes |
| Discussion room | Ground | Projector, player desk | Yes |
| Vault | Ground | Round vault door, both shops, safe room | Yes |
| Kitchen | Ground | Counters, pots, buckets to hide as | No |
| Balcony (upper hall) | Upper | Pillars, rail, sofas, clocks, paintings | No |
| Gallery room | Upper | Paintings, busts | No |
| Pool | Upper | 1.7 m deep pool with steps, loungers, palms, glass lantern | Yes |
| Security room | Upper | Camera wall, door-lock button | Yes |
| Comms room | Upper | Radio to call the chopper | Yes |
| Lounge | Upper | Sofas, books, a piano | No |
| Garage | Basement | Two cars (one supercar), 2 exits | Yes |
| Electrical shaft | Basement | An L-shaped room: a light switch for every room (17) | Yes |
| Reactor hall | Basement | The reactor (final mission) | No |
| Boiler room | Basement | Tanks, furnace | No |
| Brewery | Basement | Copper kettles, vats, bottles | No |
| Barrel cellar | Basement | Cask racks, bottle shelves | No |
| Terrace | Roof | Helipad, chopper, roof garden with gazebos, pool and orangery | No |
| Outside | Grounds | Power box | Yes |

---

## 12. Outside, the valley and the mountains
- **Grounds:** walled with tall iron railings and only two gates (main gate south, east gate to the station).
  - A round stone plaza in front with a tiered fountain, and formal gardens on both sides.
  - A hedge maze behind the house, with a ruined chapel and a well in the middle.
  - 8 campfires (the main one to the west), a garden shed, and a graveyard to the south-east: about 14 graves round a withered oak, and a mausoleum.
  - Snowy pines, grass patches, stones, and a 5 m stone path round the mansion with lamps, benches and statues.
- **Station:** outside the east gate: a booking hall with a clock tower, two platforms and a footbridge. You can walk on all of it. The steam train stands at platform 1.
- **Railway:** a curved line comes out of a stone tunnel in a hill, passes the station, and goes into a second tunnel.
- **Valley:** snowy, about 350 m across. Low hills close by, covered in forest.
- **Mountains:** ranges in every direction, taller the further away (up to about 530 m).
  - The far peaks are icy; the middle ones have patchy snow.
  - One big icy peak stands about 1 km to the north-east.
  - From the roof you see layers of mountains.

---

## 13. Look and mood
- **Outside:**
  - Gothic stone walls (dark granite, buttresses, niches with statues) with deep, tall Second Empire windows.
  - A gothic château roof: slate mansards, 8 round turrets, domed cupolas, a clock front, and the pool's glass lantern.
  - Snow on every ledge, icicles under the eaves, gargoyles, barred basement windows.
  - Each side room has one window on its outer side wall and two on its front or back, beside the bay. The Cinema's windows show only from outside, so it stays dark.
  - Paths flow into each other with curved joins.
- **Inside:** marble, gold, red velvet and dark wood. The basement is stone cellars, concrete and pipes, with a blue-glowing reactor.
- **Condition:** partly decayed and abandoned. Dust sheets over furniture, cracked marble, vines creeping in. Broken busts and buckets make hiding as a prop feel natural.
- **Mood:** dark and scary. Most light comes from room lights, flashlights, campfires and the windows.

---

## 14. How it's built
- **Rules run on the server**: one player hosts, with free online play through Epic Online Services. Roles stay private.
- **Camera:** third person, on a 3.4 m spring arm, 80° wide. It pulls in when a wall is behind you.
- **Graphics:** Low to Epic presets. Lumen lighting on High and Epic. Everything uses live lighting.
- **Size:** the target is about 8–12 GB. To stay under 15 GB: 2K textures by default, 4K only on key items, and unused assets deleted.
- **Free only:** free Fab/Megascans assets and Poly Haven. Every asset is logged in `docs/ASSETS.md`.

---

## 15. Where things are
| File | What |
|---|---|
| `docs/GAME-DESIGN.md` | Full game rules |
| `docs/BUILD-PLAN.md` | Build steps. Start any task with `Do task X.Y` |
| `map/README.md` | Full map guide: room sizes, routes, Unreal steps |
| `map/map-2d.html`, `map/map-3d.html` | Plans and the 3D walk-through |
| `map/out/mansion-valley.stl` | 3D model with mountains (opens on GitHub) |

---

## 16. Still to decide
- Should the Kitchen, Lounge, Gallery room, Reactor hall or Boiler room get a machine?
- What happens after 30 s in the Vault safe room?
- How far players can customise their avatar.
- Which videos the Cinema plays.
