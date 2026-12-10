# Granthika Landing Page — Design Specification

## 1. Intent & Why
**Granthika** is a smart book search and recommendation platform built specifically for the college's **Central Library**. This project is a **single static landing page** designed so students and judges look at it and immediately feel, *"this was built for OUR library,"* within 5 seconds.

To achieve instant recognition, the landing page avoids generic stock visuals and wraps the **7 cleaned Central Library photographs** directly inside an interactive, scroll-driven **CSS 3D Cylindrical Rotunda** modeled after the real library's materials and signage.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **5-second local recognition:** Showcase the actual Central Library zones (`ISSUES` / `RETURNS` curved teak desk, numbered aisles `1–4B` for `CSE (AI & ML)` and `CSE & IT`, yellow shelf index sheets, usage-charts whiteboard, `DIGITAL LIBRARY` entrance, blue study chairs, and `"All great leaders are great readers"` periodicals wall).
- **Hero:** Rotating 3D cylindrical library rotunda above a subtle granite floor reflection with the exact headline: **"Say what you need. We'll find the shelf."**
- **Scroll-driven rotation tour:** Smoothly rotate the 3D library stage through **01 Counter → 02 Aisles → 03 Study Area** as the visitor scrolls.
- **Closing section:** Crisp architectural close featuring the primary **"Try Granthika"** CTA button.
- **Mobile speed & accessibility:** 60fps compositor-driven motion on phones, keyboard-operable rotation pause/play control, and clean `prefers-reduced-motion` support.

### Non-Goals
- No live search input, book catalog database, recommendation engine, user accounts, or application screens ("Landing page only, no app features").
- No heavy WebGL / Three.js 3D mesh engine.
- No multi-page routing or backend server dependencies.

### Anti-Goals
- No generic AI SaaS templates (no neon purple/cyan gradients, no floating chatbot popups, no placeholder stock bookshelves).
- No scroll-jacking that traps touch scrolling or hides content at `opacity: 0` when motion is reduced or JS fails.

---

## 3. Constraints
- **Tech Stack:** Vanilla HTML5, CSS3 (`perspective`, `transform-style: preserve-3d`, custom properties), vanilla JavaScript (`<script defer>` classic IIFE so double-clicking `index.html` over `file://` works without ESM CORS blocks), and locally vendored lightweight **GSAP + ScrollTrigger** in `vendor/` (so demo day works offline too, with a graceful `IntersectionObserver` fallback if GSAP fails to load).
- **Color Palette (from the Central Library photos):**
  - **Granite Floor (Base):** `#111317` (surface `#181B21`, card `#1E222A`)
  - **Warm Teak (Frames & Desk Trim):** `#A66D38` (highlight `#C88A4F`)
  - **Archival Cream (Headline & Wall Tone):** `#F3ECD8` (muted `#B8B09C`)
  - **Royal Cobalt (Chairs & Department Badges):** `#1B4EC4` (hover `#2762E8`)
  - **Index-Card Yellow (Shelf Callouts):** `#EBD463` (ink `#15171C`)
  - **Olive-Slate Steel (Book Racks):** `#5E6463`
- **Performance & Accessibility:**
  - Animate only compositor properties (`transform`, `opacity`).
  - Copy the 7 already-sized `1024 × 460 px` panoramic library photos (`102–289 KB` each, `~1.26 MB` total) locally under `assets/library/` with explicit `width="1024" height="460"` attributes and `object-fit: cover` inside `2.226:1` containers to prevent CLS or sign cropping.
  - Visible **Pause rotation / Play rotation** `<button>` under the rotunda (WCAG 2.2.2), updating its label cleanly without combining `aria-pressed` with label swapping.
  - Respect `@media (prefers-reduced-motion: reduce)` and `window.matchMedia('(prefers-reduced-motion: reduce)')`: default to crisp static architectural chapter cards with zero 3D spinning, zero scroll pinning, and zero hidden `opacity: 0` states when reduced motion is preferred.

---

## 4. Chosen Approach (Option 1)

### Alternatives Considered
1. **CSS 3D Cylindrical Library Rotunda + Lightweight GSAP ScrollTrigger *(Selected)*** — Uses the 7 real photographs mounted on angled, teak-bordered 3D cylindrical plates (`preserve-3d`) over a dark granite floor reflection, paired with GSAP ScrollTrigger for pinned scroll rotation.
2. **Three.js WebGL 3D Library Diorama** — Volumetric miniature 3D room model; rejected due to larger mobile JS bundle, WebGL startup latency, and risk of low-poly meshes clashing visually with real photos.
3. **Pure CSS `scroll()` Timeline (Zero Libraries)** — Smallest footprint, but lacks damped scroll scrubbing and consistent pinning parity across mobile browsers.

### Why Option 1 Wins
Matches `demo_option_1_rotunda_1796797300319.jpg`: preserves razor-sharp photo details of actual library signage, stays lightweight and responsive on phones, supports pointer/touch drag and keyboard zone navigation, and degrades cleanly for `prefers-reduced-motion`.

