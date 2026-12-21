# NotMe

A third-person (TPP) 3D horror survival game for Mac (Unreal Engine 5.9). Players fix machines in a dark mansion, call a chopper and escape, while demons hunt them.

**Start any task with one line:** `Do task 3.4` (IDs are in `docs/BUILD-PLAN.md`).

![Ground floor plan](map/out/plan-ground.png)

## 3D model
Click a file to turn it around in GitHub's 3D viewer:
- [The mansion with the valley and mountains](map/out/mansion-valley.stl) (2.4 km around it)

For colours, the third-person walk and floor cut-aways, open `map/map-3d.html` (see "Quick look at the map").

## Docs
| File | What it is |
|------|------------|
| [docs/notme.md](docs/notme.md) | **Start here:** the whole game in one short, plain guide. |
| [docs/GAME-DESIGN.md](docs/GAME-DESIGN.md) | **The design doc.** Every part of the game in its own section. Update it when ideas change. |
| [docs/BUILD-PLAN.md](docs/BUILD-PLAN.md) | Build order in phases. Every task has an ID and the design sections to read. |
| [docs/SETUP.md](docs/SETUP.md) | What to install and turn on. |
| [docs/ASSETS.md](docs/ASSETS.md) | Where assets come from, and a licence log. |

## Folders
| Folder | What goes there |
|--------|-----------------|
| `map/` | The mansion map: `map-data.js` (source), plans, 3D view, build and guide (`map/README.md`). Run `node map/build.js` after any change. |
| `map/out/` | Built files: `mansion-layout.glb` (3D model + valley), `mansion-valley.stl` (GitHub shows it in 3D), `plan-*.png` (plans). `inspiration/` holds the reference images. |
| `map/tests/` | Map tests: `walk.js` (layout rules + walk routes), `sightlines.js`. Run after every map change. |
| `map/ue5/` | `build_mansion.py` (builds the greybox in Unreal), `layout.json`, and the valley heightmap. |
| `map/reference/` | The blueprint cut into one picture per floor. |
| `unreal/` | The Unreal project (`NotMe.uproject`). Created in Phase 0. |
| `assets-src/` | Source files for art: Blender files, raw textures. Not imported into the game directly. |
| `tools/` | Helper scripts. |

## Quick look at the map
```
cd map && python3 -m http.server 8765
```
Then open http://127.0.0.1:8765/map-2d.html (plans) or `map-3d.html` (3D, with a third-person walk).

## Targets
- MacBooks with M4 or newer.
- 60 fps or more on every M4 Mac; 120 fps on M4 Pro/Max.
- Game size under 15 GB.
