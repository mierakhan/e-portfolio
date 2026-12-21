# Reference Analysis & Layout Alignment Notes (v4)

## Reference inspected (read-only)

`Portfolio-Example.html` — the owner's previous portfolio, 1.97 MB single file, rendered and
measured in headless Edge at 1440×900 and 390×844. It remained read-only throughout (not modified,
git-ignored, not deployed).

Measured structure:
- White 56px top bar: contextual label left; clock, `>_`, progress % right.
- Dark hero split: eyebrow, large serif name (~260px), italic subtitle, paragraph, pill CTA left;
  arched portrait frame right; ticker strip along the bottom.
- White floating dock (11 icons) with active dark circle; mobile Index/Rooms pill.
- Ten rooms alternating cream / dark backgrounds: 01 light, 02 light, 03 dark, 04 light, 05 dark,
  06 light, 07 dark, 08 light, 09 dark, 10 light. References used green/cream/burgundy; these
  colours are NOT copied.
- Room headers: top hairline, small ROOM 0X kicker, large serif title (~104px), subtitle; Career
  Exploration header is centred.
- Room 03: five clickable skill categories (Programming Languages, Database, Development Tools,
  Operating Systems, Security & Networking; no All filter), a compact 4-column tile grid with
  real monochrome technology marks, and a selected-skill detail panel beside the grid (below the
  grid on mobile); then “The Skill Vault” with four large category cards (Practical experience
  7 items, Academic knowledge 6, Basic exposure 4, Skills to develop 4), then transferable skills
  and competency gaps.
- Room 04: pinned horizontal project exhibition on desktop/fine-pointer (vertical scroll drives
  the six-card track; continues to the next room at the end), native horizontal swipe on
  mobile/tablet/touch/reduced-motion, subtle progress indicator; six projects with actual
  screenshot slots (currently honest “Screenshot required” placeholders because
  `assets/img/projects/` is empty) and animated case-study dialogs with verified content and
  explicit “Not documented yet” notes for challenges/reflections; charcoal/dusty-rose fallback
  background until an image file named `bg-page-project.*` is supplied.
- Room 05: four illustrated image doors (Career Overview, Application Security Analyst, VAPT
  Analyst / Penetration Tester, Network Security Engineer) that open a full-screen career detail
  dialog with Back to Doors and tab navigation (Overview / Career comparison; The role / Skills and
  competency gap / My career direction; single role pages for the two alternative pathways).
- Room 09: evidence filter pills (All evidence, Academic achievements, Certificates and training,
  Leadership and extracurricular, Project screenshots, Other supporting documents) with cream
  evidence cards on charcoal.

### exhibition-background.gif.gif — atmosphere reference
552 × 309 px, 9 frames × 180 ms, black/plum with pink light waves; used directly as the animated
hero and footer atmosphere (original untouched).

## What changed for v4

| Area | v3 (obsidian/plum all-dark) | v4 (reference layout + supplied palette) |
|---|---|---|
| Palette | Obsidian, plum, aubergine, dusty pink | Blush #E9AFC3 · Soft White #FDF9FA · Charcoal #171419 · Dusty Rose #C96F91 |
| Room rhythm | All rooms dark | Alternating light Soft White / charcoal rooms matching reference order |
| Top bar & dock | Dark translucent | White bar and white dock with dark icons, dark active circle |
| Room 05 | Four CSS arch cards + inline tabs | Four original door images → full-screen career detail dialog with tabs and Back to Doors |
| Four doors | Separate directory below hero (v3.1) | Located in Room 05 Career Exploration with the required career mapping; directory removed |
| Room 03 | Vault cards only | Reference Skill Showcase (pills, 19 tiles, live feature card) + four large Skill Vault cards + transfers/gaps |
| Evidence | Dark cards; six data groups | Cream cards on charcoal; five requested categories with matching filter pills |
| Future Prospects | 4 developments | 6 cited developments: AI-assisted security testing, cloud-native application security, API security, DevSecOps, secure software development, increasing cyber threats |
| Project & career facts | Mixed draft wording | Aligned to latest verified facts (LearnTrace design stage; UniTrade UI/frontend; MoneyTwin two-member team; Burp Suite/OWASP ZAP marked planned) |

## Career Exploration door mapping

| Door | Asset | Career page |
|---|---|---|
| Pink | pintu-pink.png | Career Overview → tabs Overview / Career comparison |
| Hijau | pintu-hijau.png | Application Security Analyst → tabs The role / Skills and competency gap / My career direction |
| Purple | pintu-purple-trim.png | VAPT Analyst / Penetration Tester → Role overview |
| Gold | pintu-gold.png | Network Security Engineer → Role overview |

All four images are 1024×1536 PNGs with transparent backgrounds (Purple trimmed from the original's
painted checkerboard background; original preserved). Door hover/focus: gentle lift/scale, glow,
label colour shift; reduced motion supported. Mobile: 2×2 grid with labels above the Index pill.

## Content development notes

- Career pathways each cover role overview, responsibilities, technical skills, professional
  skills, qualifications/certifications, possible industries, career progression and relevance to
  network security; Application Security Analyst is explicitly marked as the selected career.
- Competency gap tab compares required competencies, existing foundation, still-to-develop areas,
  transferable skills and a five-column gap table.
- Development plan keeps four realistic milestones (now → final year → graduation Oct 2028 → early
  career) with measurable outcomes and planned, not earned, certification targets (CompTIA
  Security+ after graduation; later Burp Suite Certified Practitioner or equivalent).
- References added: Souppaya & Morello (2017), NIST SP 800-190, cited in the cloud-native Future
  Prospects item. All eight references are APA 7 and sorted alphabetically.

## Verification summary

- 1440 / 1024 / 768 / 390 widths: no horizontal overflow; one h1 on index and 404; all door images
  load at 1024×1536 once scrolled into view; no missing local links/assets; console/network errors none.
- Accessibility audit: 0 findings (contrast, heading order, names, target sizes, duplicate IDs).
- Interactions verified: skill tile selection + feature card update, skill filter pills, 4 Skill
  Vault dialogs, 4 career doors → dialog titles/tabs/panels, career tab switching, Back to Doors,
  Escape close with focus return, evidence filters, project dialogs, index dialog, mobile Index,
  bar/dock active states, smooth anchor scroll, redirects.
- Original Downloads door files and Portfolio-Example.html untouched (SHA-256 checked).


## v5 — About Me enhancement (Room 01 only)

Supplied assets located at the project root and copied byte-identical (SHA-256 verified):
- `about-me-bg.jpg` (1199×675) → `assets/img/backgrounds/about-me-bg.jpg`
- `miera-picture.jpeg` (1169×1280) → `assets/img/profile/miera-picture.jpeg`

Implementation:
- Room 01 uses the supplied background as a full-bleed `object-fit: cover` layer behind the
  section, with a slow 28s drift/zoom animation (`aboutBgDrift`), layered plum/pink readability
  veil and the existing dashed decor at low opacity. No distortion (cover crop only).
- The static monogram placeholder is replaced by a premium 3D flip profile card: front shows the
  actual portrait inside layered paper/blush borders with lighting, shadow, M monogram seal and
  “Click to discover more” hint; back lists Name (Miera), Programme, University, Campus, Academic
  Stage, Current CGPA 3.39 and Career Goal.
- Flip uses `perspective: 1500px`, `transform-style: preserve-3d` and `backface-visibility:
  hidden`; click/tap or Enter/Space flips, with `aria-pressed`, face `aria-hidden` updates and a
  visually hidden text description. Fixed 4:5 aspect ratio prevents layout shift.
- Desktop (fine pointer, hover) pointer tilt ≤ ±6.5° via CSS variables + requestAnimationFrame;
  gentle floating animation (6.5s), hover shadow/glow, chip/meta/feature hover lifts, entrance via
  existing reveal system. `prefers-reduced-motion` disables drift, float, tilt and transitions.
- Scope: all new CSS is under `#room-1` (`assets/css/about-me.css`) and JS is in
  `assets/js/about-me.js`; rooms 2–10 markup is byte-identical to the previous build and 404.html
  is unchanged. Other pre-existing CSS/JS files were not edited.

Verification:
- Background image loads (naturalWidth 1199×675), `object-fit: cover`, computed animation
  `aboutBgDrift` running and transform sampled at two times differs; reduced-motion gives
  `animationName: none`.
- Portrait loads (naturalWidth 1169×1280, complete).
- Front→back→front via click; Enter flips, Space flips back; focus stays on the card; back content
  fits desktop (card 336×420), tablet (340×425) and mobile (294×368) with no clipping/overflow.
- Pointer move sets tilt variables and pointer leave resets to 0deg.
- Tabs (Interests / Learning Approach / Strengths / Aspirations) still switch correctly.
- No horizontal overflow at 1440/768/390; missing links/assets none; a11y audit 0 findings;
  console/network errors none; original Downloads/root files untouched.

## v6 — Technical Skills refinement (Room 03 only)

Scope: only Room 03's Skill Showcase markup, styles and scripts changed; Skill Vault,
transferable skills, competency gaps, navigation, dock and all other rooms are untouched.

Implementation:
- Removed the old "All / Programming / Database / Tools / Operating systems / Developing"
  pill filter and the old text-monogram tiles. Replaced with five clickable categories:
  Programming Languages (7), Database (2), Development Tools (8), Operating Systems (1),
  Security & Networking (6) — 24 tiles in total. Default category on load: Programming
  Languages with Python selected.
- Tiles are compact 4-column cards (≈97px tall at 1440) with a consistent 32px icon
  holder and 20px monochrome technology SVG mark, name and exposure badge. Icons use the
  actual brand marks inlined from `tech_icons.json` (Simple Icons, MySQL dolphin from
  Iconify `logos`, OWASP ZAP official bolt; three original monoline marks for conceptual
  security skills). Only charcoal / blush / dusty-rose colours are used — no brand neon.
- Selection updates a detail panel beside the grid (330px at 1440) showing category,
  technology name and icon, exposure badge + explanation, Practical context and What I
  have done. Stacks below the grid at ≤900px.
- Category switches use staggered `skillTileIn` animation and detail panel `skillDetailIn`
  fade; both are disabled under `prefers-reduced-motion`.
- Hover: slight lift/scale (`translateY(-3px) scale(1.012)`), soft shadow and dusty-rose
  border; selected tile gets a dusty-rose ring and blush icon chip.
- Statuses kept factual: Used in projects / Used in practice (Python only) / Academic
  exposure / Basic exposure / Skills to develop; Android Studio, SQLite, Figma and
  networking theory are academic exposure, Docker Desktop and Ubuntu basic exposure;
  Burp Suite, OWASP ZAP, OWASP Top 10 and practical security testing are marked as skills
  to develop (not claimed experience). Bitrix24, JavaFX and other previously verified
  items remain represented in the Skill Vault rather than given invented logos.