---

## 5. Page Architecture & Asset Mapping

### Project Location, Source Assets & Visual Reference
- **Project root:** `C:\Users\JASHU\.gemini\antigravity\scratch\granthika\`
- **Approved visual reference:** `C:\Users\JASHU\.gemini\antigravity\brain\aceb8ef5-8865-4333-a560-1f6ef5130ac5\demo_option_1_rotunda_1796797300319.jpg` (defines the hero composition: headline centered directly above the 3D cylinder inside `100svh`, subtle granite floor reflection beneath the plates, cobalt header pill + button on top right, floating yellow callout overlapping the bottom-right edge of the center stage, and bottom zone track).
- **Source photographs (`1024 × 460 px` panoramic `2.226:1`, `102–289 KB` each):**
  1. `assets/library/01-counter-issues.jpg` ← `C:\Users\JASHU\.gemini\antigravity\brain\aceb8ef5-8865-4333-a560-1f6ef5130ac5\.user_uploaded\media_1796796913041_0c8b46a5.jpg`
  2. `assets/library/02-counter-returns.jpg` ← `C:\Users\JASHU\.gemini\antigravity\brain\aceb8ef5-8865-4333-a560-1f6ef5130ac5\.user_uploaded\media_1796796913020_fb140cf8.jpg`
  3. `assets/library/03-aisles-front.jpg` ← `C:\Users\JASHU\.gemini\antigravity\brain\aceb8ef5-8865-4333-a560-1f6ef5130ac5\.user_uploaded\media_1796796912903_2a1ad5ed.jpg`
  4. `assets/library/04-aisles-perspective.jpg` ← `C:\Users\JASHU\.gemini\antigravity\brain\aceb8ef5-8865-4333-a560-1f6ef5130ac5\.user_uploaded\media_1796796912969_3426a705.jpg`
  5. `assets/library/05-reference-digital.jpg` ← `C:\Users\JASHU\.gemini\antigravity\brain\aceb8ef5-8865-4333-a560-1f6ef5130ac5\.user_uploaded\media_1796796913066_cf41aa7a.jpg`
  6. `assets/library/06-study-hall.jpg` ← `C:\Users\JASHU\.gemini\antigravity\brain\aceb8ef5-8865-4333-a560-1f6ef5130ac5\.user_uploaded\media_1796796913025_096f7bd9.jpg`
  7. `assets/library/07-periodicals-wall.jpg` ← `C:\Users\JASHU\.gemini\antigravity\brain\aceb8ef5-8865-4333-a560-1f6ef5130ac5\.user_uploaded\media_1796796913049_c2559aa4.jpg`
- **Core files:** `index.html`, `styles.css`, `app.js`, and `vendor/gsap.min.js` + `vendor/ScrollTrigger.min.js`.

### Architecture & Interaction Choices *(Architect Calls)*
- **Single Shared 3D Rotunda Stage (`#experience`):** One sticky 3D cylindrical stage spans both `#hero` and `#tour` (`#tour-chapters` scrolls cleanly alongside/below the stage). That keeps GPU texture memory to 7 images total, eliminates visual cuts when scrolling from Hero into the Tour, and ensures `prefers-reduced-motion: reduce` displays each of the 7 photos once (never duplicated).
- **Granite Floor Reflection:** Rendered cleanly via a lightweight dark granite radial reflection plane plus subtle mirrored pseudo-fade (`opacity: 0.22`, `pointer-events: none`, `aria-hidden="true"`) beneath the active front plates on capable viewports without duplicating full 7-image high-res DOM nodes.
- **Responsive Scroll Choreography (`ScrollTrigger.matchMedia`):**
  - *Desktop/Tablet (`min-width: 768px` and `min-height: 620px`, `prefers-reduced-motion: no-preference`):* Pin the `#experience` viewport cleanly across the 3 Tour chapters (`pin: true`, `anticipatePin: 1`) while scroll drives continuous 3D cylinder rotation through `Counter → Aisles → Study Area`.
  - *Phones / Short Viewports (`< 768px` or `< 620px` height, `prefers-reduced-motion: no-preference`):* Skip GSAP `pin: true` (prevents iOS Safari toolbar resize jumpiness and touch traps). Keep the compact 3D rotunda `position: sticky` in the top viewport (`~40svh`) and scrub rotation smoothly (`ScrollTrigger.config({ ignoreMobileResize: true })`) as chapter cards scroll underneath.
  - *Reduced Motion (`prefers-reduced-motion: reduce`):* No 3D rotation, no pinning, no hidden opacity states; Hero shows the headline + primary Aisle 3 hero view, and the 3 chapters below present all 7 photos cleanly in static architectural rows (`2 + 2 + 3`).
