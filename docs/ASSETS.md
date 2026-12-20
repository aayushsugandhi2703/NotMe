# Assets: where to get them, and what we used

**Two rules:**
- An asset must be **free ($0)**.
- Its licence must allow a commercial game.

Log every asset in the table at the end. On Fab, filter by **Free**.

## Sources

| Source | Licence | Use it for |
|--------|---------|-----------|
| **Fab** (fab.com, and the Fab plugin inside Unreal), **free listings only** | Fab Standard Licence (commercial use allowed) | Most 3D assets. **Megascans are free again (Nov 2026):** rocks, cliffs, snow, ice, ground, marble, foliage, scanned props. Also Megaplants for vegetation (UE 5.7+) and the free monthly assets. |
| **Poly Haven** (polyhaven.com) | CC0 (no credit needed) | Textures (marble, gold, stone, rusty metal, wood), sky HDRIs, some furniture and props |
| ambientCG (ambientcg.com) | CC0 | More PBR materials |
| Sketchfab | **Each model has its own licence** | Hard-to-find props (e.g. rail wagons). Use only CC0 or CC-BY (with credit). Never "NonCommercial" or "Editorial". |
| Mixamo (Adobe account, free) | Royalty-free in games | Character animations: swim, dive, kill, idle |
| Freesound | Each file has its own licence (CC0 / CC-BY) | Sound effects |
| Sonniss GDC Game Audio Bundle | Royalty-free | Large free sound library |
| Blender open movies (e.g. Big Buck Bunny, Sintel) | CC-BY (credit needed) | Video for the Cinema screen |

## Watch out
- **Paid packs:** never buy. If a free asset is missing, make it in Blender, or ask first.
- **Real brands:** no real car names or logos (e.g. McLaren). A licence would cost money, so use a free original hypercar.
- **Size:** the game must stay under 15 GB.
  - Use 2K textures by default; 4K only for hero assets.
  - Use Nanite meshes.
  - Delete unused imports.
- **Credit:** CC-BY assets need a line in the game's credits.

## Licence log

| Asset | Source + link | Price | Licence | Used in | Credit needed |
|-------|---------------|-------|---------|---------|---------------|
| (example) Marble 01 | Poly Haven | Free | CC0 | Main Hall floor | No |
