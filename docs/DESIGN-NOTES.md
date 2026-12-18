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
- Room 04: sticky intro + horizontal project showcase; six projects with conceptual covers and
  detail previews.
- Room 05: four illustrated image doors (Career Overview, Application Security Analyst, VAPT
  Analyst / Penetration Tester, Network Security Analyst) that open a full-screen career detail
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
| Gold | pintu-gold.png | Network Security Analyst → Role overview |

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