- **Input Arbitration (Pause/Play, Bottom Track, Drag vs. Scroll):**
  - **Pause rotation / Play rotation (`<button>`):** Halts/resumes Hero ambient auto-spin (WCAG 2.2.2) and centers the nearest zone cleanly. User-initiated navigation (prev/next buttons, zone track clicks, and `#tour` scroll-driven chapters) continues to respond.
  - **Bottom Zone Track (`01 COUNTER — 02 AISLES — 03 STUDY AREA`):** Interactive `<button>` zone selector tabs in Hero (clicking rotates smoothly to Facet `0`, `2`, or `5` and updates `aria-current="true"`), synchronized live with chapter progress during `#tour`.
  - **Drag vs. Scroll Handoff:** Horizontal pointer/touch swipe rotates the cylinder smoothly while in `#hero`; once scroll enters `#tour`, scroll progress smoothly blends any drag offset back to `0` across the shortest `360°` angular delta so the tour always lands squarely on `01 Counter → 02 Aisles → 03 Study Area`.

### Factual 7-Facet Cylinder & Chapter Mapping
All zone titles and subtitles come strictly from visible signage in the 7 library photographs (no invented floor numbers or call numbers):
1. **Facet 0 (`01-counter-issues.jpg`) — Chapter `01 COUNTER`:** `CIRCULATION DESK · ISSUES` — `Central Library · Teak Counter & Book Cart`
2. **Facet 1 (`02-counter-returns.jpg`) — Chapter `01 COUNTER`:** `CIRCULATION DESK · RETURNS` — `Silence Zone · Check-in & Return Bay`
3. **Facet 2 (`03-aisles-front.jpg`, Hero starting center facet) — Chapter `02 AISLES`:** `AISLE 3 · CSE (AI & ML)` — `Stacks 1–4B · Computer Science & IT`
4. **Facet 3 (`04-aisles-perspective.jpg`) — Chapter `02 AISLES`:** `AISLE 4 · CSE & IT` — `Bays 4-A & 4-B · Yellow Index Guides`
5. **Facet 4 (`05-reference-digital.jpg`) — Chapter `03 STUDY AREA`:** `REFERENCE & DIGITAL WING` — `GATE Racks · Digital Library Entrance`
6. **Facet 5 (`06-study-hall.jpg`) — Chapter `03 STUDY AREA`:** `STUDY HALL · QR DIRECTORY` — `Reading Tables · Royal-Blue Chairs`
7. **Facet 6 (`07-periodicals-wall.jpg`) — Chapter `03 STUDY AREA`:** `PERIODICALS & JOURNALS` — `News Papers & Magazines Room`

### Page Flow
1. **Top Navigation Bar:** Minimal fixed bar (`height ~60px`) with `GRANTHIKA` serif wordmark on the left; cobalt pill `CENTRAL LIBRARY · AISLES 1–4B` (hidden below `480px`) and `Try Granthika` anchor button on the right.
2. **Hero Stage (`#hero`, top of `#experience`, `100svh`):**
   - Headline centered above the 3D cylinder matching `demo_option_1_rotunda_1796797300319.jpg`: *"Say what you need."* (italic serif) / **"We'll find the shelf."** (sans).
   - **7-Facet 3D Cylindrical Rotunda:** Facets placed around `360°` (`51.43°` apart) starting with **Facet 2 (`AISLE 3 · CSE (AI & ML)`)** dead center, flanked by `Counter` facets curving left and `Aisle 4 / Study Area` facets curving right.
   - **Dynamic Index-Card Yellow Callout:** Overlapping the lower-right corner of the front-active stage, updating cleanly as facets rotate.
   - **Controls:** Ambient slow spin (`no-preference` only), horizontal pointer/touch swipe, Previous/Next `<button>` controls, visible `Pause rotation` / `Play rotation` button, and interactive `01 COUNTER — 02 AISLES — 03 STUDY AREA` zone buttons.
3. **Scroll-Driven Rotation Tour (`#tour`, inside `#experience`):**
   - Scrolling rotates the shared 3D cylinder sequentially from **01 · The Circulation Counter** (`Facets 0–1`) → **02 · The Numbered Stacks** (`Facets 2–3`) → **03 · Study Area, Digital Library & Periodicals** (`Facets 4–6`), updating the chapter editorial card and yellow shelf callout in sync.
4. **Closing Section (`#try-granthika`):**
   - Centered architectural dark-granite card accented with warm teak border and index-card yellow stamp (`CENTRAL LIBRARY · READY FOR YOU`), short closing line (*"Every rack, aisle, and reading table — mapped to what you're looking for."*), and the prominent **`Try Granthika`** CTA button.
   - *Builder Call on CTA Target:* Wire `Try Granthika` via a single top-level `GRANTHIKA_APP_URL` constant / `href` (`#try-granthika` with an unobtrusive status notice until a live app URL is inserted).

---

## 6. Left to the Builder
- Exact typography pairing (fast Google Fonts with `display=swap` + crisp system serif/sans fallback), spacing scale, and responsive cylinder width/radius `ResizeObserver` sizing.
- Exact GSAP ScrollTrigger scrub timing, shortest-path angular blending on `#hero` → `#tour` handoff, spring-damped drag inertia, and browser verification across desktop + mobile viewport sizes + `prefers-reduced-motion: reduce`.