Verification:
- 5 category buttons, 24 tiles, 0 old `data-skill-filter` elements, 0 "All" filter;
  initial view shows 7 Programming Languages tiles and detail panel Python.
- All five categories toggled; each shows correct names and detail title/badge; PHP tile
  selection updates title, badge, note, context and icon; aria-pressed updates.
- Desktop 1440: detail panel beside grid (`x=1024` vs grid right `1002`), tile 221×97,
  icon 20×20, no overflow. Tablet 768: 4-column grid, detail below grid; Mobile 390:
  2-column grid, detail below grid; no horizontal overflow at either width.
- Hover computed transform `matrix(1.012, 0, 0, 1.012, 0, -3)`, shadow and border colour
  applied. Reduced motion: animation names `none`.
- Regression checks: Skill Vault dialogs (4), all 4 career doors + tabs, evidence filters,
  project dialog, index dialog, dock and anchors still work; console/network errors none;
  a11y audit 0 findings; missing local links/assets none; 404.html unchanged (does not
  load `technical-skills.css`).

## v7 — Projects redesign (Room 04 only)

Scope: only Room 04's markup, the Projects gallery/case-study scripts and `projects.css` were
changed. Projects are still sourced from `content_data.json`; no duplicate project data file was
created. Navigation and the floating dock are reused unchanged.

Implementation:
- Pinned horizontal exhibition on desktop/fine-pointer (`min-width > 900px`, fine pointer, motion
  allowed): `[data-pj-scroll]` gets height = stage height + horizontal overflow distance; the
  sticky stage maps vertical scroll progress to `translate3d(-progress * distance, 0, 0)` on the
  six-card track. At progress 1 the sticky wrapper ends so normal vertical scrolling continues
  into Room 05; scrolling up reverses it. A subtle progress bar + `01 / 06` counter + hint updates
  from the same progress; at the final card the hint reads “Continue to the next room ↓”.
- Mobile, touch-primary devices (coarse pointer), and `prefers-reduced-motion` use the base mode:
  a native horizontal swipe rail (`overflow-x: auto`, `scroll-snap-type: x mandatory`, hidden
  scrollbar, horizontal overscroll contained) with progress driven by `scrollLeft`. No pinning
  and no vertical-scroll interception; vertical page scrolling works normally.
- Wheel/trackpad: vertical wheel/trackpad scroll drives the pinned track natively; horizontal
  wheel delta inside the pinned section is mapped to progress only while inside the section and
  is never intercepted at either boundary. Keyboard focus on an off-screen card moves the pinned
  progress to that card and keeps the page's horizontal scroll at 0.
- Cards: six consistent cards (equal width/height per view, 16px radius, 16:10 preview) each with
  project number, category, serif title, concise verified subtitle, up to 4 tags + `+N`, and a
  “Read Case Study” button. Hover gives a −5px lift, soft shadow and blush border.
- Screenshot slots: real `<img>` is used automatically when a file exists in `assets/img/projects/`
  matching the expected base name (`.webp/.png/.jpg/.jpeg/.avif`). Since the folder contains only
  `.gitkeep`, all six currently render a clearly labelled `Placeholder` / “Screenshot required”
  frame including the expected path — no conceptual cover art and no fabricated screenshot.
- Case studies: six `<dialog class="case-dialog">` modals generated from verified blocks in
  `content_data.json`, with a large screenshot/placeholder hero and the required sections:
  Project overview · Problem / motivation (derived from the documented objective) · Objectives ·
  My contribution · Features and functionality · Technologies used · Challenges and solutions ·
  What I learned. EZ Rental adds the verified “Technical implementation” block; LearnTrace shows
  its design-stage status callout and “Planned features — not yet completed” flag. EZ Rental's
  “No separate individual contribution statement was supplied” limitation and MoneyTwin's
  two-member joint contribution are preserved. Challenges and What I learned say “Not documented
  yet” for all six because the existing verified notes contain no such details; nothing was
  invented.
- Modal behaviour: native top-layer dialog with dimmed blurred backdrop; open slide/fade
  (`casePanelIn`), animated close (`casePanelOut`), `is-locked` background scroll lock, focus
  returned to the opening button, body container scroll reset, Escape/close-button/backdrop
  dismissal, internal scrolling contained, single-column sections under 760px.
- Background: the folder contains no image file named `bg-page-project`; the only matching items
  are `bg-page-project.html` (a saved Pinterest page titled “(193) Pinterest”, query “Cute laptop
  wallpaper”) and `bg-page-project_files/`. These are not images and were not used. The builder
  looks for `bg-page-project.{jpg,jpeg,png,webp,avif}` in the project root (or
  `assets/img/backgrounds/`), copies a root original to `assets/img/backgrounds/`, and applies it
  as `cover`/centre with a readability veil; with no image present the section uses a
  charcoal/dusty-rose fallback and emits no broken URL.
- Typography: confirmed only two families are in use — Instrument Serif (headings/project titles)
  and Instrument Sans (everything else). `tokens.css` fallback stacks were trimmed to those two
  families plus generic `serif`/`sans-serif`; Projects uses restrained tracking (≤0.1em) and no
  new font family. Letter spacing and styling of other sections were not redesigned.

Verification:
- 1440×900: pinned; wrapper 2044px (stage 900 + distance 1144); six cards 384×502; at 25/50/75/100%
  track X = −286/−572/−858/−1144px, progress 25/50/75/100, current 02/03/05/06; last card right
  edge aligns with container right at 100%. Beyond the wrapper vertical scroll moves the stage up
  and Room 05 enters (stage top −260 at +260px); vertical wheel at the end advances normally.
- Trackpad/wheel: vertical wheel moves scroll and track; horizontal wheel (Δx 140) advances
  progress; at the end horizontal wheel is not prevented.
- Layout checks: 1440×900, 1280×720, 1024×768 pinned with cards fitting the viewport and clearing
  the dock; 768×1024 and 390×844 native swipe with no horizontal page overflow. Compact laptop
  height mode (`max-height: 860px`) keeps cards above the dock. Focus on the sixth card moved
  progress to 100 / card 06 with no stray horizontal scroll.
- Native rail: tablet 768 scrollLeft 0 → 709/1435 (49%, card 03) → 1435/1435 (100%, card 06);
  mobile 390 real touch swipe moved scrollLeft 0 → 334 (20%, card 02), page vertical scroll still
  worked afterwards. Reduced-motion (1440): pinned false, native rail, modal animation none and
  close immediate.
- All 6 “Read Case Study” buttons open their matching dialog titles; all six have the 8 required
  sections (EZ Rental 9 with Technical implementation), hero placeholder + expected path, full tag
  list; tested close by button, Escape (focus returns to opener) and backdrop; body lock/unlock
  correct; mobile modal 367px wide inside 390 viewport, 1-column sections, no page overflow.
- Fonts computed in use: `"Instrument Sans", sans-serif` and `"Instrument Serif", serif` only.
- A11y audit: 0 findings (contrast, heading order, names, target sizes, duplicate IDs) on index
  and 404. Link/asset scan: no missing site links/assets (the saved Pinterest `bg-page-project.html`
  is not part of the site). Console/network errors: none. `404.html` unchanged (does not load
  `projects.css` or contain case dialogs).
- Regression: Skill Vault dialogs (4), all four career doors + tabs, evidence filters, new case
  dialog, index dialog, mobile menu, dock/anchors still pass.
- Still missing from the owner: real screenshots for all six projects (paths in README/assets
  README), verified Challenges/Solutions and What I learned text for each case study, and an
  actual `bg-page-project` image file (JPG/PNG/WebP/AVIF).

## v7.1 — Projects refinement (Room 04)

- Desktop pinned gallery now shows exactly three large cards per viewport (432×541 at 1440×900):
  card width is `(track width − 2 gaps) / 3`; the 4th card starts off-screen at progress 0 and the
  final three cards fill the viewport at progress 1. Verified 3 full cards + 0 partial at 1440,
  1366, 1280 and 1024 widths; tablet/mobile remain native swipe rails.
- Card preview is a button opening a separate `.lightbox-dialog` viewer (large screenshot or
  honest placeholder); clicking a preview never opens the case study. “Read Case Study” is a
  separate bottom-left button opening the case dialog.
- Added subtle pointer-driven 3D tilt (≤4.2° / 3.2°, perspective 1500px), layered shadow, preview
  zoom and hover lift; disabled under reduced motion and on coarse pointers.
- Typography enlarged across card title (42.5px at 1440), description (16.3px), tags (13.4px),
  buttons (15px), placeholder copy and modal body (16px) / serif section titles (24px); no
  uppercase tiny labels in Room 04. Still only Instrument Serif + Instrument Sans.
- Case study sections renamed to Project overview · Problem statement · Objectives · My
  contribution / team contribution · Main features · Technologies used · Challenges and solutions ·
  What I learned (always eight; EZ Rental technical implementation folded into Technologies used).
- Verified: all 6 case buttons + all 6 preview lightboxes open/close; hover/tilt; wheel/touch/
  keyboard; 1440/1366/1280/1024/768/390 layouts; reduced motion; 0 a11y findings; no errors.

## v8 — Career Development Plan redesign (Room 06 only)

Scope: only Room 06 markup, `career-plan.css`, section-specific dialog handlers in
`exhibition.js`, and generated `index.html` changed. Navigation/dock and all other rooms were
preserved; `404.html` is unchanged and does not load `career-plan.css`.

Implementation:
- Replaced the long four-column text cards with four compact milestone cards in one horizontal
  row on desktop, each showing only: large milestone number, period, title, one short intro
  sentence and an “Explore Milestone” cue. A fine pink timeline rail with four nodes sits above
  the row. No learning activities, practical actions or measurable outcomes appear on the main
  page (`mainHasFullContent: false`).
- Card copy uses the requested periods/titles: 01 Now: Year 3, Semester 5 / Build My Foundations;
  02 Final Year / Develop Practical Security Skills; 03 Graduation: October 2028 / Prepare for
  the Industry; 04 Early Career / Grow as an Application Security Analyst. Intros restate the
  existing documented main goals without adding new facts.
- Each card opens its own large `.plan-dialog` (via shared modal helpers) with Main goal, Learning
  activities, Practical actions, Measurable outcomes, plus a preserved Timeline and Expected
  evidence note parsed from the existing verified evidence string. All existing bullet items are
  kept verbatim (including the two overlapping lab-report outcome bullets in Milestone 02).
