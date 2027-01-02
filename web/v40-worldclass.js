/* =====================================================================
   ATLAS ACADEMY — v40 World-Class Learning OS Upgrade
   Adds:
   1. Ambient GPU Aurora Backdrop (subtle, respects prefers-reduced-motion)
   2. 5 Luxury Themes Picker in Topbar (Cosmic, Emerald, Royal Gold, Sunset, Daylight)
   3. Home Hub Command Strip: Animated SVG Daily Goal Ring + Smart "Up Next"
   4. Live 8-Metric Platform Impact Grid (auto-computed, never stale)
   5. Subject Category Filter Pills on Home Hub (instant filtering of 24 subjects)
   6. Smooth Floating "Back to Top" Button
   ===================================================================== */

(() => {
  const THEME_KEY = "atlas_accent_theme_v1";
  const GOAL_KEY = "atlas_daily_goal_v1";
  const GOAL_BASE_KEY = "atlas_daily_xp_base_v1";

  const THEMES = [
    { id: "cosmic", label: "Cosmic", dot: "#6366f1", mode: "dark" },
    { id: "emerald", label: "Emerald", dot: "#10b981", mode: "dark" },
    { id: "gold", label: "Royal Gold", dot: "#f59e0b", mode: "dark" },
    { id: "sunset", label: "Sunset", dot: "#ec4899", mode: "dark" },
    { id: "daylight", label: "Daylight", dot: "#0ea5e9", mode: "light" }
  ];

  const SUBJECT_CATS = [
    { id: "all", label: "All Subjects" },
    { id: "stem", label: "STEM & Labs", match: /phys|chem|bio|engin|quantum|health/i },
    { id: "code", label: "Code & AI", match: /\bcs\b|ai|data|cyber|code/i },
    { id: "math", label: "Math & Abacus", match: /math|abacus|olymp/i },
    { id: "space", label: "Space & Earth", match: /astro|geo|spaceexp|climate|earth/i },
    { id: "mind", label: "Mind & Money", match: /econ|bus|psych|think|law|phil/i },
    { id: "creative", label: "Creative & World", match: /hist|lang|music|art|lit/i }
  ];

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function applyAccent(id) {
    const t = THEMES.find(x => x.id === id) || THEMES[0];
    document.documentElement.setAttribute("data-accent", t.id);
    document.documentElement.setAttribute("data-theme", t.mode);
    try { localStorage.setItem(THEME_KEY, t.id); } catch (_) {}
    document.querySelectorAll(".wc-theme-opt").forEach(b => {
      b.classList.toggle("active", b.dataset.wcTheme === t.id);
    });
  }

  function getDailyXP(currentXP) {
    const tdy = todayKey();
    let base = { day: tdy, xp: currentXP };
    try {
      const saved = JSON.parse(localStorage.getItem(GOAL_BASE_KEY) || "null");
      if (saved && saved.day === tdy && Number.isFinite(saved.xp)) base = saved;
      else localStorage.setItem(GOAL_BASE_KEY, JSON.stringify(base));
    } catch (_) {}
    return Math.max(0, currentXP - base.xp);
  }

  function getGoalTarget() {
    try {
      const v = parseInt(localStorage.getItem(GOAL_KEY) || "60", 10);
      return [30, 60, 120, 200].includes(v) ? v : 60;
    } catch (_) { return 60; }
  }

  function liveStats() {
    const subs = window.ATLAS_SUBJECTS || [];
    const lessons = subs.reduce((a, s) => a + (s.lessons?.length || 0), 0);
    const freeM = (window.ATLAS_COURSES || []).reduce((a, c) => a + (c.modules?.length || 0), 0);
    const winM = window.ATLAS_WINTER_COURSE?.modules?.length || 0;
    const r49 = window.ATLAS_RUPEE49_COURSES || [];
    const r49M = r49.reduce((a, c) => a + (c.modules?.length || 0), 0);
    const pro = window.ATLAS_PAID_COURSES || [];
    const proM = pro.reduce((a, c) => a + (c.modules?.length || 0), 0);
    const olyM = window.ATLAS_OLYMPIAD_PACK?.modules?.length || 0;
    const paidCount = (window.ATLAS_WINTER_COURSE ? 1 : 0) + r49.length + pro.length + (window.ATLAS_OLYMPIAD_PACK ? 1 : 0);
    return {
      subjects: subs.length,
      lessons,
      videos: lessons + 6,
      labs: window.AtlasLabs?.LAB_CATALOG?.length || 18,
      quizzes: (window.ATLAS_QUIZZES || []).length,
      cards: (window.ATLAS_FLASHCARDS || []).length,
      paidCount,
      modules: freeM + winM + r49M + proM + olyM
    };
  }

  /* ---------------- 1. AMBIENT AURORA BACKDROP ---------------- */
  function mountAurora() {
    if (document.getElementById("atlasAuroraLayer")) return;
    const div = document.createElement("div");
    div.id = "atlasAuroraLayer";
    div.className = "wc-aurora-layer";
    div.setAttribute("aria-hidden", "true");
    div.innerHTML = `<span class="wc-orb o1"></span><span class="wc-orb o2"></span><span class="wc-orb o3"></span>`;
    document.body.prepend(div);
  }

  /* ---------------- 2. TOPBAR LUXURY THEME PICKER ---------------- */
  function mountThemePicker() {
    const bar = document.querySelector(".topbar-right");
    if (!bar || document.getElementById("wcThemeBtn")) return;
    const saved = (() => { try { return localStorage.getItem(THEME_KEY) || "cosmic"; } catch (_) { return "cosmic"; } })();
    applyAccent(saved);

    const wrap = document.createElement("div");
    wrap.className = "wc-theme-wrap";
    wrap.innerHTML = `
      <button class="pill-btn" id="wcThemeBtn" title="Switch Studio Theme (5 Luxury Presets)" aria-label="Switch Theme">
        <span>🎨</span> <span class="wc-hide-sm">Theme</span>
      </button>
      <div class="wc-theme-pop hidden" id="wcThemePop" role="menu">
        <div class="wc-pop-title">STUDIO THEME</div>
        ${THEMES.map(t => `
          <button class="wc-theme-opt ${t.id === saved ? "active" : ""}" data-wc-theme="${t.id}" role="menuitem">
            <span class="wc-swatch" style="background:${t.dot}"></span>
            <span>${t.label}</span>
          </button>
        `).join("")}
      </div>
    `;
    bar.prepend(wrap);

    const btn = wrap.querySelector("#wcThemeBtn");
    const pop = wrap.querySelector("#wcThemePop");
    btn.addEventListener("click", e => {
      e.stopPropagation();
      pop.classList.toggle("hidden");
    });
    pop.querySelectorAll("[data-wc-theme]").forEach(opt => {
      opt.addEventListener("click", () => {
        applyAccent(opt.dataset.wcTheme);
        pop.classList.add("hidden");
      });
    });
    document.addEventListener("click", e => {
      if (!wrap.contains(e.target)) pop.classList.add("hidden");
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") pop.classList.add("hidden");
    });
  }

  /* ---------------- 3. BACK TO TOP BUTTON ---------------- */
  function mountBackToTop() {
    const content = document.getElementById("content");
    if (!content || document.getElementById("wcTopBtn")) return;
    const btn = document.createElement("button");
    btn.id = "wcTopBtn";
    btn.className = "wc-top-btn";
    btn.title = "Back to Top";
    btn.setAttribute("aria-label", "Back to Top");
    btn.innerHTML = "↑";
    document.body.appendChild(btn);

    content.addEventListener("scroll", () => {
      btn.classList.toggle("show", content.scrollTop > 420);
    }, { passive: true });
    btn.addEventListener("click", () => {
      content.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------- 4. HOME HUB COMMAND STRIP + STATS + FILTERS ---------------- */
  function enhanceDashboard() {
    const content = document.getElementById("content");
    if (!content) return;
    const kpiGrid = content.querySelector(".grid-4.mb-2");
    if (!kpiGrid || content.querySelector("#wcCommandStrip")) return;

    const st = liveStats();
    const state = window.__ATLAS_GET_STATE?.() || {};
    const xp = Number(state.xp || 0);
    const dailyXP = getDailyXP(xp);
    let goal = getGoalTarget();
    const pct = Math.min(100, Math.round((dailyXP / goal) * 100));
    const r = 30, circ = 2 * Math.PI * r;
    const dashOffset = circ - (circ * pct) / 100;

    // Smart recommendation
    const subs = window.ATLAS_SUBJECTS || [];
    let rec = null;
    for (const s of subs) {
      const l = (s.lessons || []).find(x => !(state.completedLessons || []).includes(x.id));
      if (l) { rec = { sub: s, lesson: l }; break; }
    }
    const labs = window.AtlasLabs?.LAB_CATALOG || [];
    const nextLab = labs.find(l => !(state.visitedLabs || []).includes(l.id)) || labs[0];

    const strip = document.createElement("div");
    strip.id = "wcCommandStrip";
    strip.className = "wc-command-strip";
    strip.innerHTML = `
      <div class="card wc-goal-card">
        <div class="wc-ring-wrap">
          <svg width="78" height="78" viewBox="0 0 78 78">
            <circle cx="39" cy="39" r="${r}" stroke="rgba(148,163,184,0.2)" stroke-width="7" fill="none"/>
            <circle id="wcGoalCircle" cx="39" cy="39" r="${r}" stroke="url(#wcGoalGrad)" stroke-width="7" fill="none" stroke-linecap="round"
              stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}" transform="rotate(-90 39 39)"/>
            <defs>
              <linearGradient id="wcGoalGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#10b981"/>
              </linearGradient>
            </defs>
          </svg>
          <div class="wc-ring-text" id="wcGoalPct">${pct}%</div>
        </div>
        <div style="flex:1;min-width:140px">
          <div class="wc-eyebrow">DAILY XP GOAL</div>
          <div style="font-size:17px;font-weight:850" id="wcGoalLabel">${dailyXP} / ${goal} XP today</div>
          <div class="wc-goal-pills">
            ${[30, 60, 120, 200].map(g => `<button class="wc-gpill ${g === goal ? "active" : ""}" data-goal="${g}">${g}</button>`).join("")}
          </div>
        </div>
      </div>

      <div class="card wc-rec-card">
        <div class="wc-eyebrow">RECOMMENDED NEXT STEP</div>
        <div style="font-size:15.5px;font-weight:850;margin:2px 0 4px">
          ${rec ? `${esc(rec.sub.icon)} ${esc(rec.lesson.title)}` : "All lessons explored! Try a lab or quiz!"}
        </div>
        <div class="muted" style="font-size:12.2px;margin-bottom:10px">
          ${rec ? `${esc(rec.sub.name)} • ${esc(rec.lesson.readTime || "4 min")} • +25 XP on completion` : "Keep your streak glowing with daily practice."}
        </div>
        <div class="row" style="gap:7px;flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" id="wcStartRecBtn">${rec ? "Start Lesson →" : "Open Quiz Arena →"}</button>
          <button class="btn btn-sm" id="wcQuickQuizBtn">⚡ Quick Quiz</button>
          <button class="btn btn-sm" id="wcAnimVidBtn">🎬 Animated Video</button>
          <button class="btn btn-sm" id="wcRandLabBtn">🧪 Random Lab</button>
          <button class="btn btn-sm" id="wcPaidBtn">💎 ${st.paidCount} Paid Courses</button>
        </div>
      </div>
    `;
    kpiGrid.insertAdjacentElement("afterend", strip);

    strip.querySelectorAll("[data-goal]").forEach(b => b.addEventListener("click", () => {
      goal = parseInt(b.dataset.goal, 10);
      try { localStorage.setItem(GOAL_KEY, String(goal)); } catch (_) {}
      const p = Math.min(100, Math.round((dailyXP / goal) * 100));
      strip.querySelector("#wcGoalCircle").style.strokeDashoffset = (circ - (circ * p) / 100).toFixed(1);
      strip.querySelector("#wcGoalPct").textContent = `${p}%`;
      strip.querySelector("#wcGoalLabel").textContent = `${dailyXP} / ${goal} XP today`;
      strip.querySelectorAll("[data-goal]").forEach(x => x.classList.toggle("active", x === b));
      if (p >= 100) window.AtlasFamous?.celebrate?.(65);
    }));

    strip.querySelector("#wcStartRecBtn")?.addEventListener("click", () => {
      if (rec) window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "library", subjectId: rec.sub.id, lessonId: rec.lesson.id } }));
      else window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "quiz" } }));
    });
    strip.querySelector("#wcQuickQuizBtn")?.addEventListener("click", () => {
      window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "quiz" } }));
    });
    strip.querySelector("#wcAnimVidBtn")?.addEventListener("click", () => {
      window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "videos" } }));
    });
    strip.querySelector("#wcRandLabBtn")?.addEventListener("click", () => {
      if (!labs.length) return;
      const pick = labs[Math.floor(Math.random() * labs.length)] || nextLab;
      window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "labs", labId: pick.id } }));
    });
    strip.querySelector("#wcPaidBtn")?.addEventListener("click", () => {
      window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "courses" } }));
    });

    // Live 8-Metric Platform Impact Grid
    const impact = document.createElement("div");
    impact.className = "wc-impact-grid";
    impact.innerHTML = [
      [st.subjects, "Subjects"],
      [st.lessons, "Lessons"],
      [st.videos, "Animated Videos"],
      [st.labs, "Virtual Labs"],
      [st.modules, "Course Modules"],
      [st.quizzes, "Quizzes"],
      [st.cards, "Flashcards"],
      [st.paidCount, "Paid Courses"]
    ].map(([val, lbl]) => `
      <div class="wc-impact-cell">
        <div class="wc-impact-num">${val}</div>
        <div class="wc-impact-lbl">${lbl}</div>
      </div>
    `).join("");
    strip.insertAdjacentElement("afterend", impact);

    // Interactive Subject Category Filter Pills right above the 24-subject grid
    const subHeading = Array.from(content.querySelectorAll("h2")).find(h => /Explore .* Subjects/i.test(h.textContent));
    const subGrid = subHeading?.closest(".row-between")?.nextElementSibling;
    if (subHeading && subGrid && !content.querySelector("#wcSubFilterBar")) {
      const fbar = document.createElement("div");
      fbar.id = "wcSubFilterBar";
      fbar.className = "wc-filter-bar";
      fbar.innerHTML = SUBJECT_CATS.map((c, i) => `
        <button class="wc-fpill ${i === 0 ? "active" : ""}" data-scat="${c.id}">${c.label}</button>
      `).join("");
      subGrid.insertAdjacentElement("beforebegin", fbar);

      fbar.querySelectorAll("[data-scat]").forEach(btn => {
        btn.addEventListener("click", () => {
          fbar.querySelectorAll("[data-scat]").forEach(x => x.classList.toggle("active", x === btn));
          const cat = SUBJECT_CATS.find(x => x.id === btn.dataset.scat);
          subGrid.querySelectorAll("[data-open-subject]").forEach(card => {
            const sid = card.dataset.openSubject || "";
            const text = (sid + " " + (card.querySelector(".subject-title")?.textContent || "")).toLowerCase();
            const show = !cat || cat.id === "all" || cat.match.test(text);
            card.style.display = show ? "" : "none";
          });
        });
      });
    }
  }

  function boot() {
    mountAurora();
    mountThemePicker();
    mountBackToTop();

    const content = document.getElementById("content");
    if (content) {
      enhanceDashboard();
      const mo = new MutationObserver(() => enhanceDashboard());
      mo.observe(content, { childList: true });
    }
  }

  window.AtlasV40 = { applyAccent, liveStats, THEMES };
  document.addEventListener("DOMContentLoaded", boot);
})();
