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

    bookFormPanel.querySelector("#lib-book-form").addEventListener("submit", async (e) => {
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
      btn.addEventListener("click", async () => {
        const b = Store.getBookById(btn.dataset.bookId);
        const ok = await Store.deleteBook(btn.dataset.bookId);
        libState.statusNotice = ok && b ? `Removed "${b.title}" from the catalogue.` : "Book removed.";
        if (global.GranthikaShell) global.GranthikaShell.renderCurrentPage();
      });
    });
  }

  // =========================================================================
  // 3. Issue and Return Desk
  // =========================================================================
  function renderIssueReturn(state, mainEl) {
    const issuableBooks = state.books.filter((b) => b.availableCopies > 0);
    const returnableBooks = state.books.filter((b) => b.availableCopies < b.totalCopies || state.alerts.some((a) => a.bookId === b.id && a.status === "Waiting"));
    const pendingHolds = (state.borrows || []).filter((br) => br.status === "reserved");
    const activeLoans = (state.borrows || []).filter((br) => br.status === "issued" || (!br.status && !br.returned));

    mainEl.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Issue and Return</h1>
          <p>Approve 24h pickup holds, issue copies, or check books back in by Roll / Faculty ID.</p>
        </div>
      </div>

      ${libState.statusNotice ? `<div class="notice-bar" role="status">${esc(libState.statusNotice)}</div>` : ""}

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
