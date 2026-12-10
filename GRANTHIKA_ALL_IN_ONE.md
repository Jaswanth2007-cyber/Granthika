# Granthika - Complete Source Bundle

Project folder: C:\Users\JASHU\.gemini\antigravity\scratch\granthika
Binary/vendor assets (not inlined):
- assets/library/01-counter-issues.jpg .. 07-periodicals-wall.jpg
- vendor/gsap.min.js, vendor/ScrollTrigger.min.js

---
## FILE: index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Granthika — Smart Central Library Search</title>
  <meta name="description" content="Granthika — Smart book search and recommendation platform built for our college Central Library. Say what you need. We'll find the shelf.">
  <meta name="theme-color" content="#111317">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip-link" href="#try-granthika">Skip to Try Granthika</a>

  <header class="site-header">
    <div class="header-inner">
      <a href="#top" class="wordmark" aria-label="Granthika Home">
        <span class="wordmark-mark" aria-hidden="true"></span>
        <span class="wordmark-text">GRANTHIKA</span>
      </a>
      <div class="header-actions">
        <span class="library-pill">CENTRAL LIBRARY · AISLES 1–4B</span>
        <a href="#try-granthika" class="btn btn-cream btn-sm js-try-link">Try Granthika</a>
      </div>
    </div>
  </header>

  <main id="top">
    <!-- Shared 3D Central Library Experience: Hero + Scroll-Driven Rotation Tour -->
    <section id="experience" class="experience" aria-label="Central Library 3D Spatial Tour">
      <div id="stage-frame" class="stage-frame">
        <div class="granite-glow" aria-hidden="true"></div>

        <!-- Hero Headline (visible at top, gently yields during tour chapters on desktop) -->
        <div class="hero-copy" id="hero-copy">
          <h1 class="hero-title">
            <span class="hero-title-serif">Say what you need.</span>
            <span class="hero-title-sans">We’ll find the shelf.</span>
          </h1>
          <p class="hero-subtitle">A spatial book discovery guide built around our Central Library’s counter, stacks, and reading rooms.</p>
        </div>

        <!-- 3D Cylindrical Library Rotunda -->
        <div class="rotunda-shell" role="region" aria-roledescription="carousel" aria-label="Central Library Zones">
          <div class="rotunda-viewport" id="rotunda-viewport">
            <div class="rotunda-ring" id="rotunda-ring">
              <figure class="facet" data-facet="0" data-chapter="0" style="--i: 0;" role="group" aria-roledescription="slide" aria-label="1 of 7: Circulation Desk Issues">
                <img src="assets/library/01-counter-issues.jpg" width="1024" height="460" alt="Central Library curved teak circulation desk marked Silence and Issues with rolling book display cart and usage whiteboard" decoding="async" fetchpriority="high">
                <span class="facet-scrim" aria-hidden="true"></span>
              </figure>

              <figure class="facet" data-facet="1" data-chapter="0" style="--i: 1;" role="group" aria-roledescription="slide" aria-label="2 of 7: Circulation Desk Returns">
                <img src="assets/library/02-counter-returns.jpg" width="1024" height="460" alt="Teak Returns and Silence counter facing into the Central Library steel book stacks" decoding="async" fetchpriority="high">
                <span class="facet-scrim" aria-hidden="true"></span>
              </figure>

              <figure class="facet is-front" data-facet="2" data-chapter="1" style="--i: 2;" role="group" aria-roledescription="slide" aria-label="3 of 7: Aisles 1 to 4B Front View">
                <img src="assets/library/03-aisles-front.jpg" width="1024" height="460" alt="Numbered steel book stacks 1 through 4-B featuring Aisle 3 CSE AI and ML, Computer Science and Engineering, Information Technology, and yellow index sheets" decoding="async" fetchpriority="high">
                <span class="facet-scrim" aria-hidden="true"></span>
              </figure>

              <figure class="facet" data-facet="3" data-chapter="1" style="--i: 3;" role="group" aria-roledescription="slide" aria-label="4 of 7: Aisle 4 CSE and IT Perspective">
                <img src="assets/library/04-aisles-perspective.jpg" width="1024" height="460" alt="Perspective down Aisles 4-A, 4, and 4-B for Computer Science and Engineering and Information Technology alongside royal-blue study chairs" decoding="async" fetchpriority="high">
                <span class="facet-scrim" aria-hidden="true"></span>
              </figure>

              <figure class="facet" data-facet="4" data-chapter="2" style="--i: 4;" role="group" aria-roledescription="slide" aria-label="5 of 7: Reference Racks and Digital Library">
                <img src="assets/library/05-reference-digital.jpg" width="1024" height="460" alt="Competitive exam and GATE reference shelves on granite floor leading to the Digital Library glass entrance" decoding="async">
                <span class="facet-scrim" aria-hidden="true"></span>
              </figure>

              <figure class="facet" data-facet="5" data-chapter="2" style="--i: 5;" role="group" aria-roledescription="slide" aria-label="6 of 7: Study Hall and QR Directory">
                <img src="assets/library/06-study-hall.jpg" width="1024" height="460" alt="Wooden study hall reading tables with bright royal-blue chairs, book bays, and pillar QR resource directory" decoding="async">
                <span class="facet-scrim" aria-hidden="true"></span>
              </figure>

              <figure class="facet" data-facet="6" data-chapter="2" style="--i: 6;" role="group" aria-roledescription="slide" aria-label="7 of 7: Periodicals and Newspapers Room">
                <img src="assets/library/07-periodicals-wall.jpg" width="1024" height="460" alt="Wooden periodicals display wall below All great leaders are great readers sign next to News Papers and Magazines reading room" decoding="async" fetchpriority="high">
                <span class="facet-scrim" aria-hidden="true"></span>
              </figure>
            </div>

            <!-- Granite Floor Reflection Plane -->
            <div class="granite-floor" aria-hidden="true"></div>

            <!-- Tactile Index-Card Yellow Shelf Callout -->
            <aside class="callout-card" id="callout-card" aria-label="Active library zone">
              <div class="callout-meta">
                <span class="callout-dot" aria-hidden="true"></span>
                <span class="callout-kicker" id="callout-kicker">ZONE 02 · STACK 03</span>
              </div>
              <h2 class="callout-title" id="callout-title">AISLE 3 · CSE (AI &amp; ML)</h2>
              <p class="callout-sub" id="callout-sub">Stacks 1–4B · Computer Science &amp; IT</p>
            </aside>
          </div>

          <!-- Interactive Zone Controls + WCAG 2.2.2 Pause Button -->
          <div class="rotunda-controls">
            <div class="step-arrows">
              <button type="button" class="icon-btn" id="prev-facet" aria-label="Previous library zone">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 3L5 8L10 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <button type="button" class="icon-btn" id="next-facet" aria-label="Next library zone">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
            </div>

            <nav class="zone-track" id="zone-track" aria-label="Library zones">
              <button type="button" class="zone-btn" data-zone="0" data-target-facet="0">
                <span class="zone-num">01</span>
                <span class="zone-label">COUNTER</span>
              </button>
              <span class="zone-divider" aria-hidden="true"></span>
              <button type="button" class="zone-btn is-active" data-zone="1" data-target-facet="2" aria-current="true">
                <span class="zone-num">02</span>
                <span class="zone-label">AISLES</span>
              </button>
              <span class="zone-divider" aria-hidden="true"></span>
              <button type="button" class="zone-btn" data-zone="2" data-target-facet="5">
                <span class="zone-num">03</span>
                <span class="zone-label">STUDY AREA</span>
              </button>
            </nav>

            <button type="button" class="pause-btn" id="toggle-spin">Pause rotation</button>
          </div>

          <p class="visually-hidden" id="live-status" role="status" aria-live="polite"></p>
        </div>

        <!-- Shared Footer Slot inside Stage: Hero Scroll Cue swaps smoothly with Tour HUD -->
        <div class="stage-footer-slot">
          <a href="#tour-chapters" class="scroll-cue" id="scroll-cue" aria-label="Scroll to rotate through the Central Library">
            <span>Scroll to tour the library</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 2V12M7 12L3 8M7 12L11 8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>

          <div class="tour-hud" id="tour-hud" aria-hidden="true">
            <span class="tour-hud-step" id="tour-hud-step">01 / THE CIRCULATION COUNTER</span>
            <p class="tour-hud-copy" id="tour-hud-copy">From the curved teak Issues &amp; Returns counter, every topic query maps straight to its exact bay.</p>
          </div>
        </div>
      </div>

      <!-- Scroll Chapters (Drive ScrollTrigger on all viewports + provide static views under reduced motion) -->
      <div id="tour-chapters" class="tour-chapters">
        <article class="chapter" data-chapter="0" id="chapter-counter">
          <div class="chapter-card">
            <div class="chapter-head">
              <span class="chapter-badge">01 · THE COUNTER</span>
              <span class="chapter-tag">ISSUES &amp; RETURNS</span>
            </div>
            <h3>Start at the curved teak desk — without the guesswork.</h3>
            <p>Walk past the Issues &amp; Returns desk, new-arrivals wooden cart, and usage boards knowing the exact shelf waiting inside.</p>
          </div>
          <div class="chapter-reduced-media">
            <figure class="reduced-plate">
              <img src="assets/library/02-counter-returns.jpg" width="1024" height="460" alt="Curved teak Returns and Silence desk looking toward the numbered book stacks" loading="lazy" decoding="async">
              <figcaption>Returns &amp; Silence Counter · Central Library</figcaption>
            </figure>
          </div>
        </article>

        <article class="chapter" data-chapter="1" id="chapter-aisles">
          <div class="chapter-card">
            <div class="chapter-head">
              <span class="chapter-badge">02 · THE AISLES</span>
              <span class="chapter-tag">STACKS 1 – 4B</span>
            </div>
            <h3>Every steel bay from CSE (AI &amp; ML) to Information Technology.</h3>
            <p>Whether a book sits in Aisle 3 or Bays 4-A and 4-B behind the yellow index sheets, Granthika points straight to the rack.</p>
          </div>
          <div class="chapter-reduced-media">
            <figure class="reduced-plate">
              <img src="assets/library/04-aisles-perspective.jpg" width="1024" height="460" alt="Perspective down Aisles 4-A, 4, and 4-B for Computer Science and Engineering and Information Technology" loading="lazy" decoding="async">
              <figcaption>Aisles 4-A / 4 / 4-B · CSE &amp; IT Stacks</figcaption>
            </figure>
          </div>
        </article>

        <article class="chapter" data-chapter="2" id="chapter-study">
          <div class="chapter-card">
            <div class="chapter-head">
              <span class="chapter-badge">03 · STUDY AREA</span>
              <span class="chapter-tag">DIGITAL LIBRARY &amp; PERIODICALS</span>
            </div>
            <h3>From GATE reference shelves to the quiet reading tables.</h3>
            <p>Move effortlessly between competitive-exam racks, the Digital Library wing, QR resource boards, and the Magazines &amp; Journals wall.</p>
          </div>
          <div class="chapter-reduced-media chapter-reduced-pair">
            <figure class="reduced-plate">
              <img src="assets/library/05-reference-digital.jpg" width="1024" height="460" alt="GATE and competitive reference shelves beside the Digital Library wing" loading="lazy" decoding="async">
              <figcaption>Reference Racks &amp; Digital Library Wing</figcaption>
            </figure>
            <figure class="reduced-plate">
              <img src="assets/library/06-study-hall.jpg" width="1024" height="460" alt="Wooden study hall tables with royal-blue chairs and QR directory" loading="lazy" decoding="async">
              <figcaption>Study Hall · Reading Tables &amp; QR Directory</figcaption>
            </figure>
          </div>
        </article>
      </div>
    </section>

    <!-- Closing CTA Section -->
    <section id="try-granthika" class="closing" aria-labelledby="closing-heading">
      <div class="closing-card">
        <div class="closing-stamp">CENTRAL LIBRARY · BUILT FOR OUR CAMPUS</div>
        <h2 id="closing-heading" class="closing-title">
          Every rack, aisle, and reading table — mapped to what you’re looking for.
        </h2>
        <p class="closing-sub">
          Skip wandering bay by bay between classes. Let Granthika route your next query straight to the right shelf.
        </p>
        <div class="closing-actions">
          <a href="#try-granthika" id="try-cta" class="btn btn-cobalt btn-lg js-try-link">
            <span>Try Granthika</span>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 9H14M14 9L9.5 4.5M14 9L9.5 13.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
        <p class="cta-status" id="cta-status" role="status" aria-live="polite"></p>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <span class="footer-brand">GRANTHIKA</span>
      <span class="footer-note">Smart Book Search &amp; Recommendation · Central Library Edition</span>
    </div>
  </footer>

  <script defer src="vendor/gsap.min.js"></script>
  <script defer src="vendor/ScrollTrigger.min.js"></script>
  <script defer src="app.js"></script>
</body>
</html>
```

---
## FILE: styles.css

```css
/* ==========================================================================
   Granthika — Central Library Spatial Landing Page
   Palette strictly derived from Central Library photographs:
   Granite Floor (#111317), Warm Teak (#A66D38), Archival Cream (#F3ECD8),
   Royal Cobalt (#1B4EC4), Index-Card Yellow (#EBD463), Steel (#5E6463)
   ========================================================================== */

:root {
  --granite-950: #0c0e12;
  --granite-900: #111317;
  --granite-850: #16191f;
  --granite-800: #1c2028;
  --granite-border: rgba(243, 236, 216, 0.12);

  --teak-500: #a66d38;
  --teak-400: #c88a4f;
  --teak-glow: rgba(166, 109, 56, 0.22);

  --cream-100: #f3ecd8;
  --cream-200: #ddd5bf;
  --cream-300: #a69f8d;

  --cobalt-600: #1b4ec4;
  --cobalt-500: #2862eb;
  --cobalt-tint: rgba(27, 78, 196, 0.24);

  --index-yellow: #ebd463;
  --index-ink: #14161b;
  --steel-500: #5e6463;

  --font-serif: "Instrument Serif", Georgia, "Times New Roman", serif;
  --font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  --header-h: 64px;
  --facet-w: clamp(280px, 37vw, 520px);
  --cylinder-radius: 560px;
  --rotunda-y: -102.857deg;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  background-color: var(--granite-900);
  color: var(--cream-100);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
  scroll-behavior: auto;
}

@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}

body {
  margin: 0;
  background-color: var(--granite-900);
  color: var(--cream-100);
  overflow-x: clip;
  line-height: 1.5;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: fixed;
  top: -100px;
  left: 1rem;
  z-index: 200;
  padding: 0.65rem 1rem;
  background: var(--index-yellow);
  color: var(--index-ink);
  font-weight: 600;
  font-size: 0.875rem;
  border-radius: 4px;
  text-decoration: none;
  transition: top 0.15s ease;
}

.skip-link:focus {
  top: 0.75rem;
  outline: 2px solid var(--cream-100);
  outline-offset: 2px;
}

/* Focus rings */
:is(a, button):focus-visible {
  outline: 2px solid var(--index-yellow);
  outline-offset: 3px;
}

/* ==========================================================================
   Header
   ========================================================================== */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 90;
  height: var(--header-h);
  background: rgba(17, 19, 23, 0.78);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--granite-border);
}

.header-inner {
  max-width: 1280px;
  height: 100%;
  margin: 0 auto;
  padding: 0 clamp(1rem, 3vw, 2.25rem);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.wordmark {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  color: var(--cream-100);
}

.wordmark-mark {
  width: 10px;
  height: 18px;
  border-radius: 2px;
  background: linear-gradient(180deg, var(--teak-400), var(--teak-500));
  box-shadow: 0 0 0 1px rgba(243, 236, 216, 0.25);
}

.wordmark-text {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  letter-spacing: 0.08em;
  font-weight: 400;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.library-pill {
  display: none;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  color: #dce6ff;
  background: var(--cobalt-tint);
  border: 1px solid rgba(40, 98, 235, 0.55);
  padding: 0.42rem 0.8rem;
  border-radius: 999px;
  white-space: nowrap;
}

@media (min-width: 560px) {
  .library-pill {
    display: inline-flex;
    align-items: center;
  }
}

/* Shared Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  font-family: var(--font-sans);
  font-weight: 600;
  text-decoration: none;
  border-radius: 6px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
  touch-action: manipulation;
}

.btn-sm {
  font-size: 0.85rem;
  padding: 0.48rem 0.95rem;
  min-height: 36px;
}

.btn-lg {
  font-size: 1rem;
  padding: 0.92rem 1.75rem;
  min-height: 48px;
}

.btn-cream {
  background-color: var(--cream-100);
  color: var(--granite-950);
}

.btn-cream:hover {
  background-color: #ffffff;
}

.btn-cobalt {
  background-color: var(--cobalt-600);
  color: #f8faff;
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: 0 12px 32px rgba(27, 78, 196, 0.35);
}

.btn-cobalt:hover {
  background-color: var(--cobalt-500);
}

/* ==========================================================================
   Shared 3D Experience Stage
   ========================================================================== */
.experience {
  position: relative;
  background:
    radial-gradient(ellipse 80% 50% at 50% 24%, rgba(166, 109, 56, 0.08), transparent 70%),
    radial-gradient(ellipse 70% 45% at 50% 80%, rgba(27, 78, 196, 0.08), transparent 75%),
    var(--granite-900);
}

.stage-frame {
  position: relative;
  min-height: 100svh;
  padding: calc(var(--header-h) + 1rem) clamp(1rem, 3vw, 2.25rem) 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  overflow: hidden;
}

.granite-glow {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at 50% 55%, rgba(243, 236, 216, 0.035), transparent 62%),
    linear-gradient(180deg, rgba(12, 14, 18, 0.35) 0%, transparent 25%, transparent 72%, rgba(12, 14, 18, 0.92) 100%);
}

/* Hero Copy */
.hero-copy {
  position: relative;
  z-index: 4;
  text-align: center;
  max-width: 780px;
  margin-top: clamp(0.25rem, 1.5vh, 1rem);
  transition: opacity 0.35s ease;
}

.hero-title {
  margin: 0;
  font-size: clamp(2.15rem, 5.2vw, 4.1rem);
  line-height: 1.03;
  letter-spacing: -0.02em;
  color: var(--cream-100);
}

.hero-title-serif {
  display: block;
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: 1.06em;
  color: var(--cream-100);
}

.hero-title-sans {
  display: block;
  font-family: var(--font-sans);
  font-weight: 600;
  letter-spacing: -0.025em;
}

.hero-subtitle {
  margin: 0.65rem auto 0;
  max-width: 48ch;
  font-size: clamp(0.88rem, 1.3vw, 1rem);
  color: var(--cream-300);
}

/* ==========================================================================
   3D Cylindrical Rotunda
   ========================================================================== */
.rotunda-shell {
  position: relative;
  z-index: 3;
  width: 100%;
  max-width: 1240px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
}

.rotunda-viewport {
  position: relative;
  width: 100%;
  height: clamp(245px, 35vw, 355px);
  display: grid;
  place-items: center;
  perspective: 1450px;
  perspective-origin: 50% 45%;
  overflow-x: clip;
  overflow-y: visible;
  touch-action: pan-y;
  cursor: grab;
  user-select: none;
}

.rotunda-viewport.is-dragging {
  cursor: grabbing;
}

.rotunda-ring {
  position: relative;
  width: var(--facet-w);
  aspect-ratio: 1024 / 460;
  transform-style: preserve-3d;
  transform: translateZ(calc(var(--cylinder-radius) * -0.95)) rotateY(var(--rotunda-y));
  will-change: transform;
}

.facet {
  position: absolute;
  inset: 0;
  margin: 0;
  border-radius: 7px;
  overflow: hidden;
  border: 2px solid var(--teak-500);
  background-color: var(--granite-850);
  box-shadow:
    0 20px 54px rgba(0, 0, 0, 0.72),
    inset 0 0 0 1px rgba(243, 236, 216, 0.14);
  transform: rotateY(calc(var(--i) * 51.42857deg)) translateZ(var(--cylinder-radius));
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  -webkit-box-reflect: below 10px linear-gradient(to bottom, transparent 58%, rgba(17, 19, 23, 0.62) 100%);
  transition: border-color 0.25s ease;
}

.facet.is-front {
  border-color: var(--teak-400);
  box-shadow:
    0 26px 68px rgba(0, 0, 0, 0.85),
    0 0 42px var(--teak-glow),
    inset 0 0 0 1px rgba(243, 236, 216, 0.24);
}

.facet img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.facet-scrim {
  position: absolute;
  inset: 0;
  background: rgba(11, 13, 17, 0.78);
  opacity: var(--scrim-opacity, 0.45);
  pointer-events: none;
  transition: opacity 0.25s ease;
}

/* Granite floor ellipse shadow + reflection tint */
.granite-floor {
  position: absolute;
  bottom: -24px;
  left: 50%;
  width: min(92vw, 960px);
  height: 70px;
  transform: translateX(-50%);
  background: radial-gradient(ellipse 52% 60% at 50% 45%, rgba(166, 109, 56, 0.14), rgba(27, 78, 196, 0.06) 52%, transparent 76%);
  pointer-events: none;
  z-index: -1;
}

/* Floating Index-Card Yellow Callout */
.callout-card {
  position: absolute;
  right: max(1rem, calc(50% - var(--facet-w) * 0.56));
  bottom: -14px;
  z-index: 8;
  min-width: min(295px, 84vw);
  max-width: 330px;
  padding: 0.78rem 1rem 0.85rem;
  background-color: var(--index-yellow);
  color: var(--index-ink);
  border-radius: 6px;
  border: 1px solid rgba(20, 22, 27, 0.22);
  box-shadow:
    0 18px 40px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.45);
  pointer-events: none;
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.callout-meta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.22rem;
}

.callout-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background-color: var(--cobalt-600);
}

.callout-kicker {
  font-family: var(--font-mono);
  font-size: 0.67rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: rgba(20, 22, 27, 0.75);
}

.callout-title {
  margin: 0;
  font-family: var(--font-sans);
  font-size: 0.96rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--index-ink);
}

.callout-sub {
  margin: 0.2rem 0 0;
  padding-top: 0.3rem;
  border-top: 1px solid rgba(20, 22, 27, 0.16);
  font-size: 0.76rem;
  font-weight: 500;
  color: rgba(20, 22, 27, 0.82);
}

/* ==========================================================================
   Rotunda Controls + Zone Track
   ========================================================================== */
.rotunda-controls {
  position: relative;
  z-index: 6;
  width: 100%;
  max-width: 820px;
  margin-top: 1.15rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem 1.25rem;
}

.step-arrows {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid var(--granite-border);
  background: var(--granite-800);
  color: var(--cream-100);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  touch-action: manipulation;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.icon-btn:hover {
  background: var(--granite-850);
  border-color: var(--teak-400);
}

.zone-track {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
  justify-content: center;
}

.zone-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.42rem;
  min-height: 36px;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--cream-300);
  font-family: var(--font-mono);
  font-size: 0.73rem;
  letter-spacing: 0.06em;
  cursor: pointer;
  touch-action: manipulation;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.zone-btn:hover {
  color: var(--cream-100);
}

.zone-btn.is-active,
.zone-btn[aria-current="true"] {
  color: #ffffff;
  background: rgba(27, 78, 196, 0.2);
  border-color: rgba(40, 98, 235, 0.65);
  box-shadow: inset 0 -2px 0 var(--cobalt-500);
}

.zone-btn.is-active::before,
.zone-btn[aria-current="true"]::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--cobalt-500);
}

.zone-divider {
  width: 18px;
  height: 1px;
  background: rgba(243, 236, 216, 0.18);
}

.pause-btn {
  min-height: 36px;
  padding: 0.38rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--granite-border);
  background: var(--granite-800);
  color: var(--cream-200);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  cursor: pointer;
  touch-action: manipulation;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.pause-btn:hover {
  border-color: var(--teak-400);
  color: var(--cream-100);
}

/* Shared Stage Footer Slot (Prevents layout jump between Hero cue and Tour HUD) */
.stage-footer-slot {
  position: relative;
  z-index: 4;
  width: 100%;
  max-width: 680px;
  min-height: 76px;
  display: grid;
  place-items: center;
}

.stage-footer-slot > * {
  grid-area: 1 / 1;
}

/* Tour HUD (Desktop pinned scroll readout) */
.tour-hud {
  width: 100%;
  max-width: 680px;
  padding: 0.78rem 1.25rem;
  border-radius: 8px;
  background: rgba(22, 25, 31, 0.88);
  border: 1px solid var(--granite-border);
  border-left: 3px solid var(--teak-400);
  text-align: center;
  opacity: 0;
  transform: translateY(8px);
  pointer-events: none;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.tour-hud.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.tour-hud-step {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--index-yellow);
  margin-bottom: 0.2rem;
}

.tour-hud-copy {
  margin: 0;
  font-size: 0.92rem;
  color: var(--cream-200);
}

/* Scroll Cue */
.scroll-cue {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--cream-300);
  text-decoration: none;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  transition: color 0.2s ease, opacity 0.25s ease;
}

.scroll-cue.is-hidden {
  opacity: 0;
  pointer-events: none;
}

.scroll-cue:hover {
  color: var(--cream-100);
}

/* ==========================================================================
   Scroll Chapters (Desktop Pinned vs Mobile Sticky Scroll)
   ========================================================================== */
.tour-chapters {
  position: relative;
  z-index: 4;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 clamp(1rem, 3vw, 2.25rem) 4rem;
}

.chapter {
  padding: 2rem 0;
}

.chapter-card {
  max-width: 580px;
  margin: 0 auto;
  padding: 1.5rem 1.75rem;
  border-radius: 10px;
  background: rgba(22, 25, 31, 0.92);
  border: 1px solid var(--granite-border);
  border-top: 2px solid var(--teak-500);
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.45);
}

.chapter-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.7rem;
}

.chapter-badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--index-yellow);
}

.chapter-tag {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  background: var(--cobalt-tint);
  color: #dce6ff;
  border: 1px solid rgba(40, 98, 235, 0.45);
}

.chapter-card h3 {
  margin: 0 0 0.5rem;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(1.5rem, 2.6vw, 2.05rem);
  line-height: 1.15;
  color: var(--cream-100);
}

.chapter-card p {
  margin: 0;
  font-size: 0.95rem;
  color: var(--cream-300);
}

.chapter-reduced-media {
  display: none;
}

/* Desktop Pinned Behavior: GSAP pins #experience and drives #tour-hud cleanly */
@media (min-width: 768px) and (min-height: 620px) and (prefers-reduced-motion: no-preference) {
  .tour-chapters.is-gsap-pinned {
    display: none;
  }
}

/* Mobile & Short Viewports: Non-pinned sticky 3D stage + scrolling chapter cards below */
@media ((max-width: 767px) or (max-height: 619px)) and (prefers-reduced-motion: no-preference) {
  :root {
    --facet-w: clamp(205px, 58vw, 270px);
  }

  .stage-frame.is-mobile-sticky {
    position: sticky;
    top: var(--header-h);
    min-height: auto;
    padding: 0.65rem 0.9rem 0.75rem;
    z-index: 20;
    background: var(--granite-900);
    border-bottom: 1px solid var(--granite-border);
    box-shadow: 0 14px 30px rgba(0, 0, 0, 0.75);
    justify-content: flex-start;
    gap: 0.45rem;
  }

  .stage-frame.is-mobile-sticky .hero-copy {
    margin-top: 0;
  }

  .stage-frame.is-mobile-sticky .hero-title {
    font-size: clamp(1.42rem, 6.4vw, 1.95rem);
  }

  .stage-frame.is-mobile-sticky .hero-subtitle {
    display: none;
  }

  .stage-frame.is-mobile-sticky .rotunda-shell {
    gap: 0.45rem;
  }

  .stage-frame.is-mobile-sticky .rotunda-viewport {
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.55rem;
    padding-top: 0.2rem;
    perspective: 960px;
  }

  .stage-frame.is-mobile-sticky .facet {
    -webkit-box-reflect: none;
  }

  .stage-frame.is-mobile-sticky .granite-floor {
    display: none;
  }

  .stage-frame.is-mobile-sticky .callout-card {
    position: static;
    width: 100%;
    max-width: none;
    margin-top: 0;
    padding: 0.48rem 0.75rem;
  }

  .stage-frame.is-mobile-sticky .callout-title {
    font-size: 0.88rem;
  }

  .stage-frame.is-mobile-sticky .callout-sub {
    font-size: 0.72rem;
    margin-top: 0.14rem;
    padding-top: 0.2rem;
  }

  .stage-frame.is-mobile-sticky .rotunda-controls {
    margin-top: 0.15rem;
    gap: 0.4rem 0.6rem;
  }

  .stage-frame.is-mobile-sticky .icon-btn,
  .stage-frame.is-mobile-sticky .zone-btn,
  .stage-frame.is-mobile-sticky .pause-btn {
    min-height: 32px;
    height: 32px;
  }

  .stage-frame.is-mobile-sticky .icon-btn {
    width: 32px;
  }

  .stage-frame.is-mobile-sticky .stage-footer-slot,
  .stage-frame.is-mobile-sticky .tour-hud,
  .stage-frame.is-mobile-sticky .scroll-cue {
    display: none;
  }

  .tour-chapters {
    position: relative;
    z-index: 2;
    padding-top: 1.1rem;
    padding-bottom: 2.5rem;
  }

  .chapter {
    padding: 0.85rem 0 1.85rem;
  }
}

/* Mobile extra small tweaks */
@media (max-width: 480px) {
  .zone-divider {
    display: none;
  }

  .zone-btn {
    padding: 0.32rem 0.55rem;
    font-size: 0.68rem;
  }
}

/* ==========================================================================
   Closing CTA Section
   ========================================================================== */
.closing {
  position: relative;
  padding: clamp(4.5rem, 10vw, 8rem) clamp(1rem, 3vw, 2.25rem);
  background:
    radial-gradient(ellipse 65% 55% at 50% 50%, rgba(27, 78, 196, 0.14), transparent 72%),
    var(--granite-950);
  border-top: 1px solid var(--granite-border);
}

.closing-card {
  max-width: 760px;
  margin: 0 auto;
  padding: clamp(2rem, 5vw, 3.75rem) clamp(1.5rem, 4vw, 3.25rem);
  border-radius: 12px;
  background:
    linear-gradient(160deg, rgba(28, 32, 40, 0.94), rgba(17, 19, 23, 0.96));
  border: 1px solid var(--teak-500);
  box-shadow:
    0 28px 72px rgba(0, 0, 0, 0.68),
    inset 0 1px 0 rgba(243, 236, 216, 0.1);
  text-align: center;
}

.closing-stamp {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  padding: 0.34rem 0.85rem;
  border-radius: 4px;
  background-color: var(--index-yellow);
  color: var(--index-ink);
  margin-bottom: 1.35rem;
}

.closing-title {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(1.85rem, 4vw, 3rem);
  line-height: 1.12;
  color: var(--cream-100);
}

.closing-sub {
  margin: 1rem auto 0;
  max-width: 48ch;
  font-size: 1rem;
  color: var(--cream-300);
}

.closing-actions {
  margin-top: 2rem;
}

.cta-status {
  margin: 1rem auto 0;
  min-height: 1.35rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--index-yellow);
}

/* ==========================================================================
   Footer
   ========================================================================== */
.site-footer {
  border-top: 1px solid var(--granite-border);
  background: var(--granite-950);
  padding: 1.35rem clamp(1rem, 3vw, 2.25rem);
}

