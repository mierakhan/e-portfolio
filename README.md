# Network Security E-Portfolio — Miera

The personal portfolio of **Miera**, a Bachelor of Computer Science (Software Development)
with Honours student at Universiti Sultan Zainal Abidin (UniSZA), Besut Campus — CSA30203
Special Topics in Computer Network Security.

Built in plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no external
requests at runtime. Relative paths only.

## Published site

- Repository: https://github.com/mierakhan/e-portfolio
- GitHub Pages: https://mierakhan.github.io/e-portfolio/
- Website title / branding: **Network Security E-Portfolio** (index, 404 and all redirect stubs).
- Deployment source: `main` branch, repository root (`.nojekyll` included). Latest build pushed from
  the local project at `C:\Users\nsham\Documents\The-Exhibition`.

## Latest UI refinement (v16)

- **Room 04 main Projects page** — removed the “Enlarge” badge and all image-enlargement
  triggers from project cards. Previews are now static; carousel arrows/counters, hover tilt/zoom
  and **Read Case Study** remain. Clicking a project image on the main page opens nothing.
- **Project case studies** — each Interface Screenshots gallery keeps its carousel, thumbnails,
  captions and lightbox, with a compact 44px **Enlarge** button beside the current caption. The
  lightbox opens at the case study's current screenshot, layers above the case study, and closes
  back to it without unlocking the page.
- **Room 09 Supporting Evidence** — evidence cards were reduced and rebalanced for laptops:
  3-column grid on desktop, single-card groups use a centred horizontal spotlight (max 980px,
  image left / text right), two-card groups use a balanced 2-up horizontal layout, 2 columns at
  ≤900px and 1 column at ≤700px. Image stages are smaller, cards are tighter, and existing
  filters, carousels, enlarge/lightbox and all evidence content are unchanged.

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
- **v19 About Me refinement (Room 01)** — the About anchor now lands exactly at the top of
  Room 01 (`#room-1` offset 0) so no strip of the landing hero shows above it; the section has
  `min-height: 100svh` with top padding that clears the fixed nav. The displayed name in the
  About section is **NUR SHAMIERA JAN** (profile card front/back and introduction heading),
  set in Instrument Serif. The introduction is now the headline “Curious by nature. Driven to
  build. Inspired to secure.” followed by a single personal description paragraph, with the
  repeated programme/university/stage/career-goal grid removed from the main panel (those
  facts remain on the card back). The circular “M” monogram is completely removed from the
  portrait; the photograph, framing, 3D flip interaction, tabs, background and animations are
  preserved. Verified at 1366×768, 1920×1080, 820 and 390 (see docs/DESIGN-NOTES.md v19).
- **v20 About Me content refresh (Room 01)** — the introduction is now the approved opening
  statement “Every line of code creates possibilities. Every vulnerability reveals
  responsibility. True engineering lies in understanding both.”, styled as a prominent serif
  pull-quote with a blush left rule, followed by the approved introduction paragraph. The old
  “Hello, I am” eyebrow, repeated name heading and “Curious by nature…” line were removed from
  the main panel; the name remains on the profile card. All four tabs are kept with the new
  headings and wording: **Interests** — What Drives My Curiosity; **Learning Approach** — How I
  Turn Knowledge into Practice; **Strengths** — What I Bring to the Table; **Aspirations** —
  Where I Aim to Make an Impact. Profile card fields, portrait, flip interaction, tabs,
  animations and responsive layout are unchanged; see docs/DESIGN-NOTES.md v20.
- **v21 What My Coursework Covers refinement (Room 02)** — the four knowledge cards keep the
  existing 2×2 desktop grid, pink/white/black palette and typography, but now have distinct
  identity labels (Building & coding · Data & modelling · Academic foundations · Design &
  testing), a short contextual overview, a hairline separator, refined supplied bullet content,
  inline project pills (UniTrade, UniPass, RumahRasa, EZ Rental, LearnTrace, Bitrix24) that are
  visually distinct from skills, `(design stage)` markers wherever LearnTrace appears, and a
  bottom tag row with 23 unique tags and no cross-card repetition. The Networking & Security
  card states its academic/conceptual scope, and the existing caveat is preserved. Balanced
  card heights and aligned tag footers verified at 1366, 1920, 820 and 390; see
  docs/DESIGN-NOTES.md v21.
