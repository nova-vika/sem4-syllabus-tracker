/* ════════════════════════════════════════════════════════════════════
   Semester IV Ledger — Simple, Powerful Syllabus Tracker
   Midnight Blue desk · Butter Cream sheets · Auto-saved locally.
   ════════════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  const STORAGE_KEY = "sem4_ledger_state_v2";
  const LEGACY_KEY = "sem4_ledger_state_v1";
  const META = window.SEM4_META;
  const COURSES = window.SEM4_COURSES;

  const STAGES = [
    { id: 0, label: "Not Started", short: "To study", weight: 0 },
    { id: 1, label: "Studied",     short: "Studied",  weight: 0.35 },
    { id: 2, label: "Practiced",   short: "Practiced",weight: 0.7 },
    { id: 3, label: "Mastered",    short: "Mastered", weight: 1 }
  ];

  const ICONS = {
    ledger: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19.5V5.5"/><path d="M9 8h7M9 12h7"/></svg>`,
    repeat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/></svg>`,
    pen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22V4"/><path d="M4 4h12l-2 4 2 4H4"/></svg>`,
    note: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2m-1 0-1 14H10L9 6"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9Z"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 19h16"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3m0 0-4 4m4-4 4 4"/><path d="M4 19h16"/></svg>`,
    print: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="6" y="14" width="12" height="7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l11-7z"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>`,
    reset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`
  };

  // ─── State ─────────────────────────────────────────────────────────
  function createDefaultState() {
    return {
      includeNCC: false,
      examDate: "",
      topics: {},       // { [id]: { stage, confidence, flagged, important, notes, revisions, lastReviewed, nextReview } }
      outcomes: {},     // { [courseId-CO#]: true }
      customTopics: {}, // { [unitId]: [{ id, title }] }
      collapsedUnits: {},
      focusLog: {},     // { "YYYY-MM-DD": { total, byCourse: {} } }
      todayTasks: []    // [{ id, text, done }]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...createDefaultState(),
        includeNCC: Boolean(parsed.includeNCC),
        examDate: parsed.examDate || "",
        topics: parsed.topics || {},
        outcomes: parsed.outcomes || {},
        customTopics: parsed.customTopics || {},
        collapsedUnits: parsed.collapsedUnits || {},
        focusLog: parsed.focusLog || parsed.studyLog || {},
        todayTasks: Array.isArray(parsed.todayTasks) ? parsed.todayTasks : []
      };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("Storage full — please download a backup.");
    }
  }

  const ui = {
    view: "overview",       // "overview" | "course:<id>" | "revision" | "focus"
    courseTab: "syllabus",  // "syllabus" | "books"
    filter: "all",          // "all" | "remaining" | "flagged" | "mastered"
    courseSearch: "",
    activeTopicId: null,
    deckIndex: 0,
    deckRevealed: false,
    timerMode: "focus",     // "focus" (25) | "deep" (50) | "break" (5)
    timerSeconds: 25 * 60,
    timerRunning: false,
    timerInterval: null,
    timerCourseId: COURSES[0].id
  };

  // ─── Helpers ───────────────────────────────────────────────────────
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + "T00:00:00");
    if (Number.isNaN(target.getTime())) return null;
    return Math.round((target - now) / 86400000);
  }

  function fmtDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }

  function visibleCourses() {
    return COURSES.filter(c => c.type !== "optional" || state.includeNCC);
  }

  function getUnitTopics(unit) {
    const custom = (state.customTopics[unit.id] || []).map(t => ({ ...t, isCustom: true }));
    return [...unit.topics, ...custom];
  }

  function getTopic(id) {
    const t = state.topics[id];
    return {
      stage: t?.stage ?? 0,
      confidence: t?.confidence ?? 0,
      flagged: Boolean(t?.flagged),
      important: Boolean(t?.important),
      notes: t?.notes || "",
      revisions: t?.revisions || 0,
      lastReviewed: t?.lastReviewed || null,
      nextReview: t?.nextReview || null
    };
  }

  function setTopic(id, patch) {
    state.topics[id] = { ...getTopic(id), ...patch };
    saveState();
  }

  function findTopic(id) {
    for (const course of COURSES) {
      for (const unit of course.units) {
        const topic = getUnitTopics(unit).find(t => t.id === id);
        if (topic) return { course, unit, topic };
      }
    }
    return null;
  }

  function unitStats(unit) {
    const topics = getUnitTopics(unit);
    const total = topics.length;
    if (!total) return { total: 0, s0: 0, s1: 0, s2: 0, s3: 0, pct: 0 };
    let s0 = 0, s1 = 0, s2 = 0, s3 = 0, w = 0;
    topics.forEach(t => {
      const st = getTopic(t.id).stage;
      if (st === 0) s0++; else if (st === 1) s1++; else if (st === 2) s2++; else s3++;
      w += STAGES[st].weight;
    });
    return { total, s0, s1, s2, s3, pct: Math.round((w / total) * 100) };
  }

  function courseStats(course) {
    let total = 0, s0 = 0, s1 = 0, s2 = 0, s3 = 0, w = 0, flagged = 0;
    course.units.forEach(u => {
      getUnitTopics(u).forEach(t => {
        total++;
        const ts = getTopic(t.id);
        if (ts.stage === 0) s0++; else if (ts.stage === 1) s1++; else if (ts.stage === 2) s2++; else s3++;
        w += STAGES[ts.stage].weight;
        if (ts.flagged) flagged++;
      });
    });
    return { total, s0, s1, s2, s3, flagged, pct: total ? Math.round((w / total) * 100) : 0 };
  }

  function overallStats() {
    let totalTopics = 0, mastered = 0, weightSum = 0, scoreSum = 0;
    visibleCourses().forEach(c => {
      const cs = courseStats(c);
      totalTopics += cs.total;
      mastered += cs.s3;
      if (c.cgpaCounted) {
        weightSum += c.credits;
        scoreSum += (cs.pct / 100) * c.credits;
      }
    });
    return {
      totalTopics,
      mastered,
      pct: weightSum ? Math.round((scoreSum / weightSum) * 100) : 0
    };
  }

  function getRevisionQueue() {
    const now = Date.now();
    const out = [];
    visibleCourses().forEach(course => {
      course.units.forEach(unit => {
        getUnitTopics(unit).forEach(topic => {
          const ts = getTopic(topic.id);
          let reason = null, priority = 0;
          if (ts.flagged) {
            reason = "Flagged";
            priority = 300 + course.credits * 10;
          } else if (ts.confidence > 0 && ts.confidence <= 2) {
            reason = `Low confidence (${ts.confidence}/5)`;
            priority = 240 + course.credits * 8;
          } else if (ts.nextReview && new Date(ts.nextReview).getTime() <= now) {
            reason = "Review due";
            priority = 200 + course.credits * 8;
          }
          if (reason) out.push({ course, unit, topic, ts, reason, priority });
        });
      });
    });
    return out.sort((a, b) => b.priority - a.priority);
  }

  function getStudyNext(limit = 5) {
    const rev = getRevisionQueue().slice(0, 2);
    const revIds = new Set(rev.map(r => r.topic.id));
    const list = [];
    visibleCourses().filter(c => c.type === "theory").forEach(course => {
      course.units.forEach(unit => {
        getUnitTopics(unit).forEach(topic => {
          if (revIds.has(topic.id)) return;
          const ts = getTopic(topic.id);
          if (ts.stage === 3) return;
          const p = (ts.important ? 80 : 0) + course.credits * 20 + ts.stage * 15;
          list.push({
            course, unit, topic, ts, priority: p,
            reason: ts.important ? "Important / PYQ" : ts.stage === 2 ? "Almost mastered" : ts.stage === 1 ? "Practice next" : "Next topic"
          });
        });
      });
    });
    list.sort((a, b) => b.priority - a.priority);
    return [...rev, ...list].slice(0, limit);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  // ─── Sidebar ───────────────────────────────────────────────────────
  function renderSidebar() {
    const el = document.getElementById("sidebar");
    if (!el) return;
    const revCount = getRevisionQueue().length;
    const theory = visibleCourses().filter(c => c.type === "theory");
    const labs = visibleCourses().filter(c => c.type === "practical");
    const opt = visibleCourses().filter(c => c.type === "optional");

    const courseBtn = c => {
      const cs = courseStats(c);
      const active = ui.view === `course:${c.id}`;
      return `
        <button class="course-nav-item ${active ? "active" : ""} ${cs.pct === 100 ? "done" : ""}" data-nav="course:${c.id}">
          <div class="course-nav-meta">
            <span class="course-nav-code">${esc(c.code)}</span>
            <span class="course-nav-name" title="${esc(c.title)}">${esc(c.shortTitle)}</span>
          </div>
          <span class="course-nav-pct">${cs.pct}%</span>
          <div class="course-nav-bar"><span style="width:${cs.pct}%"></span></div>
        </button>`;
    };

    el.innerHTML = `
      <div class="brand">
        <div class="brand-eyebrow">B.Tech IT · Sem IV</div>
        <h1 class="brand-title">Semester Ledger</h1>
        <div class="brand-sub">PSNACET · Reg. 2022</div>
      </div>

      <div class="nav-list">
        <button class="nav-item ${ui.view === "overview" ? "active" : ""}" data-nav="overview">
          ${ICONS.ledger}<span>Overview</span>
        </button>
        <button class="nav-item ${ui.view === "revision" ? "active" : ""}" data-nav="revision">
          ${ICONS.repeat}<span>Revision</span>
          ${revCount > 0 ? `<span class="nav-badge">${revCount}</span>` : ""}
        </button>
        <button class="nav-item ${ui.view === "focus" ? "active" : ""}" data-nav="focus">
          ${ICONS.clock}<span>Focus</span>
        </button>
      </div>

      <div class="nav-section-label">Theory</div>
      <div class="nav-list">${theory.map(courseBtn).join("")}</div>

      <div class="nav-section-label">Labs</div>
      <div class="nav-list">${labs.map(courseBtn).join("")}</div>

      ${opt.length ? `
        <div class="nav-section-label">Optional</div>
        <div class="nav-list">${opt.map(courseBtn).join("")}</div>
      ` : ""}

      <div class="sidebar-footer">
        <button class="sidebar-btn" data-action="export" title="Download backup">${ICONS.download}<span>Backup</span></button>
        <button class="sidebar-btn" data-action="import" title="Restore backup">${ICONS.upload}<span>Restore</span></button>
        <button class="sidebar-btn" data-action="reset-all" title="Reset progress">${ICONS.reset}<span>Reset</span></button>
      </div>
    `;
  }

  function renderTopbar(crumb) {
    return `
      <div class="topbar">
        <div class="crumb">${esc(crumb)}</div>
        <div class="topbar-tools">
          <button class="search-trigger" data-action="open-search" aria-label="Search syllabus">
            ${ICONS.search}
            <span class="search-label">Search topics…</span>
            <span class="kbd">/</span>
          </button>
          <button class="topbar-btn" data-action="print" title="Print">${ICONS.print}</button>
        </div>
      </div>
    `;
  }

  // ─── View: Overview ────────────────────────────────────────────────
  function renderOverview() {
    const overall = overallStats();
    const revCount = getRevisionQueue().length;
    const next = getStudyNext(5);
    const examLeft = daysUntil(state.examDate);
    const r = 34, circ = 2 * Math.PI * r, offset = circ - (overall.pct / 100) * circ;

    const card = c => {
      const cs = courseStats(c);
      const pM = cs.total ? (cs.s3 / cs.total) * 100 : 0;
      const pP = cs.total ? (cs.s2 / cs.total) * 100 : 0;
      const pR = cs.total ? (cs.s1 / cs.total) * 100 : 0;
      return `
        <button class="course-card" data-nav="course:${c.id}">
          <div class="course-card-top">
            <span class="code-pill">${esc(c.code)}</span>
            <span class="credit-text">${c.credits}${c.cgpaCounted ? "" : "#"} cr</span>
          </div>
          <h3 class="course-card-title">${esc(c.title)}</h3>
          <div class="progress-bar">
            <span class="bar-mastered" style="width:${pM}%"></span>
            <span class="bar-practiced" style="width:${pP}%"></span>
            <span class="bar-read" style="width:${pR}%"></span>
          </div>
          <div class="course-card-foot">
            <span>${cs.s3}/${cs.total} mastered${cs.flagged ? ` · <span style="color:var(--oxblood)">${cs.flagged} revise</span>` : ""}</span>
            <strong>${cs.pct}%</strong>
          </div>
        </button>`;
    };

    return `
      ${renderTopbar("Semester IV / Overview")}

      <section class="hero-sheet">
        <div>
          <div class="hero-eyebrow">${META.institution} · ${META.totalCredits} Credits</div>
          <h2 class="hero-title">One clear tracker to master Semester IV.</h2>
          <p class="hero-desc">
            Move each topic from studied to practiced to mastered, keep notes inside any topic, and review weak spots before exams.
          </p>
          <div class="hero-actions">
            ${next.length ? `<button class="btn btn-primary" data-open-topic="${esc(next[0].topic.id)}">Continue ${esc(next[0].course.code)} →</button>` : ""}
            <button class="btn" data-nav="revision">Revision (${revCount})</button>
            <button class="btn" data-nav="focus">Focus Timer</button>
          </div>
        </div>
        <div class="hero-right">
          <svg class="ring-svg" viewBox="0 0 82 82">
            <circle class="ring-track" cx="41" cy="41" r="${r}"></circle>
            <circle class="ring-fill" cx="41" cy="41" r="${r}" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"></circle>
          </svg>
          <div>
            <div class="hero-stat-num">${overall.pct}%</div>
            <div class="hero-stat-lbl">${overall.mastered} / ${overall.totalTopics} mastered</div>
          </div>
        </div>
      </section>

      <section class="overview-split">
        <div class="sheet sheet-compact">
          <div class="sheet-head">
            <h3>Study Next</h3>
            <span>Top priority</span>
          </div>
          ${next.length ? next.map(item => `
            <div class="simple-row">
              <span class="dot ${item.ts.flagged ? "revise" : item.ts.stage === 1 ? "read" : ""}"></span>
              <div style="min-width:0;cursor:pointer" data-open-topic="${esc(item.topic.id)}">
                <div class="row-title">${esc(item.topic.title)}</div>
                <div class="row-sub">${esc(item.course.code)} · Unit ${esc(item.unit.roman)} · ${esc(item.reason)}</div>
              </div>
              <button class="btn btn-sm" data-open-topic="${esc(item.topic.id)}">Open</button>
            </div>`).join("") : `
            <div class="empty-state" style="padding:20px 10px">
              <h3>All topics mastered</h3>
              <p>Keep revising inside the Revision tab to lock everything in.</p>
            </div>`}
        </div>

        <div class="sheet sheet-compact exam-box">
          <div>
            <div class="sheet-head">
              <h3>Exam Countdown</h3>
              <span>End Sem</span>
            </div>
            <div class="exam-display">
              <div>
                <div class="exam-days">${examLeft !== null && examLeft >= 0 ? examLeft : "—"}</div>
                <div class="exam-label">${examLeft !== null && examLeft >= 0 ? (examLeft === 1 ? "day remaining" : "days remaining") : "Pick your exam date"}</div>
              </div>
              <input type="date" id="examDateInput" class="input" style="background:rgba(251,243,213,.1);border-color:rgba(251,243,213,.25);color:var(--cream-100);font-family:var(--font-mono);font-size:12px" value="${esc(state.examDate)}" aria-label="Exam date" />
            </div>
          </div>

          <div class="mini-stats-row">
            <div class="mini-stat">
              <strong>${revCount}</strong>
              <span>Revision due</span>
            </div>
            <div class="mini-stat">
              <strong>${Math.round((state.focusLog[todayKey()]?.total || 0))}m</strong>
              <span>Focused today</span>
            </div>
          </div>
        </div>
      </section>

      <div class="section-row">
        <h3 class="section-heading">Theory Courses</h3>
        <div class="legend">
          <span class="legend-item"><span class="legend-swatch" style="background:var(--sage)"></span>Mastered</span>
          <span class="legend-item"><span class="legend-swatch" style="background:var(--brass)"></span>Practiced</span>
          <span class="legend-item"><span class="legend-swatch" style="background:var(--slate-blue)"></span>Studied</span>
        </div>
      </div>
      <div class="course-grid">${visibleCourses().filter(c => c.type === "theory").map(card).join("")}</div>

      <div class="section-row">
        <h3 class="section-heading">Practical Labs</h3>
        <label class="ncc-toggle">
          <input type="checkbox" id="toggleNCC" ${state.includeNCC ? "checked" : ""} />
          <span>Show NCC (NC2471)</span>
        </label>
      </div>
      <div class="course-grid">
        ${visibleCourses().filter(c => c.type === "practical" || c.type === "optional").map(card).join("")}
      </div>
    `;
  }

  // ─── View: Course Detail ───────────────────────────────────────────
  function renderCourse(courseId) {
    const course = COURSES.find(c => c.id === courseId);
    if (!course) return renderOverview();
    const cs = courseStats(course);
    const pM = cs.total ? (cs.s3 / cs.total) * 100 : 0;
    const pP = cs.total ? (cs.s2 / cs.total) * 100 : 0;
    const pR = cs.total ? (cs.s1 / cs.total) * 100 : 0;

    let body = "";

    if (ui.courseTab === "syllabus") {
      const q = ui.courseSearch.trim().toLowerCase();
      const matches = (topic, ts) => {
        if (q && !topic.title.toLowerCase().includes(q) && !ts.notes.toLowerCase().includes(q)) return false;
        if (ui.filter === "remaining") return ts.stage < 3;
        if (ui.filter === "flagged") return ts.flagged;
        if (ui.filter === "mastered") return ts.stage === 3;
        return true;
      };

      const blocks = course.units.map(unit => {
        const us = unitStats(unit);
        const shown = getUnitTopics(unit).filter(t => matches(t, getTopic(t.id)));
        const collapsed = Boolean(state.collapsedUnits[unit.id]) && !q && ui.filter === "all";
        if ((q || ui.filter !== "all") && !shown.length) return "";

        return `
          <div class="unit-block ${collapsed ? "collapsed" : ""}">
            <button class="unit-header" data-toggle-unit="${esc(unit.id)}" aria-expanded="${!collapsed}">
              <span class="unit-roman">${esc(unit.roman)}</span>
              <div style="min-width:0">
                <div class="unit-title">${esc(unit.title)}</div>
                <div class="unit-sub">${unit.periods ? `${unit.periods} periods · ` : ""}${us.s3}/${us.total} mastered</div>
              </div>
              <span class="unit-pct">${us.pct}%</span>
              <span class="unit-chevron">${ICONS.chevron}</span>
            </button>
            <div class="unit-body">
              <div class="unit-toolbar">
                <span>Tap checkbox to advance · Tap topic for notes</span>
                <div style="display:flex;gap:6px">
                  <button class="btn btn-sm" data-add-topic="${esc(unit.id)}">${ICONS.plus} Add topic</button>
                  <button class="btn btn-sm" data-mark-unit="${esc(unit.id)}" data-stage="${us.s3 === us.total ? 0 : 3}">
                    ${us.s3 === us.total ? "Reset unit" : "Master all"}
                  </button>
                </div>
              </div>
              ${shown.map(topic => {
                const ts = getTopic(topic.id);
                const sInfo = STAGES[ts.stage];
                const icon = ts.stage === 3 ? ICONS.check : ts.stage === 2 ? ICONS.pen : ts.stage === 1 ? ICONS.book : "";
                return `
                  <div class="topic-row ${ts.stage === 3 ? "mastered" : ""}">
                    <button class="stage-btn" data-cycle-topic="${esc(topic.id)}" data-stage="${ts.stage}" title="${sInfo.label}" aria-label="Change stage for ${esc(topic.title)}">${icon}</button>
                    <div class="topic-main" data-open-topic="${esc(topic.id)}">
                      <div class="topic-title">
                        <span>${esc(topic.title)}</span>
                        ${topic.isCaseStudy ? `<span class="tag tag-brass">Case study</span>` : ""}
                        ${ts.important ? `<span class="tag tag-rust">PYQ</span>` : ""}
                      </div>
                      ${(ts.flagged || ts.notes || ts.revisions > 0 || ts.confidence > 0) ? `
                        <div class="topic-meta">
                          ${ts.flagged ? `<span style="color:var(--oxblood)">● Revise</span>` : ""}
                          ${ts.confidence > 0 ? `<span>Conf ${ts.confidence}/5</span>` : ""}
                          ${ts.revisions > 0 ? `<span>${ts.revisions} rev</span>` : ""}
                          ${ts.notes ? `<span>Notes</span>` : ""}
                        </div>` : ""}
                    </div>
                    <div class="topic-actions">
                      <span class="stage-pill s${ts.stage}">${sInfo.short}</span>
                      <button class="icon-btn ${ts.flagged ? "flagged" : ""}" data-flag-topic="${esc(topic.id)}" title="Flag for revision">${ICONS.flag}</button>
                      <button class="icon-btn" data-open-topic="${esc(topic.id)}" title="Notes">${ICONS.note}</button>
                    </div>
                  </div>`;
              }).join("")}
            </div>
          </div>`;
      }).join("");

      body = `
        <div class="filter-bar">
          <div class="chip-group">
            ${[["all", "All"], ["remaining", "Remaining"], ["flagged", "Revise"], ["mastered", "Mastered"]]
              .map(([k, l]) => `<button class="chip ${ui.filter === k ? "active" : ""}" data-filter="${k}">${l}</button>`).join("")}
          </div>
          <input type="search" id="courseSearchInput" class="search-inline" placeholder="Filter topics…" value="${esc(ui.courseSearch)}" />
        </div>
        ${blocks || `<div class="sheet empty-state"><h3>No matching topics</h3><p>Clear your filter to see the full unit list.</p></div>`}
      `;
    } else {
      body = `
        <div class="sheet" style="margin-bottom:16px">
          <div class="sheet-head"><h3>Course Outcomes & Objectives</h3><span>From syllabus PDF</span></div>
          ${course.outcomes.length ? course.outcomes.map((o, i) => {
            const key = `${course.id}-CO${i + 1}`;
            const checked = Boolean(state.outcomes[key]);
            return `
              <label class="co-row">
                <input type="checkbox" data-outcome="${esc(key)}" ${checked ? "checked" : ""} />
                <span style="${checked ? "text-decoration:line-through;color:var(--ink-muted)" : ""}">${esc(o)}</span>
              </label>`;
          }).join("") : course.objectives.length
            ? `<ul class="ref-list">${course.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul>`
            : `<p style="color:var(--ink-muted);font-size:13.5px;margin:0">No objectives or outcomes listed in the uploaded PDF page.</p>`}
        </div>
        <div class="sheet">
          <div class="sheet-head"><h3>Textbooks & References</h3><span>Official list</span></div>
          ${course.textbooks.length
            ? `<ol class="ref-list">${course.textbooks.map(b => `<li>${esc(b)}</li>`).join("")}</ol>`
            : `<p style="color:var(--ink-muted);font-size:13.5px;margin:0">No textbooks listed in the uploaded PDF page.</p>`}
          ${course.webRefs.length ? `
            <div class="sheet-head" style="margin-top:20px"><h3>Web References</h3></div>
            <ul class="ref-list">${course.webRefs.map(u => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u)}</a></li>`).join("")}</ul>
          ` : ""}
        </div>
      `;
    }

    return `
      ${renderTopbar(`Semester IV / ${course.code}`)}
      <section class="course-banner">
        <div class="course-banner-meta">
          <span class="code-pill">${esc(course.code)}</span>
          <span>L-T-P-C: ${esc(course.ltpc)}</span>
          <span>${course.credits}${course.cgpaCounted ? "" : "#"} credits</span>
          ${!course.cgpaCounted ? `<span class="tag tag-brass">Non-CGPA</span>` : ""}
        </div>
        <h2 class="course-banner-title">${esc(course.title)}</h2>
        <div class="banner-progress-row">
          <div class="progress-bar" style="height:8px">
            <span class="bar-mastered" style="width:${pM}%"></span>
            <span class="bar-practiced" style="width:${pP}%"></span>
            <span class="bar-read" style="width:${pR}%"></span>
          </div>
          <span style="font-family:var(--font-mono);font-size:13px;font-weight:600">${cs.pct}% · ${cs.s3}/${cs.total}</span>
        </div>
        ${course.note ? `<div class="banner-note">${esc(course.note)}</div>` : ""}
      </section>

      <div class="tabs">
        <button class="tab-btn ${ui.courseTab === "syllabus" ? "active" : ""}" data-tab="syllabus">Syllabus (${cs.total})</button>
        <button class="tab-btn ${ui.courseTab === "books" ? "active" : ""}" data-tab="books">Books & Outcomes</button>
      </div>
      ${body}
    `;
  }

  // ─── View: Revision Deck ───────────────────────────────────────────
  function renderRevision() {
    const items = getRevisionQueue();
    const current = items[ui.deckIndex % Math.max(1, items.length)];

    return `
      ${renderTopbar("Semester IV / Revision")}
      <div class="page-head-night">
        <div>
          <h2 class="page-title-night">Revision Deck</h2>
          <p class="page-sub-night">Flagged, low-confidence, and due topics collected for fast active recall.</p>
        </div>
        <span class="section-hint">${items.length} topic${items.length === 1 ? "" : "s"} due</span>
      </div>

      ${items.length && current ? `
        <div class="flashcard-sheet">
          <div>
            <div style="display:flex;justify-content:space-between;gap:10px;font-family:var(--font-mono);font-size:11px;color:var(--brass);text-transform:uppercase">
              <span>${esc(current.course.code)} · Unit ${esc(current.unit.roman)} · ${esc(current.reason)}</span>
              <span style="color:var(--ink-muted)">${(ui.deckIndex % items.length) + 1} / ${items.length}</span>
            </div>
            <div class="flashcard-title">${esc(current.topic.title)}</div>
            <div style="font-size:13px;color:var(--ink-muted)">${esc(current.course.shortTitle)} — ${esc(current.unit.title)}</div>
            ${ui.deckRevealed ? `
              <div class="flashcard-answer">
                ${current.ts.notes.trim()
                  ? esc(current.ts.notes)
                  : `<em style="color:var(--ink-muted)">No notes yet. Recall the key definition, diagram, and example before rating yourself.</em>`}
              </div>
            ` : ""}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin-top:24px">
            ${!ui.deckRevealed ? `
              <button class="btn btn-primary" data-action="reveal-card">Reveal Notes (Space)</button>
            ` : `
              <div style="display:flex;flex-wrap:wrap;gap:8px">
                <button class="btn btn-sm" style="background:var(--oxblood);border-color:var(--oxblood);color:var(--cream-50)" data-rate-card="again" data-topic="${esc(current.topic.id)}">Tomorrow</button>
                <button class="btn btn-sm" style="background:var(--brass);border-color:var(--brass);color:var(--cream-50)" data-rate-card="good" data-topic="${esc(current.topic.id)}">Good · 3d</button>
                <button class="btn btn-sm" style="background:var(--sage);border-color:var(--sage);color:var(--cream-50)" data-rate-card="mastered" data-topic="${esc(current.topic.id)}">Mastered · 10d</button>
              </div>
            `}
            <div style="display:flex;gap:8px">
              <button class="btn btn-sm" data-open-topic="${esc(current.topic.id)}">Edit notes</button>
              <button class="btn btn-sm" data-action="next-card">Skip →</button>
            </div>
          </div>
        </div>

        <div class="sheet sheet-compact">
          <div class="sheet-head"><h3>Up Next</h3><span>${items.length} topic${items.length === 1 ? "" : "s"}</span></div>
          ${items.map((it, idx) => `
            <div class="simple-row">
              <span class="dot ${it.ts.flagged ? "revise" : ""}"></span>
              <div style="min-width:0;cursor:pointer" data-jump-card="${idx}">
                <div class="row-title">${esc(it.topic.title)}</div>
                <div class="row-sub">${esc(it.course.code)} · Unit ${esc(it.unit.roman)} · ${esc(it.reason)}</div>
              </div>
              <button class="btn btn-sm" data-open-topic="${esc(it.topic.id)}">Notes</button>
            </div>`).join("")}
        </div>
      ` : `
        <div class="sheet empty-state">
          <h3>All caught up</h3>
          <p>Flag tricky topics or rate confidence 1–2/5 inside any course, and they will appear here for revision.</p>
          <button class="btn btn-primary" data-nav="overview">Back to Overview</button>
        </div>
      `}
    `;
  }

  // ─── View: Focus Timer & Today's Checklist ─────────────────────────
  function fmtTimer(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }

  function renderFocus() {
    const todayMins = state.focusLog[todayKey()]?.total || 0;
    return `
      ${renderTopbar("Semester IV / Focus")}
      <div class="page-head-night">
        <div>
          <h2 class="page-title-night">Focus Timer</h2>
          <p class="page-sub-night">A calm desk timer and simple checklist for today's study session.</p>
        </div>
        <span class="section-hint">Today: ${todayMins} min logged</span>
      </div>

      <section class="overview-split">
        <div class="timer-sheet">
          <div class="timer-modes">
            <button class="timer-mode-btn ${ui.timerMode === "focus" ? "active" : ""}" data-timer-mode="focus">25m Focus</button>
            <button class="timer-mode-btn ${ui.timerMode === "deep" ? "active" : ""}" data-timer-mode="deep">50m Deep</button>
            <button class="timer-mode-btn ${ui.timerMode === "break" ? "active" : ""}" data-timer-mode="break">5m Break</button>
          </div>
          <div>
            <select id="timerCourseSelect" class="select">
              ${visibleCourses().map(c => `<option value="${c.id}" ${ui.timerCourseId === c.id ? "selected" : ""}>${esc(c.code)} — ${esc(c.shortTitle)}</option>`).join("")}
            </select>
          </div>
          <div class="timer-display" id="timerDisplay">${fmtTimer(ui.timerSeconds)}</div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
            <button class="btn btn-primary" data-action="timer-toggle">${ui.timerRunning ? `${ICONS.pause} Pause` : `${ICONS.play} Start`}</button>
            <button class="btn" data-action="timer-reset">${ICONS.reset} Reset</button>
            <button class="btn" data-action="log-manual">+ Log 30m</button>
          </div>
        </div>

        <div class="sheet sheet-compact">
          <div class="sheet-head">
            <h3>Today's List</h3>
            <span>${state.todayTasks.filter(t => t.done).length}/${state.todayTasks.length}</span>
          </div>
          <form id="todayTaskForm" style="display:flex;gap:6px;margin-bottom:12px">
            <input id="todayTaskInput" class="input" style="flex:1" placeholder="Add a study task…" />
            <button class="btn btn-primary btn-sm" type="submit">Add</button>
          </form>
          ${state.todayTasks.length ? state.todayTasks.map(task => `
            <div class="simple-row" style="grid-template-columns:auto minmax(0,1fr) auto">
              <input type="checkbox" data-toggle-task="${esc(task.id)}" ${task.done ? "checked" : ""} />
              <span class="row-title" style="white-space:normal;${task.done ? "text-decoration:line-through;color:var(--ink-muted)" : ""}">${esc(task.text)}</span>
              <button class="icon-btn" data-del-task="${esc(task.id)}" title="Delete">${ICONS.x}</button>
            </div>`).join("") : `<p style="font-size:13px;color:var(--ink-muted);margin:8px 0 0">Keep it light — pick 2 or 3 topics to finish today.</p>`}
        </div>
      </section>
    `;
  }

  // ─── Render Shell ──────────────────────────────────────────────────
  function render() {
    renderSidebar();
    const main = document.getElementById("mainContent");
    if (!main) return;
    if (ui.view === "overview") main.innerHTML = renderOverview();
    else if (ui.view.startsWith("course:")) main.innerHTML = renderCourse(ui.view.slice(7));
    else if (ui.view === "revision") main.innerHTML = renderRevision();
    else if (ui.view === "focus") main.innerHTML = renderFocus();

    const mt = document.getElementById("mobileTitle");
    if (mt) {
      mt.textContent = ui.view.startsWith("course:") ? ui.view.slice(7)
        : ui.view === "overview" ? "Semester Ledger"
        : ui.view === "revision" ? "Revision" : "Focus";
    }
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar")?.classList.remove("open");
    document.getElementById("sidebarBackdrop")?.classList.remove("open");
  }

  function navigate(view) {
    ui.view = view;
    if (view.startsWith("course:")) {
      ui.courseTab = "syllabus";
      ui.filter = "all";
      ui.courseSearch = "";
    }
    if (view === "revision") {
      ui.deckIndex = 0;
      ui.deckRevealed = false;
    }
    closeMobileSidebar();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ─── Topic Drawer ──────────────────────────────────────────────────
  function openDrawer(topicId) {
    const ctx = findTopic(topicId);
    if (!ctx) return;
    ui.activeTopicId = topicId;
    const { course, unit, topic } = ctx;
    const ts = getTopic(topicId);
    const host = document.getElementById("drawerBackdrop");
    host.hidden = false;
    host.innerHTML = `
      <aside class="drawer" role="dialog" aria-modal="true" aria-label="Topic details">
        <div class="drawer-head">
          <div style="min-width:0">
            <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--brass);text-transform:uppercase;letter-spacing:.06em">${esc(course.code)} · Unit ${esc(unit.roman)}</div>
            <h3 class="drawer-title">${esc(topic.title)}</h3>
          </div>
          <button class="icon-btn" data-close-drawer aria-label="Close">${ICONS.x}</button>
        </div>
        <div class="drawer-body">
          <div>
            <span class="field-label">Mastery Stage</span>
            <div class="stage-grid">
              ${STAGES.map(s => `<button class="stage-option ${ts.stage === s.id ? "active" : ""}" data-drawer-stage="${s.id}">${s.label}</button>`).join("")}
            </div>
          </div>
          <div>
            <span class="field-label">Confidence (1–5)</span>
            <div class="conf-row">
              ${[1, 2, 3, 4, 5].map(n => `<button class="conf-btn ${ts.confidence >= n ? "active" : ""}" data-drawer-conf="${n}">${n}</button>`).join("")}
              ${ts.confidence > 0 ? `<button class="btn btn-sm btn-ghost" data-drawer-conf="0">Clear</button>` : ""}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-sm ${ts.flagged ? "btn-brass" : ""}" data-drawer-flag>${ICONS.flag} ${ts.flagged ? "Flagged" : "Flag to Revise"}</button>
            <button class="btn btn-sm ${ts.important ? "btn-primary" : ""}" data-drawer-imp>${ICONS.star} ${ts.important ? "Important / PYQ" : "Mark Important"}</button>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--cream-50);border:1px solid var(--rule);border-radius:8px">
            <div>
              <div style="font-size:13px;font-weight:500">${ts.revisions} revision${ts.revisions === 1 ? "" : "s"}</div>
              <div style="font-size:11.5px;color:var(--ink-muted)">${ts.lastReviewed ? `Last: ${fmtDate(ts.lastReviewed)}` : "Not yet revised"}</div>
            </div>
            <button class="btn btn-sm btn-primary" data-drawer-revise>Log Revision</button>
          </div>
          <div>
            <label class="field-label" for="drawerNotes">Notes & Key Points</label>
            <textarea id="drawerNotes" class="textarea" placeholder="Key definitions, diagrams, formulas, or exam questions…">${esc(ts.notes)}</textarea>
          </div>
          ${topic.isCustom ? `
            <button class="btn btn-sm btn-danger" data-delete-custom="${esc(unit.id)}:${esc(topic.id)}">${ICONS.trash} Delete custom topic</button>
          ` : ""}
        </div>
      </aside>
    `;
    document.getElementById("drawerNotes")?.addEventListener("input", e => {
      setTopic(topicId, { notes: e.target.value });
    });
  }

  function closeDrawer() {
    const host = document.getElementById("drawerBackdrop");
    if (host) { host.hidden = true; host.innerHTML = ""; }
    ui.activeTopicId = null;
    render();
  }

  // ─── Search Modal ──────────────────────────────────────────────────
  function openSearch() {
    const modal = document.getElementById("modalBackdrop");
    if (!modal) return;
    modal.hidden = false;
    modal.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-label="Search syllabus">
        <input id="globalSearchInput" class="search-modal-input" type="search" placeholder="Search any topic, unit, or course code…" autocomplete="off" />
        <div class="search-results" id="globalSearchResults"></div>
      </div>
    `;
    const input = document.getElementById("globalSearchInput");
    const update = () => {
      const q = input.value.trim().toLowerCase();
      const hits = [];
      COURSES.forEach(c => c.units.forEach(u => getUnitTopics(u).forEach(t => {
        if (!q || t.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || u.title.toLowerCase().includes(q) || getTopic(t.id).notes.toLowerCase().includes(q)) {
          hits.push({ c, u, t });
        }
      })));
      const box = document.getElementById("globalSearchResults");
      box.innerHTML = hits.length ? hits.slice(0, 22).map(({ c, u, t }) => {
        const ts = getTopic(t.id);
        return `
          <button class="search-result-item" data-search-pick="${esc(c.id)}:${esc(t.id)}">
            <div style="min-width:0">
              <div style="font-size:13.5px;font-weight:500">${esc(t.title)}</div>
              <div style="font-family:var(--font-mono);font-size:11px;color:var(--ink-muted)">${esc(c.code)} · Unit ${esc(u.roman)}</div>
            </div>
            <span class="stage-pill s${ts.stage}">${STAGES[ts.stage].short}</span>
          </button>`;
      }).join("") : `<div class="empty-state" style="padding:24px">No matches for "${esc(q)}"</div>`;
    };
    update();
    input.addEventListener("input", update);
    setTimeout(() => input.focus(), 10);
  }

  function closeModal() {
    const modal = document.getElementById("modalBackdrop");
    if (modal) { modal.hidden = true; modal.innerHTML = ""; }
  }

  // ─── Timer ─────────────────────────────────────────────────────────
  function logMinutes(courseId, mins) {
    const key = todayKey();
    if (!state.focusLog[key]) state.focusLog[key] = { total: 0, byCourse: {} };
    state.focusLog[key].total += mins;
    state.focusLog[key].byCourse[courseId] = (state.focusLog[key].byCourse[courseId] || 0) + mins;
    saveState();
  }

  function setTimerMode(mode) {
    clearInterval(ui.timerInterval);
    ui.timerRunning = false;
    ui.timerMode = mode;
    ui.timerSeconds = mode === "deep" ? 50 * 60 : mode === "break" ? 5 * 60 : 25 * 60;
    render();
  }

  function toggleTimer() {
    if (ui.timerRunning) {
      clearInterval(ui.timerInterval);
      ui.timerRunning = false;
      render();
      return;
    }
    ui.timerRunning = true;
    ui.timerInterval = setInterval(() => {
      ui.timerSeconds--;
      const d = document.getElementById("timerDisplay");
      if (d) d.textContent = fmtTimer(Math.max(0, ui.timerSeconds));
      if (ui.timerSeconds <= 0) {
        clearInterval(ui.timerInterval);
        ui.timerRunning = false;
        if (ui.timerMode !== "break") {
          const mins = ui.timerMode === "deep" ? 50 : 25;
          logMinutes(ui.timerCourseId, mins);
          showToast(`Logged ${mins} min to ${ui.timerCourseId}`);
        } else {
          showToast("Break done!");
        }
        setTimerMode(ui.timerMode);
      }
    }, 1000);
    render();
  }

  // ─── Backup / Restore ──────────────────────────────────────────────
  function exportBackup() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sem4-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Backup downloaded");
  }

  function importBackup() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json";
    input.addEventListener("change", () => {
      const f = input.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          state = { ...createDefaultState(), ...parsed };
          saveState();
          render();
          showToast("Backup restored");
        } catch {
          showToast("Invalid backup file");
        }
      };
      reader.readAsText(f);
    });
    input.click();
  }

  // ─── Events ────────────────────────────────────────────────────────
  document.addEventListener("click", e => {
    const t = e.target;
    if (t.closest("#mobileMenuBtn")) {
      document.getElementById("sidebar")?.classList.add("open");
      document.getElementById("sidebarBackdrop")?.classList.add("open");
      return;
    }
    if (t.id === "sidebarBackdrop") { closeMobileSidebar(); return; }
    if (t.id === "drawerBackdrop") { closeDrawer(); return; }
    if (t.id === "modalBackdrop") { closeModal(); return; }
    if (t.closest("[data-close-drawer]")) { closeDrawer(); return; }

    const nav = t.closest("[data-nav]");
    if (nav) { navigate(nav.dataset.nav); return; }

    const act = t.closest("[data-action]")?.dataset.action;
    if (act) {
      if (act === "open-search") openSearch();
      else if (act === "print") window.print();
      else if (act === "export") exportBackup();
      else if (act === "import") importBackup();
      else if (act === "reset-all") {
        if (window.confirm("Reset all progress, notes, and focus logs?")) {
          localStorage.removeItem(STORAGE_KEY);
          localStorage.removeItem(LEGACY_KEY);
          state = createDefaultState();
          render();
          showToast("Progress reset");
        }
      } else if (act === "reveal-card") { ui.deckRevealed = true; render(); }
      else if (act === "next-card") { ui.deckIndex++; ui.deckRevealed = false; render(); }
      else if (act === "timer-toggle") toggleTimer();
      else if (act === "timer-reset") setTimerMode(ui.timerMode);
      else if (act === "log-manual") {
        logMinutes(ui.timerCourseId, 30);
        showToast(`Logged 30 min to ${ui.timerCourseId}`);
        render();
      }
      return;
    }

    const tab = t.closest("[data-tab]");
    if (tab) { ui.courseTab = tab.dataset.tab; render(); return; }

    const flt = t.closest("[data-filter]");
    if (flt) { ui.filter = flt.dataset.filter; render(); return; }

    const ut = t.closest("[data-toggle-unit]");
    if (ut) {
      const id = ut.dataset.toggleUnit;
      state.collapsedUnits[id] = !state.collapsedUnits[id];
      saveState();
      render();
      return;
    }

    const cyc = t.closest("[data-cycle-topic]");
    if (cyc) {
      const id = cyc.dataset.cycleTopic;
      const next = (getTopic(id).stage + 1) % 4;
      setTopic(id, { stage: next, ...(next === 3 && !getTopic(id).lastReviewed ? { lastReviewed: new Date().toISOString() } : {}) });
      render();
      return;
    }

    const flg = t.closest("[data-flag-topic]");
    if (flg) {
      const id = flg.dataset.flagTopic;
      const next = !getTopic(id).flagged;
      setTopic(id, { flagged: next });
      showToast(next ? "Added to Revision" : "Removed from Revision");
      render();
      return;
    }

    const op = t.closest("[data-open-topic]");
    if (op) { openDrawer(op.dataset.openTopic); return; }

    const pick = t.closest("[data-search-pick]");
    if (pick) {
      const [cid, tid] = pick.dataset.searchPick.split(":");
      closeModal();
      navigate(`course:${cid}`);
      setTimeout(() => openDrawer(tid), 40);
      return;
    }

    const mu = t.closest("[data-mark-unit]");
    if (mu) {
      const uid = mu.dataset.markUnit;
      const target = Number(mu.dataset.stage);
      for (const c of COURSES) {
        const u = c.units.find(x => x.id === uid);
        if (u) {
          getUnitTopics(u).forEach(tp => setTopic(tp.id, { stage: target }));
          render();
          showToast(target === 3 ? "Unit mastered" : "Unit reset");
          break;
        }
      }
      return;
    }

    const at = t.closest("[data-add-topic]");
    if (at) {
      const uid = at.dataset.addTopic;
      const title = window.prompt("New topic, lab experiment, or PYQ:");
      if (title && title.trim()) {
        if (!state.customTopics[uid]) state.customTopics[uid] = [];
        state.customTopics[uid].push({ id: `${uid}-C${Date.now()}`, title: title.trim() });
        saveState();
        render();
        showToast("Topic added");
      }
      return;
    }

    const delC = t.closest("[data-delete-custom]");
    if (delC) {
      const [uid, tid] = delC.dataset.deleteCustom.split(":");
      state.customTopics[uid] = (state.customTopics[uid] || []).filter(tp => tp.id !== tid);
      delete state.topics[tid];
      saveState();
      closeDrawer();
      showToast("Topic removed");
      return;
    }

    if (ui.activeTopicId) {
      const ds = t.closest("[data-drawer-stage]");
      if (ds) { setTopic(ui.activeTopicId, { stage: Number(ds.dataset.drawerStage) }); openDrawer(ui.activeTopicId); return; }
      const dc = t.closest("[data-drawer-conf]");
      if (dc) { setTopic(ui.activeTopicId, { confidence: Number(dc.dataset.drawerConf) }); openDrawer(ui.activeTopicId); return; }
      if (t.closest("[data-drawer-flag]")) { setTopic(ui.activeTopicId, { flagged: !getTopic(ui.activeTopicId).flagged }); openDrawer(ui.activeTopicId); return; }
      if (t.closest("[data-drawer-imp]")) { setTopic(ui.activeTopicId, { important: !getTopic(ui.activeTopicId).important }); openDrawer(ui.activeTopicId); return; }
      if (t.closest("[data-drawer-revise]")) {
        const cur = getTopic(ui.activeTopicId);
        setTopic(ui.activeTopicId, {
          revisions: cur.revisions + 1,
          lastReviewed: new Date().toISOString(),
          nextReview: new Date(Date.now() + 7 * 86400000).toISOString(),
          flagged: false
        });
        showToast("Revision logged");
        openDrawer(ui.activeTopicId);
        return;
      }
    }

    const jc = t.closest("[data-jump-card]");
    if (jc) { ui.deckIndex = Number(jc.dataset.jumpCard); ui.deckRevealed = false; render(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }

    const rc = t.closest("[data-rate-card]");
    if (rc) {
      const tid = rc.dataset.topic;
      const r = rc.dataset.rateCard;
      const cur = getTopic(tid);
      const now = new Date().toISOString();
      if (r === "again") setTopic(tid, { revisions: cur.revisions + 1, lastReviewed: now, nextReview: new Date(Date.now() + 86400000).toISOString(), flagged: true, confidence: Math.min(cur.confidence || 2, 2) });
      else if (r === "good") setTopic(tid, { revisions: cur.revisions + 1, lastReviewed: now, nextReview: new Date(Date.now() + 3 * 86400000).toISOString(), flagged: false, confidence: Math.max(cur.confidence, 3), stage: Math.max(cur.stage, 2) });
      else setTopic(tid, { revisions: cur.revisions + 1, lastReviewed: now, nextReview: new Date(Date.now() + 10 * 86400000).toISOString(), flagged: false, confidence: 5, stage: 3 });
      ui.deckIndex++;
      ui.deckRevealed = false;
      showToast("Saved");
      render();
      return;
    }

    const tm = t.closest("[data-timer-mode]");
    if (tm) { setTimerMode(tm.dataset.timerMode); return; }

    const dt = t.closest("[data-del-task]");
    if (dt) {
      state.todayTasks = state.todayTasks.filter(x => x.id !== dt.dataset.delTask);
      saveState();
      render();
    }
  });

  document.addEventListener("submit", e => {
    if (e.target.id === "todayTaskForm") {
      e.preventDefault();
      const inp = document.getElementById("todayTaskInput");
      const text = inp?.value.trim();
      if (!text) return;
      state.todayTasks.push({ id: String(Date.now()), text, done: false });
      saveState();
      render();
    }
  });

  document.addEventListener("change", e => {
    const t = e.target;
    if (t.id === "toggleNCC") { state.includeNCC = t.checked; saveState(); render(); }
    else if (t.id === "examDateInput") { state.examDate = t.value; saveState(); render(); }
    else if (t.id === "timerCourseSelect") { ui.timerCourseId = t.value; }
    else if (t.dataset.outcome) { state.outcomes[t.dataset.outcome] = t.checked; saveState(); render(); }
    else if (t.dataset.toggleTask) {
      const task = state.todayTasks.find(x => x.id === t.dataset.toggleTask);
      if (task) { task.done = t.checked; saveState(); render(); }
    }
  });

  document.addEventListener("input", e => {
    if (e.target.id === "courseSearchInput") {
      ui.courseSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const r = document.getElementById("courseSearchInput");
      if (r) { r.focus(); try { r.setSelectionRange(pos, pos); } catch {} }
    }
  });

  document.addEventListener("keydown", e => {
    const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); return; }
    if (!typing && e.key === "/") { e.preventDefault(); openSearch(); return; }
    if (e.key === "Escape") {
      if (!document.getElementById("modalBackdrop")?.hidden) closeModal();
      else if (!document.getElementById("drawerBackdrop")?.hidden) closeDrawer();
      else closeMobileSidebar();
      return;
    }
    if (!typing && e.code === "Space" && ui.view === "revision" && !ui.deckRevealed) {
      e.preventDefault();
      ui.deckRevealed = true;
      render();
    }
  });

  render();
})();