.footer-inner {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.footer-brand {
  font-family: var(--font-serif);
  letter-spacing: 0.08em;
  color: var(--cream-200);
}

.footer-note {
  font-size: 0.82rem;
  color: var(--cream-300);
}

/* ==========================================================================
   Reduced Motion (Static 3-panel Hero Triptych + Static Chapter Views, Zero Duplicates)
   ========================================================================== */
@media (prefers-reduced-motion: reduce) {
  .stage-frame {
    min-height: auto;
    padding-bottom: 2rem;
  }

  .rotunda-viewport {
    height: auto;
    perspective: none;
    cursor: default;
  }

  .rotunda-ring {
    width: 100%;
    max-width: 1120px;
    aspect-ratio: auto;
    transform: none !important;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1rem;
  }

  /* Show 3 representative plates in Hero (Counter Issues, Aisles 1-4B, Periodicals Wall)
     while the remaining 4 unique plates render inside the 3 static chapters below */
  .facet {
    position: relative;
    inset: auto;
    aspect-ratio: 1024 / 460;
    transform: none !important;
    -webkit-box-reflect: none;
    display: none;
  }

  .facet[data-facet="0"],
  .facet[data-facet="2"],
  .facet[data-facet="6"] {
    display: block;
  }

  .facet-scrim {
    display: none;
  }

  .granite-floor,
  .rotunda-controls,
  .stage-footer-slot,
  .tour-hud,
  .scroll-cue {
    display: none;
  }

  .callout-card {
    position: static;
    margin-top: 1rem;
  }

  .tour-chapters {
    display: grid;
    gap: 1.75rem;
    padding-top: 1.5rem;
  }

  .chapter {
    padding: 0;
    display: grid;
    gap: 1rem;
  }

  .chapter-card {
    max-width: none;
    margin: 0;
  }

  .chapter-reduced-media {
    display: grid;
    gap: 1rem;
  }

  .chapter-reduced-pair {
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  }

  .reduced-plate {
    margin: 0;
    border-radius: 8px;
    overflow: hidden;
    border: 2px solid var(--teak-500);
    background: var(--granite-850);
  }

  .reduced-plate img {
    width: 100%;
    aspect-ratio: 1024 / 460;
    object-fit: cover;
  }

  .reduced-plate figcaption {
    padding: 0.6rem 0.9rem;
    font-family: var(--font-mono);
    font-size: 0.74rem;
    color: var(--cream-200);
    border-top: 1px solid var(--granite-border);
  }
}
```

---
## FILE: app.js

```js
/* ==========================================================================
   Granthika Landing Page — 3D Rotunda Physics & Scroll-Driven Library Tour
   ========================================================================== */
(function () {
  "use strict";

  // Plug in your live Granthika web app URL here when ready for demo day:
  const GRANTHIKA_APP_URL = "app.html";

  const FACETS = [
    {
      index: 0,
      chapter: 0,
      kicker: "ZONE 01 · CIRCULATION DESK",
      title: "CIRCULATION DESK · ISSUES",
      sub: "Central Library · Teak Counter & New Arrivals Cart",
      hudStep: "01 / THE CIRCULATION COUNTER",
      hudCopy: "From the curved teak Issues desk and rolling cart, every search connects straight to its rack."
    },
    {
      index: 1,
      chapter: 0,
      kicker: "ZONE 01 · SILENCE & RETURNS",
      title: "CIRCULATION DESK · RETURNS",
      sub: "Silence Zone · Check-in & Return Ledger",
      hudStep: "01 / THE CIRCULATION COUNTER",
      hudCopy: "Step past the Returns bay and look straight down the central aisle grid."
    },
    {
      index: 2,
      chapter: 1,
      kicker: "ZONE 02 · STACK 03",
      title: "AISLE 3 · CSE (AI & ML)",
      sub: "Stacks 1–4B · Computer Science & IT",
      hudStep: "02 / THE NUMBERED STACKS",
      hudCopy: "Find CSE (AI & ML), Computer Science, and IT racks across Aisles 1–4B without checking bay by bay."
    },
    {
      index: 3,
      chapter: 1,
      kicker: "ZONE 02 · BAYS 4-A & 4-B",
      title: "AISLE 4 · CSE & IT",
      sub: "Computer Science & Engineering · Yellow Index Guides",
      hudStep: "02 / THE NUMBERED STACKS",
      hudCopy: "Every yellow index sheet and department signboard is mapped directly into Granthika."
    },
    {
      index: 4,
      chapter: 2,
      kicker: "ZONE 03 · COMPETITIVE & DIGITAL",
      title: "REFERENCE & DIGITAL WING",
      sub: "GATE Racks · Digital Library Entrance",
      hudStep: "03 / STUDY AREA & DIGITAL WING",
      hudCopy: "Move from GATE competitive reference shelves straight toward the Digital Library wing."
    },
    {
      index: 5,
      chapter: 2,
      kicker: "ZONE 03 · READING ROOM",
      title: "STUDY HALL · QR DIRECTORY",
      sub: "Reading Tables · Royal-Blue Chairs",
      hudStep: "03 / STUDY AREA & DIGITAL WING",
      hudCopy: "Grab a seat at the study tables with QR e-resource directories right beside the racks."
    },
    {
      index: 6,
      chapter: 2,
      kicker: "ZONE 03 · PERIODICALS WALL",
      title: "PERIODICALS & JOURNALS",
      sub: "News Papers & Magazines Room",
      hudStep: "03 / STUDY AREA & DIGITAL WING",
      hudCopy: "Finish at the wooden journals wall and News Papers & Magazines reading room."
    }
  ];

  const FACET_COUNT = FACETS.length;
  const STEP_DEG = 360 / FACET_COUNT; // 51.42857deg
  const TOUR_MAX_DEG = -STEP_DEG * (FACET_COUNT - 1); // -308.5714deg
  const INITIAL_FACET = 2; // Hero opens centered on Aisle 3 · CSE (AI & ML)

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const ringEl = document.getElementById("rotunda-ring");
  const viewportEl = document.getElementById("rotunda-viewport");
  const facetEls = Array.from(document.querySelectorAll(".facet"));
  const calloutKicker = document.getElementById("callout-kicker");
  const calloutTitle = document.getElementById("callout-title");
  const calloutSub = document.getElementById("callout-sub");
  const zoneBtns = Array.from(document.querySelectorAll("#zone-track .zone-btn"));
  const prevBtn = document.getElementById("prev-facet");
  const nextBtn = document.getElementById("next-facet");
  const toggleSpinBtn = document.getElementById("toggle-spin");
  const liveStatusEl = document.getElementById("live-status");
  const tourHudEl = document.getElementById("tour-hud");
  const tourHudStep = document.getElementById("tour-hud-step");
  const tourHudCopy = document.getElementById("tour-hud-copy");
  const scrollCueEl = document.getElementById("scroll-cue");
  const experienceEl = document.getElementById("experience");
  const stageFrameEl = document.getElementById("stage-frame");
  const tourChaptersEl = document.getElementById("tour-chapters");
  const chapterEls = Array.from(document.querySelectorAll(".chapter"));
  const tryLinks = Array.from(document.querySelectorAll(".js-try-link"));
  const ctaStatusEl = document.getElementById("cta-status");

  if (!ringEl || !viewportEl || facetEls.length !== FACET_COUNT) {
    return;
  }

  // State
  let currentAngle = -INITIAL_FACET * STEP_DEG;
  let targetHeroAngle = currentAngle;
  let isSpinPaused = false;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartAngle = 0;
  let dragVelocity = 0;
  let lastPointerX = 0;
  let lastPointerTime = 0;
  let isTourActive = false;
  let tourProgress = 0;
  let tourEntryAngle = currentAngle;
  let activeFacetIndex = INITIAL_FACET;
  let lastTickTime = performance.now();
  let gsapContext = null;

  function normalizeDeg(deg) {
    return ((((deg % 360) + 540) % 360) - 180);
  }

  function shortestAngleBetween(fromDeg, toDeg) {
    return normalizeDeg(toDeg - fromDeg);
  }

  function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  }

  function computeCylinderGeometry() {
    if (motionQuery.matches) return;
    const facetWidth = facetEls[0].getBoundingClientRect().width || 360;
    const apothem = (facetWidth / 2) / Math.tan(Math.PI / FACET_COUNT);
    const radius = Math.round(apothem * 1.24);
    document.documentElement.style.setProperty("--cylinder-radius", `${radius}px`);
  }

  function updateCalloutAndNav(facetIdx, announce) {
    const meta = FACETS[facetIdx];
    if (!meta) return;

    if (calloutKicker.textContent !== meta.kicker) {
      calloutKicker.textContent = meta.kicker;
      calloutTitle.textContent = meta.title;
      calloutSub.textContent = meta.sub;
    }

    if (tourHudStep && tourHudCopy) {
      tourHudStep.textContent = meta.hudStep;
      tourHudCopy.textContent = meta.hudCopy;
    }

    zoneBtns.forEach((btn) => {
      const btnChapter = Number(btn.dataset.zone);
      const isActive = btnChapter === meta.chapter;
      btn.classList.toggle("is-active", isActive);
      if (isActive) {
        btn.setAttribute("aria-current", "true");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    if (announce && liveStatusEl) {
      liveStatusEl.textContent = `Showing ${meta.title}: ${meta.sub}`;
    }
  }

  function renderRotunda(angleDeg, announceOnChange) {
    ringEl.style.setProperty("--rotunda-y", `${angleDeg.toFixed(3)}deg`);

    let closestIndex = 0;
    let maxCos = -2;

    for (let i = 0; i < FACET_COUNT; i++) {
      const relRad = (normalizeDeg(i * STEP_DEG + angleDeg) * Math.PI) / 180;
      const cosVal = Math.cos(relRad);

      if (cosVal > maxCos) {
        maxCos = cosVal;
        closestIndex = i;
      }

      // Fade back-facing panels softly via compositor-only scrim opacity
      const scrimOpacity = Math.max(0, Math.min(0.84, (1 - cosVal) * 0.56));
      facetEls[i].style.setProperty("--scrim-opacity", scrimOpacity.toFixed(3));
    }

    if (closestIndex !== activeFacetIndex) {
      facetEls[activeFacetIndex].classList.remove("is-front");
      facetEls[closestIndex].classList.add("is-front");
      activeFacetIndex = closestIndex;
      updateCalloutAndNav(activeFacetIndex, announceOnChange);
    }
  }

  function snapHeroToFacet(facetIdx, announce) {
    const targetBase = -facetIdx * STEP_DEG;
    const delta = shortestAngleBetween(targetHeroAngle, targetBase);
    targetHeroAngle = targetHeroAngle + delta;
    updateCalloutAndNav(facetIdx, announce);
  }

  function stepFacet(direction) {
    // direction: +1 advances to next zone, -1 goes to previous
    const nextIdx = (activeFacetIndex + direction + FACET_COUNT) % FACET_COUNT;
    snapHeroToFacet(nextIdx, true);
  }

  // Controls
  if (prevBtn) {
    prevBtn.addEventListener("click", () => stepFacet(-1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => stepFacet(1));
  }

  zoneBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetFacet = Number(btn.dataset.targetFacet);
      if (isTourActive && window.ScrollTrigger) {
        // Scroll directly to the corresponding tour progress on desktop/mobile
        const st = ScrollTrigger.getById("granthika-tour");
        if (st) {
          const targetFraction = 0.15 + (targetFacet / (FACET_COUNT - 1)) * 0.84;
          const scrollTarget = st.start + (st.end - st.start) * targetFraction;
          window.scrollTo({ top: scrollTarget, behavior: "smooth" });
          return;
        }
      }
      snapHeroToFacet(targetFacet, true);
    });
  });

  if (toggleSpinBtn) {
    toggleSpinBtn.addEventListener("click", () => {
      isSpinPaused = !isSpinPaused;
      toggleSpinBtn.textContent = isSpinPaused ? "Play rotation" : "Pause rotation";
      if (isSpinPaused) {
        // Settle cleanly onto the nearest facing panel
        const nearestIdx = (((Math.round(-currentAngle / STEP_DEG)) % FACET_COUNT) + FACET_COUNT) % FACET_COUNT;
        snapHeroToFacet(nearestIdx, false);
      }
    });
  }

  // Pointer / Touch Horizontal Swipe
  viewportEl.addEventListener("pointerdown", (e) => {
    if (motionQuery.matches || isTourActive) return;
    isDragging = true;
    dragStartX = e.clientX;
    lastPointerX = e.clientX;
    lastPointerTime = performance.now();
    dragStartAngle = targetHeroAngle;
    dragVelocity = 0;
    viewportEl.classList.add("is-dragging");
    viewportEl.setPointerCapture(e.pointerId);
  });

  viewportEl.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const now = performance.now();
    const dx = e.clientX - dragStartX;
    const dt = Math.max(8, now - lastPointerTime);
    dragVelocity = ((e.clientX - lastPointerX) / dt) * 14;
    lastPointerX = e.clientX;
    lastPointerTime = now;
    targetHeroAngle = dragStartAngle + dx * 0.24;
  });

  function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    viewportEl.classList.remove("is-dragging");
    if (e && e.pointerId !== undefined && viewportEl.hasPointerCapture(e.pointerId)) {
      viewportEl.releasePointerCapture(e.pointerId);
    }
    targetHeroAngle += Math.max(-24, Math.min(24, dragVelocity * 1.4));
  }

  viewportEl.addEventListener("pointerup", endDrag);
  viewportEl.addEventListener("pointercancel", endDrag);

  // Animation Loop (Hero ambient rotation + damped interpolation)
  function tick(now) {
    const dt = Math.min(50, now - lastTickTime) / 1000;
    lastTickTime = now;

    if (!motionQuery.matches) {
      if (isTourActive) {
        const blend = smoothstep(0, 0.14, tourProgress);
        const sweep = Math.max(0, (tourProgress - 0.14) / 0.86);
        const targetTour = TOUR_MAX_DEG * sweep;
        const startDelta = shortestAngleBetween(tourEntryAngle, 0);
        const blendedStart = tourEntryAngle + startDelta * blend;
        const desiredAngle = blendedStart + targetTour;
        currentAngle += (desiredAngle - currentAngle) * Math.min(1, dt * 14);
        renderRotunda(currentAngle, false);
      } else {
        if (!isSpinPaused && !isDragging) {
          targetHeroAngle -= dt * 7.5; // Gentle ~48s full ambient library orbit
        }
        currentAngle += (targetHeroAngle - currentAngle) * Math.min(1, dt * 9);
        renderRotunda(currentAngle, false);
      }
    }

    requestAnimationFrame(tick);
  }

  // GSAP ScrollTrigger Choreography + Fallback
  function setupScrollTour() {
    if (gsapContext) {
      gsapContext.revert();
      gsapContext = null;
    }

    stageFrameEl.classList.remove("is-mobile-sticky");
    tourChaptersEl.classList.remove("is-gsap-pinned");

    if (motionQuery.matches) {
      isTourActive = false;
      if (tourHudEl) tourHudEl.classList.remove("is-visible");
      return;
    }

    if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      // Graceful IntersectionObserver fallback if GSAP unavailable
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const ch = Number(entry.target.dataset.chapter);
              const map = [0, 2, 5];
              snapHeroToFacet(map[ch] ?? 2, false);
            }
          });
        },
        { threshold: 0.55 }
      );
      chapterEls.forEach((el) => io.observe(el));
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (min-height: 620px)", () => {
      tourChaptersEl.classList.add("is-gsap-pinned");

      const st = ScrollTrigger.create({
        id: "granthika-tour",
        trigger: experienceEl,
        start: "top top",
        end: "+=2300",
        pin: true,
        anticipatePin: 1,
        scrub: 0.5,
        onUpdate: (self) => {
          const entered = self.progress > 0.015;
          if (entered && !isTourActive) {
            isTourActive = true;
            tourEntryAngle = currentAngle;
            if (tourHudEl) {
              tourHudEl.classList.add("is-visible");
              tourHudEl.setAttribute("aria-hidden", "false");
            }
            if (scrollCueEl) scrollCueEl.classList.add("is-hidden");
          } else if (!entered && isTourActive) {
            isTourActive = false;
            targetHeroAngle = currentAngle;
            if (tourHudEl) {
              tourHudEl.classList.remove("is-visible");
              tourHudEl.setAttribute("aria-hidden", "true");
            }
            if (scrollCueEl) scrollCueEl.classList.remove("is-hidden");
          }
          tourProgress = entered ? (self.progress - 0.015) / 0.985 : 0;
        }
      });

      return () => {
        st.kill();
        isTourActive = false;
        if (tourHudEl) {
          tourHudEl.classList.remove("is-visible");
          tourHudEl.setAttribute("aria-hidden", "true");
        }
        if (scrollCueEl) scrollCueEl.classList.remove("is-hidden");
        tourChaptersEl.classList.remove("is-gsap-pinned");
      };
    });

    mm.add("(max-width: 767px), (max-height: 619px)", () => {
      stageFrameEl.classList.add("is-mobile-sticky");

      const st = ScrollTrigger.create({
        id: "granthika-tour",
        trigger: tourChaptersEl,
        start: "top 78%",
        end: "bottom 70%",
        scrub: 0.45,
        onEnter: () => {
          isTourActive = true;
          tourEntryAngle = currentAngle;
        },
        onLeaveBack: () => {
          isTourActive = false;
          targetHeroAngle = currentAngle;
        },
        onUpdate: (self) => {
          tourProgress = self.progress;
        }
      });

      return () => {
        st.kill();
        stageFrameEl.classList.remove("is-mobile-sticky");
      };
    });

    gsapContext = mm;
  }

  if (scrollCueEl) {
    scrollCueEl.addEventListener("click", (e) => {
      if (window.ScrollTrigger) {
        const st = ScrollTrigger.getById("granthika-tour");
        if (st && tourChaptersEl.classList.contains("is-gsap-pinned")) {
          e.preventDefault();
          const firstStop = st.start + (st.end - st.start) * 0.16;
          window.scrollTo({ top: firstStop, behavior: "smooth" });
        }
      }
    });
  }
  if (tryLinks.length) {
    tryLinks.forEach((link) => {
      if (GRANTHIKA_APP_URL) {
        link.setAttribute("href", GRANTHIKA_APP_URL);
      } else {
        link.addEventListener("click", (e) => {
          if (link.id === "try-cta") {
            e.preventDefault();
            if (ctaStatusEl) {
              ctaStatusEl.textContent = "Granthika launch link is ready to connect — set GRANTHIKA_APP_URL in app.js.";
            }
          }
        });
      }
    });
  }

  // Initialize
  computeCylinderGeometry();
  renderRotunda(currentAngle, false);
  updateCalloutAndNav(INITIAL_FACET, false);
  setupScrollTour();

  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => {
      computeCylinderGeometry();
    });
    ro.observe(viewportEl);
  } else {
    window.addEventListener("resize", computeCylinderGeometry);
  }

  motionQuery.addEventListener("change", () => {
    computeCylinderGeometry();
    setupScrollTour();
  });

  requestAnimationFrame(tick);
})();
```

---
## FILE: app.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <script>
    (function () {
      try {
        var saved = localStorage.getItem("granthika_theme_v1");
        var theme = saved === "light" || saved === "dark" ? saved : "dark";
        document.documentElement.dataset.theme = theme;
        var meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute("content", theme);
      } catch (_) {
        document.documentElement.dataset.theme = "dark";
      }
    })();
  </script>
  <title>Granthika — Smart Central Library Platform</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="app-styles.css">
</head>
<body>
  <!-- =======================================================================
       1. SPLIT-SCREEN LOGIN VIEW
       ======================================================================= -->
  <section id="login-view" class="login-shell" aria-label="Granthika Sign In">
    <div class="login-visual">
      <img class="login-photo" src="assets/library/03-aisles-front.jpg" width="1024" height="460" alt="Central Library numbered steel stacks 1 through 4-B with yellow index guides">
      <div class="login-scrim" aria-hidden="true"></div>

      <div class="login-brand">
        <a href="index.html" class="brand-lockup">
          <span class="brand-swatch" aria-hidden="true"></span>
          <span class="brand-wordmark">GRANTHIKA</span>
        </a>
      </div>

      <div class="login-visual-copy">
        <h1>Say what you need. We’ll find the shelf.</h1>
        <p>Live availability, rack &amp; shelf navigation, syllabus mapping, and demand insights built for our Central Library.</p>
        <span class="login-rack-chip">CENTRAL LIBRARY · RACKS 1–5B &amp; REF-1</span>
      </div>
    </div>

    <div class="login-panel">
      <div class="login-card">
        <div class="login-header">
          <h2>Sign in</h2>
          <button type="button" class="icon-trigger js-theme-toggle" aria-label="Switch color theme" title="Toggle light/dark theme">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
            </svg>
          </button>
        </div>

        <div class="role-tabs" role="tablist" aria-label="Select role">
          <button type="button" class="role-tab" id="tab-student" role="tab" aria-selected="true" data-role="student">Student</button>
          <button type="button" class="role-tab" id="tab-librarian" role="tab" aria-selected="false" data-role="librarian">Librarian</button>
        </div>

        <form id="login-form" novalidate>
          <div class="field">
            <label for="login-id" id="login-id-label">Roll Number</label>
            <input id="login-id" name="identifier" type="text" autocomplete="username" placeholder="e.g. 22501A0542" required>
          </div>
          <div class="field">
            <label for="login-password">Password</label>
            <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="Enter password" required>
          </div>
          <button type="submit" class="btn btn-primary login-submit" id="login-submit-btn">Continue as Student</button>
          <p class="login-error" id="login-error" role="alert"></p>
        </form>

        <div class="demo-row">
          <button type="button" class="demo-link" id="demo-login-btn">Use demo account</button>
          <span class="demo-hint" id="demo-hint">Demo: 22501A0542</span>
        </div>

        <a href="index.html" class="login-back">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M10 3L5 8L10 13"/>
          </svg>
          <span>Back to landing page</span>
        </a>
      </div>
    </div>
  </section>

  <!-- =======================================================================
       2. AUTHENTICATED APP SHELL (STUDENT + LIBRARIAN)
       ======================================================================= -->
  <div id="app-view" class="app-shell" hidden>
    <!-- Desktop Sidebar -->
    <aside class="sidebar" aria-label="Primary navigation">
      <div class="sidebar-top">
        <div class="sidebar-brand">
          <a href="#home" class="brand-lockup js-brand-home">
            <span class="brand-swatch" aria-hidden="true"></span>
            <span class="brand-wordmark">GRANTHIKA</span>
          </a>
          <span class="sidebar-sub" id="sidebar-role-sub">CENTRAL LIBRARY</span>
        </div>

        <ul class="nav-list" id="sidebar-nav"></ul>
      </div>

      <div class="sidebar-footer">
        <div class="rack-legend">Racks 1 (EEE) · 2 (ECE) · 3 (AI &amp; DBMS) · 4-A/B (CSE) · 5-A/B (MECH/CIVIL) · REF-1</div>
        <a href="index.html" class="sidebar-landing-link">Back to landing page</a>
      </div>
    </aside>

    <!-- Main Workspace Column -->
    <div class="workspace-col">
      <!-- Top Bar -->
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="icon-trigger mobile-menu-btn" id="mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>

          <form class="top-search-form" id="top-search-form" role="search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
            <input type="search" id="top-search-input" placeholder="Search books, topics, or ask e.g. DBMS exam in 2 weeks..." aria-label="Search library catalogue">
            <button type="button" class="mic-btn" id="top-mic-btn" aria-label="Voice search" title="Voice search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="9" y="2" width="6" height="11" rx="3"/>
                <path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4M8 22h8"/>
              </svg>
            </button>
          </form>

          <button type="button" class="btn btn-brass btn-sm" id="top-ask-btn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/>
            </svg>
            <span class="ask-label-full">Ask Granthika</span>
          </button>
        </div>

        <div class="topbar-right">
          <button type="button" class="icon-trigger js-theme-toggle" id="top-theme-btn" aria-label="Toggle light or dark mode" title="Toggle light or dark mode">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4"/>
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
            </svg>
          </button>

          <!-- Notification Bell -->
          <div class="popover-anchor">
            <button type="button" class="icon-trigger" id="notif-btn" aria-label="Notifications" aria-expanded="false" aria-controls="notif-dropdown">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
              </svg>
              <span class="notif-dot" id="notif-dot" hidden></span>
            </button>

            <div id="notif-dropdown" class="dropdown-panel" hidden>
              <div id="notif-content"></div>
            </div>
          </div>

          <!-- Role Label Menu ("Student" or "Librarian" only, zero personal names) -->
          <div class="popover-anchor">
            <button type="button" class="role-trigger" id="role-menu-btn" aria-expanded="false" aria-controls="role-dropdown">
              <span class="role-indicator" aria-hidden="true"></span>
              <span id="role-label-text">Student</span>
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 6l4 4 4-4"/>
              </svg>
            </button>

            <div id="role-dropdown" class="dropdown-panel menu-sm" hidden>
              <div class="menu-meta" id="role-meta-id">ID: 22501A0542</div>
              <button type="button" class="menu-action js-theme-toggle" id="menu-theme-btn">
                <span>Theme</span>
                <span id="menu-theme-label">Dark</span>
              </button>
              <button type="button" class="menu-action" id="logout-btn">
                <span>Logout</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Active View Outlet -->
      <main id="main-content" class="main-content" tabindex="-1"></main>
    </div>

    <!-- Mobile Bottom Bar -->
    <nav class="mobile-bottom-bar" id="mobile-bottom-bar" aria-label="Mobile quick navigation"></nav>
  </div>

  <!-- Mobile Navigation Drawer -->
  <dialog id="mobile-drawer" class="mobile-drawer" aria-label="Navigation menu">
    <div class="mobile-drawer-inner">
      <div>
        <div class="mobile-drawer-head">
          <span class="brand-lockup">
            <span class="brand-swatch" aria-hidden="true"></span>
            <span class="brand-wordmark">GRANTHIKA</span>
          </span>
          <button type="button" class="icon-trigger" id="mobile-drawer-close" aria-label="Close navigation menu">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
        <ul class="nav-list" id="drawer-nav"></ul>
      </div>
      <div class="sidebar-footer">
        <a href="index.html" class="sidebar-landing-link">Back to landing page</a>
      </div>
    </div>
  </dialog>

  <!-- Book Detail Slide-In Drawer (Right-hand modal dialog, not permanent) -->
  <dialog id="book-drawer" class="book-drawer" aria-label="Book details">
    <div class="book-drawer-panel" id="book-drawer-panel"></div>
  </dialog>

  <!-- Ask Granthika Chat Slide-In Drawer -->
  <dialog id="ask-drawer" class="book-drawer ask-drawer" aria-label="Ask Granthika assistant">
    <div class="ask-drawer-panel" id="ask-drawer-panel"></div>
  </dialog>

  <!-- Librarian Add/Edit Book Drawer -->
  <dialog id="book-form-dialog" class="book-drawer" aria-label="Catalogue book form">
    <div class="book-drawer-panel" id="book-form-panel"></div>
  </dialog>

  <!-- Non-blocking Voice & Status Toast -->
  <div id="voice-toast" class="voice-toast" role="status" aria-live="polite" hidden></div>

  <script defer src="js/store.js"></script>
  <script defer src="js/search.js"></script>
  <script defer src="js/student.js"></script>
  <script defer src="js/phase3.js"></script>
  <script defer src="js/librarian.js"></script>
  <script defer src="js/shell.js"></script>
</body>
</html>
```

---
## FILE: app-styles.css

