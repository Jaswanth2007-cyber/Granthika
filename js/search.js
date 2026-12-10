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
