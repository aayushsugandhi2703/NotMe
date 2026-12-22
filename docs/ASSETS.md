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
| **Kenney** (kenney.nl) | CC0 (credit optional) | Low-poly furniture (Furniture Kit: chairs, tables, shelves, lamps, kitchen items) for quick placeholders |
| **Quaternius** (quaternius.com) | CC0 (free tier; the Patreon "Source/Pro" extras are not free, so skip them) | Fantasy Props MegaKit: barrels, crates, sacks, tools, furniture, candles; medieval weapons for wall trophies |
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

## Prop candidates (v6.1, not yet in the game)
Props players can turn into (`MorphableProp`) and set dressing the map now places. Look for these first; check each asset's own page and licence before it enters the game, then move it to the licence log.
- Fab: use only items under the Fab Standard Licence (the same terms whether free or paid); its Creative Commons items may only be used in Unreal, which is fine here.
- Poly Haven: CC0 covers the model file, not a real-world design, so avoid models of branded furniture.

| Prop (in the map) | Where to look | Licence |
|-------------------|---------------|---------|
| Barrels, casks, crates, sacks, buckets, toolboxes (brewery, cellar, basement hall, garage, outside) | Quaternius Fantasy Props MegaKit; Megascans on Fab | CC0; Fab Standard |
| Chairs, armchairs, side tables, bookshelves, books, lamps, globe (hall, balcony, lounge, discussion) | Kenney Furniture Kit; Poly Haven models | CC0 |
| Vases, urns, pots, umbrella stands, candles, candlesticks (hall, balcony, passages, porch) | Poly Haven models; Megascans | CC0; Fab Standard |
| Floor candle stands, table candelabra, candle groups (v6.5: 61 spots in the house and grounds) | Poly Haven models (search "candle", "candlestick"); free Fab listings; Quaternius MegaKit candles | CC0; Fab Standard |
| Copper kettles, steel vats, bottles (brewery) | Megascans and free Fab listings; else model in Blender | Fab Standard |
| Statues, busts, suit of armour, halberds, stag trophy (hall, balcony, loggias, passages; v6.5: 73 statue sockets, see map/README) | Megascans scanned statues on Fab; Quaternius medieval weapons | Fab Standard; CC0 |
| Headstones, crosses, mausoleum, dead oak (graveyard) | Megascans (scanned graves and trees) | Fab Standard |
| Clocks (grandfather, wall, pavilion, station) | Free Fab listings; else model in Blender | Fab Standard |
| Benches, carts, wood piles, lanterns (outside) | Quaternius; Megascans | CC0; Fab Standard |
| Box hedges, topiary, citrus trees, vines (roof garden) | Megascans foliage on Fab; Poly Haven plants | Fab Standard; CC0 |
| Stone urns, garden statues, iron gazebo, glass orangery frame (roof garden) | Megascans scanned urns and statues; else model in Blender (the glass is a material) | Fab Standard |
| Yew and box hedges, topiary (parterre, maze) | Megascans foliage on Fab; Poly Haven plants | Fab Standard; CC0 |
| Wrought-iron railings, gate overthrow, stone piers and urns; ruined chapel, well (grounds) | Megascans stone and ruins on Fab; Poly Haven metal and stone textures; else model in Blender | Fab Standard; CC0 |
| Curtains and fabrics (windows) | Poly Haven / ambientCG fabric textures on a simple cloth mesh | CC0 |

## Licence log

| Asset | Source + link | Price | Licence | Used in | Credit needed |
|-------|---------------|-------|---------|---------|---------------|
| (example) Marble 01 | Poly Haven | Free | CC0 | Main Hall floor | No |
