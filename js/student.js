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
    openBookId: null,
    drawerFeedback: null,
    requestedQueries: new Set()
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
    const roll = session ? session.identifier : "";
    const activeBorrow = state.borrows.find(
      (br) =>
        br.bookId === book.id &&
        br.status !== "returned" &&
        roll &&
        String(br.rollNumber || "").toLowerCase() === roll.toLowerCase()
    );
    const waitingAlert = state.alerts.find(
      (a) => a.bookId === book.id && a.rollNumber === roll && a.status === "Waiting"
    );
    const similar = Engine.getSimilarBooks(book, state.books, 3);
    const feedback =
      studentState.drawerFeedback && studentState.drawerFeedback.bookId === book.id
        ? studentState.drawerFeedback
        : null;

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
        ${
          inStock
            ? `<button type="button" class="btn btn-primary" id="drawer-reserve-btn" ${activeBorrow ? "disabled" : ""}>
                ${
                  activeBorrow
                    ? activeBorrow.status === "reserved"
                      ? "24h Hold Active"
                      : "Already Borrowed"
                    : "Reserve for Pickup (24h Hold)"
                }
              </button>`
            : ""
        }
        <button type="button" class="btn ${isSaved ? "btn-brass" : "btn-ghost"}" id="drawer-save-btn">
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
      ${
        feedback
          ? `<div class="notice-bar" role="status" style="${
              feedback.ok
                ? "border-color: var(--teal); color: var(--teal);"
                : "border-color: var(--danger); color: var(--danger);"
            }">${esc(feedback.message)}</div>`
          : ""
      }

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

    const reserveBtn = bookDrawerPanel.querySelector("#drawer-reserve-btn");
    if (reserveBtn) {
      reserveBtn.addEventListener("click", async () => {
        reserveBtn.disabled = true;
        reserveBtn.textContent = "Reserving…";
        const res = await Store.reserveBook(book.id);
        studentState.drawerFeedback = {
          bookId: book.id,
          ok: Boolean(res && res.ok),
          message: (res && res.message) || "Could not reserve book."
        };
        renderDrawerContent(book.id);
      });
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
    if (studentState.openBookId !== bookId) {
      studentState.drawerFeedback = null;
    }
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
          <button type="button" class="prompt-chip js-sample-prompt" data-prompt="machine learning">machine learning</button>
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
                  : renderZeroMatchEmptyState(state.books.length)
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

    bindEmptyStateControls(mainEl);
  }

  function renderZeroMatchEmptyState(totalCount) {
    const cleanQ = studentState.query.trim();
    const validRequest = Boolean(
      cleanQ && typeof Store.isValidBookDemandQuery === "function" && Store.isValidBookDemandQuery(cleanQ)
    );
    const alreadyRequested = validRequest && studentState.requestedQueries.has(cleanQ.toLowerCase());

    if (!validRequest) {
      return `<div class="empty-state">
        <h3>No matching books found</h3>
        <p>We searched all ${totalCount} Central Library titles. Try a full subject name or book title, or clear active filters.</p>
        <button type="button" class="btn btn-ghost" id="empty-reset-btn">Show all recommendations</button>
      </div>`;
    }

    return `<div class="empty-state">
      <h3>No matching books on the shelf yet</h3>
      <p>We searched all ${totalCount} Central Library titles for “${esc(cleanQ)}”. Want librarians to consider stocking it?</p>
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.65rem; margin-top:0.4rem;">
        <button type="button" class="btn ${alreadyRequested ? "btn-ghost" : "btn-primary"}" id="empty-request-btn" data-query="${esc(cleanQ)}" ${alreadyRequested ? "disabled" : ""}>
          ${alreadyRequested ? "Requested ✓" : "Request this title for the library"}
        </button>
        <button type="button" class="btn btn-ghost" id="empty-reset-btn">Show all recommendations</button>
      </div>
    </div>`;
  }

  function bindEmptyStateControls(mainEl) {
    const reqBtn = mainEl.querySelector("#empty-request-btn");
    if (reqBtn) {
      reqBtn.addEventListener("click", async () => {
        const q = reqBtn.dataset.query || studentState.query.trim();
        if (!q || studentState.requestedQueries.has(q.toLowerCase())) return;
        reqBtn.disabled = true;
        reqBtn.textContent = "Requesting…";
        const dept = studentState.filters.department !== "All" ? studentState.filters.department : "General";
        const res = await Store.requestTopicForLibrary(q, dept);
        if (res && res.ok) {
          studentState.requestedQueries.add(q.toLowerCase());
          reqBtn.textContent = "Requested ✓";
          reqBtn.classList.remove("btn-primary");
          reqBtn.classList.add("btn-ghost");
        } else {
          reqBtn.disabled = false;
          reqBtn.textContent = "Request this title for the library";
        }
      });
    }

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
          : renderZeroMatchEmptyState(state.books.length)
      }
    `;

    bindSearchAndFilterControls(mainEl, "browse");
    bindEmptyStateControls(mainEl);
  }

  function renderMyLibrary(state, session, mainEl) {
    const roll = session ? session.identifier : "";
    const activeBorrows = state.borrows.filter(
      (br) =>
        br.status !== "returned" &&
        roll &&
        String(br.rollNumber || "").toLowerCase() === roll.toLowerCase()
    );
    const savedBooks = state.savedBookIds
      .map((id) => Store.getBookById(id))
      .filter(Boolean);

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>My Library</h1>
          <p>Active checkouts, 24h pickup holds, saved books, and your recent searches.</p>
        </div>
      </div>

      <div class="two-col-stack">
        <section class="surface-card" aria-label="Currently Borrowed and Reserved">
          <div class="section-header" style="margin-bottom:0.9rem;">
            <div>
              <h2>Currently Borrowed &amp; Reserved</h2>
              <p>${activeBorrows.length} active ${activeBorrows.length === 1 ? "item" : "items"} · Limit: ${Number((session && session.maxBooks) || 2)} books</p>
            </div>
          </div>
          ${
            activeBorrows.length
              ? `<ul class="alerts-list">
                  ${activeBorrows
                    .map((br) => {
                      const b = Store.getBookById(br.bookId);
                      const isHold = br.status === "reserved";
                      return `<li class="alert-row">
                        <div class="alert-meta">
                          <strong>${esc(b ? b.title : br.bookId)}</strong>
                          <span>
                            ${b ? `${esc(b.author)} · ` : ""}
                            ${br.dueAt ? (isHold ? `Hold expires ${esc(br.dueAt)}` : `Due ${esc(br.dueAt)}`) : `Since ${esc(br.issuedAt)}`}
                          </span>
                        </div>
                        <div style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
                          ${b ? `<span class="rack-chip">Rack ${esc(b.rack)} · Shelf ${esc(b.shelf)}</span>` : ""}
                          <span class="hold-badge">${isHold ? "24h Hold" : "Issued"}</span>
                          ${b ? `<button type="button" class="btn btn-ghost btn-sm js-open-book" data-book-id="${esc(b.id)}">Details</button>` : ""}
                        </div>
                      </li>`;
                    })
                    .join("")}
                </ul>`
              : `<p style="margin:0; color:var(--text-secondary);">No active borrows or pickup holds. Open any available book and click “Reserve for Pickup (24h Hold)”.</p>`
          }
        </section>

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
      if (session.role !== "student" && session.role !== "lecturer") {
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
        renderMyLibrary(state, session, mainEl);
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
      if (!session || (session.role !== "student" && session.role !== "lecturer")) return;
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