- **v22 About Me quote typography refinement (Room 01)** — the opening quote is now 38px at
  1366 and 40px at 1920 (clamp 2.375–2.5rem), wraps into four balanced lines on desktop and
  stacked tablet (Every line of code creates / possibilities. Every vulnerability / reveals
  responsibility. True engineering / lies in understanding both.), and is vertically centred in
  the glass card with equal top/bottom insets (66px at 1366, 79/78px at 1920) and a 42–51px
  left inset. The serif, italic blush emphasis on “True engineering lies in understanding both.”,
  thin blush vertical rule and exact wording are preserved; intro wording is untouched. Mobile
  scales to 23.2px with natural wrap; no overflow at 1366/1920/1024/820/768/390. See
  docs/DESIGN-NOTES.md v22.
- **v24 Career Exploration reorganisation (Room 05)** — the three finalised pathways are now
  **01 Network Security Engineer (Preferred Career Pathway)**, **02 SOC Analyst (Security
  Operations Centre Analyst)** and **03 Penetration Tester** (both Alternative Career Pathway).
  The four-door layout stays: Career Overview (pink), Network Security Engineer (gold, with a
  Preferred Pathway tag), SOC Analyst (green) and Penetration Tester (purple). Each pathway
  dialog has consistent A–G sections (role overview + background connection, key
  responsibilities, technical and professional skills, qualifications, industries, relevance,
  current foundation vs skills to develop); the preferred pathway adds Why this pathway, Skills
  & development and a shared Future outlook tab covering rising threats, network automation/AI
  monitoring and cloud/hybrid security. The old Application Security Analyst and VAPT content
  was removed from Room 05; the Supporting Evidence pending job-advertisement label now lists
  the three finalised roles. See docs/DESIGN-NOTES.md v24.
- **Room 03 Technical Skills** — compact category-driven Skill Showcase: five clickable
  categories (Programming Languages · Database · Development Tools · Operating Systems ·
  Security & Networking; no “All” filter), 24 compact tiles with real monochrome technology
  marks, and a beside-grid soft-white detail panel (on mobile it moves below the grid) showing
  exposure status, practical context and what was done. Tiles alternate soft-white and soft
  blush tints on the charcoal room, with a blush-pink selected state; category pills use the
  same blush active state and larger readable labels. Then **The Skill Vault** with four large
  category cards (Practical experience · Academic knowledge · Basic exposure · Skills to
  develop) that open item dialogs, followed by transferable skills and competency gap cards.
- **v11.1 polish** — final readability pass on the same three sections: profile-card labels
  raised to 0.7rem (mobile 0.64rem) / values 0.81rem, hint and skill-detail labels/badges
  raised to 0.70–0.72rem, category counts to 0.7rem, academic card tags/kickers to 0.71–0.72rem,
  and the Software Engineering testing bullet aligned to the brief's exact wording
  “Recording expected and actual test results (basic manual testing with Bitrix24)”.
  No layout, navigation or other-room changes; Room 01/02/03 checks re-run green.
- **v11 editorial refinement (About me · Academic Background · Technical Skills)** — a single
  index-only stylesheet (`assets/css/editorial-refinement.css`, scoped to `#room-1`, `#room-2`,
  `#room-3`) raises the visual quality of the three learning/profile sections without touching
  Rooms 04–10, the landing page or navigation:
  - **About me** — the flip card's back face is now a left-aligned Soft White editorial dossier:
    “Miera” stays prominent in Instrument Serif, labels sit left / values right with fine
    dividers, the full programme name wraps naturally, and the three personality tags sit in one
    neat row under the card. The right introduction panel is top-aligned with the profile card
    (6px optical alignment), larger and dominant, with a 2-column rule-separated academic detail
    grid. Flip (click / Enter / Space), tilt, portrait, tabs and all copy are unchanged.
  - **Academic Background** — new overview band (programme, UniSZA Besut Campus, standing,
    CGPA 3.39, expected graduation October 2028, academic interests); a 2-column grid of four
    colour-varied knowledge cards (soft white + blush wash, blush pink, charcoal, soft white +
    rose wash) with inline monoline icons, 01–04 markers, serif titles and all 19 original bullet
    items in the new required bold groupings (Programming & Software Development; Database &
    Data Management; Networking & Security Fundamentals; Software Engineering & Development
    Practices); a full-width blush-bordered callout states the networking caveat explicitly
    (academic knowledge and conceptual understanding — not advanced hands-on network
    configuration experience); and an Academic Achievement band highlighting Dean’s Award
    (Semester 4, Session II 2025/2026) and 3rd Place (Top Coder Competition 2026, UniSZA) with
    medal/trophy icons. The old plain timeline boxes are removed; no award or fact was added.
  - **Technical Skills** — refined tile/card styling (larger tile names and status text, 0.95rem /
    0.72rem), stronger selected blush state, clearer category pills, and a soft-white detail
    panel with a blush top rule and brighter label hierarchy. No “All” filter; all 24 skills,
    real icons, statuses and descriptions are preserved.
  - Desktop, tablet (820px) and mobile (390px) layouts tested; no horizontal overflow at any size.