```css
/* ==========================================================================
   Granthika App — Design Tokens (Deep Navy Dark + Warm Archival Paper Light)
   ========================================================================== */

:root {
  color-scheme: light dark;

  --font-serif: "Instrument Serif", Georgia, "Times New Roman", serif;
  --font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  /* Shared Accents */
  --cobalt-600: #1b4ec4;
  --cobalt-500: #2862eb;
  --cobalt-soft: rgba(34, 88, 217, 0.16);
  --brass-400: #ebd463;
  --brass-500: #d5ba3e;
  --brass-ink: #121824;
  --teak-500: #a66d38;
  --danger-500: #d9534f;
  --danger-soft: rgba(217, 83, 79, 0.16);
  --success-500: #2a9d6f;
  --success-soft: rgba(42, 157, 111, 0.16);

  /* Department Cover Tones */
  --dept-cse: #1b4ec4;
  --dept-ece: #0f766e;
  --dept-eee: #b45309;
  --dept-mech: #8f3a2e;
  --dept-civil: #3f6212;
  --dept-general: #4b5563;

  /* Default: Deep Navy Dark Mode */
  --bg-canvas: #0b101b;
  --bg-surface: #111827;
  --bg-elevated: #182236;
  --bg-subtle: #1f2c45;
  --bg-input: #0e1524;

  --text-primary: #f3ecd8;
  --text-secondary: #bcc6da;
  --text-muted: #8c99b3;

  --border-hairline: rgba(243, 236, 216, 0.11);
  --border-strong: rgba(243, 236, 216, 0.22);
  --shadow-card: 0 10px 28px rgba(0, 0, 0, 0.34);
  --shadow-popover: 0 22px 52px rgba(0, 0, 0, 0.56);

  --sidebar-w: 248px;
  --topbar-h: 64px;
  --bottombar-h: 62px;
}

:root[data-theme="light"] {
  color-scheme: light;

  --bg-canvas: #f2ece0;
  --bg-surface: #fbf8f1;
  --bg-elevated: #ffffff;
  --bg-subtle: #e7dfd0;
  --bg-input: #ffffff;

  --text-primary: #101828;
  --text-secondary: #344057;
  --text-muted: #56637d;

  --border-hairline: rgba(16, 24, 40, 0.12);
  --border-strong: rgba(16, 24, 40, 0.24);
  --cobalt-soft: rgba(27, 78, 196, 0.1);
  --danger-soft: rgba(192, 57, 43, 0.11);
  --success-soft: rgba(29, 131, 90, 0.12);
  --shadow-card: 0 4px 18px rgba(16, 24, 40, 0.06);
  --shadow-popover: 0 18px 44px rgba(16, 24, 40, 0.16);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  font-family: var(--font-sans);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

[hidden] {
  display: none !important;
}

:is(a, button, input, select, textarea):focus-visible {
  outline: 2px solid var(--brass-400);
  outline-offset: 2px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

/* ==========================================================================
   Shared Controls & Buttons
   ========================================================================== */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 40px;
  padding: 0.55rem 1.05rem;
  border-radius: 8px;
  border: 1px solid transparent;
  font-family: var(--font-sans);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  touch-action: manipulation;
  transition: background-color 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}

.btn-sm {
  min-height: 34px;
  padding: 0.38rem 0.78rem;
  font-size: 0.82rem;
}

.btn-primary {
  background-color: var(--cobalt-600);
  color: #ffffff;
}

.btn-primary:hover {
  background-color: var(--cobalt-500);
}

.btn-brass {
  background-color: var(--brass-400);
  color: var(--brass-ink);
  border-color: rgba(16, 24, 40, 0.18);
}

.btn-brass:hover {
  background-color: var(--brass-500);
}

.btn-ghost {
  background-color: transparent;
  color: var(--text-primary);
  border-color: var(--border-hairline);
}

.btn-ghost:hover {
  background-color: var(--bg-subtle);
  border-color: var(--border-strong);
}

.icon-trigger {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 8px;
  border: 1px solid var(--border-hairline);
  background: var(--bg-surface);
  color: var(--text-primary);
  cursor: pointer;
  touch-action: manipulation;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.icon-trigger:hover {
  background: var(--bg-elevated);
  border-color: var(--border-strong);
}

/* ==========================================================================
   Split-Screen Login View
   ========================================================================== */
.login-shell {
  min-height: 100svh;
  display: grid;
  grid-template-columns: 1fr;
  background: var(--bg-canvas);
}

@media (min-width: 900px) {
  .login-shell {
    grid-template-columns: 1.05fr 0.95fr;
  }
}

.login-visual {
  position: relative;
  min-height: 240px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(1.5rem, 4vw, 3rem);
  background: #0b101b;
  color: #f3ecd8;
  border-bottom: 1px solid var(--border-hairline);
}

@media (min-width: 900px) {
  .login-visual {
    min-height: 100svh;
    border-bottom: 0;
    border-right: 1px solid var(--border-hairline);
  }
}

.login-photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.42;
}

.login-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(11, 16, 27, 0.82) 0%, rgba(11, 16, 27, 0.56) 45%, rgba(11, 16, 27, 0.94) 100%);
}

.login-brand,
.login-visual-copy {
  position: relative;
  z-index: 2;
}

.brand-lockup {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  color: inherit;
  text-decoration: none;
}

.brand-swatch {
  width: 10px;
  height: 20px;
  border-radius: 2px;
  background: linear-gradient(180deg, var(--brass-400), var(--teak-500));
}

.brand-wordmark {
  font-family: var(--font-serif);
  font-size: 1.45rem;
  letter-spacing: 0.08em;
}

.login-visual-copy h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(2rem, 3.6vw, 3.1rem);
  line-height: 1.08;
  max-width: 15ch;
}

.login-visual-copy p {
  margin: 0.75rem 0 0;
  max-width: 42ch;
  color: #d6cebc;
  font-size: 0.95rem;
}

.login-rack-chip {
  display: inline-block;
  margin-top: 1.25rem;
  padding: 0.35rem 0.72rem;
  border-radius: 4px;
  background: var(--brass-400);
  color: var(--brass-ink);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.07em;
}

.login-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(1.5rem, 5vw, 3.5rem);
}

.login-card {
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
  padding: clamp(1.5rem, 4vw, 2.25rem);
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  box-shadow: var(--shadow-card);
}

.login-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.login-header h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 1.85rem;
}

.role-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.35rem;
  padding: 0.3rem;
  border-radius: 9px;
  background: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  margin-bottom: 1.25rem;
}

.role-tab {
  min-height: 38px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-sans);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.role-tab[aria-selected="true"] {
  background: var(--cobalt-600);
  color: #ffffff;
}

.field {
  margin-bottom: 1rem;
}

.field label {
  display: block;
  margin-bottom: 0.38rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.field input,
.field select {
  width: 100%;
  min-height: 42px;
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background: var(--bg-input);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.94rem;
}

.login-submit {
  width: 100%;
  margin-top: 0.35rem;
}

.login-error {
  min-height: 1.25rem;
  margin: 0.65rem 0 0;
  font-size: 0.82rem;
  color: var(--danger-500);
}

.demo-row {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-hairline);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.demo-link {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--cobalt-500);
  font-family: var(--font-sans);
  font-size: 0.86rem;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

:root[data-theme="dark"] .demo-link {
  color: var(--brass-400);
}

.demo-hint {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-muted);
}

.login-back {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 1.25rem;
  font-size: 0.84rem;
  color: var(--text-secondary);
  text-decoration: none;
}

.login-back:hover {
  color: var(--text-primary);
}

/* ==========================================================================
   Authenticated App Shell (Sidebar + Top Bar + Main Content + Mobile Bar)
   ========================================================================== */
.app-shell {
  min-height: 100svh;
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 900px) {
  .app-shell {
    grid-template-columns: var(--sidebar-w) 1fr;
  }
}

/* Desktop Sidebar */
.sidebar {
  display: none;
}

@media (min-width: 900px) {
  .sidebar {
    position: sticky;
    top: 0;
    height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 1.15rem 0.9rem;
    background: var(--bg-surface);
    border-right: 1px solid var(--border-hairline);
  }
}

.sidebar-top {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.sidebar-brand {
  padding: 0.25rem 0.55rem;
}

.sidebar-sub {
  display: block;
  margin-top: 0.15rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.nav-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 40px;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-secondary);
  font-family: var(--font-sans);
  font-size: 0.9rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.nav-btn-inner {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.nav-btn:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.nav-btn[aria-current="page"] {
  background: var(--cobalt-soft);
  border-color: rgba(40, 98, 235, 0.35);
  color: var(--text-primary);
  font-weight: 600;
}

.nav-badge {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  background: var(--brass-400);
  color: var(--brass-ink);
  font-weight: 600;
}

.sidebar-footer {
  padding: 0.75rem 0.55rem 0.25rem;
  border-top: 1px solid var(--border-hairline);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.rack-legend {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  line-height: 1.5;
  color: var(--text-muted);
}

.sidebar-landing-link {
  font-size: 0.82rem;
  color: var(--text-secondary);
  text-decoration: none;
}

.sidebar-landing-link:hover {
  color: var(--text-primary);
  text-decoration: underline;
}

/* Main Column */
.workspace-col {
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding-bottom: calc(var(--bottombar-h) + 1rem);
}

@media (min-width: 900px) {
  .workspace-col {
    padding-bottom: 2rem;
  }
}

/* Top Bar */
.topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  min-height: var(--topbar-h);
  padding: 0.6rem clamp(0.85rem, 2.5vw, 1.75rem);
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border-hairline);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem 1rem;
}

.topbar-left {
  flex: 1 1 320px;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
}

.mobile-menu-btn {
  display: inline-flex;
}

@media (min-width: 900px) {
  .mobile-menu-btn {
    display: none;
  }
}

.top-search-form {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
  max-width: 560px;
  padding: 0.22rem 0.35rem 0.22rem 0.75rem;
  border-radius: 9px;
  border: 1px solid var(--border-strong);
  background: var(--bg-input);
}

.top-search-form svg {
  flex: none;
  color: var(--text-muted);
}

.top-search-form input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.9rem;
  padding: 0.38rem 0.2rem;
}

.top-search-form input:focus {
  outline: none;
}

.mic-btn {
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.mic-btn:hover {
  background: var(--bg-subtle);
  color: var(--text-primary);
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.ask-label-full {
  display: none;
}

@media (min-width: 580px) {
  .ask-label-full {
    display: inline;
  }
}

.notif-dot {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--brass-400);
  border: 1.5px solid var(--bg-surface);
}

.role-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 38px;
  padding: 0.35rem 0.78rem;
  border-radius: 8px;
  border: 1px solid var(--border-hairline);
  background: var(--bg-elevated);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
}

.role-trigger:hover {
  border-color: var(--border-strong);
}

.role-indicator {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--cobalt-500);
}

/* Popover Dropdowns (Notification Bell + Role Menu) */
.popover-anchor {
  position: relative;
}

.dropdown-panel {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 60;
  width: min(360px, calc(100vw - 1.5rem));
  padding: 0.9rem;
  border-radius: 10px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  box-shadow: var(--shadow-popover);
}

.dropdown-panel.menu-sm {
  width: 230px;
  padding: 0.5rem;
}

.dropdown-section + .dropdown-section {
  margin-top: 0.9rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border-hairline);
}

.dropdown-heading {
  margin: 0 0 0.55rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.notif-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.notif-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.45rem 0.55rem;
  border-radius: 7px;
  background: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  font-size: 0.83rem;
}

.notif-item strong {
  display: block;
  color: var(--text-primary);
  font-weight: 600;
}

.notif-item > div > span {
  font-size: 0.76rem;
  color: var(--text-secondary);
}

.notif-item .notif-pill {
  flex: none;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 0.16rem 0.46rem;
  border-radius: 4px;
  background: var(--brass-400);
  color: var(--brass-ink);
  font-weight: 600;
}

.menu-action {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 38px;
  padding: 0.45rem 0.65rem;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.86rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
}

.menu-action:hover {
  background: var(--bg-subtle);
}

.menu-meta {
  padding: 0.45rem 0.65rem 0.55rem;
  border-bottom: 1px solid var(--border-hairline);
  margin-bottom: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
}

/* ==========================================================================
   Main Content & Phase 1 Cards / Book-Cover Tiles
   ========================================================================== */
.main-content {
  padding: clamp(1.1rem, 3vw, 2rem);
  max-width: 1220px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.page-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem 1.5rem;
}

.page-head h1 {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: clamp(1.75rem, 3vw, 2.35rem);
  line-height: 1.1;
}

.page-head p {
  margin: 0.3rem 0 0;
  color: var(--text-secondary);
  font-size: 0.94rem;
}

.surface-card {
  padding: 1.25rem;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  box-shadow: var(--shadow-card);
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.95rem;
}

.kpi-card {
  padding: 1.05rem 1.15rem;
  border-radius: 10px;
  background: var(--bg-surface);
  border: 1px solid var(--border-hairline);
}

.kpi-label {
  font-family: var(--font-mono);
  font-size: 0.71rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.kpi-value {
  margin: 0.38rem 0 0;
  font-family: var(--font-serif);
  font-size: 2.1rem;
  line-height: 1;
  color: var(--text-primary);
}

/* Book Tiles Preview */
.book-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(245px, 1fr));
  gap: 1rem;
}

.book-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 1rem;
  border-radius: 10px;
  background: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  box-shadow: var(--shadow-card);
}

.book-card-top {
  display: flex;
  gap: 0.85rem;
  align-items: flex-start;
}

.book-cover {
  flex: none;
  width: 54px;
  height: 76px;
  border-radius: 5px;
  padding: 0.4rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  letter-spacing: 0.05em;
  box-shadow: inset -4px 0 0 rgba(0, 0, 0, 0.25);
}

.book-cover[data-dept="CSE"] { background: var(--dept-cse); }
.book-cover[data-dept="ECE"] { background: var(--dept-ece); }
.book-cover[data-dept="EEE"] { background: var(--dept-eee); }
.book-cover[data-dept="MECH"] { background: var(--dept-mech); }
.book-cover[data-dept="CIVIL"] { background: var(--dept-civil); }
.book-cover[data-dept="General"] { background: var(--dept-general); }

.book-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 600;
  line-height: 1.3;
  color: var(--text-primary);
}

.book-author {
  margin: 0.22rem 0 0;
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.book-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.45rem;
  padding-top: 0.65rem;
  border-top: 1px solid var(--border-hairline);
}

.rack-chip {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.2rem 0.52rem;
  border-radius: 4px;
  background: var(--brass-400);
  color: var(--brass-ink);
}

.avail-badge {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.2rem 0.52rem;
  border-radius: 999px;
}

.avail-badge.in-stock {
  background: var(--success-soft);
  color: var(--success-500);
}

.avail-badge.out-stock {
  background: var(--danger-soft);
  color: var(--danger-500);
}

/* Mobile Bottom Bar + Dialog Drawer */
.mobile-bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 45;
  height: var(--bottombar-h);
  padding: 0.25rem 0.5rem;
  background: var(--bg-surface);
  border-top: 1px solid var(--border-hairline);
  display: flex;
  align-items: center;
  justify-content: space-around;
}

@media (min-width: 900px) {
  .mobile-bottom-bar {
    display: none;
  }
}

.bottom-nav-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.18rem;
  min-width: 54px;
  min-height: 44px;
  padding: 0.25rem 0.4rem;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--text-muted);
  font-family: var(--font-sans);
  font-size: 0.68rem;
  font-weight: 600;
  cursor: pointer;
}

.bottom-nav-btn[aria-current="page"] {
  color: var(--text-primary);
  background: var(--cobalt-soft);
}

/* Native Dialog Drawer for Mobile Navigation */
.mobile-drawer {
  margin: 0;
  padding: 0;
  inset: 0 auto 0 0;
  width: min(280px, 82vw);
  height: 100svh;
  max-height: none;
  border: 0;
  border-right: 1px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--text-primary);
}

.mobile-drawer::backdrop {
  background: rgba(8, 12, 20, 0.65);
}

.mobile-drawer-inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1rem;
}

.mobile-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

/* Settings Grid */
.settings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
}

.theme-options {
  display: flex;
  gap: 0.6rem;
  margin-top: 0.85rem;
}

.notice-bar {
  padding: 0.78rem 1rem;
  border-radius: 8px;
  border: 1px solid var(--border-hairline);
  border-left: 3px solid var(--brass-400);
  background: var(--bg-elevated);
  font-size: 0.88rem;
  color: var(--text-secondary);
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.001ms !important;
  }
}

/* ==========================================================================
   Phase 2: Smart Search, Understood Bar, Filters, Interactive Book Cards,
   My Library, Alerts & Slide-In Book Drawer + Rack Map
   ========================================================================== */
.search-hero-card {
  padding: 1.25rem;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  box-shadow: var(--shadow-card);
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.smart-search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.smart-search-input-wrap {
  flex: 1 1 260px;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.28rem 0.75rem;
  border-radius: 9px;
  border: 1px solid var(--border-strong);
  background: var(--bg-input);
}

.smart-search-input-wrap svg {
  flex: none;
  color: var(--text-muted);
}

.smart-search-input-wrap input {
  width: 100%;
  min-width: 0;
  border: 0;
  background: transparent;
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.95rem;
  padding: 0.45rem 0;
}

.smart-search-input-wrap input:focus {
  outline: none;
}

.sample-prompts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.sample-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
  margin-right: 0.25rem;
}

.prompt-chip {
  min-height: 30px;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  border: 1px solid var(--border-hairline);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  font-family: var(--font-sans);
  font-size: 0.78rem;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.prompt-chip:hover {
  border-color: var(--brass-400);
  color: var(--text-primary);
}

/* Understood Intent Bar */
.understood-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem 1rem;
  padding: 0.75rem 1rem;
  border-radius: 9px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-hairline);
  border-left: 3px solid var(--brass-400);
}

.understood-main {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 0.75rem;
}

.understood-text {
  font-size: 0.88rem;
  color: var(--text-primary);
}

.understood-text strong {
  color: var(--brass-400);
}

:root[data-theme="light"] .understood-text strong {
  color: var(--teak-500);
}

.understood-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.intent-chip {
  font-family: var(--font-mono);
  font-size: 0.71rem;
  padding: 0.2rem 0.55rem;
  border-radius: 5px;
  background: var(--cobalt-soft);
  color: var(--text-primary);
  border: 1px solid rgba(40, 98, 235, 0.35);
}

.intent-chip.is-brass {
  background: var(--brass-400);
  color: var(--brass-ink);
  border-color: rgba(16, 24, 40, 0.18);
  font-weight: 600;
}

/* Filter Bar */
.filter-bar {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.65rem;
  align-items: end;
}

.filter-group label {
  display: block;
  margin-bottom: 0.28rem;
  font-family: var(--font-mono);
  font-size: 0.69rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.filter-group select {
  width: 100%;
  min-height: 38px;
  padding: 0.38rem 0.65rem;
  border-radius: 7px;
  border: 1px solid var(--border-strong);
  background: var(--bg-input);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.85rem;
}

.filter-check-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 38px;
}

.avail-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-primary);
  cursor: pointer;
}

.avail-toggle input {
  width: 16px;
  height: 16px;
  accent-color: var(--cobalt-600);
}

/* Interactive Book Cards */
.book-card.is-clickable {
  cursor: pointer;
  text-align: left;
  width: 100%;
  font: inherit;
  color: inherit;
  transition: transform 0.16s ease, border-color 0.16s ease, background-color 0.16s ease;
}

.book-card.is-clickable:hover {
  transform: translateY(-2px);
  border-color: var(--border-strong);
  background: var(--bg-elevated);
}

.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.4rem 1rem;
}

.section-header h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 1.55rem;
}

.section-header p {
  margin: 0.2rem 0 0;
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.result-count {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-muted);
}

.empty-state {
  padding: 2rem 1.5rem;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px dashed var(--border-strong);
  text-align: center;
}

.empty-state h3 {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 1.55rem;
}

.empty-state p {
  margin: 0.45rem auto 1rem;
  max-width: 48ch;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

/* Slide-in Book Detail Drawer (<dialog>) */
.book-drawer {
  margin: 0 0 0 auto;
  padding: 0;
  inset: 0 0 0 auto;
  width: min(500px, 100%);
  height: 100svh;
  max-width: none;
  max-height: none;
  border: 0;
  border-left: 1px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--text-primary);
  box-shadow: var(--shadow-popover);
}

.book-drawer::backdrop {
  background: rgba(8, 12, 20, 0.68);
}

.book-drawer-panel {
  height: 100%;
  overflow-y: auto;
  padding: 1.25rem clamp(1rem, 3vw, 1.5rem) 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.drawer-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--border-hairline);
}

.drawer-kicker {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.drawer-hero {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
}

.drawer-cover {
  flex: none;
  width: 70px;
  height: 98px;
  border-radius: 6px;
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  box-shadow: inset -5px 0 0 rgba(0, 0, 0, 0.25);
}

.drawer-cover[data-dept="CSE"] { background: var(--dept-cse); }
.drawer-cover[data-dept="ECE"] { background: var(--dept-ece); }
.drawer-cover[data-dept="EEE"] { background: var(--dept-eee); }
.drawer-cover[data-dept="MECH"] { background: var(--dept-mech); }
.drawer-cover[data-dept="CIVIL"] { background: var(--dept-civil); }
.drawer-cover[data-dept="General"] { background: var(--dept-general); }

.drawer-title {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 1.65rem;
  line-height: 1.15;
}

.drawer-author {
  margin: 0.3rem 0 0;
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.drawer-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.55rem;
}

.drawer-desc {
  margin: 0;
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.55;
}

.drawer-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

/* Central Library Rack & Shelf Map inside Drawer */
.rack-map-box {
  padding: 1rem;
  border-radius: 10px;
  background: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
}

.rack-map-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.rack-map-head h3 {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.73rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.rack-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.45rem;
  margin-bottom: 0.75rem;
}

.rack-bay {
  padding: 0.45rem 0.35rem;
  border-radius: 6px;
  border: 1px solid var(--border-hairline);
  background: var(--bg-surface);
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
}

.rack-bay.is-target {
  background: var(--brass-400);
  color: var(--brass-ink);
  border-color: rgba(16, 24, 40, 0.25);
  font-weight: 700;
}

.shelf-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.4rem;
}

.shelf-slot {
  padding: 0.35rem 0.25rem;
  border-radius: 5px;
  border: 1px solid var(--border-hairline);
  background: var(--bg-surface);
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--text-muted);
}

.shelf-slot.is-target {
  background: var(--brass-400);
  color: var(--brass-ink);
  border-color: rgba(16, 24, 40, 0.25);
  font-weight: 700;
}

/* Similar Books List */
.similar-list {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.similar-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.68rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--border-hairline);
  background: var(--bg-elevated);
  color: var(--text-primary);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.similar-btn:hover {
  border-color: var(--brass-400);
  background: var(--bg-subtle);
}

.similar-btn strong {
  display: block;
  font-size: 0.88rem;
}

.similar-btn > div > span {
  font-size: 0.77rem;
  color: var(--text-secondary);
}

.similar-btn .rack-chip {
  color: var(--brass-ink);
  flex: none;
}

/* My Library & Alerts */
.two-col-stack {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

.history-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.history-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  padding: 0.72rem 0.9rem;
  border-radius: 8px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-hairline);
}

.history-query {
  font-weight: 600;
  color: var(--text-primary);
}

.history-meta {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-muted);
}

/* ==========================================================================
   Phase 3: Ask Granthika Chat Drawer, Voice Search & JNTUK Syllabus Mode
   ========================================================================== */
.mic-btn.is-listening {
  background: var(--cobalt-600);
  color: #ffffff;
  box-shadow: 0 0 0 3px var(--cobalt-soft);
}

.voice-toast {
  position: fixed;
  right: 1rem;
  bottom: calc(var(--bottombar-h) + 0.85rem);
  z-index: 95;
  max-width: min(380px, calc(100vw - 2rem));
  padding: 0.72rem 1rem;
  border-radius: 9px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-left: 3px solid var(--brass-400);
  color: var(--text-primary);
  font-size: 0.86rem;
  box-shadow: var(--shadow-popover);
}

@media (min-width: 900px) {
  .voice-toast {
    bottom: 1.25rem;
    right: 1.5rem;
  }
}

.ask-drawer-panel {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 1rem clamp(1rem, 3vw, 1.35rem);
  gap: 0.85rem;
}

.ask-status-pill {
  font-family: var(--font-mono);
  font-size: 0.69rem;
  padding: 0.18rem 0.52rem;
  border-radius: 999px;
  background: var(--cobalt-soft);
  color: var(--text-primary);
  border: 1px solid rgba(40, 98, 235, 0.35);
}

.ask-thread {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding-right: 0.25rem;
}

.chat-msg {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  max-width: 92%;
}

.chat-msg.is-user {
  align-self: flex-end;
  align-items: flex-end;
}

.chat-msg.is-assistant {
  align-self: flex-start;
  align-items: flex-start;
}

.chat-bubble {
  padding: 0.72rem 0.92rem;
  border-radius: 10px;
  font-size: 0.89rem;
  line-height: 1.48;
}

.chat-msg.is-user .chat-bubble {
  background: var(--cobalt-600);
  color: #ffffff;
  border-bottom-right-radius: 3px;
}

.chat-msg.is-assistant .chat-bubble {
  background: var(--bg-elevated);
  border: 1px solid var(--border-hairline);
  color: var(--text-primary);
  border-bottom-left-radius: 3px;
}

.chat-citations {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.ask-composer {
  display: flex;
  gap: 0.5rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border-hairline);
}

.ask-composer input {
  flex: 1;
  min-width: 0;
  min-height: 42px;
  padding: 0.5rem 0.8rem;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background: var(--bg-input);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.9rem;
}

/* Syllabus Mode */
.syllabus-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 0.85rem;
}

.syllabus-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
}

@media (min-width: 780px) {
  .syllabus-split {
    grid-template-columns: 1fr 1fr;
  }
}

.syllabus-column {
  padding: 1.15rem;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.syllabus-column.is-core {
  border-top: 2px solid var(--cobalt-500);
}

.syllabus-column.is-ref {
  border-top: 2px solid var(--brass-400);
}

.syllabus-col-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.syllabus-col-head h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 1.45rem;
}

.syllabus-tag {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-hairline);
  color: var(--text-secondary);
}

.alert-section-title {
  margin: 0 0 0.75rem;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 1.4rem;
}

/* ==========================================================================
   Phase 4: Librarian Overview Bars, Catalogue Table, Issue/Return & Demand
   ========================================================================== */
.split-grid-2 {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
}

@media (min-width: 860px) {
  .split-grid-2 {
    grid-template-columns: 1fr 1fr;
  }
}

.bar-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.78rem;
}

.bar-row {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.bar-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.87rem;
}

.bar-meta strong {
  color: var(--text-primary);
  font-weight: 600;
}

.bar-meta span {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-muted);
  white-space: nowrap;
}

.bar-track {
  width: 100%;
  height: 8px;
  border-radius: 999px;
  background: var(--bg-canvas);
  border: 1px solid var(--border-hairline);
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--cobalt-600), var(--brass-400));
}

/* Catalogue Data Table */
.catalogue-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.catalogue-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
  flex: 1 1 320px;
}

.catalogue-filters input,
.catalogue-filters select {
  min-height: 38px;
  padding: 0.38rem 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background: var(--bg-input);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.86rem;
}

.catalogue-filters input {
  flex: 1 1 220px;
  min-width: 0;
}

.table-wrap {
  width: 100%;
  overflow-x: auto;
  border-radius: 10px;
  border: 1px solid var(--border-hairline);
  background: var(--bg-surface);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.86rem;
  text-align: left;
}

.data-table th {
  padding: 0.72rem 0.85rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border-hairline);
  white-space: nowrap;
}

.data-table .rack-chip,
.data-table .avail-badge {
  white-space: nowrap;
}

.data-table td {
  padding: 0.75rem 0.85rem;
  border-bottom: 1px solid var(--border-hairline);
  vertical-align: middle;
}

.data-table tr:last-child td {
  border-bottom: 0;
}

.table-title {
  font-weight: 600;
  color: var(--text-primary);
}

.table-sub {
  font-size: 0.78rem;
  color: var(--text-secondary);
}

.row-actions {
  display: inline-flex;
  gap: 0.4rem;
}

.btn-danger-ghost {
  background: transparent;
  color: var(--danger-500);
  border-color: var(--border-hairline);
}

.btn-danger-ghost:hover {
  background: var(--danger-soft);
  border-color: var(--danger-500);
}

/* Book Form Grid inside Drawer */
.form-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}

.field textarea {
  width: 100%;
  min-height: 82px;
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  background: var(--bg-input);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 0.9rem;
  resize: vertical;
}

/* Waiting Alerts per Book */
.alert-group-list {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.alert-group-card {
  padding: 1rem 1.15rem;
  border-radius: 10px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-hairline);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.alert-group-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.roll-pill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.roll-pill {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  padding: 0.24rem 0.58rem;
  border-radius: 6px;
  background: var(--bg-surface);
  border: 1px solid var(--border-hairline);
  color: var(--text-secondary);
}
```

---
## FILE: js/store.js