- Dialog: scale-and-fade 3D entrance (`planPanelIn`, perspective/translateY/scale/rotateX),
  animated close, dimmed blurred backdrop, clear Close button, Esc and backdrop dismissal, `html.is-locked`
  background scroll lock, focus returned to the opening card, internal scroll container with
  `overscroll-behavior: contain`, single-column sections on mobile. Reduced motion removes
  animations/transitions and closes immediately.
- Responsive: desktop 4 columns; ≤1024px 2 columns (rail/connectors hidden); ≤640px one vertical
  stack of compact cards. Dialog fits at 390px with independent scrolling.

Verification:
- Desktop 1440: 4 cards on one row, equal 299×310 px; rail visible; section height 770px; only the
  allowed card fields rendered; fonts only Instrument Serif + Instrument Sans. Hover: translateY(-5px),
  rose border, layered shadow, arrow moves 3px.
- All 4 cards open their matching dialog (`plan-01`…`plan-04`); headings exactly Main goal / Learning
  activities / Practical actions / Measurable outcomes; bullet counts match the source data
  (01: 3/3/3, 02: 4/2/4, 03: 3/2/3, 04: 3/2/2); all 34 list items + goal + evidence strings verified
  present in their dialogs. Dialog rendered 940×810 at desktop with `scrollHeight 992 > clientHeight
  810`, independent scroll; close button, footer close button, Esc (focus returns to card), backdrop
  click and keyboard Enter all tested on all four milestones; all close + unlock correctly.
- Tablet 768: 2×2 grid (cards 329×277), rail hidden, no horizontal overflow; modal 722px wide, fits
  768 with 2-column sections.
- Mobile 390: single column stacked cards (344px wide, 234–262px tall), rail hidden, no overflow;
  modal 367px wide inside 390 viewport, 1-column sections, internal scroll (`1484 > 776`), close
  button 78×40 at top-right, body text 15.2px / section titles 21.8px / dialog title 35px.
- Reduced motion: modal animation `none`, card transition 0s, close immediate.
- A11y audit 0 findings (contrast, heading order, names, target sizes, duplicate IDs);
  missing local links/assets none; console/network errors none; regression pass for Skill Vault,
  4 career doors + tabs, evidence filters, project case dialog, index dialog, mobile Index and
  dock anchors.

## v9 — Room 05 door animation refinement

Scope: only Room 05 door motion and its career-dialog enter/leave choreography. Files changed:
`assets/css/career-doors.css` (new, linked from `HEAD_INDEX`), the Room 05 block of
`assets/js/exhibition.js`, generated `index.html` (one `<link>` line), README and this note.
`404.html` unchanged; no door image, label, career content or other room changed.

Implementation:
- Each `.career-door` gets a `.door__float` wrapper around the existing `.door__frame` and a
  `.door__shadow` sibling (created once by JS), so idle float (`doorFloat`, 6.4/5.8/6.9/6.1 s,
  negative delays -0.5/-1.7/-2.9/-3.7 s, bob 8/9/7/6 px) never shares a transform with the
  hover/tilt on `.door__frame`. Shadow (`doorShadow`) counters the float with scaleX/opacity.
- Desktop pointer-only tilt uses CSS variables `--tilt-x/--tilt-y` (≤3.5°/4.5°), hover lift -6 px
  on the frame, and leaves the float animation running. Touch/reduced-motion guards in CSS + JS.
- Opening: `#room-5.is-cinema` pauses all floats and dims/recedes the three unselected doors;
  after pausing, the selected image rect is measured and a `.door-cinema` overlay travels from
  that rect to a centred 2:3 doorway. Leaf swings `rotateY(-108deg)` from `left center` over
  0.64 s with a charcoal shade overlay; portal, light spill and 5 subtle motes reveal; stage
  zooms to 2.4×; a soft warm flash plays; careerDialog opens at ~1.22 s with staggered header/
  body/content rise; cinema hides at ~1.58 s. Total click → settled room ~2.0 s.
- Closing: Back to Doors/Escape fades the room, reveals the zoomed-open doorway behind it
  (dialog + backdrop made transparent while children fade), pulls the camera back, closes the
  leaf with a 0.6 s keyframe (small 2.2° settle), fades portal/spill, returns the doorway to
  the original measured rect, brightens other doors via `.is-finishing`, then closes the dialog
  (~1.23 s measured to dialog close; transitions settle ~1.6 s). Focus returns to the opener.
- Interruptions: second click/overlay click/Escape during opening cancels and unlocks; Escape
  during closing completes immediately; rapid alternating clicks end in a clean open room.
- Portal uses a soft-edged radial light panel (explicit ellipse mask, no hard rectangular slab)
  and lowered glow/spill strengths; palette uses existing tokens (`--blush`, `--dusty`, `--ink`,
  `--paper`) with warm-white light spills.
- Short desktop viewports (≤820 px high, then ≤740 px high) compact Room 05 doors (max-width
  920/820 px) and paddings so all four labels stay above the floating dock at 1366×768 and
  1280×720; 1440×900 layout unchanged.
- Reduced motion: no float/tilt/cinema; doors open via a 0.18 s opacity fade and close via a
  0.16 s fade; focus/lock behavior preserved.
- `will-change: transform` is set only on the three cinema transform layers during the
  sequence and cleared when it ends.

Verification (headless Edge CDP, dedicated harness `cdp_doors_v2.py` — 0 failures):
- Desktop 1366×768: 4 doors, originals loaded 1024×1536 rendered ratio 0.667, one float wrapper
  + shadow each; durations 6.4/5.8/6.9/6.1 s, delays -0.5/-1.7/-2.9/-3.7 s; all four float and
  shadows animate; labels end at y=653 vs dock top 694; no overflow; two font families only.
- Hover: frame `matrix3d` includes -6 px lift and 3D rotation; tilt signs flip at opposite corners
  (`--tilt-x` 0.56°→ opposite; `--tilt-y` ±); float transform continues changing during hover;
  reset matrix `matrix(1,0,0,1,0,0)` on leave.
- Each of the 4 doors at 1366: opening shows dimmed doors opacity 0.36 / scale 0.965,
  selected opacity 0, all floats paused, leaf transform origin `0px 261.1px` (left hinge),
  portal opacity rising, 5 motes + spill, matching original image src, dialog waits until the
  sequence finishes (measured click → dialog 1.26–1.28 s; settled room ~2.0 s). Open room titles,
  tabs, panels, focus on Back, lock, hidden cinema and cleared will-change all correct; tab
  switching verified; reverse close measured via probe 1.23 s to dialog close, focus returned to
  the exact door, button rect drift 0 px, scroll/height unchanged, all floats running, all door
  opacities 1, cinema hidden, no overflow.
- Interruptions: Escape during opening cancels (no late open, focus restored, float running);
  double click cancels; overlay click cancels; Enter/Space keyboard open, Escape cancels opening
  or reverses open room; Escape mid-closing completes safely; 5 rapid alternating clicks end in
  the correct open room, then close cleanly.
- Tablet 820×1024: 2×2 grid (352 px cards, two rows), floats running, all 4 doors open/close with
  no dialog overflow, focus restored, rect drift 0 px.
- Mobile 390×844 touch: 2×2 grid (137 px cards), floats running, `(hover:hover) and
  (pointer:fine)` false, touch tap opens, doorway rect 280×420 inside 390×844 during opening,
  leaf animates, all 4 open/close with no dialog/body overflow, focus restored, labels end at
  y=720 vs Index pill top 780, no pointer tilt.
- Reduced motion: float/shadow `animation-name: none`, transforms none, hover tilt empty; all 4
  doors open directly with `is-reduced-enter` (no `.door-cinema`) and close with
  `is-reduced-leave` fade; Escape closes; focus correct.
- Extra probe: leaf shade opacity 0.41 mid-open / 0.55 open; portal opacity 0.82 mid / 1 open;
  `will-change: transform` present on stage/doorway/leaf during open and close, empty at rest;
  close-mid leaf animation `doorLeafClose`, stage scale 1.55 pulling, portal 0.27 fading, floats
  paused; mobile labels clear of Index pill; no errors.
- A11y audit 0 findings (index + 404); missing site links/assets none; regression pass for Skill
  Vault, evidence filters, project case dialog, index dialog, other rooms, dock/nav; `404.html`
  unchanged and does not load `career-doors.css`; no image files modified.

## v10 — Portfolio landing page + shared top navigation

Scope: landing page, shared navigation (index only), page title/meta, footer copy/contact anchor.
All ten room sections in `index.html` are byte-identical to v9; all project/career/milestone
dialogs except the removed old `indexDialog` are unchanged; `404.html` and the ten redirect stubs
are unchanged.

Assets:
- Supplied `bg-first-page.png` (1457×1079 RGB PNG) copied byte-identically to
  `assets/img/backgrounds/bg-first-page.png` (SHA-256 ac234ae0…eab); project-root original left
  untouched and added to `.gitignore` (source-only, excluded from deployment zip).
- No other image, font or third-party asset added; only existing Instrument Serif + Instrument
  Sans remain.

Implementation:
- New `assets/css/portfolio-nav.css` (index only, loaded after room styles):
  - `:root { --bar-h: 84px; }` on index for nav clearance; exhibition.js `barH` now falls back to
    the CSS variable when the old `#bar` is absent so anchor offsets and Projects pinned layout
    stay correct.
  - Floating fixed pill `.site-nav-wrap/.site-nav`: soft-white translucent (`rgba(253,249,250,.78)`),
    backdrop blur, radius 999px, top 17–20px desktop; brand “Miera” in serif 1.55rem; six links +
    outlined “Let's Connect” CTA; rose-ink `#8F3F60` active pill with dot; hover blush wash;
    `.is-scrolled` raises opacity to 0.94 and shadow. Nav entrance animation + reduced-motion off.
  - Mobile ≤760px: full-width pill with 44px hamburger toggle; dropdown card absolute under pill;
    closed menu `visibility:hidden; inert`; open transitions opacity/transform; all links min-height
    46px; CTA becomes solid charcoal block.
  - `.hero.hero--portfolio`: full 100svh; background layer uses `bg-first-page.png` with
    `background-size: cover`, `background-position: center 52%` desktop, `62% 54%` ≤900px and
    `68% 56%` ≤760px; slow 34s drift; soft radial local glow behind `.hero__copy` plus subtle
    overlay for readability; charcoal serif name (clamp 6.4–15.5rem), two role lines, lede,
    primary/secondary buttons; stagger entrance (`heroNameIn`, `heroFadeUp` .48/.64/.8s);
    pointer parallax/3D via `--bg-x/--bg-y/--copy-x/--copy-y/--copy-rx/--copy-ry`; reduced-motion
    disables all transforms/animations. Old gif, portrait arch and ticker no longer in hero.
  - Footer `.site-contact#contact` anchor + reduced bottom padding (dock removed).
