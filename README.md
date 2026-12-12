# PokeAlliance Client — 08/12/2026 build

`PokeAlliance 1.0 rev 0 (dev)` · otclient.net · x64 · client-version 854 (protocol 8.54)

Inventory of the decrypted client tree, counted as stored: the SPR is split into 13 parts.

## By type

| Ext | Files | Size | What it is |
|---|---:|---:|---|
| .spr | 13 | 1,247.9 MB | `things1.spr`…`things13.spr`, plaintext SPR split in 95 MiB chunks |
| .png | 7,154 | 191.2 MB | UI skins, icons, item/creature images, bitmap font atlases |
| .ogg | 133 | 98.3 MB | sound effects and music |
| .exe | 5 | 93.0 MB | gl/dx renderers, launcher, launcher console, uninstaller (Themida-packed) |
| .zip | 1 | 21.9 MB | pokemon sprite archive (1,015 PNGs) |
| .bak | 1 | 13.9 MB | launcher backup left by the self-updater |
| .dll | 3 | 12.4 MB | ANGLE (GLES) + D3D shader compiler runtime |
| .mp4 | 2 | 8.2 MB | intro and gacha videos |
| .dat | 1 | 7.6 MB | object definitions: what every item/creature is (52,673 items) |
| .ttf | 16 | 7.3 MB | TrueType files loaded via .otfont |
| .otui | 247 | 1.2 MB | OTML widget trees, every window and widget in the UI |
| .otml | 2 | 199.3 KB | OTML config trees (cursors, per-thing overrides) |
| .frag | 106 | 95.9 KB | GLSL fragment-shader sources |
| .svg | 41 | 17.2 KB | vector icons |
| .otfont | 30 | 5.2 KB | font descriptors (bitmap and TTF) |
| .log | 1 | 4.8 KB | client log |
| .json | 1 | 573 B | minimap data (`modules/game_compendium/images/maps/ice.json`) |
| .pka | 1 | 285 B | collision data (PKAF) read by the free-walk system |
| .otfi | 1 | 188 B | loader manifest for the dat/spr pair |
| .rc | 1 | 47 B | Windows resource script (build leftover) |
| **Total** | **7,760** | **1,703.4 MB** | |

## By top level

| Path | Files | Size |
|---|---:|---:|
| data/ | 6,561 | 1,543.7 MB |
| modules/ | 1,189 | 40.4 MB |
| executables (root) | 6 | 106.9 MB |
| dlls (root) | 3 | 12.4 MB |
| log (root) | 1 | 4.8 KB |
| **Total** | **7,760** | **1,703.4 MB** |

## Notes

- `things.spr` is rebuilt by concatenating `things1.spr` … `things13.spr` **in numeric
  order** (1, 2, … 13 — alphabetical would put `things10` right after `things1`).
  Result: 1,247,904,213 B, sha256
  `7e4fdf3fb8e6cd2dd47503f9c7ff0060541a8ce7622b9c293a02b26fa4a8ff8f`.
- No `.lua` / `.otmod` in this build: module logic is compiled into the packed
  executables (since 14/10/26 build), so `modules/` carries only `.otui` trees and images.
- Version resources are stripped by Themida on `gl`, `dx` and `Launcher`; only
  `Launcher_Console.exe` and `uninstall.exe` report `1.0.0`.
