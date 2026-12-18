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