- New `assets/js/portfolio-nav.js`: mobile menu toggle (touch/keyboard, Escape + focus toggle,
  outside pointerdown, inert closed, closes on link click and breakpoint change); scroll style
  `.is-scrolled`; active link mapping to `#top`, `#room-1`, `#room-3`, `#room-4`, `#room-5`,
  `#contact` with `aria-current="location"`; pointer parallax/3D only when fine pointer and motion
  allowed, resets on leave/blur and when reduced motion turns on.
- `build_exhibition.py`: new `nav` markup replaces `{bar}`, `{dock}` and `{index_dialog}` on index
  only; new hero/footer; title/meta/OG updated for index only via HEAD_INDEX replacements; preload
  for `bg-first-page.png`; new CSS/JS links. `bar`, `dock`, `index_dialog` variables kept only for
  404 generation so 404 stays byte-identical.
- Landing copy: title “Miera”; roles “Computer Science Student” / “Aspiring Application Security
  Analyst”; intro “Building digital solutions, exploring technology, and developing my skills in
  application security.”; CTA “Explore My Portfolio” → `#room-1`; secondary “View My Projects” →
  `#room-4`; skip link “Skip to content”; title “Miera — Computer Science Student”; footer “Back
  to top” + “Miera · Computer Science Student”. No exhibition/gallery/Digital Universe wording in
  landing, nav, title/meta or footer (room content inside Rooms 01–10 untouched, including two
  pre-existing sentences that use the word “exhibition”).
- Navigation destinations: Home `#top`, About `#room-1`, Skills `#room-3`, Projects `#room-4`,
  Career `#room-5`, Contact `#contact`, Let's Connect `#contact`. No contact email or LinkedIn URL
  exists in the project (`docs/CONTENT-INVENTORY.md`: not supplied), so `#contact` is an honest
  footer anchor stating details are being finalised; no address/URL was invented. Contact details remain the owner's to supply.

Verification (dedicated harness `cdp_landing_v2.py` — final run 0 failures):
- Desktop 1366×768: title/meta/OG correct; no old `#bar`, `#dock`, `.mobile-index`, `#indexDialog`
  or `[data-open-index]`; exactly one `<nav>`; nav order = Miera, Home, About, Skills, Projects,
  Career, Contact, Let's Connect; href list = #top, #room-1, #room-3, #room-4, #room-5, #contact,
  #contact; every target exists. Nav 642×57 at x362–1004, y17–74, radius 999px, rgba background,
  backdrop blur, brand 24.8px > link 13.44px, desktop links one row (CTA 1px taller, centered).
  Hero copy exact; no hero `<img>`/portrait/arch/ticker/eyebrow; bg computed `url(.../bg-first-page.png)`,
  size cover, position 50% 52%; network resource fetched 2,345,439 bytes; hero 768px tall, copy top
  214 > nav bottom 74; h1=1; no overflow; fonts only Instrument Serif/Sans.
- Motion: entrance names `navEnter`, `heroNameIn`, `heroFadeUp` with staggered delays
  (.48/.64/.8s); 34s `portfolioBgDrift` transform changes over 1.1s; pointer at (1100,220) vs
  (260,600) flips `--bg-x`, `--copy-ry` signs and produces matrix3d on copy; synthetic
  pointerleave clears vars and returns copy to identity; nav link hover turns rose-ink; CTA hover
  computes `translateY(-3px)`, stronger shadow and arrow shift; CTA click scrolls to room-1
  (top 84 > navBottom 74), active About, hash #room-1, is-scrolled true (nav bg rgba .94).
- Nav links clicked through: Home (y0, Home active), About (top 84), Skills (84), Projects
  (room-4 top 0; `.pj-kicker` 10px below nav), Career (84), Contact + Let's Connect (#contact
  visible, Contact active, block text present), brand returns home. Room-2 → About active;
  rooms 6/9/10 → Career active; nav stays fixed at y17 in all. Keyboard Tab reaches links with
  visible 2px rose outline; Enter opens Skills. No console/network errors.
- Tablet 820×1024: full pill 572px (x124–696), hamburger hidden, menu flex, one row, no overflow;
  hero 1024px, copy 379–724; bg pos 62% 54% cover; Projects nav link works.
- Mobile 390×844 touch: pill 366px (x12–378) at y10–69; toggle 44×44; menu hidden + inert; hero
  844px, copy 288–646, no overflow; bg pos 68% 56%; CTA 320×53 and secondary 320×48; no hero
  image; fine pointer false; pointermove does not set parallax vars. Touch tap opens menu
  (364px wide, y78–440, all labels, min link height 46); Escape closes and focuses toggle; Space
  opens; outside click closes; About link closes menu, scrolls top 84 > nav bottom, active About;
  Home returns top; Let's Connect reaches contact & closes menu.
- Reduced motion (1366): nav/hero/bg animation names none, drift transform none, title opacity 1
  and transform none; pointermove sets no parallax/tilt vars; CTA/link navigation still works;
  mobile menu still opens/closes without issue.
- Regression spot checks: Room 03 Database category/detail (MySQL, 2 tiles), Room 04 case-study
  dialog, Room 05 door open/close with nav still fixed after close, Room 06 milestone dialog,
  Room 09 evidence filter all pass; a11y audit 0 findings on index + 404; link/asset scan 0
  missing; no console/network errors; 404 and redirect stubs diff empty.
- Section preservation check (git HEAD vs new index): all ten room sections byte-identical
  (122,581 chars); all dialogs identical except intended removal of `indexDialog`; no images
  modified.
- Still missing from owner: contact email / LinkedIn URL for the Contact block; existing project
  screenshots, certificates, CGPA/Dean's documents etc. remain as previously reported.

## v11 — Editorial refinement: About me, Academic Background, Technical Skills

Scope mapping: the brief refers to About me as “Room 02” and Academic Background as “Room 03”,
while the portfolio numbers them Room 01 (About me), Room 02 (Academic Background) and Room 03
(Technical Skills). The three named sections were refined; landing page, top navigation and
Rooms 04–10 were not touched. Room 1 and Room 3 markup is byte-identical to v10 — their changes
are CSS-only; Room 2 markup was rebuilt from `build_exhibition.py` (content from
`content_data.json`).

- New index-only stylesheet `assets/css/editorial-refinement.css` (loaded last, after
  `portfolio-nav.css`); every selector is scoped to `#room-1`, `#room-2` or `#room-3`.
  No new font families (Instrument Serif + Instrument Sans only), no new image assets; the new
  visual markers are inline monoline SVGs (code, database, shield, workflow, medal, trophy).
- About me: back face restyled as a Soft White/blush paper dossier (`background-color:#FDF9FA`
  plus gradient) with label-left/value-right rows, dividers, programme wrapping and a prominent
  serif “Miera”. Personality tags reduced in padding/type slightly so all three sit on one row
  at desktop. Right panel top-aligned with the profile card (6px optical offset) and enlarged;
  meta details are rule-separated rather than boxed. Flip/tilt/tabs/JS untouched.
- Academic Background: replaced the four plain timeline boxes + four plain white study cards
  with an overview band (programme, campus, standing, CGPA 3.39, October 2028, interests), a
  2-column grid of four varied cards (soft white + blush, blush pink, charcoal, soft white +
  rose), 01–04 markers, inline SVG icons, required headings and all 19 original bullets; the
  networking caveat moved to a full-width blush-bordered callout below the grid, and a
  distinct Academic Achievement band highlights the two existing awards (Dean’s Award,
  Semester 4 Session II 2025/2026; 3rd Place, Top Coder Competition 2026, UniSZA). No facts,
  awards or bullets were added or removed; card tags/kickers are descriptive labels only.
- Technical Skills: smaller/consistent tile sizing, bigger name/status text, explicit blush
  selected state, refined category pills and a soft-white detail panel with blush top rule;
  same five categories, no All filter, all 24 tiles/descriptions unchanged.
- Contrast audit fix: gradient panels now declare an explicit `background-color` so the
  automated contrast probe resolves the true surface (previously it walked to the dark section
  behind the light panels and reported false failures).

Verification (headless Microsoft Edge/CDP):
- Dedicated harness `cdp_rooms123_verify.py`: 0 failures. Covers desktop 1440, tablet 820 and
  mobile 390; profile flip by click/Enter/Space, back fit and no clipping at 390; right panel
  alignment (0.3px); chips one row; Room 2 exact 4 headings and 5/4/6/4 = 19 bullets matching
  `content_data.json`, 2-column/equal-row heights, 2 awards, caveat text; Room 3 five
  categories (7/2/8/1/6 = 24), no All, all 24 tiles clicked with matching detail title/badge/
  note, one selected tile per category; no overflow at any breakpoint; reduced-motion
  transitions 0s; 0 console/network errors.
- Accessibility audit: 0 findings on index and 404 (contrast, headings, names, targets, IDs).
- Local link/asset scan across all HTML: 0 missing.
- Regression harness (`cdp_regression_projects.py`, updated for the v10 top nav): Skill Vault
  and skills detail, career doors/dialogs/tabs, evidence filters, project case dialog, top nav
  and mobile career dialog all pass; no console/network errors.
- Preservation: Rooms 04–10 and landing/nav byte-identical; Room 1 and Room 3 markup identical;
  Room 2 only changed section; 404 and ten redirects unchanged; no images/fonts modified.

### v11.1 — readability and wording polish

- Raised remaining small labels on the refined sections: profile-back labels 0.70rem desktop /
  0.64rem mobile, values 0.81rem mobile, flip hints 0.63–0.68rem, academic fact labels 0.71rem,
  card tags 0.72rem, award kickers 0.72rem, skill category counts 0.70rem, detail category
  labels/block headings 0.72rem and detail badges 0.70rem. Profile-back still fits exactly
  (456/456 desktop, 412/412 mobile) with no clipping at 390px.
- Software Engineering & Development Practices bullet 2 now reads “Recording expected and
  actual test results (basic manual testing with Bitrix24)” per the brief; the other 18 bullets
  and all facts remain unchanged.
- Re-verified: `cdp_rooms123_verify.py` 0 failures; `cdp_a11y_new.py` 0 findings; screenshots
  re-checked at 1440 and 390; no console/network errors.

## v12 — Room 05 career information card

The career dialog opened by the four Room 05 doors is no longer a full-screen white article.
The native `<dialog id="careerDialog">` now acts as the centred card itself (`position:fixed;
inset:0; margin:auto; width:min(90vw,1360px); height:min(88dvh,940px); border-radius:28px`) with
its `::backdrop` dimming/blurring the room behind (`rgba(18,14,20,.6)`, `blur(8px)`). Keeping the
existing dialog element meant the door state machine, focus handling, Escape/Back-to-Doors close
sequence and open/close classes all continue to work unchanged.

