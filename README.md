# NotMe

A first-person 3D social-deduction game for Mac (Unreal Engine 5.9). Crew do tasks; impostors hide among them.

![Floor plans](map/out/map.png)

## Docs
| File | What it is |
|------|------------|
| [docs/GAME-DESIGN.md](docs/GAME-DESIGN.md) | **The design doc.** Every part of the game in its own section. Update it when ideas change. |
| [docs/BUILD-PLAN.md](docs/BUILD-PLAN.md) | Build order in phases, with checklists. |
| [docs/SETUP.md](docs/SETUP.md) | What to install and turn on. |
| [docs/ASSETS.md](docs/ASSETS.md) | Where assets come from, and a licence log. |

## Folders
| Folder | What goes there |
|--------|-----------------|
| `map/` | The map layout (`map-data.js`), its tools and outputs. Run `node map/build.js` after any change. |
| `map/out/` | Built files: `station-layout.glb` (3D model + mountains), `map.png`, `map.svg`. |
| `map/tests/` | Map tests: `walk.js` (walk routes), `sightlines.js`. Run after every map change. |
| `map/ue5/` | `build_station.py` (builds the greybox in Unreal) and the data it reads. |
| `unreal/` | The Unreal project (`NotMe.uproject`). Created in Phase 0. |
| `assets-src/` | Source files for art: Blender files, raw textures. Not imported into the game directly. |
| `tools/` | Helper scripts. |

## Quick look at the map
```
cd map && python3 -m http.server 8765
```
Then open http://127.0.0.1:8765/map-2d.html (plans) or `map-3d.html` (walk it in first person).

## Targets
- MacBooks with M4 or newer.
- 60 fps or more on every M4 Mac; 120 fps on M4 Pro/Max.
- Game size under 15 GB.
