# THE EXHIBITION — Architecture & Design System Proposal

Status: BUILT (v4) — single-page exhibition, all ten rooms implemented; see README.md
Version: 1.3 — v4 palette (Blush #E9AFC3 · Soft White #FDF9FA · Charcoal #171419 · Dusty Rose #C96F91)
on the Portfolio-Example reference layout. The earlier architectural notes below are retained
as a historical record; the live design system and v4 changes are documented in
`docs/DESIGN-NOTES.md` and implemented in `assets/css/tokens.css`, `exhibition.css` and `reference-v4.css`.
Project root: `C:\Users\nsham\Documents\The-Exhibition`

Note on terminology: the final build follows the owner's fast-build direction — a
numbered editorial directory of ten sections. The "rooms" / door motif from the earlier
concept was removed from all visible copy and graphics; internal CSS/JS class names and
file names were kept unchanged to avoid breaking links.

---

## 1. Concept & art direction

**Concept:** a curated editorial exhibition, not a student portfolio. Each of the ten
required sections is a "room" in a gallery; the homepage is the entrance hall and
floor plan. The visitor moves from a dark, theatrical entrance into lit,
paper-white editorial rooms with blush-pink walls and back to charcoal for
reflective moments.

**Mood:** Kinfolk / gallery catalogue / fashion-editorial restraint.
Oversized serif display type, tiny tracked-out uppercase labels, thin rules,
asymmetric grids, huge room numerals, generous negative space, real texture.

**Pink is treated like wall paint and ink — never like candy.** It appears as
large calm fields, hairlines, numerals, annotations and hover states. Charcoal
does the heavy lifting for contrast and authority. The result reads premium and
artistic, not feminine-cliché or childish.

**Retired:** the old obsidian / navy / deep-teal identity from earlier drafts.
Nothing from that palette carries over.

**Avoid:** gradient-blob backgrounds, emoji, bubbly rounded cards, drop-shadow
card grids, stock icons, "Hi, I'm X 👋" hero copy, rainbow tech logos, auto-playing
carousels, invented photos or screenshots.

---

## 2. Design system

### 2.1 Colour tokens

Core palette (exactly as supplied):

| Token | Hex | Role |
|---|---|---|
| `--ink` | `#171419` | Charcoal. Primary text on light, dark section base. |
| `--paper` | `#FDF9FA` | Soft white. Light section base, text on dark. |
| `--blush` | `#E9AFC3` | Blush pink. Feature fields, grids, large numerals, highlights. |
| `--rose` | `#C96F91` | Dusty rose. Rules, hover, large accents, text on charcoal. |

Derived support tokens (accessibility + depth, all within the same family):

| Token | Hex | Role |
|---|---|---|
| `--ink-muted` | `#5B535C` | Secondary text on light (7.09:1 on paper). |
| `--ink-deep` | `#0F0D11` | Footer / vignette depth. |
| `--paper-muted` | `#C9C2C6` | Secondary text on charcoal (10.44:1). |
| `--rose-ink` | `#A65274` | Small accent text / links on light (4.93:1 on paper). |
| `--blush-wash` | `#F7E4EC` | Tinted panel inside light sections. |
| `--line-light` | `rgba(23,20,25,.14)` | Hairline rules on light. |
| `--line-rose` | `rgba(201,111,145,.35)` | Hairline rules / grid on dark. |

**Contrast rules (measured, WCAG 2.1):**

| Pair | Ratio | Use |
|---|---|---|
| Charcoal on Soft White | 17.48:1 | Body text (AAA) |
| Charcoal on Blush | 9.90:1 | Body text on pink fields (AAA) |
| Soft White on Charcoal | 17.48:1 | Body text on dark (AAA) |
| Blush on Charcoal | 9.90:1 | Display numerals, eyebrows (AAA) |
| Dusty Rose on Charcoal | 5.36:1 | Accent text on dark (AA) |
| Dusty Rose on Soft White | 3.26:1 | **Large text ≥24px / rules / UI only — never body copy** |
| `--rose-ink` on Soft White | 4.93:1 | Small links / labels on light (AA) |
| `--ink-muted` on Blush | 5.19:1 | Secondary text on pink |
| Dusty Rose on Blush | 1.85:1 | **Forbidden for text** |

Never place blush text on paper or rose text on blush. Blush and rose are
background/decorative colours; charcoal or paper is the text colour on them.

### 2.2 Typography

- **Display / editorial:** `Instrument Serif` (regular + italic). Huge headlines,
  room titles, numerals, pull quotes, drop caps. Tracking `-0.02em`, line-height `0.95–1.05`.
- **Body / UI:** `Instrument Sans` (400, 500, 600, italic). Paragraphs, nav, labels,
  tables, buttons.
- **Label microtype:** Instrument Sans 600, uppercase, `0.16em` tracking, `12–13px`.
- **Numerals:** Instrument Serif for room numbers (01–10), tabular figures for tables.

Both families are open-licence (OFL) and will be **self-hosted** as `.woff2` in
`assets/fonts/` with `@font-face` + `font-display: swap` + metric-friendly
fallbacks (`Georgia`, `system-ui`). No external font requests at runtime.

Fluid scale:

| Step | Clamp | Use |
|---|---|---|
| Display XL | `clamp(3.5rem, 10vw, 9rem)` | Homepage wordmark |
| Display | `clamp(2.6rem, 6vw, 5rem)` | Page titles |
| H2 | `clamp(1.9rem, 3.6vw, 3rem)` | Section headings |
| H3 | `clamp(1.35rem, 2.2vw, 1.9rem)` | Card / room headings |
| Lead | `clamp(1.15rem, 1.6vw, 1.4rem)` | Intro paragraphs |
| Body | `1.0625rem` / 1.65 | Running text, max 68ch |
| Small | `0.875rem` | Captions, metadata |

### 2.3 Layout, spacing, shape

- 12-column editorial grid; container `min(1280px, 92vw)`; gutters `clamp(16px, 2vw, 32px)`.
- Asymmetric compositions: 7/5, 5/7 and 8/4 splits; content rarely centred except the entrance.
- Spacing scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Section padding `clamp(5rem, 12vh, 9rem)`.
- Corners: near-square (2px) for cards, frames and images to keep the editorial feel;
  pills reserved for small tags and status chips only.
- Borders: 1px hairlines everywhere instead of shadowed cards. Depth comes from
  layered backgrounds, overlap and scale, not elevation.
- Breakpoints: `1200`, `960`, `720`, `520` (desktop → tablet → mobile).

### 2.4 Texture & layered backgrounds (the "richness" layer)

Every section is built from stacked, cheap, purely CSS/SVG layers — no heavy images:

1. **Base colour** (charcoal, paper, or blush).
2. **Exhibition grid** — 1px blush/rose lines every 80px with a fine 16px subdivision,
   masked with a radial or linear fade so the grid dissolves toward the edges.
3. **Grain / paper** — inline SVG `feTurbulence` noise data-URI, `soft-light`,
   opacity 4–7%, fixed so it reads as a physical surface as the page scrolls.
4. **Light falloff** — soft radial glow (blush on dark, white on paper) plus a
   vignette at the corners for depth.
5. **Oversized background glyph** — low-opacity room numeral or outlined wordmark
   bleeding off the edge behind the content.
6. **Hairline frame** — optional inset 1px rule offset from the viewport edge,
   like a mat/mount around a print.

Per-section recipes:

- **Charcoal rooms:** charcoal base + dusty-rose grid fading to centre + blush radial
  glow top-right + grain + giant blush outline numeral.
- **Paper rooms:** soft white + very faint blush grid at the margins + paper grain +
  dusty-rose hairlines + a single blush field block for emphasis.
- **Blush rooms:** blush base + deeper rose grid + paper grain + charcoal text and
  a charcoal panel for counterweight.

### 2.5 Components

Shared components (CSS classes, no framework):

- `Skip link` — visible on focus.
- `Site header` — wordmark, primary links, "Rooms" trigger, scroll progress hairline.
- `Rooms overlay` — full-screen floor-plan menu (01–10), keyboard + focus-trapped.
- `Entrance hero` — layered CSS/SVG "paper sculpture" + huge wordmark + scroll cue.
- `Section heading block` — eyebrow (`Room 03 — Component E`), numeral, title, rule.
- `Floor-plan row` — numbered link list with hover preview and arrow.
- `Project card` — conceptual cover artwork (CSS/SVG, clearly labelled "illustration,
  not a screenshot"), status chip, stack tags; opens `Case-study dialog`.
- `Dialog` — native `<dialog>` with focus return, Esc to close.
- `Info card` / `Vault item` — bordered content blocks and expandable detail panels.
- `Pathway card` — career pathway with responsibilities / skills / quals columns.
- `Skill table` — responsive comparison table (requirement, current capability, evidence, gap).
- `Milestone timeline` — horizontal on desktop, vertical on mobile, with detail dialog.
- `Evidence card` — file slot with explicit "Document pending" state.
- `Reference list` — APA entries with a copy-citation button.
- `Room pager` — Previous / Next room navigation at the foot of every page.
- `Placeholder frame` — styled empty frame with caption and expected asset path;
  never a broken `<img>`.

### 2.6 Motion

Vanilla JS only, all gated behind `prefers-reduced-motion`.

- Scroll reveals: `IntersectionObserver`, 16–24px rise + fade, 500–700ms,
  staggered 60ms. Elements are visible by default and only animated when JS runs.
- Hover: 200–350ms `cubic-bezier(.2,.8,.2,1)` — underline draws, arrow slides,
  floor-plan row fills with blush, project cover lifts slightly.
- Entrance: wordmark lines mask-reveal on first load.
- Hero sculpture: slow pointer/scroll parallax via `requestAnimationFrame`,
  transforms only.
- Scroll progress hairline in the header; active room highlighted.
- Page changes: simple fade-in; no blocking transition. (Cross-document View
  Transitions used only as progressive enhancement where supported.)
- Same-page anchors: `scroll-behavior: smooth` on `html`, disabled under reduced motion.
- No animation libraries, no Three.js, no carousels.

---

## 3. Information architecture

Multi-page static site, all HTML at the project root so asset paths stay short and
relative (`assets/...`), which also deploys cleanly to GitHub Pages or Netlify.

| # | Section | File | Assignment component |
|---|---|---|---|
| — | Entrance / homepage | `index.html` | — |
| 01 | About Me | `about.html` | A |
| 02 | Academic Background | `academic-background.html` | A |
| 03 | Technical Skills | `technical-skills.html` | A + E |
| 04 | Projects | `projects.html` | supporting evidence |
| 05 | Career Exploration | `career-exploration.html` | B + C |
| 06 | Career Development Plan | `career-development-plan.html` | F |
| 07 | Future Prospects | `future-prospects.html` | D |
| 08 | Reflection | `reflection.html` | G |
| 09 | Supporting Evidence | `supporting-evidence.html` | H |
| 10 | References | `references.html` | H |

Each page is a room: `01 — About Me`, with a consistent header, section heading
block, content area, room pager, and footer.

### 3.1 Folder structure

```
The-Exhibition/
├─ index.html
├─ about.html
├─ academic-background.html
├─ technical-skills.html
├─ projects.html
├─ career-exploration.html
├─ career-development-plan.html
├─ future-prospects.html
├─ reflection.html
├─ supporting-evidence.html
├─ references.html
├─ README.md
├─ docs/
│   ├─ ARCHITECTURE.md            ← this proposal
│   ├─ CONTENT-INVENTORY.md       ← sourced facts, gaps, asset checklist
│   └─ assignment-brief.pdf       ← copy of the module brief (read-only reference)
└─ assets/
    ├─ css/
    │   ├─ tokens.css             ← variables only (colour, type, space, motion)
    │   ├─ base.css               ← reset, typography, textures, utilities
    │   ├─ components.css         ← header, footer, cards, dialogs, pager, forms
    │   ├─ pages.css              ← homepage + page-specific composition
    │   └─ print.css              ← print/report stylesheet
    ├─ js/
    │   ├─ main.js                ← nav, overlays, reveals, pager, progress
    │   ├─ projects.js            ← project data + case-study dialog
    │   └─ evidence.js            ← evidence archive + lightbox (phase 4)
    ├─ fonts/                     ← self-hosted woff2 files + licences
    └─ img/
        ├─ backgrounds/           ← optional SVG/WebP texture assets
        ├─ projects/              ← real project screenshots (to be supplied)
        ├─ evidence/              ← certificates, photos, letters (to be supplied)
        ├─ profile/               ← portrait (to be supplied)
        └─ icons/                 ← custom SVG system (monoline, 1.5px stroke)
```

Naming convention: lowercase kebab-case, descriptive, e.g.
`assets/img/projects/learntrace-dashboard.webp`,
`assets/img/evidence/deans-award-sem4-2026.jpg`. Screenshots target ≤1600px wide
and ≤300KB (WebP preferred, PNG for crisp UI text); photos as JPG/WebP; documents
as PDF. No stock or AI-generated images are used to fill personal evidence slots.

---

## 4. Homepage layout (`index.html`)

The homepage is the exhibition entrance. It previews every room without duplicating
their content.

1. **Header (fixed, translucent charcoal → solid on scroll)** — wordmark
   `THE EXHIBITION` with small `Miera`, centre links (`About`, `Work`, `Career`),
   right `Rooms ▦` button + scroll progress hairline along the bottom edge.
2. **Entrance hero (charcoal, 100svh)** — layered blush grid, grain, soft rose glow,
   a slow-moving CSS/SVG "paper sculpture" (overlapping translucent arches/planes),
   eyebrow `A PERSONAL DIGITAL UNIVERSE`, giant wordmark `THE EXHIBITION`, subline
   `Miera — Computer Science · Software Development`, and two actions:
   `Enter the exhibition ↓` (smooth-scrolls to the statement) and `View the work`.
   A vertical `SCROLL` cue sits bottom-centre.
3. **Curator's statement (soft white)** — asymmetric 7/5 split: left has a large
   drop-cap paragraph drawn from About Me plus a pull quote; right has a bordered
   portrait frame placeholder (`assets/img/profile/portrait.webp`, "Portrait to be
   supplied") layered over a blush block and a hairline grid. This is where the
   soft-white editorial mood is established.
4. **Floor plan — the ten rooms (soft white → blush hover)** — the signature
   component. An editorial index: each row shows `01`–`10` in large serif, the room
   title, a one-line descriptor, assignment component tag, and an arrow. Hover/focus
   fills the row with blush and reveals a small preview image slot. Rows link to
   each room page. On mobile it collapses to a clean numbered list.
5. **Selected works (charcoal)** — three featured projects (LearnTrace, MoneyTwin AI,
   RumahRasa) as large editorial cards with conceptual cover artwork (explicitly
   labelled "conceptual illustration, not a screenshot"), stack tags and status
   chips; button to `All projects →`.
6. **Career direction strip (blush)** — full-width blush band with charcoal
   typography: `Currently pursuing — Application Security Analyst`, one sentence of
   rationale, link into Career Exploration; a thin rose grid and oversized outlined
   `→` or shield glyph behind.
7. **Footer (charcoal, hairline top)** — wordmark, short line "An academic
   e-portfolio · CSA30203 Special Topics in Computer Network Security", quick links
   to all ten rooms in two columns, contact placeholder (email to be supplied),
   `Back to the entrance ↑`, copyright line, and `References` / `Supporting evidence`
   shortcuts.

Homepage deliberately contains **no fabricated portrait, screenshot, quote or
certificate** — placeholders are styled frames, not broken images.

---

## 5. Navigation model

- **Global header** on every page; current room marked with a rose dot and
  `aria-current="page"`.
- **Rooms overlay** (triggered by `Rooms`): full-screen charcoal floor plan with
  numbered 01–10 links, `Esc` to close, focus trapped and restored, scroll locked.
  On mobile this is the primary navigation.
- **Room pager** at the bottom of each room: `← 02 Academic Background` /
  `04 Projects →`, plus `Back to the entrance`.
- **In-page anchors** where a room is long (e.g. Technical Skills: Vault → Transferable
  skills → Competency gaps), as sticky sub-index on desktop and a compact scrollable
  chip row on mobile.
- **Keyboard:** skip link first, logical tab order, visible dusty-rose focus ring
  (2px, offset 3px), all dialogs native `<dialog>` with labelled titles.
- **No hidden hover-only content**: everything hover reveals is also reachable by
  focus and touch.

---

## 6. Content accuracy & placeholder policy

Source of truth: portfolio materials already supplied for this project
(recorded in `docs/CONTENT-INVENTORY.md`) plus `docs/assignment-brief.pdf`.
Nothing is invented: no qualifications, certificates, achievements, project
contributions, metrics, employer names or dates beyond what was provided.

Three visible content states:

| State | Presentation |
|---|---|
| **Provided** | Normal styled content with citation/evidence where applicable. |
| **To confirm** | Content shown with a subtle `TO CONFIRM` chip (e.g. LearnTrace and EZ Rental contribution wording). |
| **Pending asset** | Designed placeholder frame with caption + expected path (e.g. `Screenshot pending · assets/img/projects/learntrace-dashboard.webp`). Never a broken `<img>`. |

Missing items that must stay flagged until supplied: portrait; six project
screenshots; seven certificate/document images; four event photos; resume; LinkedIn
URL; job advertisements and career research clippings; contact email.

---

## 7. Implementation plan

**Phase 0 — Foundation (this step, done):** project docs, asset directory skeleton,
brief copy. No site pages yet.

**Phase 1 — Design system + homepage benchmark**
- `tokens.css`, `base.css`, `components.css`, `pages.css`, `print.css` scaffold.
- `main.js`: header state, rooms overlay, reveals, progress, reduced-motion guards.
- Complete `index.html`.
- Verify: rendered in a real browser at 1440 / 1024 / 768 / 390px; contrast spot-check;
  keyboard pass of header, overlay and floor plan; zero failed network requests.
- Gate: visual direction signed off before other pages are built.

**Phase 2 — Core content rooms:** About Me, Academic Background, Technical Skills,
Projects (data-driven cards + case-study dialogs; conceptual covers only).

**Phase 3 — Career rooms:** Career Exploration (three pathways + selected career),
Career Development Plan (four milestones + gap table), Future Prospects.

**Phase 4 — Closing rooms:** Reflection, Supporting Evidence (grouped archive with
pending states), References (APA + copy citation).

**Phase 5 — Polish & assurance:** motion and hover pass, mobile/tablet audit,
accessibility audit (landmarks, headings, focus, contrast, reduced motion),
link/asset validation (no missing relative files), print stylesheet, `README.md`.

**Phase 6 — Optional:** deployment notes (GitHub Pages / Netlify) and final
asset-insertion checklist.

Each phase ends with a browser-verified check, not just file creation.

---

## 8. Open decisions for the owner

1. Confirm the multi-page room structure (recommended) vs a single long-scroll page.
2. Confirm the self-hosted font pairing: Instrument Serif + Instrument Sans.
3. Portrait: will a photo be supplied, or should the frame stay as an editorial
   monogram/placeholder?
4. Contact details for footer/header (email, LinkedIn) — or omit until available.
5. LearnTrace and EZ Rental contribution wording — currently `[to confirm]`.
