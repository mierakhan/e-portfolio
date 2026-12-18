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
- Room 03: filter pills (All, Programming, Database, Tools, Operating systems), a 4-column tile
  grid with a selected-skill feature card, then “The Skill Vault” with four large category cards
  (Practical experience 7 items, Academic knowledge 6, Basic exposure 4, Skills to develop 4),
  then transferable skills and competency gaps.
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
