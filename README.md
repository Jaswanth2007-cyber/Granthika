# Granthika — Smart Central Library Platform

**Say what you need. We’ll find the shelf.**

Granthika is a smart library discovery, shelf-navigation, and circulation platform tailored for a college Central Library. It pairs a 3D scroll-driven library tour landing page with a multi-user web application powered by **Supabase (PostgreSQL + Auth + Realtime)** and **Cloudflare Turnstile**.

---

## Features

### Landing Experience (`index.html`)
- Rotating 3D Central Library scene built with vanilla HTML/CSS/JS and **GSAP + ScrollTrigger**.
- Scroll-driven walkthrough across the issues counter, numbered steel stacks (`Racks 1–5B`, `REF-1`), and study hall using our library palette (granite, teak, cream, cobalt, index-card yellow), respecting `prefers-reduced-motion`.

### Student & Lecturer Workspace (`app.html`)
- **Role-Based Auth & Turnstile Protection**: `Student / Lecturer` and `Librarian` tabs with Sign In / Create Account flows (`Student` max 2 books, `Lecturer` max 5 books) and Cloudflare Turnstile verification.
- **Natural-Language Smart Search**: Handles intent, synonyms, and typos (`"I have a DBMS exam in 2 weeks, suggest books"`, `"machine learning"`, `"python for beginners"`) via weighted scoring, synonym expansion, and Levenshtein distance (`js/search.js`).
- **Interactive Rack & Shelf Map + 24h Pickup Holds**: Book detail drawer shows live copy availability, highlights the exact rack & shelf, suggests similar books via Jaccard similarity, and lets users reserve copies for 24h pickup (`reserve_book_atomic`).
- **My Library, Syllabus Mode, Voice & Ask Granthika**: View `Currently Borrowed & Reserved`, saved wishlist, search history, JNTUK R23 syllabus textbooks (`js/phase3.js`), Web Speech API voice search, Ask Granthika assistant (Gemini API with local fallback), and out-of-stock return alerts.

### Librarian Console
- **Overview**: Weekly searches, checked-out titles, waiting alerts, and unmet demand topics.
- **Issue & Return Desk**: Approve `Pending Student & Lecturer Holds` with one click (`Convert to Issued`), issue copies, and process returns (`issue_book_atomic` / `return_book_atomic` automatically resolve waiting student alerts).
- **Catalogue Manager**: Searchable inventory table with add/edit/delete (new additions feed the Notification Bell).
- **Demand Insights & Purchase List**: Captures genuine zero-result book searches (ignoring conversational questions) and promotes high-demand topics to the acquisition list.

---

## Tech Stack

- **Frontend**: Vanilla HTML5, CSS3 (Dark Navy & Warm Paper Light themes), Vanilla JavaScript (`IIFE` modules, zero bundler required), GSAP + ScrollTrigger (`vendor/`).
- **Backend & Realtime**: Supabase (PostgreSQL 17, Auth, `postgres_changes` WebSocket sync, Row-Level Security, `FOR UPDATE` row-locking PL/pgSQL RPCs).
- **Security**: Cloudflare Turnstile bot protection on Sign In and Sign Up.
- **Load & Security Benchmark**: Python (`asyncio` + `httpx`) via `load_test.py`.

---

## Project Structure

```text
granthika/
├── index.html              # 3D scroll-driven Central Library landing page
├── styles.css              # Landing page styles
├── app.html                # Login + Student/Lecturer/Librarian app shell
├── app-styles.css          # App UI design system (Dark & Light themes)
├── app.js                  # Landing page 3D motion & ScrollTrigger logic
├── load_test.py            # 100-user concurrency & Auth anti-spam benchmark
├── assets/library/         # Central Library reference photography
├── vendor/                 # Local GSAP & ScrollTrigger bundles
├── supabase/
│   └── schema.sql          # Idempotent schema, 64-book seed, RPCs, RLS & Realtime
└── js/
    ├── config.js           # Supabase URL, publishable key & Turnstile site key
    ├── store.js            # Synchronous read cache + Supabase Realtime & RPC sync
    ├── search.js           # Weighted search, synonyms, Levenshtein & Jaccard
    ├── shell.js            # Auth, Turnstile, navigation, notifications & Settings
    ├── student.js          # Home search, Browse, My Library & 24h Hold drawer
    ├── phase3.js           # Ask Granthika assistant, Voice search, Syllabus & Alerts
    └── librarian.js        # Overview, Catalogue, Pending Holds, Demand & Purchases
```

---

## Setup

1. **Database & Seed Data**  
   Run `supabase/schema.sql` in your Supabase **SQL Editor** to create all 7 tables (`profiles`, `books`, `borrows`, `alerts`, `saved_books`, `unmet_demand`, `purchase_list`), atomic `FOR UPDATE` RPCs, RLS policies, Realtime publication, and the 64 Central Library books (`bk-001` to `bk-064`).

2. **Provision a Librarian Account**  
   Register or create a user in Supabase Auth (e.g. `lib-104@granthika.college`), then promote its role in SQL Editor:
   ```sql
   UPDATE profiles SET role = 'librarian', max_books = 20 WHERE roll_number = 'LIB-104';
   ```

3. **Configure Frontend Keys**  
   Set your project credentials in `js/config.js`:
   ```js
   window.GRANTHIKA_CONFIG = {
     SUPABASE_URL: "https://your-project.supabase.co",
     SUPABASE_ANON_KEY: "your-publishable-or-anon-key",
     TURNSTILE_SITE_KEY: "your-turnstile-site-key"
   };
   ```

4. **Run Locally**  
   Serve the folder over HTTP (for example with any static server) and open `index.html` or `app.html`.

---

## 100-User Concurrency & Security Benchmark

Install `httpx` and run `load_test.py` to test 100 concurrent simulated student sessions and verify Auth anti-spam rejection:

```bash
pip install httpx
python load_test.py
```
