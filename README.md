# The Exhibition — A Personal Digital Universe

The academic e-portfolio of **Miera**, a Bachelor of Computer Science (Software Development)
with Honours student at Universiti Sultan Zainal Abidin (UniSZA), Besut Campus — built in
plain HTML5, CSS3 and vanilla JavaScript for **CSA30203 Special Topics in Computer Network
Security**.

Design identity: Blush Pink `#E9AFC3`, Soft White `#FDF9FA`, Charcoal Black `#171419`,
Dusty Rose `#C96F91`. Typography: Instrument Serif + Instrument Sans, self-hosted in
`assets/fonts/` under the SIL Open Font License (licence files included).

No frameworks, no build step, no external font or script requests. Open the site from any
static host, including GitHub Pages.

## Site map

| # | Section | File | Assignment component |
|---|---|---|---|
| — | Entrance / homepage with numbered directory | `index.html` | — |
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

## Run locally

From the project root:

```
python -m http.server 8770
```

Then open http://127.0.0.1:8770/index.html. (Any static server works; the site uses
relative paths only.)

## Folder structure

```
The-Exhibition/
├─ index.html + ten section pages + 404.html
├─ .nojekyll                   ← tells GitHub Pages to serve files as-is
├─ README.md
├─ docs/
│   ├─ ARCHITECTURE.md         ← design system, components, homepage rationale
│   ├─ CONTENT-INVENTORY.md    ← sourced facts, gaps, asset checklist
│   ├─ assignment-brief.pdf    ← copy of the module brief
│   └─ reference/              ← earlier draft kept for provenance
└─ assets/
    ├─ css/ tokens.css · base.css · components.css · pages.css · rooms.css · print.css
    ├─ js/  main.js            ← header, index overlay, reveals, parallax (no dependencies)
    ├─ fonts/                  ← Instrument Serif + Instrument Sans woff2 + OFL licences
    └─ img/ backgrounds · projects · evidence · profile · icons
```

## Design system (summary)

- **Tokens** live in `assets/css/tokens.css` — palette, derived accessible tones (small
  accent text uses `--rose-ink #A65274`, not dusty rose on light), type scale, spacing,
  motion. Contrast is documented in `docs/ARCHITECTURE.md`.
- **Components** in `components.css` — fixed header with reading progress, full-screen
  numbered directory (`<dialog>`), buttons, tags, footer.
- **Layouts** in `pages.css` (homepage) and `rooms.css` (section pages) — page hero,
  tiles, pathway cards, milestones, reflection Q&A, evidence cards, project plates,
  APA reference list, pager.
- **Textures** are pure CSS/SVG: masked blush grid lines, radial glows, and a fixed
  SVG grain overlay. No texture images required.
- **Motion** is lightweight and gated behind `prefers-reduced-motion`: intersection
  reveals, hover transitions, hero intro, subtle pointer parallax, reading progress.

## Content accuracy

All facts come from the portfolio materials supplied for this project (recorded in
`docs/CONTENT-INVENTORY.md`). Nothing has been invented: no qualifications, certificates,
achievements, project contributions or photographs. Missing assets are styled placeholder
frames that state the expected file path — no broken `<img>` links exist. Uncertain
contribution statements (LearnTrace, EZ Rental) are visibly marked "to be confirmed".

Assets to supply are listed in `docs/CONTENT-INVENTORY.md` section 10:
portrait (`assets/img/profile/`), six project screenshots (`assets/img/projects/`),
certificates/photos/resume (`assets/img/evidence/`).

## Deploy to GitHub Pages

The site is a plain static site at the repository root, so GitHub Pages needs only:

1. Create a **public** GitHub repository (for example `the-exhibition`).
2. Push this folder to the `main` branch.
3. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**,
   select `Branch: main` and `/ (root)`, then **Save**.
4. The site will be published at `https://<username>.github.io/<repository>/`.

Relative paths mean the site works at a project URL without any code changes.
`.nojekyll` is included.

See `docs/DEPLOYMENT.md` for the exact commands and checks.