```js
/* ==========================================================================
   Granthika — Shared LocalStorage Data Store (Student + Librarian)
   Works 100% offline across tabs via window 'storage' events.
   ========================================================================== */
(function (global) {
  "use strict";

  const STORE_KEY = "granthika_store_v1";
  const SESSION_KEY = "granthika_session_v1";
  const THEME_KEY = "granthika_theme_v1";
  const STORE_VERSION = 1;

  function daysAgoISO(days) {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d.toISOString().slice(0, 10);
  }

  function createSeedBooks() {
    const raw = [
      // ---------------- CSE (16 books) ----------------
      {
        id: "bk-001",
        title: "Database System Concepts",
        author: "Abraham Silberschatz, Henry F. Korth, S. Sudarshan",
        department: "CSE",
        subject: "DBMS",
        level: "Core",
        tags: ["dbms", "sql", "normalization", "transactions", "exam prep", "jntuk", "relational"],
        description: "Standard textbook covering ER modeling, relational algebra, SQL, normalization, indexing, concurrency control, and recovery.",
        rack: "3",
        shelf: "S2",
        totalCopies: 12,
        availableCopies: 5,
        dateAdded: daysAgoISO(90),
        borrowCount: 84
      },
      {
        id: "bk-002",
        title: "Fundamentals of Database Systems",
        author: "Ramez Elmasri, Shamkant B. Navathe",
        department: "CSE",
        subject: "DBMS",
        level: "Reference",
        tags: ["dbms", "sql", "er diagram", "b+ tree", "exam prep", "jntuk"],
        description: "Comprehensive reference for relational database design, functional dependencies, query optimization, and transaction processing.",
        rack: "3",
        shelf: "S2",
        totalCopies: 8,
        availableCopies: 3,
        dateAdded: daysAgoISO(110),
        borrowCount: 62
      },
      {
        id: "bk-003",
        title: "Database Management Systems (Exam Focus)",
        author: "Raghu Ramakrishnan, Johannes Gehrke",
        department: "CSE",
        subject: "DBMS",
        level: "Intermediate",
        tags: ["dbms", "exam prep", "indexing", "acid", "sql"],
        description: "Clear worked examples of SQL queries, B+ trees, hashing, and serializability suited for rapid semester exam revision.",
        rack: "3",
        shelf: "S3",
        totalCopies: 6,
        availableCopies: 0,
        dateAdded: daysAgoISO(75),
        borrowCount: 79
      },
      {
        id: "bk-004",
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest",
        department: "CSE",
        subject: "Algorithms",
        level: "Reference",
        tags: ["algorithms", "dsa", "dynamic programming", "graphs", "clrs", "gate"],
        description: "Rigorous coverage of sorting, amortized analysis, graph algorithms, greedy methods, and NP-completeness.",
        rack: "4-A",
        shelf: "S1",
        totalCopies: 10,
        availableCopies: 4,
        dateAdded: daysAgoISO(120),
        borrowCount: 91
      },
      {
        id: "bk-005",
        title: "Data Structures and Algorithm Analysis in C",
        author: "Mark Allen Weiss",
        department: "CSE",
        subject: "Data Structures",
        level: "Core",
        tags: ["dsa", "trees", "graphs", "c", "jntuk", "beginners"],
        description: "Practical introduction to linked lists, stacks, queues, AVL trees, heaps, and graph traversal in C.",
        rack: "4-A",
        shelf: "S2",
        totalCopies: 14,
        availableCopies: 6,
        dateAdded: daysAgoISO(95),
        borrowCount: 73
      },
      {
        id: "bk-006",
        title: "Operating System Concepts",
        author: "Abraham Silberschatz, Peter B. Galvin, Greg Gagne",
        department: "CSE",
        subject: "Operating Systems",
        level: "Core",
        tags: ["os", "scheduling", "deadlocks", "virtual memory", "jntuk", "gate"],
        description: "Core operating systems guide covering process synchronization, CPU scheduling, paging, and file systems.",
        rack: "4-A",
        shelf: "S3",
        totalCopies: 11,
        availableCopies: 2,
        dateAdded: daysAgoISO(100),
        borrowCount: 88
      },
      {
        id: "bk-007",
        title: "Computer Networks",
        author: "Andrew S. Tanenbaum, David J. Wetherall",
        department: "CSE",
        subject: "Computer Networks",
        level: "Core",
        tags: ["cn", "tcp ip", "routing", "osi", "jntuk"],
        description: "Layer-by-layer treatment of physical, data link, network, transport, and application protocols.",
        rack: "4-B",
        shelf: "S1",
        totalCopies: 9,
        availableCopies: 4,
        dateAdded: daysAgoISO(85),
        borrowCount: 64
      },
      {
        id: "bk-008",
        title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow",
        author: "Aurelien Geron",
        department: "CSE",
        subject: "Machine Learning",
        level: "Intermediate",
        tags: ["machine learning", "ml", "ai", "python", "neural networks", "deep learning"],
        description: "End-to-end applied machine learning and deep neural networks using scikit-learn and TensorFlow.",
        rack: "3",
        shelf: "S1",
        totalCopies: 6,
        availableCopies: 0,
        dateAdded: daysAgoISO(6),
        borrowCount: 95
      },
      {
        id: "bk-009",
        title: "Pattern Recognition and Machine Learning",
        author: "Christopher M. Bishop",
        department: "CSE",
        subject: "Machine Learning",
        level: "Advanced",
        tags: ["machine learning", "ml", "ai", "bayesian", "probability"],
        description: "Foundational statistical and probabilistic view of classification, regression, graphical models, and EM.",
        rack: "3",
        shelf: "S1",
        totalCopies: 5,
        availableCopies: 2,
        dateAdded: daysAgoISO(60),
        borrowCount: 41
      },
      {
        id: "bk-010",
        title: "Artificial Intelligence: A Modern Approach",
        author: "Stuart Russell, Peter Norvig",
        department: "CSE",
        subject: "Artificial Intelligence",
        level: "Core",
        tags: ["ai", "search", "logic", "planning", "jntuk", "cse ai ml"],
        description: "Definitive AI textbook on informed search, constraint satisfaction, knowledge representation, and reinforcement learning.",
        rack: "3",
        shelf: "S1",
        totalCopies: 9,
        availableCopies: 3,
        dateAdded: daysAgoISO(70),
        borrowCount: 67
      },
      {
        id: "bk-011",
        title: "Python Crash Course",
        author: "Eric Matthes",
        department: "CSE",
        subject: "Python Programming",
        level: "Beginner",
        tags: ["python", "beginners", "coding", "intro", "projects"],
        description: "Fast-paced hands-on guide to Python fundamentals, functions, classes, and practical starter projects.",
        rack: "4-B",
        shelf: "S2",
        totalCopies: 10,
        availableCopies: 7,
        dateAdded: daysAgoISO(4),
        borrowCount: 53
      },
      {
        id: "bk-012",
        title: "Automate the Boring Stuff with Python",
        author: "Al Sweigart",
        department: "CSE",
        subject: "Python Programming",
        level: "Beginner",
        tags: ["python", "beginners", "scripting", "automation"],
        description: "Beginner-friendly Python programming focusing on files, regex, spreadsheets, and everyday automation tasks.",
        rack: "4-B",
        shelf: "S2",
        totalCopies: 7,
        availableCopies: 4,
        dateAdded: daysAgoISO(40),
        borrowCount: 47
      },
      {
        id: "bk-013",
        title: "Compilers: Principles, Techniques, and Tools",
        author: "Alfred V. Aho, Monica S. Lam, Ravi Sethi, Jeffrey D. Ullman",
        department: "CSE",
        subject: "Compiler Design",
        level: "Core",
        tags: ["compilers", "parsing", "ll lr", "lexical analysis", "jntuk"],
        description: "The classic Dragon Book covering lexical analysis, syntax-directed translation, type checking, and code generation.",
        rack: "4-A",
        shelf: "S4",
        totalCopies: 8,
        availableCopies: 5,
        dateAdded: daysAgoISO(130),
        borrowCount: 38
      },
      {
        id: "bk-014",
        title: "Software Engineering: A Practitioner's Approach",
        author: "Roger S. Pressman, Bruce R. Maxim",
        department: "CSE",
        subject: "Software Engineering",
        level: "Core",
        tags: ["software engineering", "sdlc", "agile", "testing", "jntuk"],
        description: "Agile process models, requirements engineering, architectural design, and software testing strategies.",
        rack: "4-B",
        shelf: "S3",
        totalCopies: 10,
        availableCopies: 6,
        dateAdded: daysAgoISO(90),
        borrowCount: 49
      },
      {
        id: "bk-015",
        title: "Computer Organization and Architecture",
        author: "William Stallings",
        department: "CSE",
        subject: "Computer Architecture",
        level: "Core",
        tags: ["coa", "pipelining", "cache", "assembly", "jntuk"],
        description: "Detailed coverage of processor organization, instruction pipelining, cache memory, and I/O architecture.",
        rack: "4-A",
        shelf: "S4",
        totalCopies: 9,
        availableCopies: 3,
        dateAdded: daysAgoISO(80),
        borrowCount: 44
      },
      {
        id: "bk-016",
        title: "Deep Learning Illustrated",
        author: "Jon Krohn, Grant Beyleveld, Aglae Bassens",
        department: "CSE",
        subject: "Deep Learning",
        level: "Intermediate",
        tags: ["deep learning", "cnn", "rnn", "transformers", "ai", "ml"],
        description: "Visual intuition and PyTorch/Keras walkthroughs of convolutional nets, sequence models, and generative architectures.",
        rack: "3",
        shelf: "S4",
        totalCopies: 4,
        availableCopies: 4,
        dateAdded: daysAgoISO(2),
        borrowCount: 19
      },

      // ---------------- ECE (11 books) ----------------
      {
        id: "bk-017",
        title: "Microelectronic Circuits",
        author: "Adel S. Sedra, Kenneth C. Smith",
        department: "ECE",
        subject: "Analog Circuits",
        level: "Core",
        tags: ["analog", "mosfet", "bjt", "opamp", "ece", "jntuk"],
        description: "Industry-standard text on diode circuits, MOSFETs, BJTs, differential amplifiers, and frequency response.",
        rack: "2",
        shelf: "S1",
        totalCopies: 12,
        availableCopies: 5,
        dateAdded: daysAgoISO(100),
        borrowCount: 71
      },
      {
        id: "bk-018",
        title: "Signals and Systems",
        author: "Alan V. Oppenheim, Alan S. Willsky",
        department: "ECE",
        subject: "Signals and Systems",
        level: "Core",
        tags: ["signals", "fourier", "laplace", "z transform", "ece", "jntuk", "gate"],
        description: "Continuous and discrete-time LTI systems, Fourier analysis, Laplace transforms, and sampling theory.",
        rack: "2",
        shelf: "S2",
        totalCopies: 10,
        availableCopies: 0,
        dateAdded: daysAgoISO(95),
        borrowCount: 76
      },
      {
        id: "bk-019",
        title: "Digital Design",
        author: "M. Morris Mano, Michael D. Ciletti",
        department: "ECE",
        subject: "Digital Logic",
        level: "Core",
        tags: ["digital", "verilog", "kmap", "flip flops", "ece", "cse", "jntuk"],
        description: "Boolean algebra, combinational and sequential logic design, FSMs, and introductory Verilog HDL.",
        rack: "2",
        shelf: "S1",
        totalCopies: 15,
        availableCopies: 8,
        dateAdded: daysAgoISO(115),
        borrowCount: 68
      },
      {
        id: "bk-020",
        title: "Modern Digital and Analog Communication Systems",
        author: "B. P. Lathi, Zhi Ding",
        department: "ECE",
        subject: "Communication Systems",
        level: "Core",
        tags: ["communication", "am fm", "pcm", "modulation", "ece", "jntuk"],
        description: "Clear engineering treatment of amplitude/angle modulation, random processes, PCM, and digital modulation.",
        rack: "2",
        shelf: "S3",
        totalCopies: 8,
        availableCopies: 3,
        dateAdded: daysAgoISO(88),
        borrowCount: 51
      },
      {
        id: "bk-021",
        title: "CMOS VLSI Design: A Circuits and Systems Perspective",
        author: "Neil H. E. Weste, David Money Harris",
        department: "ECE",
        subject: "VLSI Design",
        level: "Advanced",
        tags: ["vlsi", "cmos", "rtl", "timing", "ece", "jntuk"],
        description: "Transistor sizing, logical effort, datapath subsystems, memory arrays, and physical verification.",
        rack: "2",
        shelf: "S4",
        totalCopies: 7,
        availableCopies: 2,
        dateAdded: daysAgoISO(62),
        borrowCount: 43
      },
      {
        id: "bk-022",
        title: "Digital Signal Processing: Principles, Algorithms, and Applications",
        author: "John G. Proakis, Dimitris G. Manolakis",
        department: "ECE",
        subject: "DSP",
        level: "Core",
        tags: ["dsp", "fft", "fir", "iir", "filters", "ece", "jntuk"],
        description: "DFT, FFT algorithms, IIR/FIR digital filter design, and multirate signal processing.",
        rack: "2",
        shelf: "S2",
        totalCopies: 9,
        availableCopies: 4,
        dateAdded: daysAgoISO(78),
        borrowCount: 54
      },
      {
        id: "bk-023",
        title: "The 8051 Microcontroller and Embedded Systems",
        author: "Muhammad Ali Mazidi, Janice Gillispie Mazidi",
        department: "ECE",
        subject: "Embedded Systems",
        level: "Core",
        tags: ["8051", "microcontroller", "embedded", "assembly", "ece", "jntuk"],
        description: "Step-by-step architecture, assembly/C programming, timers, interrupts, and hardware interfacing.",
        rack: "2",
        shelf: "S3",
        totalCopies: 10,
        availableCopies: 5,
        dateAdded: daysAgoISO(90),
        borrowCount: 59
      },
      {
        id: "bk-024",
        title: "Principles of Electromagnetics",
        author: "Matthew N. O. Sadiku",
        department: "ECE",
        subject: "Electromagnetics",
        level: "Core",
        tags: ["emf", "maxwell", "waveguides", "transmission lines", "ece", "jntuk"],
        description: "Vector calculus, electrostatics, magnetostatics, Maxwell equations, and transmission line theory.",
        rack: "2",
        shelf: "S4",
        totalCopies: 8,
        availableCopies: 4,
        dateAdded: daysAgoISO(105),
        borrowCount: 36
      },
      {
        id: "bk-025",
        title: "Integrated Electronics",
        author: "Jacob Millman, Christos C. Halkias",
        department: "ECE",
        subject: "Electronic Devices",
        level: "Reference",
        tags: ["edc", "semiconductors", "bjt", "amplifiers", "ece", "jntuk"],
        description: "Classic foundational treatment of semiconductor physics, junction diodes, amplifiers, and feedback.",
        rack: "2",
        shelf: "S1",
        totalCopies: 9,
        availableCopies: 6,
        dateAdded: daysAgoISO(140),
        borrowCount: 42
      },
      {
        id: "bk-026",
        title: "Embedded Systems Architecture with ARM Cortex-M",
        author: "Daniele Lacamera",
        department: "ECE",
        subject: "Embedded Systems",
        level: "Intermediate",
        tags: ["arm", "rtos", "firmware", "embedded", "iot"],
        description: "Modern bare-metal and RTOS firmware design for ARM Cortex-M microcontrollers.",
        rack: "2",
        shelf: "S4",
        totalCopies: 4,
        availableCopies: 4,
        dateAdded: daysAgoISO(3),
        borrowCount: 14
      },
      {
        id: "bk-027",
        title: "Antennas and Wave Propagation",
        author: "K. D. Prasad",
        department: "ECE",
        subject: "Antennas",
        level: "Core",
        tags: ["antennas", "radiation", "uhf", "wave propagation", "ece", "jntuk"],
        description: "Antenna arrays, radiation patterns, dipole design, and ground/ionospheric propagation.",
        rack: "2",
        shelf: "S4",
        totalCopies: 6,
        availableCopies: 3,
        dateAdded: daysAgoISO(82),
        borrowCount: 28
      },

      // ---------------- EEE (10 books) ----------------
      {
        id: "bk-028",
        title: "Power System Analysis",
        author: "Hadi Saadat",
        department: "EEE",
        subject: "Power Systems",
        level: "Core",
        tags: ["power systems", "load flow", "fault analysis", "stability", "eee", "jntuk"],
        description: "Load flow studies, symmetrical components, fault analysis, economic dispatch, and transient stability.",
        rack: "1",
        shelf: "S1",
        totalCopies: 10,
        availableCopies: 4,
        dateAdded: daysAgoISO(98),
        borrowCount: 61
      },
      {
        id: "bk-029",
        title: "Control Systems Engineering",
        author: "I. J. Nagrath, M. Gopal",
        department: "EEE",
        subject: "Control Systems",
        level: "Core",
        tags: ["control systems", "bode", "nyquist", "root locus", "eee", "ece", "jntuk"],
        description: "Transfer functions, time-domain response, Routh stability, root locus, Bode/Nyquist plots, and state space.",
        rack: "1",
        shelf: "S2",
        totalCopies: 12,
        availableCopies: 5,
        dateAdded: daysAgoISO(112),
        borrowCount: 74
      },
      {
        id: "bk-030",
        title: "Electric Machinery",
        author: "A. E. Fitzgerald, Charles Kingsley, Stephen D. Umans",
        department: "EEE",
        subject: "Electrical Machines",
        level: "Core",
        tags: ["transformers", "induction motor", "synchronous", "dc machines", "eee", "jntuk"],
        description: "Magnetic circuits, transformers, synchronous generators, and polyphase induction machine dynamics.",
        rack: "1",
        shelf: "S1",
        totalCopies: 9,
        availableCopies: 3,
        dateAdded: daysAgoISO(104),
        borrowCount: 55
      },
      {
        id: "bk-031",
        title: "Power Electronics: Circuits, Devices and Applications",
        author: "Muhammad H. Rashid",
        department: "EEE",
        subject: "Power Electronics",
        level: "Core",
        tags: ["power electronics", "inverters", "choppers", "thyristors", "eee", "jntuk"],
        description: "Controlled rectifiers, DC-DC converters, PWM inverters, and resonant switching circuits.",
        rack: "1",
        shelf: "S3",
        totalCopies: 8,
        availableCopies: 0,
        dateAdded: daysAgoISO(76),
        borrowCount: 69
      },
      {
        id: "bk-032",
        title: "Engineering Circuit Analysis",
        author: "William H. Hayt, Jack E. Kemmerly, Steven M. Durbin",
        department: "EEE",
        subject: "Network Theory",
        level: "Beginner",
        tags: ["circuits", "kvl", "kcl", "thevenin", "ac analysis", "eee", "ece"],
        description: "Foundational DC and AC circuit theorems, nodal/mesh analysis, resonance, and two-port networks.",
        rack: "1",
        shelf: "S2",
        totalCopies: 14,
        availableCopies: 7,
        dateAdded: daysAgoISO(130),
        borrowCount: 58
      },
      {
        id: "bk-033",
        title: "Electrical Power Systems",
        author: "C. L. Wadhwa",
        department: "EEE",
        subject: "Power Systems",
        level: "Reference",
        tags: ["transmission", "distribution", "cables", "substations", "eee", "jntuk"],
        description: "Transmission line parameters, corona, sag-tension calculations, and underground distribution.",
        rack: "1",
        shelf: "S1",
        totalCopies: 7,
        availableCopies: 4,
        dateAdded: daysAgoISO(90),
        borrowCount: 37
      },
      {
        id: "bk-034",
        title: "Electrical and Electronic Measurements and Instrumentation",
        author: "A. K. Sawhney",
        department: "EEE",
        subject: "Measurements",
        level: "Core",
        tags: ["bridges", "wattmeter", "transducers", "cro", "eee", "jntuk"],
        description: "AC/DC bridges, instrument transformers, energy meters, oscilloscopes, and electronic transducers.",
        rack: "1",
        shelf: "S3",
        totalCopies: 9,
        availableCopies: 6,
        dateAdded: daysAgoISO(84),
        borrowCount: 41
      },
      {
        id: "bk-035",
        title: "Switchgear and Protection",
        author: "Sunil S. Rao",
        department: "EEE",
        subject: "Protection",
        level: "Core",
        tags: ["relays", "circuit breakers", "protection", "eee", "jntuk"],
        description: "Protective relaying schemes, distance relays, SF6/vacuum circuit breakers, and busbar protection.",
        rack: "1",
        shelf: "S4",
        totalCopies: 6,
        availableCopies: 3,
        dateAdded: daysAgoISO(68),
        borrowCount: 33
      },
      {
        id: "bk-036",
        title: "Modern Control Engineering",
        author: "Katsuhiko Ogata",
        department: "EEE",
        subject: "Control Systems",
        level: "Reference",
        tags: ["pid", "state space", "control", "eee", "gate"],
        description: "Deep reference on PID tuning, state-space controllability, observability, and optimal control.",
        rack: "1",
        shelf: "S2",
        totalCopies: 5,
        availableCopies: 2,
        dateAdded: daysAgoISO(125),
        borrowCount: 46
      },
      {
        id: "bk-037",
        title: "Smart Grid Fundamentals and Microgrids",
        author: "James Momoh",
        department: "EEE",
        subject: "Smart Grids",
        level: "Intermediate",
        tags: ["smart grid", "microgrid", "renewable", "pmu", "eee"],
        description: "Grid automation, renewable integration, wide-area monitoring, and distributed storage systems.",
        rack: "1",
        shelf: "S4",
        totalCopies: 4,
        availableCopies: 4,
        dateAdded: daysAgoISO(5),
        borrowCount: 16
      },

      // ---------------- MECH (10 books) ----------------
      {
        id: "bk-038",
        title: "Engineering Thermodynamics",
        author: "P. K. Nag",
        department: "MECH",
        subject: "Thermodynamics",
        level: "Core",
        tags: ["thermodynamics", "entropy", "rankine", "otto", "mech", "jntuk", "gate"],
        description: "First and second laws, entropy, availability, pure substances, and vapor/gas power cycles.",
        rack: "5-A",
        shelf: "S1",
        totalCopies: 14,
        availableCopies: 6,
        dateAdded: daysAgoISO(110),
        borrowCount: 78
      },
      {
        id: "bk-039",
        title: "A Textbook of Fluid Mechanics and Hydraulic Machines",
        author: "R. K. Bansal",
        department: "MECH",
        subject: "Fluid Mechanics",
        level: "Core",
        tags: ["fluid mechanics", "bernoulli", "turbines", "pumps", "mech", "civil", "jntuk"],
        description: "Fluid statics, kinematics, boundary layers, pipe flow, centrifugal pumps, and hydraulic turbines.",
        rack: "5-A",
        shelf: "S2",
        totalCopies: 15,
        availableCopies: 5,
        dateAdded: daysAgoISO(118),
        borrowCount: 72
      },
      {
        id: "bk-040",
        title: "Strength of Materials",
        author: "S. S. Rattan",
        department: "MECH",
        subject: "Strength of Materials",
        level: "Core",
        tags: ["som", "bending moment", "torsion", "mohr circle", "mech", "jntuk"],
        description: "Stress-strain relations, shear force and bending moment diagrams, torsion, and columns.",
        rack: "5-A",
        shelf: "S1",
        totalCopies: 11,
        availableCopies: 4,
        dateAdded: daysAgoISO(95),
        borrowCount: 63
      },
      {
        id: "bk-041",
        title: "Theory of Machines",
        author: "S. S. Rattan",
        department: "MECH",
        subject: "Kinematics & Dynamics",
        level: "Core",
        tags: ["tom", "gears", "cams", "flywheel", "governors", "mech", "jntuk"],
        description: "Planar mechanisms, velocity/acceleration diagrams, cams, gear trains, balancing, and vibrations.",
        rack: "5-A",
        shelf: "S3",
        totalCopies: 10,
        availableCopies: 5,
        dateAdded: daysAgoISO(87),
        borrowCount: 52
      },
      {
        id: "bk-042",
        title: "Design of Machine Elements",
        author: "V. B. Bhandari",
        department: "MECH",
        subject: "Machine Design",
        level: "Core",
        tags: ["machine design", "shafts", "bearings", "springs", "fatigue", "mech", "jntuk"],
        description: "Failure theories, fatigue design, bolted/welded joints, shafts, gears, and rolling bearings.",
        rack: "5-A",
        shelf: "S3",
        totalCopies: 9,
        availableCopies: 0,
        dateAdded: daysAgoISO(72),
        borrowCount: 66
      },
      {
        id: "bk-043",
        title: "Heat and Mass Transfer",
        author: "J. P. Holman",
        department: "MECH",
        subject: "Heat Transfer",
        level: "Core",
        tags: ["conduction", "convection", "radiation", "heat exchangers", "mech", "jntuk"],
        description: "Steady and transient conduction, forced/free convection correlations, radiation, and LMTD/NTU design.",
        rack: "5-A",
        shelf: "S2",
        totalCopies: 8,
        availableCopies: 3,
        dateAdded: daysAgoISO(92),
        borrowCount: 48
      },
      {
        id: "bk-044",
        title: "Manufacturing Engineering and Technology",
        author: "Serope Kalpakjian, Steven R. Schmid",
        department: "MECH",
        subject: "Manufacturing",
        level: "Reference",
        tags: ["casting", "welding", "machining", "cnc", "mech", "jntuk"],
        description: "Comprehensive reference on metal casting, forming, machining processes, and additive manufacturing.",
        rack: "5-A",
        shelf: "S4",
        totalCopies: 7,
        availableCopies: 4,
        dateAdded: daysAgoISO(102),
        borrowCount: 39
      },
      {
        id: "bk-045",
        title: "Mastering CAD/CAM",
        author: "Ibrahim Zeid",
        department: "MECH",
        subject: "CAD/CAM",
        level: "Intermediate",
        tags: ["cad", "cam", "bezier", "cnc", "solid modeling", "mech", "jntuk"],
        description: "Geometric curves, B-rep solid modeling, finite element pre-processing, and NC part programming.",
        rack: "5-A",
        shelf: "S4",
        totalCopies: 6,
        availableCopies: 3,
        dateAdded: daysAgoISO(64),
        borrowCount: 31
      },
      {
        id: "bk-046",
        title: "Internal Combustion Engines",
        author: "V. Ganesan",
        department: "MECH",
        subject: "Thermal Engineering",
        level: "Core",
        tags: ["ic engines", "combustion", "si ci", "emissions", "mech", "jntuk"],
        description: "Air-standard cycles, carburetion, fuel injection, knocking, turbocharging, and engine testing.",
        rack: "5-A",
        shelf: "S2",
        totalCopies: 8,
        availableCopies: 5,
        dateAdded: daysAgoISO(81),
        borrowCount: 35
      },
      {
        id: "bk-047",
        title: "Additive Manufacturing and 3D Printing for Engineers",
        author: "Ian Gibson, David Rosen, Brent Stucker",
        department: "MECH",
        subject: "Additive Manufacturing",
        level: "Intermediate",
        tags: ["3d printing", "additive", "fdm", "sls", "rapid prototyping", "mech"],
        description: "Vat photopolymerization, powder bed fusion, extrusion AM, and design for additive manufacturing.",
        rack: "5-A",
        shelf: "S4",
        totalCopies: 4,
        availableCopies: 4,
        dateAdded: daysAgoISO(1),
        borrowCount: 11
      },

      // ---------------- CIVIL (9 books) ----------------
      {
        id: "bk-048",
        title: "Basic Structural Analysis",
        author: "C. S. Reddy",
        department: "CIVIL",
        subject: "Structural Analysis",
        level: "Core",
        tags: ["structures", "trusses", "slope deflection", "moment distribution", "civil", "jntuk"],
        description: "Determinate and indeterminate trusses, arches, influence lines, and matrix stiffness analysis.",
        rack: "5-B",
        shelf: "S1",
        totalCopies: 10,
        availableCopies: 4,
        dateAdded: daysAgoISO(99),
        borrowCount: 57
      },
      {
        id: "bk-049",
        title: "Limit State Design of Reinforced Concrete",
        author: "P. C. Varghese",
        department: "CIVIL",
        subject: "Concrete Design",
        level: "Core",
        tags: ["rcc", "is 456", "beams", "slabs", "columns", "civil", "jntuk"],
        description: "IS 456 limit state methodology for beams, one-way/two-way slabs, columns, and isolated footings.",
        rack: "5-B",
        shelf: "S1",
        totalCopies: 11,
        availableCopies: 5,
        dateAdded: daysAgoISO(108),
        borrowCount: 60
      },
      {
        id: "bk-050",
        title: "Soil Mechanics and Foundations",
        author: "B. C. Punmia, Ashok Kumar Jain",
        department: "CIVIL",
        subject: "Geotechnical Engineering",
        level: "Core",
        tags: ["geotech", "soil", "consolidation", "bearing capacity", "civil", "jntuk"],
        description: "Index properties, permeability, seepage, consolidation, shear strength, and shallow/deep foundations.",
        rack: "5-B",
        shelf: "S2",
        totalCopies: 12,
        availableCopies: 6,
        dateAdded: daysAgoISO(114),
        borrowCount: 64
      },
      {
        id: "bk-051",
        title: "Surveying Vol. 1 & 2",
        author: "B. C. Punmia, Ashok Kumar Jain",
        department: "CIVIL",
        subject: "Surveying",
        level: "Core",
        tags: ["surveying", "theodolite", "total station", "leveling", "civil", "jntuk"],
        description: "Chain/compass surveying, leveling, contouring, tachometer, curves, and EDM/Total Station methods.",
        rack: "5-B",
        shelf: "S3",
        totalCopies: 10,
        availableCopies: 7,
        dateAdded: daysAgoISO(122),
        borrowCount: 45
      },
      {
        id: "bk-052",
        title: "Water Supply and Sanitary Engineering",
        author: "S. K. Garg",
        department: "CIVIL",
        subject: "Environmental Engineering",
        level: "Core",
        tags: ["environmental", "water treatment", "sewage", "bod", "civil", "jntuk"],
        description: "Water demand forecasting, coagulation, filtration, distribution networks, and wastewater treatment.",
        rack: "5-B",
        shelf: "S3",
        totalCopies: 8,
        availableCopies: 3,
        dateAdded: daysAgoISO(89),
        borrowCount: 38
      },
      {
        id: "bk-053",
        title: "Highway Engineering",
        author: "S. K. Khanna, C. E. G. Justo",
        department: "CIVIL",
        subject: "Transportation Engineering",
        level: "Core",
        tags: ["highway", "pavements", "traffic", "irc", "civil", "jntuk"],
        description: "Geometric design of highways, traffic studies, bitumen/concrete pavement design, and maintenance.",
        rack: "5-B",
        shelf: "S4",
        totalCopies: 9,
        availableCopies: 0,
        dateAdded: daysAgoISO(74),
        borrowCount: 51
      },
      {
        id: "bk-054",
        title: "Design of Steel Structures",
        author: "N. Subramanian",
        department: "CIVIL",
        subject: "Steel Structures",
        level: "Core",
        tags: ["steel", "is 800", "connections", "girders", "civil", "jntuk"],
        description: "IS 800 limit state design of tension/compression members, bolted/welded connections, and plate girders.",
        rack: "5-B",
        shelf: "S2",
        totalCopies: 7,
        availableCopies: 4,
        dateAdded: daysAgoISO(70),
        borrowCount: 34
      },
      {
        id: "bk-055",
        title: "Concrete Technology: Theory and Practice",
        author: "M. S. Shetty",
        department: "CIVIL",
        subject: "Concrete Technology",
        level: "Reference",
        tags: ["concrete", "mix design", "admixtures", "aggregates", "civil", "jntuk"],
        description: "Cement hydration, aggregate grading, fresh/hardened concrete testing, and IS 10262 mix proportioning.",
        rack: "5-B",
        shelf: "S4",
        totalCopies: 9,
        availableCopies: 5,
        dateAdded: daysAgoISO(128),
        borrowCount: 40
      },
      {
        id: "bk-056",
        title: "BIM and Digital Construction Workflows",
        author: "Rafael Sacks, Chuck Eastman",
        department: "CIVIL",
        subject: "Construction Management",
        level: "Intermediate",
        tags: ["bim", "revit", "construction", "scheduling", "civil"],
        description: "Building Information Modeling coordination, clash detection, 4D scheduling, and quantity takeoffs.",
        rack: "5-B",
        shelf: "S4",
        totalCopies: 4,
        availableCopies: 4,
        dateAdded: daysAgoISO(4),
        borrowCount: 15
      },

      // ---------------- GENERAL / COMPETITIVE / MATH (8 books) ----------------
      {
        id: "bk-057",
        title: "Higher Engineering Mathematics",
        author: "B. S. Grewal",
        department: "General",
        subject: "Engineering Mathematics",
        level: "Core",
        tags: ["math", "calculus", "linear algebra", "differential equations", "jntuk", "gate"],
        description: "Essential engineering mathematics across calculus, matrices, differential equations, transforms, and probability.",
        rack: "REF-1",
        shelf: "S1",
        totalCopies: 18,
        availableCopies: 9,
        dateAdded: daysAgoISO(150),
        borrowCount: 96
      },
      {
        id: "bk-058",
        title: "Quantitative Aptitude for Competitive Examinations",
        author: "R. S. Aggarwal",
        department: "General",
        subject: "Aptitude & Placements",
        level: "Beginner",
        tags: ["aptitude", "placements", "reasoning", "campus", "gate"],
        description: "Practice problems and shortcuts for arithmetic, algebra, permutations, probability, and data interpretation.",
        rack: "REF-1",
        shelf: "S2",
        totalCopies: 15,
        availableCopies: 6,
        dateAdded: daysAgoISO(95),
        borrowCount: 82
      },
      {
        id: "bk-059",
        title: "GATE Computer Science & IT: Topic-Wise Solved Papers",
        author: "Made Easy Editorial",
        department: "General",
        subject: "GATE Preparation",
        level: "Exam Prep",
        tags: ["gate", "cse", "it", "previous papers", "exam prep", "competitive"],
        description: "Previous 25 years of GATE CSE & IT questions organized subject-wise with detailed step solutions.",
        rack: "REF-1",
        shelf: "S1",
        totalCopies: 8,
        availableCopies: 2,
        dateAdded: daysAgoISO(30),
        borrowCount: 77
      },
      {
        id: "bk-060",
        title: "GATE Electronics & Communication Engineering Guide",
        author: "G. K. Publications",
        department: "General",
        subject: "GATE Preparation",
        level: "Exam Prep",
        tags: ["gate", "ece", "previous papers", "exam prep", "competitive"],
        description: "Topic summaries, formula sheets, and solved GATE ECE problems across networks, signals, and VLSI.",
        rack: "REF-1",
        shelf: "S2",
        totalCopies: 6,
        availableCopies: 3,
        dateAdded: daysAgoISO(35),
        borrowCount: 53
      },
      {
        id: "bk-061",
        title: "Cracking the Coding Interview",
        author: "Gayle Laakmann McDowell",
        department: "General",
        subject: "Placements & Coding",
        level: "Intermediate",
        tags: ["placements", "dsa", "coding interview", "algorithms", "cse"],
        description: "189 technical interview problems covering arrays, trees, graphs, dynamic programming, and system design.",
        rack: "REF-1",
        shelf: "S3",
        totalCopies: 7,
        availableCopies: 0,
        dateAdded: daysAgoISO(45),
        borrowCount: 89
      },
      {
        id: "bk-062",
        title: "Technical Communication: Principles and Practice",
        author: "Meenakshi Raman, Sangeeta Sharma",
        department: "General",
        subject: "Communication Skills",
        level: "Beginner",
        tags: ["english", "report writing", "presentations", "jntuk", "soft skills"],
        description: "Technical report writing, abstracts, resume structure, and oral presentation techniques.",
        rack: "REF-1",
        shelf: "S3",
        totalCopies: 10,
        availableCopies: 7,
        dateAdded: daysAgoISO(120),
        borrowCount: 31
      },
      {
        id: "bk-063",
        title: "Research Methodology: Methods and Techniques",
        author: "C. R. Kothari, Gaurav Garg",
        department: "General",
        subject: "Research Methodology",
        level: "Intermediate",
        tags: ["research", "hypothesis", "statistics", "project", "thesis"],
        description: "Research design, sampling techniques, hypothesis testing, and thesis writing for final-year projects.",
        rack: "REF-1",
        shelf: "S4",
        totalCopies: 8,
        availableCopies: 5,
        dateAdded: daysAgoISO(65),
        borrowCount: 29
      },
      {
        id: "bk-064",
        title: "Clean Code: A Handbook of Agile Software Craftsmanship",
        author: "Robert C. Martin",
        department: "General",
        subject: "Software Craftsmanship",
        level: "Intermediate",
        tags: ["clean code", "refactoring", "design", "programming", "cse"],
        description: "Practical guidelines on readable naming, small functions, error handling, unit tests, and clean architecture.",
        rack: "REF-1",
        shelf: "S4",
        totalCopies: 5,
        availableCopies: 5,
        dateAdded: daysAgoISO(2),
        borrowCount: 24
      }
    ];

    return raw;
  }

  function createSeedState() {
    return {
      version: STORE_VERSION,
      weeklySearchCount: 142,
      books: createSeedBooks(),
      savedBookIds: ["bk-001", "bk-008", "bk-057"],
      searchHistory: [
        { query: "DBMS exam in 2 weeks", timestamp: daysAgoISO(1) + "T10:20:00Z", resultCount: 3 },
        { query: "machine learning python", timestamp: daysAgoISO(2) + "T15:05:00Z", resultCount: 2 },
        { query: "operating systems deadlock", timestamp: daysAgoISO(3) + "T09:40:00Z", resultCount: 1 }
      ],
      topTopics: [
        { topic: "DBMS & SQL", count: 38 },
        { topic: "Machine Learning", count: 31 },
        { topic: "Operating Systems", count: 24 },
        { topic: "GATE Previous Papers", count: 21 },
        { topic: "Thermodynamics", count: 16 }
      ],
      unmetDemand: [
        { query: "rust systems programming", count: 9, lastSearched: daysAgoISO(1) },
        { query: "kubernetes container orchestration", count: 7, lastSearched: daysAgoISO(2) },
        { query: "quantum computing qiskit", count: 5, lastSearched: daysAgoISO(3) },
        { query: "verilog fpga lab manual", count: 4, lastSearched: daysAgoISO(4) }
      ],
      purchaseList: [
        {
          id: "pur-001",
          topic: "Programming Rust (2nd Edition)",
          demandCount: 9,
          department: "CSE",
          status: "Pending",
          addedAt: daysAgoISO(2)
        },
        {
          id: "pur-002",
          topic: "Kubernetes Up & Running",
          demandCount: 7,
          department: "CSE",
          status: "Pending",
          addedAt: daysAgoISO(3)
        }
      ],
      alerts: [
        {
          id: "al-001",
          bookId: "bk-003",
          bookTitle: "Database Management Systems (Exam Focus)",
          rollNumber: "22501A0542",
          status: "Waiting",
          createdAt: daysAgoISO(2)
        },
        {
          id: "al-002",
          bookId: "bk-008",
          bookTitle: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow",
          rollNumber: "22501A0542",
          status: "Waiting",
          createdAt: daysAgoISO(1)
        },
        {
          id: "al-003",
          bookId: "bk-011",
          bookTitle: "Python Crash Course",
          rollNumber: "22501A0542",
          status: "Returned",
          createdAt: daysAgoISO(5),
          resolvedAt: daysAgoISO(1)
        }
      ],
      borrows: [
        {
          id: "br-001",
          bookId: "bk-003",
          rollNumber: "22501A0518",
          issuedAt: daysAgoISO(9),
          returned: false
        },
        {
          id: "br-002",
          bookId: "bk-008",
          rollNumber: "22501A0531",
          issuedAt: daysAgoISO(6),
          returned: false
        },
        {
          id: "br-003",
          bookId: "bk-018",
          rollNumber: "22501A0412",
          issuedAt: daysAgoISO(4),
          returned: false
        }
      ],
      notificationsReadAt: null
    };
  }

  function safeReadJSON(key) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function safeWriteJSON(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota errors in restricted preview modes
    }
  }

  let state = safeReadJSON(STORE_KEY);
  if (!state || state.version !== STORE_VERSION || !Array.isArray(state.books)) {
    state = createSeedState();
    safeWriteJSON(STORE_KEY, state);
  }

  const listeners = new Set();

  function emit() {
    safeWriteJSON(STORE_KEY, state);
    listeners.forEach((fn) => {
      try {
        fn(state);
      } catch (_) {}
    });
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  global.addEventListener("storage", (e) => {
    if (e.key === STORE_KEY && e.newValue) {
      try {
        state = JSON.parse(e.newValue);
        listeners.forEach((fn) => fn(state));
      } catch (_) {}
    }
  });

  function getState() {
    return state;
  }

  function getSession() {
    return safeReadJSON(SESSION_KEY);
  }

  function login(role, identifier) {
    const session = {
      role: role === "librarian" ? "librarian" : "student",
      identifier: String(identifier || "").trim() || (role === "librarian" ? "LIB-104" : "22501A0542"),
      loggedInAt: new Date().toISOString()
    };
    safeWriteJSON(SESSION_KEY, session);
    return session;
  }

  function logout() {
    try {
      global.localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  }

  function getBookById(id) {
    return state.books.find((b) => b.id === id) || null;
  }

  function getMostBorrowed(limit) {
    const n = limit || 5;
    return state.books
      .slice()
      .sort((a, b) => (b.borrowCount || 0) - (a.borrowCount || 0))
      .slice(0, n);
  }

  function getNewArrivals(limit) {
    const n = limit || 5;
    return state.books
      .slice()
      .sort((a, b) => String(b.dateAdded).localeCompare(String(a.dateAdded)))
      .slice(0, n);
  }

  function getUnreadNotificationCount(session) {
    const returnedAlerts = getReturnedAlertsForSession(session);
    const recentArrivals = getNewArrivals(3);
    if (!state.notificationsReadAt) {
      return returnedAlerts.length + recentArrivals.length;
    }
    return returnedAlerts.filter(
      (a) => a.resolvedAt && a.resolvedAt > state.notificationsReadAt.slice(0, 10)
    ).length;
  }

  function getReturnedAlertsForSession(session) {
    return state.alerts.filter((a) => {
      if (a.status !== "Returned") return false;
      if (session && session.role === "student") {
        return !a.rollNumber || a.rollNumber === session.identifier;
      }
      return true;
    });
  }

  function markNotificationsRead() {
    state.notificationsReadAt = new Date().toISOString();
    emit();
  }

  function toggleSavedBook(bookId) {
    const idx = state.savedBookIds.indexOf(bookId);
    if (idx === -1) {
      state.savedBookIds.unshift(bookId);
    } else {
      state.savedBookIds.splice(idx, 1);
    }
    emit();
    return idx === -1;
  }

  function recordSearch(query, resultCount) {
    const clean = String(query || "").trim();
    if (!clean) return;

    state.weeklySearchCount = (state.weeklySearchCount || 0) + 1;
    state.searchHistory.unshift({
      query: clean,
      timestamp: new Date().toISOString(),
      resultCount: Number(resultCount) || 0
    });
    if (state.searchHistory.length > 30) {
      state.searchHistory.length = 30;
    }

    if (resultCount === 0) {
      const lower = clean.toLowerCase();
      const existing = state.unmetDemand.find((u) => u.query.toLowerCase() === lower);
      if (existing) {
        existing.count += 1;
        existing.lastSearched = daysAgoISO(0);
      } else {
        state.unmetDemand.unshift({
          query: clean,
          count: 1,
          lastSearched: daysAgoISO(0)
        });
      }
    }
    emit();
  }

  function clearSearchHistory() {
    state.searchHistory = [];
    emit();
  }

  function addAlert(bookId, rollNumber) {
    const book = getBookById(bookId);
    if (!book) return null;
    const roll = String(rollNumber || "22501A0542").trim();
    const existing = state.alerts.find(
      (a) => a.bookId === bookId && a.rollNumber === roll && a.status === "Waiting"
    );
    if (existing) return existing;

    const item = {
      id: "al-" + Date.now(),
      bookId,
      bookTitle: book.title,
      rollNumber: roll,
      status: "Waiting",
      createdAt: daysAgoISO(0)
    };
    state.alerts.unshift(item);
    emit();
    return item;
  }

  function removeAlert(alertId) {
    const before = state.alerts.length;
    state.alerts = state.alerts.filter((a) => a.id !== alertId);
    if (state.alerts.length !== before) {
      emit();
      return true;
    }
    return false;
  }

  function addBook(payload) {
    const newBook = {
      id: "bk-" + Date.now(),
      title: String(payload.title || "").trim(),
      author: String(payload.author || "").trim(),
      department: payload.department || "General",
      subject: String(payload.subject || "General").trim(),
      level: payload.level || "Core",
      tags: Array.isArray(payload.tags)
        ? payload.tags
        : String(payload.tags || "")
            .split(",")
            .map((t) => t.trim().toLowerCase())
            .filter(Boolean),
      description: String(payload.description || "").trim(),
      rack: String(payload.rack || "3").trim(),
      shelf: String(payload.shelf || "S1").trim(),
      totalCopies: Math.max(1, Number(payload.totalCopies) || 1),
      availableCopies: Math.max(0, Number(payload.availableCopies ?? payload.totalCopies) || 0),
      dateAdded: daysAgoISO(0),
      borrowCount: 0
    };
    state.books.unshift(newBook);
    state.notificationsReadAt = null;
    emit();
    return newBook;
  }

  function updateBook(bookId, patch) {
    const book = getBookById(bookId);
    if (!book) return null;
    Object.assign(book, patch);
    if (typeof patch.tags === "string") {
      book.tags = patch.tags
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);
    }
    book.totalCopies = Math.max(1, Number(book.totalCopies) || 1);
    book.availableCopies = Math.max(0, Math.min(book.totalCopies, Number(book.availableCopies) || 0));
    emit();
    return book;
  }

  function deleteBook(bookId) {
    const idx = state.books.findIndex((b) => b.id === bookId);
    if (idx === -1) return false;
    state.books.splice(idx, 1);
    state.savedBookIds = state.savedBookIds.filter((id) => id !== bookId);
    emit();
    return true;
  }

  function issueBook(bookId, rollNumber) {
    const book = getBookById(bookId);
    if (!book || book.availableCopies <= 0) {
      return { ok: false, message: "No copies available to issue." };
    }
    book.availableCopies -= 1;
    book.borrowCount = (book.borrowCount || 0) + 1;
    state.borrows.unshift({
      id: "br-" + Date.now(),
      bookId,
      rollNumber: String(rollNumber || "22501A0542").trim(),
      issuedAt: daysAgoISO(0),
      returned: false
    });
    emit();
    return { ok: true, book };
  }

  function returnBook(bookId, rollNumber) {
    const book = getBookById(bookId);
    if (!book) return { ok: false, message: "Book not found." };
    if (book.availableCopies < book.totalCopies) {
      book.availableCopies += 1;
    }

    const roll = String(rollNumber || "").trim();
    const borrow = state.borrows.find(
      (br) => br.bookId === bookId && !br.returned && (!roll || br.rollNumber === roll)
    );
    if (borrow) {
      borrow.returned = true;
      borrow.returnedAt = daysAgoISO(0);
    }

    let triggeredAlerts = 0;
    state.alerts.forEach((al) => {
      if (al.bookId === bookId && al.status === "Waiting") {
        al.status = "Returned";
        al.resolvedAt = daysAgoISO(0);
        triggeredAlerts += 1;
      }
    });
    if (triggeredAlerts > 0) {
      state.notificationsReadAt = null;
    }
    emit();
    return { ok: true, book, triggeredAlerts };
  }

  function addToPurchaseList(query, department) {
    const clean = String(query || "").trim();
    if (!clean) return null;
    const demand = state.unmetDemand.find((u) => u.query.toLowerCase() === clean.toLowerCase());
    const existing = state.purchaseList.find((p) => p.topic.toLowerCase() === clean.toLowerCase());
    if (existing) {
      existing.demandCount = demand ? demand.count : existing.demandCount;
      emit();
      return existing;
    }

    const item = {
      id: "pur-" + Date.now(),
      topic: clean,
      demandCount: demand ? demand.count : 1,
      department: department || "General",
      status: "Pending",
      addedAt: daysAgoISO(0)
    };
    state.purchaseList.unshift(item);
    emit();
    return item;
  }

  function markPurchased(purchaseId) {
    const item = state.purchaseList.find((p) => p.id === purchaseId);
    if (!item) return null;
    item.status = item.status === "Purchased" ? "Pending" : "Purchased";
    emit();
    return item;
  }

  function resetDemoData() {
    state = createSeedState();
    emit();
    return state;
  }

  global.GranthikaStore = {
    STORE_KEY,
    SESSION_KEY,
    THEME_KEY,
    getState,
    subscribe,
    getSession,
    login,
    logout,
    getBookById,
    getMostBorrowed,
    getNewArrivals,
    getReturnedAlertsForSession,
    getUnreadNotificationCount,
    markNotificationsRead,
    toggleSavedBook,
    recordSearch,
    clearSearchHistory,
    addAlert,
    removeAlert,
    addBook,
    updateBook,
    deleteBook,
    issueBook,
    returnBook,
    addToPurchaseList,
    markPurchased,
    resetDemoData
  };
})(window);
```

