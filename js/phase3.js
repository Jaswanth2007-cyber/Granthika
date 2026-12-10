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
      if (session.role === "student" || session.role === "lecturer") {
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