- Header: charcoal hero with `Room 05 · Career Exploration` crumb, Back to Doors pill and a
  separate 40px **×** close button, pathway number chip, pathway/category labels, serif title,
  summary, and a pathway-specific inline SVG artwork panel (overview arches, AppSec shield/code,
  VAPT radar, network nodes); pathway accents use only blush/rose/charcoal tints. AppSec shows a
  blush **★ Preferred Pathway** badge and a stronger blush header glow. Header tabs stay in
  place, restyled as pills with arrow-key keyboard support unchanged.
- New `career_config` metadata (number, pathway, category, badge, lead, visual) is populated by
  the existing `prepareCareer()` in `assets/js/exhibition.js`; no new event listeners were added
  for the card apart from the extra close button reusing the existing `[data-career-close]`
  binding.
- Body: soft-white/blush gradient scroll area (`overscroll-behavior:contain`, internal scrollbar)
  with source/reference strip and editorial sections **B–F** built in `build_exhibition.py` from
  the same `content_data.json` pathways data: responsibilities checklist, technical (charcoal) +
  personal/professional (blush) tag panels, qualification/recommended-certification panel beside
  a dashed “Currently held — no certifications are claimed as earned” panel, industries and
  progression panels, and a charcoal relevance feature strip. The AppSec role tab also keeps the
  Assignment component C heading/lead/rationale cards; the gap tab keeps its three columns,
  transferable cards and competency table; the direction tab keeps its rationale cards and
  two columns. Alt pathways use the same A–F section builder. Overview keeps its three pathway
  cards (restyled with numbers/icons) and comparison table (sticky charcoal header, blush row
  labels; horizontal scroll wrapper on small screens).
- Motion: `careerCardIn` (fade + 24px rise + scale .955), header/body/item entrances staggered
  .14–.38s; panels/path cards/rationale cards lift -2px on hover; close reverses through the
  existing door sequence; `prefers-reduced-motion` removes card/section animations and
  transitions. The door cinema timing is unchanged (dialog still opens at ~1220ms).
- New stylesheet `assets/css/career-card.css` (index-only, loaded last after
  `editorial-refinement.css`). No new fonts, images, libraries or dependencies; doors untouched.

Verification:
- `cdp_career_verify.py`: 0 failures — all four doors open correct cards/titles/meta/visuals;
  desktop card 1296×792 (90% × 88% of 1440×900) centred; backdrop dim/blur present; close and
  Back controls visible; Escape/close/Back close smoothly and restore focus; card scroll via
  wheel/touch moves body while page stays locked; tabs click + ArrowRight work; panels hover
  lift (-2px); final section fully visible at scroll end; 0 horizontal overflow at 1440, 1024,
  820, 390, 360; content scrolls internally at 1024/820/390/360; reduced motion opens/closes
  with no animations; 0 console/network errors.
- `cdp_doors_v2.py` (updated for the v10 fixed top nav geometry): 0 failures — door float/tilt,
  cinematic open/close, interruption handling, reduced motion, focus return all still pass.
- `cdp_regression_projects.py`: pass (Skill Vault, career doors/dialogs/tabs, evidence filters,
  project case dialog, top nav); no console errors.
- `cdp_a11y_new.py`: 0 findings on index + 404. Link/asset scan: 0 missing.
- Text preservation check (HEAD dialog vs new dialog): 261 old text chunks → only two missing:
  the old off-by-one “02 · Alternative pathway” / “03 · Alternative pathway” kickers, replaced by
  correct doorway numbers 03/04 in header meta. All citations (CISA n.d.-a/b/c, OWASP 2025,
  Scarfone et al. 2008, Souppaya et al. 2022, NIST SSDF) and all bullets retained.
- Scope: only the Room 05 door/career dialog block in `index.html` changed; Rooms 01–04 and
  06–10 byte-identical, 404 + redirects unchanged, door images untouched.

## v13 — Room 09 Supporting Evidence: real image gallery

Scope: Room 09 only. The owner added 54 JPEG images and one PDF certificate to the project
root. Files kept arriving while the task was in progress — the EZ Rental/RumahRasa
screenshots, the PDF, then eight LearnTrace files — so the directory was re-inventoried before
final verification. All were opened/rendered and inspected with vision and deduplicated by
SHA-256. Two LearnTrace files (LEARNTRACE 2 and LEARNTRACE 5) are byte-identical duplicates
of already-shown screenshots, leaving 52 unique JPEGs plus the PDF = 53 display images in 19
gallery collections. `bg-page-project_files/` (saved Pinterest page thumbnails), the portrait
and existing site assets were excluded as unrelated. Every unique root evidence file is
represented exactly once; the two duplicate files are reported, not repeated.

Collections (19 galleries, 15 multi-image + 4 single-image = 53 display images):
- Academic achievements (1 gallery): Dean’s Award (SIJIL ANUGERAH DEKAN + ANUGERAH DEKAN EXTRA).
- Competitions & recognition (1): 3rd Place Top Coder 2026 (3rd-ranking cert, participation
  cert dated 18 October 2026, event photograph).
- Military training & Wataniah (6): APMS (3), KADAR (6: certificate + five course photos),
  Kawad Teras Disiplin (2), Perbarisan Bulanan (3), Latihan Kem Tahunan (3), Perarakan Hari
  Kemerdekaan ke-68 (1).
- Leadership & community (5): Suara Wataniah (2), Kehidupan Wataniah Bersatu dengan Alam (1),
  Serikan Harapan (2), CSR Kita Prihatin (2), CIMIC community activity (3).
- Workshops & seminars (2): Webinar How Hackers Break into AI (1), UTM/MDEC digital-skills
  workshop (3).
- Certificates & documents (1): Introduction to AI — Google / Coursera (PDF certificate from
  the supplied file, rendered uncropped to PNG for display; original PDF preserved and linked).
- Project screenshots (3): EZ Rental (2), RumahRasa (7), LearnTrace (6 of 8 supplied —
  LEARNTRACE 2 and LEARNTRACE 5 are exact SHA-256 duplicates and not repeated) — 17
  late-arriving unique project screenshots.
- Pending uploads (archive): 14 existing placeholder records (CGPA result, four certificates /
  AI training, UniPass/UniTrade/MoneyTwin screenshots, six professional documents).
  Existing card titles, metas, details and “Shows” text are preserved; supplied items replaced
  their “pending” placeholders with real galleries.

Implementation:
- `assets/img/evidence/<collection>/<original filename>` copies (52 unique JPEGs + 1 PDF,
  SHA-256 verified byte-identical; root originals untouched; plus one derived PNG render of
  the PDF). HTML paths URL-encode spaces.
- `build_exhibition.py` Room 09 block rebuilt: nine filter pills, group headings, 19
  `.eg-card` galleries with stacked `<img class="eg-slide">` (one `.is-active` at a time),
  per-image caption, prev/next buttons (hidden for single-image galleries), `1 / n` live
  counter, pending archive and updated note; `evidence_lightbox` dialog added to the page
  (`.lightbox-dialog eg-lightbox`, reusing the existing lightbox open/close/focus/backdrop
  helper bindings).
- `assets/css/evidence-gallery.css` (index-only, last): 2-column large cards (622×~859px at
  1440), 4:3 dark matte image stage with `object-fit: contain`, fixed caption height and fixed
  stage height (no layout shift when switching), soft-white/blush bodies, charcoal/blush groups,
  3D tilt/lift + 2% hover zoom on fine pointers, 44px arrows, responsive 1-column at ≤900px,
  lightbox contain viewer, reduced-motion overrides.
- `assets/js/exhibition.js`: gallery state, prev/next/wrap, keyboard ArrowLeft/Right, pointer
  tilt, lightbox open/next/prev/Arrow keys/counter/caption, stage-outside click close, reused
  `openAnimatedDialog`/`closeAnimatedDialog`; no duplicate close listeners.

Verification (headless Edge):
- `cdp_evidence_verify.py`: 0 failures — 19 galleries / 8 groups / 9 filter pills; 53 unique
  slides load (naturalWidth > 0); 4 single-image galleries hide arrows and show `1 / 1`; 14
  pending cards; desktop cards 622×859 with 2 columns; stage 4:3 and contain; KADAR arrow
  previous/next/wrap and counter; card geometry identical before/after switch; keyboard arrows;
  gentle tilt variables + matrix3d and 2% hover zoom, reset on leave; lightbox matches active
  image, title/counter/caption, aspect ratio diff 0.000, next/ArrowLeft/Escape/close/backdrop/
  stage-outside close, focus returns; single-image viewer hides arrows; each filter isolates its
  group and All restores 8; 1366 / 820 / 390 / 360 no page overflow, no card overlap, arrows
  ≥44px, viewer inside viewport, portrait certificate displayed 612px tall desktop / 476px at
  390 / 429px at 360, contain; reduced motion transitions 0s, 3D transform none, arrows and
  viewer still work; no console/network errors.
- `cdp_a11y_new.py`: 0 findings index + 404. Link scan: 0 missing.
- `cdp_regression_projects.py`: pass (including Project screenshots filter); no console errors.
- Preservation: only Room 09 markup changed; Rooms 01–08 and 10 byte-identical; 404/redirects
  unchanged; all 30 original evidence card titles remain verbatim; the original EZ
  Rental/RumahRasa/LearnTrace detail facts are retained at the start of their new gallery
  descriptions; 52/52 unique root JPEGs and 1/1 PDF assigned; 2 duplicate JPEGs identified
  and not repeated; all copies byte-identical; no root original modified.
- Not identified / limitations: CIMIC and UTM workshop photos carry no visible date; captions
  therefore state no date. CIMIC title uses the owner's filename shorthand after visual
  confirmation of community activity. The supplied PDF filename says “GOOGLE AI ESSENTIAL4”
  but the certificate itself reads “Introduction to AI” (Google/Coursera, 19 November 2026);
  the card follows the document content, and the existing pending “Google AI Essentials
  Specialization” card is kept separate. LearnTrace captions describe the interface as a
  frontend prototype and retain “Design stage, not a working prototype.”; two supplied
  LearnTrace files are exact duplicates. Other captions/dates come from existing verified data
  or legible certificate text (Dean’s Award 2 Disember 2026; KADAR 14 Feb–15 Mar 2026, Kem
  Padang Midin, grade C; Top Coders 18 October 2026).

## v14 — Room 04 Projects: real project screenshot galleries

