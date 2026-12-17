# The Exhibition — A Personal Digital Universe

The academic e-portfolio of **Miera**, a Bachelor of Computer Science (Software Development)
with Honours student at Universiti Sultan Zainal Abidin (UniSZA), Besut Campus — built in
plain HTML5, CSS3 and vanilla JavaScript for **CSA30203 Special Topics in Computer Network
Security**.

**Design (v2):** Apple-inspired minimalism × cinematic dark digital exhibition.
Obsidian `#100B12`, Deep Plum `#251522`, Dark Aubergine `#382033`, Dusty Pink `#D88EAE`,
Soft Rose `#BC7899`, Soft Ivory `#F5EAF0`, Muted Grey `#A99DA8`. Headings use Instrument
Sans with Instrument Serif italic accents; body text uses Instrument Sans. Both fonts are
self-hosted under the SIL Open Font License (licences in `assets/fonts/`).

No frameworks, no build step, no external font or script requests. Open from any static
host, including GitHub Pages.

## Site map

| # | Section | File | Assignment component |
|---|---|---|---|
| — | Entrance / homepage | `index.html` | — |
| 01 | About Me | `about.html` | A |
| 02 | Academic Background | `academic-background.html` | A |
| 03 | Technical Skills | `technical-skills.html` | A + E |
| 04 | Projects | `projects.html` | Supporting evidence |
| 05 | Career Exploration | `career-exploration.html` | B + C |
| 06 | Career Development Plan | `career-development-plan.html` | F |
| 07 | Future Prospects | `future-prospects.html` | D |
| 08 | Reflection | `reflection.html` | G |
| 09 | Supporting Evidence | `supporting-evidence.html` | H |
| 10 | References | `references.html` | H |
| — | Not found | `404.html` | — |

Homepage composition: cinematic GIF hero → curator's introduction (portrait monogram
placeholder) → academic profile → selected works → career direction → ten-section
numbered directory → footer.

## Run locally

From the project root:

```
python -m http.server 8770
```

Then open http://127.0.0.1:8770/index.html.

## Folder structure

```
The-Exhibition/
├─ index.html + ten section pages + 404.html
├─ .nojekyll                   ← tells GitHub Pages to serve files as-is
├─ README.md
├─ docs/
│   ├─ DESIGN-NOTES.md         ← v2 design system + reference analysis (GIF, Portfolio-Example)
│   ├─ ARCHITECTURE.md         ← first-version architecture (historical reference)
│   ├─ CONTENT-INVENTORY.md    ← sourced facts, gaps, asset checklist
│   ├─ DEPLOYMENT.md           ← GitHub Pages steps + backup archive
│   ├─ assignment-brief.pdf    ← copy of the module brief
│   └─ reference/              ← earlier draft kept for provenance
└─ assets/
    ├─ css/ tokens.css · base.css · components.css · pages.css · rooms.css · print.css
    ├─ js/  main.js            ← header, index overlay, reveals, hero parallax (no dependencies)
    ├─ fonts/                  ← Instrument Serif + Instrument Sans woff2 + OFL licences
    └─ img/
        ├─ backgrounds/exhibition-background.gif   ← actual animated hero GIF
        ├─ projects/           ← real project screenshots (to be supplied)
        ├─ evidence/           ← certificates, photos, letters (to be supplied)
        ├─ profile/            ← portrait (to be supplied)
        └─ icons/favicon.svg
```

Reference files kept in the project root and **not deployed** (git-ignored):
`exhibition-background.gif.gif` (original animation source) and
`Portfolio-Example.html` (previous portfolio, read-only reference). See
`docs/DESIGN-NOTES.md` for what was learned from each.

## Design system (summary)

- **Tokens** live in `assets/css/tokens.css` — new palette, semantic roles, type scale,
  spacing, radii, motion. All text combinations were contrast-checked (0 failures).
- **Components** in `components.css` — translucent Apple-style bar with reading progress,
  full-screen numbered directory (`<dialog>`), pill buttons, tags, dark footer.
- **Homepage** in `pages.css` — GIF hero, curator's introduction, academic profile,
  selected works with gradient covers, career direction, directory.
- **Section pages** in `rooms.css` — page heroes with fine curved rings, quiet surface
  tiles, pathway panels, vertical milestone timeline, reflection Q&A, evidence archive,
  project plates, APA reference list, pager.
- **Motion** is lightweight and gated behind `prefers-reduced-motion`: hero GIF drift and
  intro rise, intersection reveals, hover transitions, smooth anchor scrolling.

## Content accuracy

All facts come from the portfolio materials supplied for this project (recorded in
`docs/CONTENT-INVENTORY.md`). Nothing has been invented: no qualifications, certificates,
achievements, project contributions or photographs. Missing assets are styled placeholder
frames stating the expected file path — no broken `<img>` links exist. Uncertain
contribution statements (LearnTrace, EZ Rental) are visibly marked "to be confirmed".

Assets to supply are listed in `docs/CONTENT-INVENTORY.md` section 10:
portrait (`assets/img/profile/`), six project screenshots (`assets/img/projects/`),
certificates/photos/resume (`assets/img/evidence/`).

## Deploy to GitHub Pages

1. Create a **public** GitHub repository (for example `the-exhibition`).
2. Push this folder to the `main` branch.
3. Repository **Settings → Pages → Deploy from a branch** → Branch `main`, folder `/ (root)` → Save.
4. Published at `https://<username>.github.io/<repository>/`.

`.nojekyll` is included and every path is relative. See `docs/DEPLOYMENT.md` for commands
and the current authentication status.
