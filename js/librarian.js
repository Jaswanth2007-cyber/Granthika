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
    editingBookId: null,
    scannerMode: "return",
    scanBanner: null,
    scanStudentRoll: "",
    scanQuotaInfo: null,
    pendingReturnBookId: null
  };

  const bookFormDialog = document.getElementById("book-form-dialog");
  const bookFormPanel = document.getElementById("book-form-panel");
  const qrScannerDialog = document.getElementById("qr-scanner-dialog");
  const qrScannerPanel = document.getElementById("qr-scanner-panel");
  const bookQrDialog = document.getElementById("book-qr-dialog");
  const bookQrPanel = document.getElementById("book-qr-panel");

  let activeQrInstance = null;

  function esc(str) {
    return global.GranthikaShell ? global.GranthikaShell.escapeHTML(str) : String(str ?? "");
  }

  function refresh() {
    if (global.GranthikaShell) {
      global.GranthikaShell.renderCurrentPage();
    }
  }

  function playConfirmBeep(kind) {
    try {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      if (kind === "prompt") {
        osc.frequency.setValueAtTime(520, now);
      } else {
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.setValueAtTime(1175, now + 0.08);
      }
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
      global.setTimeout(() => {
        try { ctx.close(); } catch (_) {}
      }, 300);
    } catch (_) {}
  }

  function suggestPlacementFromMetadata(meta) {
    const blob = [meta.title, meta.subject, meta.description, ...(meta.tags || [])]
      .join(" ")
      .toLowerCase();

    if (/(\bdbms\b|database|\bsql\b|artificial intelligence|\bai\b|machine learning|deep learning|neural|data science|data mining)/i.test(blob)) {
      return { department: "CSE", rack: "3", shelf: "S2", subjectFallback: "DBMS / AI" };
    }
    if (/(algorithm|data structure|operating system|compiler|network|python|programming|\bdsa\b|software engineering|computer organization)/i.test(blob)) {
      return { department: "CSE", rack: "4-A", shelf: "S1", subjectFallback: "Computer Science" };
    }
    if (/(\bece\b|electronic|vlsi|signal|analog|digital logic|microcontroller|8051|embedded|communication|antenna|electromagnetic|cmos)/i.test(blob)) {
      return { department: "ECE", rack: "2", shelf: "S1", subjectFallback: "Electronics & Communication" };
    }
    if (/(\beee\b|power system|power electronics|control system|electrical|machinery|circuit|switchgear|smart grid)/i.test(blob)) {
      return { department: "EEE", rack: "1", shelf: "S1", subjectFallback: "Electrical Engineering" };
    }
    if (/(mech|mechanical|thermodynamic|fluid|strength of material|machine design|heat transfer|manufacturing|cad|cam|civil|structural|concrete|soil|surveying|highway|steel)/i.test(blob)) {
      return { department: "MECH", rack: "5-A", shelf: "S1", subjectFallback: "Mechanical & Civil" };
    }
    if (/(math|calculus|algebra|aptitude|gate|physics|chemistry|english|research|probability|statistics)/i.test(blob)) {
      return { department: "General", rack: "REF-1", shelf: "S1", subjectFallback: "General Reference" };
    }
    return { department: "General", rack: "REF-1", shelf: "S1", subjectFallback: "General Reference" };
  }

  async function fetchIsbnMetadata(rawIsbn) {
    const isbn = Store.normalizeIsbn(rawIsbn);
    if (isbn.length < 10) return null;

    // 1. Primary: Open Library Books API
    try {
      const olUrl = `https://openlibrary.org/api/books?bibkeys=ISBN:${encodeURIComponent(isbn)}&format=json&jscmd=data`;
      const olResp = await fetch(olUrl);
      if (olResp.ok) {
        const olJson = await olResp.json();
        const entry = olJson && olJson["ISBN:" + isbn];
        if (entry && entry.title) {
          const subjects = Array.isArray(entry.subjects) ? entry.subjects.map((s) => s.name).filter(Boolean) : [];
          const publishers = Array.isArray(entry.publishers) ? entry.publishers.map((p) => p.name).filter(Boolean) : [];
          const authors = Array.isArray(entry.authors) ? entry.authors.map((a) => a.name).filter(Boolean) : [];
          return {
            isbn,
            source: "Open Library",
            title: entry.title,
            author: authors.join(", ") || "Unknown Author",
            publisher: publishers[0] || "",
            subject: subjects[0] || "",
            tags: subjects.slice(0, 6).map((s) => s.toLowerCase()),
            description: entry.subtitle || (subjects.length ? `Covers ${subjects.slice(0, 4).join(", ")}.` : "")
          };
        }
      }
    } catch (_) {}

    // 2. Fallback: Google Books Volumes API
    try {
      const gbUrl = `https://www.googleapis.com/books/v1/volumes?q=isbn:${encodeURIComponent(isbn)}`;
      const gbResp = await fetch(gbUrl);
      if (gbResp.ok) {
        const gbJson = await gbResp.json();
        const info = gbJson && Array.isArray(gbJson.items) && gbJson.items[0] && gbJson.items[0].volumeInfo;
        if (info && info.title) {
          const categories = Array.isArray(info.categories) ? info.categories : [];
          return {
            isbn,
            source: "Google Books",
            title: info.title,
            author: Array.isArray(info.authors) ? info.authors.join(", ") : "Unknown Author",
            publisher: info.publisher || "",
            subject: categories[0] || "",
            tags: categories.slice(0, 5).map((c) => c.toLowerCase()),
            description: info.description ? String(info.description).slice(0, 320) : ""
          };
        }
      }
    } catch (_) {}

    return null;
  }

  async function stopCameraScanner() {
    if (activeQrInstance) {
      try {
        if (activeQrInstance.isScanning) {
          await activeQrInstance.stop();
        }
      } catch (_) {}
      try {
        activeQrInstance.clear();
      } catch (_) {}
      activeQrInstance = null;
    }
  }

  function closeCameraScanner() {
    stopCameraScanner();
    if (qrScannerDialog && qrScannerDialog.open) {
      qrScannerDialog.close();
    }
  }

  async function openCameraScanner({ title, hint, onDetected }) {
    if (!qrScannerDialog || !qrScannerPanel) return;
    await stopCameraScanner();

    qrScannerPanel.innerHTML = `
      <div class="drawer-top-bar">
        <span class="drawer-kicker">CAMERA QR / BARCODE SCANNER</span>
        <button type="button" class="icon-trigger" id="qr-scan-close" aria-label="Close scanner">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <div style="display:flex; flex-direction:column; gap:0.85rem;">
        <div>
          <h3 style="margin:0; font-family:var(--font-serif); font-weight:400; font-size:1.35rem;">${esc(title || "Scan Barcode or QR Code")}</h3>
          <p style="margin:0.25rem 0 0; color:var(--text-secondary); font-size:0.86rem;">${esc(hint || "Hold the book barcode or Granthika QR steady in front of your camera.")}</p>
        </div>
        <div id="qr-reader-mount"></div>
        <p id="qr-cam-status" style="margin:0; font-size:0.84rem; color:var(--text-secondary);">Starting camera…</p>
        <form id="qr-manual-fallback-form" class="isbn-lookup-row">
          <input id="qr-manual-input" type="text" placeholder="Or type/paste ISBN / GRANTHIKA:BOOK:bk-001">
          <button type="submit" class="btn btn-primary btn-sm">Apply scan</button>
        </form>
      </div>
    `;

    qrScannerPanel.querySelector("#qr-scan-close").addEventListener("click", closeCameraScanner);
    qrScannerPanel.querySelector("#qr-manual-fallback-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = qrScannerPanel.querySelector("#qr-manual-input").value.trim();
      if (!val) return;
      closeCameraScanner();
      onDetected(val);
    });

    if (!qrScannerDialog.open) {
      qrScannerDialog.showModal();
    }

    const statusEl = qrScannerPanel.querySelector("#qr-cam-status");
    if (typeof global.Html5Qrcode !== "function") {
      if (statusEl) statusEl.textContent = "Camera scanner library unavailable offline. Use a USB scanner or enter the code below.";
      return;
    }

    try {
      const qr = new global.Html5Qrcode("qr-reader-mount");
      activeQrInstance = qr;
      let handled = false;
      const onSuccess = (decodedText) => {
        if (handled) return;
        handled = true;
        closeCameraScanner();
        onDetected(decodedText);
      };
      const config = { fps: 12, qrbox: { width: 240, height: 180 } };

      try {
        await qr.start({ facingMode: "environment" }, config, onSuccess);
        if (statusEl) statusEl.textContent = "Camera active — point at a QR code or ISBN-13 barcode.";
      } catch (_) {
        const cams = await global.Html5Qrcode.getCameras();
        if (cams && cams.length) {
          await qr.start(cams[0].id, config, onSuccess);
          if (statusEl) statusEl.textContent = "Camera active — point at a QR code or ISBN-13 barcode.";
        } else {
          if (statusEl) statusEl.textContent = "No camera detected. You can use a USB barcode scanner or type the code below.";
        }
      }
    } catch (err) {
      if (statusEl) {
        statusEl.textContent = "Camera permission blocked or unavailable (" + ((err && err.message) || "no device") + "). Enter code below or use USB scanner.";
      }
    }
  }

  if (qrScannerDialog) {
    qrScannerDialog.addEventListener("click", (e) => {
      if (e.target === qrScannerDialog) closeCameraScanner();
    });
    qrScannerDialog.addEventListener("close", () => {
      stopCameraScanner();
    });
  }

  function openBookQrModal(bookId) {
    if (!bookQrDialog || !bookQrPanel) return;
    const book = Store.getBookById(bookId);
    if (!book) return;
    const qrData = "GRANTHIKA:BOOK:" + book.id;
    const qrSrc = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" + encodeURIComponent(qrData);

    bookQrPanel.innerHTML = `
      <div class="drawer-top-bar">
        <span class="drawer-kicker">BOOK DEMO QR LABEL</span>
        <button type="button" class="icon-trigger" id="book-qr-close" aria-label="Close QR modal">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <div class="qr-modal-box">
        <div class="qr-modal-frame">
          <img src="${esc(qrSrc)}" width="220" height="220" alt="QR code for ${esc(book.title)}">
        </div>
        <div>
          <h3 style="margin:0; font-family:var(--font-serif); font-weight:400; font-size:1.35rem;">${esc(book.title)}</h3>
          <p style="margin:0.25rem 0 0; color:var(--text-secondary); font-size:0.86rem;">${esc(book.author)}</p>
        </div>
        <div class="qr-code-pill">${esc(qrData)}</div>
        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:0.5rem;">
          <span class="rack-chip">Rack ${esc(book.rack)} · Shelf ${esc(book.shelf)}</span>
          <span class="rack-chip">ISBN: ${esc(book.isbn || "Not assigned")}</span>
        </div>
        <div style="display:flex; gap:0.6rem; margin-top:0.35rem;">
          <button type="button" class="btn btn-ghost btn-sm" id="book-qr-copy">Copy QR Payload</button>
          <button type="button" class="btn btn-primary btn-sm" id="book-qr-done">Done</button>
        </div>
      </div>
    `;

    const closeModal = () => {
      if (bookQrDialog.open) bookQrDialog.close();
    };
    bookQrPanel.querySelector("#book-qr-close").addEventListener("click", closeModal);
    bookQrPanel.querySelector("#book-qr-done").addEventListener("click", closeModal);
    bookQrPanel.querySelector("#book-qr-copy").addEventListener("click", async (e) => {
      try {
        await navigator.clipboard.writeText(qrData);
        e.target.textContent = "Copied ✓";
      } catch (_) {}
    });

    if (!bookQrDialog.open) {
      bookQrDialog.showModal();
    }
  }

  if (bookQrDialog) {
    bookQrDialog.addEventListener("click", (e) => {
      if (e.target === bookQrDialog) bookQrDialog.close();
    });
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
        <div class="isbn-lookup-box">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
            <label for="bf-isbn" style="margin:0; font-size:0.78rem; font-weight:700; text-transform:uppercase; letter-spacing:0.06em;">ISBN Barcode Scan / Lookup</label>
            <button type="button" class="btn btn-brass btn-sm" id="bf-cam-scan-btn">Scan with Camera</button>
          </div>
          <div class="isbn-lookup-row">
            <input id="bf-isbn" type="text" inputmode="numeric" value="${esc(val("isbn", ""))}" placeholder="Scan 10/13-digit ISBN or press Enter" ${book ? "" : "autofocus"}>
            <button type="button" class="btn btn-ghost btn-sm" id="bf-isbn-lookup-btn">Lookup ISBN</button>
          </div>
          <div id="bf-isbn-status" style="font-size:0.82rem; color:var(--text-secondary);"></div>
        </div>

        <div class="field" style="margin:0;">
          <label for="bf-title">Book Title</label>
          <input id="bf-title" required value="${esc(val("title", ""))}" placeholder="e.g. Programming Rust">
        </div>

        <div class="form-grid-2">
          <div class="field" style="margin:0;">
            <label for="bf-author">Author(s)</label>
            <input id="bf-author" required value="${esc(val("author", ""))}" placeholder="e.g. Jim Blandy, Jason Orendorff">
          </div>
          <div class="field" style="margin:0;">
            <label for="bf-publisher">Publisher</label>
            <input id="bf-publisher" value="${esc(val("publisher", ""))}" placeholder="e.g. O'Reilly Media">
          </div>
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

    const isbnInput = bookFormPanel.querySelector("#bf-isbn");
    const isbnLookupBtn = bookFormPanel.querySelector("#bf-isbn-lookup-btn");
    const isbnStatusEl = bookFormPanel.querySelector("#bf-isbn-status");
    const camScanBtn = bookFormPanel.querySelector("#bf-cam-scan-btn");
    let lastLookedIsbn = "";

    async function runIsbnLookup(rawVal) {
      const cleanIsbn = Store.normalizeIsbn(rawVal !== undefined ? rawVal : isbnInput.value);
      if (cleanIsbn.length < 10) {
        isbnStatusEl.innerHTML = `<span>Enter or scan a valid 10- or 13-digit ISBN.</span>`;
        return;
      }
      isbnInput.value = cleanIsbn;
      lastLookedIsbn = cleanIsbn;

      // 1. Check existing catalogue first to prevent duplicates
      const existing = Store.findBookByScanCode(cleanIsbn);
      if (existing && (!libState.editingBookId || existing.id !== libState.editingBookId)) {
        playConfirmBeep("prompt");
        isbnStatusEl.innerHTML = `
          <div class="isbn-match-box">
            <strong>Already in catalogue: ${esc(existing.title)}</strong>
            <span>Rack ${esc(existing.rack)} · Shelf ${esc(existing.shelf)} · ${existing.availableCopies}/${existing.totalCopies} copies</span>
            <div>
              <button type="button" class="btn btn-primary btn-sm" id="bf-plus-one-btn">+1 Copy to Existing Book</button>
            </div>
          </div>
        `;
        const plusBtn = isbnStatusEl.querySelector("#bf-plus-one-btn");
        if (plusBtn) {
          plusBtn.addEventListener("click", async () => {
            plusBtn.disabled = true;
            await Store.updateBook(existing.id, {
              totalCopies: existing.totalCopies + 1,
              availableCopies: existing.availableCopies + 1
            });
            playConfirmBeep("success");
            libState.statusNotice = `Added +1 copy to "${existing.title}" (${existing.availableCopies}/${existing.totalCopies} available).`;
            closeForm();
            refresh();
          });
        }
        return;
      }

      // 2. Fetch external metadata (Open Library -> Google Books fallback)
      isbnStatusEl.textContent = "Fetching metadata from Open Library / Google Books…";
      const meta = await fetchIsbnMetadata(cleanIsbn);
      if (!meta) {
        isbnStatusEl.textContent = "No external record found for ISBN " + cleanIsbn + ". Fill fields manually below.";
        return;
      }

      const placement = suggestPlacementFromMetadata(meta);
      bookFormPanel.querySelector("#bf-title").value = meta.title || "";
      bookFormPanel.querySelector("#bf-author").value = meta.author || "";
      bookFormPanel.querySelector("#bf-publisher").value = meta.publisher || "";
      bookFormPanel.querySelector("#bf-subject").value = meta.subject || placement.subjectFallback;
      bookFormPanel.querySelector("#bf-dept").value = placement.department;
      bookFormPanel.querySelector("#bf-rack").value = placement.rack;
      bookFormPanel.querySelector("#bf-shelf").value = placement.shelf;
      if (Array.isArray(meta.tags) && meta.tags.length) {
        bookFormPanel.querySelector("#bf-tags").value = meta.tags.join(", ");
      }
      if (meta.description) {
        bookFormPanel.querySelector("#bf-desc").value = meta.description;
      }

      playConfirmBeep("success");
      isbnStatusEl.innerHTML = `<span style="color:var(--success-500);">Auto-filled from ${esc(meta.source)} · Suggested ${esc(placement.department)} (Rack ${esc(placement.rack)} · ${esc(placement.shelf)}). Confirm copies and save.</span>`;
      const totalEl = bookFormPanel.querySelector("#bf-total");
      if (totalEl) totalEl.focus();
    }

    if (isbnInput) {
      isbnInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          runIsbnLookup(isbnInput.value);
        }
      });
      isbnInput.addEventListener("input", () => {
        const clean = Store.normalizeIsbn(isbnInput.value);
        if ((clean.length === 10 || clean.length === 13) && clean !== lastLookedIsbn) {
          runIsbnLookup(clean);
        }
      });
    }
    if (isbnLookupBtn) {
      isbnLookupBtn.addEventListener("click", () => runIsbnLookup(isbnInput.value));
    }
    if (camScanBtn) {
      camScanBtn.addEventListener("click", () => {
        openCameraScanner({
          title: "Scan Book ISBN Barcode",
          hint: "Hold the ISBN-13 or ISBN-10 barcode inside the frame.",
          onDetected(code) {
            if (!bookFormDialog.open) bookFormDialog.showModal();
            isbnInput.value = Store.normalizeIsbn(code);
            runIsbnLookup(isbnInput.value);
          }
        });
      });
    }

    bookFormPanel.querySelector("#lib-book-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const total = Math.max(1, Number(bookFormPanel.querySelector("#bf-total").value) || 1);
      const avail = Math.max(0, Math.min(total, Number(bookFormPanel.querySelector("#bf-avail").value) || 0));

      const payload = {
        isbn: bookFormPanel.querySelector("#bf-isbn").value.trim(),
        title: bookFormPanel.querySelector("#bf-title").value.trim(),
        author: bookFormPanel.querySelector("#bf-author").value.trim(),
        publisher: bookFormPanel.querySelector("#bf-publisher").value.trim(),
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
        const updated = await Store.updateBook(libState.editingBookId, payload);
        libState.statusNotice = updated ? `Updated "${payload.title}" in the catalogue.` : "Could not update book.";
      } else {
        const added = await Store.addBook(payload);
        libState.statusNotice = added
          ? `Added "${payload.title}" — now listed under New arrivals in the notification bell.`
          : "Could not add book.";
      }
      closeForm();
      if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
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
                            <button type="button" class="btn btn-ghost btn-sm js-book-qr" data-book-id="${esc(b.id)}">QR</button>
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

    mainEl.querySelectorAll(".js-book-qr").forEach((btn) => {
      btn.addEventListener("click", () => openBookQrModal(btn.dataset.bookId));
    });

    mainEl.querySelectorAll(".js-edit-book").forEach((btn) => {
      btn.addEventListener("click", () => openBookFormDialog(btn.dataset.bookId));
    });

    mainEl.querySelectorAll(".js-del-book").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const b = Store.getBookById(btn.dataset.bookId);
        const ok = await Store.deleteBook(btn.dataset.bookId);
        libState.statusNotice = ok && b ? `Removed "${b.title}" from the catalogue.` : "Book removed.";
        if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
      });
    });
  }

  // =========================================================================
  // 3. Issue and Return Desk (with 1-Scan Return & 2-Scan Issue Automation)
  // =========================================================================
  function renderIssueReturn(state, mainEl) {
    const issuableBooks = state.books.filter((b) => b.availableCopies > 0);
    const returnableBooks = state.books.filter((b) => b.availableCopies < b.totalCopies || state.alerts.some((a) => a.bookId === b.id && a.status === "Waiting"));
    const pendingHolds = (state.borrows || []).filter((br) => br.status === "reserved");
    const activeLoans = (state.borrows || []).filter((br) => br.status === "issued" || (!br.status && !br.returned));
    const isReturnMode = libState.scannerMode !== "issue";

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Issue and Return</h1>
          <p>Scan QR / ISBN barcodes for 1-scan return and 2-scan issue, or manage holds manually.</p>
        </div>
      </div>

      ${libState.statusNotice ? `<div class="notice-bar" role="status">${esc(libState.statusNotice)}</div>` : ""}

      <section class="surface-card scanner-counter-card" aria-label="Smart QR and Barcode Counter">
        <div class="scanner-head">
          <div>
            <h2 style="margin:0; font-family:var(--font-serif); font-weight:400; font-size:1.5rem;">Smart QR / Barcode Counter</h2>
            <p style="margin:0.2rem 0 0; color:var(--text-secondary); font-size:0.86rem;">
              ${isReturnMode ? "1-Scan Return: scan Book QR or ISBN to identify the borrower and check in immediately." : "2-Scan Issue: Scan 1 = Student ID barcode, Scan 2 = Book QR or ISBN."}
            </p>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.55rem; align-items:center;">
            <div class="scanner-mode-tabs" role="group" aria-label="Scanner mode">
              <button type="button" class="scanner-mode-btn" id="mode-1scan-return" aria-pressed="${isReturnMode}">1-Scan Return</button>
              <button type="button" class="scanner-mode-btn" id="mode-2scan-issue" aria-pressed="${!isReturnMode}">2-Scan Issue</button>
            </div>
            <button type="button" class="btn btn-brass btn-sm" id="desk-cam-scan-btn">Open Camera Scanner</button>
          </div>
        </div>

        ${
          libState.scanBanner
            ? `<div class="scan-banner ${libState.scanBanner.tone === "success" ? "is-success" : libState.scanBanner.tone === "error" ? "is-error" : "is-warn"}" role="status">${esc(libState.scanBanner.text)}</div>`
            : ""
        }

        <div class="split-grid-2" style="margin-bottom:0;">
          <div class="field" style="margin:0;">
            <label for="desk-student-scan">${isReturnMode ? "Student ID / Roll Number (only if disambiguating)" : "Scan 1 · Student ID / Roll Number"}</label>
            <input id="desk-student-scan" type="text" value="${esc(libState.scanStudentRoll)}" placeholder="Scan Student ID or enter Roll Number + Enter">
          </div>
          <div class="field" style="margin:0;">
            <label for="desk-book-scan">${isReturnMode ? "Book QR / ISBN Barcode" : "Scan 2 · Book QR / ISBN Barcode"}</label>
            <input id="desk-book-scan" type="text" placeholder="Scan GRANTHIKA:BOOK:bk-001 or ISBN + Enter">
          </div>
        </div>
        ${
          libState.scanQuotaInfo
            ? `<div style="margin-top:0.65rem; display:flex; flex-wrap:wrap; gap:0.5rem; align-items:center;">
                <span class="rack-chip">${esc(libState.scanQuotaInfo.rollNumber)} · ${esc(libState.scanQuotaInfo.fullName)}</span>
                <span class="avail-badge ${libState.scanQuotaInfo.activeCount < libState.scanQuotaInfo.maxBooks ? "in-stock" : "out-stock"}">
                  Active quota: ${libState.scanQuotaInfo.activeCount}/${libState.scanQuotaInfo.maxBooks} books (${esc(libState.scanQuotaInfo.role)})
                </span>
              </div>`
            : ""
        }
      </section>

      <section class="surface-card" aria-label="Pending Student and Lecturer Holds" style="margin-bottom:1.15rem;">
        <div class="section-header" style="margin-bottom:0.85rem;">
          <div>
            <h2>Pending Student &amp; Lecturer Holds (${pendingHolds.length})</h2>
            <p>Convert an active 24h shelf reservation to Issued with one click when the member arrives at the desk.</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Book</th>
                <th>Member ID</th>
                <th>Shelf</th>
                <th>Hold Expires</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${
                pendingHolds.length
                  ? pendingHolds
                      .map((br) => {
                        const book = Store.getBookById(br.bookId);
                        if (!book) return "";
                        return `<tr>
                          <td>
                            <div class="table-title">${esc(book.title)}</div>
                            <div class="table-sub">${esc(book.department)}${br.studentName ? ` · ${esc(br.studentName)}` : ""}</div>
                          </td>
                          <td><span class="roll-pill">${esc(br.rollNumber)}</span></td>
                          <td><span class="rack-chip">Rack ${esc(book.rack)} · ${esc(book.shelf)}</span></td>
                          <td><span class="hold-badge">${esc(br.dueAt || "24h Hold")}</span></td>
                          <td>
                            <button type="button" class="btn btn-primary btn-sm js-convert-hold" data-book-id="${esc(book.id)}" data-roll="${esc(br.rollNumber)}" data-name="${esc(br.studentName || "")}">Convert to Issued</button>
                          </td>
                        </tr>`;
                      })
                      .join("")
                  : `<tr><td colspan="5" style="text-align:center; padding:1.15rem; color:var(--text-secondary);">No pending 24h pickup holds right now.</td></tr>`
              }
            </tbody>
          </table>
        </div>
      </section>

      <div class="split-grid-2">
        <section class="surface-card" aria-labelledby="issue-heading">
          <h2 id="issue-heading" style="margin:0 0 0.85rem; font-family:var(--font-serif); font-weight:400; font-size:1.5rem;">Issue a book</h2>
          <form id="issue-form">
            <div class="field">
              <label for="issue-roll">Student Roll Number / Faculty ID</label>
              <input id="issue-roll" required placeholder="e.g. 22501A0542 or FAC-102">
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

    const deskStudentInput = mainEl.querySelector("#desk-student-scan");
    const deskBookInput = mainEl.querySelector("#desk-book-scan");

    async function handleStudentBarcodeScan(rawRoll) {
      const roll = String(rawRoll || "").trim();
      if (!roll) return;
      libState.scanStudentRoll = roll;

      if (libState.scannerMode !== "issue" && libState.pendingReturnBookId) {
        const pendingBook = Store.getBookById(libState.pendingReturnBookId);
        if (pendingBook) {
          await handleBookBarcodeScan(pendingBook.id, roll);
          return;
        }
      }

      const quota = await Store.fetchMemberQuota(roll);
      libState.scanQuotaInfo = quota;
      const atLimit = quota.activeCount >= quota.maxBooks;
      playConfirmBeep(atLimit ? "prompt" : "success");
      libState.scanBanner = {
        tone: atLimit ? "error" : "warn",
        text: atLimit
          ? `${quota.rollNumber} has reached the borrowing limit (${quota.activeCount}/${quota.maxBooks} books active).`
          : `Student ${quota.rollNumber} ready (${quota.activeCount}/${quota.maxBooks} books active). Now Scan 2: Book QR or ISBN.`
      };
      refresh();
      global.setTimeout(() => {
        const nextBookInput = document.getElementById("desk-book-scan");
        if (nextBookInput && !atLimit) nextBookInput.focus();
      }, 30);
    }

    async function handleBookBarcodeScan(rawCode, explicitRoll) {
      const code = String(rawCode || "").trim();
      if (!code) return;
      const book = Store.findBookByScanCode(code);
      if (!book) {
        playConfirmBeep("prompt");
        libState.scanBanner = {
          tone: "error",
          text: `No library book matched scan "${code}". Check the QR payload or ISBN.`
        };
        refresh();
        return;
      }

      const currentState = Store.getState();
      const rollOverride = String(explicitRoll || (deskStudentInput && deskStudentInput.value) || libState.scanStudentRoll || "").trim();

      if (libState.scannerMode === "issue") {
        if (!rollOverride) {
          playConfirmBeep("prompt");
          libState.scanBanner = {
            tone: "warn",
            text: `Scanned "${book.title}". Now perform Scan 1: Student ID / Roll Number first.`
          };
          refresh();
          global.setTimeout(() => {
            const sIn = document.getElementById("desk-student-scan");
            if (sIn) sIn.focus();
          }, 30);
          return;
        }

        const res = await Store.issueBook(book.id, rollOverride);
        if (res && res.ok) {
          playConfirmBeep("success");
          libState.scanBanner = {
            tone: "success",
            text: `Issued ${book.title} to ${rollOverride.toUpperCase()} · Live stock updated (${res.book.availableCopies}/${res.book.totalCopies})`
          };
          libState.scanStudentRoll = "";
          libState.scanQuotaInfo = null;
        } else {
          playConfirmBeep("prompt");
          libState.scanBanner = {
            tone: "error",
            text: (res && res.message) || `Could not issue "${book.title}".`
          };
        }
        refresh();
        return;
      }

      // 1-Scan Return Mode
      const activeForBook = (currentState.borrows || []).filter(
        (br) => br.bookId === book.id && br.status !== "returned"
      );

      if (activeForBook.length === 0) {
        if (book.availableCopies < book.totalCopies) {
          const res = await Store.returnBook(book.id, rollOverride);
          if (res && res.ok) {
            playConfirmBeep("success");
            libState.pendingReturnBookId = null;
            libState.scanStudentRoll = "";
            libState.scanBanner = {
              tone: "success",
              text: `Returned ${book.title}${rollOverride ? ` from ${rollOverride}` : ""} · Live stock updated`
            };
            refresh();
            return;
          }
        }
        playConfirmBeep("prompt");
        libState.scanBanner = {
          tone: "warn",
          text: `No active borrow or 24h hold found for "${book.title}".`
        };
        refresh();
        return;
      }

      let targetBorrow = activeForBook[0];
      if (activeForBook.length > 1) {
        if (!rollOverride) {
          libState.pendingReturnBookId = book.id;
          playConfirmBeep("prompt");
          libState.scanBanner = {
            tone: "warn",
            text: `Multiple students (${activeForBook.length}) hold "${book.title}". Scan the student's ID barcode to match the exact record.`
          };
          refresh();
          global.setTimeout(() => {
            const sIn = document.getElementById("desk-student-scan");
            if (sIn) sIn.focus();
          }, 30);
          return;
        }
        const matched = activeForBook.find(
          (br) => String(br.rollNumber || "").toLowerCase() === rollOverride.toLowerCase()
        );
        if (!matched) {
          playConfirmBeep("prompt");
          libState.scanBanner = {
            tone: "error",
            text: `No active borrow on "${book.title}" for ${rollOverride}.`
          };
          refresh();
          return;
        }
        targetBorrow = matched;
      }

      const retRes = await Store.returnBook(book.id, targetBorrow.rollNumber);
      if (retRes && retRes.ok) {
        playConfirmBeep("success");
        libState.pendingReturnBookId = null;
        libState.scanStudentRoll = "";
        libState.scanQuotaInfo = null;
        libState.scanBanner = {
          tone: "success",
          text: `Returned ${book.title} from ${targetBorrow.rollNumber} · Live stock updated${retRes.triggeredAlerts ? ` (${retRes.triggeredAlerts} waiting alert(s) notified)` : ""}`
        };
      } else {
        libState.scanBanner = {
          tone: "error",
          text: (retRes && retRes.message) || "Return scan failed."
        };
      }
      refresh();
    }

    const modeReturnBtn = mainEl.querySelector("#mode-1scan-return");
    const modeIssueBtn = mainEl.querySelector("#mode-2scan-issue");
    if (modeReturnBtn) {
      modeReturnBtn.addEventListener("click", () => {
        libState.scannerMode = "return";
        libState.pendingReturnBookId = null;
        libState.scanQuotaInfo = null;
        libState.scanBanner = null;
        refresh();
      });
    }
    if (modeIssueBtn) {
      modeIssueBtn.addEventListener("click", () => {
        libState.scannerMode = "issue";
        libState.pendingReturnBookId = null;
        libState.scanBanner = null;
        refresh();
      });
    }

    if (deskStudentInput) {
      deskStudentInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleStudentBarcodeScan(deskStudentInput.value);
        }
      });
    }
    if (deskBookInput) {
      deskBookInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleBookBarcodeScan(deskBookInput.value);
        }
      });
    }

    const deskCamBtn = mainEl.querySelector("#desk-cam-scan-btn");
    if (deskCamBtn) {
      deskCamBtn.addEventListener("click", () => {
        const waitingForStudent =
          (libState.scannerMode === "issue" && !libState.scanStudentRoll) ||
          Boolean(libState.pendingReturnBookId);
        openCameraScanner({
          title: waitingForStudent
            ? "Scan Student ID Barcode"
            : libState.scannerMode === "issue"
            ? "Scan Book QR or ISBN to Issue"
            : "Scan Book QR or ISBN to Return",
          hint: waitingForStudent
            ? "Hold the student's Roll Number / ID barcode in front of the camera."
            : "Hold GRANTHIKA:BOOK QR code or book ISBN barcode in front of the camera.",
          onDetected(code) {
            if (waitingForStudent && !/^GRANTHIKA:BOOK:/i.test(code) && Store.normalizeIsbn(code).length < 10) {
              handleStudentBarcodeScan(code);
            } else {
              handleBookBarcodeScan(code);
            }
          }
        });
      });
    }

    mainEl.querySelectorAll(".js-convert-hold").forEach((btn) => {
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        const res = await Store.issueBook(btn.dataset.bookId, btn.dataset.roll, btn.dataset.name);
        if (res && res.ok) {
          libState.statusNotice = `Converted 24h hold to Issued for "${res.book.title}" (${btn.dataset.roll}).`;
        } else {
          libState.statusNotice = (res && res.message) || "Could not convert hold.";
        }
        if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
      });
    });

    mainEl.querySelector("#issue-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const roll = mainEl.querySelector("#issue-roll").value.trim();
      const bookId = mainEl.querySelector("#issue-book").value;
      if (!roll || !bookId) return;
      const res = await Store.issueBook(bookId, roll);
      if (res && res.ok) {
        libState.statusNotice = `Issued "${res.book.title}" to ${roll}. Available: ${res.book.availableCopies}/${res.book.totalCopies} (Borrow count: ${res.book.borrowCount}).`;
      } else {
        libState.statusNotice = (res && res.message) || "Could not issue book.";
      }
      if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
    });

    mainEl.querySelector("#return-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const roll = mainEl.querySelector("#return-roll").value.trim();
      const bookId = mainEl.querySelector("#return-book").value;
      if (!bookId) return;
      const res = await Store.returnBook(bookId, roll);
      if (res && res.ok) {
        libState.statusNotice = `Returned "${res.book.title}". Available: ${res.book.availableCopies}/${res.book.totalCopies}${res.triggeredAlerts ? ` — triggered ${res.triggeredAlerts} waiting student alert(s)!` : "."}`;
      } else {
        libState.statusNotice = (res && res.message) || "Could not return book.";
      }
      if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
    });

    mainEl.querySelectorAll(".js-quick-return").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const res = await Store.returnBook(btn.dataset.bookId, btn.dataset.roll);
        if (res && res.ok) {
          libState.statusNotice = `Returned "${res.book.title}" from ${btn.dataset.roll}${res.triggeredAlerts ? ` — triggered ${res.triggeredAlerts} waiting student alert(s)!` : "."}`;
        } else {
          libState.statusNotice = (res && res.message) || "Could not return book.";
        }
        if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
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
          <p>Wanted but not on the shelf — explicit student topic requests appear here live for triage.</p>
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
                        <div class="history-meta">${Number(u.count) || 1} student request(s) · Last requested ${esc(u.lastSearched || "today")}</div>
                      </div>
                      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.5rem;">
                        <select class="js-dem-dept" data-idx="${idx}" aria-label="Department for ${esc(u.query)}" style="min-height:34px; padding:0.25rem 0.5rem; border-radius:6px; border:1px solid var(--border-strong); background:var(--bg-input); color:var(--text-primary); font-size:0.82rem;">
                          ${DEPARTMENTS.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join("")}
                        </select>
                        <button type="button" class="btn ${alreadyAdded ? "btn-ghost" : "btn-primary"} btn-sm js-add-purchase" data-query="${esc(u.query)}" data-idx="${idx}">
                          ${alreadyAdded ? "In purchase list" : "Add to Purchase List"}
                        </button>
                        <button type="button" class="btn btn-danger-ghost btn-sm js-dismiss-demand" data-id="${esc(u.id || "")}" data-query="${esc(u.query)}">
                          Dismiss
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
      btn.addEventListener("click", async () => {
        const idx = btn.dataset.idx;
        const deptSel = mainEl.querySelector(`.js-dem-dept[data-idx="${idx}"]`);
        const dept = deptSel ? deptSel.value : "General";
        const item = await Store.addToPurchaseList(btn.dataset.query, dept);
        if (item) {
          libState.statusNotice = `Added "${item.topic}" (${item.demandCount} requests) to Purchase List.`;
          if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
        }
      });
    });

    mainEl.querySelectorAll(".js-dismiss-demand").forEach((btn) => {
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        await Store.dismissUnmetDemand(btn.dataset.id, btn.dataset.query);
        libState.statusNotice = `Dismissed "${btn.dataset.query}" from Demand Insights.`;
        if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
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
      btn.addEventListener("click", async () => {
        const updated = await Store.markPurchased(btn.dataset.id);
        if (updated) {
          libState.statusNotice = `"${updated.topic}" marked as ${updated.status}.`;
          if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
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
      btn.addEventListener("click", async () => {
        const res = await Store.returnBook(btn.dataset.bookId, "");
        if (res && res.ok) {
          libState.statusNotice = `Checked in "${res.book.title}" — notified ${res.triggeredAlerts} waiting student(s).`;
          if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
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