Scope: Room 04 only (plus the Room 04-only `projects-gallery.css` loaded via `HEAD_INDEX` and the
Room 04 blocks in `assets/js/exhibition.js`). Rooms 01–03 and 05–10 unchanged; 404 and ten
redirect pages unchanged. `content_data.json` was not edited: project titles, subtitles, tags,
statuses, contribution text and all eight case-study sections are preserved byte-for-byte.

Images discovered (project root, visually inspected with vision):
- UniPass — 4 mobile screens: Fines Records, Vehicle Access Check, Record a Vehicle Fine, Find a
  Vehicle. 610×890 portrait.
- UniTrade — 4 mobile screens: Home dashboard, Marketplace listings, Campus Services, Profile.
  1151×2560 portrait.
- LearnTrace — 8 files, 6 unique landscape UI screens: Student dashboard, My Quizzes, My Learning
  Progress, Study Planner, Teacher Dashboard, Quiz Management. `LEARNTRACE 2.jpeg` and
  `LEARNTRACE 5.jpeg` are exact SHA-256 duplicates and were not repeated.
- EZ Rental — 2 landscape screens: vehicle/model selection, booking form with dates/customer
  summary.
- RumahRasa — 7 landscape screens: landing page, About Us, quote page, customer home, Add New
  Food form, Seller Dashboard, My Foods.
- MoneyTwin AI — no screenshots found anywhere in the directory. Card/case/lightbox keep the
  existing honest “Screenshot required” placeholder; reported as still missing.
- Copies live under `assets/img/projects/<unipass|unitrade|learntrace|ez-rental|rumahrasa>/`,
  23 files, SHA-256 matched to root originals; originals untouched.

Implementation:
- `assets/css/projects-gallery.css` (index-only): card width divided by 3.16 instead of 3
  (1440: 410×535 vs 432×541; 1366×768: 389×464 but with reduced bottom padding so the progress
  row clears by ~10px; 820: 328×473 vs 344×480; 390: 286×441 vs 300×474); screenshot stage
  4:3 tall screens, 3:2 short laptops; compacted body; 44px arrows/counter; slide cross-fade;
  contain on neutral charcoal; case-study hero strip + thumbnails; lightbox topline strip,
  contain stage, counter/caption; reduced-motion and print rules.
- `build_exhibition.py`: `PROJECT_GALLERIES` manifest with content-verified captions/alts,
  `project_card_media_html`, `gallery_slides_html`, `gallery_controls_html`,
  `case_gallery_html`, `lightbox_dialog_html`; cards/cases/lightboxes generated from one list.
  Kept `status_label = p["status"]` (existing verified statuses like “Coursework team project”
  and “Completed prototype” are not overwritten with screenshot counts).
- `assets/js/exhibition.js`: one gallery engine initialises every `[data-pj-gallery]` (card,
  case study, lightbox) with prev/next wrapping, counters, caption updates, thumbnail clicks,
  aria-labels, keyboard arrows, active-image loading; `pjGalleryApi.setLightboxFromCard` syncs
  the lightbox to the card's current screenshot before opening; `resetCase` resets case gallery
  to the first screenshot on open; dark-stage click closes lightbox.

Verification:
- `cdp_projects_verify.py`: 0 failures. 6 cards/names; 5 galleries with 4/4/6/2/7 images and
  MoneyTwin placeholder; 44px controls on all five; 23 unique project images across 92 img nodes
  all load; card arrows/counter/wrap/keyboard; layout-shift zero; hover tilt + zoom/reset;
  lightbox opens on matching card shot (2/4), contain ratio, fits viewport, next/ArrowLeft/
  Escape/backdrop/dark-stage close, focus return; all six lightboxes; all six case studies open
  with title/subtitle/8 sections/status, thumbnails + arrows + keyboard, close/footer/Escape/
  backdrop; MoneyTwin case has 0 gallery images, placeholder and 2 “Not documented yet” notes;
  1440/1366/820/390 card sizes and image gains vs baseline, no overflow/overlap, pinned state;
  390 MoneyTwin placeholder reachable; lightbox + case fit at every size; reduced motion
  disables transitions/tilt while galleries/lightbox work; 0 console/network errors.
- Existing `cdp_regression_projects.py`: pass; `cdp_a11y_new.py`: 0 findings; link scan: 0 missing.
- Visual review at 1440, 1366×768, 820, 390: cards, lightbox, UniPass/LearnTrace/RumahRasa case
  studies, MoneyTwin placeholder. Fixed after review: close button/counter overlap with gallery
  image on mobile (added topline strips reserving button space), placeholder case top gap.
- Still missing: MoneyTwin AI screenshots (none supplied); Projects background image
  `bg-page-project.*` (only saved HTML page exists — existing fallback retained). Room 09's
  pending archive still lists UniPass/UniTrade/MoneyTwin screenshots as pending; left unchanged
  under the Room 04-only scope rule.

## v15 — Network Security E-Portfolio branding and deployment

- Set the document title, meta description, Open Graph title/description, 404 page title and all ten
  redirect-stub titles to **Network Security E-Portfolio**. Redirect text now says “single-page
  e-portfolio”; the footer tagline reads “Network Security E-Portfolio · Miera”; the nav brand's
  accessible label names the e-portfolio.
- No room content, styles, scripts, projects or evidence were changed. MoneyTwin AI screenshots
  remain unsupplied (honest placeholder kept).
- Published to https://github.com/mierakhan/e-portfolio (`main`, root). Live Pages verified at
  https://mierakhan.github.io/e-portfolio/ after pushing.

## v16 — Projects action hierarchy + evidence card rebalance

Scope: Room 04 project cards/case-study gallery, Room 09 evidence card layout, and the shared
Room 04/09 JavaScript. Other rooms, navigation, palette, typography and content unchanged;
404 and redirect stubs unchanged from `f4bfd76`.

Room 04 main page:
- `project_card_media_html` now emits a static `<div class="pj-card__preview-btn">` (no button,
  no `data-lightbox-open`, no `aria-haspopup`, no “Enlarge/zoom” badge) for all six cards. The
  old `.pj-card__zoom` markup is gone; cursor is default; `#room-4 .pj-card__zoom { display:none }`
  guards the legacy style. Carousel arrows, counter, hover tilt and 2.5% hover zoom stay.
- Lightbox triggers now exist only in the five case-study Interface Screenshots galleries
  (`case-gallery__enlarge`, 44px, beside the caption, `data-lightbox-open="lightbox-N"`).
  `pjGalleryApi.setLightboxFromCard` reads the current index from the enclosing gallery so the
  lightbox opens on the screenshot currently shown in the case study.
- Nested dialog handling: on any animated dialog `close`, `html.is-locked` is removed only when
  no other `dialog[open]` remains, so closing the lightbox over an open case study keeps the
  page locked and focus returns to the case study's Enlarge button. Case remains open; Escape
  closes only the top lightbox.

Room 09 Supporting Evidence:
- `.eg-grid` is 3 columns on desktop (1366: ~389px cards; stage ~389×291; project cards
  ~661px tall vs 590×789 before). Single-card groups (`data-eg-count="1"`) use a centred
  horizontal spotlight max-width 980px (1366: 980×356; media 372×354; stage 371×278 vs 588×441)
  with vertically centred body content; two-card groups (`data-eg-count="2"`, workshops) use
  two full-width horizontal cards (~593×320 vs 590×789). At ≤900px grids are 2 columns (single
  spotlight stays horizontal; two-card group stacks internally); at ≤700px one column with all
  cards vertical. Body typography/padding, captions, bars and stages were tightened; arrows
  remain 44px; all evidence text and interactions are unchanged.

Verification (`cdp_ui_polish_verify.py`, 0 failures):
- Main Projects: 6 cards, 0 zoom badges, 0 preview buttons, 0 card lightbox triggers; clicking a
  screenshot opens no dialog; arrows/counter/keyboard and hover tilt/zoom work; Read Case Study
  remains the labelled action.
- Case studies: all 6 open with 8 sections; 1–5 carry the Enlarge button inside the caption row;
  Lightbox opens at the current screenshot (tested 2/4 after thumbnail switch; LearnTrace 1/6),
  contain + fit + 44px arrows; next/prev/ArrowLeft/Escape/backdrop/dark-stage/Close all work;
  Escape from lightbox leaves case open, locked, focus on Enlarge; closing case unlocks and
  returns focus to Read Case Study; MoneyTwin case keeps placeholder with no Enlarge.
- Evidence: 3-column desktop, 2-up horizontal workshops, centred 980×356 solo card with matched
  left/right gaps and 371×278 image stage, 389px project cards with no overlap; carousel and
  lightbox still work; 1920/1366/820/390 responsive grids (3/3/2/1), no overflow, 44px controls;
  reduced motion still opens the case lightbox.
- `cdp_evidence_verify.py` (updated compact-layout expectations): 0 failures; existing
  `cdp_regression_projects.py`: pass; `cdp_a11y_new.py`: 0 findings; link scan: 0 missing.
- Visual review: Room 04 at 1366 (no zoom badge), case study + Enlarge + nested lightbox at
  1366/390, evidence academic spotlight at 1366/1920/820/390, projects 3-up at 1366/1920,
  workshops 2-up at 1366.

## v17 — Top Coder Competition 2026 National Level evidence

- Added four owner-supplied photographs (`TOP CODER NATIONAL 1–4.jpeg`) as a separate
  achievement card in **Room 09 → Competitions & recognition**, beside the existing 3rd Place
  card. Copies live byte-identically under `assets/img/evidence/topcoder-national/`; root
  originals untouched. Copied images: 4 unique; all 57 evidence slides now load.
- Entry: “Top Coder Competition 2026 — National Level”, tag “Competition · National level”,
  meta “Top Coder Competition 2026 · Asia Pacific University (APU), Malaysia · 19 December 2026”,
  description recording national-level participation against 100+ teams from 45 universities
  across Malaysia, and Shows “national-level competition participation, teamwork and engagement
  with the Malaysian coding community.”
- Captions follow visible photo content only: (1) holding a certificate before the Top Coders
  Malaysia 2026 banner, (2) two framed University Level 3rd Ranking certificates on display at
  the event, (3) team photograph at the competition desks with laptops, (4) panel discussion on
  the main stage viewed from the audience. No national placing is claimed.
- Layout uses the existing Room 09 card grid; because the Competitions group now has two
  galleries it uses the balanced 2-up horizontal card layout on desktop, stacks to 2 columns at
  ≤900px and 1 column at ≤700px (fixed a specificity gap where `data-eg-count="2"` kept two
  narrow columns on 390px phones).
