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
  const authModeTabs = document.getElementById("auth-mode-tabs");
  const modeSigninTab = document.getElementById("mode-signin");
  const modeRegisterTab = document.getElementById("mode-register");
  const registerFields = document.getElementById("register-fields");
  const regFullNameInput = document.getElementById("reg-fullname");
  const regAccountTypeSelect = document.getElementById("reg-account-type");
  const loginCardTitle = document.getElementById("login-card-title");
  const loginForm = document.getElementById("login-form");
  const loginIdLabel = document.getElementById("login-id-label");
  const loginIdInput = document.getElementById("login-id");
  const loginPassInput = document.getElementById("login-password");
  const loginSubmitBtn = document.getElementById("login-submit-btn");
  const loginError = document.getElementById("login-error");
  const turnstileBox = document.getElementById("turnstile-box");
  const turnstileWidgetEl = document.getElementById("turnstile-widget");
  const turnstileStatusEl = document.getElementById("turnstile-status");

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
  let selectedAuthMode = "signin";
  let currentRoute = "home";
  let topBarNotice = "";
  let turnstileWidgetId = null;
  let turnstileToken = "";
  let authBusy = false;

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
    } else if (!Store.getSession() && typeof renderTurnstile === "function") {
      renderTurnstile();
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
  // Login View + Account Registration + Cloudflare Turnstile
  // =========================================================================
  function getTurnstileSiteKey() {
    const cfg = global.GRANTHIKA_CONFIG || {};
    return String(cfg.TURNSTILE_SITE_KEY || "").trim();
  }

  function renderTurnstile() {
    if (!turnstileBox || !turnstileWidgetEl) return;
    const siteKey = getTurnstileSiteKey();
    if (!siteKey) {
      turnstileBox.hidden = true;
      turnstileToken = "";
      return;
    }

    turnstileBox.hidden = false;
    if (!global.turnstile || typeof global.turnstile.render !== "function") {
      if (turnstileStatusEl) {
        turnstileStatusEl.textContent = "Loading verification widget…";
        turnstileStatusEl.hidden = false;
      }
      global.setTimeout(renderTurnstile, 250);
      return;
    }

    if (turnstileStatusEl) {
      turnstileStatusEl.hidden = true;
    }

    try {
      if (turnstileWidgetId !== null && typeof global.turnstile.remove === "function") {
        global.turnstile.remove(turnstileWidgetId);
        turnstileWidgetId = null;
      }
    } catch (_) {}

    turnstileToken = "";
    turnstileWidgetId = global.turnstile.render(turnstileWidgetEl, {
      sitekey: siteKey,
      theme: getCurrentTheme() === "light" ? "light" : "dark",
      callback(token) {
        turnstileToken = token || "";
        loginError.textContent = "";
      },
      "expired-callback"() {
        turnstileToken = "";
      },
      "error-callback"() {
        turnstileToken = "";
      }
    });
  }

  function resetTurnstile() {
    turnstileToken = "";
    if (turnstileWidgetId !== null && global.turnstile && typeof global.turnstile.reset === "function") {
      try {
        global.turnstile.reset(turnstileWidgetId);
      } catch (_) {}
    }
  }

  function setAuthMode(mode) {
    const isLib = selectedLoginRole === "librarian";
    selectedAuthMode = !isLib && mode === "register" ? "register" : "signin";
    const isReg = selectedAuthMode === "register";

    if (authModeTabs) authModeTabs.hidden = isLib;
    if (modeSigninTab) modeSigninTab.setAttribute("aria-selected", String(!isReg));
    if (modeRegisterTab) modeRegisterTab.setAttribute("aria-selected", String(isReg));
    if (registerFields) registerFields.hidden = !isReg;
    if (regFullNameInput) regFullNameInput.required = isReg;
    if (loginPassInput) {
      loginPassInput.autocomplete = isReg ? "new-password" : "current-password";
      loginPassInput.placeholder = isReg ? "Minimum 6 characters" : "Enter password";
    }
    if (loginCardTitle) {
      loginCardTitle.textContent = isReg ? "Create account" : "Sign in";
    }
    updateLoginButtonText();
    loginError.textContent = "";
  }

  function updateLoginButtonText() {
    const isLib = selectedLoginRole === "librarian";
    const isReg = selectedAuthMode === "register" && !isLib;
    if (authBusy) {
      loginSubmitBtn.textContent = isReg ? "Creating account…" : "Signing in…";
      return;
    }
    if (isLib) {
      loginSubmitBtn.textContent = "Sign in as Librarian";
    } else if (isReg) {
      loginSubmitBtn.textContent = "Create Account & Enter";
    } else {
      loginSubmitBtn.textContent = "Sign in as Student / Lecturer";
    }
  }

  function setLoginRole(role) {
    selectedLoginRole = role === "librarian" ? "librarian" : "student";
    const isLib = selectedLoginRole === "librarian";

    tabStudent.setAttribute("aria-selected", String(!isLib));
    tabLibrarian.setAttribute("aria-selected", String(isLib));

    loginIdLabel.textContent = isLib ? "Staff ID or Email" : "Roll Number / Faculty ID";
    loginIdInput.placeholder = isLib ? "e.g. LIB-104 or staff email" : "e.g. 22501A0542 or FAC-102";
    setAuthMode(isLib ? "signin" : selectedAuthMode);
    renderTurnstile();
  }

  tabStudent.addEventListener("click", () => setLoginRole("student"));
  tabLibrarian.addEventListener("click", () => setLoginRole("librarian"));
  if (modeSigninTab) modeSigninTab.addEventListener("click", () => setAuthMode("signin"));
  if (modeRegisterTab) modeRegisterTab.addEventListener("click", () => setAuthMode("register"));

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (authBusy) return;

    const id = loginIdInput.value.trim();
    const pwd = loginPassInput.value;
    const isReg = selectedAuthMode === "register" && selectedLoginRole !== "librarian";
    const siteKey = getTurnstileSiteKey();

    if (!id || !pwd) {
      loginError.textContent =
        selectedLoginRole === "librarian"
          ? "Enter your Staff ID and password."
          : "Enter your Roll Number / Faculty ID and password.";
      return;
    }
    if (isReg && !regFullNameInput.value.trim()) {
      loginError.textContent = "Enter your full name to create an account.";
      return;
    }
    if (siteKey && !turnstileToken) {
      loginError.textContent = "Complete the Cloudflare security verification first.";
      return;
    }

    authBusy = true;
    loginSubmitBtn.disabled = true;
    updateLoginButtonText();
    loginError.textContent = "";

    try {
      const res = isReg
        ? await Store.registerAccount({
            fullName: regFullNameInput.value.trim(),
            identifier: id,
            accountType: regAccountTypeSelect ? regAccountTypeSelect.value : "student",
            password: pwd,
            captchaToken: turnstileToken
          })
        : await Store.signInWithCredentials({
            identifier: id,
            password: pwd,
            role: selectedLoginRole,
            captchaToken: turnstileToken
          });

      if (!res || !res.ok) {
        loginError.textContent = (res && res.message) || "Authentication failed. Please try again.";
        resetTurnstile();
        return;
      }

      if (res.requiresVerification) {
        setAuthMode("signin");
        loginError.textContent = res.message || "Account created. Please sign in now.";
        resetTurnstile();
        return;
      }

      currentRoute = res.session.role === "librarian" ? "overview" : "home";
      topBarNotice = "";
      renderShell();
    } catch (err) {
      loginError.textContent = (err && err.message) || "Unexpected authentication error.";
      resetTurnstile();
    } finally {
      authBusy = false;
      loginSubmitBtn.disabled = false;
      updateLoginButtonText();
    }
  });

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

  async function handleLogout() {
    closeDropdowns();
    await Store.logout();
    loginIdInput.value = "";
    loginPassInput.value = "";
    if (regFullNameInput) regFullNameInput.value = "";
    renderShell();
  }

  logoutBtn.addEventListener("click", handleLogout);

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
    if ((role === "student" || role === "lecturer") && navId === "alerts") {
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
    const theme = getCurrentTheme();
    const conn = Store.getConnectionStatus();
    const roleLabel =
      session.role === "librarian"
        ? "Librarian"
        : session.role === "lecturer"
        ? "Lecturer"
        : "Student";
    const idLabel = session.role === "librarian" ? "Staff ID" : "Roll Number / Faculty ID";
    const borrowLimit = session.role === "librarian" ? "Staff Access" : `${Number(session.maxBooks) || 2} concurrent books`;

    mainContent.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Settings</h1>
          <p>Appearance preferences, account profile, and live database connection status.</p>
        </div>
      </div>

      <div class="settings-grid">
        <section class="surface-card" aria-labelledby="theme-settings-heading">
          <h2 id="theme-settings-heading" style="margin:0; font-family:var(--font-serif); font-weight:400; font-size:1.5rem;">Theme</h2>
          <p style="margin:0.35rem 0 0; color:var(--text-secondary); font-size:0.9rem;">Saved automatically across Student, Lecturer, and Librarian sessions.</p>
          <div class="theme-options">
            <button type="button" class="btn ${theme === "dark" ? "btn-primary" : "btn-ghost"}" data-set-theme="dark">Dark Navy</button>
            <button type="button" class="btn ${theme === "light" ? "btn-primary" : "btn-ghost"}" data-set-theme="light">Warm Paper Light</button>
          </div>
        </section>

        <section class="surface-card" aria-labelledby="account-settings-heading">
          <h2 id="account-settings-heading" style="margin:0; font-family:var(--font-serif); font-weight:400; font-size:1.5rem;">Account &amp; Connection Status</h2>
          <dl class="account-meta-list">
            <div><dt>Full Name</dt><dd>${escapeHTML(session.fullName || session.identifier)}</dd></div>
            <div><dt>${escapeHTML(idLabel)}</dt><dd style="font-family:var(--font-mono);">${escapeHTML(session.identifier)}</dd></div>
            <div><dt>Role</dt><dd>${escapeHTML(roleLabel)} · ${escapeHTML(borrowLimit)}</dd></div>
          </dl>
          <div style="margin:0.85rem 0 1rem;">
            <span class="status-dot-pill">
              <span class="status-dot-indicator ${conn.mode === "supabase" ? "is-live" : ""}" aria-hidden="true"></span>
              ${escapeHTML(conn.label)}
            </span>
          </div>
          <button type="button" class="btn btn-ghost" id="settings-logout-btn">Sign Out</button>
        </section>
      </div>
    `;

    mainContent.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.dataset.setTheme));
    });

    const settingsLogoutBtn = document.getElementById("settings-logout-btn");
    if (settingsLogoutBtn) {
      settingsLogoutBtn.addEventListener("click", handleLogout);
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

    if (session.role === "student" || session.role === "lecturer") {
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
    const roleName = isLib ? "Librarian" : session.role === "lecturer" ? "Lecturer" : "Student";

    roleLabelText.textContent = roleName;
    roleMetaId.textContent = isLib ? `Staff ID: ${session.identifier}` : `ID: ${session.identifier}`;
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

  if (typeof Store.initSession === "function") {
    Store.initSession().then(() => renderShell());
  } else {
    renderShell();
  }
})(window);
