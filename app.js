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
