# Reference Analysis & Redesign Notes (v2 — Apple-inspired)

## Sources inspected before the redesign

### 1. `exhibition-background.gif.gif` (project root)
- Format: animated GIF, 552 × 309 px, 9 frames at 180 ms per frame (~1.6 s loop), 401 KB.
- Visual: deep black / dark plum field with silky dusty-pink light waves and fine particles.
- Decision: used **directly as the animated hero background** via an `<img>` with
  `object-fit: cover`. No conversion to a static image; the GIF animation is preserved.
- Because the source is small, the image is scaled with a slow CSS `hero-drift` transform
  and veiled with a dark gradient for text contrast. The original file was left untouched;
  a copy lives at `assets/img/backgrounds/exhibition-background.gif`.

### 2. `Portfolio-Example.html` (project root — read-only reference)
Your earlier portfolio is a single 1.9 MB HTML file. Observations used as reference only:
- Full-viewport entrance with oversized name typography and a simple top bar.
- A persistent dock listing the ten sections; every section reachable directly.
- Section blocks built around an eyebrow, an editorial heading and an image-led lead.
- Generous vertical spacing between sections, consistent left alignment, serif + sans mix.
What changed for the new design: minimal translucent top navigation, calm centred cinematic
hero, Apple-style dark surfaces instead of cards everywhere, sans-serif headings with
serif-italic accents, and a numbered directory instead of a fixed dock.
`Portfolio-Example.html` was not modified and is excluded from deployment via `.gitignore`.

## New design system (v2)

- **Palette:** Obsidian `#100B12`, Deep Plum `#251522`, Dark Aubergine `#382033`,
  Dusty Pink `#D88EAE`, Soft Rose `#BC7899`, Soft Ivory `#F5EAF0`, Muted Grey `#A99DA8`.
  Dark tones dominate; pink appears only as accent text, hairlines, glow and small marks.
- **Contrast checks (measured):** Ivory on Obsidian 16.6:1; Muted on Obsidian 7.49:1;
  Pink on Obsidian 7.79:1; Muted on Plum 6.68:1; Muted on Aubergine 5.68:1;
  Pink on Aubergine 5.90:1; Rose on Obsidian 5.83:1. Automated page audit: 0 contrast
  failures across all 12 pages.
- **Typography:** Instrument Sans (600) for large headings with tight tracking; Instrument
  Serif italic for editorial accents; Instrument Sans body, comfortable 1.65–1.75 line height.
- **Components:** rounded "quiet surface" tiles (24 px radius), pathway panels, selected
  career panel, vertical milestone timeline with numbered dots and spec rows, reflection
  Q&A rows, evidence archive cards with gradient plates, project showcase with conceptual
  plates, APA reference list, pager, dark glass footer.
- **Backgrounds:** obsidian/plum layered gradients, soft radial glows, fine curved rings on
  page heroes, subtle fixed film grain; the old pink grid textures were removed.
- **Motion:** GIF hero drift, initial hero rise, IntersectionObserver reveals, hover lifts
  and arrow shifts, smooth scrolling; all disabled under `prefers-reduced-motion`.
- **Assets:** hero GIF at `assets/img/backgrounds/exhibition-background.gif`; favicon
  refreshed to the new palette. No personal photos or screenshots were invented.
