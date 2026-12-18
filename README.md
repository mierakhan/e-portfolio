# Miera — Computer Science Student Portfolio

The personal portfolio of **Miera**, a Bachelor of Computer Science (Software Development)
with Honours student at Universiti Sultan Zainal Abidin (UniSZA), Besut Campus — CSA30203
Special Topics in Computer Network Security.

Built in plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no external
requests at runtime. Relative paths only.

## Design direction (Portfolio-Example room layout, pink / white / black palette)

Rooms 01–10 follow the layout logic of **Portfolio-Example.html** (the owner's previous
portfolio) recoloured into the owner's palette; the landing page and shared top navigation were
refined separately in v10 (see below):

- Blush Pink `#E9AFC3` · Soft White `#FDF9FA` · Charcoal `#171419` · Dusty Rose `#C96F91`

Landing page and navigation (v10):

- **Landing page** — full-screen supplied landscape `bg-first-page.png` (original 1457×1079
  PNG, copied to `assets/img/backgrounds/`, used with `background-size: cover` and no
  distortion). Centered charcoal serif “Miera”, two-line role subtitle (“Computer Science
  Student” / “Aspiring Application Security Analyst”), the short introduction, primary button
  **Explore My Portfolio** (`#room-1`) and secondary link **View My Projects** (`#room-4`). No
  portrait, avatar, arched frame or ticker. Subtle load stagger, 34s background drift,
  desktop pointer parallax and gentle 3D content response (pointer effects disabled on touch and
  `prefers-reduced-motion`).
- **Shared top navigation** — one fixed translucent soft-white pill centred near the top on every
  room: `Miera | Home · About · Skills · Projects · Career · Contact · Let's Connect`. Miera is
  more prominent (serif); links are compact Instrument Sans with a dusty-rose active accent;
  “Let's Connect” is a refined outlined pill. The bar subtly increases opacity/blur on scroll and
  updates the active link to Home / About (`#room-1`) / Skills (`#room-3`) / Projects (`#room-4`) /
  Career (`#room-5`) / Contact (`#contact`). At ≤760px it becomes a 44px hamburger opening an
  accessible dropdown (touch, keyboard, Escape, outside click, focus return, inert when closed).
  The previous top status bar, bottom icon dock, mobile Index pill and directory dialog were
  removed from index.html so only this one navigation system remains.
- **Contact destination** — no contact email or LinkedIn URL has been supplied, so Contact and
  “Let's Connect” scroll to the existing footer contact anchor (`#contact`), which states honestly
  that contact details are still to be added. No address, email or profile URL was invented.
- Room 01–10 layout still reproduces the reference compositions: alternating light Soft White
  rooms (01 About me, 02 Academic Background, 04 Projects, 06 Career Development Plan,
  08 Reflection, 10 References) and charcoal rooms (03 Technical Skills, 05 Career Exploration,
  07 Future Prospects, 09 Supporting Evidence).
- **About Me (Room 01) enhancement** — supplied `about-me-bg.jpg` as a full-section cover
  background with a slow cinematic drift and readability veil; supplied `miera-picture.jpeg`
  (actual portrait) in an interactive 3D flip profile card (front portrait + “Click to discover
  more”; back: Name, Programme, University, Campus, Academic Stage, Current CGPA, Career Goal).
  Includes gentle floating, desktop pointer tilt, layered glass panels, hover micro-interactions
  and full `prefers-reduced-motion` support. All rules are scoped to Room 01.
- **Room 03 Technical Skills** — compact category-driven Skill Showcase: five clickable
  categories (Programming Languages · Database · Development Tools · Operating Systems ·
  Security & Networking; no “All” filter), 24 compact tiles with real monochrome technology
  marks, and a beside-grid detail panel (on mobile it moves below the grid) showing exposure
  status, practical context and what was done. Then **The Skill Vault** with four large
  category cards (Practical experience · Academic knowledge · Basic exposure · Skills to
  develop) that open item dialogs, followed by transferable skills and competency gap cards.