---
## FILE: js/search.js

```js
/* ==========================================================================
   Granthika — Smart Search Engine (Phase 2)
   Weighted keyword scoring, synonym expansion, Levenshtein typo tolerance,
   natural-language intent extraction, and Jaccard similarity.
   ========================================================================== */
(function (global) {
  "use strict";

  const STOP_WORDS = new Set([
    "i", "me", "my", "have", "has", "had", "a", "an", "the", "in", "on", "at",
    "for", "to", "of", "and", "or", "with", "suggest", "recommend", "books",
    "book", "need", "want", "looking", "find", "give", "please", "best", "good",
    "about", "from", "is", "are", "was", "were", "be", "can", "could", "would",
    "should", "do", "does", "did", "you", "show", "some", "any", "study",
    "learn", "learning", "read", "which", "what", "where", "when", "who", "how",
    "why", "there", "here", "this", "that", "these", "those", "tell", "list",
    "get", "rack", "shelf", "copy", "copies", "library", "central"
  ]);

  const SYNONYM_MAP = {
    dbms: ["database", "databases", "sql", "normalization", "relational", "er", "transactions"],
    database: ["dbms", "sql", "relational", "transactions"],
    sql: ["dbms", "database", "relational"],
    ml: ["machine", "learning", "neural", "scikit", "tensorflow", "pattern"],
    machine: ["ml", "ai", "neural", "pattern"],
    ai: ["artificial", "intelligence", "machine", "learning", "search"],
    os: ["operating", "system", "systems", "deadlock", "deadlocks", "scheduling", "paging"],
    operating: ["os", "systems", "scheduling", "memory"],
    cn: ["computer", "networks", "networking", "tcp", "ip", "routing", "osi"],
    networks: ["cn", "networking", "tcp", "routing"],
    dsa: ["data", "structures", "algorithms", "trees", "graphs", "sorting"],
    algorithms: ["dsa", "algorithm", "sorting", "dynamic", "programming", "clrs"],
    coa: ["computer", "organization", "architecture", "pipelining", "cache"],
    som: ["strength", "materials", "bending", "torsion", "stress"],
    tom: ["theory", "machines", "gears", "cams", "vibrations"],
    thermo: ["thermodynamics", "entropy", "heat", "rankine", "otto"],
    thermodynamics: ["thermo", "thermal", "entropy", "heat"],
    fluid: ["fluids", "hydraulics", "bernoulli", "turbines", "pumps"],
    vlsi: ["cmos", "rtl", "transistor", "verilog"],
    dsp: ["signal", "signals", "fft", "fourier", "filters"],
    signals: ["dsp", "fourier", "laplace", "systems"],
    embedded: ["microcontroller", "8051", "arm", "cortex", "rtos", "iot"],
    rcc: ["concrete", "reinforced", "is", "beams", "slabs"],
    geotech: ["soil", "foundations", "consolidation", "bearing"],
    gate: ["competitive", "previous", "papers", "exam"],
    exam: ["exam prep", "core", "jntuk", "revision", "gate"],
    beginners: ["beginner", "intro", "crash", "fundamentals", "basic"],
    beginner: ["beginners", "intro", "crash", "fundamentals", "basic"],
    coding: ["programming", "interview", "python", "algorithms"],
    placements: ["interview", "aptitude", "coding", "competitive"],
    python: ["py", "scripting", "automation", "crash"],
    ece: ["electronics", "communication", "circuits", "analog", "digital"],
    eee: ["electrical", "power", "machines", "control"],
    cse: ["computer", "software", "programming", "ai", "ml", "dbms", "os"],
    mech: ["mechanical", "thermodynamics", "fluid", "machines", "manufacturing"],
    civil: ["structural", "concrete", "soil", "surveying", "highway"]
  };

  const DEPT_HINTS = {
    CSE: ["dbms", "database", "sql", "os", "operating", "cn", "networks", "dsa", "algorithms", "compiler", "compilers", "software", "python", "machine", "ml", "ai", "deep", "coa", "cse"],
    ECE: ["vlsi", "cmos", "dsp", "signals", "analog", "mosfet", "8051", "microcontroller", "embedded", "arm", "antenna", "antennas", "communication", "ece", "digital"],
    EEE: ["power", "control", "machinery", "transformers", "inverters", "circuit", "measurements", "switchgear", "relays", "smart", "grid", "eee"],
    MECH: ["thermodynamics", "thermo", "fluid", "strength", "materials", "som", "tom", "machine", "design", "heat", "manufacturing", "cad", "cam", "ic", "additive", "mech"],
    CIVIL: ["structural", "concrete", "rcc", "soil", "geotech", "surveying", "water", "sanitary", "highway", "steel", "bim", "civil"],
    General: ["gate", "aptitude", "mathematics", "math", "interview", "placements", "research", "communication", "clean"]
  };

  function tokenize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9+]+/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  }

  function levenshtein(a, b) {
    const la = a.length;
    const lb = b.length;
    if (la === 0) return lb;
    if (lb === 0) return la;
    if (Math.abs(la - lb) > 2) return 99;

    const prev = new Array(lb + 1);
    const curr = new Array(lb + 1);
    for (let j = 0; j <= lb; j++) prev[j] = j;

    for (let i = 1; i <= la; i++) {
      curr[0] = i;
      const ca = a.charCodeAt(i - 1);
      for (let j = 1; j <= lb; j++) {
        const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
        curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      }
      for (let j = 0; j <= lb; j++) prev[j] = curr[j];
    }
    return prev[lb];
  }

  function fuzzyTokenScore(queryTok, targetTokens) {
    if (targetTokens.includes(queryTok)) return 1.0;

    // Prefix / substring match for tokens >= 3 chars
    if (queryTok.length >= 3) {
      for (let i = 0; i < targetTokens.length; i++) {
        if (targetTokens[i].startsWith(queryTok)) return 0.85;
      }
    }

    // Levenshtein typo tolerance
    const maxDist = queryTok.length >= 6 ? 2 : queryTok.length >= 4 ? 1 : 0;
    if (maxDist === 0) return 0;

    let bestDist = 99;
    for (let i = 0; i < targetTokens.length; i++) {
      const target = targetTokens[i];
      if (target.length < 3) continue;
      const d = levenshtein(queryTok, target);
      if (d <= maxDist && d < bestDist) {
        bestDist = d;
      }
    }
    if (bestDist === 1) return 0.72;
    if (bestDist === 2) return 0.52;
    return 0;
  }

  // Natural-language query parser: extracts topic, timeline, department, level, availability
  function parseNaturalQuery(rawQuery) {
    const raw = String(rawQuery || "").trim();
    const lower = raw.toLowerCase();
    const allTokens = tokenize(raw);

    // Correct typos against known vocabulary for display/synonym lookup
    const vocab = Object.keys(SYNONYM_MAP);
    const correctedTokens = allTokens.map((tok) => {
      if (STOP_WORDS.has(tok) || vocab.includes(tok) || tok.length < 4) return tok;
      let best = tok;
      let bestD = 99;
      for (let i = 0; i < vocab.length; i++) {
        const d = levenshtein(tok, vocab[i]);
        const limit = tok.length >= 6 ? 2 : 1;
        if (d <= limit && d < bestD) {
          bestD = d;
          best = vocab[i];
        }
      }
      return best;
    });

    const contentTokens = correctedTokens.filter((t) => !STOP_WORDS.has(t));

    // Extract timeframe like "2 weeks", "3 days", "1 month"
    const timeMatch = lower.match(/\b(\d+\s*(?:day|days|week|weeks|month|months))\b/);
    const timeframe = timeMatch ? timeMatch[1] : "";

    // Extract intent
    let intent = "";
    if (/\b(exam|exams|test|mid|midterm|sem|semester|revision|prep|prepare)\b/.test(lower)) {
      intent = "Exam prep";
    } else if (/\b(gate|competitive|crack)\b/.test(lower)) {
      intent = "GATE prep";
    } else if (/\b(placement|placements|interview|coding)\b/.test(lower)) {
      intent = "Placement prep";
    } else if (/\b(project|thesis|research)\b/.test(lower)) {
      intent = "Project & research";
    }

    // Extract level hint
    let detectedLevel = "";
    if (/\b(beginner|beginners|basic|basics|intro|introduction|scratch|first)\b/.test(lower)) {
      detectedLevel = "Beginner";
    } else if (/\b(advanced|deep|research)\b/.test(lower)) {
      detectedLevel = "Advanced";
    } else if (/\b(reference|handbook)\b/.test(lower)) {
      detectedLevel = "Reference";
    } else if (intent === "Exam prep" || intent === "GATE prep") {
      detectedLevel = "Core / Exam Prep";
    }

    // Extract department hint
    let detectedDept = "";
    const deptCounts = {};
    contentTokens.forEach((tok) => {
      Object.keys(DEPT_HINTS).forEach((dept) => {
        if (DEPT_HINTS[dept].includes(tok)) {
          deptCounts[dept] = (deptCounts[dept] || 0) + 1;
        }
      });
    });
    let topDeptScore = 0;
    Object.keys(deptCounts).forEach((dept) => {
      if (deptCounts[dept] > topDeptScore) {
        topDeptScore = deptCounts[dept];
        detectedDept = dept;
      }
    });

    const availabilityIntent = /\b(available|now|in stock|today|right now|exam)\b/.test(lower);

    // Core topic tokens (exclude numeric time numbers & generic intent words)
    const timeWords = new Set(["day", "days", "week", "weeks", "month", "months", "exam", "exams", "prep", "prepare", "preparation", "tomorrow", "available", "now", "right", "today", "beginners", "beginner"]);
    const topicTokens = contentTokens.filter((t) => !/^\d+$/.test(t) && !timeWords.has(t));

    // Expand synonyms
    const expandedTokens = [];
    const seen = new Set();
    topicTokens.forEach((t) => {
      if (!seen.has(t)) {
        seen.add(t);
        expandedTokens.push({ token: t, weight: 1.0 });
      }
      const syns = SYNONYM_MAP[t];
      if (syns) {
        syns.forEach((s) => {
          s.split(/\s+/).forEach((part) => {
            if (!seen.has(part)) {
              seen.add(part);
              expandedTokens.push({ token: part, weight: 0.62 });
            }
          });
        });
      }
    });

    // Build human-readable understood summary parts
    const summaryParts = [];
    if (topicTokens.length) {
      summaryParts.push(
        topicTokens
          .slice(0, 3)
          .map((t) => (t.length <= 4 ? t.toUpperCase() : t.charAt(0).toUpperCase() + t.slice(1)))
          .join(" ")
      );
    }
    if (intent) summaryParts.push(intent);
    if (timeframe) summaryParts.push(timeframe);

    return {
      raw,
      topicTokens,
      expandedTokens,
      intent,
      timeframe,
      detectedDept,
      detectedLevel,
      availabilityIntent,
      understoodText: summaryParts.join(", ") || raw
    };
  }

  function scoreBook(book, parsed) {
    if (!parsed.expandedTokens.length) return 0;

    const titleTokens = tokenize(book.title);
    const subjectTokens = tokenize(book.subject);
    const authorTokens = tokenize(book.author);
    const tagTokens = tokenize((book.tags || []).join(" "));
    const descTokens = tokenize(book.description);
    const deptTokens = tokenize(book.department);

    let score = 0;
    let primaryHits = 0;
    let matchedTopicTokens = 0;

    parsed.topicTokens.forEach((origToken) => {
      const candidates = [origToken];
      if (SYNONYM_MAP[origToken]) {
        SYNONYM_MAP[origToken].forEach((s) => {
          s.split(/\s+/).forEach((part) => candidates.push(part));
        });
      }

      let bestCandHit = 0;
      for (let i = 0; i < candidates.length; i++) {
        const c = candidates[i];
        const hit = Math.max(
          fuzzyTokenScore(c, titleTokens),
          fuzzyTokenScore(c, subjectTokens),
          fuzzyTokenScore(c, tagTokens),
          fuzzyTokenScore(c, authorTokens),
          fuzzyTokenScore(c, deptTokens),
          fuzzyTokenScore(c, descTokens)
        );
        if (hit > bestCandHit) bestCandHit = hit;
      }
      if (bestCandHit >= 0.5) {
        matchedTopicTokens += 1;
      }
    });

    if (parsed.topicTokens.length >= 2) {
      const requiredHits = parsed.topicTokens.length <= 3 ? parsed.topicTokens.length : parsed.topicTokens.length - 1;
      if (matchedTopicTokens < requiredHits) return 0;
    } else if (parsed.topicTokens.length === 1 && matchedTopicTokens === 0) {
      return 0;
    }

    parsed.expandedTokens.forEach(({ token, weight }) => {
      const tHit = fuzzyTokenScore(token, titleTokens);
      const sHit = fuzzyTokenScore(token, subjectTokens);
      const gHit = fuzzyTokenScore(token, tagTokens);
      const aHit = fuzzyTokenScore(token, authorTokens);
      const dHit = fuzzyTokenScore(token, descTokens);
      const depHit = fuzzyTokenScore(token, deptTokens);

      const tokenBest =
        tHit * 6.0 +
        sHit * 4.8 +
        gHit * 4.0 +
        aHit * 3.0 +
        depHit * 2.4 +
        dHit * 1.6;

      if (tokenBest > 0) {
        score += tokenBest * weight;
        if (weight === 1.0 && (tHit >= 0.7 || sHit >= 0.7 || gHit >= 0.7 || aHit >= 0.7)) {
          primaryHits += 1;
        }
      }
    });

    if (score < 2.2) return 0;

    // Bonus for hitting multiple original topic terms
    if (parsed.topicTokens.length > 1 && primaryHits >= Math.min(2, parsed.topicTokens.length)) {
      score += 4.5;
    }

    // Level & Exam intent nudges
    if (parsed.detectedLevel === "Beginner" && book.level === "Beginner") {
      score += 3.2;
    }
    if (parsed.intent === "Exam prep" && (book.level === "Core" || (book.tags || []).includes("exam prep"))) {
      score += 2.2;
    }
    if (parsed.intent === "GATE prep" && (book.level === "Exam Prep" || (book.tags || []).includes("gate"))) {
      score += 3.0;
    }

    // Mild availability boost for urgent exam queries
    if (parsed.availabilityIntent && book.availableCopies > 0) {
      score += 1.4;
    }

    return score;
  }

  function applyFilters(books, filters) {
    const f = filters || {};
    return books.filter((book) => {
      if (f.department && f.department !== "All" && book.department !== f.department) {
        return false;
      }
      if (f.subject && f.subject !== "All" && book.subject !== f.subject) {
        return false;
      }
      if (f.level && f.level !== "All" && book.level !== f.level) {
        return false;
      }
      if (f.author && f.author.trim()) {
        const needle = f.author.trim().toLowerCase();
        if (!book.author.toLowerCase().includes(needle)) return false;
      }
      if (f.availableOnly && book.availableCopies <= 0) {
        return false;
      }
      return true;
    });
  }

  function searchBooks(books, query, filters) {
    const filtered = applyFilters(books, filters);
    const trimmed = String(query || "").trim();
    if (!trimmed) {
      return {
        parsed: null,
        results: filtered
      };
    }

    const parsed = parseNaturalQuery(trimmed);
    const scored = [];
    for (let i = 0; i < filtered.length; i++) {
      const s = scoreBook(filtered[i], parsed);
      if (s > 0) {
        scored.push({ book: filtered[i], score: s });
      }
    }

    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (b.book.borrowCount || 0) - (a.book.borrowCount || 0);
    });

    return {
      parsed,
      results: scored.map((entry) => entry.book)
    };
  }

  // Jaccard similarity across subject + tags + description + department
  function bookFeatureSet(book) {
    const tokens = tokenize(
      `${book.subject} ${book.department} ${(book.tags || []).join(" ")} ${book.description}`
    ).filter((t) => !STOP_WORDS.has(t) && t.length > 2);
    return new Set(tokens);
  }

  function getSimilarBooks(targetBook, allBooks, limit) {
    if (!targetBook) return [];
    const n = limit || 3;
    const baseSet = bookFeatureSet(targetBook);

    const ranked = allBooks
      .filter((b) => b.id !== targetBook.id)
      .map((candidate) => {
        const candSet = bookFeatureSet(candidate);
        let intersection = 0;
        baseSet.forEach((tok) => {
          if (candSet.has(tok)) intersection += 1;
        });
        const union = baseSet.size + candSet.size - intersection;
        let jaccard = union > 0 ? intersection / union : 0;
        if (candidate.subject === targetBook.subject) jaccard += 0.25;
        if (candidate.department === targetBook.department) jaccard += 0.08;
        return { book: candidate, sim: jaccard };
      })
      .sort((a, b) => b.sim - a.sim);

    return ranked.slice(0, n).map((r) => r.book);
  }

  // Personalized recommendations from recent searches & saved books
  function getPersonalizedRecommendations(state, limit) {
    const n = limit || 6;
    const interestTokens = new Set(["cse", "dbms", "algorithms", "ai", "ml"]);

    (state.searchHistory || []).slice(0, 6).forEach((entry) => {
      tokenize(entry.query).forEach((t) => {
        if (!STOP_WORDS.has(t)) interestTokens.add(t);
      });
    });

    (state.savedBookIds || []).forEach((id) => {
      const b = state.books.find((item) => item.id === id);
      if (b) {
        tokenize(`${b.subject} ${b.department}`).forEach((t) => interestTokens.add(t));
      }
    });

    const ranked = state.books
      .slice()
      .map((book) => {
        const tokens = tokenize(`${book.title} ${book.subject} ${book.department} ${(book.tags || []).join(" ")}`);
        let match = 0;
        tokens.forEach((t) => {
          if (interestTokens.has(t)) match += 2;
        });
        if (book.availableCopies > 0) match += 1;
        match += Math.min(3, (book.borrowCount || 0) / 35);
        return { book, match };
      })
      .sort((a, b) => b.match - a.match);

    return ranked.slice(0, n).map((r) => r.book);
  }

  global.GranthikaSearchEngine = {
    tokenize,
    levenshtein,
    parseNaturalQuery,
    searchBooks,
    applyFilters,
    getSimilarBooks,
    getPersonalizedRecommendations
  };
})(window);
```

---
## FILE: js/student.js

