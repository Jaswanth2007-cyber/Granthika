# Granthika Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the single static landing page for **Granthika** (`C:\Users\JASHU\.gemini\antigravity\scratch\granthika\`) featuring the Option 1 CSS 3D Cylindrical Library Rotunda hero (`"Say what you need. We'll find the shelf."`), scroll-driven 3D rotation through **Counter → Aisles → Study Area**, and the closing **"Try Granthika"** CTA.

**Architecture:** One shared sticky CSS 3D cylindrical rotunda (`#experience`) spans the hero and the 3-chapter scroll tour (`7` facets at `51.4286°` spacing using the `7` real `1024×460` library photos). Classic `<script defer>` scripts (`vendor/gsap.min.js`, `vendor/ScrollTrigger.min.js`, `app.js`) keep the site working over both `http://` and `file://` without network dependency, while `ScrollTrigger.matchMedia()` pins desktop viewports, uses non-pinned sticky scrub on mobile phones, and falls back to static architectural rows under `prefers-reduced-motion: reduce`.

**Tech Stack:** Vanilla HTML5, CSS3 (`preserve-3d`, custom properties, `@media (prefers-reduced-motion)`), Vanilla JS (IIFE), GSAP 3 + ScrollTrigger (vendored locally).

**Spec:** [2026-12-09-granthika-landing-design.md](file:///C:/Users/JASHU/.gemini/antigravity/scratch/granthika/docs/superpowers/specs/2026-12-09-granthika-landing-design.md)

## Global Constraints
- Single static landing page only — zero search inputs, zero book catalog UI, zero app features.
- Exact Central Library color palette: Granite `#111317` (`#181B21` / `#1E222A`), Warm Teak `#A66D38` (`#C88A4F`), Archival Cream `#F3ECD8` (`#B8B09C`), Royal Cobalt `#1B4EC4` (`#2762E8`), Index-Card Yellow `#EBD463` (`#15171C` ink), Olive-Slate `#5E6463`.
- Exact hero headline: `"Say what you need. We'll find the shelf."`; exact closing button text: `"Try Granthika"`.
- Compositor-only motion (`transform`, `opacity`); `width="1024" height="460"` on every photo inside `2.226:1` containers; visible **Pause rotation / Play rotation** button (WCAG 2.2.2, no `aria-pressed` alongside changing label).
- `@media (prefers-reduced-motion: reduce)` renders all content visibly (`opacity: 1`) in static rows (`2 + 2 + 3`) with zero 3D rotation or scroll pinning.
- All zone callouts stay strictly factual to visible signs in the 7 photos (no invented floor numbers or call numbers).

## Review Focus
- **File:// execution without a web server:** Opening `index.html` directly via `file://` must render all 7 photos, run GSAP + ScrollTrigger from `vendor/`, and throw zero console/CORS errors.
- **Hero → Tour shortest-path rotation handoff:** Dragging the hero cylinder to any arbitrary angle (including `±720°` or negative angles) before scrolling into `#tour` must blend smoothly without a sudden snap or backward spin.
- **Mobile viewport stability & no horizontal overflow:** Narrow phone screens (`375×667` / `390×844`) must have zero `overflow-x` scrollbars caused by 3D `translateZ` wings, readable typography, and smooth non-pinned sticky scroll.
- **Reduced motion & JS-disabled safety:** With `prefers-reduced-motion: reduce` enabled (or GSAP blocked), every section and all 7 library photographs must remain visible at `opacity: 1` with zero duplicate photo stacks.
- **Accessibility & keyboard parity:** Zone track buttons (`01 COUNTER`, `02 AISLES`, `03 STUDY AREA`), Previous/Next buttons, `Pause rotation`/`Play rotation` toggle, and `Try Granthika` CTAs must have clear `:focus-visible` rings, `>= 24px` targets, and valid ARIA status announcements.

---

### Task 1: Stage Verified Assets & Vendored GSAP
**Files:**
- Create: `assets/library/01-counter-issues.jpg` .. `07-periodicals-wall.jpg`
- Create: `vendor/gsap.min.js`, `vendor/ScrollTrigger.min.js`

- [ ] **Step 1:** Copy the 7 cleaned `1024×460` photographs from `.user_uploaded` into `assets/library/` with descriptive names matching the spec.
- [ ] **Step 2:** Fetch official `gsap.min.js` and `ScrollTrigger.min.js` into `vendor/` and verify both are non-empty valid JS bundles.
- [ ] **Step 3:** Verify all 7 image dimensions (`1024×460`) and file presence via PowerShell check.

### Task 2: Semantic HTML Structure & Static Reduced-Motion Baseline
**Files:**
- Create: `index.html`

**Interfaces:**
- Produces DOM hooks consumed by `styles.css` & `app.js`: `#experience`, `#rotunda-stage`, `#rotunda-ring`, `.facet[data-facet="0..6"]`, `#callout-card`, `#toggle-spin`, `#zone-track button[data-zone]`, `#tour-chapters`, `.chapter[data-chapter="0..2"]`, `#try-granthika`, `#try-cta`, `#cta-status`, `#live-status`.

- [ ] **Step 1:** Author semantic HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`) with exact copy, `width="1024" height="460"` on all 7 photos, `fetchpriority="high"` on Hero-visible facets (`0`, `1`, `2`, `3`, `6`), WCAG 2.2.2 Pause/Play `<button>`, Prev/Next `<button>`s, interactive `01 COUNTER — 02 AISLES — 03 STUDY AREA` controls, reduced-motion static chapter fallback attributes, and `<script defer>` tags (`gsap.min.js`, `ScrollTrigger.min.js`, `app.js`).
- [ ] **Step 2:** Verify HTML tag balance and attribute integrity via automated node/DOM verification script.

### Task 3: Central Library Palette, Typography, CSS 3D Cylinder & Floor Reflection
**Files:**
- Create: `styles.css`

**Interfaces:**
- Consumes DOM classes/IDs from `index.html` and CSS custom properties `--cylinder-radius`, `--rotunda-y`, `--facet-w`.

- [ ] **Step 1:** Define `:root` color tokens (`#111317`, `#A66D38`, `#F3ECD8`, `#1B4EC4`, `#EBD463`, `#5E6463`), editorial serif + clean sans typography (`Instrument Serif` / `Plus Jakarta Sans` via `display=swap` + crisp Georgia/system fallbacks), header, hero headline, floating yellow callout card, and closing `#try-granthika` card.
- [ ] **Step 2:** Implement `.rotunda-viewport` (`perspective`, `overflow-x: clip`), `.rotunda-ring` (`transform-style: preserve-3d`), `.facet` teak frames (`aspect-ratio: 1024 / 460`, `backface-visibility: visible` with crisp depth opacity/shading), and lightweight granite floor reflection fade beneath the active plates.
- [ ] **Step 3:** Implement desktop pinned tour layout, mobile `< 768px` compact sticky tour layout, and `@media (prefers-reduced-motion: reduce)` static 3-row architectural showcase (`opacity: 1`, `transform: none`) with zero duplicate photo display.

### Task 4: 3D Cylinder Math, Drag/Keyboard Controls & GSAP ScrollTrigger Tour
**Files:**
- Create: `app.js`

**Interfaces:**
- Consumes `#rotunda-ring`, `.facet`, `#callout-card`, `#toggle-spin`, `#prev-facet`, `#next-facet`, `#zone-track button`, `.chapter`, `#try-cta`, `#cta-status`, `#live-status`.
- Exposes single top-level `GRANTHIKA_APP_URL` constant at line 1–10 for one-line URL wiring.

- [ ] **Step 1:** Implement `computeCylinderGeometry()` (`apothem + breathing gap` from panel width and `N = 7`, updating `--cylinder-radius` via `ResizeObserver`), shortest-angle normalization (`normalizeAngle()`), and dynamic `#callout-card` + `#zone-track` + `aria-live` state synchronization.
- [ ] **Step 2:** Implement Hero ambient rotation loop (`requestAnimationFrame` gated by `prefers-reduced-motion: no-preference` and Pause/Play button), horizontal pointer/touch swipe (`pointerdown` / `pointermove` / `pointerup`) with damped inertia, and Prev/Next + `01 COUNTER / 02 AISLES / 03 STUDY AREA` button controls.
- [ ] **Step 3:** Implement `ScrollTrigger.matchMedia()` for Desktop (`min-width: 768px` & `min-height: 620px`, `pin: true`) and Mobile (`max-width: 767px` or short viewport, sticky non-pinned scrub + `ignoreMobileResize: true`), rotating cleanly across **Counter (`0→1`) → Aisles (`2→3`) → Study Area (`4→6`)** with shortest-path angular handoff from Hero drag angle, plus graceful `IntersectionObserver` fallback if GSAP is absent.
- [ ] **Step 4:** Wire `#try-cta` cleanly using `GRANTHIKA_APP_URL` (navigates if configured, otherwise shows accessible non-intrusive status confirmation inside `#cta-status`).

### Task 5: End-to-End Browser & Verification Pass
- [ ] **Step 1:** Serve `C:\Users\JASHU\.gemini\antigravity\scratch\granthika\` locally (and test via `file://` / headless verification) using a browser subagent or Playwright/Edge check: inspect hero layout against `demo_option_1_rotunda_1796797300319.jpg`, test Pause/Play button, zone buttons, scroll rotation through Counter → Aisles → Study Area, mobile `390×844` zero horizontal overflow, `prefers-reduced-motion: reduce` static visibility, and zero console/network errors.
- [ ] **Step 2:** Fix any visual, responsive, or console issues caught during verification and re-verify cleanly.
