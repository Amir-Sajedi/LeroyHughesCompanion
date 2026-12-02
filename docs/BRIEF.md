# Leroy Hughes — Companion Site Brief

This file records the resolved inputs for the build. It is a working document, not marketing copy.

## Resolved inputs

| Input | Resolved value | Source |
|---|---|---|
| Game name | **Leroy Hughes** | `project.godot`, export preset `application/product_name`, title screen art |
| Pitch | A classic-inspired 2D platformer through hand-crafted worlds, made in memory of aerospace engineers Leroy Grumman and Howard Hughes. | project `README.md` and in-game Options copy |
| Web build | `./game/` (the untouched Godot web export: `index.html`, `index.js`, `index.wasm`, `index.pck`, icons, worklets) | `webexport/` |
| Content | Verified copy from project scenes/scripts and README. Unknown marketing detail is marked `TODO`. | project source |
| Design system | `DESIGN.md` was **not present** in the supplied folders. The dark token mapping and component inventory from the master prompt are the binding spec. | prompt + `docs/DESIGN-RECONSTRUCTION.md` |

## Known game facts used on the site

- Three playable levels (`Level1.tscn`, `level_2.tscn`, `Level3.tscn`), with Level 3 marked final.
- 90-second level timer on Hard. Easy disables the timer and removes some traps.
- Player movement: A/D or arrow keys; jump: Space; restart level: R; quit: Esc.
- Level 1 includes jump pads, saw traps, spike balls, a checkpoint, and an exit.
- Level 2 includes a hidden message: “ily so much leroy, thx for the cat! says iiaf (iriaf)”.
- Final screen includes “Congrats on finishing the leroy hughes!” and “gg champ!”
- Designer credit in-game: **Amir Sajedi**. Date in the Options scene: **6/5/2025**. Developer/company: **AlpheX**.
- Project README lists an Android v1.3.0 build. Audio and font provenance are flagged in `docs/audit.md`.

## Deliberate gaps / TODO

- Official store links, social accounts, press kit, and contact address are unknown. They are marked `TODO` in `about.html` / `README.md`.
- Canonical level names are not present in the project. The site uses neutral “WORLD 01/02/03” designations and notes them as archive labels, not canon.
- Trailer URL is unknown. The media panel shows real game captures instead and leaves a TODO comment.
- DESIGN.md is missing. The dark translation below is reconstructed from the master prompt; deviations are listed in `README.md`.

## Asset and palette direction

- Display/label face: **Kenney Pixel Square** (self-hosted from the project).
- Paragraph fallback: system UI sans (Segoe UI, system-ui) because the pixel face is not suited to long body text. Recorded as a deviation.
- Primary dark page: `#10132a`; plates `#1b2142`; inset/secondary `#252d57`; rows `#171b36`; carbon command layer `#07080f`.
- Game accents used sparingly: space indigo, pilot cyan `#6cd9f1`, suit teal `#2facda`, visor brown `#cf9e6e`, steel `#858d99`, ember `#e68d41`.
- Design-system warm actions stay reserved: signal `#f68d1f`, amber `#ecab37`, nav gold `#e48600`. Red `#e60012` is error/status only.
- All pixel imagery: `image-rendering: pixelated`, lossless WebP/PNG, whole-pixel bevels.
- No blurred shadows, no CND assets, no frameworks.