```js
/* ==========================================================================
   Granthika — Phase 2: Student Pages, Smart Search, Filters & Book Drawer
   ========================================================================== */
(function (global) {
  "use strict";

  const Store = global.GranthikaStore;
  const Engine = global.GranthikaSearchEngine;
  if (!Store || !Engine) return;

  const DEPARTMENTS = ["All", "CSE", "ECE", "EEE", "MECH", "CIVIL", "General"];
  const LEVELS = ["All", "Beginner", "Core", "Intermediate", "Advanced", "Reference", "Exam Prep"];
  const RACKS = ["1", "2", "3", "4-A", "4-B", "5-A", "5-B", "REF-1"];
  const SHELVES = ["S1", "S2", "S3", "S4"];

  const studentState = {
    query: "",
    lastLoggedKey: "",
    filters: {
      department: "All",
      subject: "All",
      author: "",
      level: "All",
      availableOnly: false
    },
    browseSort: "popular",
    openBookId: null
  };

  const bookDrawer = document.getElementById("book-drawer");
  const bookDrawerPanel = document.getElementById("book-drawer-panel");
  const topSearchInput = document.getElementById("top-search-input");

  function esc(str) {
    return global.GranthikaShell ? global.GranthikaShell.escapeHTML(str) : String(str ?? "");
  }

  function hasActiveFilters() {
    const f = studentState.filters;
    return (
      f.department !== "All" ||
      f.subject !== "All" ||
      Boolean(f.author) ||
      f.level !== "All" ||
      f.availableOnly
    );
  }

  function getUniqueSubjects(books, dept) {
    const set = new Set();
    books.forEach((b) => {
      if (!dept || dept === "All" || b.department === dept) {
        set.add(b.subject);
      }
    });
    return ["All", ...Array.from(set).sort()];
  }

  function getUniqueAuthors(books) {
    const set = new Set();
    books.forEach((b) => {
      String(b.author || "")
        .split(",")
        .forEach((part) => {
          const clean = part.trim();
          if (clean) set.add(clean);
        });
    });
    return Array.from(set).sort();
  }

  function renderBookCard(book) {
    const inStock = book.availableCopies > 0;
    const badgeClass = inStock ? "in-stock" : "out-stock";
    const badgeText = inStock ? `${book.availableCopies} available` : "Out of stock";

    return `<button type="button" class="book-card is-clickable js-open-book" data-book-id="${esc(book.id)}">
      <div class="book-card-top">
        <div class="book-cover" data-dept="${esc(book.department)}">
          <span>${esc(book.department)}</span>
          <span>${esc(book.rack)}</span>
        </div>
        <div>
          <h3 class="book-title">${esc(book.title)}</h3>
          <p class="book-author">${esc(book.author)}</p>
        </div>
      </div>
      <div class="book-meta-row">
        <span class="rack-chip">Rack ${esc(book.rack)} · ${esc(book.shelf)}</span>
        <span class="avail-badge ${badgeClass}">${badgeText}</span>
      </div>
    </button>`;
  }

  function renderFilterBar(books, includeSort) {
    const f = studentState.filters;
    const subjects = getUniqueSubjects(books, f.department);
    const authors = getUniqueAuthors(books);

    return `<div class="filter-bar">
      <div class="filter-group">
        <label for="filter-dept">Department</label>
        <select id="filter-dept">
          ${DEPARTMENTS.map((d) => `<option value="${esc(d)}" ${f.department === d ? "selected" : ""}>${esc(d)}</option>`).join("")}
        </select>
      </div>

      <div class="filter-group">
        <label for="filter-subject">Subject</label>
        <select id="filter-subject">
          ${subjects.map((s) => `<option value="${esc(s)}" ${f.subject === s ? "selected" : ""}>${esc(s)}</option>`).join("")}
        </select>
      </div>

      <div class="filter-group">
        <label for="filter-author">Author</label>
        <select id="filter-author">
          <option value="">All authors</option>
          ${authors.map((a) => `<option value="${esc(a)}" ${f.author === a ? "selected" : ""}>${esc(a)}</option>`).join("")}
        </select>
      </div>

      <div class="filter-group">
        <label for="filter-level">Level</label>
        <select id="filter-level">
          ${LEVELS.map((l) => `<option value="${esc(l)}" ${f.level === l ? "selected" : ""}>${esc(l)}</option>`).join("")}
        </select>
      </div>

      ${
        includeSort
          ? `<div class="filter-group">
              <label for="browse-sort">Sort</label>
              <select id="browse-sort">
                <option value="popular" ${studentState.browseSort === "popular" ? "selected" : ""}>Most borrowed</option>
                <option value="newest" ${studentState.browseSort === "newest" ? "selected" : ""}>New arrivals</option>
                <option value="title" ${studentState.browseSort === "title" ? "selected" : ""}>Title A–Z</option>
              </select>
            </div>`
          : ""
      }

      <div class="filter-group">
        <label for="filter-avail">Availability</label>
        <div class="filter-check-row">
          <label class="avail-toggle">
            <input type="checkbox" id="filter-avail" ${f.availableOnly ? "checked" : ""}>
            <span>Available now</span>
          </label>
          ${
            studentState.query || hasActiveFilters()
              ? `<button type="button" class="btn btn-ghost btn-sm" id="clear-filters-btn">Clear</button>`
              : ""
          }
        </div>
      </div>
    </div>`;
  }

  function renderUnderstoodBar(parsed, resultCount) {
    if (!parsed) return "";
    const deptLabel = parsed.detectedDept || "All departments";
    const levelLabel = parsed.detectedLevel || "Any level";
    const availLabel = parsed.availabilityIntent ? "Available now" : "All copies";

    return `<div class="understood-bar" role="status" aria-live="polite">
      <div class="understood-main">
        <span class="understood-text"><strong>Understood:</strong> ${esc(parsed.understoodText)}</span>
        <div class="understood-chips">
          <span class="intent-chip is-brass">${esc(deptLabel)}</span>
          <span class="intent-chip">${esc(levelLabel)}</span>
          <span class="intent-chip">${esc(availLabel)}</span>
        </div>
      </div>
      <span class="result-count">${resultCount} ${resultCount === 1 ? "match" : "matches"}</span>
    </div>`;
  }

  function bindSearchAndFilterControls(container, routeId) {
    const form = container.querySelector("#student-search-form");
    const input = container.querySelector("#student-search-input");

    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        executeSearch(input.value, routeId);
      });
    }

    container.querySelectorAll(".js-sample-prompt").forEach((btn) => {
      btn.addEventListener("click", () => {
        executeSearch(btn.dataset.prompt, routeId);
      });
    });

    const deptSel = container.querySelector("#filter-dept");
    const subjSel = container.querySelector("#filter-subject");
    const authSel = container.querySelector("#filter-author");
    const lvlSel = container.querySelector("#filter-level");
    const availChk = container.querySelector("#filter-avail");
    const sortSel = container.querySelector("#browse-sort");
    const clearBtn = container.querySelector("#clear-filters-btn");

    if (deptSel) {
      deptSel.addEventListener("change", () => {
        studentState.filters.department = deptSel.value;
        studentState.filters.subject = "All";
        renderActive();
      });
    }
    if (subjSel) {
      subjSel.addEventListener("change", () => {
        studentState.filters.subject = subjSel.value;
        renderActive();
      });
    }
    if (authSel) {
      authSel.addEventListener("change", () => {
        studentState.filters.author = authSel.value;
        renderActive();
      });
    }
    if (lvlSel) {
      lvlSel.addEventListener("change", () => {
        studentState.filters.level = lvlSel.value;
        renderActive();
      });
    }
    if (availChk) {
      availChk.addEventListener("change", () => {
        studentState.filters.availableOnly = availChk.checked;
        renderActive();
      });
    }
    if (sortSel) {
      sortSel.addEventListener("change", () => {
        studentState.browseSort = sortSel.value;
        renderActive();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        studentState.query = "";
        studentState.lastLoggedKey = "";
        studentState.filters = {
          department: "All",
          subject: "All",
          author: "",
          level: "All",
          availableOnly: false
        };
        if (topSearchInput) topSearchInput.value = "";
        renderActive();
      });
    }

    container.querySelectorAll(".js-open-book").forEach((card) => {
      card.addEventListener("click", () => openBookDrawer(card.dataset.bookId));
    });
  }

  function executeSearch(rawQuery, targetRoute) {
    const clean = String(rawQuery || "").trim();
    studentState.query = clean;
    if (topSearchInput) topSearchInput.value = clean;

    const state = Store.getState();
    const { results } = Engine.searchBooks(state.books, clean, studentState.filters);

    if (clean) {
      const logKey = `${clean.toLowerCase()}::${results.length}`;
      if (studentState.lastLoggedKey !== logKey) {
        studentState.lastLoggedKey = logKey;
        Store.recordSearch(clean, results.length);
      }
    }

    if (targetRoute && global.GranthikaShell) {
      global.GranthikaShell.renderCurrentPage();
    } else {
      renderActive();
    }
  }

  function renderActive() {
    if (global.GranthikaShell) {
      global.GranthikaShell.renderCurrentPage();
    }
  }

  // =========================================================================
  // Slide-In Book Detail Drawer (Rack & Shelf Map + Similar Books + Save/Alert)
  // =========================================================================
  function renderDrawerContent(bookId) {
    if (!bookDrawerPanel) return;
    const state = Store.getState();
    const session = Store.getSession();
    const book = Store.getBookById(bookId);
    if (!book) return;

    const inStock = book.availableCopies > 0;
    const isSaved = state.savedBookIds.includes(book.id);
    const roll = session ? session.identifier : "22501A0542";
    const waitingAlert = state.alerts.find(
      (a) => a.bookId === book.id && a.rollNumber === roll && a.status === "Waiting"
    );
    const similar = Engine.getSimilarBooks(book, state.books, 3);

    bookDrawerPanel.innerHTML = `
      <div class="drawer-top-bar">
        <span class="drawer-kicker">BOOK DETAILS · RACK ${esc(book.rack)} · ${esc(book.shelf)}</span>
        <button type="button" class="icon-trigger" id="drawer-close-btn" aria-label="Close book details">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <div class="drawer-hero">
        <div class="drawer-cover" data-dept="${esc(book.department)}">
          <span>${esc(book.department)}</span>
          <span>${esc(book.rack)}</span>
        </div>
        <div>
          <h2 class="drawer-title">${esc(book.title)}</h2>
          <p class="drawer-author">${esc(book.author)}</p>
          <div class="drawer-tags">
            <span class="intent-chip">${esc(book.subject)}</span>
            <span class="intent-chip">${esc(book.level)}</span>
            <span class="avail-badge ${inStock ? "in-stock" : "out-stock"}">
              ${inStock ? `${book.availableCopies} of ${book.totalCopies} available` : `Out of stock (0 of ${book.totalCopies})`}
            </span>
          </div>
        </div>
      </div>

      <p class="drawer-desc">${esc(book.description)}</p>

      <div class="drawer-actions">
        <button type="button" class="btn ${isSaved ? "btn-brass" : "btn-primary"}" id="drawer-save-btn">
          ${isSaved ? "Saved in My Library" : "Save for later"}
        </button>
        ${
          !inStock
            ? `<button type="button" class="btn ${waitingAlert ? "btn-ghost" : "btn-brass"}" id="drawer-notify-btn" ${waitingAlert ? "disabled" : ""}>
                ${waitingAlert ? "Alert active — will notify on return" : "Notify me when it’s back"}
              </button>`
            : ""
        }
      </div>

      <section class="rack-map-box" aria-label="Central Library shelf map">
        <div class="rack-map-head">
          <h3>Central Library Shelf Map</h3>
          <span class="rack-chip">Rack ${esc(book.rack)} · Shelf ${esc(book.shelf)}</span>
        </div>
        <div class="rack-grid" aria-label="Library racks">
          ${RACKS.map(
            (r) => `<div class="rack-bay ${r === book.rack ? "is-target" : ""}">Rack ${esc(r)}</div>`
          ).join("")}
        </div>
        <div class="shelf-row" aria-label="Shelves in target rack">
          ${SHELVES.map(
            (s) => `<div class="shelf-slot ${s === book.shelf ? "is-target" : ""}">Shelf ${esc(s)}</div>`
          ).join("")}
        </div>
      </section>

      <section aria-label="Readers also pick">
        <div class="section-header" style="margin-bottom:0.55rem;">
          <h3 style="margin:0; font-family:var(--font-serif); font-weight:400; font-size:1.3rem;">Readers also pick</h3>
          <span class="result-count">Similar subject &amp; description</span>
        </div>
        <div class="similar-list">
          ${similar
            .map(
              (sim) => `<button type="button" class="similar-btn js-drawer-similar" data-book-id="${esc(sim.id)}">
                <div>
                  <strong>${esc(sim.title)}</strong>
                  <span>${esc(sim.department)} · ${esc(sim.subject)} · ${sim.availableCopies > 0 ? `${sim.availableCopies} available` : "Out of stock"}</span>
                </div>
                <span class="rack-chip">Rack ${esc(sim.rack)}</span>
              </button>`
            )
            .join("")}
        </div>
      </section>
    `;

    const closeBtn = bookDrawerPanel.querySelector("#drawer-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeBookDrawer);
    }

    const saveBtn = bookDrawerPanel.querySelector("#drawer-save-btn");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        Store.toggleSavedBook(book.id);
      });
    }

    const notifyBtn = bookDrawerPanel.querySelector("#drawer-notify-btn");
    if (notifyBtn) {
      notifyBtn.addEventListener("click", () => {
        Store.addAlert(book.id, roll);
      });
    }

    bookDrawerPanel.querySelectorAll(".js-drawer-similar").forEach((btn) => {
      btn.addEventListener("click", () => openBookDrawer(btn.dataset.bookId));
    });
  }

  function openBookDrawer(bookId) {
    if (!bookDrawer) return;
    studentState.openBookId = bookId;
    renderDrawerContent(bookId);
    if (!bookDrawer.open) {
      bookDrawer.showModal();
    }
    bookDrawerPanel.scrollTop = 0;
  }

  function closeBookDrawer() {
    studentState.openBookId = null;
    if (bookDrawer && bookDrawer.open) {
      bookDrawer.close();
    }
  }

  if (bookDrawer) {
    bookDrawer.addEventListener("click", (e) => {
      if (e.target === bookDrawer) {
        closeBookDrawer();
      }
    });
    bookDrawer.addEventListener("close", () => {
      studentState.openBookId = null;
    });
  }

  // =========================================================================
  // Page Renderers
  // =========================================================================
  function renderStudentHome(state, mainEl) {
    const queryActive = Boolean(studentState.query.trim()) || hasActiveFilters();
    const searchOut = queryActive
      ? Engine.searchBooks(state.books, studentState.query, studentState.filters)
      : { parsed: null, results: [] };
    const recommended = Engine.getPersonalizedRecommendations(state, 6);

    mainEl.innerHTML = `
      <section class="search-hero-card" aria-label="Smart library search">
        <form class="smart-search-form" id="student-search-form" role="search">
          <div class="smart-search-input-wrap">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
            <input type="search" id="student-search-input" value="${esc(studentState.query)}" placeholder="Try: I have a DBMS exam in 2 weeks, suggest books" aria-label="Smart book search">
          </div>
          <button type="submit" class="btn btn-primary">Find books</button>
        </form>

        <div class="sample-prompts">
          <span class="sample-label">Try:</span>
          <button type="button" class="prompt-chip js-sample-prompt" data-prompt="I have a DBMS exam in 2 weeks, suggest books">DBMS exam in 2 weeks</button>
          <button type="button" class="prompt-chip js-sample-prompt" data-prompt="python for beginners">python for beginners</button>
          <button type="button" class="prompt-chip js-sample-prompt" data-prompt="machine lerning">machine lerning</button>
          <button type="button" class="prompt-chip js-sample-prompt" data-prompt="rust systems programming">rust systems programming</button>
        </div>

        ${renderUnderstoodBar(searchOut.parsed, searchOut.results.length)}
        ${renderFilterBar(state.books, false)}
      </section>

      ${
        queryActive
          ? `<section aria-label="Search results">
              <div class="section-header" style="margin-bottom:0.85rem;">
                <div>
                  <h2>Matching books</h2>
                  <p>Click any title to inspect its shelf map and similar reads.</p>
                </div>
                <span class="result-count">${searchOut.results.length} found</span>
              </div>
              ${
                searchOut.results.length
                  ? `<div class="book-grid">${searchOut.results.map(renderBookCard).join("")}</div>`
                  : `<div class="empty-state">
                      <h3>No matching books on the shelf yet</h3>
                      <p>We searched all ${state.books.length} Central Library titles and logged “${esc(studentState.query || "your filter")}” in Demand Insights so librarians can review it for purchase.</p>
                      <button type="button" class="btn btn-ghost" id="empty-reset-btn">Show all recommendations</button>
                    </div>`
              }
            </section>`
          : ""
      }

      <section aria-label="Recommended for you">
        <div class="section-header" style="margin-bottom:0.85rem;">
          <div>
            <h2>Recommended for you</h2>
            <p>Based on your department, semester and recent searches</p>
          </div>
        </div>
        <div class="book-grid">
          ${recommended.map(renderBookCard).join("")}
        </div>
      </section>
    `;

    bindSearchAndFilterControls(mainEl, "home");

    const emptyReset = mainEl.querySelector("#empty-reset-btn");
    if (emptyReset) {
      emptyReset.addEventListener("click", () => {
        studentState.query = "";
        studentState.lastLoggedKey = "";
        studentState.filters = {
          department: "All",
          subject: "All",
          author: "",
          level: "All",
          availableOnly: false
        };
        if (topSearchInput) topSearchInput.value = "";
        renderActive();
      });
    }
  }

  function renderBrowseBooks(state, mainEl) {
    const out = Engine.searchBooks(state.books, studentState.query, studentState.filters);
    let list = out.results.slice();

    if (!studentState.query.trim()) {
      if (studentState.browseSort === "popular") {
        list.sort((a, b) => (b.borrowCount || 0) - (a.borrowCount || 0));
      } else if (studentState.browseSort === "newest") {
        list.sort((a, b) => String(b.dateAdded).localeCompare(String(a.dateAdded)));
      } else if (studentState.browseSort === "title") {
        list.sort((a, b) => a.title.localeCompare(b.title));
      }
    }

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Browse Books</h1>
          <p>Explore all ${state.books.length} Central Library titles across Racks 1 through 5-B and REF-1.</p>
        </div>
        <span class="result-count">Showing ${list.length} of ${state.books.length}</span>
      </div>

      <section class="search-hero-card">
        <form class="smart-search-form" id="student-search-form" role="search">
          <div class="smart-search-input-wrap">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.3-4.3"/>
            </svg>
            <input type="search" id="student-search-input" value="${esc(studentState.query)}" placeholder="Filter catalogue by keyword, author, or typo-tolerant topic..." aria-label="Search browse catalogue">
          </div>
          <button type="submit" class="btn btn-primary">Search</button>
        </form>
        ${renderUnderstoodBar(out.parsed, list.length)}
        ${renderFilterBar(state.books, true)}
      </section>

      ${
        list.length
          ? `<section class="book-grid">${list.map(renderBookCard).join("")}</section>`
          : `<div class="empty-state">
              <h3>No books match those filters</h3>
              <p>Try clearing one of the department, subject, or availability filters.</p>
            </div>`
      }
    `;

    bindSearchAndFilterControls(mainEl, "browse");
  }

  function renderMyLibrary(state, mainEl) {
    const savedBooks = state.savedBookIds
      .map((id) => Store.getBookById(id))
      .filter(Boolean);

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>My Library</h1>
          <p>Saved books for quick shelf lookup and your recent searches.</p>
        </div>
      </div>

      <div class="two-col-stack">
        <section class="surface-card" aria-label="Saved wishlist">
          <div class="section-header" style="margin-bottom:0.9rem;">
            <div>
              <h2>Saved wishlist</h2>
              <p>${savedBooks.length} ${savedBooks.length === 1 ? "book" : "books"} saved</p>
            </div>
          </div>
          ${
            savedBooks.length
              ? `<div class="book-grid">${savedBooks.map(renderBookCard).join("")}</div>`
              : `<p style="margin:0; color:var(--text-secondary);">No saved books yet. Open any book card and click “Save for later”.</p>`
          }
        </section>

        <section class="surface-card" aria-label="Search history">
          <div class="section-header" style="margin-bottom:0.9rem;">
            <div>
              <h2>Search history</h2>
              <p>Click any past search to run it again.</p>
            </div>
            ${
              state.searchHistory.length
                ? `<button type="button" class="btn btn-ghost btn-sm" id="clear-history-btn">Clear history</button>`
                : ""
            }
          </div>
          ${
            state.searchHistory.length
              ? `<ul class="history-list">
                  ${state.searchHistory
                    .map(
                      (h) => `<li class="history-row">
                        <div>
                          <div class="history-query">${esc(h.query)}</div>
                          <div class="history-meta">${esc(String(h.timestamp).slice(0, 10))} · ${Number(h.resultCount) || 0} matches</div>
                        </div>
                        <button type="button" class="btn btn-ghost btn-sm js-rerun-history" data-query="${esc(h.query)}">Search again</button>
                      </li>`
                    )
                    .join("")}
                </ul>`
              : `<p style="margin:0; color:var(--text-secondary);">Search history is empty.</p>`
          }
        </section>
      </div>
    `;

    mainEl.querySelectorAll(".js-open-book").forEach((card) => {
      card.addEventListener("click", () => openBookDrawer(card.dataset.bookId));
    });

    mainEl.querySelectorAll(".js-rerun-history").forEach((btn) => {
      btn.addEventListener("click", () => {
        studentState.query = btn.dataset.query;
        if (topSearchInput) topSearchInput.value = btn.dataset.query;
        if (global.GranthikaShell) {
          global.GranthikaShell.navigateTo("home");
        }
      });
    });

    const clearHistoryBtn = mainEl.querySelector("#clear-history-btn");
    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener("click", () => {
        Store.clearSearchHistory();
      });
    }
  }

  function renderStudentAlerts(state, session, mainEl) {
    const myAlerts = state.alerts.filter((a) => !session || a.rollNumber === session.identifier);

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Alerts</h1>
          <p>Notify-me requests for out-of-stock titles. Returned books also trigger a bell notification.</p>
        </div>
      </div>

      <section class="surface-card">
        ${
          myAlerts.length
            ? `<ul class="history-list">
                ${myAlerts
                  .map((al) => {
                    const book = Store.getBookById(al.bookId);
                    const isReturned = al.status === "Returned";
                    return `<li class="history-row">
                      <div>
                        <div class="history-query">${esc(al.bookTitle)}</div>
                        <div class="history-meta">
                          Requested ${esc(al.createdAt)}${book ? ` · Rack ${esc(book.rack)} · ${esc(book.shelf)}` : ""}
                        </div>
                      </div>
                      <div style="display:flex; align-items:center; gap:0.5rem;">
                        <span class="avail-badge ${isReturned ? "in-stock" : "out-stock"}">${esc(al.status)}</span>
                        ${
                          book
                            ? `<button type="button" class="btn btn-ghost btn-sm js-open-book" data-book-id="${esc(book.id)}">View shelf</button>`
                            : ""
                        }
                      </div>
                    </li>`;
                  })
                  .join("")}
              </ul>`
            : `<p style="margin:0; color:var(--text-secondary);">No alerts requested yet. Click “Notify me when it’s back” on any out-of-stock book.</p>`
        }
      </section>
    `;

    mainEl.querySelectorAll(".js-open-book").forEach((btn) => {
      btn.addEventListener("click", () => openBookDrawer(btn.dataset.bookId));
    });
  }

  // Register Student Pages & Top Bar Search Hook
  const existingPages = global.GranthikaPages || {};
  global.GranthikaPages = {
    render(route, session, mainEl) {
      if (session.role !== "student") {
        return existingPages.render ? existingPages.render(route, session, mainEl) : false;
      }

      const state = Store.getState();

      if (route === "home") {
        renderStudentHome(state, mainEl);
        return true;
      }
      if (route === "browse") {
        renderBrowseBooks(state, mainEl);
        return true;
      }
      if (route === "my-library") {
        renderMyLibrary(state, mainEl);
        return true;
      }
      if (route === "alerts") {
        renderStudentAlerts(state, session, mainEl);
        return true;
      }

      // Allow Phase 3 (Syllabus) to hook in cleanly once loaded
      if (existingPages.render) {
        return existingPages.render(route, session, mainEl);
      }
      return false;
    },
    openBookDrawer
  };

  global.GranthikaSearch = {
    runFromTopBar(query) {
      const session = Store.getSession();
      if (!session || session.role !== "student") return;
      const targetRoute = global.GranthikaShell ? undefined : "home";
      studentState.query = String(query || "").trim();
      const state = Store.getState();
      const { results } = Engine.searchBooks(state.books, studentState.query, studentState.filters);
      if (studentState.query) {
        const logKey = `${studentState.query.toLowerCase()}::${results.length}`;
        if (studentState.lastLoggedKey !== logKey) {
          studentState.lastLoggedKey = logKey;
          Store.recordSearch(studentState.query, results.length);
        }
      }
      if (global.GranthikaShell) {
        global.GranthikaShell.navigateTo("home");
      } else {
        void targetRoute;
      }
    }
  };

  Store.subscribe(() => {
    if (studentState.openBookId && bookDrawer && bookDrawer.open) {
      renderDrawerContent(studentState.openBookId);
    }
  });
})(window);
```

---
## FILE: js/phase3.js

```js
/* ==========================================================================
   Granthika — Phase 3: Ask Granthika (Gemini + Offline Fallback),
   Web Speech Voice Search, JNTUK Syllabus Mode & Enhanced Alerts
   ========================================================================== */