- **Room 04 Projects** — pinned horizontal exhibition showing exactly three large cards per
  desktop viewport; vertical scroll moves the six-project track horizontally, with a subtle
  progress bar/count and a natural hand-off into normal vertical scrolling after the sixth
  project. On mobile, touch devices and `prefers-reduced-motion`, it switches to a native
  horizontal swipe rail. Cards show project number, category, title, concise description, selected
  tags and a bottom-left “Read Case Study” button. Clicking the preview opens a separate interface
  lightbox (never the case study); clicking Read Case Study opens an animated, accessible case-study
  dialog (Project overview, Problem statement, Objectives, My contribution / team contribution,
  Main features, Technologies used, Challenges and solutions, What I learned) with Esc,
  close-button and backdrop dismissal. All six interface screenshots are currently honest
  “Screenshot required” placeholders because `assets/img/projects/` is empty; challenges and
  reflections are marked not documented rather than invented. The supplied Projects background
  is not present as an image file (only a saved `bg-page-project.html` page exists), so a
  charcoal/dusty-rose fallback is used until `bg-page-project.jpg/png/webp` is supplied.
- **Room 05 Career Exploration** — centred room header and the four original door illustrations
  (see mapping below) in a horizontal row, each on a wrapper-based idle float with a soft ground
  shadow that shrinks/fades as the door rises. Desktop hover lifts the frame and tilts it toward
  the cursor without interrupting the float; float and tilt are separate elements.
  Clicking/Enter/Space plays a cinematic doorway sequence (other doors dim and recede, the door
  settles centrally, its leaf swings open from the left hinge with a subtle charcoal shade, a
  soft blush/warm-white portal glow and light spill reveal behind it, the camera zooms through,
  then the career room fades and rises in with a short stagger). “Back to Doors” / Escape plays
  the reverse (room fades out, camera pulls back, leaf closes with a soft settle, portal fades,
  door returns to its grid slot, other doors brighten and float resumes); clicking again or
  Escape during the opening cancels safely. The full-screen career dialog keeps its Back to
  Doors control and tab navigation. Floating and 3D tilt are disabled and open/close becomes a
  simple fade under `prefers-reduced-motion`; touch devices keep the 2×2 grid, float, and no
  hover tilt. All four door PNGs are used unmodified at their original aspect ratio.
- **Room 06 Career Development Plan** — four compact milestone cards on a fine horizontal
  timeline on desktop (four columns; two per row on tablet; stacked compact cards on mobile).
  Each card shows only the large milestone number, period, short title, one introductory sentence
  and an “Explore Milestone” cue. Clicking a card opens an animated, accessible detail dialog with
  Main goal, Learning activities, Practical actions, Measurable outcomes plus the preserved
  Timeline and Expected evidence note. Esc, close button and backdrop dismissal all work, scroll is
  locked in the background, and full activities/outcomes are no longer shown on the main page.
- **Room 09 Supporting Evidence** — category filter pills and cream evidence cards on charcoal:
  Academic achievements · Certificates and training · Leadership and extracurricular · Project
  screenshots · Other supporting documents.
- Other rooms mirror the reference compositions: About (arch plate, chips, meta grid, topic tabs,
  feature panel), Academic (timeline boxes + study cards), Future (six-row accordion),
  Reflection (left heading + five Q&A rows + commitment), References (APA 7 list). Footer with
  animated GIF atmosphere and “Back to the entrance ↑”.

### Career Exploration doors (actual supplied assets)

| Door | Asset | Career page |
|---|---|---|
| 1 | Pintu Pink | Career Overview (Overview · Career comparison tabs) |
| 2 | Pintu Hijau | Application Security Analyst (The role · Skills and competency gap · My career direction tabs) |
| 3 | Pintu Purple | VAPT Analyst / Penetration Tester (Role overview) |
| 4 | Pintu Gold | Network Security Analyst (Role overview) |

Pink, Hijau and Gold are byte-identical copies of the Downloads originals. Pintu Purple in the
Downloads was RGB with a painted checkerboard baked into the background; the original copy is kept
unchanged and a derived display copy (`pintu-purple-trim.png`) with that checkerboard removed to
transparency is used on the page. No replacement doors were generated.

