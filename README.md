# The Exhibition — A Personal Digital Universe

The academic e-portfolio of **Miera**, a Bachelor of Computer Science (Software Development)
with Honours student at Universiti Sultan Zainal Abidin (UniSZA), Besut Campus — CSA30203
Special Topics in Computer Network Security.

Built in plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no external
requests. Relative paths only.

## Design direction (v3 — Portfolio-Example layout)

The layout and composition follow **Portfolio-Example.html** (the owner's previous portfolio)
as the mandatory layout reference, recoloured into the new identity:

- Obsidian `#100B12` · Deep Plum `#251522` · Dark Aubergine `#382033`
- Dusty Pink `#D88EAE` · Soft Rose `#BC7899` · Soft Ivory `#F5EAF0` · Muted Grey `#A99DA8`

Reference layout elements reproduced:

- Slim top bar: contextual section label (left) + live clock, `>_` index button and progress % (right).
- Split hero: giant serif name + subtitle + CTA + caption (left), arched portrait frame (right),
  animated `exhibition-background.gif` background, horizontal section ticker.
- Floating bottom icon dock (11 icons: back to top + ten sections, active state, tooltips);
  collapses to a floating **Index** pill on mobile.
- **Four Main Exhibition Doors** directory directly below the hero: the four original door
  illustrations (Pintu Pink → 01 The Identity, Pintu Hijau → 02 The Capabilities, Pintu Purple →
  03 The Career, Pintu Gold → 04 The Perspective). Each door has an elegant label and opens a
  door-swing dialog listing every assigned room; together they cover all ten sections.
- Continuous single-page exhibition with ten sections in reference order, alternating deep-plum
  and obsidian backgrounds, oversized serif section headings and hairline rules.
- Section compositions mirroring the reference: About (arch plate + meta grid + topic tabs +
  feature panel), Academic (vertical timeline boxes + study cards), Technical Skills (vault cards
  + transferable pills + gap cards), Projects (sticky intro + horizontal snap gallery + detail
  dialogs), Career Exploration (four arch pathway cards + tabbed panels + comparison table),
  Career Development Plan (The Road Ahead + horizontal four-milestone timeline), Future Prospects
  (accordion), Reflection (left heading + five Q&A rows + commitment panel), Supporting Evidence
  (filter chips + grouped archive cards), References (APA 7 list).
- Simple full-width footer with animated GIF atmosphere and “Back to the entrance ↑”.

All animations respect `prefers-reduced-motion`. The GIF animation is preserved (used in the
hero and footer).

## Files

```
index.html                    ← complete single-page exhibition (hero + 10 sections + footer)
404.html                      ← styled not-found page
about.html … references.html  ← lightweight redirects to index.html#room-N (old links still work)
Portfolio-Example.html        ← READ-ONLY layout reference (not modified, git-ignored, not deployed)
exhibition-background.gif.gif ← original GIF source (read-only reference, git-ignored)
assets/css/tokens.css         ← palette / type / spacing tokens
assets/css/base.css           ← reset, typography, reveals, reduced motion
assets/css/exhibition.css     ← all components and section layouts
assets/css/print.css
assets/js/exhibition.js       ← bar/dock/clock/progress · dialogs · tabs · filters · reveals
assets/fonts/                 ← Instrument Serif + Instrument Sans (self-hosted, OFL licences)
assets/img/backgrounds/exhibition-background.gif   ← copied animated hero background
assets/img/doors/pintu-{pink,hijau,purple,gold}.png ← the four original door illustrations (unmodified copies)
assets/img/doors/pintu-purple-trim.png             ← display copy of Pintu Purple with its baked checkerboard made transparent
docs/DESIGN-NOTES.md          ← reference analysis + layout comparison
docs/CONTENT-INVENTORY.md     ← sourced facts, gaps, asset checklist
docs/DEPLOYMENT.md            ← GitHub Pages steps + backup archive
```

## Run locally

```
python -m http.server 8770
```

Open http://127.0.0.1:8770/index.html. Individual section URLs (e.g. `/projects.html`) redirect
to `index.html#room-4`.

## Content accuracy

All facts come from the supplied portfolio materials. Nothing invented: no qualifications,
certificates, achievements, project contributions or photographs. Missing assets are labelled
placeholders with expected paths; LearnTrace and EZ Rental contributions stay “to be confirmed”.

## Deploy to GitHub Pages

Push this folder to a public GitHub repository's `main` branch, then Settings → Pages →
Deploy from a branch → `main` / `/ (root)`. `.nojekyll` is included; see `docs/DEPLOYMENT.md`.
Reference files (`Portfolio-Example.html`, `exhibition-background.gif.gif`) are git-ignored and
are not deployed.
