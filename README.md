# PokeAlliance Client - 29/12/2026 build

`PokeAlliance 1.0 rev 0 (dev)` · otclient.net · x64 · client-version 854 (protocol 8.54)

Inventory of the decrypted client tree, counted as stored: the SPR is split into 14 parts.

## By type

| Ext | Files | Size | What it is |
|---|---:|---:|---|
| .spr | 14 | 1,328.4 MB | `things1.spr`…`things14.spr`, plaintext SPR split in 95 MiB chunks |
| .png | 7,174 | 184.4 MB | UI skins, icons, item/creature images, bitmap font atlases |
| .ogg | 133 | 98.3 MB | sound effects and music |
| .exe | 5 | 95.8 MB | gl/dx renderers, launcher, launcher console, uninstaller (Themida-packed) |
| .bak | 1 | 13.8 MB | launcher backup left by the self-updater |
| .dll | 3 | 12.4 MB | ANGLE (GLES) + D3D shader compiler runtime |
| .dat | 1 | 10.6 MB | object definitions: what every item/creature is (53,698 items) |
| .mp4 | 2 | 8.2 MB | intro and gacha videos |
| .ttf | 16 | 7.3 MB | TrueType files loaded via .otfont |
| .otui | 253 | 1.3 MB | OTML widget trees, every window and widget in the UI |
| .pkm | 1 | 790.4 KB | asset pack manifest (`assets.pkm`, PKM1, build 2026122902: 7,766 path/size/SHA-256 entries) |
| .otml | 2 | 202.4 KB | OTML config trees (cursors, per-thing overrides) |
| .frag | 106 | 95.9 KB | GLSL fragment-shader sources |
| .svg | 41 | 17.2 KB | vector icons |
| .otfont | 30 | 5.3 KB | font descriptors (bitmap and TTF) |
| .log | 1 | 4.8 KB | client log |
| .json | 1 | 573 B | minimap data (`modules/game_compendium/images/maps/ice.json`) |
| .pka | 1 | 405 B | collision data (PKAF) read by the free-walk system |
| .otfi | 1 | 188 B | loader manifest for the dat/spr pair |
| .rc | 1 | 47 B | Windows resource script (build leftover) |
| **Total** | **7,787** | **1,761.6 MB** | |

## By top level

| Path | Files | Size |
|---|---:|---:|
| data/ | 6,560 | 1,597.8 MB |
| modules/ | 1,216 | 41.1 MB |
| executables (root) | 6 | 109.5 MB |
| dlls (root) | 3 | 12.4 MB |
| asset pack (root) | 1 | 790.4 KB |
| log (root) | 1 | 4.8 KB |
| **Total** | **7,787** | **1,761.6 MB** |

## Notes

- `things.spr` is rebuilt by concatenating `things1.spr` … `things14.spr` **in numeric
  order** (1, 2, … 14; alphabetical would put `things10` right after `things1`).
  Result: 1,328,381,187 B, sha256
  `319e6272780270729abc7eb11f5a78716cbc07619e07fbcaae87c5527771b723`.
- No `.lua` / `.otmod` in this build: module logic is compiled into the packed
  executables (since 14/10/26 build), so `modules/` carries only `.otui` trees and images.
- Version resources are stripped by Themida on `gl`, `dx` and `Launcher`; only
  `Launcher_Console.exe` and `uninstall.exe` report `1.0.0`.
- `assets.pkm` is a PKM1 manifest of the 7,766 shipped files (paths, sizes and SHA-256)
  tagged with build 2026122902.