(function (global) {
  "use strict";

  // Paste your Gemini API key here to enable live Gemini answers;
  // when empty or offline, Ask Granthika falls back cleanly to local smart search.
  const GEMINI_API_KEY = "";
  const GEMINI_MODEL = "gemini-2.5-flash";

  const Store = global.GranthikaStore;
  const Engine = global.GranthikaSearchEngine;
  if (!Store || !Engine) return;

  // JNTUK Subject Mapping: Department -> Semester -> Subjects -> Core & Reference book IDs
  const JNTUK_SYLLABUS = {
    CSE: {
      "1-2": [
        { name: "Programming for Problem Solving (Python)", code: "R23-CS1201", core: ["bk-011"], ref: ["bk-012", "bk-062"] },
        { name: "Engineering Mathematics II", code: "R23-MA1202", core: ["bk-057"], ref: ["bk-063"] }
      ],
      "2-1": [
        { name: "Data Structures", code: "R23-CS2101", core: ["bk-005"], ref: ["bk-004", "bk-061"] },
        { name: "Digital Logic & Computer Organization", code: "R23-CS2102", core: ["bk-019"], ref: ["bk-015"] }
      ],
      "2-2": [
        { name: "Operating Systems", code: "R23-CS2201", core: ["bk-006"], ref: ["bk-015"] },
        { name: "Database Management Systems", code: "R23-CS2202", core: ["bk-001"], ref: ["bk-002", "bk-003"] }
      ],
      "3-1": [
        { name: "Design and Analysis of Algorithms", code: "R23-CS3101", core: ["bk-004"], ref: ["bk-005", "bk-059"] },
        { name: "Computer Networks", code: "R23-CS3102", core: ["bk-007"], ref: ["bk-059"] },
        { name: "Artificial Intelligence", code: "R23-CS3103", core: ["bk-010"], ref: ["bk-008"] }
      ],
      "3-2": [
        { name: "Compiler Design", code: "R23-CS3201", core: ["bk-013"], ref: ["bk-059"] },
        { name: "Software Engineering", code: "R23-CS3202", core: ["bk-014"], ref: ["bk-064"] }
      ],
      "4-1": [
        { name: "Machine Learning", code: "R23-CS4101", core: ["bk-008"], ref: ["bk-009", "bk-016"] },
        { name: "Deep Learning", code: "R23-CS4102", core: ["bk-016"], ref: ["bk-008", "bk-009"] }
      ]
    },
    ECE: {
      "2-1": [
        { name: "Signals and Systems", code: "R23-EC2101", core: ["bk-018"], ref: ["bk-022"] },
        { name: "Electronic Devices and Circuits", code: "R23-EC2102", core: ["bk-025"], ref: ["bk-017"] }
      ],
      "2-2": [
        { name: "Digital IC & Logic Design", code: "R23-EC2201", core: ["bk-019"], ref: ["bk-021"] },
        { name: "Analog Circuits", code: "R23-EC2202", core: ["bk-017"], ref: ["bk-025"] }
      ],
      "3-1": [
        { name: "Analog and Digital Communications", code: "R23-EC3101", core: ["bk-020"], ref: ["bk-027", "bk-060"] },
        { name: "Electromagnetic Waves & Transmission Lines", code: "R23-EC3102", core: ["bk-024"], ref: ["bk-027"] }
      ],
      "3-2": [
        { name: "Microcontrollers and Embedded Systems", code: "R23-EC3201", core: ["bk-023"], ref: ["bk-026"] },
        { name: "Digital Signal Processing", code: "R23-EC3202", core: ["bk-022"], ref: ["bk-018", "bk-060"] }
      ],
      "4-1": [
        { name: "VLSI Design", code: "R23-EC4101", core: ["bk-021"], ref: ["bk-019", "bk-060"] }
      ]
    },
    EEE: {
      "2-1": [
        { name: "Electrical Circuit Analysis", code: "R23-EE2101", core: ["bk-032"], ref: ["bk-057"] }
      ],
      "2-2": [
        { name: "Electrical Machines", code: "R23-EE2201", core: ["bk-030"], ref: ["bk-034"] },
        { name: "Control Systems", code: "R23-EE2202", core: ["bk-029"], ref: ["bk-036"] }
      ],
      "3-1": [
        { name: "Power Electronics", code: "R23-EE3101", core: ["bk-031"], ref: ["bk-030"] },
        { name: "Electrical Measurements & Instrumentation", code: "R23-EE3102", core: ["bk-034"], ref: ["bk-032"] }
      ],
      "3-2": [
        { name: "Power System Analysis", code: "R23-EE3201", core: ["bk-028"], ref: ["bk-033"] }
      ],
      "4-1": [
        { name: "Switchgear and Protection", code: "R23-EE4101", core: ["bk-035"], ref: ["bk-028"] },
        { name: "Smart Grids and Microgrids", code: "R23-EE4102", core: ["bk-037"], ref: ["bk-028", "bk-033"] }
      ]
    },
    MECH: {
      "2-1": [
        { name: "Engineering Thermodynamics", code: "R23-ME2101", core: ["bk-038"], ref: ["bk-046"] },
        { name: "Strength of Materials", code: "R23-ME2102", core: ["bk-040"], ref: ["bk-042"] }
      ],
      "2-2": [
        { name: "Fluid Mechanics and Hydraulic Machines", code: "R23-ME2201", core: ["bk-039"], ref: ["bk-038"] },
        { name: "Kinematics & Theory of Machines", code: "R23-ME2202", core: ["bk-041"], ref: ["bk-042"] }
      ],
      "3-1": [
        { name: "Heat and Mass Transfer", code: "R23-ME3101", core: ["bk-043"], ref: ["bk-038"] },
        { name: "Design of Machine Elements", code: "R23-ME3102", core: ["bk-042"], ref: ["bk-040"] }
      ],
      "3-2": [
        { name: "Manufacturing Technology", code: "R23-ME3201", core: ["bk-044"], ref: ["bk-047"] },
        { name: "Internal Combustion Engines", code: "R23-ME3202", core: ["bk-046"], ref: ["bk-038"] }
      ],
      "4-1": [
        { name: "CAD/CAM & Additive Manufacturing", code: "R23-ME4101", core: ["bk-045"], ref: ["bk-047", "bk-044"] }
      ]
    },
    CIVIL: {
      "2-1": [
        { name: "Surveying", code: "R23-CE2101", core: ["bk-051"], ref: ["bk-055"] },
        { name: "Concrete Technology", code: "R23-CE2102", core: ["bk-055"], ref: ["bk-049"] }
      ],
      "2-2": [
        { name: "Structural Analysis", code: "R23-CE2201", core: ["bk-048"], ref: ["bk-054"] },
        { name: "Hydraulics and Fluid Mechanics", code: "R23-CE2202", core: ["bk-039"], ref: ["bk-052"] }
      ],
      "3-1": [
        { name: "Design of Reinforced Concrete (RCC)", code: "R23-CE3101", core: ["bk-049"], ref: ["bk-055"] },
        { name: "Geotechnical Engineering", code: "R23-CE3102", core: ["bk-050"], ref: ["bk-048"] }
      ],
      "3-2": [
        { name: "Design of Steel Structures", code: "R23-CE3201", core: ["bk-054"], ref: ["bk-048"] },
        { name: "Environmental Engineering", code: "R23-CE3202", core: ["bk-052"], ref: ["bk-039"] }
      ],
      "4-1": [
        { name: "Highway & Transportation Engineering", code: "R23-CE4101", core: ["bk-053"], ref: ["bk-056"] }
      ]
    }
  };

  const syllabusState = {
    department: "CSE",
    semester: "2-2",
    subjectIndex: 1 // Default to DBMS so judges see Rack 3 instantly
  };

  const chatMessages = [
    {
      role: "assistant",
      text: "Ask me about any Central Library subject, exam preparation plan, rack location, or live copy availability.",
      books: []
    }
  ];
  let isAsking = false;
  let toastTimer = null;

  const askDrawer = document.getElementById("ask-drawer");
  const askDrawerPanel = document.getElementById("ask-drawer-panel");
  const voiceToast = document.getElementById("voice-toast");
  const topMicBtn = document.getElementById("top-mic-btn");
  const topSearchInput = document.getElementById("top-search-input");

  function esc(str) {
    return global.GranthikaShell ? global.GranthikaShell.escapeHTML(str) : String(str ?? "");
  }

  function showToast(msg, durationMs) {
    if (!voiceToast) return;
    voiceToast.textContent = msg;
    voiceToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      voiceToast.hidden = true;
    }, durationMs || 4200);
  }

  // =========================================================================
  // Ask Granthika (Gemini API + Local Smart Search Fallback)
  // =========================================================================
  function buildLocalFallbackReply(question) {
    const state = Store.getState();
    const { parsed, results } = Engine.searchBooks(state.books, question, {});
    const topBooks = results.slice(0, 4);

    if (!topBooks.length) {
      Store.recordSearch(question, 0);
      return {
        text: `I couldn’t find an exact match for “${question}” in the current 64-book Central Library catalogue. I logged this topic under Demand Insights so librarians can review it for purchase.`,
        books: []
      };
    }

    const avail = topBooks.filter((b) => b.availableCopies > 0);
    const lead = topBooks[0];
    const intentNote = parsed && parsed.understoodText ? `Based on ${parsed.understoodText}, ` : "";

    let text = `${intentNote}I found ${results.length} matching ${results.length === 1 ? "title" : "titles"}. `;
    if (avail.length) {
      text += `${avail[0].title} is on the shelf right now (${avail[0].availableCopies} available at Rack ${avail[0].rack}, Shelf ${avail[0].shelf}).`;
    } else {
      text += `${lead.title} at Rack ${lead.rack}, Shelf ${lead.shelf} is currently checked out — click it below to set a return alert.`;
    }

    return { text, books: topBooks };
  }

  async function askGeminiOrFallback(question) {
    const state = Store.getState();
    const localResult = Engine.searchBooks(state.books, question, {});
    const candidateBooks = (localResult.results.length ? localResult.results : state.books.slice(0, 8)).slice(0, 8);

    if (!GEMINI_API_KEY) {
      return buildLocalFallbackReply(question);
    }

    const catalogContext = candidateBooks
      .map(
        (b) =>
          `- [${b.id}] "${b.title}" by ${b.author} | Dept: ${b.department} | Subject: ${b.subject} | Rack ${b.rack}, Shelf ${b.shelf} | Available: ${b.availableCopies}/${b.totalCopies}`
      )
      .join("\n");

    const prompt = `You are Granthika, the Central Library smart assistant. Answer concisely in 2-4 sentences using ONLY the books listed below. Mention exact Rack and Shelf locations and availability. Never invent book titles or personal names.\n\nCatalogue matches:\n${catalogContext}\n\nStudent question: ${question}`;

    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
      const resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.3, maxOutputTokens: 220 }
        })
      });

      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const data = await resp.json();
      const text =
        data &&
        data.candidates &&
        data.candidates[0] &&
        data.candidates[0].content &&
        data.candidates[0].content.parts &&
        data.candidates[0].content.parts[0] &&
        data.candidates[0].content.parts[0].text;

      if (!text) {
        throw new Error("Empty Gemini response");
      }

      return {
        text: text.trim(),
        books: localResult.results.slice(0, 4)
      };
    } catch (_) {
      return buildLocalFallbackReply(question);
    }
  }

  function renderAskDrawer() {
    if (!askDrawerPanel) return;
    const modeLabel = GEMINI_API_KEY ? "Gemini connected" : "Local smart search";

    askDrawerPanel.innerHTML = `
      <div class="drawer-top-bar">
        <div style="display:flex; align-items:center; gap:0.55rem;">
          <span class="drawer-kicker">ASK GRANTHIKA</span>
          <span class="ask-status-pill">${modeLabel}</span>
        </div>
        <button type="button" class="icon-trigger" id="ask-close-btn" aria-label="Close Ask Granthika">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <div class="sample-prompts">
        <button type="button" class="prompt-chip js-ask-prompt" data-q="Which DBMS book is available right now?">Available DBMS book?</button>
        <button type="button" class="prompt-chip js-ask-prompt" data-q="Suggest GATE CSE preparation books">GATE CSE prep</button>
        <button type="button" class="prompt-chip js-ask-prompt" data-q="Where is Hands-On Machine Learning?">Find ML book</button>
      </div>

      <div class="ask-thread" id="ask-thread">
        ${chatMessages
          .map((m) => {
            const citations =
              m.books && m.books.length
                ? `<div class="chat-citations">
                    ${m.books
                      .map(
                        (b) => `<button type="button" class="similar-btn js-ask-cite" data-book-id="${esc(b.id)}">
                          <div>
                            <strong>${esc(b.title)}</strong>
                            <span>${esc(b.department)} · ${b.availableCopies > 0 ? `${b.availableCopies} available` : "Out of stock"}</span>
                          </div>
                          <span class="rack-chip">Rack ${esc(b.rack)} · ${esc(b.shelf)}</span>
                        </button>`
                      )
                      .join("")}
                  </div>`
                : "";
            return `<div class="chat-msg ${m.role === "user" ? "is-user" : "is-assistant"}">
              <div class="chat-bubble">${esc(m.text)}</div>
              ${citations}
            </div>`;
          })
          .join("")}
        ${isAsking ? `<div class="chat-msg is-assistant"><div class="chat-bubble">Checking Central Library shelves…</div></div>` : ""}
      </div>

      <form class="ask-composer" id="ask-composer-form">
        <input type="text" id="ask-input" placeholder="Ask about a topic, exam, or shelf..." aria-label="Ask Granthika a question" ${isAsking ? "disabled" : ""}>
        <button type="submit" class="btn btn-primary" ${isAsking ? "disabled" : ""}>Ask</button>
      </form>
    `;

    const closeBtn = askDrawerPanel.querySelector("#ask-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeAskDrawer);
    }

    askDrawerPanel.querySelectorAll(".js-ask-prompt").forEach((btn) => {
      btn.addEventListener("click", () => handleAskSubmit(btn.dataset.q));
    });

    askDrawerPanel.querySelectorAll(".js-ask-cite").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bookId = btn.dataset.bookId;
        closeAskDrawer();
        if (global.GranthikaPages && global.GranthikaPages.openBookDrawer) {
          global.GranthikaPages.openBookDrawer(bookId);
        }
      });
    });

    const form = askDrawerPanel.querySelector("#ask-composer-form");
    const input = askDrawerPanel.querySelector("#ask-input");
    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        handleAskSubmit(input.value);
      });
    }

    const thread = askDrawerPanel.querySelector("#ask-thread");
    if (thread) {
      thread.scrollTop = thread.scrollHeight;
    }
  }

  async function handleAskSubmit(rawText) {
    const question = String(rawText || "").trim();
    if (!question || isAsking) return;

    chatMessages.push({ role: "user", text: question, books: [] });
    isAsking = true;
    renderAskDrawer();

    const reply = await askGeminiOrFallback(question);
    chatMessages.push({
      role: "assistant",
      text: reply.text,
      books: reply.books || []
    });
    isAsking = false;
    renderAskDrawer();

    const input = askDrawerPanel && askDrawerPanel.querySelector("#ask-input");
    if (input) input.focus();
  }

  function openAskDrawer() {
    if (!askDrawer) return;
    renderAskDrawer();
    if (!askDrawer.open) {
      askDrawer.showModal();
    }
    const input = askDrawerPanel && askDrawerPanel.querySelector("#ask-input");
    if (input) input.focus();
  }

  function closeAskDrawer() {
    if (askDrawer && askDrawer.open) {
      askDrawer.close();
    }
  }

  if (askDrawer) {
    askDrawer.addEventListener("click", (e) => {
      if (e.target === askDrawer) {
        closeAskDrawer();
      }
    });
  }

  // =========================================================================
  // Voice Search (Web Speech API + Graceful Unsupported Fallback)
  // =========================================================================
  let recognition = null;
  let isListening = false;

  function startVoiceSearch() {
    const SpeechRec = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast("Voice search is not supported in this browser — type your topic in the search bar or use Ask Granthika.", 5000);
      if (topSearchInput) topSearchInput.focus();
      return;
    }

    if (isListening && recognition) {
      recognition.stop();
      return;
    }

    try {
      recognition = new SpeechRec();
      recognition.lang = "en-IN";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      isListening = true;
      if (topMicBtn) topMicBtn.classList.add("is-listening");
      showToast("Listening… speak a book title, subject, or exam question.", 8000);

      recognition.onresult = (event) => {
        const transcript =
          event.results && event.results[0] && event.results[0][0]
            ? event.results[0][0].transcript
            : "";
        if (transcript) {
          if (topSearchInput) topSearchInput.value = transcript;
          showToast(`Heard: "${transcript}"`, 3000);
          if (global.GranthikaSearch && global.GranthikaSearch.runFromTopBar) {
            global.GranthikaSearch.runFromTopBar(transcript);
          }
        }
      };

      recognition.onerror = () => {
        showToast("Could not capture audio — check microphone permission or type your search.", 4500);
      };

      recognition.onend = () => {
        isListening = false;
        if (topMicBtn) topMicBtn.classList.remove("is-listening");
      };

      recognition.start();
    } catch (_) {
      isListening = false;
      if (topMicBtn) topMicBtn.classList.remove("is-listening");
      showToast("Voice search could not start in this browser — type your query above.", 4500);
    }
  }

  // =========================================================================
  // JNTUK Syllabus Mode Renderer
  // =========================================================================
  function renderSyllabusBook(book) {
    if (!book) return "";
    const inStock = book.availableCopies > 0;
    return `<button type="button" class="book-card is-clickable js-open-book" data-book-id="${esc(book.id)}">
      <div class="book-card-top">
        <div class="book-cover" data-dept="${esc(book.department)}">
          <span>${esc(book.department)}</span>
          <span>${esc(book.rack)}</span>
        </div>
        <div>
          <h3 class="book-title">${esc(book.title)}</h3>
          <p class="book-author">${esc(book.author)}</p>
        </div>
      </div>
      <div class="book-meta-row">
        <span class="rack-chip">Rack ${esc(book.rack)} · ${esc(book.shelf)}</span>
        <span class="avail-badge ${inStock ? "in-stock" : "out-stock"}">
          ${inStock ? `${book.availableCopies} available` : "Out of stock"}
        </span>
      </div>
    </button>`;
  }

  function renderSyllabusPage(mainEl) {
    const depts = Object.keys(JNTUK_SYLLABUS);
    if (!JNTUK_SYLLABUS[syllabusState.department]) {
      syllabusState.department = depts[0];
    }
    const semesters = Object.keys(JNTUK_SYLLABUS[syllabusState.department]);
    if (!semesters.includes(syllabusState.semester)) {
      syllabusState.semester = semesters[0];
    }
    const subjects = JNTUK_SYLLABUS[syllabusState.department][syllabusState.semester] || [];
    if (syllabusState.subjectIndex >= subjects.length) {
      syllabusState.subjectIndex = 0;
    }
    const activeSubject = subjects[syllabusState.subjectIndex];

    const coreBooks = (activeSubject ? activeSubject.core : [])
      .map((id) => Store.getBookById(id))
      .filter(Boolean);
    const refBooks = (activeSubject ? activeSubject.ref : [])
      .map((id) => Store.getBookById(id))
      .filter(Boolean);

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Syllabus Mode</h1>
          <p>Pick your department, semester, and JNTUK subject to locate Core Textbooks and Reference shelves.</p>
        </div>
        ${activeSubject ? `<span class="rack-chip">${esc(activeSubject.code)}</span>` : ""}
      </div>

      <section class="surface-card">
        <div class="syllabus-controls">
          <div class="filter-group">
            <label for="syl-dept">Department</label>
            <select id="syl-dept">
              ${depts.map((d) => `<option value="${esc(d)}" ${syllabusState.department === d ? "selected" : ""}>${esc(d)}</option>`).join("")}
            </select>
          </div>
          <div class="filter-group">
            <label for="syl-sem">Semester</label>
            <select id="syl-sem">
              ${semesters.map((s) => `<option value="${esc(s)}" ${syllabusState.semester === s ? "selected" : ""}>Semester ${esc(s)}</option>`).join("")}
            </select>
          </div>
          <div class="filter-group">
            <label for="syl-subj">JNTUK Subject</label>
            <select id="syl-subj">
              ${subjects.map((sub, idx) => `<option value="${idx}" ${syllabusState.subjectIndex === idx ? "selected" : ""}>${esc(sub.name)} (${esc(sub.code)})</option>`).join("")}
            </select>
          </div>
        </div>
      </section>

      <div class="syllabus-split">
        <section class="syllabus-column is-core" aria-label="Core textbooks">
          <div class="syllabus-col-head">
            <h2>Core Textbook</h2>
            <span class="syllabus-tag">${coreBooks.length} mapped</span>
          </div>
          ${coreBooks.map(renderSyllabusBook).join("")}
        </section>

        <section class="syllabus-column is-ref" aria-label="Reference books">
          <div class="syllabus-col-head">
            <h2>Reference Books</h2>
            <span class="syllabus-tag">${refBooks.length} mapped</span>
          </div>
          ${refBooks.map(renderSyllabusBook).join("")}
        </section>
      </div>
    `;

    const deptSel = mainEl.querySelector("#syl-dept");
    const semSel = mainEl.querySelector("#syl-sem");
    const subjSel = mainEl.querySelector("#syl-subj");

    if (deptSel) {
      deptSel.addEventListener("change", () => {
        syllabusState.department = deptSel.value;
        syllabusState.semester = Object.keys(JNTUK_SYLLABUS[syllabusState.department])[0];
        syllabusState.subjectIndex = 0;
        renderSyllabusPage(mainEl);
      });
    }
    if (semSel) {
      semSel.addEventListener("change", () => {
        syllabusState.semester = semSel.value;
        syllabusState.subjectIndex = 0;
        renderSyllabusPage(mainEl);
      });
    }
    if (subjSel) {
      subjSel.addEventListener("change", () => {
        syllabusState.subjectIndex = Number(subjSel.value) || 0;
        renderSyllabusPage(mainEl);
      });
    }

    mainEl.querySelectorAll(".js-open-book").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (global.GranthikaPages && global.GranthikaPages.openBookDrawer) {
          global.GranthikaPages.openBookDrawer(btn.dataset.bookId);
        }
      });
    });
  }

  // =========================================================================
  // Enhanced Student Alerts Page (Ready on Shelf vs Waiting + Remove)
  // =========================================================================
  function renderEnhancedAlerts(state, session, mainEl) {
    const myAlerts = state.alerts.filter((a) => !session || a.rollNumber === session.identifier);
    const returned = myAlerts.filter((a) => a.status === "Returned");
    const waiting = myAlerts.filter((a) => a.status === "Waiting");

    const renderAlertRow = (al, isReturned) => {
      const book = Store.getBookById(al.bookId);
      return `<li class="history-row">
        <div>
          <div class="history-query">${esc(al.bookTitle)}</div>
          <div class="history-meta">
            ${isReturned ? `Returned ${esc(al.resolvedAt || "recently")}` : `Requested ${esc(al.createdAt)}`}
            ${book ? ` · Rack ${esc(book.rack)} · Shelf ${esc(book.shelf)}` : ""}
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.5rem;">
          <span class="avail-badge ${isReturned ? "in-stock" : "out-stock"}">${isReturned ? "Back on shelf" : "Waiting"}</span>
          ${book ? `<button type="button" class="btn btn-ghost btn-sm js-open-book" data-book-id="${esc(book.id)}">Shelf map</button>` : ""}
          <button type="button" class="btn btn-ghost btn-sm js-remove-alert" data-alert-id="${esc(al.id)}">Remove</button>
        </div>
      </li>`;
    };

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Alerts</h1>
          <p>Notify-me alerts update automatically when the librarian checks in a returned copy.</p>
        </div>
      </div>

      <div class="two-col-stack">
        <section class="surface-card" aria-label="Ready on shelf">
          <h2 class="alert-section-title">Back on shelf (${returned.length})</h2>
          ${
            returned.length
              ? `<ul class="history-list">${returned.map((a) => renderAlertRow(a, true)).join("")}</ul>`
              : `<p style="margin:0; color:var(--text-secondary);">No returned-book alerts right now.</p>`
          }
        </section>

        <section class="surface-card" aria-label="Waiting for return">
          <h2 class="alert-section-title">Waiting for return (${waiting.length})</h2>
          ${
            waiting.length
              ? `<ul class="history-list">${waiting.map((a) => renderAlertRow(a, false)).join("")}</ul>`
              : `<p style="margin:0; color:var(--text-secondary);">No active waitlist requests. Open any out-of-stock book and click “Notify me when it’s back”.</p>`
          }
        </section>
      </div>
    `;

    mainEl.querySelectorAll(".js-open-book").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (global.GranthikaPages && global.GranthikaPages.openBookDrawer) {
          global.GranthikaPages.openBookDrawer(btn.dataset.bookId);
        }
      });
    });

    mainEl.querySelectorAll(".js-remove-alert").forEach((btn) => {
      btn.addEventListener("click", () => {
        Store.removeAlert(btn.dataset.alertId);
      });
    });
  }

  // Chain into GranthikaPages & Export Assistant / Voice hooks
  const prevPages = global.GranthikaPages || {};
  global.GranthikaPages = Object.assign({}, prevPages, {
    render(route, session, mainEl) {
      if (session.role === "student") {
        if (route === "syllabus") {
          renderSyllabusPage(mainEl);
          return true;
        }
        if (route === "alerts") {
          renderEnhancedAlerts(Store.getState(), session, mainEl);
          return true;
        }
      }
      return prevPages.render ? prevPages.render(route, session, mainEl) : false;
    }
  });

  global.GranthikaAssistant = {
    open: openAskDrawer,
    close: closeAskDrawer
  };

  global.GranthikaVoice = {
    start: startVoiceSearch
  };
})(window);
```

---
## FILE: js/librarian.js

```js
/* ==========================================================================
   Granthika — Phase 4: Librarian Pages & Live Student-Librarian Sync
   Overview, Catalogue Manager, Issue & Return, Purchase List,
   Demand Insights, and Waiting-Alerts per Unavailable Book.
   ========================================================================== */
(function (global) {
  "use strict";

  const Store = global.GranthikaStore;
  if (!Store) return;

  const DEPARTMENTS = ["CSE", "ECE", "EEE", "MECH", "CIVIL", "General"];
  const LEVELS = ["Beginner", "Core", "Intermediate", "Advanced", "Reference", "Exam Prep"];
  const RACKS = ["1", "2", "3", "4-A", "4-B", "5-A", "5-B", "REF-1"];
  const SHELVES = ["S1", "S2", "S3", "S4"];

  const libState = {
    catalogueQuery: "",
    catalogueDept: "All",
    statusNotice: "",
    editingBookId: null
  };

  const bookFormDialog = document.getElementById("book-form-dialog");
  const bookFormPanel = document.getElementById("book-form-panel");

  function esc(str) {
    return global.GranthikaShell ? global.GranthikaShell.escapeHTML(str) : String(str ?? "");
  }

  function refresh() {
    if (global.GranthikaShell) {
      global.GranthikaShell.renderCurrentPage();
    }
  }

  // =========================================================================
  // 1. Overview (4 KPI Cards + Bar Lists for Most Searched & Most Borrowed)
  // =========================================================================
  function renderOverview(state, mainEl) {
    const outOfStock = state.books.filter((b) => b.availableCopies === 0).length;
    const waitingCount = state.alerts.filter((a) => a.status === "Waiting").length;
    const mostBorrowed = Store.getMostBorrowed(5);
    const maxBorrow = Math.max(1, ...mostBorrowed.map((b) => b.borrowCount || 0));

    // Merge seeded topTopics with live student searches for a responsive bar list
    const topicMap = new Map();
    (state.topTopics || []).forEach((t) => {
      topicMap.set(t.topic, Number(t.count) || 0);
    });
    const sortedTopics = Array.from(topicMap.entries())
      .map(([topic, count]) => ({ topic, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    const maxTopic = Math.max(1, ...sortedTopics.map((t) => t.count));

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Library Overview</h1>
          <p>Live circulation, shelf availability, and unmet student demand across Central Library.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="ov-go-issue">Issue / Return Book</button>
      </div>

      <section class="kpi-grid" aria-label="Library metrics">
        <div class="kpi-card">
          <div class="kpi-label">Searches this week</div>
          <p class="kpi-value">${Number(state.weeklySearchCount) || 0}</p>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Titles fully checked out</div>
          <p class="kpi-value">${outOfStock}</p>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Students waiting for returns</div>
          <p class="kpi-value">${waitingCount}</p>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Topics we can’t serve</div>
          <p class="kpi-value">${state.unmetDemand.length}</p>
        </div>
      </section>

      <div class="split-grid-2">
        <section class="surface-card" aria-label="Most borrowed books">
          <div class="section-header" style="margin-bottom:0.9rem;">
            <div>
              <h2>Most borrowed books</h2>
              <p>Live tally updated on every issue</p>
            </div>
          </div>
          <ul class="bar-list">
            ${mostBorrowed
              .map((b) => {
                const pct = Math.round(((b.borrowCount || 0) / maxBorrow) * 100);
                return `<li class="bar-row">
                  <div class="bar-meta">
                    <strong>${esc(b.title)}</strong>
                    <span>${Number(b.borrowCount) || 0} borrows</span>
                  </div>
                  <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
                </li>`;
              })
              .join("")}
          </ul>
        </section>

        <section class="surface-card" aria-label="Most searched topics">
          <div class="section-header" style="margin-bottom:0.9rem;">
            <div>
              <h2>Most searched topics</h2>
              <p>Top student queries across departments</p>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" id="ov-go-demand">View Demand Insights</button>
          </div>
          <ul class="bar-list">
            ${sortedTopics
              .map((t) => {
                const pct = Math.round((t.count / maxTopic) * 100);
                return `<li class="bar-row">
                  <div class="bar-meta">
                    <strong>${esc(t.topic)}</strong>
                    <span>${t.count} searches</span>
                  </div>
                  <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
                </li>`;
              })
              .join("")}
          </ul>
        </section>
      </div>
    `;

    const goIssue = mainEl.querySelector("#ov-go-issue");
    if (goIssue) {
      goIssue.addEventListener("click", () => global.GranthikaShell.navigateTo("issue-return"));
    }
    const goDemand = mainEl.querySelector("#ov-go-demand");
    if (goDemand) {
      goDemand.addEventListener("click", () => global.GranthikaShell.navigateTo("demand"));
    }
  }

  // =========================================================================
  // 2. Catalogue Manager (Searchable Table + Add/Edit/Delete Dialog)
  // =========================================================================
  function openBookFormDialog(bookId) {
    if (!bookFormDialog || !bookFormPanel) return;
    const book = bookId ? Store.getBookById(bookId) : null;
    libState.editingBookId = book ? book.id : null;

    const val = (key, fallback) => (book ? book[key] : fallback);
    const tagsStr = book && Array.isArray(book.tags) ? book.tags.join(", ") : "";

    bookFormPanel.innerHTML = `
      <div class="drawer-top-bar">
        <span class="drawer-kicker">${book ? "EDIT CATALOGUE BOOK" : "ADD NEW ARRIVAL"}</span>
        <button type="button" class="icon-trigger" id="lib-form-close" aria-label="Close form">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <form id="lib-book-form" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div class="field" style="margin:0;">
          <label for="bf-title">Book Title</label>
          <input id="bf-title" required value="${esc(val("title", ""))}" placeholder="e.g. Programming Rust">
        </div>

        <div class="field" style="margin:0;">
          <label for="bf-author">Author(s)</label>
          <input id="bf-author" required value="${esc(val("author", ""))}" placeholder="e.g. Jim Blandy, Jason Orendorff">
        </div>

        <div class="form-grid-2">
          <div class="field" style="margin:0;">
            <label for="bf-dept">Department</label>
            <select id="bf-dept">
              ${DEPARTMENTS.map((d) => `<option value="${esc(d)}" ${val("department", "CSE") === d ? "selected" : ""}>${esc(d)}</option>`).join("")}
            </select>
          </div>

          <div class="field" style="margin:0;">
            <label for="bf-level">Level</label>
            <select id="bf-level">
              ${LEVELS.map((l) => `<option value="${esc(l)}" ${val("level", "Core") === l ? "selected" : ""}>${esc(l)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="field" style="margin:0;">
          <label for="bf-subject">Subject</label>
          <input id="bf-subject" required value="${esc(val("subject", ""))}" placeholder="e.g. Systems Programming">
        </div>

        <div class="form-grid-2">
          <div class="field" style="margin:0;">
            <label for="bf-rack">Rack</label>
            <select id="bf-rack">
              ${RACKS.map((r) => `<option value="${esc(r)}" ${val("rack", "3") === r ? "selected" : ""}>Rack ${esc(r)}</option>`).join("")}
            </select>
          </div>

          <div class="field" style="margin:0;">
            <label for="bf-shelf">Shelf</label>
            <select id="bf-shelf">
              ${SHELVES.map((s) => `<option value="${esc(s)}" ${val("shelf", "S1") === s ? "selected" : ""}>Shelf ${esc(s)}</option>`).join("")}
            </select>
          </div>
        </div>

        <div class="form-grid-2">
          <div class="field" style="margin:0;">
            <label for="bf-total">Total Copies</label>
            <input id="bf-total" type="number" min="1" required value="${Number(val("totalCopies", 5))}">
          </div>

          <div class="field" style="margin:0;">
            <label for="bf-avail">Available Copies</label>
            <input id="bf-avail" type="number" min="0" required value="${Number(val("availableCopies", 5))}">
          </div>
        </div>

        <div class="field" style="margin:0;">
          <label for="bf-tags">Tags (comma separated)</label>
          <input id="bf-tags" value="${esc(tagsStr)}" placeholder="rust, systems, concurrency">
        </div>

        <div class="field" style="margin:0;">
          <label for="bf-desc">Description</label>
          <textarea id="bf-desc" placeholder="Brief summary for students...">${esc(val("description", ""))}</textarea>
        </div>

        <div style="display:flex; gap:0.6rem; justify-content:flex-end; margin-top:0.4rem;">
          <button type="button" class="btn btn-ghost" id="lib-form-cancel">Cancel</button>
          <button type="submit" class="btn btn-primary">${book ? "Save changes" : "Add to catalogue"}</button>
        </div>
      </form>
    `;

    const closeForm = () => {
      if (bookFormDialog.open) bookFormDialog.close();
    };

    bookFormPanel.querySelector("#lib-form-close").addEventListener("click", closeForm);
    bookFormPanel.querySelector("#lib-form-cancel").addEventListener("click", closeForm);

    bookFormPanel.querySelector("#lib-book-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const total = Math.max(1, Number(bookFormPanel.querySelector("#bf-total").value) || 1);
      const avail = Math.max(0, Math.min(total, Number(bookFormPanel.querySelector("#bf-avail").value) || 0));

      const payload = {
        title: bookFormPanel.querySelector("#bf-title").value.trim(),
        author: bookFormPanel.querySelector("#bf-author").value.trim(),
        department: bookFormPanel.querySelector("#bf-dept").value,
        level: bookFormPanel.querySelector("#bf-level").value,
        subject: bookFormPanel.querySelector("#bf-subject").value.trim(),
        rack: bookFormPanel.querySelector("#bf-rack").value,
        shelf: bookFormPanel.querySelector("#bf-shelf").value,
        totalCopies: total,
        availableCopies: avail,
        tags: bookFormPanel.querySelector("#bf-tags").value,
        description: bookFormPanel.querySelector("#bf-desc").value.trim()
      };

      if (!payload.title || !payload.author) return;

      if (libState.editingBookId) {
        Store.updateBook(libState.editingBookId, payload);
        libState.statusNotice = `Updated "${payload.title}" in the catalogue.`;
      } else {
        Store.addBook(payload);
        libState.statusNotice = `Added "${payload.title}" — now listed under New arrivals in the notification bell.`;
      }
      closeForm();
    });

    if (!bookFormDialog.open) {
      bookFormDialog.showModal();
    }
  }

  if (bookFormDialog) {
    bookFormDialog.addEventListener("click", (e) => {
      if (e.target === bookFormDialog) bookFormDialog.close();
    });
  }

  function renderCatalogue(state, mainEl) {
    const q = libState.catalogueQuery.trim().toLowerCase();
    const filtered = state.books.filter((b) => {
      if (libState.catalogueDept !== "All" && b.department !== libState.catalogueDept) {
        return false;
      }
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.subject.toLowerCase().includes(q) ||
        b.rack.toLowerCase().includes(q)
      );
    });

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Catalogue Manager</h1>
          <p>Add, edit, or remove books. New additions publish straight to New arrivals in the notification bell.</p>
        </div>
        <button type="button" class="btn btn-primary" id="cat-add-btn">+ Add book</button>
      </div>

      ${libState.statusNotice ? `<div class="notice-bar" role="status">${esc(libState.statusNotice)}</div>` : ""}

      <div class="surface-card">
        <div class="catalogue-toolbar">
          <div class="catalogue-filters">
            <input type="search" id="cat-search-input" value="${esc(libState.catalogueQuery)}" placeholder="Filter by title, author, subject, or rack..." aria-label="Filter catalogue table">
            <select id="cat-dept-select" aria-label="Filter by department">
              <option value="All">All departments</option>
              ${DEPARTMENTS.map((d) => `<option value="${esc(d)}" ${libState.catalogueDept === d ? "selected" : ""}>${esc(d)}</option>`).join("")}
            </select>
          </div>
          <span class="result-count">${filtered.length} of ${state.books.length} books</span>
        </div>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Book</th>
              <th>Department</th>
              <th>Shelf</th>
              <th>Copies</th>
              <th>Borrows</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${
              filtered.length
                ? filtered
                    .map(
                      (b) => `<tr>
                        <td>
                          <div class="table-title">${esc(b.title)}</div>
                          <div class="table-sub">${esc(b.author)} · ${esc(b.subject)}</div>
                        </td>
                        <td>${esc(b.department)}</td>
                        <td><span class="rack-chip">Rack ${esc(b.rack)} · ${esc(b.shelf)}</span></td>
                        <td>
                          <span class="avail-badge ${b.availableCopies > 0 ? "in-stock" : "out-stock"}">
                            ${b.availableCopies} / ${b.totalCopies}
                          </span>
                        </td>
                        <td>${Number(b.borrowCount) || 0}</td>
                        <td>
                          <div class="row-actions">
                            <button type="button" class="btn btn-ghost btn-sm js-edit-book" data-book-id="${esc(b.id)}">Edit</button>
                            <button type="button" class="btn btn-danger-ghost btn-sm js-del-book" data-book-id="${esc(b.id)}">Delete</button>
                          </div>
                        </td>
                      </tr>`
                    )
                    .join("")
                : `<tr><td colspan="6" style="text-align:center; padding:1.5rem; color:var(--text-secondary);">No books match your catalogue filter.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    `;

    mainEl.querySelector("#cat-add-btn").addEventListener("click", () => openBookFormDialog(null));

    const searchInput = mainEl.querySelector("#cat-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        libState.catalogueQuery = searchInput.value;
        const pos = searchInput.selectionStart;
        renderCatalogue(Store.getState(), mainEl);
        const nextInput = mainEl.querySelector("#cat-search-input");
        if (nextInput) {
          nextInput.focus();
          if (typeof pos === "number") nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    const deptSel = mainEl.querySelector("#cat-dept-select");
    if (deptSel) {
      deptSel.addEventListener("change", () => {
        libState.catalogueDept = deptSel.value;
        renderCatalogue(Store.getState(), mainEl);
      });
    }

    mainEl.querySelectorAll(".js-edit-book").forEach((btn) => {
      btn.addEventListener("click", () => openBookFormDialog(btn.dataset.bookId));
    });

    mainEl.querySelectorAll(".js-del-book").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = Store.getBookById(btn.dataset.bookId);
        Store.deleteBook(btn.dataset.bookId);
        libState.statusNotice = b ? `Removed "${b.title}" from the catalogue.` : "Book removed.";
      });
    });
  }

  // =========================================================================
  // 3. Issue and Return Desk
  // =========================================================================
  function renderIssueReturn(state, mainEl) {
    const issuableBooks = state.books.filter((b) => b.availableCopies > 0);
    const returnableBooks = state.books.filter((b) => b.availableCopies < b.totalCopies || state.alerts.some((a) => a.bookId === b.id && a.status === "Waiting"));
    const activeLoans = (state.borrows || []).filter((br) => !br.returned);

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Issue and Return</h1>
          <p>Check books in or out by Roll Number. Returning a requested book notifies waiting students automatically.</p>
        </div>
      </div>

      ${libState.statusNotice ? `<div class="notice-bar" role="status">${esc(libState.statusNotice)}</div>` : ""}

      <div class="split-grid-2">
        <section class="surface-card" aria-labelledby="issue-heading">
          <h2 id="issue-heading" style="margin:0 0 0.85rem; font-family:var(--font-serif); font-weight:400; font-size:1.5rem;">Issue a book</h2>
          <form id="issue-form">
            <div class="field">
              <label for="issue-roll">Student Roll Number</label>
              <input id="issue-roll" required placeholder="e.g. 22501A0542" value="22501A0542">
            </div>
            <div class="field">
              <label for="issue-book">Select Book</label>
              <select id="issue-book" required>
                ${
                  issuableBooks.length
                    ? issuableBooks
                        .map(
                          (b) => `<option value="${esc(b.id)}">[Rack ${esc(b.rack)}] ${esc(b.title)} (${b.availableCopies} avail)</option>`
                        )
                        .join("")
                    : `<option value="">No available books</option>`
                }
              </select>
            </div>
            <button type="submit" class="btn btn-primary" ${issuableBooks.length ? "" : "disabled"}>Issue book</button>
          </form>
        </section>

        <section class="surface-card" aria-labelledby="return-heading">
          <h2 id="return-heading" style="margin:0 0 0.85rem; font-family:var(--font-serif); font-weight:400; font-size:1.5rem;">Return a book</h2>
          <form id="return-form">
            <div class="field">
              <label for="return-roll">Student Roll Number (optional)</label>
              <input id="return-roll" placeholder="e.g. 22501A0518">
            </div>
            <div class="field">
              <label for="return-book">Select Book to Check In</label>
              <select id="return-book" required>
                ${
                  returnableBooks.length
                    ? returnableBooks
                        .map((b) => {
                          const waitCount = state.alerts.filter((a) => a.bookId === b.id && a.status === "Waiting").length;
                          const waitNote = waitCount ? ` · ${waitCount} waiting` : "";
                          return `<option value="${esc(b.id)}">${esc(b.title)} (${b.availableCopies}/${b.totalCopies}${waitNote})</option>`;
                        })
                        .join("")
                    : state.books
                        .map((b) => `<option value="${esc(b.id)}">${esc(b.title)}</option>`)
                        .join("")
                }
              </select>
            </div>
            <button type="submit" class="btn btn-brass">Confirm return</button>
          </form>
        </section>
      </div>

      <section class="surface-card" aria-label="Active student loans">
        <div class="section-header" style="margin-bottom:0.85rem;">
          <div>
            <h2>Currently issued (${activeLoans.length})</h2>
            <p>One-click return updates availability and triggers student alerts immediately.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Book</th>
                <th>Roll Number</th>
                <th>Shelf</th>
                <th>Issued</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${
                activeLoans.length
                  ? activeLoans
                      .map((br) => {
                        const book = Store.getBookById(br.bookId);
                        if (!book) return "";
                        return `<tr>
                          <td>
                            <div class="table-title">${esc(book.title)}</div>
                            <div class="table-sub">${esc(book.department)}</div>
                          </td>
                          <td><span class="roll-pill">${esc(br.rollNumber)}</span></td>
                          <td><span class="rack-chip">Rack ${esc(book.rack)} · ${esc(book.shelf)}</span></td>
                          <td>${esc(br.issuedAt)}</td>
                          <td>
                            <button type="button" class="btn btn-ghost btn-sm js-quick-return" data-book-id="${esc(book.id)}" data-roll="${esc(br.rollNumber)}">Mark returned</button>
                          </td>
                        </tr>`;
                      })
                      .join("")
                  : `<tr><td colspan="5" style="text-align:center; padding:1.25rem; color:var(--text-secondary);">No active loans right now.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </section>
    `;

    mainEl.querySelector("#issue-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const roll = mainEl.querySelector("#issue-roll").value.trim();
      const bookId = mainEl.querySelector("#issue-book").value;
      if (!roll || !bookId) return;
      const res = Store.issueBook(bookId, roll);
      if (res.ok) {
        libState.statusNotice = `Issued "${res.book.title}" to ${roll}. Available: ${res.book.availableCopies}/${res.book.totalCopies} (Borrow count: ${res.book.borrowCount}).`;
      } else {
        libState.statusNotice = res.message;
      }
    });

    mainEl.querySelector("#return-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const roll = mainEl.querySelector("#return-roll").value.trim();
      const bookId = mainEl.querySelector("#return-book").value;
      if (!bookId) return;
      const res = Store.returnBook(bookId, roll);
      if (res.ok) {
        libState.statusNotice = `Returned "${res.book.title}". Available: ${res.book.availableCopies}/${res.book.totalCopies}${res.triggeredAlerts ? ` — triggered ${res.triggeredAlerts} waiting student alert(s)!` : "."}`;
      }
    });

    mainEl.querySelectorAll(".js-quick-return").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = Store.returnBook(btn.dataset.bookId, btn.dataset.roll);
        if (res.ok) {
          libState.statusNotice = `Returned "${res.book.title}" from ${btn.dataset.roll}${res.triggeredAlerts ? ` — triggered ${res.triggeredAlerts} waiting student alert(s)!` : "."}`;
        }
      });
    });
  }

  // =========================================================================
  // 4. Demand Insights ("Wanted but not on the shelf")
  // =========================================================================
  function renderDemandInsights(state, mainEl) {
    const sorted = state.unmetDemand
      .slice()
      .sort((a, b) => (b.count || 0) - (a.count || 0));

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Demand Insights</h1>
          <p>Wanted but not on the shelf — every student search that returned zero matches appears here live.</p>
        </div>
        <span class="rack-chip">${sorted.length} unmet topics</span>
      </div>

      ${libState.statusNotice ? `<div class="notice-bar" role="status">${esc(libState.statusNotice)}</div>` : ""}

      <section class="surface-card">
        <div class="section-header" style="margin-bottom:0.9rem;">
          <div>
            <h2>Wanted but not on the shelf</h2>
            <p>Promote high-demand searches directly to the library Purchase List.</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" id="dem-go-purchase">Open Purchase List</button>
        </div>

        ${
          sorted.length
            ? `<ul class="history-list">
                ${sorted
                  .map((u, idx) => {
                    const alreadyAdded = state.purchaseList.some(
                      (p) => p.topic.toLowerCase() === u.query.toLowerCase()
                    );
                    return `<li class="history-row">
                      <div>
                        <div class="history-query">${esc(u.query)}</div>
                        <div class="history-meta">${Number(u.count) || 1} zero-result searches · Last searched ${esc(u.lastSearched || "today")}</div>
                      </div>
                      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.5rem;">
                        <select class="js-dem-dept" data-idx="${idx}" aria-label="Department for ${esc(u.query)}" style="min-height:34px; padding:0.25rem 0.5rem; border-radius:6px; border:1px solid var(--border-strong); background:var(--bg-input); color:var(--text-primary); font-size:0.82rem;">
                          ${DEPARTMENTS.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join("")}
                        </select>
                        <button type="button" class="btn ${alreadyAdded ? "btn-ghost" : "btn-primary"} btn-sm js-add-purchase" data-query="${esc(u.query)}" data-idx="${idx}">
                          ${alreadyAdded ? "In purchase list" : "Add to purchase list"}
                        </button>
                      </div>
                    </li>`;
                  })
                  .join("")}
              </ul>`
            : `<p style="margin:0; color:var(--text-secondary);">No unmet searches logged yet.</p>`
        }
      </section>
    `;

    mainEl.querySelector("#dem-go-purchase").addEventListener("click", () => {
      global.GranthikaShell.navigateTo("purchase-list");
    });

    mainEl.querySelectorAll(".js-add-purchase").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.dataset.idx;
        const deptSel = mainEl.querySelector(`.js-dem-dept[data-idx="${idx}"]`);
        const dept = deptSel ? deptSel.value : "General";
        const item = Store.addToPurchaseList(btn.dataset.query, dept);
        if (item) {
          libState.statusNotice = `Added "${item.topic}" (${item.demandCount} searches) to Purchase List.`;
        }
      });
    });
  }

  // =========================================================================
  // 5. Purchase List
  // =========================================================================
  function renderPurchaseList(state, mainEl) {
    const items = state.purchaseList || [];

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Purchase List</h1>
          <p>High-demand student requests queued for Central Library acquisition.</p>
        </div>
        <span class="rack-chip">${items.filter((i) => i.status !== "Purchased").length} pending</span>
      </div>

      ${libState.statusNotice ? `<div class="notice-bar" role="status">${esc(libState.statusNotice)}</div>` : ""}

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Requested Book / Topic</th>
              <th>Department</th>
              <th>Demand</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${
              items.length
                ? items
                    .map((p) => {
                      const isDone = p.status === "Purchased";
                      return `<tr>
                        <td>
                          <div class="table-title">${esc(p.topic)}</div>
                          <div class="table-sub">Added ${esc(p.addedAt)}</div>
                        </td>
                        <td>${esc(p.department)}</td>
                        <td><span class="rack-chip">${Number(p.demandCount) || 1} searches</span></td>
                        <td>
                          <span class="avail-badge ${isDone ? "in-stock" : "out-stock"}">${esc(p.status)}</span>
                        </td>
                        <td>
                          <button type="button" class="btn ${isDone ? "btn-ghost" : "btn-primary"} btn-sm js-toggle-purchased" data-id="${esc(p.id)}">
                            ${isDone ? "Reopen" : "Mark as purchased"}
                          </button>
                        </td>
                      </tr>`;
                    })
                    .join("")
                : `<tr><td colspan="5" style="text-align:center; padding:1.5rem; color:var(--text-secondary);">Purchase list is empty. Add items from Demand Insights.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    `;

    mainEl.querySelectorAll(".js-toggle-purchased").forEach((btn) => {
      btn.addEventListener("click", () => {
        const updated = Store.markPurchased(btn.dataset.id);
        if (updated) {
          libState.statusNotice = `"${updated.topic}" marked as ${updated.status}.`;
        }
      });
    });
  }

  // =========================================================================
  // 6. Librarian Waiting-Alerts List per Unavailable Book
  // =========================================================================
  function renderLibrarianAlerts(state, mainEl) {
    const waiting = state.alerts.filter((a) => a.status === "Waiting");
    const returned = state.alerts.filter((a) => a.status === "Returned");

    const byBook = new Map();
    waiting.forEach((al) => {
      if (!byBook.has(al.bookId)) {
        byBook.set(al.bookId, []);
      }
      byBook.get(al.bookId).push(al);
    });

    const groups = Array.from(byBook.entries());

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Waiting Alerts</h1>
          <p>Students queued per out-of-stock title. Checking in a return clears the waitlist and notifies students.</p>
        </div>
        <span class="rack-chip">${waiting.length} waiting</span>
      </div>

      ${libState.statusNotice ? `<div class="notice-bar" role="status">${esc(libState.statusNotice)}</div>` : ""}

      <div class="two-col-stack">
        <section class="surface-card" aria-label="Waiting alerts per book">
          <h2 class="alert-section-title">Waiting-alerts by unavailable book (${groups.length})</h2>
          ${
            groups.length
              ? `<div class="alert-group-list">
                  ${groups
                    .map(([bookId, list]) => {
                      const book = Store.getBookById(bookId);
                      const title = book ? book.title : list[0].bookTitle;
                      return `<div class="alert-group-card">
                        <div class="alert-group-head">
                          <div>
                            <strong style="font-size:0.98rem;">${esc(title)}</strong>
                            <div class="table-sub">${book ? `Rack ${esc(book.rack)} · Shelf ${esc(book.shelf)} · ${book.availableCopies}/${book.totalCopies} available` : ""}</div>
                          </div>
                          <div style="display:flex; align-items:center; gap:0.5rem;">
                            <span class="avail-badge out-stock">${list.length} waiting</span>
                            <button type="button" class="btn btn-brass btn-sm js-check-in-alert" data-book-id="${esc(bookId)}">Return 1 copy</button>
                          </div>
                        </div>
                        <div class="roll-pill-list">
                          ${list
                            .map((al) => `<span class="roll-pill">${esc(al.rollNumber)} · ${esc(al.createdAt)}</span>`)
                            .join("")}
                        </div>
                      </div>`;
                    })
                    .join("")}
                </div>`
              : `<p style="margin:0; color:var(--text-secondary);">No students waiting for unavailable books right now.</p>`
          }
        </section>

        <section class="surface-card" aria-label="Recently resolved alerts">
          <h2 class="alert-section-title">Recently notified (${returned.length})</h2>
          ${
            returned.length
              ? `<ul class="history-list">
                  ${returned
                    .map(
                      (al) => `<li class="history-row">
                        <div>
                          <div class="history-query">${esc(al.bookTitle)}</div>
                          <div class="history-meta">Roll ${esc(al.rollNumber)} · Returned ${esc(al.resolvedAt || "today")}</div>
                        </div>
                        <span class="avail-badge in-stock">Notified</span>
                      </li>`
                    )
                    .join("")}
                </ul>`
              : `<p style="margin:0; color:var(--text-secondary);">No resolved alerts yet.</p>`
          }
        </section>
      </div>
    `;

    mainEl.querySelectorAll(".js-check-in-alert").forEach((btn) => {
      btn.addEventListener("click", () => {
        const res = Store.returnBook(btn.dataset.bookId, "");
        if (res.ok) {
          libState.statusNotice = `Checked in "${res.book.title}" — notified ${res.triggeredAlerts} waiting student(s).`;
        }
      });
    });
  }

  // Register Librarian Pages & Top-Bar Search Hook
  const prevPages = global.GranthikaPages || {};
  global.GranthikaPages = Object.assign({}, prevPages, {
    render(route, session, mainEl) {
      if (session.role === "librarian") {
        const state = Store.getState();
        if (route === "overview") {
          renderOverview(state, mainEl);
          return true;
        }
        if (route === "catalogue") {
          renderCatalogue(state, mainEl);
          return true;
        }
        if (route === "issue-return") {
          renderIssueReturn(state, mainEl);
          return true;
        }
        if (route === "demand") {
          renderDemandInsights(state, mainEl);
          return true;
        }
        if (route === "purchase-list") {
          renderPurchaseList(state, mainEl);
          return true;
        }
        if (route === "alerts") {
          renderLibrarianAlerts(state, mainEl);
          return true;
        }
      }
      return prevPages.render ? prevPages.render(route, session, mainEl) : false;
    }
  });

  const prevRunFromTopBar = global.GranthikaSearch && global.GranthikaSearch.runFromTopBar;
  global.GranthikaSearch = {
    runFromTopBar(query) {
      const session = Store.getSession();
      if (session && session.role === "librarian") {
        libState.catalogueQuery = String(query || "").trim();
        if (global.GranthikaShell) {
          global.GranthikaShell.navigateTo("catalogue");
        }
        return;
      }
      if (prevRunFromTopBar) {
        prevRunFromTopBar(query);
      }
    }
  };
})(window);
```

---
## FILE: js/shell.js

```js
/* ==========================================================================
   Granthika App — Phase 1: Theme System, Login, App Shell & Notifications
   ========================================================================== */