- **Room 04 Projects (v14)** — pinned horizontal exhibition showing six project cards per rail
  (three cards plus a narrow peek of the next), with vertical scroll driving the track, a
  progress bar/count and a natural hand-off after the sixth project; touch, ≤900px and reduced
  motion use a native horizontal swipe rail. Cards were reduced slightly (1440: 432→410px wide,
  541→535px tall; 1366×768: 409→389 wide) while the screenshot stage grew from 16:10 to 4:3
  (1366×768 short screens 3:2; image height 268→306 at 1440 and 209→258 at 1366) using
  `object-fit: contain` on a neutral charcoal matte so full interfaces are never cropped.
  Five projects now show their real supplied screenshots as in-card galleries (UniPass 4,
  UniTrade 4, LearnTrace 6, EZ Rental 2, RumahRasa 7; 23 images) with 44px previous/next
  arrows, a `1 / n` counter, fade transitions, fixed stage dimensions, keyboard ←/→ on the
  focused gallery, subtle 3D hover tilt, card lift and 2.5% hover zoom. MoneyTwin AI keeps an
  honest “Screenshot required” placeholder because no MoneyTwin screenshots were present in
  the project folder. Clicking a screenshot opens a new gallery lightbox (`object-fit: contain`,
  arrows, counter, caption, close button, Escape, backdrop/dark-area close, ←/→ keys, focus
  return). All six “Read Case Study” dialogs remain (same 8 sections, verified text, statuses,
  contribution wording and “Not documented yet” honesty); the five projects with screenshots
  gain a screenshot gallery with thumbnails at the top of the case study, while MoneyTwin keeps
  the placeholder. The supplied Projects background image is still absent (only a saved
  `bg-page-project.html` exists), so the charcoal/dusty-rose fallback remains. No unrelated room
  changed.- **Room 05 Career Exploration** — centred room header and the four original door illustrations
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
- **Room 05 career information card (v12)** — after the doorway animation finishes, the career
  information appears as a large centred editorial card (90vw × 88dvh on desktop, capped at
  1360 × 940px), over the dimmed/blurred room via the dialog backdrop. Charcoal header with
  pathway number, pathway/category label, serif title, summary, abstract per-pathway SVG artwork
  (overview arches · network nodes · SOC monitoring console · penetration target), visible **Back to Doors**
  and **×** close controls, and the existing tabs styled as pills. The Network Security
  Engineer card carries a blush **★ Preferred Pathway** badge, a preferred door tag and stronger
  blush accent; all three pathways keep their own artwork/meta while sharing the palette. Scrolling body with light
  editorial sections: source/reference strip, **B** What this role does (checklist panel),
  **C** Skills & competencies (charcoal technical panel + blush personal/professional panel as
  tags), **D** Qualifications & certifications (academic qualification + recommended example
  certifications explicitly separated from “Currently held — no certifications are claimed as
  earned”), **E** Industry & opportunities, **F** Why this career matters (charcoal feature
  strip); the AppSec card also keeps the Assignment component C rationale cards, gap columns,
  transferable skills, competency gap table and career-direction tab. Overview pathway cards and
  the career comparison table (sticky charcoal header, blush row labels) are restyled. Card and
  sections enter with fade/scale/upward stagger; panels lift subtly on hover; close/Escape/Back
  to Doors reverse the doorway animation and return focus to the originating door. Background
  scroll lock, internal card scrolling and horizontal table scroll all work; reduced motion
  disables the choreography. Content, citations and tab labels are preserved; the only removed
  text is the old off-by-one “02/03 · Alternative pathway” kicker, replaced by correct pathway
  numbers 03/04 in the header meta.
- **Room 06 Career Development Plan** — four compact milestone cards on a fine horizontal
  timeline on desktop (four columns; two per row on tablet; stacked compact cards on mobile).
  Each card shows only the large milestone number, period, short title, one introductory sentence
  and an “Explore Milestone” cue. Clicking a card opens an animated, accessible detail dialog with
  Main goal, Learning activities, Practical actions, Measurable outcomes plus the preserved
  Timeline and Expected evidence note. Esc, close button and backdrop dismissal all work, scroll is
  locked in the background, and full activities/outcomes are no longer shown on the main page.
