# Reference Analysis & Layout Alignment Notes (v3)

## References inspected (read-only)

### Portfolio-Example.html — PRIMARY LAYOUT REFERENCE
Single-file previous portfolio (1.9 MB), rendered and measured in headless Edge at 1440×900:

- Top bar: 56 px, contextual label left ("Entrance" / section name), clock + `>_` + progress % right.
- Hero: 100 vh split — eyebrow, huge serif name (260 px, Instrument Serif), italic subtitle,
  paragraph, uppercase pill CTA on the left; large arched portrait frame with caption on the right;
  horizontal section ticker along the bottom.
- Floating dock: 529 × 58 px rounded bar at bottom centre with 11 icon links (top + 10 sections),
  one active icon highlighted; on mobile it becomes a small floating "Rooms" pill.
- Ten full-width sections in order (About me, Academic Background, Technical Skills, Projects,
  Career Exploration, Career Development Plan, Future Prospects, Reflection, Supporting Evidence,
  References), alternating light/dark backgrounds (heights 863–4,208 px, total ≈19,575 px).
- Each section: small “ROOM 0X” kicker, serif title 104 px, one-line subtitle, hairline rule.
- Section patterns: About two-column arch + "Hello, I am Miera" + meta grid + topic tabs + feature
  panel; Academic vertical timeline boxes; Skills card vault + transferable pills + gap cards;
  Projects sticky intro + horizontal gallery; Career four arch cards + tabbed detail; Plan
  horizontal "The Road Ahead" milestone timeline; Future accordion; Reflection left heading +
  essay column; Evidence filter chips + card grid; References APA list.
- Footer: simple full-height "Back to the entrance ↑".
- Original colours (cream/green/burgundy) are NOT reused.

### exhibition-background.gif.gif — atmosphere reference
552 × 309 px, 9 frames × 180 ms, dark plum/black with silky pink light waves and particles.
Used directly as the animated hero background and at low opacity in the footer. Original untouched.

## What changed from the previous (v2) iteration

| Area | v2 (Apple landing style) | v3 correction (reference layout) |
|---|---|---|
| Architecture | 10 separate room pages + landing homepage | Single continuous page with 10 anchored sections (old pages redirect to `#room-N`) |
| Header | Brand + nav links + Index pill | 56 px bar: section label left; clock / `>_` / progress right |
| Hero | Centred wordmark | Split: serif name + subtitle + CTA left; arched portrait frame right; ticker |
| Navigation | Header Index dialog only | Floating bottom icon dock with active states (Index overlay retained) |
| Section headers | Sans headings | Oversized serif titles (up to ~104 px) + ROOM 0X kicker + subtitle + rule |
| Backgrounds | Minimal all-black bands | Alternating deep-plum / obsidian sections with dashed star-chart curves + GIF |
| Skills | Tile grid | Vault cards, transferable pills, four gap cards |
| Projects | 3 static cards | Sticky intro + horizontal snap gallery of 6 + detail dialogs |
| Career | Long static page | Arch pathway selector + tabbed panels + comparison table |
| Plan | Vertical timeline | "The Road Ahead" + horizontal four-milestone timeline |
| Future | Tiles | Accordion |
| Evidence | Static grouped cards | Filter chips + grouped archive grid |
| Type | Sans display | Instrument Serif display + Instrument Sans body (closer to reference) |

## Verification summary

- 1440 / 1024 / 768 / 390 widths: no horizontal overflow, one h1, no broken images (index + 404).
- Accessibility audit: 0 findings (contrast, heading order, names, target sizes, duplicate IDs).
- Interactions: bar label/progress, dock active state, About tabs, Career tabs, evidence filters,
  accordions, project dialogs (centred, focus-trapped, Escape/close), index dialog, mobile Index,
  smooth anchor scroll, redirects (`projects.html` → `index.html#room-4`).
- GIF animation verified (pixel change between frames with CSS animations frozen).


## v3.1 — Four Main Exhibition Doors (directory)

Placed directly below the hero (`#doors`), replacing the hero CTA target. Four original
illustrations added by the owner are shown at full quality (1024×1536 PNG) on a dark cinematic
plum/obsidian surface with a restrained dusty-pink ambient glow behind each frame and a
soft drop shadow. No flowers, icons or CSS doors were generated — the supplied artwork is the
only visual. Hover/focus: gentle 4% scale, 12px lift, +8% brightness, pink halo fade-in and a
serif label colour shift; reduced-motion disables all of it.

Mapping (all ten sections covered exactly once):

| Door | Asset | Label | Rooms / sections |
|---|---|---|---|
| 01 | Pintu Pink | The Identity | 01 About me, 02 Academic Background |
| 02 | Pintu Hijau | The Capabilities | 03 Technical Skills, 04 Projects |
| 03 | Pintu Purple | The Career | 05 Career Exploration, 06 Career Development Plan, 07 Future Prospects |
| 04 | Pintu Gold | The Perspective | 08 Reflection, 09 Supporting Evidence, 10 References |

Clicking a door (or pressing Enter on it) opens a native `<dialog>` with a 3D door-swing
animation (rotateY with left hinge), a warm threshold glow behind it, and a list of the assigned
rooms. Each room link closes the dialog and smooth-scrolls to that section; Close button,
backdrop click and Escape also close it. Without JS the doors remain normal anchor links to the
first room. Layout: 4 columns ≥ 901px, 2×2 grid ≤ 900px, gap and type scaled at ≤ 760px.

Asset handling: byte-identical copies of the four Downloads originals were placed in
`assets/img/doors/` (verified by SHA-256; Downloads untouched). Pink/Hijau/Gold already had
transparent alpha. `pintu purple.png` was RGB with a grey/white painted checkerboard baked
into the image; a derived copy `pintu-purple-trim.png` was produced by flood-filling the
neutral-light checkerboard connected to the border to transparency (no geometry or artwork
changed) and is the version rendered on the site. The original copy remains alongside it.

### the-exhibition-horizontal-projects.html — inspection finding

Located at `C:\Users\nsham\Downloads\the-exhibition-horizontal-projects.html` (537 KB).
It is a complete standalone earlier build of this same portfolio (title "Miera — The Exhibition:
A Personal Digital Universe"), with 7 sections, 6 project dialogs, the same six projects
(UniPass, UniTrade, LearnTrace, EZ Rental, RumahRasa, MoneyTwin AI) and CSS-only conceptual
UniPass preview mockups; it loads Three.js from a CDN and Google Fonts externally.

**Relevance verdict:** relevant only as a design/content reference for the project showcase —
it is not an image asset and was not used as a door. The current site already implements the
same horizontal snap-gallery plus project dialogs natively without external CDNs, so nothing
from it was embedded or copied into the deployed site.