- Verified with `cdp_topcoder_verify.py` (0 failures): 2 cards in Competitions; 4 slides,
  1 / 4 counter, arrows; all event details displayed; 4/4 images load; next/prev text changes;
  lightbox opens at the current photo (2/4), contain ratio diff < 0.02, next arrow and Escape
  work; 390px one column, 344px card, 44px arrows, all four images load, no overflow; no console
  errors. `cdp_evidence_verify.py` updated to 20 galleries / 57 images: 0 failures.

## v18 — Three additional Coursera certificates

- Read the three new PDFs from the project root (single-page landscape, 792×612):
  - `CERTIFICATE Coursera YIJG0NF77AL2.pdf` — **Google AI Essentials** online Specialization
    (Google via Coursera), 5 courses: Introduction to AI, Maximize Productivity With AI Tools,
    Discover the Art of Prompting, Use AI Responsibly, Stay Ahead of the AI Curve;
    awarded to Nur Shamiera Jan Binti Nashir Khan, Nov 19, 2026; verify
    `https://coursera.org/verify/specialization/YIJG0NF77AL2`.
  - `Coursera 28RHWB62XWW4.pdf` — **Discover the Art of Prompting** course certificate
    (Google, offered through Coursera), Nov 19, 2026; verify
    `https://coursera.org/verify/28RHWB62XWW4`.
  - `Coursera 0DCQ36U05AN7.pdf` — **Stay Ahead of the AI Curve** course certificate
    (Google, offered through Coursera), Nov 19, 2026; verify
    `https://coursera.org/verify/0DCQ36U05AN7`.
  No completion dates or titles beyond the visible PDF text were added.
- Renamed the Room 09 `certificates` group heading (and filter pill) from “Certificates &
  documents” to **Certifications & Professional Development**, with a visible **4 certificates**
  count badge. Kept the existing Introduction to AI certificate alongside the three new cards
  (no replacement/duplication). Removed the now-fulfilled “Google AI Essentials Specialization”
  pending placeholder; 13 pending records remain (the distinct “Google Prompting Essentials
  Specialization” placeholder is kept separate, not conflated with the single “Discover the Art
  of Prompting” course).
- Copied each PDF byte-identically to `assets/img/evidence/certificates/` (root originals
  untouched) and rendered page 1 at 170 dpi (1870×1445 PNG) for the card/lightbox. All four
  cards use the same Room 09 certificate card layout (single-image preview, `1 / 1`, caption,
  tag, Google · Coursera · 19 November 2026 meta, description with verify link, Open original
  PDF link, Shows line); 3-column at 1366/1920 and 1 column at 390.
- Verification `cdp_coursera_verify.py`: 0 failures — section heading/filter/count, 4 consistent
  cards (389px wide at 1366), all four previews load 1870×1445, all four original PDF links
  present, each opens in the lightbox with contain and hidden single-image arrows, pending
  duplicate removed (13), 1920/390 layouts no overflow, 0 console errors.
  `cdp_evidence_verify.py` (23 galleries / 60 images / 13 pending): 0 failures; a11y 0.

## v19 — About Me (Room 01) refinement

- **Viewport / anchor**: `#room-1.about-room` now has `min-height: 100vh; min-height: 100svh`
  and `padding-top: calc(var(--bar-h) + clamp(0.55rem, 1.2vw, 1.05rem))` (overridden on mobile
  to `calc(var(--bar-h) + 0.85rem)`). The shared smooth-anchor handler in `exhibition.js` now
  uses offset `0` for `#room-1` (other anchors keep `barH`), and `portfolio-nav.js` adds a
  scoped `#room-1` handler plus hash/load alignment so the browser never lands at the old
  `barH` offset. Clicking **About** (or loading `#room-1` directly) now puts the section top
  exactly at the viewport top: no landing-hero strip, fixed nav floats over the section's own
  background, and the heading starts below it (kicker at y=129 vs nav bottom y=74 at 1366).
  At 1920 the grid bottom is 811 of 1080; at 1366 it is 754 of 768, so the profile card,
  introduction and chips fit above the laptop fold. Other nav links are unchanged (Skills
  still lands at `t=84`).
- **Name**: profile card back heading, introduction heading, card `aria-label`, hidden
  description and portrait alt now say **NUR SHAMIERA JAN** / Nur Shamiera Jan. Instrument Serif
  at `clamp(2.5rem, 4.3vw, 4.25rem)` for the intro, `clamp(1.55rem, 1.9vw, 1.9rem)` on the card
  back so the longer name stays one line; card-back rows tightened (padding, gaps, label column
  6.4rem, dd 0.82rem) so all six rows fit at the smaller card height (back 407 = 407 at 1366;
  mobile 412 = 412). The nav brand and landing hero still say “Miera” as before.
- **Introduction**: kept the “Hello, I am” eyebrow; added `.about-headline` (Instrument Serif,
  clamp 1.8–2.45rem, max-width 21ch, “Inspired to secure.” in italic blush) and rewrote
  `.about-intro` with the supplied description (max-width 62ch, line-height 1.76). Removed
  `.about-hr` and the `.about-meta` programme/university/stage/career-goal grid from the main
  panel so it no longer repeats the card back; tabs and all other content remain.
- **Badge**: the `<span class="profile-card__monogram">M</span>` markup and both its CSS rules
  (desktop + mobile) were removed. Photo frame, portrait, shade and “Click to discover more”
  hint are unchanged.
- **Layout**: profile column `minmax(300px, clamp(320px, 25vw, 380px))`; chips compacted
  (0.36rem 0.62rem, 0.72rem) to stay on one row under the smaller card; About `sec-title`
  clamp 2.6–4.8rem and header margin reduced so the main content fits 768 px height at 1366.
- **Verification**: `cdp_about_verify.py` — 0 failures across 1366×768, 1920×1080, 820 and 390:
  exact top-0 landing, no hero strip, section min-height, nav clearance, name/headline/
  description exact text, meta removed, monogram absent, photo loaded, flip click + keyboard,
  back fit, tabs, other nav unaffected, direct `#room-1`, no console errors.
  `cdp_rooms123_verify.py` 0 failures; `cdp_a11y_new.py` 0 findings; project regression
  harness errors none; local link/asset scan 0 missing; only Room 01 section markup changed;
  `404.html` and all 10 redirect pages unchanged.

## v20 — About Me content refresh (Room 01)

- **Opening statement + introduction**: replaced the `about-eyebrow` / `about-name` /
  `about-headline` / old `about-intro` block in the main panel with `<h3 class="about-opening">`
  (exact approved statement, including the final sentence in `<em>`) and the approved
  introduction paragraph. The statement is Instrument Serif at
  `clamp(1.8rem, 2.8vw, 2.65rem)` / 1.16 line-height / 25ch, with a 2px blush left rule as a
  pull-quote accent; `em` is italic blush. The introduction stays Instrument Sans at
  `clamp(1rem, 1.08vw, 1.1rem)` / 1.76 line-height / 62ch, below the statement.
  The old eyebrow, duplicated name heading and “Curious by nature…” line were removed from the
  main panel; they appear zero times in Room 01. The profile card remains the only place for the
  name and academic details (the verified Current CGPA 3.39 row was kept alongside Programme,
  University, Campus, Academic stage and Career goal).
- **Tabs**: kept the four buttons and panel IDs. Updated `about_tabs` in the builder to the new
  headings and exact wording; items may be `(label, description)` tuples rendered as
  `<strong class="feature__label">Label</strong> — description` (Interests, Strengths) or plain
  sentences (Learning Approach, Aspirations). `.feature__title` for Room 01 is tuned to
  `clamp(1.7rem, 2.7vw, 2.45rem)` so the longer titles stay balanced against the list.
  Tab content: What Drives My Curiosity (4 interests), How I Turn Knowledge into Practice
  (4 steps), What I Bring to the Table (4 evidence-backed strengths), Where I Aim to Make an
  Impact (4 future goals). No security experience, certification or achievement was added beyond
  the supplied Top Coder 3rd Place, UniPass collaboration, testing practice and Askar Wataniah
  Treasurer roles.
- **Preserved**: profile card markup/design, portrait and framing, 3D flip (click/Enter/Space),
  back-face fit, About background, section min-height/anchor fix, animations, tabs, palette and
  two-family typography. Only Room 01 markup changed; 404 and redirect pages unchanged.
- **Verification**: `cdp_about_content_verify.py` — 0 failures at 1366×768, 1920×1080 and
  390×844: exact opening/introduction text (once each), statement first + serif pull-quote,
  intro below with 1.76 leading, old tagline/name/headline/meta/monogram absent, profile fields
  exact, photo/flip intact, all 4 tabs exact wording + 4 numbered items each, no clipping or
  overflow (feature heights at 1366: 317/245/317/293 px; mobile 499/405/450/426 px),
  main grid bottom 754 at 1366 and 815 at 1920, 0 console errors. `cdp_rooms123_verify.py` 0
  failures; `cdp_a11y_new.py` 0 findings; project regression errors none; local link scan 0
  missing; only Room 01 section changed.

## v21 — What My Coursework Covers refinement (Room 02)

- **Content and hierarchy**: heading is now the exact “What My Coursework Covers”; note reads
  “Four areas of academic and technical grounding, with the concepts, tools and project contexts
  behind each one.” The builder now uses an explicit `COURSE_CARDS` list instead of
  `content_data.json` tiles, with `study_item_html()` rendering plain bullets or
  `(text, projects, scope)` tuples as text + inline project pills. All supplied bullet wording
  is present: 01 has 5 items, 02 has 4, 03 has 6 and 04 has 5. 04 is retitled
  **Software Engineering, Design & Testing**; the dropped Google Chrome reference is removed.
- **Card identity**:
  - 01 **Building & coding** — Programming & Software Development
  - 02 **Data & modelling** — Database & Data Management
  - 03 **Academic foundations** — Networking & Security Fundamentals
  - 04 **Design & testing** — Software Engineering, Design & Testing
  Each card adds a short contextual description (`study-card__intro`), a hairline
  `study-card__rule`, the numbered bullet list, and a bottom `study-card__tags` footer.
- **Project pills and scope markers**: `.study-project` renders project names as soft-white
  pills with a dusty-rose outline, 600 weight and 0.84em type — visibly different from the
  regular skill bullets; `.study-projects { white-space: nowrap }` keeps a project group (and
  its scope) together when wrapping. LearnTrace is marked `(design stage)` in BOTH cards 02
  and 04; Bitrix24 stays “Basic manual testing...”. Card 03 has no project pills and its
  overview plus the existing `.study-caveat` state that networking/security material is academic
  and conceptual, not hands-on configuration experience.
