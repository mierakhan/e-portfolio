# assets/ — how this folder is organised

All paths used by the site are relative to the project root (e.g. `assets/css/tokens.css`).

- `css/` — design tokens, base styles, components, page compositions, print styles
- `js/` — vanilla JavaScript (no frameworks): navigation, overlays, motion, project dialogs
- `fonts/` — self-hosted woff2 files (Instrument Serif, Instrument Sans) with licences
- `img/backgrounds/` — background assets; includes `about-me-bg.jpg` (supplied About Me background, unmodified copy of project-root original) and the animated exhibition GIF
- `img/projects/` — real project screenshots, e.g. `learntrace-dashboard.webp`
- `img/evidence/` — certificates, award documents, event photos, resume (PDF or JPG/WebP)
- `img/profile/` — portrait photograph; `miera-picture.jpeg` is the supplied actual portrait (unmodified copy) used by the About Me flip card
- `img/icons/` — custom monoline SVG icons
- `img/doors/` — the four original exhibition door illustrations used by the
  "Four main exhibition doors" Career Exploration section (Room 05). `pintu-pink.png`, `pintu-hijau.png`,
  `pintu-purple.png` and `pintu-gold.png` are byte-identical copies of the
  originals in `Downloads/` (1024×1536, never edited). `pintu-purple-trim.png`
  is a derived display copy of Pintu Purple with its baked-in checkerboard
  background removed to alpha, because the source RGB PNG had no transparency.
  The site references the originals for Pink, Hijau and Gold, and the trim for
  Purple; proportions and quality are preserved.

Rules: lowercase kebab-case filenames, no spaces, images <= 1600px wide and <= 300KB
where possible (WebP preferred; PNG for crisp UI text). Missing images are never
referenced by `<img>`; the site renders a designed placeholder frame with the expected
path until the file is supplied. Do not add stock or AI-generated images as personal
evidence.

See `../docs/CONTENT-INVENTORY.md` section 10 for the exact list of files expected.
