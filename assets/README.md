# assets/ — how this folder is organised

All paths used by the site are relative to the project root (e.g. `assets/css/tokens.css`).

- `css/` — design tokens, base styles, components, page compositions, print styles
- `js/` — vanilla JavaScript (no frameworks): navigation, overlays, motion, project dialogs
- `fonts/` — self-hosted woff2 files (Instrument Serif, Instrument Sans) with licences
- `img/backgrounds/` — background assets; includes `about-me-bg.jpg` (supplied About Me background, unmodified copy of project-root original), `bg-first-page.png` (supplied landing-page landscape, unmodified copy of project-root `bg-first-page.png`, 1457×1079 RGB PNG) and the animated exhibition GIF used only in the footer
- `img/projects/` — real project screenshots for Room 04, organised into `unipass/` (4),
  `unitrade/` (4), `learntrace/` (6), `ez-rental/` (2) and `rumahrasa/` (7) = 23 unique images.
  Every file is a byte-identical copy (SHA-256 checked) of the owner's root originals; originals
  were not renamed, edited or deleted. `learntrace/` contains six unique screenshots; the two
  exact duplicates supplied at root (`LEARNTRACE 2.jpeg`, `LEARNTRACE 5.jpeg`) are not repeated.
  MoneyTwin AI has no supplied screenshots anywhere in the project, so `assets/img/projects/`
  has no `moneytwin/` folder and Room 04 keeps the honest “Screenshot required”
  `assets/img/projects/moneytwin-dashboard.webp` placeholder. Adding real MoneyTwin images there
  (or extending `PROJECT_GALLERIES` in the builder and rebuilding) would replace it.
- `img/evidence/` — the owner's supplied certificates, award documents, event photographs,
  posters, project screenshots and one PDF certificate, organised into 20 collection folders
  (deans-award, topcoders-2026, apms, kadar, kawad-teras, perbarisan-bulanan, lkt, merdeka-68,
  suara-wataniah, kehidupan-wataniah, serikan-harapan, csr-kita-prihatin, cimic,
  webinar-hackers-ai, utm-digital-skills, ez-rental, rumahrasa, learntrace, certificates). The
  56 unique JPEGs and the four PDFs are byte-identical copies (SHA-256 checked) of the owner's root
  originals; the originals were not renamed, modified or deleted. Two root files (LEARNTRACE 2
  and LEARNTRACE 5) are exact SHA-256 duplicates of already-shown LearnTrace screenshots and
  were not copied or displayed again. Original filenames with spaces are retained, so the
  generated HTML URL-encodes them. In `certificates/`,
  `introduction-to-ai-coursera.png` is a non-destructive 170 dpi render of the first page of the
  supplied PDF `CERTIFICATE COURSERA GOOGLE AI ESSENTIAL4.pdf` (whose visible content is the
  Coursera/Google “Introduction to AI” certificate dated 19 November 2026) used for the gallery
  and lightbox; the original PDF is preserved alongside it and linked from the card. Three further
  Coursera certificates are preserved byte-identically in the same folder with uncropped 170 dpi
  page renders: `CERTIFICATE Coursera YIJG0NF77AL2.pdf` →
  `google-ai-essentials-specialization-coursera.png`, `Coursera 28RHWB62XWW4.pdf` →
  `discover-the-art-of-prompting-coursera.png`, and `Coursera 0DCQ36U05AN7.pdf` →
  `stay-ahead-of-the-ai-curve-coursera.png` (all dated 19 November 2026).
- `img/profile/` — portrait photograph; `miera-picture.jpeg` is the supplied actual portrait (unmodified copy) used by the About Me flip card
- `img/icons/` — custom monoline SVG icons
- `img/icons/tech/` — verified technology marks used by the Room 03 Technical Skills
  grid. Brand marks are from [Simple Icons](https://simpleicons.org/) (CC0 1.0),
  with the MySQL dolphin mark from the Iconify `logos` set and the OWASP ZAP bolt
  derived from the official logo at `zaproxy.org`; these paths are
  inlined into the generated `index.html` so icons inherit the site's charcoal and
  dusty-rose palette. `network.svg`, `webapi.svg` and `netsec.svg` are original monoline
  icons for conceptual skills, not brand logos. All trademarks remain the property of
  their respective owners and are used here for identification only.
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