## Files

```
index.html                    ← single-page portfolio (landing + 10 rooms + dialogs)
404.html                      ← styled not-found page
about.html … references.html  ← lightweight redirects to index.html#room-N (old links still work)
Portfolio-Example.html        ← READ-ONLY layout reference (not modified, git-ignored, not deployed)
exhibition-background.gif.gif ← original GIF source (read-only reference, git-ignored)
assets/css/tokens.css         ← palette / type / spacing tokens
assets/css/base.css           ← reset, typography, reveals, reduced motion
assets/css/exhibition.css     ← reference structure and base components
assets/css/reference-v4.css   ← v4 palette + Skill Showcase + career doors/dialog + restyle layer
assets/css/about-me.css       ← Room 01 only: background, 3D flip card, glass panels, tilt base
assets/css/technical-skills.css ← Room 03 only: skill categories, compact tiles, detail panel
assets/css/projects.css       ← Room 04 only: 3-up pinned gallery, preview lightbox, case-study dialog
assets/css/career-plan.css    ← Room 06 only: milestone timeline cards + detail dialog
assets/css/career-doors.css   ← Room 05 only: float wrappers/shadows, hover tilt, doorway cinema + reverse close
assets/css/portfolio-nav.css  ← index only: landing hero (bg-first-page.png) + shared floating top nav + mobile menu + footer contact anchor
assets/css/print.css
assets/js/exhibition.js       ← shared modal/dialog helpers · career doors + tabs · skill categories/detail · project lightboxes/case studies · milestone dialogs · evidence filters · reveals/smooth anchors
assets/js/portfolio-nav.js    ← shared top navigation: mobile menu, active section state, scroll style, hero pointer parallax/3D depth
assets/js/about-me.js         ← Room 01 only: flip card (click/Enter/Space) + desktop tilt
assets/fonts/                 ← Instrument Serif + Instrument Sans (self-hosted, OFL licences)
assets/img/backgrounds/bg-first-page.png            ← supplied landing landscape (unmodified copy, 1457×1079 PNG)
assets/img/backgrounds/exhibition-background.gif    ← footer atmosphere only (no longer used on landing)
assets/img/backgrounds/about-me-bg.jpg              ← supplied About background (unmodified copy)
assets/img/profile/miera-picture.jpeg               ← supplied portrait (unmodified copy)
assets/img/doors/pintu-{pink,hijau,purple,gold}.png  ← originals (unmodified copies)
assets/img/icons/tech/                              ← technology marks used by Room 03 (inlined into index.html)
assets/img/doors/pintu-purple-trim.png               ← transparent display copy of Pintu Purple
docs/DESIGN-NOTES.md          ← reference comparison, palette and implementation notes
docs/CONTENT-INVENTORY.md     ← sourced facts, gaps, asset checklist
docs/DEPLOYMENT.md            ← GitHub Pages steps + backup archive
backup/                       ← pre-v4 backup (git-ignored, not deployed)
```

## Run locally

```
python -m http.server 8770
```

Open http://127.0.0.1:8770/index.html. Old section URLs (e.g. `/projects.html`) redirect to
`index.html#room-4`.

## Content accuracy

All facts come from the supplied materials. Nothing invented: no qualifications, certificates,
achievements, project contributions, screenshots or photographs. LearnTrace is clearly labelled
design stage (not a working prototype); EZ Rental contribution details are not claimed beyond the
project scope; MoneyTwin AI is described as a two-member collaborative project; Burp Suite and
OWASP ZAP are marked as planned/developing, not existing skills. Missing evidence assets are
labelled placeholder cards.

## Deploy to GitHub Pages

Push this folder to a public GitHub repository's `main` branch, then Settings → Pages →
Deploy from a branch → `main` / `/ (root)`. `.nojekyll` is included; see `docs/DEPLOYMENT.md`.
Reference files (`Portfolio-Example.html`, `exhibition-background.gif.gif`) and `backup/` are
git-ignored and not deployed.
