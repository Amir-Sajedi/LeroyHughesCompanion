# Phase 1 Audit — Leroy Hughes Companion Site

**Audit date:** 2026-12-02  
**Site root:** `webexport/`  
**Source root:** `../` (the Godot project)  
**Scope:** build and asset inventory, provenance, font/licensing, palette extraction, gaps and risks. Read-only audit; nothing in `game/` or the source project was modified.

**Verdict:** The web-export files are complete and self-contained on disk, and the site assets are usable. The build is **not launch-ready**: it is a debug export, and starting a new game hits a runtime script error that leaves a black screen. Audio is not cleared. The font is CC BY-SA 3.0 and requires attribution.

> **Blocker:** In headless Chrome, the title screen and difficulty overlay render, but selecting a difficulty throws `Invalid access to property or key 'scene_changed'` at `res://scripts/scene_transition.gd:55`; the canvas then stays black. The playable embed is currently a title-screen demo. See [2.3](#23-runtime-smoke-test-and-blocker).

## 1. Inputs and assumptions

| Item | Value / status |
|---|---|
| Brief read | `docs/BRIEF.md` |
| `DESIGN.md` | **Missing.** Not present in the supplied folders. |
| `docs/DESIGN-RECONSTRUCTION.md` | **Missing.** Referenced by `BRIEF.md` line 13, but not present. |
| Source project | Godot 4.4 project at `../`; `project.godot` says `config/name="LeroyHughes"`, viewport 480×270. |
| Web export | `game/`; Godot runtime reports **4.4.1.stable**; PCK v2. |
| Site scaffold | `assets/`, `docs/`, `game/` populated; `css/`, `js/`, `data/` currently empty. |
| Official content | No logo/wordmark file, trailer, level names, store links, social links, press kit, or contact address supplied. |
| Audit method | Pillow decode/quantization and exact-color counts; pixel-diff provenance checks; `fontTools` name-table/outline checks; PCK header/entry parse; HTTP HEAD smoke test; headless Chrome boot test. |
| "Safe to reuse" | Means no obvious issue from repository evidence, **not** legal clearance. No art/audio license files exist in the project. |

**Assumptions**

- Source asset provenance was inferred by decoded-pixel comparison, not from export metadata.
- Percentages below are share of opaque pixels for sprites, or share of the stated crop for screenshots; they are not shares of the whole image unless stated.
- All `.webp` files in `assets/` are VP8L (lossless).
- The site will be served from `webexport/` as the document root, so the game is at `/game/`.
- The companion site is authorized to use the project's own art by the project owner; this is assumed, not documented.

## 2. Build inventory

### 2.1 Files

| File | Size | Role | Served path |
|---|---:|---|---|
| `game/index.html` | 5,402 B (5.3 KiB) | HTML shell; embeds `GODOT_CONFIG`; local splash/favicon references | `/game/index.html` |
| `game/index.js` | 285,305 B (278.6 KiB) | Godot 4.4.1 web loader/engine bootstrap | `/game/index.js` |
| `game/index.wasm` | 52,126,319 B (49.71 MiB) | WebAssembly runtime, WebGL 2 | `/game/index.wasm` |
| `game/index.pck` | 11,475,360 B (10.94 MiB) | Packed game data, 181 entries | `/game/index.pck` |
| `game/index.audio.worklet.js` | 7,298 B (7.1 KiB) | Godot audio worklet | `/game/index.audio.worklet.js` |
| `game/index.audio.position.worklet.js` | 3,149 B (3.1 KiB) | Godot audio-position worklet | `/game/index.audio.position.worklet.js` |
| `game/index.png` | 21,443 B (20.9 KiB) | 800×600 loading splash | `/game/index.png` |
| `game/index.icon.png` | 3,397,108 B (3.24 MiB) | 2048×2048 app icon; game-page favicon | `/game/index.icon.png` |
| `game/index.apple-touch-icon.png` | 46,442 B (45.4 KiB) | 180×180 iOS icon | `/game/index.apple-touch-icon.png` |
| `game/*.import` ×3 | 2,343 B total | Godot import metadata; not loaded at runtime | not requested |
| **Total** | **67,370,169 B (64.25 MiB)** | Includes 2.3 KiB of unused sidecars | |

### 2.2 Completeness and self-containment

- **PCK:** valid `GDPC` header, pack v2, Godot 4.4 header, **181 entries**: 26 scenes, 45 scripts, 42 imported resources, 39 asset import descriptors, 29 other. It includes `Level1`, `level_2`, `Level3`, `start_menu`, `options`, `end_screen`, the Kenney font data, all textures, and all eight audio resources.
- **Size manifest:** the `fileSizes` values in `index.html` match the actual byte sizes of `index.pck` (`11475360`) and `index.wasm` (`52126319`) exactly.
- **References:** every runtime `src`/`href` resolves locally. No CDN, external font, or remote runtime fetch. `gdextensionLibs` is empty, so no missing `.side.wasm`.
- **HTTP smoke test:** all six primary runtime files returned `200`; `.wasm` served as `application/wasm`, `.pck` as `application/octet-stream`.
- **Conclusion:** complete and self-contained as static files. Runtime completeness fails at the gameplay transition (below).

### 2.3 Runtime smoke test and blocker

Tested with headless Chrome 158 (WebGL 2, 1280×820) against `python -m http.server`, with the unmodified `game/` folder.

| Check | Result |
|---|---|
| Page loads, Godot boots | **PASS** — console shows Godot 4.4.1 stable, OpenGL ES 3.0 / WebGL 2 |
| Title screen renders | **PASS** — same menu structure as the current source: Continue / New Game / Options / Quit |
| Difficulty overlay renders | **PASS** — Easy / Hard copy and buttons visible |
| Start a new game | **FAIL** — console error below; canvas goes black and stays black |
| Audio autoplay | Chrome warned `AudioContext was not allowed to start`; requires a user gesture |

```
SCRIPT ERROR: Invalid access to property or key 'scene_changed' on a base object of type 'SceneTree'.
   at: change_scene_to_file (res://scripts/scene_transition.gd:55)
```

Reproduced twice: once by mouse + Enter, once by keyboard only. The script uses `await tree.scene_changed` at `scene_transition.gd:55`, `:73`, and `:91`; that property/signal is not present on `SceneTree` in the 4.4.1 runtime. The scene change is initiated, but the transition coroutine errors before `_end_transition()`, so the full-screen black overlay never fades out.

**Impact:** the site's primary Play CTA would dead-end on a black screen. Do not promise playable gameplay until the source is fixed and re-exported. This audit did not modify the source or build.

**Also observed:** the document title becomes `LeroyHughes (DEBUG)` after boot, although `index.html` says `<title>LeroyHughes</title>`. `index.js` also embeds the path `godot.web.template_debug.wasm32.nothreads.wasm`, confirming a **debug template**. Re-export in release mode before launch; debug builds include console/debug behavior and are larger.

**Suggested fix (owner):** replace the unsupported `await tree.scene_changed` with a supported wait for the engine version (for example a `process_frame`/tree signal appropriate to 4.4), or export with an engine version that provides `scene_changed`; then re-export and retest New Game, Continue, restart, and level transitions.

### 2.4 Hosting notes

- Serve over HTTP(S), not `file://`; the loader fetches `.wasm` and `.pck`.
- Required MIME: `.wasm` → `application/wasm`; `.pck` → `application/octet-stream`; `.js` → `text/javascript`.
- Threads are disabled (`GODOT_THREADS_ENABLED = false`), so COOP/COEP headers are not required by this build. If threads are enabled later, add COOP/COEP and retest.
- Gate the iframe/game load behind a click: Chrome blocks the AudioContext until a user gesture.
- The 64.25 MiB payload is not suitable for eager loading on the landing page; lazy-load on Play.

## 3. Reusable asset inventory

All assets are currently **staged, not referenced**: `css/`, `js/`, and `data/` are empty at audit time. Dimensions are decoded dimensions. "Pixel-exact" means decoded pixels match the source after format conversion; all `.webp` are lossless.

### 3.1 Backgrounds

| Destination (`assets/`) | Source (`../assets/`) | Dimensions | Size / format | Role and notes |
|---|---|---|---:|---|
| `img/backgrounds/space.webp` | `textures/additional_pics/start menu.png` | 1920×1080 | 9,374 B, lossless WebP | Deep-space star field. Pixel-exact. Best full-bleed hero/footer. |
| `img/backgrounds/galaxy.webp` | `textures/additional_pics/second_level.png` | 1920×1080 | 17,162 B, lossless WebP | Dusk mountain/nebula; pixel-exact. **Name is misleading: this is the level-2 mountain art, not a galaxy.** |
| `img/backgrounds/dusk.webp` | `textures/additional_pics/level3_bg.png` | 1800×1013 | 355,946 B, lossless WebP | Purple spiral galaxy; Lanczos downscale from 2275×1280 (decoded diff 0.0). **Name is misleading: this is level-3 art.** |
| `img/backgrounds/dawn.webp` | `textures/additional_pics/first_level.png` | 748×368 | 18,238 B, lossless WebP | Pastel dawn clouds; pixel-exact. Brightest asset; use as an accent panel, not behind body text. |

### 3.2 Screens

| Destination | Source | Dimensions | Size / format | Provenance and role |
|---|---|---|---:|---|
| `img/screens/title.webp` | No source file. Likely in-engine capture of the current title screen. | 1200×675 | 25,150 B, lossless WebP | Menu labels match current `start_menu.tscn`; hover/animation state differs from a fresh boot (Quit highlighted here, New Game selected on boot). **Provenance unverified.** Contains baked menu UI, not a clean logo. |
| `img/screens/play-01.webp` | `README.md` Screenshot (61), GitHub asset `1b0aecec-...` | 1738×985 | 45,130 B, lossless WebP | Pixel-identical to the public README image. Purple/galaxy gameplay with copper platforms and saws. |
| `img/screens/play-02.webp` | `README.md` Screenshot (53), GitHub asset `d71a36e2-...` | 1748×982 | 59,332 B, lossless WebP | Pixel-identical to the public README image. Dark space/moon gameplay. |

Note: README Screenshot (62) is an **older** title screen with START / OPTIONS / QUIT; it is not copied. Public screenshots therefore span builds; do not treat all of them as current.

### 3.3 Sprites

| Destination | Source | Dimensions | Size | Role and notes |
|---|---|---|---:|---|
| `img/sprites/player-idle.png` | `textures/player/Idle (32x32).png` | 352×32 | 1,173 B | 11-frame idle strip, 32×32 frames. |
| `img/sprites/player-run.png` | `textures/player/Run (32x32).png` | 384×32 | 1,899 B | 12-frame run strip, 32×32 frames. |
| `img/sprites/player-jump.png` | `textures/player/Jump (32x32).png` | 32×32 | 697 B | Single jump keyframe. |
| `img/sprites/player-fall.png` | `textures/player/Fall (32x32).png` | 32×32 | 679 B | Single fall keyframe. |
| `img/sprites/player-idle-8x.png` | Derived from idle frame 0 | 256×256 | 1,319 B | Exact 8× nearest-neighbor upscale, transparent padding. Use for static hero at integer sizes. |
| `img/sprites/saw.png` | `textures/other/Saw.png` | 304×38 | 2,205 B | 8-frame 38×38 saw strip; hazard. |
| `img/sprites/spike-ball.png` | `textures/other/Spiked Ball.png` | 28×28 | 474 B | Single hazard sprite. |
| `img/sprites/jump-pad.png` | `textures/other/Jump (28x28).png` | 224×28 | 536 B | 8-frame 28×28 jump-pad strip. |
| `img/sprites/checkpoint-sheet.png` | `textures/other/Start.png` | 1088×64 | 2,186 B | 17-frame 64×64 checkpoint/flag strip; source name is `Start`. |
| `img/sprites/trophy-sheet.png` | `textures/other/End (Pressed) (64x64).png` | 512×64 | 1,930 B | 8-frame 64×64 trophy strip; end-screen art. |
| `img/sprites/bomb.png` | `textures/additional_pics/bomb.png` | 36×36 | 1,908 B | Single bomb/hazard prop. |
| `img/sprites/plane.png` | `textures/additional_pics/Plane.png` | 256×256 | 16,680 B | Pixel jet sprite with red star and “301”. Decorative only; military imagery, use cautiously. |

### 3.4 UI and favicons

| Destination | Source | Dimensions | Size | Role and notes |
|---|---|---|---:|---|
| `img/ui/helmet.webp` | `textures/additional_pics/real_icon.png` | 800×800 | 446,154 B | Lanczos downscale of the 2048×2048 official app-icon art (decoded diff 0.0). Strong hero/about image. |
| `img/ui/favicon-32.png` | Derived from player art on `#10132a` | 32×32 | 501 B | Placeholder favicon; not the official app icon. |
| `img/ui/favicon-64.png` | Derived from player art on `#10132a` | 64×64 | 723 B | Placeholder favicon. |
| `img/ui/favicon-180.png` | Derived from player art on `#10132a` | 180×180 | 1,065 B | Apple touch icon placeholder. |
| `img/ui/favicon-512.png` | Derived from player art on `#10132a` | 512×512 | 2,660 B | PWA/high-res placeholder. |

### 3.5 Useful source assets not copied

| Source | Dimensions | Why it matters |
|---|---|---|
| `textures/Terrain (16x16).png` | 352×176 | Only terrain atlas; contains copper/brown, stone, grass, sand, and other tile families. Copy/crop if decorative platform strips are needed. |
| `textures/additional_pics/timer.png`, `timer_pixelated_png.png` | 240×240; 202×190 | HUD timer/clock art; not currently in the site. |
| `textures/additional_pics/f-14A.png` | 240×240 | Alternate jet art; has an ICC profile; not copied. |
| `textures/other/End (Idle).png` | 64×64 | End/trophy idle frame; not copied. |
| `textures/additional_pics/real_icon.png` | 2048×2048, 4.2 MB | Source for the helmet; too heavy to serve directly. |
| `android/build/res/mipmap-*/icon*.png` | 48–192 px variants | Official app-icon derivatives; not copied. |

## 4. Font plan

| Item | Finding / plan |
|---|---|
| Family | **Kenney Pixel Square**, Regular (name IDs: family 1, subfamily 2, full name 4, PostScript 6 `Kenney-Pixel-Square`) |
| File | `assets/fonts/kenney-pixel-square.ttf`; **25,568 B**, TrueType, 212 glyphs |
| License | Name table says **Creative Commons Attribution Share Alike**, URL `http://creativecommons.org/licenses/by-sa/3.0/`; copyright “Kenney 2011”; designer Kenney. **No standalone license file was found.** |
| Design grid | 1024 units/em; all tested outlines lie on a 64-unit grid (16×16 pixel grid); advance widths are multiples of 64. Render at **16 / 32 / 48 px** (integer multiples of 16) for crisp pixels. `lowestRecPPEM` is 8. |
| Coverage | ASCII 95/95; ©, ®, —, •, × present. En dash, →, ✓, ★ are absent; use text or SVG for those. |
| Usage | Headings, nav, buttons, labels, stat numerals, and the typeset wordmark. Uppercase for display. No faux bold or italic; only one face is supplied. `font-display: swap`; preload the TTF. |
| Body copy | System UI sans: `system-ui, "Segoe UI", sans-serif`. Do **not** use the pixel face for paragraphs or long legal text. |
| Attribution | Required. Use a visible footer/credits line: “Kenney Pixel Square © Kenney 2011, CC BY-SA 3.0”, linking to the FontStruct page and the CC deed. Keep the TTF unmodified; if it is subsetted or converted, the modified font must be shared under CC BY-SA 3.0. |
| Status | **Conditional:** usable with attribution and share-alike compliance; not public domain. Legal review not performed. |

FontStruct source URL: `http://fontstruct.com/fontstructions/show/506233/kenney-pixel-square`.

## 5. Palette extraction

Method: exact-color counts for pixel-art sprites with alpha > 128; Pillow median-cut quantization for backgrounds/screenshots; top colors reported as percentage of the stated sample. All WebP sources are lossless. Extracted colors are game-art samples; the core dark tokens in `BRIEF.md` are design mappings and are not all present in the art.

### 5.1 Source palette summary

| Source | Sample | Top colors |
|---|---|---:|
| `player-idle.png` | exact, 11 colors | `#211f30` 30.1%, `#6cd9f1` 25.8%, `#cf9e6e` 17.0%, `#2facda` 9.4%, `#b96e54` 5.4%, `#a14744` 3.3%, `#acf7fa` 2.7% |
| `play-01.webp` platform crop | exact, includes background | `#211f30` 30.0%, `#403353` 24.1%, `#a14744` 12.9%, `#b96e54` 11.7%, `#cf9e6e` 3.9% |
| `title.webp` | median cut, whole image | `#0b0f2e` 31.1%, `#7161bd` 13.6%, `#00010a` 10.3%, `#070a21` 9.8%, `#a7011b` 4.5%, `#12173d` 3.4%, `#ffffff` 2.0% |
| `play-01.webp` | median cut, whole image | `#242234` 24.0%, `#403353` 15.3%, `#211f30` 10.8%, `#793a80` 8.2%, `#71413b` 3.0%, `#a14744` 2.4% |
| `play-02.webp` | median cut, whole image | `#1f1a24` 38.1%, `#37344a` 15.4%, `#697f9e` 15.1%, `#19141c` 8.9%, `#60506c` 6.2%, `#462e5a` 4.3% |
| `space.webp` | median cut, whole image | `#12173d` 39.1%, `#00010a` 19.5%, `#070a21` 11.3%, `#0b0f2e` 10.8%, `#1d1a59` 4.1% |
| `dusk.webp` | median cut, whole image | `#242234` 31.2%, `#433356` 20.9%, `#793a80` 15.2%, `#202640` 9.5%, `#673871` 6.9% |
| `galaxy.webp` | median cut, whole image | `#09090a` 32.9%, `#1f1a24` 17.0%, `#312835` 10.0%, `#2a3245` 7.2%, `#855561` 7.1% |
| `dawn.webp` | median cut, whole image | `#95b2ff` 53.3%, `#ffc299` 8.5%, `#ff9f6f` 8.0%, `#b54d41` 7.3%, `#e8754f` 6.8% |
| `helmet.webp` | median cut, whole image | `#08090e` 14.1%, `#020305` 11.6%, `#3d444e` 11.5%, `#d8d7d8` 7.1%, `#77757b` 6.3% |

Full player palette (11 exact colors): `#211f30`, `#6cd9f1`, `#cf9e6e`, `#2facda`, `#b96e54`, `#e4c997`, `#a14744`, `#acf7fa`, `#f2bc7e`, `#ffffff`, `#fbdfb1`.

### 5.2 Proposed token mapping

| Token role | Hex | Source / evidence | Usage note |
|---|---|---|---|
| Page base | `#10132a` | `BRIEF.md`; exact background of all four favicons | Body background. Matches the brief and is darker than `space.webp`. |
| Title navy | `#0b0f2e` | `title.webp` 31.1% | Hero/footer/deep sections. |
| Space navy | `#12173d` | `space.webp` 39.1% | Full-bleed space panels. |
| Panel/plate | `#1b2142` | `BRIEF.md` only; no meaningful art sample | Cards and plates. Verify against recovered `DESIGN.md`. |
| Inset | `#252d57` | `BRIEF.md` only | Inputs, secondary surfaces. |
| Row | `#171b36` | `BRIEF.md` only | Table rows. |
| Carbon | `#07080f` | `BRIEF.md` only | Command/overlay layer. |
| Pixel outline | `#211f30` | Player 30.1%; terrain 23.8% | Borders, separators, pixel bevels. |
| Pilot cyan | `#6cd9f1` | Player 25.8%; present in 11 site images | Primary accent. Contrast on page: **11.17:1**. |
| Suit teal | `#2facda` | Player 9.4% | Secondary accent/hover. Contrast **6.99:1**. |
| Suit ice | `#acf7fa` | Player 2.7% | Small highlights only. |
| Visor tan | `#cf9e6e` | Player 17.0%; 12 site images | Warm labels/accents. Contrast **7.63:1**. |
| Platform copper | `#b96e54` | Play-01 platform crop 11.7% | Terrain borders/illustrative dividers. |
| Platform rust | `#a14744` | Play-01 platform crop 12.9% | Terrain depth/shadow. |
| Menu violet | `#7161bd` | `title.webp` 13.6% | Filled game-style button; white text passes **5.06:1**; not for body text (3.61:1). |
| Galaxy magenta | `#793a80` | `dusk.webp` 15.2%; play-01 8.2% | Decorative only; **2.38:1** on page, fails text contrast. |
| Steel | `#858d99` | `saw.png` 6.9% | Secondary metadata/metal. **5.46:1**. |
| Metal light | `#afbbc3` | `saw.png` 67.7% | Illustrative metal highlight. |
| Quit red | `#a7011b` | `title.webp` quit-button crop 92.9% | Destructive/status only; white text passes **7.89:1**. |
| White | `#ffffff` | `title.webp` 2.0%; player 1.0% | High-emphasis text/star highlights. |
| Dusk plum | `#433356` | `dusk.webp` 20.9% | Panels over galaxy art. |
| Dusk rose | `#9a5f7d` | `dusk.webp` 5.5% | Warm nebula accent. |
| Mountain rose | `#b87a7f` | `galaxy.webp` 5.2% | Level-2 sunset accent. |
| Moon slate | `#697f9e` | `play-02.webp` 15.1% | Muted blue for space-level sections. |
| Moon brown | `#1f1a24` | `play-02.webp` 38.1% | Near-black warm surface. |
| Dawn sky | `#95b2ff` | `dawn.webp` 53.3% | Bright accent panel; do not place body text on it without dark text. |
| Dawn ember | `#e8754f` | `dawn.webp` 6.8% | Warm highlight. |
| Dawn cream | `#f9e9e0` | `dawn.webp` 6.2% | Warm light accent. |

### 5.3 Brief-only tokens not sampled from art

| Token | Hex | Finding |
|---|---|---|
| Signal | `#f68d1f` | 0 exact pixels across site art. Reserved design action color. |
| Amber | `#ecab37` | 0 exact pixels. Reserved design action color. |
| Nav gold | `#e48600` | 0 exact pixels. Reserved design action color. |
| Error red | `#e60012` | 0 exact pixels; the game's quit red is `#a7011b`. Use only as briefed status color. |
| Ember | `#e68d41` | 0 exact pixels; nearest sampled tone is `#de8e4e` (terrain atlas) or `#e8754f` (dawn). Treat as a design accent, not a game sample. |
| Plate/inset/row/carbon | `#1b2142` / `#252d57` / `#171b36` / `#07080f` | Not meaningfully present; a single coincidental pixel in `dusk`/`helmet` is not palette evidence. |

**Contrast warnings:** `#793a80` and `#7161bd` fail normal-text contrast on `#10132a`; use them as fills or decoration. `#e60012` on page is 3.81:1 (large text only). The cyan/teal/visor/steel accents pass normal-text AA.

## 6. Audio and licensing flags

No audio files were copied into `webexport/assets/`. Recommendation: keep the site silent in Phase 1. Do not reuse game audio without a documented license.

| Asset | In-game role / evidence | Site status |
|---|---|---|
| `06-Starlight Zone.mp3` | 1:38, 137 kbps; ID3 title “Starlight Zone”, artist “Masato Nakamura”; used by `music_player.tscn` | **DO NOT USE.** This is the Sonic the Hedgehog “Starlight Zone” track associated with Sega; no license in the repo. Copyright risk in any site/trailer use. |
| `menu_music.mp3` | 1:05, 256 kbps, no tags | **Not cleared.** Unknown composer/source. Do not use. |
| `music.ogg` | 0:11, 1411 kbps, no tags | **Not cleared.** Do not use. |
| `timer.mp3` | 0:03, 160 kbps, no tags | **Not cleared.** Do not use. |
| `button-124476.mp3` | 1 s UI sound; filename resembles a stock-download ID | **Not cleared.** Freesound IDs 124476/21156 resolve to unrelated sounds, so the name is not proof of a Freesound license. Do not use without the source page/license. |
| `click-21156.mp3` | Sub-second UI click; matches a Pixabay CDN filename in a third-party public README | **Not cleared.** Possible Pixabay provenance, but no license record in this project. Do not use without verification. |
| `hurt.wav`, `jump.wav` | Short SFX, no tags | **Not cleared.** Do not use. |
| `Kenney Pixel Square` font | CC BY-SA 3.0 per embedded name table | **Conditional.** Attribution and share-alike; see section 4. |
| Art, screenshots, sprites | Project art plus public README screenshots; no standalone license or attribution file. `title.webp` provenance is unverified. | **Presumed authorized for the companion site; unverified.** Do not present as a press kit or redistribute separately without owner permission. |

**Recommendation:** no copied game audio. If UI sound is required, synthesize a short click with WebAudio or use a documented CC0 pack; add the license/attribution to the credits. Never use “Starlight Zone” in a trailer, background video, or demo.

## 7. Gaps and TODO

| Priority | Gap | Why it matters | Action |
|---|---|---|---|
| **P0** | Gameplay scene transition crashes to black | Primary Play CTA dead-ends; build is not playable | Fix `scene_transition.gd` for 4.4.1, re-export, retest New Game/Continue/restart; do not promise gameplay until fixed. |
| **P0** | Web export is a debug build (`LeroyHughes (DEBUG)`) | Unpolished, larger, debug/console behavior | Re-export with release templates; update `game/` as one intact replacement, not by editing files. |
| **P0** | `DESIGN.md` and `docs/DESIGN-RECONSTRUCTION.md` absent | Only the brief's token list is authoritative; no source to verify deviations | Recover or reconstruct; record deviations explicitly. Do not invent a design system. |
| **P0** | Official logo/wordmark file absent | Cannot use an official mark; `title.webp` has baked menu UI | Typeset “LEROY HUGHES!” in Kenney Pixel Square with layered outline/extrusion; label as a reconstruction; request vector from owner. |
| **P0** | Font attribution not yet on site | CC BY-SA 3.0 requires credit/share-alike | Add footer/credits line and license links; keep TTF unmodified. |
| **P0** | Audio not cleared | “Starlight Zone” is copyrighted | Keep site silent; no game audio in assets or trailer; document any future source. |
| P1 | `title.webp` provenance unverified | Hero image may not match shipped build or have permission | Re-capture from the current build or get owner confirmation; keep the provenance note. |
| P1 | No store/social/press/contact links | CTAs and footer would be dead | Keep `TODO`; mention Android v1.3.0 without linking; ask owner. |
| P1 | No trailer URL | Media section cannot show official video | Use screenshots + labelled TODO; do not fabricate a trailer. |
| P1 | Canonical level names absent | Site labels could be mistaken for canon | Use “WORLD 01/02/03” archive labels; state they are not canon. |
| P1 | Terrain/timer HUD assets not copied | No decorative platform strips or timer art | Copy `Terrain (16x16).png` and timer art only if needed; crop copper tiles, preserve atlas. |
| P1 | No gameplay coverage for dawn/Level 1, end screen, options | Visual story is incomplete | Capture from the build after the transition fix; do not fabricate. |
| P1 | Official favicon absent; current favicon is player art | Placeholder may not match brand | Use as placeholder; later generate sizes from `real_icon.png`/official icon, not by editing `game/`. |
| P2 | No credits/press-kit page | Font/art attribution and media contact missing | Add a credits section; include font, art owner, audio-not-used note. |
| P2 | Screenshot aspect ratios vary | Cropping with `cover` can cut the player/HUD | Preserve aspect or crop intentionally; produce 16:9 variants if needed. |

## 8. Deviations and risks

| Severity | Risk | Mitigation |
|---|---|---|
| **Critical** | Gameplay black screen after New Game | Fix the 4.4.1 `SceneTree.scene_changed` incompatibility and re-export release; retest. |
| High | Debug export shipped | Rebuild release; verify title no longer says `(DEBUG)` and payload shrinks. |
| High | Font is CC BY-SA 3.0, not public domain | Visible attribution, license links, no unlicensed modification; legal review if converting/subsetting. |
| High | “Starlight Zone” / uncleared audio | Do not copy; keep site silent; clear any future track in writing. |
| High | Design tokens partly unsampled | Use extracted anchors (`#6cd9f1`, `#cf9e6e`, `#211f30`, `#7161bd`) and mark brief-only tokens as design mappings; recover DESIGN.md. |
| Medium | `galaxy.webp` and `dusk.webp` names are inverted relative to source | Document the mapping in code/README; avoid guessing from filenames; rename only with all references updated. |
| Medium | `title.webp` has baked menu UI and unverified provenance | Use as a framed still, not a clean logo; prefer a fresh capture; do not claim it is official art. |
| Medium | 64.25 MiB game payload + audio autoplay gate | Lazy-load on Play; show size/loader; require a click before creating the iframe or resuming audio. |
| Medium | Magenta/violet text contrast fails | Use `#793a80`/`#7161bd` as fills/decor; use cyan/teal/visor for text; verify with WCAG. |
| Medium | No art license file | Get owner permission for site use; do not redistribute assets as a press kit. |
| Low | Screenshot aspect ratios 1.76–1.78 vs 16:9 | Preserve aspect or crop deliberately; test at mobile widths. |
| Low | Military jet sprite (red star, “301”) | Use small/decorative or omit; avoid political read. |
| Low | `.import` sidecars inside `game/` | Leave untouched; they are not runtime dependencies. |

**Bottom line for Phase 1:** the site can be designed and built against the staged assets, but the playable embed must not be marketed as working until the game is fixed and re-exported. The visual system can safely use the sampled cyan/teal/visor/copper/navy palette; the brief-only orange/red tokens should stay reserved design colors, not “extracted” game colors.

## Appendix A — remaining source image assets (not copied)

| Source group | Files | Dimensions | Sizes / format | Notes |
|---|---|---|---|---|
| `assets/textures/bg/` | `Blue`, `Brown`, `Gray`, `Green`, `Pink`, `Purple`, `Yellow` | 64×64 each | 249–552 B, PNG RGBA | Flat palette swatches; not game art. |
| `assets/textures/other/` | `End (Idle).png`; `Idle.png` | 64×64; 28×28 | 913 B; 256 B, PNG RGBA | Alternate end/idle frames; not copied. |
| `assets/textures/additional_pics/` | `f-14A.png`; `timer.png`; `timer_pixelated_png.png` | 240×240; 240×240; 202×190 | 26,252 B; 33,262 B; 19,126 B, PNG RGBA | Alternate jet and timer HUD art. `f-14A` has an ICC profile. |
| `assets/textures/additional_pics/` | `Icon.jfif`; `real_icon.jfif`; `real_icon.png.jfif`; `real_icon.png` | 2048×2048 each | 566,804 B; 837,600 B; 837,600 B; 4,194,536 B; JPEG/PNG | Helmet/app-icon derivatives. `real_icon.png` is the source for `helmet.webp`. |
| `touch_controls/` | `dpad_element_east`, `_south`, `_west`; `menu.png` | 64×64; 128×64 | 424–491 B; 618 B, PNG | Mobile-control overlay art; not needed for the site. |
| `android/build/res/mipmap*` | 12 launcher PNGs (`icon`, `icon_foreground`) | 48×48 to 432×432 | 4.7–185 KB, PNG RGB | Android launcher derivatives; not site assets. |
| `assets/audio/Icon.jfif` | Duplicate icon image | 2048×2048 | 553.5 KB, JPEG | Misplaced in the audio folder; not copied. |