- **Tags**: 23 unique tags across the four cards — 01: Python, PHP, JavaScript, Java, Dart,
  Flutter, CodeIgniter 4; 02: MySQL, SQL, Database design, ERDs; 03: Networking, Security,
  Subnetting, VLANs, Firewalls, Encryption; 04: REST APIs, System testing, DFDs, Figma,
  Draw.io, Bitrix24. No tag repeats across cards; dark-card variants use translucent blush
  chips.
- **Balance and interaction**: `.study-card__tags { margin-top: auto; padding-top: .9rem;
  border-top: 1px solid ... }` pins tag rows to equal bottoms within each row, while the
  existing hover lift (`translateY(-3px)`), shadow and border-colour transition remain plus a
  subtle tag border response. Measured card heights (paired rows): 1366 — 430/430 and 478/478
  at 590px wide, tag footers aligned; 1920 — 438/438 and 470/470; 820 — 564/564 and 612/612
  (two columns); 390 — one column, 557/515/561/604, no overflow or clipping.
- **Verification**: `cdp_room2_verify.py` 0 failures across 1366×768, 1920×1080, 820 and
  390×844: exact headings/labels/intros/bullets/tags, project pills styled distinctly and
  nowrap, design-stage markers twice, dark-card contrast variants, tag-footer alignment,
  hover via forced `:hover` (transform + shadow + border change), no overflow/clipping, no
  console errors. `cdp_rooms123_verify.py` 0 failures; `cdp_a11y_new.py` 0 findings;
  project regression errors none; local link scan 0 missing; only Room 02 section changed;
  `404.html` and all 10 redirect pages unchanged.

## v22 — About Me quote typography and positioning (Room 01)

- **Size**: `.about-opening` is `clamp(2.375rem, 2.65vw, 2.5rem)` (38px at 1366, 40px at 1920;
  mobile clamp 1.45–1.9rem → 23.2px at 390) with line-height 1.15 and letter-spacing -0.01em.
  This replaces the previous 38.25–42.4px / 1.16 setting and makes the quote block ~20% lighter
  overall through the smaller size, shorter 4-line block and balanced vertical placement.
- **Line wrapping**: the statement in the builder is wrapped in three `.about-opening__line`
  spans and the final italic sentence uses an optional `.about-opening__br` after “engineering”:
  desktop ≥1100px and stacked tablet 761–900px render the spans as blocks and the br inline,
  producing exactly four balanced lines (“Every line of code creates” / “possibilities. Every
  vulnerability” / “reveals responsibility. True engineering” / “lies in understanding both.”).
  Between 901–1099px (narrow two-column) and at ≤760px the spans/br fall back to inline/none
  so text wraps naturally (5 lines at 1024, 4 at 390) with no forced-line overflow. Full wording
  is unchanged: “Every line of code creates possibilities. Every vulnerability reveals
  responsibility. True engineering lies in understanding both.”
- **Positioning**: `.about-main` now uses `align-self: stretch; display:flex; flex-direction:
  column; justify-content:center` with slightly wider side padding (`clamp(2rem, 3vw, 3.1rem)`).
  The glass card matches the left profile column height (465px at 1366, 513px at 1920) and
  centres the quote + intro vertically, giving 66px top/bottom insets at 1366 and 79/78px at
  1920, 42px/51px left insets (64.5px/74.6px to quote text), and 18px/17px spacing between
  quote and intro. The thin 2px blush left rule (1.5px on mobile), Instrument Serif face and
  dusty-pink italic emphasis are retained; intro wording, portrait, profile card, background,
  palette, navigation and all other sections are untouched.
- **Verification**: `cdp_quote_verify.py` 0 failures at 1366×768, 1920×1080, 1024×768, 820×1024,
  768×1024 and 390×844 — exact wording/em text, serif + italic rgb(233,175,195) + rule, 4 lines
  at 1366/1920/820/768, 5 natural lines at 1024, 4 lines at 390, vertical/spacing insets,
  quote block height 175px at 1366 / 184px at 1920, no horizontal overflow, no clipping, no
  console errors. `cdp_about_content_verify.py` and `cdp_rooms123_verify.py` 0 failures;
  `cdp_a11y_new.py` 0 findings; project regression errors none; local link scan 0 missing;
  only Room 01 changed; 404 and 10 redirect pages unchanged.

## v23 — Career pathway renamed to Network Security Engineer

- **Career data (`content_data.json`)**: pathway 03 is now **Network Security Engineer** with a
  design/maintain/secure overview (“Designs, maintains and secures network infrastructure —
  including firewalls, VPNs, segmentation and traffic monitoring.”). Responsibilities:
  design and maintain secure network infrastructure; manage firewalls and VPNs; apply network
  segmentation and access control; monitor network traffic and analyse alerts; identify and
  mitigate network vulnerabilities. Technical skills: network infrastructure design and
  maintenance; TCP/IP, routing and network protocols; firewall and VPN configuration and
  management; network segmentation and access control; network traffic monitoring and log
  analysis; IDS/IPS and vulnerability mitigation. Professional skills: analytical, structured
  problem-solving; attention to detail; clear documentation and change control; collaboration
  with IT and security teams; calm decision-making under pressure. Qualifications remain the
  existing examples (Cisco CCNA, CompTIA CySA+; no new certifications claimed). Progression is
  now “Entry-level network security engineer → network security engineer → senior network
  security engineer → network security architect or security manager.” Relevance and the NICE
  Defensive Cybersecurity source note were rewritten around network security engineering.
- **Room 05 presentation**: the gold door label, pathway overview card, career comparison
  column (role, responsibilities, technical/professional skills, qualifications, industries,
  progression), role dialog title/lead/category (`Network engineering`) and `careerConfig`
  entry all render from the updated data; hardcoded door/config titles were updated. The three
  doors, four-pathway overview (Career Overview + three pathways), Application Security Analyst
  as selected/preferred and VAPT Analyst / Penetration Tester as alternative are unchanged in
  order and status. No design, animation, colour or responsive change.
- **Supporting Evidence**: the pending “Job advertisements” card label in Room 09 now reads
  “Application Security Analyst & Network Security Engineer roles”; it remains clearly marked
  “Not collected yet” — no advertisement was invented.
- **Search**: active project files contain zero “Network Security Analyst” / “network security
  analyst” references. Only the read-only reference copies (`Portfolio-Example.html`,
  `docs/reference/previous-exhibition-draft.html`) and archived zips retain the old wording and
  were intentionally left untouched.
- **Verification**: `cdp_engineer_verify.py` 0 failures (dialog title/lead/category, all five
  responsibilities, six technical skills, five professional skills, quals unchanged, engineer
  progression, comparison table header/column, preferred AppSec intact, job-label placeholder,
  no console errors); `cdp_career_verify.py` 0 failures; `cdp_doors_v2.py` 0 failures;
  `cdp_a11y_new.py` 0 findings; local link scan 0 missing; only Rooms 05 and 09 changed (Room 09
  only the pending job-ad label); 404 and all 10 redirect pages unchanged.

## v24 — Career Exploration reorganisation (Room 05)

- **Finalised ranking**: pathways are now 01 **Network Security Engineer (Preferred Career
  Pathway)**, 02 **SOC Analyst (Security Operations Centre Analyst)** (Alternative Career
  Pathway) and 03 **Penetration Tester** (Alternative Career Pathway). Application Security
  Analyst and VAPT Analyst / Penetration Tester content was removed from Room 05.
- **Doors**: order is Career Overview (pintu-pink), Network Security Engineer
  (pintu-gold, with a new `.door__tag` “Preferred Pathway” pill), SOC Analyst (pintu-hijau) and
  Penetration Tester (pintu-purple-trim). All four original PNGs remain unmodified; the four-door
  row and 2×2 mobile grid are preserved. Door height with the tag is 424px vs 367px without;
  Room 05 section height is 652px at 1366 with no clipping (label bottom 649).
- **Overview and comparison**: three ranked overview cards (01 preferred with “Preferred Career
  Pathway” chip and `is-selected` blush styling; 02/03 with “Alternative Career Pathway” chips;
  equal heights); overview lead and comparison note point to Network Security Engineer as
  preferred; comparison table now compares Network Security Engineer / SOC Analyst / Penetration
  Tester across role, responsibilities, technical and professional skills, qualifications,
  industries and progression.
- **Career dialog**: configuration keys `overview`, `network`, `soc`, `pentest`. Preferred
  dialog (01) has tabs Role overview, Why this pathway, Skills & development, Future outlook;
  SOC and Penetration Tester each have Role overview and Future outlook (shared page). New SOC
  abstract SVG artwork was added to `CAREER_ART`/`CAREER_MINI` and `.career-visual__art--soc`
  display rule in `career-card.css`; network art is reused for the preferred pathway and the
  existing target art (`vapt` visual key) for Penetration Tester.
- **Consistent role pages (A–G)**: every pathway gets A Role overview (job overview + how my
  background connects), B Key responsibilities, C Skills & competencies (technical +
  personal/professional), D Qualifications & certifications (degree + example certifications,
  “Currently held” explicitly states none are claimed), E Industry & opportunities (industries
  + progression), F Why this career matters (relevance + NICE source note), G My current
  foundation & development (foundation I can build on vs skills still to develop). The SOC page
  names Splunk and Microsoft Sentinel as tools but states no hands-on SIEM experience yet;
  Penetration Tester states no penetration testing has been performed and testing exposure is
  basic manual testing with Bitrix24.
- **Preferred extras**: Why this pathway covers why selected, relation to degree, interests and
  strengths, why network security matters (CIA), and future goals. Skills & development has
  required competencies, existing foundation, still-to-develop list, three transferable-strength
  cards and a 5-row competency-gap table; Future outlook covers rising threats, automation and
  AI-assisted monitoring, cloud/hybrid security, demanded skills and preparation plans.
- **Supporting Evidence**: pending “Job advertisements” label now lists “Network Security
  Engineer, SOC Analyst & Penetration Tester roles”; still marked not collected (no ad invented).
  Other portfolio sections (hero, About career goal, Room 06 plan, meta description) were not
  changed per the “do not change unrelated portfolio sections” instruction and still carry older
  Application Security Analyst wording; these are outside Room 05 scope.
- **Verification**: `cdp_career_v2_verify.py` 0 failures at 1366×768, 1920×1080, 820×1024 and
  390×844 — door order/labels/tag/artwork, overview ranking/chips/equal heights, comparison
  headers/cells, preferred badge/tabs/A–G content, all responsibilities/skills/foundation text,
  why/gap/future pages, keyboard arrow tabs, dialog fit/scroll, internal overflow and close
  control at every width, no console errors. `cdp_a11y_new.py` 0 findings;
  `cdp_evidence_verify.py` 0 failures; local link scan 0 missing; changed rooms [5,9] (Room 09
  only the pending job-ad label); 404 and all 10 redirect pages unchanged.

