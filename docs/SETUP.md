# Setup: what to install

Everything here is free. Paid options are not used (see design doc §14).

Checked on this Mac on 2026-12-21: Apple M4, macOS 27.3.

## Already there

| Tool | Status |
|------|--------|
| Unreal Engine 5.9 | Installed, with the editor (`/Users/Shared/Epic Games/UE_5.9`, 45 GB) |
| Epic Games Launcher | Installed |
| Xcode | Installed (needed for C++ and Mac builds) |
| git 2.54, Homebrew, GitHub CLI, Node 24, Python 3, Chrome | Installed (Node and Chrome run `map/build.js`) |

## Still needed

| What | Why | How |
|------|-----|-----|
| **Git LFS** | Unreal files (`.uasset`, `.umap`) are big binaries | `brew install git-lfs && git lfs install`. Do it before adding the Unreal project. |
| **Disk space** | Only **42 GB free**. The project, Unreal's cache (DDC) and Megascans need 100 GB or more. | Free up space: empty the Trash, clear old Xcode data (`~/Library/Developer/Xcode/DerivedData`), and remove unused Unreal versions and the `MyProject` test project. Use an external drive only if you already own one. |
| Blender (optional, free) | Fix or convert models, check GLB files | `brew install --cask blender` |
| **Epic Developer Portal** (free) | Online sessions, lobbies and voice with Epic Online Services | Create a product at dev.epicgames.com. You have to do this sign-up yourself. |
| itch.io account (free) | Publish the game for free | At ship time (Phase 12) |
| Mixamo (free Adobe account) | Character animations | Phase 3 onward |

## Unreal plugins to turn on (Edit > Plugins)

| Plugin | For |
|--------|-----|
| Python Editor Script Plugin | Runs `map/ue5/build_mansion.py` |
| Geometry Script | Exact floor shapes and the mountain mesh in the build script |
| Fab | Browse and add Fab and Megascans assets inside the editor |
| Water | Pool water and swimming volumes |
| Niagara (on by default) | Splashes, falling leaves, effects |
| Electra Player / Media Framework | The video in the Cinema |
| Online Subsystem EOS | Multiplayer sessions on Epic Online Services |
| Gameplay Abilities | Items and timed effects (pills, tracker) |
| Common UI | Menus and settings screens |
| Procedural Content Generation (PCG) | Scattering rocks, foliage and rail props |
| Sun Position Calculator | Realistic sun path (the moon goes opposite) |

## Test setup
- **Multiplayer:** in the editor, Play > Number of Players: 3, Net Mode: Play as Listen Server. Then test on 2 real Macs.
- **Speed:** test on a MacBook Air M4 (the slowest target).
  - Tools: `stat unit`, `stat gpu`, Unreal Insights, Xcode Instruments.
