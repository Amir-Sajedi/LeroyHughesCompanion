# Leroy Hughes — Orbital Companion

A static companion archive for **Leroy Hughes**, a hand-crafted 2D platformer about a small pilot crossing three hostile orbits. The site packages the supplied Godot web export, a field guide, a spoiler-light world archive, a source-backed devlog, credits and the project's design system. It covers the official web version v1.3 and the Android and Windows ports.

The companion was built to sit beside the game, not in front of it: the game downloads only when requested, the export under `game/` is untouched, and missing information is labelled as an open item instead of invented.

## Run it

There is no build step, package manager or backend.

```powershell
cd webexport
python -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173/>. A local server is recommended for the in-browser game; the rest of the site also opens correctly by double-clicking `index.html`.

To publish on GitHub Pages, serve the repository root. Keep `game/`, `assets/`, `css/`, `js/` and the HTML pages together so the relative paths continue to resolve.

## Official links

- **Web version v1.3:** <https://leroyhughes-game.manamir4179-cseys.arvanedge.ir/>
- **Android and Windows ports:** <https://github.com/Amir-Sajedi/LeroyHughes/releases>
- **Amir Sajedi on GitHub:** <https://github.com/Amir-Sajedi>

## Structure

```text
webexport/
  index.html            Home / overview
  play.html             Launch bay and framed game
  guide.html            Controls, difficulty and survival field guide
  world.html            World archive and hidden-message transcript
  devlog.html           Source-backed dispatches with filters
  about.html            Dedication, credits and open items
  style-guide.html      Internal design-system reference
  css/
    tokens.css          Palette, type, spacing, bevels, motion tokens
    base.css            Reset, typography, layout primitives
    components.css      Shared shell, navigation, buttons, panels, footer
    pages.css           Page layouts and responsive rules
  js/main.js            Shared header/footer, mobile nav, filters, game frame
  data/game.json        Verified game facts mirror
  assets/               Fonts, backgrounds, sprites, UI art and screenshots
  game/                 Supplied Godot web export — do not edit
  docs/                 Brief, asset audit and design reconstruction
```

The site is deliberately static-first. Page copy lives in the HTML so every page remains readable from `file://`, and `data/game.json` is a machine-readable mirror of the verified facts rather than a runtime dependency.

## Content and sources

Content was checked against the Godot project and the supplied export: three numbered levels, Easy/Hard difficulty, the 90-second Hard timer, the World 02 hidden message, the in-game credits and the build's known debug-export error. The archive uses neutral labels (`World 01`, `02`, `03`) because the project does not ship canonical level names.

No official wordmark, key art, trailer, press kit, canonical level names or dedicated contact address was present. Those remain TODOs rather than fabricated assets. The project's `README` identifies **Amir Sajedi** as designer, **AlpheX** as company, and **6/5/2025** as the recorded date. Official version links are listed above.

## Fonts and audio

- **Kenney Pixel Square** © Kenney 2011, licensed **CC BY-SA 3.0**. Source: <http://fontstruct.com/fontstructions/show/506233/kenney-pixel-square>. Attribution is included in the footer and on the about page.
- The site uses the system sans-serif stack for long paragraphs and the game's pixel face for display and interface text.
- **No game audio is used.** The available audio is uncleared and one track is copyrighted, so the companion ships silent.

## Accessibility and behaviour

- Responsive around 360 px, 768 px and 1440 px.
- Keyboard-visible focus, a skip link, a labelled and titled game frame, 44 px minimum touch targets and reduced-motion support.
- Mobile navigation closes with Escape; devlog filters expose `aria-pressed` state and support left/right arrow keys.
- The game iframe is click-to-boot so the page does not eagerly download the ~64 MB export.

## Known issues and TODO

- [ ] **Debug export crash (P0).** The supplied build identifies itself as a debug export. Starting a new game can stop at `SceneTransition.change_scene_to_file` with `Invalid access to property or key 'scene_changed' on a base object of type 'SceneTree'`, leaving the canvas black. The correct fix is a release re-export from the Godot project. `game/` was intentionally not patched.
- [ ] Replace the debug web export once a tested release build exists.
- [ ] Add an official logo/wordmark, key art, trailer and canonical level names if the project publishes them.
- [ ] Add a press kit, social accounts and a dedicated contact address when available.
- [ ] Confirm release notes and dates for the web build; `data/game.json` records only source-backed facts.
- [ ] Clear and license game audio before adding a soundtrack.
- [ ] Re-run the 360/768/1440 visual and keyboard checks after any future content change.

## Project documents

- `docs/BRIEF.md` — resolved inputs, scope and open questions.
- `docs/audit.md` — asset inventory, licensing and export findings.
- `docs/DESIGN-RECONSTRUCTION.md` — the missing `DESIGN.md`, reconstructed from the master brief and recorded here.

Game assets and the game itself remain the property of their respective owner. The font is used under CC BY-SA 3.0. No license is asserted over the game export.