- **Room 09 Supporting Evidence (v13)** — the owner's 58 supplied JPEGs plus four PDF certificates
  are integrated into a curated evidence gallery with filters: Academic achievements ·
  Competitions & recognition · Military training & Wataniah · Leadership & community · Workshops
  & seminars · Certifications & Professional Development · Project screenshots · Pending
  uploads. 23 gallery collections across 8 groups (16 multi-image, 7 single-image, 60 display
  items after skipping
  two byte-identical duplicate JPEGs): Dean’s Award (2), Top Coders 2026 (3), Top Coder Competition 2026 — National Level (4), APMS (3), KADAR
  (6 incl. certificate), Kawad Teras Disiplin (2), Perbarisan Bulanan (3), Latihan Kem Tahunan
  (3), Perarakan Hari Kemerdekaan ke-68 (1), Suara Wataniah (2), Kehidupan Wataniah (1), Serikan
  Harapan (2), CSR Kita Prihatin (2), CIMIC (3), Webinar: How Hackers Break into AI (1),
  UTM/MDEC digital-skills workshop (3), Introduction to AI — Google / Coursera (1), Google AI Essentials Specialization (1),
  Discover the Art of Prompting (1), Stay Ahead of the AI Curve (1) — all from supplied PDFs —
  EZ Rental (2), RumahRasa (7) and LearnTrace (6). Cards are large 2-column
  editorial panels with dark matte image stages (object-fit: contain, no cropping), fixed 4:3
  stage to prevent layout shift, a caption bar with 44px previous/next arrows (hidden when only
  one image) and a counter such as “1 / 6”. Hover adds a gentle pointer-following 3D tilt and
  subtle image zoom; keyboard ArrowLeft/ArrowRight switches images; selecting an image opens a
  large `.lightbox-dialog` viewer (contain, close button, arrows, counter, caption,
  Escape/backdrop/stage-outside close, focus return). The existing 13 pending records (CGPA
  result, remaining Google/AI training records, three project screenshots, professional
  documents) remain unchanged in a quieter “Pending uploads” archive. All 56 unique supplied JPEGs and the four supplied
  PDFs are kept in `assets/img/evidence/<collection>/`; the JPEGs and PDFs are byte-identical
  copies of the root originals, which were never renamed, edited or deleted. Two further root
  files (LEARNTRACE 2 and LEARNTRACE 5) are byte-identical duplicates of shown screenshots and
  were deliberately not repeated. Each PDF certificate is displayed as an uncropped 170 dpi PNG
  render with a link to its original PDF.
- Other rooms mirror the reference compositions: About (arch plate, chips, meta grid, topic tabs,
  feature panel), Academic (overview band + four colour-varied knowledge cards + caveat +
  achievement band), Future (six-row accordion),
  Reflection (left heading + five Q&A rows + commitment), References (APA 7 list). Footer with
  animated GIF atmosphere and “Back to the entrance ↑”.

### Career Exploration doors (actual supplied assets)

| Door | Asset | Career page |
|---|---|---|
| 1 | Pintu Pink | Career Overview (Overview · Career comparison tabs) |
| 2 | Pintu Gold | Network Security Engineer — **Preferred Career Pathway** (Role overview · Why this pathway · Skills & development · Future outlook tabs) |
| 3 | Pintu Hijau | SOC Analyst (Role overview · Future outlook tabs) |
| 4 | Pintu Purple | Penetration Tester (Role overview · Future outlook tabs) |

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
assets/css/projects-gallery.css ← index only: v14 Room 04 real screenshot galleries, cards/lightbox/case-study sizing, responsive + motion
assets/css/career-plan.css    ← Room 06 only: milestone timeline cards + detail dialog
assets/css/career-doors.css   ← Room 05 only: float wrappers/shadows, hover tilt, doorway cinema + reverse close
assets/css/portfolio-nav.css  ← index only: landing hero (bg-first-page.png) + shared floating top nav + mobile menu + footer contact anchor
assets/css/editorial-refinement.css ← index only: v11 editorial refinement for Rooms 01, 02 and 03 (scoped)
assets/css/career-card.css    ← index only: v12 centred Room 05 career information card, artwork, sections, responsive + motion styles
assets/css/evidence-gallery.css ← index only: v13 Room 09 evidence cards, galleries, lightbox, motion + responsive styles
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
assets/img/evidence/<20 collections>/               ← 56 unique supplied JPEGs + 4 PDF certificates (+ 4 PNG display renders); see assets/README.md
assets/img/projects/<5 folders>/                    ← 23 unique supplied project screenshots (byte-identical copies of root originals); MoneyTwin pending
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