(function (global) {
  "use strict";

  const Store = global.GranthikaStore;
  if (!Store) return;

  const STUDENT_NAV = [
    { id: "home", label: "Home", icon: "home", bottom: true },
    { id: "browse", label: "Browse Books", icon: "books", bottom: true },
    { id: "syllabus", label: "Syllabus", icon: "syllabus", bottom: true },
    { id: "my-library", label: "My Library", icon: "bookmark", bottom: true },
    { id: "alerts", label: "Alerts", icon: "bell", bottom: false },
    { id: "settings", label: "Settings", icon: "settings", bottom: false }
  ];

  const LIBRARIAN_NAV = [
    { id: "overview", label: "Overview", icon: "home", bottom: true },
    { id: "catalogue", label: "Catalogue", icon: "books", bottom: true },
    { id: "issue-return", label: "Issue and Return", icon: "swap", bottom: true },
    { id: "purchase-list", label: "Purchase List", icon: "list", bottom: false },
    { id: "demand", label: "Demand Insights", icon: "trend", bottom: true },
    { id: "alerts", label: "Alerts", icon: "bell", bottom: false },
    { id: "settings", label: "Settings", icon: "settings", bottom: false }
  ];

  const ICONS = {
    home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    books: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    syllabus: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    swap: '<path d="M16 3l4 4-4 4"/><path d="M20 7H4"/><path d="M8 21l-4-4 4-4"/><path d="M4 17h16"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    trend: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>'
  };

  function iconSVG(name) {
    return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.home}</svg>`;
  }

  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // DOM References
  const loginView = document.getElementById("login-view");
  const appView = document.getElementById("app-view");
  const tabStudent = document.getElementById("tab-student");
  const tabLibrarian = document.getElementById("tab-librarian");
  const loginForm = document.getElementById("login-form");
  const loginIdLabel = document.getElementById("login-id-label");
  const loginIdInput = document.getElementById("login-id");
  const loginPassInput = document.getElementById("login-password");
  const loginSubmitBtn = document.getElementById("login-submit-btn");
  const loginError = document.getElementById("login-error");
  const demoLoginBtn = document.getElementById("demo-login-btn");
  const demoHint = document.getElementById("demo-hint");

  const sidebarNavEl = document.getElementById("sidebar-nav");
  const drawerNavEl = document.getElementById("drawer-nav");
  const mobileBottomBarEl = document.getElementById("mobile-bottom-bar");
  const sidebarRoleSub = document.getElementById("sidebar-role-sub");

  const topSearchForm = document.getElementById("top-search-form");
  const topSearchInput = document.getElementById("top-search-input");
  const topMicBtn = document.getElementById("top-mic-btn");
  const topAskBtn = document.getElementById("top-ask-btn");

  const notifBtn = document.getElementById("notif-btn");
  const notifDot = document.getElementById("notif-dot");
  const notifDropdown = document.getElementById("notif-dropdown");
  const notifContent = document.getElementById("notif-content");

  const roleMenuBtn = document.getElementById("role-menu-btn");
  const roleLabelText = document.getElementById("role-label-text");
  const roleMetaId = document.getElementById("role-meta-id");
  const roleDropdown = document.getElementById("role-dropdown");
  const menuThemeLabel = document.getElementById("menu-theme-label");
  const logoutBtn = document.getElementById("logout-btn");

  const mobileMenuOpenBtn = document.getElementById("mobile-menu-open");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileDrawerCloseBtn = document.getElementById("mobile-drawer-close");

  const mainContent = document.getElementById("main-content");

  let selectedLoginRole = "student";
  let currentRoute = "home";
  let topBarNotice = "";

  // =========================================================================
  // Theme System (Dark Navy <-> Warm Archival Paper Light)
  // =========================================================================
  function getCurrentTheme() {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    const clean = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = clean;
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", clean);
    try {
      global.localStorage.setItem(Store.THEME_KEY, clean);
    } catch (_) {}
    if (menuThemeLabel) {
      menuThemeLabel.textContent = clean === "light" ? "Light" : "Dark";
    }
    if (currentRoute === "settings" && Store.getSession()) {
      renderCurrentPage();
    }
  }

  function toggleTheme() {
    applyTheme(getCurrentTheme() === "dark" ? "light" : "dark");
  }

  document.querySelectorAll(".js-theme-toggle").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleTheme();
    });
  });

  global.addEventListener("storage", (e) => {
    if (e.key === Store.THEME_KEY && (e.newValue === "light" || e.newValue === "dark")) {
      applyTheme(e.newValue);
    }
  });

  // =========================================================================
  // Login View
  // =========================================================================
  function setLoginRole(role) {
    selectedLoginRole = role === "librarian" ? "librarian" : "student";
    const isLib = selectedLoginRole === "librarian";

    tabStudent.setAttribute("aria-selected", String(!isLib));
    tabLibrarian.setAttribute("aria-selected", String(isLib));

    loginIdLabel.textContent = isLib ? "Staff ID" : "Roll Number";
    loginIdInput.placeholder = isLib ? "e.g. LIB-104" : "e.g. 22501A0542";
    loginSubmitBtn.textContent = isLib ? "Continue as Librarian" : "Continue as Student";
    demoHint.textContent = isLib ? "Demo: LIB-104" : "Demo: 22501A0542";
    loginError.textContent = "";
    if (loginIdInput.value === "22501A0542" || loginIdInput.value === "LIB-104") {
      loginIdInput.value = "";
      loginPassInput.value = "";
    }
  }

  tabStudent.addEventListener("click", () => setLoginRole("student"));
  tabLibrarian.addEventListener("click", () => setLoginRole("librarian"));

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = loginIdInput.value.trim();
    const pwd = loginPassInput.value;
    if (!id || !pwd) {
      loginError.textContent =
        selectedLoginRole === "librarian"
          ? "Enter your Staff ID and password, or use the demo account."
          : "Enter your Roll Number and password, or use the demo account.";
      return;
    }
    loginError.textContent = "";
    enterSession(selectedLoginRole, id);
  });

  demoLoginBtn.addEventListener("click", () => {
    const demoId = selectedLoginRole === "librarian" ? "LIB-104" : "22501A0542";
    loginIdInput.value = demoId;
    loginPassInput.value = "demo-pass";
    loginError.textContent = "";
    enterSession(selectedLoginRole, demoId);
  });

  function enterSession(role, identifier) {
    const session = Store.login(role, identifier);
    currentRoute = session.role === "librarian" ? "overview" : "home";
    topBarNotice = "";
    renderShell();
  }

  // =========================================================================
  // Dropdown Popovers (Notifications & Role Menu)
  // =========================================================================
  function closeDropdowns() {
    if (notifDropdown && !notifDropdown.hidden) {
      notifDropdown.hidden = true;
      notifBtn.setAttribute("aria-expanded", "false");
    }
    if (roleDropdown && !roleDropdown.hidden) {
      roleDropdown.hidden = true;
      roleMenuBtn.setAttribute("aria-expanded", "false");
    }
  }

  function renderNotifications(session) {
    const mostBorrowed = Store.getMostBorrowed(5);
    const newArrivals = Store.getNewArrivals(4);
    const returnedAlerts = Store.getReturnedAlertsForSession(session);

    const returnedSection = returnedAlerts.length
      ? `<div class="dropdown-section">
          <h3 class="dropdown-heading">Returned alerts</h3>
          <ul class="notif-list">
            ${returnedAlerts
              .map(
                (al) => `<li class="notif-item">
                  <div>
                    <strong>${escapeHTML(al.bookTitle)}</strong>
                    <span>Back on shelf · Checked in ${escapeHTML(al.resolvedAt || "recently")}</span>
                  </div>
                  <span class="notif-pill">Returned</span>
                </li>`
              )
              .join("")}
          </ul>
        </div>`
      : "";

    notifContent.innerHTML = `
      ${returnedSection}
      <div class="dropdown-section">
        <h3 class="dropdown-heading">Most borrowed this week</h3>
        <ul class="notif-list">
          ${mostBorrowed
            .map(
              (b) => `<li class="notif-item">
                <div>
                  <strong>${escapeHTML(b.title)}</strong>
                  <span>${escapeHTML(b.department)} · Rack ${escapeHTML(b.rack)} · ${escapeHTML(b.shelf)}</span>
                </div>
                <span class="notif-pill">${Number(b.borrowCount) || 0}</span>
              </li>`
            )
            .join("")}
        </ul>
      </div>
      <div class="dropdown-section">
        <h3 class="dropdown-heading">New arrivals</h3>
        <ul class="notif-list">
          ${newArrivals
            .map(
              (b) => `<li class="notif-item">
                <div>
                  <strong>${escapeHTML(b.title)}</strong>
                  <span>Added ${escapeHTML(b.dateAdded)} · Rack ${escapeHTML(b.rack)}</span>
                </div>
                <span class="notif-pill">${escapeHTML(b.department)}</span>
              </li>`
            )
            .join("")}
        </ul>
      </div>
    `;

    const unread = Store.getUnreadNotificationCount(session);
    notifDot.hidden = unread === 0;
  }

  notifBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const opening = notifDropdown.hidden;
    closeDropdowns();
    if (opening) {
      const session = Store.getSession();
      renderNotifications(session);
      notifDropdown.hidden = false;
      notifBtn.setAttribute("aria-expanded", "true");
      Store.markNotificationsRead();
      notifDot.hidden = true;
    }
  });

  roleMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const opening = roleDropdown.hidden;
    closeDropdowns();
    if (opening) {
      roleDropdown.hidden = false;
      roleMenuBtn.setAttribute("aria-expanded", "true");
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".popover-anchor")) {
      closeDropdowns();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDropdowns();
    }
  });

  logoutBtn.addEventListener("click", () => {
    closeDropdowns();
    Store.logout();
    loginIdInput.value = "";
    loginPassInput.value = "";
    renderShell();
  });

  // Mobile Navigation Drawer (<dialog>)
  if (mobileMenuOpenBtn && mobileDrawer) {
    mobileMenuOpenBtn.addEventListener("click", () => {
      mobileDrawer.showModal();
      mobileMenuOpenBtn.setAttribute("aria-expanded", "true");
    });

    mobileDrawerCloseBtn.addEventListener("click", () => {
      mobileDrawer.close();
      mobileMenuOpenBtn.setAttribute("aria-expanded", "false");
    });

    mobileDrawer.addEventListener("click", (e) => {
      if (e.target === mobileDrawer) {
        mobileDrawer.close();
        mobileMenuOpenBtn.setAttribute("aria-expanded", "false");
      }
    });

    mobileDrawer.addEventListener("close", () => {
      mobileMenuOpenBtn.setAttribute("aria-expanded", "false");
    });
  }

  // =========================================================================
  // Navigation & Route Rendering
  // =========================================================================
  function getNavForRole(role) {
    return role === "librarian" ? LIBRARIAN_NAV : STUDENT_NAV;
  }

  function getBadgeCount(navId, role, state, session) {
    if (role === "student" && navId === "alerts") {
      return state.alerts.filter((a) => !session || a.rollNumber === session.identifier).length;
    }
    if (role === "librarian" && navId === "demand") {
      return state.unmetDemand.length;
    }
    if (role === "librarian" && navId === "alerts") {
      return state.alerts.filter((a) => a.status === "Waiting").length;
    }
    return 0;
  }

  function renderNav(session) {
    const items = getNavForRole(session.role);
    const state = Store.getState();

    const makeNavItems = (targetEl) => {
      targetEl.innerHTML = items
        .map((item) => {
          const badge = getBadgeCount(item.id, session.role, state, session);
          const current = currentRoute === item.id ? 'aria-current="page"' : "";
          return `<li>
            <button type="button" class="nav-btn" data-route="${escapeHTML(item.id)}" ${current}>
              <span class="nav-btn-inner">${iconSVG(item.icon)}<span>${escapeHTML(item.label)}</span></span>
              ${badge ? `<span class="nav-badge">${badge}</span>` : ""}
            </button>
          </li>`;
        })
        .join("");

      targetEl.querySelectorAll(".nav-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          navigateTo(btn.dataset.route);
          if (mobileDrawer && mobileDrawer.open) {
            mobileDrawer.close();
          }
        });
      });
    };

    makeNavItems(sidebarNavEl);
    makeNavItems(drawerNavEl);

    const bottomItems = items.filter((i) => i.bottom).slice(0, 4);
    mobileBottomBarEl.innerHTML =
      bottomItems
        .map((item) => {
          const current = currentRoute === item.id ? 'aria-current="page"' : "";
          return `<button type="button" class="bottom-nav-btn" data-route="${escapeHTML(item.id)}" ${current}>
            ${iconSVG(item.icon)}
            <span>${escapeHTML(item.label.split(" ")[0])}</span>
          </button>`;
        })
        .join("") +
      `<button type="button" class="bottom-nav-btn" id="bottom-more-btn">
        ${iconSVG("settings")}
        <span>More</span>
      </button>`;

    mobileBottomBarEl.querySelectorAll("[data-route]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.route));
    });
    const moreBtn = document.getElementById("bottom-more-btn");
    if (moreBtn && mobileDrawer) {
      moreBtn.addEventListener("click", () => {
        mobileDrawer.showModal();
        mobileMenuOpenBtn.setAttribute("aria-expanded", "true");
      });
    }
  }

  function navigateTo(routeId) {
    const session = Store.getSession();
    if (!session) return;
    const valid = getNavForRole(session.role).some((i) => i.id === routeId);
    currentRoute = valid ? routeId : session.role === "librarian" ? "overview" : "home";
    topBarNotice = "";
    renderNav(session);
    renderCurrentPage();
  }

  function renderBookCard(book) {
    const inStock = book.availableCopies > 0;
    const badgeClass = inStock ? "in-stock" : "out-stock";
    const badgeText = inStock ? `${book.availableCopies} available` : "Out of stock";

    return `<article class="book-card">
      <div class="book-card-top">
        <div class="book-cover" data-dept="${escapeHTML(book.department)}">
          <span>${escapeHTML(book.department)}</span>
          <span>${escapeHTML(book.rack)}</span>
        </div>
        <div>
          <h3 class="book-title">${escapeHTML(book.title)}</h3>
          <p class="book-author">${escapeHTML(book.author)}</p>
        </div>
      </div>
      <div class="book-meta-row">
        <span class="rack-chip">Rack ${escapeHTML(book.rack)} · ${escapeHTML(book.shelf)}</span>
        <span class="avail-badge ${badgeClass}">${badgeText}</span>
      </div>
    </article>`;
  }

  function renderSettingsPage(session) {
    const state = Store.getState();
    const theme = getCurrentTheme();
    const outOfStockCount = state.books.filter((b) => b.availableCopies === 0).length;

    mainContent.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Settings</h1>
          <p>Appearance preferences and local Central Library data store.</p>
        </div>
      </div>

      <div class="settings-grid">
        <section class="surface-card" aria-labelledby="theme-settings-heading">
          <h2 id="theme-settings-heading" style="margin:0; font-family:var(--font-serif); font-weight:400; font-size:1.5rem;">Theme</h2>
          <p style="margin:0.35rem 0 0; color:var(--text-secondary); font-size:0.9rem;">Saved automatically for both Student and Librarian sessions.</p>
          <div class="theme-options">
            <button type="button" class="btn ${theme === "dark" ? "btn-primary" : "btn-ghost"}" data-set-theme="dark">Dark Navy</button>
            <button type="button" class="btn ${theme === "light" ? "btn-primary" : "btn-ghost"}" data-set-theme="light">Warm Paper Light</button>
          </div>
        </section>

        <section class="surface-card" aria-labelledby="store-settings-heading">
          <h2 id="store-settings-heading" style="margin:0; font-family:var(--font-serif); font-weight:400; font-size:1.5rem;">Shared Library Store</h2>
          <p style="margin:0.35rem 0 0.9rem; color:var(--text-secondary); font-size:0.9rem;">
            ${state.books.length} books seeded · ${outOfStockCount} out of stock · ${state.unmetDemand.length} unmet demand topics · Role: ${session.role === "librarian" ? "Librarian" : "Student"} (${escapeHTML(session.identifier)})
          </p>
          <button type="button" class="btn btn-ghost" id="reset-demo-btn">Reset demo data</button>
        </section>
      </div>
    `;

    mainContent.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.setTheme));
    });

    const resetBtn = document.getElementById("reset-demo-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        Store.resetDemoData();
        renderNav(session);
        renderNotifications(session);
        renderCurrentPage();
      });
    }
  }

  function renderCurrentPage() {
    const session = Store.getSession();
    if (!session) return;

    // Allow Phase 2-4 modules to take over specific routes once loaded
    if (global.GranthikaPages && typeof global.GranthikaPages.render === "function") {
      const handled = global.GranthikaPages.render(currentRoute, session, mainContent);
      if (handled) return;
    }

    if (currentRoute === "settings") {
      renderSettingsPage(session);
      return;
    }

    const state = Store.getState();

    if (session.role === "student") {
      const recommended = state.books.slice(0, 6);
      const navItem = STUDENT_NAV.find((i) => i.id === currentRoute) || STUDENT_NAV[0];

      mainContent.innerHTML = `
        <div class="page-head">
          <div>
            <h1>${currentRoute === "home" ? "Recommended for you" : escapeHTML(navItem.label)}</h1>
            <p>${currentRoute === "home" ? "Based on your department, semester and recent searches" : "Central Library catalogue ready — interactive module loads in the next phase."}</p>
          </div>
        </div>
        ${topBarNotice ? `<div class="notice-bar" role="status">${escapeHTML(topBarNotice)}</div>` : ""}
        <section class="book-grid" aria-label="Recommended books">
          ${recommended.map(renderBookCard).join("")}
        </section>
      `;
    } else {
      const outOfStock = state.books.filter((b) => b.availableCopies === 0).length;
      const waitingStudents = state.alerts.filter((a) => a.status === "Waiting").length;
      const navItem = LIBRARIAN_NAV.find((i) => i.id === currentRoute) || LIBRARIAN_NAV[0];

      mainContent.innerHTML = `
        <div class="page-head">
          <div>
            <h1>${currentRoute === "overview" ? "Library Overview" : escapeHTML(navItem.label)}</h1>
            <p>Live shelf inventory, unmet student searches, and circulation counters.</p>
          </div>
        </div>
        ${topBarNotice ? `<div class="notice-bar" role="status">${escapeHTML(topBarNotice)}</div>` : ""}
        <section class="kpi-grid" aria-label="Library metrics">
          <div class="kpi-card">
            <div class="kpi-label">Searches this week</div>
            <p class="kpi-value">${Number(state.weeklySearchCount) || 0}</p>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Titles fully checked out</div>
            <p class="kpi-value">${outOfStock}</p>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Students waiting for returns</div>
            <p class="kpi-value">${waitingStudents}</p>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Topics we can’t serve</div>
            <p class="kpi-value">${state.unmetDemand.length}</p>
          </div>
        </section>
        <section class="surface-card">
          <h2 style="margin:0 0 0.75rem; font-family:var(--font-serif); font-weight:400; font-size:1.5rem;">Most searched topics</h2>
          <ul class="notif-list">
            ${state.topTopics
              .map(
                (t) => `<li class="notif-item">
                  <strong>${escapeHTML(t.topic)}</strong>
                  <span class="notif-pill">${Number(t.count) || 0} searches</span>
                </li>`
              )
              .join("")}
          </ul>
        </section>
      `;
    }
  }

  // Top Bar Hooks (Phase 1 preview feedback until Phase 2/3 modules attach)
  topSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = topSearchInput.value.trim();
    if (!q) return;
    if (global.GranthikaSearch && typeof global.GranthikaSearch.runFromTopBar === "function") {
      global.GranthikaSearch.runFromTopBar(q);
      return;
    }
    topBarNotice = `Search queued for "${q}" — natural-language smart search activates in Phase 2.`;
    renderCurrentPage();
  });

  topMicBtn.addEventListener("click", () => {
    if (global.GranthikaVoice && typeof global.GranthikaVoice.start === "function") {
      global.GranthikaVoice.start();
      return;
    }
    topBarNotice = "Voice search connects in Phase 3.";
    renderCurrentPage();
  });

  topAskBtn.addEventListener("click", () => {
    if (global.GranthikaAssistant && typeof global.GranthikaAssistant.open === "function") {
      global.GranthikaAssistant.open();
      return;
    }
    topBarNotice = "Ask Granthika assistant opens in Phase 3.";
    renderCurrentPage();
  });

  document.querySelector(".js-brand-home").addEventListener("click", (e) => {
    e.preventDefault();
    const session = Store.getSession();
    if (session) {
      navigateTo(session.role === "librarian" ? "overview" : "home");
    }
  });

  function renderShell() {
    const session = Store.getSession();
    if (!session) {
      loginView.hidden = false;
      appView.hidden = true;
      setLoginRole(selectedLoginRole);
      return;
    }

    loginView.hidden = true;
    appView.hidden = false;

    const isLib = session.role === "librarian";
    const roleName = isLib ? "Librarian" : "Student";

    roleLabelText.textContent = roleName;
    roleMetaId.textContent = isLib ? `Staff ID: ${session.identifier}` : `Roll: ${session.identifier}`;
    sidebarRoleSub.textContent = isLib ? "LIBRARIAN CONSOLE" : "CENTRAL LIBRARY";
    menuThemeLabel.textContent = getCurrentTheme() === "light" ? "Light" : "Dark";

    topMicBtn.hidden = isLib;
    topAskBtn.hidden = isLib;

    const validRoutes = getNavForRole(session.role).map((i) => i.id);
    if (!validRoutes.includes(currentRoute)) {
      currentRoute = isLib ? "overview" : "home";
    }

    renderNav(session);
    renderNotifications(session);
    renderCurrentPage();
  }

  Store.subscribe(() => {
    const session = Store.getSession();
    if (session) {
      renderNav(session);
      renderNotifications(session);
      renderCurrentPage();
    }
  });

  global.GranthikaShell = {
    navigateTo,
    renderCurrentPage,
    applyTheme,
    escapeHTML
  };

  renderShell();
})(window);
```

