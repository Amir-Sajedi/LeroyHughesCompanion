# Design Reconstruction — Dark Mission-Control Translation

`DESIGN.md` was not supplied. This file records the specifications that the site actually follows. It is reconstructed from the master prompt's dark-theme mapping and component inventory. The game's pixel-art language wins where the two disagree.

## 1. Translation rules

The original system is a light “Nintendo.com circa 2001” language: beveled metal plates, carbon command slabs, a dual nav, a right action rail, section label bars, chamfered corners, dense modular grids, and rationed warm color that only means action.

The companion site is dark. Structure and component vocabulary are preserved; colors are translated.

| Original token | Site token | Value | Role |
|---|---|---|---|
| canvas `#7a8aba` | `--c-canvas` | `#10132a` | page body |
| periwinkle `#8ba1d4` | `--c-plate` | `#1b2142` | raised plates |
| sky / canvas-soft | `--c-plate-soft` | `#252d57` | subnav strip, inset fills |
| platinum `#dedede` | `--c-inset` | `#171b36` | list rows, inset content |
| chrome-indigo `#3d4f97` | `--c-line-strong` | `#3d4f97` | bevel shadow line |
| bevel top highlight | `--c-bevel-light` | `#6f84c7` | 1px edge light |
| carbon `#21242e` | `--c-carbon` | `#07080f` | nav, rail commands, footer |
| ink | `--c-text` | `#e6e9f5` | text on dark |
| secondary ink | `--c-text-2` | `#9aa6d6` | secondary text |
| signal `#f68d1f` | `--c-signal` | unchanged | primary action only |
| amber `#ecab37` | `--c-amber` | unchanged | secondary warm signal |
| nav-gold `#e48600` | `--c-nav-gold` | unchanged | nav active edge |
| primary red `#e60012` | `--c-danger` | unchanged | errors only |
| systems teal | `--c-teal-deep` | `#0f3a47` | page hero tint |
| games red | `--c-red-deep` | `#4a1618` | page hero tint |

## 2. Pixel-art additions

Sampled from the game art and audit:

| Token | Value | Role |
|---|---|---|
| `--c-space` | `#0b0f2e` | deepest space panels |
| `--c-space-2` | `#12173d` | starfield panel base |
| `--c-outline` | `#211f30` | pixel-art outline color |
| `--c-pilot` | `#6cd9f1` | pilot / info accent |
| `--c-suit` | `#2facda` | suit teal |
| `--c-visor` | `#cf9e6e` | visor tan |
| `--c-steel` | `#858d99` | metal / secondary metadata |
| `--c-ember` | `#e68d41` | terrain ember (decorative, not an action color) |
| `--c-violet` | `#7161bd` | game menu violet (fills only) |

## 3. Rules

1. **Warm means action.** Only primary buttons, active nav indicators, and live status use signal/amber/nav-gold. Everything else is indigo, steel, or game accents.
2. **Hard edges only.** No blurred box-shadows. Outlines are 1px bevel light / shadow lines. “Shadows” are offsets with 0 blur.
3. **Chamfers, not pills.** Use 45° `clip-path` cuts on plates and tabs. Border-radius is capped at 2px and only for tiny details.
4. **Dense grid.** Desktop content max-width 1000–1100px; 12-column logical grid, 8px base rhythm, 48px section spacing. Right rail is 240px on desktop and stacks below 980px.
5. **Type.** Kenney Pixel Square for display, nav, labels, and numeric data, at 16/32/48/64/96px where possible. Body copy uses a system sans for legibility; this is the only deliberate body-type substitution. Uppercase tracked labels everywhere.
6. **Texture.** Carbon layers carry a hard halftone dot pattern. No gradients that read as soft glows. Pixel art retains `image-rendering: pixelated`.
7. **Motion.** Only step-based sprite idle, bevel press offset, and small nav indicator transitions. Respect `prefers-reduced-motion`.
8. **Responsive.** At 980px the rail stacks under content. At 720px dual nav collapses to one carbon bar with a menu toggle; touch targets ≥44px.
9. **Accessibility.** AA contrast, visible solid focus outline, semantic landmarks, alt text, one h1 per page, iframe title and documented focus escape.
10. **Game wins.** The site never uses generic “tech” gradients or soft neon where the game's flat, dithered pixel language would read better.

## 4. Missing-source deviations

- Original DESIGN.md would likely specify Arial as body and an optional pixel face. We use the game's pixel face for UI/display and a system sans for paragraphs only.
- No official wordmark file exists. The hero wordmark is typeset in Kenney Pixel Square with a CSS text-stroke and hard offset shadow, matching the title screen's white/blue/black construction.
- The original system's fixed desktop width is replaced with a 1000–1100px max-width responsive shell.
- The original warm signal colors are kept literally; the surrounding chrome is darker than the source.
- The game export is a debug build with a known scene-transition error. The site preserves it untouched in `/game/` and flags the build status honestly.
