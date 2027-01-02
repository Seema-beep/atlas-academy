/* =====================================================================
   ATLAS ACADEMY — Core Desktop App Controller
   ===================================================================== */

(() => {
  const STORAGE_KEY = "atlas_academy_state_v1";
  const LEVELS = [
    { lvl: 1, min: 0, title: "Curious Explorer" },
    { lvl: 2, min: 120, title: "Apprentice Scholar" },
    { lvl: 3, min: 300, title: "Pattern Seeker" },
    { lvl: 4, min: 600, title: "Lab Investigator" },
    { lvl: 5, min: 1000, title: "Polymath Builder" },
    { lvl: 6, min: 1550, title: "Master Thinker" },
    { lvl: 7, min: 2200, title: "Grand Synthesizer" },
    { lvl: 8, min: 3000, title: "Atlas Fellow" }
  ];

  const BADGES = [
    { id: "first-lesson", icon: "📖", name: "First Step", desc: "Complete your first lesson.", check: s => s.completedLessons.length >= 1 },
    { id: "bookworm", icon: "📚", name: "Avid Reader", desc: "Complete 10 lessons.", check: s => s.completedLessons.length >= 10 },
    { id: "polymath", icon: "🌟", name: "Polymath", desc: "Complete a lesson in 5 different subjects.", check: s => countSubjectsCompleted(s) >= 5 },
    { id: "quiz-rookie", icon: "⚡", name: "Quiz Challenger", desc: "Finish your first quiz run.", check: s => s.quizzesTaken >= 1 },
    { id: "quiz-ace", icon: "🎯", name: "Sharp Shooter", desc: "Score 90%+ on a quiz (5+ questions).", check: s => s.bestQuizPct >= 90 },
    { id: "lab-rat", icon: "🧪", name: "Lab Explorer", desc: "Open 3 different interactive labs.", check: s => s.visitedLabs.length >= 3 },
    { id: "all-labs", icon: "🔬", name: "Mad Scientist", desc: "Try all 22 interactive labs.", check: s => s.visitedLabs.length >= 22 },
    { id: "fc-start", icon: "🗂", name: "Memory Spark", desc: "Review 10 flashcards.", check: s => s.flashcardsReviewed >= 10 },
    { id: "fc-author", icon: "✍️", name: "Card Creator", desc: "Create a custom flashcard.", check: s => s.customCards.length >= 1 },
    { id: "note-taker", icon: "📝", name: "Chronicler", desc: "Save 2 study notes.", check: s => s.notes.length >= 2 },
    { id: "pomodoro", icon: "⏱", name: "Deep Focus", desc: "Complete a Pomodoro focus session.", check: s => s.pomoSessions >= 1 },
    { id: "xp-1000", icon: "👑", name: "Kilopoint Hero", desc: "Reach 1,000 total XP.", check: s => s.xp >= 1000 }
  ];

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function defaultState() {
    return {
      xp: 0,
      streak: 1,
      lastActiveDay: todayStr(),
      theme: "dark",
      completedLessons: [],
      bookmarks: [],
      visitedLabs: [],
      awardedKeys: [],
      quizzesTaken: 0,
      questionsAnswered: 0,
      questionsCorrect: 0,
      bestQuizPct: 0,
      flashcardsReviewed: 0,
      cardSchedule: {}, // id -> { due, interval, ease }
      customCards: [],
      notes: [
        {
          id: "welcome-note",
          title: "Welcome to Atlas Academy!",
          updatedAt: Date.now(),
          body: "Use this space for your personal study notes, summaries, and Feynman-style explanations.\n\nQuick tips:\n- Press Ctrl+K anytime to jump to any lesson, element, formula, or glossary term.\n- Explore 24 subjects, 22 interactive labs (incl. NCERT labs), 291 animated 3D Kaaji videos & 12 free + 16 paid + 10 NCERT courses.\n- Review due flashcards daily to build unstoppable long-term memory!\n"
        }
      ],
      pomoSessions: 0,
      waitlist: [],
      paymentRequests: [],
      customCourses: [],
      customModuleDone: [],
      myLabs: [],
      studentName: "",
      askedName: false,
      activity: []
    };
  }

  let state = defaultState();
  let currentView = "dashboard";
  let currentSubjectId = null;
  let currentLessonId = null;
  let currentLabId = null;
  let quizSession = null;
  let fcSession = { deck: "all", flipped: false, queue: [], index: 0, doneToday: 0 };
  let activeNoteId = null;
  let apiAvailable = false;
  let saveTimer = null;

  // Pomodoro runtime state (persists across view changes!)
  const pomo = {
    mode: "focus",
    focusMin: 25,
    breakMin: 5,
    remaining: 25 * 60,
    total: 25 * 60,
    running: false,
    tickId: null
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function allLessons() {
    const out = [];
    window.ATLAS_SUBJECTS.forEach(sub => {
      sub.lessons.forEach(les => out.push({ ...les, subject: sub }));
    });
    return out;
  }

  function allCards() {
    return [...window.ATLAS_FLASHCARDS, ...state.customCards];
  }

  function countSubjectsCompleted(s) {
    const set = new Set();
    window.ATLAS_SUBJECTS.forEach(sub => {
      if (sub.lessons.some(l => s.completedLessons.includes(l.id))) set.add(sub.id);
    });
    return set.size;
  }

  function getLevelInfo(xp) {
    let cur = LEVELS[0], next = LEVELS[1];
    for (let i = 0; i < LEVELS.length; i++) {
      if (xp >= LEVELS[i].min) { cur = LEVELS[i]; next = LEVELS[i + 1] || null; }
    }
    const pct = next ? Math.min(100, ((xp - cur.min) / (next.min - cur.min)) * 100) : 100;
    return { ...cur, nextMin: next ? next.min : cur.min, pct };
  }

  function getDueCards(subject = "all") {
    const now = Date.now();
    return allCards().filter(c => {
      if (subject !== "all" && c.subject !== subject) return false;
      const sched = state.cardSchedule[c.id];
      return !sched || sched.due <= now;
    });
  }

  /* -------------------------------------------------------------------
     PERSISTENCE (localStorage + local Python /api/state)
     ------------------------------------------------------------------- */
  function mergeState(raw) {
    const base = defaultState();
    if (!raw || typeof raw !== "object") return base;
    return { ...base, ...raw };
  }

  async function loadState() {
    let local = null;
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      if (s) local = JSON.parse(s);
    } catch (_) {}
    state = mergeState(local);

    if (location.protocol.startsWith("http") && /^(localhost|127\.0\.0\.1)$/i.test(location.hostname)) {
      try {
        const res = await fetch("/api/state", { cache: "no-store" });
        if (res.ok) {
          apiAvailable = true;
          const json = await res.json();
          if (json && json.state && Object.keys(json.state).length > 0) {
            state = mergeState(json.state);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          }
          updateSaveStatus("Saved to disk");
        }
      } catch (_) {
        apiAvailable = false;
      }
    }

    // Update daily streak
    const today = todayStr();
    if (state.lastActiveDay !== today) {
      const prev = new Date(state.lastActiveDay + "T00:00:00");
      const cur = new Date(today + "T00:00:00");
      const diffDays = Math.round((cur - prev) / 86400000);
      if (diffDays === 1) state.streak += 1;
      else if (diffDays > 1) state.streak = 1;
      state.lastActiveDay = today;
      scheduleSave();
    }

    document.documentElement.setAttribute("data-theme", state.theme || "dark");
    activeNoteId = state.notes[0]?.id || null;
  }

  function updateSaveStatus(label) {
    const el = document.getElementById("saveText");
    if (el) el.textContent = label;
  }

  function scheduleSave() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    if (apiAvailable) {
      updateSaveStatus("Saving...");
      clearTimeout(saveTimer);
      saveTimer = setTimeout(async () => {
        try {
          const res = await fetch("/api/state", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(state)
          });
          updateSaveStatus(res.ok ? "Saved to disk" : "Saved locally");
        } catch (_) {
          updateSaveStatus("Saved locally");
        }
      }, 280);
    }
    refreshChrome();
  }

  function addActivity(label) {
    state.activity.unshift({ label, ts: Date.now() });
    if (state.activity.length > 18) state.activity.length = 18;
  }

  function awardXP(amount, onceKey = null, silent = false) {
    if (onceKey) {
      if (onceKey.startsWith("lab:")) {
        const lid = onceKey.slice(4);
        if (!state.visitedLabs.includes(lid)) state.visitedLabs.push(lid);
      }
      if (state.awardedKeys.includes(onceKey)) {
        scheduleSave();
        return;
      }
      state.awardedKeys.push(onceKey);
    }
    const prevLvl = getLevelInfo(state.xp).lvl;
    state.xp += amount;
    const newLvl = getLevelInfo(state.xp).lvl;
    if (!silent) toast(`+${amount} XP earned!`, "success");
    if (newLvl > prevLvl) toast(`🎉 Level Up! You reached Level ${newLvl}!`, "success");
    checkBadges();
    scheduleSave();
  }

  function checkBadges() {
    const unlocked = state.awardedKeys.filter(k => k.startsWith("badge:"));
    BADGES.forEach(b => {
      const key = `badge:${b.id}`;
      if (!unlocked.includes(key) && b.check(state)) {
        state.awardedKeys.push(key);
        toast(`🏆 Badge Unlocked: ${b.name}!`, "success");
      }
    });
  }

  /* -------------------------------------------------------------------
     TOASTS & MODALS
     ------------------------------------------------------------------- */
  function toast(msg, kind = "") {
    const stack = document.getElementById("toastStack");
    const el = document.createElement("div");
    el.className = `toast ${kind}`;
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translateY(8px)"; el.style.transition = "all 0.25s"; }, 2600);
    setTimeout(() => el.remove(), 2900);
  }

  function openInfoModal(title, html) {
    document.getElementById("infoModalTitle").textContent = title;
    document.getElementById("infoModalBody").innerHTML = html;
    document.getElementById("infoModal").classList.remove("hidden");
  }
  function closeInfoModal() {
    document.getElementById("infoModal").classList.add("hidden");
    const box = document.getElementById("infoModalBox");
    if (box) box.style.maxWidth = "";
  }

  /* -------------------------------------------------------------------
     CHROME & NAVIGATION
     ------------------------------------------------------------------- */
  function refreshChrome() {
    const lv = getLevelInfo(state.xp);
    document.getElementById("sidebarLevel").textContent = lv.lvl;
    document.getElementById("sidebarLevelTitle").textContent = (state.studentName && state.studentName.trim()) ? state.studentName.trim() : lv.title;
    document.getElementById("sidebarXP").textContent = state.xp.toLocaleString();
    document.getElementById("sidebarStreak").textContent = state.streak;
    document.getElementById("sidebarXPFill").style.width = `${lv.pct}%`;
    document.getElementById("topXP").textContent = state.xp.toLocaleString();
    document.getElementById("topStreak").textContent = state.streak;
    document.getElementById("navLessonsBadge").textContent = `${state.completedLessons.length}/${allLessons().length}`;
    document.getElementById("navDueBadge").textContent = getDueCards().length;
    document.getElementById("themeToggle").innerHTML = state.theme === "light" ? "&#127769;" : "&#9728;";
  }

  const VIEW_TITLES = {
    dashboard: "Home Hub",
    aihub: "Atlas AI Learning Hub (5 AI Pillars)",
    studios: "Atlas Specialized Studios (6–11)",
    arena: "Atlas Arena — Leaderboard, Challenges, Science Fair & Missions",
    future: "Future & Careers — Explorer, Skills, Portfolio & Innovation Lab",
    institute: "Institute Hub — Parent, Teacher, Reports, Library, Classroom, Certs & Community",
    universe: "Atlas Universe — 7 Interactive Learning Worlds",
    intelligence: "Atlas Intelligence — Learning Twin, Exam Generator, Knowledge Graph & Lecture AI",
    simulators: "STEM Simulators — Physics, Biology 3D, Chemistry 3D, Robotics, Earth & Engineering",
    global: "Global Campus — Classroom, Exchange, Journal, Conferences, Quiz League & Mentors",
    ventures: "Ventures & MUN — Startup, Patent, Incubator, Debate, Model UN & Career Sims",
    campusops: "School Ops — Portal, Attendance, Analytics, Teacher Academy & Accreditation",
    access: "Atlas Global Access — Languages, Curricula, Translation, Time-Zones & Accessibility",
    pathways: "Atlas Pathways — Complete Academic Journey Planner",
    library: "Subjects & Lessons",
    courses: "Courses & Pro Masterclasses",
    explore: "EXPLORE COURSES — Public Marketplace",
    ncert: "NCERT Class 6–10 Hub (ncert.nic.in)",
    jee: "JEE Models — Paid Pro Course App (₹2,399)",
    neet: "NEET Models — Paid Pro Course App (₹2,399)",
    teachers: "Teachers' Course Run — Live Publishing Studio",
    videos: "AI Interactive Video Studio",
    ppt: "Notes-Ready Slides & PPT Decks",
    labs: "Interactive Labs",
    quiz: "Quiz Arena",
    ultimate: "Ultimate Arena — Anzan, Mock Exam & Backup",
    games: "Brain Games, Planner, Audio & Themes",
    flashcards: "Spaced-Repetition Flashcards",
    reference: "Formula Vault & Glossary",
    tools: "Focus Timer & Study Notes",
    progress: "Progress & Badges",
    director: "Director's Desk — Manvik Talukdar",
    ambassador: "Brand Ambassador — Tejash Bhuyan",
    contact: "Gmail & Support"
  };

  function navigate(view, opts = {}) {
    window.AtlasLabs.stopActive();
    if (window.AtlasStudio) window.AtlasStudio.stopVideo();
    if (window.AtlasUltimate) window.AtlasUltimate.stopTimers();
    if (window.AtlasUltimate2) window.AtlasUltimate2.stopAll();
    if (window.AtlasDirector) window.AtlasDirector.stop();
    if (window.AtlasAmbassador) window.AtlasAmbassador.stop();
    if (window.AtlasAIHub) window.AtlasAIHub.stopVoice();
    if (window.AtlasUniverse) window.AtlasUniverse.stop();
    if (window.AtlasIntelligence) window.AtlasIntelligence.stop();
    if (window.AtlasSimulators) window.AtlasSimulators.stop();
    currentView = view;
    if (opts.subjectId !== undefined) currentSubjectId = opts.subjectId;
    if (opts.lessonId !== undefined) currentLessonId = opts.lessonId;
    if (opts.labId !== undefined) currentLabId = opts.labId;

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    document.getElementById("topbarTitle").textContent = VIEW_TITLES[view] || "Atlas Academy";
    document.getElementById("sidebar").classList.remove("open");

    const content = document.getElementById("content");
    content.scrollTop = 0;

    switch (view) {
      case "dashboard": renderDashboard(content); break;
      case "aihub":
        window.AtlasAIHub?.render(content, {
          state,
          onSave: scheduleSave,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          toast
        });
        break;
      case "studios":
        window.AtlasStudios?.render(content, {
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          toast,
          initialTab: opts.studioTab || "research"
        });
        break;
      case "library": renderLibrary(content); break;
      case "courses":
        window.AtlasStudio.renderCourses(content, {
          state,
          onSave: scheduleSave,
          onNavigate: navigate,
          openModal: openInfoModal,
          toast
        });
        break;
      case "explore":
        window.AtlasCoursePlatform?.renderMarketplace(content, {
          onNavigate: navigate,
          toast
        });
        break;
      case "ncert":
        window.AtlasNCERT?.render(content, {
          state,
          onSave: scheduleSave,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          openModal: openInfoModal,
          toast
        });
        break;
      case "jee":
        window.AtlasJEE?.render(content, {
          state,
          onSave: scheduleSave,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          openModal: openInfoModal,
          toast
        });
        break;
      case "neet":
        window.AtlasNEET?.render(content, {
          state,
          onSave: scheduleSave,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          openModal: openInfoModal,
          toast
        });
        break;
      case "teachers":
        window.AtlasTeachersRun?.render(content, { state, onSave: scheduleSave, onNavigate: navigate, toast });
        break;
      case "videos":
        window.AtlasStudio.renderVideos(content, {
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          onNavigate: navigate,
          openTopic: opts.videoObj || opts.videoTopic || null
        });
        break;
      case "ppt":
        window.AtlasPPT.renderHub(content, { openModal: openInfoModal, toast });
        break;
      case "labs": renderLabs(content); break;
      case "quiz": renderQuizView(content); break;
      case "ultimate":
        window.AtlasUltimate.renderArena(content, {
          state, onSave: scheduleSave, onXP: awardXP, toast
        });
        break;
      case "arena":
        window.AtlasArena?.render(content, {
          state,
          onSave: scheduleSave,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          openModal: openInfoModal,
          toast,
          initialTab: opts.arenaTab || "leaderboard"
        });
        break;
      case "future":
        window.AtlasFuture?.render(content, {
          state,
          onSave: scheduleSave,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          openModal: openInfoModal,
          toast,
          initialTab: opts.futureTab || "careers"
        });
        break;
      case "institute":
        window.AtlasInstitute?.render(content, {
          state,
          onSave: scheduleSave,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          openModal: openInfoModal,
          toast,
          initialTab: opts.instTab || "parent"
        });
        break;
      case "universe":
        window.AtlasUniverse?.render(content, {
          state,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          toast,
          initialWorld: opts.worldId || null
        });
        break;
      case "intelligence":
        window.AtlasIntelligence?.render(content, {
          state,
          onSave: scheduleSave,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          openModal: openInfoModal,
          toast,
          initialTab: opts.intelTab || "twin"
        });
        break;
      case "simulators":
        window.AtlasSimulators?.render(content, {
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          toast,
          initialTab: opts.simTab || "physics"
        });
        break;
      case "global":
        window.AtlasGlobal?.render(content, {
          state,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          openModal: openInfoModal,
          toast,
          initialTab: opts.globalTab || "classroom"
        });
        break;
      case "ventures":
        window.AtlasVentures?.render(content, {
          state,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          openModal: openInfoModal,
          toast,
          initialTab: opts.venTab || "startup"
        });
        break;
      case "campusops":
        window.AtlasCampusAdmin?.render(content, {
          state,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          toast,
          initialTab: opts.opsTab || "portal"
        });
        break;
      case "access":
        window.AtlasAccess?.render(content, {
          onNavigate: navigate,
          toast
        });
        break;
      case "pathways":
        window.AtlasPathways?.render(content, {
          state,
          onNavigate: navigate,
          onXP: (amt, key, silent) => awardXP(amt, key, silent),
          toast
        });
        break;
      case "games":
        window.AtlasUltimate2.renderGamesHub(content, {
          state, onSave: scheduleSave, onXP: awardXP, toast
        });
        break;
      case "flashcards": renderFlashcards(content); break;
      case "reference": renderReference(content); break;
      case "tools": renderTools(content); break;
      case "progress": renderProgress(content); break;
      case "director":
        window.AtlasDirector.render(content, { onNavigate: navigate, toast });
        break;
      case "ambassador":
        window.AtlasAmbassador?.render(content, { onNavigate: navigate, toast });
        break;
      case "auth":
        window.AtlasAuth?.openPortal({ mode: "signin" });
        renderDashboard(content);
        break;
      case "contact": window.AtlasStudio.renderContact(content, { toast }); break;
      default: renderDashboard(content);
    }
    refreshChrome();
  }

  /* -------------------------------------------------------------------
     VIEW 1: HOME HUB DASHBOARD
     ------------------------------------------------------------------- */
  function renderDashboard(el) {
    const lessons = allLessons();
    const done = state.completedLessons.length;
    const total = lessons.length;
    const nextLesson = lessons.find(l => !state.completedLessons.includes(l.id)) || lessons[0];
    const due = getDueCards().length;
    const quote = window.ATLAS_QUOTES[new Date().getDate() % window.ATLAS_QUOTES.length];
    const badgesUnlocked = BADGES.filter(b => b.check(state)).length;
    const acc = state.questionsAnswered > 0 ? Math.round((state.questionsCorrect / state.questionsAnswered) * 100) : 0;

    el.innerHTML = `
      <div class="hero-banner">
        <div style="position:relative; z-index:1; flex:1; min-width:280px">
          <span class="hero-kicker">Offline Desktop Learning Studio</span>
          <h1 class="hero-title">${state.studentName && state.studentName.trim() ? `Welcome back, ${esc(state.studentName.trim())}!` : "Welcome back to Atlas Academy"}</h1>
          <p class="hero-desc">
            ${window.ATLAS_SUBJECTS.length} complete subjects, ${total} interactive lessons, ${window.AtlasLabs.LAB_CATALOG.length} live labs (including Piano Studio &amp; Code Playground), all 118 periodic elements, ${window.ATLAS_QUIZZES.length} quizzes, and spaced-repetition flashcards — 100% offline.
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary" id="heroContinue">Continue: ${esc(nextLesson.title)} &rarr;</button>
            <button class="btn btn-light" id="heroVideos">&#127916; AI Videos</button>
            <button class="btn btn-light" id="heroCourses">&#127891; Courses</button>
            <button class="btn btn-light" id="heroLabs">&#129514; Labs</button>
          </div>
        </div>
        <div class="hero-kaaji">
          <img src="assets/kaaji-teacher.jpg" alt="Kaaji the Rhinoceros Teacher" />
          <div>
            <div style="font-size:11px; text-transform:uppercase; letter-spacing:0.1em; color:#67e8f9; font-weight:700">Permanent AI Teacher</div>
            <div style="font-weight:800; font-size:17px; margin:2px 0">Hi! I'm Kaaji &#129423;</div>
            <div class="hero-quote-text" style="font-size:12.2px; margin-bottom:0">"${esc(quote.text)}" <span style="color:#93c5fd">— ${esc(quote.author)}</span></div>
          </div>
        </div>
      </div>

      <div class="grid-4 mb-2">
        <div class="card kpi-card">
          <div class="kpi-icon" style="background:var(--primary-soft); color:#818cf8">&#128218;</div>
          <div><div class="kpi-val">${done} / ${total}</div><div class="kpi-label">Lessons Mastered</div></div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-icon" style="background:var(--warn-soft); color:#fbbf24">&#128199;</div>
          <div><div class="kpi-val">${due}</div><div class="kpi-label">Flashcards Due</div></div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-icon" style="background:var(--accent-soft); color:#22d3ee">&#127919;</div>
          <div><div class="kpi-val">${acc}%</div><div class="kpi-label">Quiz Accuracy</div></div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-icon" style="background:var(--success-soft); color:#34d399">&#127942;</div>
          <div><div class="kpi-val">${badgesUnlocked} / ${BADGES.length}</div><div class="kpi-label">Badges Unlocked</div></div>
        </div>
      </div>

      <div class="row-between mt-3 mb-1">
        <h2>Explore ${window.ATLAS_SUBJECTS.length} Subjects</h2>
        <button class="btn btn-sm btn-ghost" id="dashAllSub">View all &rarr;</button>
      </div>
      <div class="grid-4">
        ${window.ATLAS_SUBJECTS.map(sub => {
          const sDone = sub.lessons.filter(l => state.completedLessons.includes(l.id)).length;
          const pct = Math.round((sDone / sub.lessons.length) * 100);
          return `
            <div class="card interactive subject-card" data-open-subject="${sub.id}">
              <div class="subject-top">
                <div class="subject-icon" style="background:${sub.soft}; color:${sub.color}">${sub.icon}</div>
                <span class="chip">${sDone}/${sub.lessons.length}</span>
              </div>
              <div class="subject-title">${esc(sub.name)}</div>
              <div class="subject-desc">${esc(sub.desc)}</div>
              <div>
                <div class="subject-meta"><span>Mastery</span><span>${pct}%</span></div>
                <div class="progress-bar"><div class="progress-fill" style="width:${pct}%; background:${sub.color}"></div></div>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="row-between mt-3 mb-1">
        <h2>Interactive Learning Labs</h2>
        <button class="btn btn-sm btn-ghost" id="dashAllLabs">Open lab hub &rarr;</button>
      </div>
      <div class="grid-3">
        ${window.AtlasLabs.LAB_CATALOG.map(l => `
          <div class="card interactive row" data-open-lab="${l.id}" style="gap:14px; flex-wrap:nowrap">
            <div class="subject-icon" style="background:${l.color}26; color:${l.color}; flex-shrink:0">${l.icon}</div>
            <div style="min-width:0">
              <div style="font-weight:750">${l.name}</div>
              <div class="muted" style="font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${l.desc}</div>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="dir-home-card mt-3">
        <div class="dir-home-left">
          <div class="dir-home-avatar">MT</div>
          <div>
            <div style="font-size:10.5px; text-transform:uppercase; letter-spacing:0.1em; color:#fde047; font-weight:800">Director's Desk • Official Message</div>
            <div style="font-size:16.5px; font-weight:850; margin:2px 0">Manvik Talukdar — Atlas Academy</div>
            <div style="font-size:12.5px; color:#cbd5e1">Founder of World of Manvik &amp; The ManvikVerse • “Education should be a right, not a luxury.”</div>
          </div>
        </div>
        <button class="btn btn-primary" id="dashOpenDirector">👑 Open Director's Page &rarr;</button>
      </div>
      <div class="dir-home-card mt-2" style="background:linear-gradient(125deg,#091224,#0c4a6e,#1e1b4b);border-color:rgba(56,189,248,0.48)">
        <div class="dir-home-left">
          <div class="dir-home-avatar" style="background:linear-gradient(135deg,#f59e0b,#38bdf8);color:#091224">TB</div>
          <div>
            <div style="font-size:10.5px;text-transform:uppercase;letter-spacing:0.1em;color:#67e8f9;font-weight:800">Brand Ambassador • Indian Skating Team 🇮🇳</div>
            <div style="font-size:16.5px;font-weight:850;margin:2px 0">Tejash Bhuyan — U-8 Skating Champion</div>
            <div style="font-size:12.5px;color:#cbd5e1">3× Assam Gold • National Silver 2026 • Ready for Jakarta International Challenge!</div>
          </div>
        </div>
        <button class="btn btn-primary" id="dashOpenAmbassador" style="background:linear-gradient(135deg,#f59e0b,#0ea5e9);color:#091224;font-weight:900">🛼 Brand Ambassador &rarr;</button>
      </div>
      ${window.AtlasUltimate ? window.AtlasUltimate.renderDailyQuestsHTML(state) : ""}
    `;

    el.querySelector("#dashOpenDirector")?.addEventListener("click", () => navigate("director"));
    el.querySelector("#dashOpenAmbassador")?.addEventListener("click", () => navigate("ambassador"));

    el.querySelector("#claimDailyBtn")?.addEventListener("click", () => {
      state.dailyClaimDay = new Date().toISOString().slice(0, 10);
      addActivity("Claimed Daily Explorer Quests bonus!");
      awardXP(100, null, false);
      renderDashboard(el);
    });

    el.querySelector("#heroContinue").addEventListener("click", () => navigate("library", { subjectId: nextLesson.subject.id, lessonId: nextLesson.id }));
    el.querySelector("#heroVideos").addEventListener("click", () => navigate("videos"));
    el.querySelector("#heroCourses").addEventListener("click", () => navigate("courses"));
    el.querySelector("#heroLabs").addEventListener("click", () => navigate("labs", { labId: null }));
    el.querySelector("#dashAllSub").addEventListener("click", () => navigate("library", { subjectId: null, lessonId: null }));
    el.querySelector("#dashAllLabs").addEventListener("click", () => navigate("labs", { labId: null }));
    el.querySelectorAll("[data-open-subject]").forEach(c => c.addEventListener("click", () => navigate("library", { subjectId: c.dataset.openSubject, lessonId: null })));
    el.querySelectorAll("[data-open-lab]").forEach(c => c.addEventListener("click", () => navigate("labs", { labId: c.dataset.openLab })));
  }

  /* -------------------------------------------------------------------
     VIEW 2: SUBJECTS & LESSON READER
     ------------------------------------------------------------------- */
  function renderLibrary(el) {
    if (!currentSubjectId) {
      el.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">Curriculum Library</h1>
            <p class="view-sub">${window.ATLAS_SUBJECTS.length} core disciplines filled with ${allLessons().length} visual lessons, formulas, diagrams, and quick knowledge checks.</p>
          </div>
        </div>
        <div class="grid-2">
          ${window.ATLAS_SUBJECTS.map(sub => {
            const sDone = sub.lessons.filter(l => state.completedLessons.includes(l.id)).length;
            const pct = Math.round((sDone / sub.lessons.length) * 100);
            return `
              <div class="card interactive" data-sub="${sub.id}">
                <div class="row" style="gap:14px; flex-wrap:nowrap">
                  <div class="subject-icon" style="background:${sub.soft}; color:${sub.color}; width:52px; height:52px; font-size:26px; flex-shrink:0">${sub.icon}</div>
                  <div style="flex:1; min-width:0">
                    <div class="row-between"><h3 style="margin:0">${esc(sub.name)}</h3><span class="chip">${sDone}/${sub.lessons.length} done</span></div>
                    <p class="muted" style="font-size:13px; margin:4px 0 8px">${esc(sub.desc)}</p>
                    <div class="progress-bar"><div class="progress-fill" style="width:${pct}%; background:${sub.color}"></div></div>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
      el.querySelectorAll("[data-sub]").forEach(c => c.addEventListener("click", () => navigate("library", { subjectId: c.dataset.sub, lessonId: null })));
      return;
    }

    const sub = window.ATLAS_SUBJECTS.find(s => s.id === currentSubjectId) || window.ATLAS_SUBJECTS[0];
    const lesson = sub.lessons.find(l => l.id === currentLessonId) || sub.lessons[0];
    currentLessonId = lesson.id;
    const idx = sub.lessons.indexOf(lesson);
    const isDone = state.completedLessons.includes(lesson.id);
    const isSaved = state.bookmarks.includes(lesson.id);

    el.innerHTML = `
      <div class="row-between mb-2">
        <button class="btn btn-sm btn-ghost" id="libBack">&larr; All Subjects</button>
        <div class="row">
          <button class="btn btn-sm btn-primary" id="watchLessonVideo">&#127916; Watch AI Video</button>
          <button class="btn btn-sm" id="viewLessonPPT">&#128202; Slides / PPT</button>
          <button class="btn btn-sm" id="dlLessonPPT">&#11015; .PPTX</button>
          ${sub.labLink ? `<button class="btn btn-sm" id="openCompLab">&#129514; ${esc(sub.labLabel)}</button>` : ""}
          <button class="btn btn-sm" id="toggleBm">${isSaved ? "★ Bookmarked" : "☆ Bookmark"}</button>
        </div>
      </div>

      <div class="lesson-layout">
        <aside class="lesson-sidebar">
          <div class="card" style="padding:14px">
            <div class="row mb-2" style="flex-wrap:nowrap">
              <div class="subject-icon" style="background:${sub.soft}; color:${sub.color}; width:36px; height:36px; font-size:18px; flex-shrink:0">${sub.icon}</div>
              <div>
                <div style="font-weight:800; font-size:14.5px">${esc(sub.name)}</div>
                <div class="muted" style="font-size:11.5px">${sub.lessons.filter(l => state.completedLessons.includes(l.id)).length}/${sub.lessons.length} completed</div>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:6px">
              ${sub.lessons.map((l, i) => {
                const ld = state.completedLessons.includes(l.id);
                return `<button class="lesson-list-item ${l.id === lesson.id ? "active" : ""} ${ld ? "done" : ""}" data-lid="${l.id}">
                  <span class="check">&#10003;</span>
                  <span style="flex:1">${i + 1}. ${esc(l.title)}</span>
                </button>`;
              }).join("")}
            </div>
          </div>
        </aside>

        <article class="card lesson-article">
          <div class="row">
            <span class="chip primary">${esc(sub.name)}</span>
            <span class="chip accent">${esc(lesson.level)}</span>
            <span class="chip">&#128337; ${esc(lesson.readTime)}</span>
            ${isDone ? `<span class="chip success">&#10003; Mastered</span>` : ""}
          </div>
          <h1>${esc(lesson.title)}</h1>
          <div class="lesson-body">
            <p style="font-size:15.8px; font-weight:500">${esc(lesson.intro)}</p>
            ${lesson.diagram ? `<div class="lesson-diagram">${lesson.diagram}</div>` : ""}
            ${lesson.sections.map(sec => `
              <div class="lesson-section-title">${esc(sec.heading)}</div>
              <p>${esc(sec.text)}</p>
            `).join("")}
            ${lesson.formula ? `<div class="formula-box">${esc(lesson.formula)}</div>` : ""}
            <div class="takeaways">
              <h4>Key Takeaways</h4>
              <ul>${lesson.takeaways.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
            </div>
          </div>

          ${lesson.check ? `
            <div class="mini-quiz" id="miniQuizBox">
              <div class="chip primary mb-1">Check Your Understanding</div>
              <div style="font-weight:700; font-size:15px">${esc(lesson.check.q)}</div>
              <div>
                ${lesson.check.opts.map((o, i) => `
                  <button class="quiz-opt" data-mopt="${i}">
                    <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
                    <span>${esc(o)}</span>
                  </button>
                `).join("")}
              </div>
              <div id="miniQuizFeedback"></div>
            </div>
          ` : ""}

          <div class="divider"></div>
          <div class="row-between">
            <button class="btn" id="prevLes" ${idx === 0 ? "disabled" : ""}>&larr; Previous</button>
            <button class="btn ${isDone ? "btn-success" : "btn-primary"}" id="markDoneBtn">
              ${isDone ? "&#10003; Completed" : "Mark Lesson Complete (+30 XP)"}
            </button>
            <button class="btn" id="nextLes" ${idx >= sub.lessons.length - 1 ? "disabled" : ""}>Next &rarr;</button>
          </div>
        </article>
      </div>
    `;

    el.querySelector("#libBack").addEventListener("click", () => navigate("library", { subjectId: null, lessonId: null }));
    el.querySelector("#watchLessonVideo").addEventListener("click", () => {
      const vid = window.AtlasStudio.buildVideoFromLesson(lesson, sub);
      navigate("videos", { videoObj: vid });
    });
    el.querySelector("#viewLessonPPT").addEventListener("click", () => {
      window.AtlasPPT.openPresenter(lesson, sub, openInfoModal, toast);
    });
    el.querySelector("#dlLessonPPT").addEventListener("click", () => {
      window.AtlasPPT.downloadPPTX(lesson, sub, toast);
    });
    if (sub.labLink) el.querySelector("#openCompLab").addEventListener("click", () => navigate("labs", { labId: sub.labLink }));
    el.querySelector("#toggleBm").addEventListener("click", () => {
      if (state.bookmarks.includes(lesson.id)) state.bookmarks = state.bookmarks.filter(x => x !== lesson.id);
      else { state.bookmarks.push(lesson.id); toast("Lesson bookmarked!"); }
      scheduleSave();
      renderLibrary(el);
    });
    el.querySelectorAll("[data-lid]").forEach(b => b.addEventListener("click", () => navigate("library", { subjectId: sub.id, lessonId: b.dataset.lid })));

    el.querySelectorAll("[data-mopt]").forEach(btn => {
      btn.addEventListener("click", () => {
        const picked = parseInt(btn.dataset.mopt, 10);
        const correct = lesson.check.ans;
        el.querySelectorAll("[data-mopt]").forEach((b, i) => {
          b.disabled = true;
          if (i === correct) b.classList.add("correct");
          else if (i === picked) b.classList.add("wrong");
        });
        el.querySelector("#miniQuizFeedback").innerHTML = `<div class="quiz-explain"><strong>${picked === correct ? "Correct! 🎉" : "Not quite —"}</strong> ${esc(lesson.check.exp)}</div>`;
        if (picked === correct) awardXP(15, `check:${lesson.id}`);
      });
    });

    el.querySelector("#markDoneBtn").addEventListener("click", () => {
      if (!state.completedLessons.includes(lesson.id)) {
        state.completedLessons.push(lesson.id);
        addActivity(`Completed "${lesson.title}"`);
        awardXP(30, `lesson:${lesson.id}`);
        renderLibrary(el);
      }
    });
    if (idx > 0) el.querySelector("#prevLes").addEventListener("click", () => navigate("library", { subjectId: sub.id, lessonId: sub.lessons[idx - 1].id }));
    if (idx < sub.lessons.length - 1) el.querySelector("#nextLes").addEventListener("click", () => navigate("library", { subjectId: sub.id, lessonId: sub.lessons[idx + 1].id }));
  }

  /* -------------------------------------------------------------------
     VIEW 3: INTERACTIVE LABS
     ------------------------------------------------------------------- */
  function renderLabs(el) {
    if (!currentLabId) {
      window.AtlasLabs.renderHub(el, (id) => navigate("labs", { labId: id }));
      return;
    }
    window.AtlasLabs.mount(currentLabId, el, {
      onBack: () => navigate("labs", { labId: null }),
      onXP: (amt, key, silent) => awardXP(amt, key, silent),
      openModal: openInfoModal
    });
  }

  /* -------------------------------------------------------------------
     VIEW 4: ADAPTIVE QUIZ ARENA
     ------------------------------------------------------------------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function renderQuizView(el) {
    if (!quizSession) {
      el.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">⚡ Quiz Arena</h1>
            <p class="view-sub">${window.ATLAS_QUIZZES.length} curated questions across all 8 subjects with instant explanations and XP multipliers.</p>
          </div>
        </div>
        <div class="grid-2">
          <div class="card">
            <h3>Build Your Quiz</h3>
            <div class="control-row mt-2">
              <label>Subject</label>
              <select id="qSub">
                <option value="all">All Subjects (Mixed Challenge)</option>
                ${window.ATLAS_SUBJECTS.map(s => `<option value="${s.id}">${s.icon} ${esc(s.name)}</option>`).join("")}
              </select>
            </div>
            <div class="grid-2 mt-2" style="gap:10px">
              <div class="control-row">
                <label>Difficulty</label>
                <select id="qDiff">
                  <option value="all">All Levels</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
              <div class="control-row">
                <label>Question Count</label>
                <select id="qCount">
                  <option value="5">5 Questions (Quick)</option>
                  <option value="10" selected>10 Questions (Standard)</option>
                  <option value="15">15 Questions (Deep)</option>
                  <option value="20">20 Questions (Marathon)</option>
                </select>
              </div>
            </div>
            <button class="btn btn-primary mt-3" id="qStartBtn" style="width:100%">Start Quiz Challenge &rarr;</button>
          </div>

          <div class="card">
            <h3>Your Quiz Record</h3>
            <div class="grid-2 mt-2" style="gap:12px">
              <div class="card" style="padding:12px"><div class="muted" style="font-size:11.5px">Quizzes Finished</div><div class="kpi-val">${state.quizzesTaken}</div></div>
              <div class="card" style="padding:12px"><div class="muted" style="font-size:11.5px">Best Score</div><div class="kpi-val" style="color:var(--success)">${state.bestQuizPct}%</div></div>
              <div class="card" style="padding:12px"><div class="muted" style="font-size:11.5px">Answered</div><div class="kpi-val">${state.questionsAnswered}</div></div>
              <div class="card" style="padding:12px"><div class="muted" style="font-size:11.5px">Correct</div><div class="kpi-val" style="color:var(--accent)">${state.questionsCorrect}</div></div>
            </div>
            <p class="muted mt-2" style="font-size:13px">Each right answer awards <strong>+10 XP</strong>, plus a streak bonus on consecutive hits. At the end, you can review every missed question with its explanation.</p>
          </div>
        </div>
      `;

      el.querySelector("#qStartBtn").addEventListener("click", () => {
        const sub = el.querySelector("#qSub").value;
        const diff = el.querySelector("#qDiff").value;
        const count = parseInt(el.querySelector("#qCount").value, 10);
        let pool = window.ATLAS_QUIZZES.filter(q => (sub === "all" || q.subject === sub) && (diff === "all" || q.diff === diff));
        if (pool.length === 0) { toast("No matching questions found.", "warn"); return; }
        pool = shuffle(pool).slice(0, Math.min(count, pool.length));
        quizSession = { questions: pool, idx: 0, correct: 0, streak: 0, picked: null, missed: [], xpEarned: 0 };
        renderQuizView(el);
      });
      return;
    }

    if (quizSession.idx >= quizSession.questions.length) {
      const total = quizSession.questions.length;
      const pct = Math.round((quizSession.correct / total) * 100);
      el.innerHTML = `
        <div class="card" style="max-width:720px; margin:0 auto; text-align:center; padding:34px">
          <div style="font-size:52px">${pct >= 80 ? "🏆" : pct >= 50 ? "👏" : "💪"}</div>
          <h1 style="margin:8px 0">Quiz Complete!</h1>
          <div style="font-size:44px; font-weight:800; color:${pct >= 80 ? "var(--success)" : pct >= 50 ? "var(--accent)" : "var(--warn)"}">${pct}%</div>
          <p class="muted">${quizSession.correct} of ${total} correct &bull; +${quizSession.xpEarned} XP earned</p>
          <div class="row mt-2" style="justify-content:center">
            <button class="btn btn-primary" id="qNewBtn">New Quiz</button>
            <button class="btn" id="qHomeBtn">Back to Home</button>
          </div>
          ${quizSession.missed.length ? `
            <div class="divider"></div>
            <div style="text-align:left">
              <h3>Review Missed Questions (${quizSession.missed.length})</h3>
              ${quizSession.missed.map(m => `
                <div class="quiz-explain mb-1">
                  <div style="font-weight:700; color:var(--text)">${esc(m.q)}</div>
                  <div style="color:var(--success); margin-top:4px">Answer: ${esc(m.opts[m.ans])}</div>
                  <div class="muted" style="margin-top:2px">${esc(m.exp)}</div>
                </div>
              `).join("")}
            </div>
          ` : `<p class="mt-2" style="color:var(--success); font-weight:700">Perfect score! Not a single miss!</p>`}
        </div>
      `;
      el.querySelector("#qNewBtn").addEventListener("click", () => { quizSession = null; renderQuizView(el); });
      el.querySelector("#qHomeBtn").addEventListener("click", () => navigate("dashboard"));
      return;
    }

    const q = quizSession.questions[quizSession.idx];
    const subObj = window.ATLAS_SUBJECTS.find(s => s.id === q.subject);
    const pctDone = ((quizSession.idx) / quizSession.questions.length) * 100;

    el.innerHTML = `
      <div style="max-width:740px; margin:0 auto">
        <div class="row-between mb-1">
          <button class="btn btn-sm btn-ghost" id="qQuit">&larr; Exit Quiz</button>
          <div class="row">
            <span class="chip">${quizSession.idx + 1} / ${quizSession.questions.length}</span>
            <span class="chip accent">${esc(subObj?.name || q.subject)}</span>
            <span class="chip ${q.diff === "hard" ? "danger" : q.diff === "medium" ? "warn" : "success"}">${q.diff}</span>
          </div>
        </div>
        <div class="progress-bar mb-2"><div class="progress-fill" style="width:${pctDone}%"></div></div>
        <div class="card" style="padding:26px 28px">
          <h2 style="font-size:20px; line-height:1.45">${esc(q.q)}</h2>
          <div class="mt-2">
            ${q.opts.map((o, i) => `
              <button class="quiz-opt" data-qi="${i}">
                <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
                <span>${esc(o)}</span>
              </button>
            `).join("")}
          </div>
          <div id="qFeedback"></div>
          <div class="row-between mt-3">
            <span class="muted" style="font-size:13px">Streak: &#128293; ${quizSession.streak}</span>
            <button class="btn btn-primary" id="qNext" style="display:none">${quizSession.idx + 1 === quizSession.questions.length ? "See Results &rarr;" : "Next Question &rarr;"}</button>
          </div>
        </div>
      </div>
    `;

    el.querySelector("#qQuit").addEventListener("click", () => { quizSession = null; renderQuizView(el); });
    el.querySelectorAll("[data-qi]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (quizSession.picked !== null) return;
        const picked = parseInt(btn.dataset.qi, 10);
        quizSession.picked = picked;
        state.questionsAnswered += 1;
        el.querySelectorAll("[data-qi]").forEach((b, i) => {
          b.disabled = true;
          if (i === q.ans) b.classList.add("correct");
          else if (i === picked) b.classList.add("wrong");
        });
        if (picked === q.ans) {
          quizSession.correct += 1;
          quizSession.streak += 1;
          state.questionsCorrect += 1;
          const gain = 10 + Math.min(10, (quizSession.streak - 1) * 2);
          quizSession.xpEarned += gain;
          state.xp += gain;
          el.querySelector("#qFeedback").innerHTML = `<div class="quiz-explain"><strong>Correct! +${gain} XP</strong> &mdash; ${esc(q.exp)}</div>`;
        } else {
          quizSession.streak = 0;
          quizSession.missed.push(q);
          el.querySelector("#qFeedback").innerHTML = `<div class="quiz-explain" style="border-left-color:var(--danger)"><strong>Not quite.</strong> ${esc(q.exp)}</div>`;
        }
        el.querySelector("#qNext").style.display = "inline-flex";
        refreshChrome();
      });
    });

    el.querySelector("#qNext").addEventListener("click", () => {
      quizSession.idx += 1;
      quizSession.picked = null;
      if (quizSession.idx >= quizSession.questions.length) {
        const pct = Math.round((quizSession.correct / quizSession.questions.length) * 100);
        state.quizzesTaken += 1;
        if (quizSession.questions.length >= 5 && pct > state.bestQuizPct) state.bestQuizPct = pct;
        addActivity(`Scored ${pct}% on a ${quizSession.questions.length}-question quiz`);
        checkBadges();
        scheduleSave();
      }
      renderQuizView(el);
    });
  }

  /* -------------------------------------------------------------------
     VIEW 5: SPACED-REPETITION FLASHCARDS
     ------------------------------------------------------------------- */
  function rateCard(cardId, quality) {
    // SM-2 inspired scheduling (quality: 1 Again, 2 Hard, 3 Good, 4 Easy)
    const prev = state.cardSchedule[cardId] || { interval: 0, ease: 2.5 };
    let interval, ease = prev.ease;
    if (quality === 1) { interval = 0.005; ease = Math.max(1.3, ease - 0.2); } // ~7 min
    else if (quality === 2) { interval = prev.interval ? prev.interval * 1.2 : 1; ease = Math.max(1.3, ease - 0.1); }
    else if (quality === 3) { interval = prev.interval ? prev.interval * ease : 3; }
    else { interval = prev.interval ? prev.interval * ease * 1.3 : 6; ease = Math.min(3.0, ease + 0.15); }

    state.cardSchedule[cardId] = { due: Date.now() + interval * 86400000, interval, ease };
    state.flashcardsReviewed += 1;
    fcSession.doneToday += 1;
    awardXP(4, null, true);

    if (quality === 1) {
      // push card back into end of current session queue
      fcSession.queue.push(fcSession.queue[fcSession.index]);
    }
    fcSession.index += 1;
    fcSession.flipped = false;
    checkBadges();
    scheduleSave();
    if (currentView === "flashcards") renderFlashcards(document.getElementById("content"));
  }

  function buildDeckQueue(deck) {
    const due = getDueCards(deck);
    fcSession.deck = deck;
    fcSession.queue = due.length ? shuffle(due) : [];
    fcSession.index = 0;
    fcSession.flipped = false;
  }

  function renderFlashcards(el) {
    if (fcSession.queue.length === 0 && fcSession.index === 0) buildDeckQueue(fcSession.deck);
    const card = fcSession.queue[fcSession.index];
    const subOptions = [{ id: "all", name: "All Decks" }, ...window.ATLAS_SUBJECTS];

    el.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">🗂 Spaced-Repetition Flashcards</h1>
          <p class="view-sub">${allCards().length} total cards &bull; ${getDueCards().length} due now &bull; Press <kbd>Space</kbd> to flip, <kbd>1–4</kbd> to rate.</p>
        </div>
        <button class="btn btn-primary" id="newCardBtn">+ Create Custom Card</button>
      </div>

      <div class="filter-bar">
        ${subOptions.map(s => {
          const d = getDueCards(s.id).length;
          return `<button class="tab-pill ${fcSession.deck === s.id ? "active" : ""}" data-deck="${s.id}">${esc(s.name)} (${d})</button>`;
        }).join("")}
      </div>

      ${!card ? `
        <div class="card empty-state" style="max-width:620px; margin:20px auto">
          <div style="font-size:48px">🎉</div>
          <h2 class="mt-1">All caught up!</h2>
          <p>You've reviewed every due card in this deck. Want extra practice or to add custom cards?</p>
          <div class="row mt-2" style="justify-content:center">
            <button class="btn btn-primary" id="practiceAllBtn">Practice Deck Anyway</button>
            <button class="btn" id="resetSchedBtn">Reset Card Schedule</button>
          </div>
        </div>
      ` : `
        <div class="row-between muted" style="max-width:640px; margin:0 auto; font-size:12.5px">
          <span>Card ${fcSession.index + 1} of ${fcSession.queue.length}</span>
          <span>Reviewed this session: ${fcSession.doneToday}</span>
        </div>

        <div class="flashcard-stage" id="fcStage">
          <div class="flashcard-inner ${fcSession.flipped ? "flipped" : ""}" id="fcInner">
            <div class="flashcard-face front">
              <span class="fc-side-label">Question</span>
              <span class="chip primary fc-deck-tag">${esc(window.ATLAS_SUBJECTS.find(s => s.id === card.subject)?.name || card.subject)}</span>
              <div class="fc-text">${esc(card.q)}</div>
              <span class="fc-hint">Click card or press Space to reveal answer</span>
            </div>
            <div class="flashcard-face back">
              <span class="fc-side-label">Answer</span>
              <span class="chip accent fc-deck-tag">${card.custom ? "Custom Card" : "Atlas Deck"}</span>
              <div class="fc-back-text">${esc(card.a)}</div>
              <span class="fc-hint">Rate how well you remembered it below (1–4)</span>
            </div>
          </div>
        </div>

        <div class="fc-rate-row">
          ${!fcSession.flipped
            ? `<button class="btn btn-primary" id="fcFlipBtn" style="min-width:200px">Show Answer (Space)</button>`
            : `
              <button class="btn btn-danger" data-rate="1">1 &bull; Again</button>
              <button class="btn" data-rate="2">2 &bull; Hard</button>
              <button class="btn btn-primary" data-rate="3">3 &bull; Good</button>
              <button class="btn btn-success" data-rate="4">4 &bull; Easy</button>
            `}
        </div>
      `}

      ${state.customCards.length ? `
        <div class="mt-3">
          <h3>Your Custom Cards (${state.customCards.length})</h3>
          <div class="grid-3">
            ${state.customCards.map(c => `
              <div class="card">
                <div class="row-between mb-1">
                  <span class="chip accent">${esc(c.subject)}</span>
                  <button class="btn btn-sm btn-ghost" data-delcard="${c.id}" title="Delete">&#10005;</button>
                </div>
                <div style="font-weight:700; font-size:13.5px">${esc(c.q)}</div>
                <div class="muted mt-1" style="font-size:12.5px">${esc(c.a)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      ` : ""}
    `;

    el.querySelectorAll("[data-deck]").forEach(btn => {
      btn.addEventListener("click", () => { buildDeckQueue(btn.dataset.deck); renderFlashcards(el); });
    });

    const stage = el.querySelector("#fcStage");
    if (stage) stage.addEventListener("click", () => { fcSession.flipped = !fcSession.flipped; renderFlashcards(el); });
    const flipBtn = el.querySelector("#fcFlipBtn");
    if (flipBtn) flipBtn.addEventListener("click", () => { fcSession.flipped = true; renderFlashcards(el); });
    el.querySelectorAll("[data-rate]").forEach(btn => {
      btn.addEventListener("click", () => rateCard(card.id, parseInt(btn.dataset.rate, 10)));
    });

    const pAll = el.querySelector("#practiceAllBtn");
    if (pAll) pAll.addEventListener("click", () => {
      fcSession.queue = shuffle(allCards().filter(c => fcSession.deck === "all" || c.subject === fcSession.deck));
      fcSession.index = 0; fcSession.flipped = false;
      renderFlashcards(el);
    });
    const rSched = el.querySelector("#resetSchedBtn");
    if (rSched) rSched.addEventListener("click", () => {
      state.cardSchedule = {};
      buildDeckQueue(fcSession.deck);
      scheduleSave();
      renderFlashcards(el);
    });

    el.querySelectorAll("[data-delcard]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.customCards = state.customCards.filter(c => c.id !== btn.dataset.delcard);
        buildDeckQueue(fcSession.deck);
        scheduleSave();
        renderFlashcards(el);
      });
    });

    el.querySelector("#newCardBtn").addEventListener("click", () => {
      openInfoModal("Create Custom Flashcard", `
        <div class="lab-controls">
          <div class="control-row">
            <label>Subject Deck</label>
            <select id="ccSub">${window.ATLAS_SUBJECTS.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select>
          </div>
          <div class="control-row">
            <label>Front (Question)</label>
            <textarea id="ccQ" placeholder="e.g. What is the powerhouse of the cell?"></textarea>
          </div>
          <div class="control-row">
            <label>Back (Answer)</label>
            <textarea id="ccA" placeholder="e.g. Mitochondria — generates ATP via cellular respiration."></textarea>
          </div>
          <button class="btn btn-primary" id="ccSave">Save Card</button>
        </div>
      `);
      document.getElementById("ccSave").addEventListener("click", () => {
        const q = document.getElementById("ccQ").value.trim();
        const a = document.getElementById("ccA").value.trim();
        const sub = document.getElementById("ccSub").value;
        if (!q || !a) { toast("Please fill in both front and back.", "warn"); return; }
        state.customCards.push({ id: "custom-" + Date.now(), subject: sub, q, a, custom: true });
        addActivity(`Created custom flashcard in ${sub}`);
        awardXP(15, null, true);
        buildDeckQueue(fcSession.deck);
        closeInfoModal();
        toast("Custom flashcard added!", "success");
        renderFlashcards(el);
      });
    });
  }

  /* -------------------------------------------------------------------
     VIEW 6: FORMULA VAULT, UNIT CONVERTER & GLOSSARY
     ------------------------------------------------------------------- */
  let refTab = "formulas";
  function renderReference(el) {
    el.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">📐 Reference Vault &amp; Glossary</h1>
          <p class="view-sub">Instant cheat sheets, unit conversions, and searchable key definitions across disciplines.</p>
        </div>
      </div>
      <div class="filter-bar">
        <button class="tab-pill ${refTab === "formulas" ? "active" : ""}" data-rtab="formulas">Formulas (${window.ATLAS_FORMULAS.length})</button>
        <button class="tab-pill ${refTab === "glossary" ? "active" : ""}" data-rtab="glossary">Glossary (${window.ATLAS_GLOSSARY.length})</button>
        <button class="tab-pill ${refTab === "converter" ? "active" : ""}" data-rtab="converter">Unit Converter</button>
      </div>
      <div id="refBody"></div>
    `;
    el.querySelectorAll("[data-rtab]").forEach(btn => {
      btn.addEventListener("click", () => { refTab = btn.dataset.rtab; renderReference(el); });
    });
    const body = el.querySelector("#refBody");

    if (refTab === "formulas") {
      body.innerHTML = `
        <input type="search" id="fmSearch" placeholder="Search formulas (e.g. ohm, derivative, gas)..." style="width:100%; max-width:380px; margin-bottom:14px" />
        <div class="grid-3" id="fmGrid"></div>
      `;
      const drawFm = () => {
        const q = body.querySelector("#fmSearch").value.trim().toLowerCase();
        const items = window.ATLAS_FORMULAS.filter(f => !q || f.title.toLowerCase().includes(q) || f.cat.toLowerCase().includes(q) || f.expr.toLowerCase().includes(q));
        body.querySelector("#fmGrid").innerHTML = items.map(f => `
          <div class="card">
            <span class="chip primary mb-1">${esc(f.cat)}</span>
            <h3 style="margin:6px 0">${esc(f.title)}</h3>
            <div class="formula-box" style="margin:8px 0">${esc(f.expr)}</div>
            <div class="muted" style="font-size:12px">${esc(f.note)}</div>
          </div>
        `).join("") || `<div class="empty-state">No formulas matched "${esc(q)}".</div>`;
      };
      body.querySelector("#fmSearch").addEventListener("input", drawFm);
      drawFm();
    } else if (refTab === "glossary") {
      body.innerHTML = `
        <input type="search" id="glSearch" placeholder="Search terms (e.g. osmosis, entropy, vector)..." style="width:100%; max-width:380px; margin-bottom:14px" />
        <div class="grid-2" id="glGrid"></div>
      `;
      const drawGl = () => {
        const q = body.querySelector("#glSearch").value.trim().toLowerCase();
        const items = window.ATLAS_GLOSSARY.filter(g => !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q) || g.cat.toLowerCase().includes(q));
        body.querySelector("#glGrid").innerHTML = items.map(g => `
          <div class="card">
            <div class="row-between"><strong style="font-size:15px">${esc(g.term)}</strong><span class="chip accent">${esc(g.cat)}</span></div>
            <p class="muted mt-1" style="font-size:13.2px; margin-bottom:0">${esc(g.def)}</p>
          </div>
        `).join("") || `<div class="empty-state">No terms matched "${esc(q)}".</div>`;
      };
      body.querySelector("#glSearch").addEventListener("input", drawGl);
      drawGl();
    } else {
      const UNITS = {
        Length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mi: 1609.344, ft: 0.3048, in: 0.0254 },
        Mass: { kg: 1, g: 0.001, mg: 1e-6, lb: 0.45359237, oz: 0.0283495 },
        Speed: { "m/s": 1, "km/h": 0.2777778, mph: 0.44704, knot: 0.514444 },
        Energy: { J: 1, kJ: 1000, cal: 4.184, kcal: 4184, Wh: 3600, kWh: 3.6e6 },
        Data: { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 },
        Time: { s: 1, min: 60, hr: 3600, day: 86400, week: 604800 }
      };
      body.innerHTML = `
        <div class="card" style="max-width:640px">
          <h3>Scientific Unit Converter</h3>
          <div class="control-row mt-2">
            <label>Category</label>
            <select id="ucCat">${[...Object.keys(UNITS), "Temperature"].map(c => `<option>${c}</option>`).join("")}</select>
          </div>
          <div class="grid-2 mt-2" style="gap:12px">
            <div class="control-row"><label>Value</label><input type="number" id="ucVal" value="1" /></div>
            <div class="control-row"><label>From</label><select id="ucFrom"></select></div>
          </div>
          <div class="grid-2 mt-2" style="gap:12px">
            <div class="control-row"><label>Result</label><input type="text" id="ucOut" readonly class="mono" style="font-weight:700; color:var(--accent)" /></div>
            <div class="control-row"><label>To</label><select id="ucTo"></select></div>
          </div>
        </div>
      `;
      const $ = id => body.querySelector(id);
      const fillUnits = () => {
        const cat = $("#ucCat").value;
        const list = cat === "Temperature" ? ["°C", "°F", "K"] : Object.keys(UNITS[cat]);
        $("#ucFrom").innerHTML = list.map((u, i) => `<option ${i === 0 ? "selected" : ""}>${u}</option>`).join("");
        $("#ucTo").innerHTML = list.map((u, i) => `<option ${i === 1 ? "selected" : ""}>${u}</option>`).join("");
        calc();
      };
      const calc = () => {
        const cat = $("#ucCat").value;
        const v = parseFloat($("#ucVal").value);
        if (Number.isNaN(v)) { $("#ucOut").value = ""; return; }
        const from = $("#ucFrom").value, to = $("#ucTo").value;
        let res = v;
        if (cat === "Temperature") {
          let c = from === "°C" ? v : from === "°F" ? (v - 32) * 5 / 9 : v - 273.15;
          res = to === "°C" ? c : to === "°F" ? c * 9 / 5 + 32 : c + 273.15;
        } else {
          res = (v * UNITS[cat][from]) / UNITS[cat][to];
        }
        $("#ucOut").value = Number.isFinite(res) ? (Math.abs(res) >= 1e6 || (Math.abs(res) > 0 && Math.abs(res) < 1e-4) ? res.toExponential(4) : parseFloat(res.toFixed(6))) : "";
      };
      $("#ucCat").addEventListener("change", fillUnits);
      ["#ucVal", "#ucFrom", "#ucTo"].forEach(s => $(s).addEventListener("input", calc));
      fillUnits();
    }
  }

  /* -------------------------------------------------------------------
     VIEW 7: FOCUS TIMER & STUDY NOTES
     ------------------------------------------------------------------- */
  function fmtTime(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine"; osc.frequency.value = 660;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.65);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + 0.68);
    } catch (_) {}
  }

  function syncPomoUI() {
    const topT = document.getElementById("topTimerText");
    if (topT) topT.textContent = fmtTime(pomo.remaining);
    const timeEl = document.getElementById("pomoTime");
    const phaseEl = document.getElementById("pomoPhase");
    const ringEl = document.getElementById("pomoRingProg");
    if (timeEl) timeEl.textContent = fmtTime(pomo.remaining);
    if (phaseEl) phaseEl.textContent = pomo.mode === "focus" ? "Deep Focus" : "Rest Break";
    if (ringEl) {
      const circ = 2 * Math.PI * 90;
      ringEl.style.strokeDashoffset = String(circ * (1 - pomo.remaining / pomo.total));
    }
  }

  function togglePomo() {
    if (pomo.running) {
      clearInterval(pomo.tickId);
      pomo.running = false;
    } else {
      pomo.running = true;
      pomo.tickId = setInterval(() => {
        if (pomo.remaining > 0) {
          pomo.remaining -= 1;
          syncPomoUI();
        } else {
          clearInterval(pomo.tickId);
          pomo.running = false;
          playChime();
          if (pomo.mode === "focus") {
            state.pomoSessions += 1;
            addActivity("Completed a Pomodoro focus session");
            awardXP(25, null, false);
            pomo.mode = "break";
            pomo.total = pomo.breakMin * 60;
            pomo.remaining = pomo.total;
            toast("Focus complete! Time for a short break.", "success");
          } else {
            pomo.mode = "focus";
            pomo.total = pomo.focusMin * 60;
            pomo.remaining = pomo.total;
            toast("Break over — ready for the next sprint!");
          }
          syncPomoUI();
          if (currentView === "tools") renderTools(document.getElementById("content"));
        }
      }, 1000);
    }
  }

  function renderTools(el) {
    if (!activeNoteId && state.notes.length) activeNoteId = state.notes[0].id;
    const activeNote = state.notes.find(n => n.id === activeNoteId) || null;
    const circ = 2 * Math.PI * 90;

    el.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">⏱ Focus Timer &amp; Study Notes</h1>
          <p class="view-sub">Run Pomodoro sprints while writing personal notes saved automatically to disk.</p>
        </div>
      </div>

      <div class="grid-2" style="grid-template-columns: 340px minmax(0, 1fr); align-items:start">
        <div class="card pomo-wrap">
          <div class="pomo-ring">
            <svg viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="90" stroke="rgba(148,163,184,0.16)" stroke-width="10" fill="none"/>
              <circle id="pomoRingProg" cx="100" cy="100" r="90" stroke="${pomo.mode === "focus" ? "#6366f1" : "#10b981"}" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${circ * (1 - pomo.remaining / pomo.total)}"/>
            </svg>
            <div class="pomo-center">
              <div class="pomo-phase" id="pomoPhase">${pomo.mode === "focus" ? "Deep Focus" : "Rest Break"}</div>
              <div class="pomo-time" id="pomoTime">${fmtTime(pomo.remaining)}</div>
            </div>
          </div>
          <div class="row">
            <button class="btn btn-primary" id="pomoStart">${pomo.running ? "Pause" : "Start"}</button>
            <button class="btn" id="pomoReset">Reset</button>
          </div>
          <div class="row" style="gap:6px">
            <button class="btn btn-sm" data-pm="25,5">25 / 5</button>
            <button class="btn btn-sm" data-pm="50,10">50 / 10</button>
            <button class="btn btn-sm" data-pm="15,3">15 / 3</button>
          </div>
          <div class="muted" style="font-size:12.5px">Sessions completed: <strong>${state.pomoSessions}</strong></div>
        </div>

        <div class="card">
          <div class="row-between mb-2">
            <h3 style="margin:0">Study Notes (${state.notes.length})</h3>
            <div class="row">
              <button class="btn btn-sm btn-primary" id="newNoteBtn">+ New Note</button>
              ${activeNote ? `<button class="btn btn-sm" id="expNoteBtn">Export .txt</button>` : ""}
              ${activeNote ? `<button class="btn btn-sm btn-danger" id="delNoteBtn">Delete</button>` : ""}
            </div>
          </div>
          <div class="notes-layout">
            <div id="notesList">
              ${state.notes.map(n => `
                <button class="note-item ${n.id === activeNoteId ? "active" : ""}" data-nid="${n.id}">
                  <div class="note-item-title">${esc(n.title || "Untitled Note")}</div>
                  <div class="note-item-meta">${new Date(n.updatedAt).toLocaleDateString()}</div>
                </button>
              `).join("") || `<div class="muted" style="font-size:13px">No notes yet.</div>`}
            </div>
            <div style="display:flex; flex-direction:column; gap:10px">
              ${activeNote ? `
                <input type="text" id="noteTitle" value="${esc(activeNote.title)}" placeholder="Note title..." style="font-weight:700; font-size:15px" />
                <textarea id="noteBody" style="flex:1; min-height:360px; font-family:var(--font)" placeholder="Write your summaries, questions, or Feynman explanations here...">${esc(activeNote.body)}</textarea>
              ` : `<div class="empty-state">Click "+ New Note" to start writing.</div>`}
            </div>
          </div>
        </div>
      </div>
    `;

    el.querySelector("#pomoStart").addEventListener("click", () => { togglePomo(); renderTools(el); });
    el.querySelector("#pomoReset").addEventListener("click", () => {
      if (pomo.running) { clearInterval(pomo.tickId); pomo.running = false; }
      pomo.mode = "focus"; pomo.total = pomo.focusMin * 60; pomo.remaining = pomo.total;
      syncPomoUI(); renderTools(el);
    });
    el.querySelectorAll("[data-pm]").forEach(b => b.addEventListener("click", () => {
      const [f, br] = b.dataset.pm.split(",").map(Number);
      if (pomo.running) { clearInterval(pomo.tickId); pomo.running = false; }
      pomo.focusMin = f; pomo.breakMin = br; pomo.mode = "focus"; pomo.total = f * 60; pomo.remaining = f * 60;
      syncPomoUI(); renderTools(el);
    }));

    el.querySelector("#newNoteBtn").addEventListener("click", () => {
      const n = { id: "note-" + Date.now(), title: "New Study Note", body: "", updatedAt: Date.now() };
      state.notes.unshift(n);
      activeNoteId = n.id;
      checkBadges(); scheduleSave(); renderTools(el);
    });
    el.querySelectorAll("[data-nid]").forEach(b => b.addEventListener("click", () => {
      activeNoteId = b.dataset.nid; renderTools(el);
    }));

    if (activeNote) {
      el.querySelector("#noteTitle").addEventListener("input", e => {
        activeNote.title = e.target.value; activeNote.updatedAt = Date.now();
        const item = el.querySelector(`[data-nid="${activeNote.id}"] .note-item-title`);
        if (item) item.textContent = activeNote.title || "Untitled Note";
        scheduleSave();
      });
      el.querySelector("#noteBody").addEventListener("input", e => {
        activeNote.body = e.target.value; activeNote.updatedAt = Date.now();
        scheduleSave();
      });
      el.querySelector("#delNoteBtn").addEventListener("click", () => {
        state.notes = state.notes.filter(n => n.id !== activeNote.id);
        activeNoteId = state.notes[0]?.id || null;
        scheduleSave(); renderTools(el);
      });
      el.querySelector("#expNoteBtn").addEventListener("click", () => {
        const blob = new Blob([`${activeNote.title}\n${"=".repeat(40)}\n\n${activeNote.body}`], { type: "text/plain" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${(activeNote.title || "note").replace(/[^a-z0-9\-_]+/gi, "_")}.txt`;
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }
  }

  /* -------------------------------------------------------------------
     VIEW 8: PROGRESS & BADGES
     ------------------------------------------------------------------- */
  function renderProgress(el) {
    const lv = getLevelInfo(state.xp);
    const totalLessons = allLessons().length;
    const pctAll = Math.round((state.completedLessons.length / totalLessons) * 100);

    el.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">🏆 Progress &amp; Achievements</h1>
          <p class="view-sub">Track your mastery across every subject, unlock badges, and inspect recent learning activity.</p>
        </div>
        <button class="btn btn-sm btn-danger" id="resetProgressBtn">Reset All Progress</button>
      </div>

      <div class="card mb-2">
        <div class="row-between">
          <div class="row" style="gap:14px">
            <div class="level-ring" style="width:52px;height:52px;font-size:20px">${lv.lvl}</div>
            <div>
              <div style="font-size:19px; font-weight:800">${lv.title}</div>
              <div class="muted">${state.xp.toLocaleString()} XP total ${lv.nextMin > state.xp ? `&bull; ${(lv.nextMin - state.xp).toLocaleString()} XP to Level ${lv.lvl + 1}` : "&bull; Max level reached!"}</div>
            </div>
          </div>
          <div style="min-width:220px">
            <div class="row-between" style="font-size:12px"><span>Overall Curriculum</span><span>${pctAll}%</span></div>
            <div class="progress-bar mt-1"><div class="progress-fill" style="width:${pctAll}%"></div></div>
          </div>
        </div>
      </div>

      <h2 class="mt-3">Achievement Badges</h2>
      <div class="grid-3">
        ${BADGES.map(b => {
          const ok = b.check(state);
          return `
            <div class="badge-card ${ok ? "unlocked" : "locked"}">
              <div class="badge-icon">${b.icon}</div>
              <div>
                <div style="font-weight:750">${b.name} ${ok ? "✓" : ""}</div>
                <div class="muted" style="font-size:12px">${b.desc}</div>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="grid-2 mt-3">
        <div class="card">
          <h3>Subject Mastery</h3>
          ${window.ATLAS_SUBJECTS.map(sub => {
            const d = sub.lessons.filter(l => state.completedLessons.includes(l.id)).length;
            const p = Math.round((d / sub.lessons.length) * 100);
            return `
              <div class="mb-2">
                <div class="row-between" style="font-size:13px"><span>${sub.icon} ${esc(sub.name)}</span><span>${d}/${sub.lessons.length} (${p}%)</span></div>
                <div class="progress-bar mt-1"><div class="progress-fill" style="width:${p}%; background:${sub.color}"></div></div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="card">
          <h3>Recent Activity</h3>
          ${state.activity.length ? state.activity.map(a => `
            <div class="row-between" style="padding:8px 0; border-bottom:1px solid var(--border); font-size:13px">
              <span>${esc(a.label)}</span>
              <span class="muted" style="font-size:11.5px">${new Date(a.ts).toLocaleDateString()}</span>
            </div>
          `).join("") : `<div class="empty-state">Complete a lesson, quiz, or lab to build your learning log!</div>`}
        </div>
      </div>
    `;

    el.querySelector("#resetProgressBtn").addEventListener("click", () => {
      if (!confirm("Reset all XP, completed lessons, badges, and notes?")) return;
      state = defaultState();
      activeNoteId = state.notes[0]?.id || null;
      scheduleSave();
      toast("Progress reset.");
      renderProgress(el);
    });
  }

  /* -------------------------------------------------------------------
     GLOBAL QUICK SEARCH (Ctrl+K)
     ------------------------------------------------------------------- */
  function buildSearchIndex() {
    const items = [];
    allLessons().forEach(l => items.push({
      icon: l.subject.icon, title: l.title, sub: `Lesson • ${l.subject.name}`,
      run: () => navigate("library", { subjectId: l.subject.id, lessonId: l.id })
    }));
    (window.ATLAS_COURSES || []).forEach(c => items.push({
      icon: c.icon, title: c.title, sub: `Free Course • ${c.duration}`,
      run: () => navigate("courses")
    }));
    (window.ATLAS_RUPEE49_COURSES || []).forEach(rc => items.push({
      icon: rc.icon, title: rc.title, sub: `₹49 Course • Pay via PhonePe / UPI (7005695397)`,
      run: () => navigate("courses")
    }));
    items.push({
      icon: "👩‍🏫", title: "Teachers' Course Run (Coming Soon)", sub: "Educator Studio — run live & self-paced courses on Atlas Academy",
      run: () => navigate("teachers")
    });
    items.push({
      icon: "👑", title: "Director's Page — Manvik Talukdar", sub: "Founder of World of Manvik & The ManvikVerse • OGO Math Rank 1 • Guru Abacus State Winner 2024",
      run: () => navigate("director")
    });
    items.push({
      icon: "📧", title: "Gmail & Support Box", sub: `Contact ${window.ATLAS_CONFIG?.contactEmail || "worldofmanvik.management@gmail.com"}`,
      run: () => navigate("contact")
    });
    (window.ATLAS_PAID_COURSES || []).forEach(pc => items.push({
      icon: pc.icon, title: pc.title, sub: `Pro Course (Coming Soon) • ${pc.price}`,
      run: () => navigate("courses")
    }));
    window.AtlasLabs.LAB_CATALOG.forEach(l => items.push({
      icon: l.icon, title: l.name, sub: `Interactive Lab • ${l.tag}`,
      run: () => navigate("labs", { labId: l.id })
    }));
    window.ATLAS_FORMULAS.forEach(f => items.push({
      icon: "📐", title: f.title, sub: `Formula • ${f.cat} — ${f.expr}`,
      run: () => { refTab = "formulas"; navigate("reference"); }
    }));
    window.ATLAS_GLOSSARY.forEach(g => items.push({
      icon: "📖", title: g.term, sub: `Glossary • ${g.cat} — ${g.def}`,
      run: () => { refTab = "glossary"; navigate("reference"); }
    }));
    window.ATLAS_ELEMENTS.forEach(el => items.push({
      icon: "⚛", title: `${el[2]} (${el[1]}) — #${el[0]}`, sub: `Element • ${window.ATLAS_ELEMENT_CATS[el[4]]} • ${el[3]} u`,
      run: () => window.AtlasLabs.inspectElement(el, openInfoModal)
    }));
    (window.ATLAS_NCERT || []).forEach(c => c.chapters.forEach(ch => items.push({
      icon: "📗",
      title: `NCERT Class ${c.cls} Ch ${ch.n}: ${ch.title}`,
      sub: `${c.subject} • ${c.book} — Watch Animated Video`,
      run: () => navigate("videos", { videoObj: window.AtlasNCERT?.buildNCERTVideo(c, ch) })
    })));
    return items;
  }

  let searchIndex = [];
  function openSearch() {
    if (!searchIndex.length) searchIndex = buildSearchIndex();
    const modal = document.getElementById("searchModal");
    const input = document.getElementById("globalSearchInput");
    modal.classList.remove("hidden");
    input.value = "";
    renderSearchResults("");
    setTimeout(() => input.focus(), 20);
  }
  function closeSearch() {
    document.getElementById("searchModal").classList.add("hidden");
  }
  function renderSearchResults(q) {
    const query = q.trim().toLowerCase();
    const matches = (query
      ? searchIndex.filter(it => it.title.toLowerCase().includes(query) || it.sub.toLowerCase().includes(query))
      : searchIndex.slice(0, 14)
    ).slice(0, 26);

    const box = document.getElementById("globalSearchResults");
    box.innerHTML = matches.length ? matches.map((m, i) => `
      <button class="sr-item" data-sri="${i}">
        <span class="sr-icon">${m.icon}</span>
        <div style="min-width:0">
          <div class="sr-title">${esc(m.title)}</div>
          <div class="sr-sub" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${esc(m.sub)}</div>
        </div>
      </button>
    `).join("") : `<div class="empty-state">No results for "${esc(q)}".</div>`;

    box.querySelectorAll("[data-sri]").forEach(btn => {
      btn.addEventListener("click", () => {
        const hit = matches[parseInt(btn.dataset.sri, 10)];
        closeSearch();
        if (hit) hit.run();
      });
    });
  }

  /* -------------------------------------------------------------------
     BOOT & EVENT WIRING
     ------------------------------------------------------------------- */
  async function init() {
    await loadState();

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => {
        const view = btn.dataset.view;
        if (view === "labs") navigate("labs", { labId: null });
        else if (view === "library") navigate("library", { subjectId: null, lessonId: null });
        else navigate(view);
      });
    });

    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      if (window.AtlasV40?.applyAccent) {
        window.AtlasV40.applyAccent(state.theme === "light" ? "daylight" : "cosmic");
      } else {
        document.documentElement.setAttribute("data-theme", state.theme);
      }
      scheduleSave();
    });
    document.getElementById("menuToggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });
    document.getElementById("quickPomodoroBtn").addEventListener("click", () => navigate("tools"));

    document.getElementById("openSearchBtn").addEventListener("click", openSearch);
    document.getElementById("closeSearchBtn").addEventListener("click", closeSearch);
    document.getElementById("globalSearchInput").addEventListener("input", e => renderSearchResults(e.target.value));
    document.getElementById("searchModal").addEventListener("click", e => { if (e.target.id === "searchModal") closeSearch(); });

    document.getElementById("closeInfoModal").addEventListener("click", closeInfoModal);
    document.getElementById("infoModal").addEventListener("click", e => { if (e.target.id === "infoModal") closeInfoModal(); });

    window.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); openSearch(); return;
      }
      if (e.key === "Escape") { closeSearch(); closeInfoModal(); return; }
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (currentView === "flashcards") {
        const card = fcSession.queue[fcSession.index];
        if (!card) return;
        if (e.code === "Space") {
          e.preventDefault();
          fcSession.flipped = !fcSession.flipped;
          renderFlashcards(document.getElementById("content"));
        } else if (fcSession.flipped && ["1", "2", "3", "4"].includes(e.key)) {
          rateCard(card.id, parseInt(e.key, 10));
        }
      }
    });

    window.__ATLAS_GET_STATE = () => state;
    window.__ATLAS_SAVE_STATE = scheduleSave;

    // Click sidebar profile to update your name anytime
    const miniProf = document.querySelector(".mini-profile");
    if (miniProf) {
      miniProf.style.cursor = "pointer";
      miniProf.title = "Click to set or edit your name";
      miniProf.addEventListener("click", () => promptStudentName(false));
    }

    function promptStudentName(isFirst = false) {
      openInfoModal("Welcome to Atlas Academy! 🦏", `
        <div style="text-align:center">
          <img src="assets/kaaji-teacher.jpg" alt="Kaaji" style="width:92px;height:92px;border-radius:50%;object-fit:cover;border:3px solid #38bdf8;box-shadow:0 0 24px rgba(56,189,248,0.35)" />
          <h2 style="margin:12px 0 4px">Hi! I'm Kaaji, your AI Teacher</h2>
          <p class="muted" style="font-size:13.5px">What's your name? We'll personalize your lessons, videos, personal lab, and completion certificates!</p>
        </div>
        <div class="control-row mt-2">
          <label>Your Name</label>
          <input type="text" id="welcomeNameInput" value="${esc(state.studentName || "")}" placeholder="Enter your full name..." autofocus />
        </div>
        <div class="row mt-3" style="justify-content:flex-end">
          ${isFirst ? `<button class="btn btn-sm btn-ghost" id="skipNameBtn">Skip for now</button>` : ""}
          <button class="btn btn-primary" id="saveNameBtn">Save My Name &rarr;</button>
        </div>
      `);
      const inp = document.getElementById("welcomeNameInput");
      const save = () => {
        const val = (inp?.value || "").trim();
        if (val) state.studentName = val;
        state.askedName = true;
        scheduleSave();
        closeInfoModal();
        if (val) toast(`Nice to meet you, ${val}! 🎉`, "success");
        if (currentView === "dashboard") renderDashboard(document.getElementById("content"));
      };
      document.getElementById("saveNameBtn")?.addEventListener("click", save);
      document.getElementById("skipNameBtn")?.addEventListener("click", () => {
        state.askedName = true;
        scheduleSave();
        closeInfoModal();
      });
      inp?.addEventListener("keydown", e => { if (e.key === "Enter") save(); });
      setTimeout(() => inp?.focus(), 60);
    }

    window.addEventListener("atlas-navigate", e => {
      if (e.detail && e.detail.view) navigate(e.detail.view, e.detail);
    });
    // Immediately re-render current view on Sign In / Sign Out / Switch Account so locked courses update live!
    window.addEventListener("atlas-auth-changed", () => {
      refreshChrome();
      navigate(currentView);
    });
    const bootParams = new URLSearchParams(location.search);
    const bootView = bootParams.get("view") || "dashboard";
    const returningUnlock = !!bootParams.get("unlockOpen");
    navigate(VIEW_TITLES[bootView] ? bootView : "dashboard");
    syncPomoUI();
    if (window.AtlasUltimate) window.AtlasUltimate.mountKaajiDock(navigate);
    if (window.AtlasAuth && !returningUnlock) {
      window.AtlasAuth.init({
        state,
        onSave: scheduleSave,
        toast,
        refreshUI: () => {
          refreshChrome();
          if (currentView === "dashboard") renderDashboard(document.getElementById("content"));
        }
      });
    } else if (!state.studentName && !state.askedName && !returningUnlock) {
      setTimeout(() => promptStudentName(true), 450);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
