/* =====================================================================
   ATLAS ACADEMY — Teacher Course Run & Public Course Marketplace
   REAL Backend: Cloudflare Workers + Persistent Cloudflare D1 (SQLite)
   Strict Server-Side RBAC: admin | teacher | student | public
   ===================================================================== */

window.AtlasCoursePlatform = (() => {
  const API_BASE = "https://atlas-courses-api.atlas-academy-manvik.workers.dev";
  const TOKEN_KEY = "atlas_courses_token_v1";

  let cachedUser = null;
  let userLoaded = false;

  const LESSON_TYPES = [
    { id: "video", label: "Video Lesson (YouTube / URL)", icon: "🎥" },
    { id: "pdf", label: "PDF Study Material", icon: "📄" },
    { id: "notes", label: "Notes & Explanation", icon: "📝" },
    { id: "image", label: "Image Learning Material", icon: "🖼️" },
    { id: "quiz", label: "MCQ Quiz", icon: "⚡" },
    { id: "assignment", label: "Assignment", icon: "📋" },
    { id: "practice", label: "Practice Questions", icon: "✏️" },
    { id: "resource", label: "Downloadable Resource", icon: "⬇️" }
  ];

  const SUBJECT_OPTS = ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English", "Social Science", "History", "Geography", "Economics", "Abacus", "JEE", "NEET", "Olympiad", "Other"];
  const GRADE_OPTS = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12", "JEE / NEET", "All Levels"];

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function getToken() { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (_) { return ""; } }
  function setToken(t) { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch (_) {} }

  function resolveMedia(url) {
    const s = String(url || "").trim();
    if (!s) return "";
    if (s.startsWith("/api/uploads/")) return API_BASE + s;
    return s;
  }

  function toYouTubeEmbed(url) {
    const s = String(url || "").trim();
    const m = s.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
    return m ? `https://www.youtube.com/embed/${m[1]}` : "";
  }

  async function api(method, path, body = null) {
    const headers = { "Content-Type": "application/json" };
    const tok = getToken();
    if (tok) headers["Authorization"] = `Bearer ${tok}`;
    const res = await fetch(API_BASE + path, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }

  async function ensureUser() {
    if (!getToken()) { cachedUser = null; userLoaded = true; return null; }
    const { ok, data } = await api("GET", "/api/auth/me");
    cachedUser = ok ? data.user : null;
    if (!ok) setToken("");
    userLoaded = true;
    return cachedUser;
  }

  async function uploadFile(file, courseId = "", isPublic = false) {
    if (!file) return { ok: false, error: "No file selected." };
    if (file.size > 1_500_000) return { ok: false, error: "File must be ≤ 1.5 MB (use a YouTube/Drive link for larger files)." };
    const b64 = await new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || ""));
      r.onerror = reject;
      r.readAsDataURL(file);
    });
    const res = await api("POST", "/api/uploads", {
      filename: file.name,
      mime_type: file.type,
      data_b64: b64,
      course_id: courseId,
      is_public: isPublic
    });
    if (res.ok && res.data?.url) return { ok: true, url: res.data.url, filename: res.data.filename };
    return { ok: false, error: res.data?.error || "Upload failed." };
  }

  function statusBadge(status) {
    const map = {
      draft: ["chip", "DRAFT"],
      pending_review: ["chip warn", "PENDING REVIEW"],
      published: ["chip success", "PUBLISHED"],
      rejected: ["chip danger", "REJECTED"],
      unpublished: ["chip", "UNPUBLISHED"]
    };
    const [cls, lbl] = map[status] || ["chip", status || "DRAFT"];
    return `<span class="${cls}">${lbl}</span>`;
  }

  function courseCardHTML(c, btnLabel = "Start Learning →") {
    const cover = resolveMedia(c.cover_url);
    return `
      <div class="card interactive" data-open-crs="${esc(c.id)}" style="padding:0;overflow:hidden;display:flex;flex-direction:column;border-color:${c.featured ? "rgba(250,204,21,0.6)" : "var(--border)"}">
        <div style="height:142px;position:relative;background:${cover ? `url('${esc(cover)}') center/cover no-repeat` : "linear-gradient(135deg,#1e1b4b,#0c4a6e,#312e81)"};display:flex;align-items:flex-end;padding:10px">
          <div style="position:absolute;top:10px;left:10px;display:flex;gap:5px;flex-wrap:wrap">
            ${c.featured ? `<span class="chip warn">⭐ FEATURED</span>` : ""}
            <span class="chip primary">${esc(c.subject)}</span>
          </div>
          <span class="chip" style="background:rgba(15,23,42,0.8);color:#e2e8f0;margin-left:auto">${esc(c.grade_level)}</span>
        </div>
        <div style="padding:14px;display:flex;flex-direction:column;gap:6px;flex:1">
          <div style="font-weight:850;font-size:15.5px;line-height:1.25">${esc(c.title)}</div>
          <div class="muted" style="font-size:12px">👩‍🏫 ${esc(c.teacher_name || "Atlas Educator")} • ${esc(c.difficulty || "Beginner")}</div>
          <p class="muted" style="font-size:12.4px;margin:2px 0 6px;flex:1">${esc((c.description || "").slice(0, 110))}${(c.description || "").length > 110 ? "…" : ""}</p>
          <div class="row-between muted" style="font-size:11.5px;border-top:1px solid var(--border);padding-top:8px">
            <span>⏱ ${esc(c.duration || "Self-paced")} • 📚 ${Number(c.lesson_count || 0)} lessons</span>
            <span>${Number(c.enrollment_count || 0)} enrolled</span>
          </div>
          <button class="btn btn-primary btn-sm mt-1" style="width:100%">${esc(btnLabel)}</button>
        </div>
      </div>
    `;
  }

  /* =====================================================================
     1. AUTH MODAL (Real D1 Auth: Student / Teacher / Admin + 1-Time Setup)
     ===================================================================== */
  function openAuthModal({ defaultMode = "login", defaultRole = "teacher", onSuccess, toast }) {
    document.getElementById("atlasCrsAuthModal")?.remove();
    const wrap = document.createElement("div");
    wrap.id = "atlasCrsAuthModal";
    wrap.className = "modal-backdrop";
    let mode = defaultMode; // login | register | admin-setup

    const paint = async () => {
      let health = {};
      if (mode === "admin-setup") {
        const h = await api("GET", "/api/health");
        health = h.data || {};
      }
      wrap.innerHTML = `
        <div class="info-modal" style="max-width:460px">
          <div class="info-modal-head">
            <h3>${mode === "login" ? "🔐 Sign In — Atlas Courses" : mode === "register" ? "✨ Create Account" : "👑 Admin Initialization"}</h3>
            <button class="icon-btn" id="caClose">✕</button>
          </div>
          <div class="info-modal-body">
            <div class="row mb-2" style="gap:6px;flex-wrap:wrap">
              <button class="wc-fpill ${mode === "login" ? "active" : ""}" data-cam="login">Sign In</button>
              <button class="wc-fpill ${mode === "register" ? "active" : ""}" data-cam="register">Register</button>
              <button class="wc-fpill ${mode === "admin-setup" ? "active" : ""}" data-cam="admin-setup">Admin Setup</button>
            </div>
            <div id="caErr" style="color:#f87171;font-size:12.5px;margin-bottom:8px;display:none"></div>
            ${mode === "login" ? `
              <form id="caForm" style="display:flex;flex-direction:column;gap:10px">
                <input type="email" id="caEmail" placeholder="Email address" required />
                <input type="password" id="caPass" placeholder="Password" required />
                <button type="submit" class="btn btn-primary">Sign In →</button>
              </form>
            ` : mode === "register" ? `
              <form id="caForm" style="display:flex;flex-direction:column;gap:10px">
                <input type="text" id="caName" placeholder="Full name" required />
                <input type="email" id="caEmail" placeholder="Email address" required />
                <input type="password" id="caPass" placeholder="Password (6+ chars)" required />
                <select id="caRole">
                  <option value="teacher" ${defaultRole === "teacher" ? "selected" : ""}>Teacher (Create &amp; Submit Courses)</option>
                  <option value="student" ${defaultRole === "student" ? "selected" : ""}>Student (Enrol &amp; Track Progress)</option>
                </select>
                <input type="text" id="caExp" placeholder="Expertise (optional, e.g., Physics & JEE)" />
                <button type="submit" class="btn btn-primary">Create Account →</button>
              </form>
            ` : `
              <p class="muted" style="font-size:12.5px;margin-top:0">
                ${health.adminConfigured
                  ? "✅ Administrator account is already initialized. Please use Sign In."
                  : health.adminBootstrapReady
                    ? "Enter your Cloudflare Worker ADMIN_SETUP_CODE secret and choose your admin password."
                    : "To initialize the Admin account safely, add a secret named ADMIN_SETUP_CODE inside Cloudflare Workers → atlas-courses-api → Settings → Variables & Secrets."}
              </p>
              ${!health.adminConfigured ? `
                <form id="caForm" style="display:flex;flex-direction:column;gap:10px">
                  <input type="text" id="caCode" placeholder="ADMIN_SETUP_CODE secret" required />
                  <input type="email" id="caEmail" value="worldofmanvik.management@gmail.com" placeholder="Admin email" required />
                  <input type="text" id="caName" value="Manvik Talukdar" placeholder="Admin name" required />
                  <input type="password" id="caPass" placeholder="Choose strong password (8+ chars)" required />
                  <button type="submit" class="btn btn-primary">Initialize Admin Account →</button>
                </form>
              ` : ""}
            `}
          </div>
        </div>
      `;
      wrap.querySelector("#caClose").onclick = () => wrap.remove();
      wrap.querySelectorAll("[data-cam]").forEach(b => b.addEventListener("click", () => { mode = b.dataset.cam; paint(); }));
      wrap.querySelector("#caForm")?.addEventListener("submit", async e => {
        e.preventDefault();
        const err = wrap.querySelector("#caErr");
        err.style.display = "none";
        let res;
        if (mode === "login") {
          res = await api("POST", "/api/auth/login", {
            email: wrap.querySelector("#caEmail").value.trim(),
            password: wrap.querySelector("#caPass").value
          });
        } else if (mode === "register") {
          res = await api("POST", "/api/auth/register", {
            name: wrap.querySelector("#caName").value.trim(),
            email: wrap.querySelector("#caEmail").value.trim(),
            password: wrap.querySelector("#caPass").value,
            role: wrap.querySelector("#caRole").value,
            expertise: wrap.querySelector("#caExp").value.trim()
          });
        } else {
          res = await api("POST", "/api/auth/admin-bootstrap", {
            setupCode: wrap.querySelector("#caCode").value.trim(),
            email: wrap.querySelector("#caEmail").value.trim(),
            name: wrap.querySelector("#caName").value.trim(),
            password: wrap.querySelector("#caPass").value
          });
        }
        if (!res.ok) {
          err.textContent = res.data?.error || "Authentication failed.";
          err.style.display = "block";
          return;
        }
        setToken(res.data.token);
        cachedUser = res.data.user;
        toast?.(`Signed in as ${cachedUser.name} (${cachedUser.role})!`, "success");
        wrap.remove();
        onSuccess?.(cachedUser);
      });
    };
    document.body.appendChild(wrap);
    wrap.addEventListener("click", e => { if (e.target === wrap) wrap.remove(); });
    paint();
  }

  /* =====================================================================
     2. PUBLIC COURSE PLAYER (Student Learning Experience)
     ===================================================================== */
  async function renderCoursePlayer(container, courseId, { onBack, toast }) {
    container.innerHTML = `<div class="card" style="padding:28px;text-align:center">Loading course from Cloudflare D1...</div>`;
    const user = await ensureUser();
    const { ok, data } = await api("GET", `/api/courses/${courseId}`);
    if (!ok) {
      container.innerHTML = `<div class="card" style="padding:28px"><button class="btn btn-sm mb-2" id="cpBack">← Back</button><h3 style="color:#f87171">${esc(data.error || "Unable to load course.")}</h3></div>`;
      container.querySelector("#cpBack")?.addEventListener("click", onBack);
      return;
    }

    const { course, modules } = data;
    let enrolled = data.enrolled;
    let canAccessAll = data.canAccessAll;
    const flatLessons = modules.flatMap(m => m.lessons.map(l => ({ ...l, moduleTitle: m.title })));
    let activeLessonId = flatLessons[0]?.id || null;

    const paintPlayer = () => {
      const active = flatLessons.find(l => l.id === activeLessonId) || flatLessons[0];
      const completedCount = flatLessons.filter(l => l.completed).length;
      const pct = flatLessons.length ? Math.round((completedCount / flatLessons.length) * 100) : 0;

      const renderLessonBody = (l) => {
        if (!l) return `<div class="muted">No lessons added yet.</div>`;
        if (l.locked) {
          return `
            <div class="card" style="background:var(--bg-input);text-align:center;padding:34px">
              <div style="font-size:36px;margin-bottom:8px">🔒</div>
              <h3>Protected Lesson</h3>
              <p class="muted" style="font-size:13px">${user ? "Enrol in this course (free!) to unlock all lessons and save personal progress." : "Sign in and enrol to access protected course materials and track your progress."}</p>
              <button class="btn btn-primary" id="cpUnlockBtn">${user ? "Enrol Free & Unlock All →" : "Sign In to Enrol →"}</button>
            </div>
          `;
        }
        const media = resolveMedia(l.media_url);
        const yt = toYouTubeEmbed(l.media_url);
        let quizHtml = "";
        if (l.lesson_type === "quiz" && l.quiz_json) {
          try {
            const qs = JSON.parse(l.quiz_json);
            if (Array.isArray(qs)) {
              quizHtml = qs.map((q, qi) => `
                <div class="card mb-1" style="background:var(--bg-input);padding:12px">
                  <strong>Q${qi + 1}. ${esc(q.q)}</strong>
                  <div class="row mt-1" style="gap:6px;flex-wrap:wrap">
                    ${(q.opts || []).map((o, oi) => `<button class="btn btn-sm" data-qz="${qi}:${oi}:${q.ans}">${esc(o)}</button>`).join("")}
                  </div>
                  <div id="qzFb${qi}" class="muted mt-1" style="font-size:12px"></div>
                </div>
              `).join("");
            }
          } catch (_) {}
        }
        return `
          ${yt ? `<div style="aspect-ratio:16/9;border-radius:12px;overflow:hidden;margin-bottom:14px"><iframe src="${yt}" style="width:100%;height:100%;border:0" allowfullscreen></iframe></div>` : ""}
          ${!yt && l.lesson_type === "pdf" && media ? `<iframe src="${esc(media)}" style="width:100%;height:480px;border:1px solid var(--border);border-radius:12px;margin-bottom:12px;background:#fff"></iframe>` : ""}
          ${l.lesson_type === "image" && media ? `<img src="${esc(media)}" alt="${esc(l.title)}" style="max-width:100%;border-radius:12px;margin-bottom:12px" />` : ""}
          ${l.content_text ? `<div style="white-space:pre-wrap;font-size:14px;line-height:1.68;margin-bottom:14px">${esc(l.content_text)}</div>` : ""}
          ${quizHtml}
          ${media && (l.lesson_type === "resource" || l.lesson_type === "pdf" || (!yt && l.lesson_type === "video")) ? `<a href="${esc(media)}" target="_blank" rel="noopener" class="btn btn-sm btn-primary" style="text-decoration:none">⬇️ Open / Download ${esc(l.resource_name || "Resource")}</a>` : ""}
        `;
      };

      container.innerHTML = `
        <div class="row-between mb-2" style="flex-wrap:wrap;gap:10px">
          <div class="row" style="gap:10px">
            <button class="btn btn-sm" id="cpBackBtn">← Back</button>
            <div>
              <div class="row" style="gap:6px">${statusBadge(course.status)}<span class="chip primary">${esc(course.subject)}</span><span class="chip">${esc(course.grade_level)}</span></div>
              <h2 style="margin:4px 0 0">${esc(course.title)}</h2>
            </div>
          </div>
          ${!canAccessAll
            ? `<button class="btn btn-primary btn-sm" id="cpEnrollBtn">${user ? "Enrol Free →" : "Sign In to Enrol →"}</button>`
            : `<span class="chip success">✓ ${enrolled ? "Enrolled" : "Preview Access"} • ${pct}% Complete</span>`}
        </div>

        <div class="grid-2" style="grid-template-columns:minmax(0,1.7fr) minmax(260px,0.85fr);gap:16px;align-items:start">
          <div class="card">
            <div class="row-between mb-2">
              <div>
                <div class="muted" style="font-size:11px;font-weight:800">${esc(active?.moduleTitle || "")}</div>
                <h3 style="margin:2px 0 0">${esc(active?.title || "Course Overview")}</h3>
              </div>
              ${active && !active.locked && user ? `
                <button class="btn btn-sm ${active.completed ? "btn-success" : "btn-primary"}" id="cpToggleDone">
                  ${active.completed ? "✓ Completed" : "Mark Complete"}
                </button>` : ""}
            </div>
            ${renderLessonBody(active)}
          </div>

          <div style="display:flex;flex-direction:column;gap:12px">
            <div class="card">
              <div class="row-between mb-1"><strong style="font-size:13px">Progress</strong><span style="font-size:12px;font-weight:800">${pct}%</span></div>
              <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:#10b981"></div></div>
              <div class="muted mt-2" style="font-size:12px">👩‍🏫 <strong>${esc(course.teacher_name)}</strong><br/>${esc(course.teacher_expertise || course.teacher_bio || "Atlas Academy Educator")}</div>
              ${course.objectives ? `<div class="quiz-explain mt-2" style="font-size:12px"><strong>Objectives:</strong><br/>${esc(course.objectives)}</div>` : ""}
            </div>
            <div class="card" style="max-height:460px;overflow-y:auto">
              <h4 style="margin:0 0 8px">Course Curriculum</h4>
              ${modules.map(m => `
                <div style="margin-bottom:10px">
                  <div style="font-size:11.5px;font-weight:800;color:var(--accent);margin-bottom:4px">${esc(m.title)}</div>
                  ${m.lessons.map(l => {
                    const ic = LESSON_TYPES.find(t => t.id === l.lesson_type)?.icon || "📘";
                    return `
                      <button class="lesson-list-item ${l.id === activeLessonId ? "active" : ""} ${l.completed ? "done" : ""}" data-cples="${esc(l.id)}" style="padding:7px 9px;font-size:12px;margin-bottom:4px">
                        <span>${l.locked ? "🔒" : l.completed ? "✓" : ic}</span>
                        <span style="flex:1;text-align:left">${esc(l.title)}</span>
                        ${l.is_preview ? `<span class="chip success" style="font-size:9px">FREE</span>` : ""}
                      </button>
                    `;
                  }).join("")}
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `;

      container.querySelector("#cpBackBtn").onclick = onBack;
      const doEnroll = async () => {
        if (!user) {
          openAuthModal({ defaultMode: "login", defaultRole: "student", toast, onSuccess: () => renderCoursePlayer(container, courseId, { onBack, toast }) });
          return;
        }
        const r = await api("POST", `/api/courses/${courseId}/enroll`);
        if (r.ok) {
          toast?.("Enrolled! All lessons unlocked.", "success");
          renderCoursePlayer(container, courseId, { onBack, toast });
        } else toast?.(r.data?.error || "Could not enrol.", "warn");
      };
      container.querySelector("#cpEnrollBtn")?.addEventListener("click", doEnroll);
      container.querySelector("#cpUnlockBtn")?.addEventListener("click", doEnroll);

      container.querySelectorAll("[data-cples]").forEach(b => b.addEventListener("click", () => {
        activeLessonId = b.dataset.cples; paintPlayer();
      }));
      container.querySelectorAll("[data-qz]").forEach(b => b.addEventListener("click", () => {
        const [qi, oi, ans] = b.dataset.qz.split(":").map(Number);
        const fb = container.querySelector(`#qzFb${qi}`);
        if (fb) fb.innerHTML = oi === ans ? `<span style="color:#34d399;font-weight:800">✅ Correct!</span>` : `<span style="color:#f87171;font-weight:800">❌ Try again!</span>`;
      }));
      container.querySelector("#cpToggleDone")?.addEventListener("click", async () => {
        if (!active) return;
        const next = !active.completed;
        const r = await api("POST", `/api/courses/${courseId}/lessons/${active.id}/complete`, { completed: next });
        if (r.ok) { active.completed = next; enrolled = true; paintPlayer(); }
      });
    };
    paintPlayer();
  }

  /* =====================================================================
     3. PUBLIC COURSE MARKETPLACE ("EXPLORE COURSES")
     ===================================================================== */
  async function renderMarketplace(container, { onNavigate, toast }) {
    let q = "", subject = "all", grade = "all", difficulty = "all";
    const user = await ensureUser();

    const loadAndPaint = async () => {
      const qs = new URLSearchParams();
      if (q) qs.set("q", q);
      if (subject !== "all") qs.set("subject", subject);
      if (grade !== "all") qs.set("grade", grade);
      if (difficulty !== "all") qs.set("difficulty", difficulty);
      const { ok, data } = await api("GET", `/api/courses/public?${qs.toString()}`);
      const courses = ok ? (data.courses || []) : [];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🌐 EXPLORE COURSES</h1>
            <p class="view-sub">Public marketplace of administrator-approved courses published by Atlas Academy teachers worldwide.</p>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            ${user
              ? `<span class="chip success">${esc(user.name)} (${esc(user.role)})</span><button class="btn btn-sm" id="mkSignOut">Sign Out</button>`
              : `<button class="btn btn-sm" id="mkSignIn">🔐 Sign In</button>`}
            <button class="btn btn-primary btn-sm" id="mkTeachBtn">👩‍🏫 Teacher Studio →</button>
          </div>
        </div>

        <div class="card mb-2" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
          <input type="search" id="mkQ" value="${esc(q)}" placeholder="Search courses, subjects, or teachers..." style="flex:1;min-width:220px" />
          <select id="mkSub"><option value="all">All Subjects</option>${SUBJECT_OPTS.map(s => `<option value="${s}" ${subject === s ? "selected" : ""}>${s}</option>`).join("")}</select>
          <select id="mkGrade"><option value="all">All Classes</option>${GRADE_OPTS.map(g => `<option value="${g}" ${grade === g ? "selected" : ""}>${g}</option>`).join("")}</select>
          <select id="mkDiff"><option value="all">All Levels</option>${["Beginner", "Intermediate", "Advanced"].map(d => `<option value="${d}" ${difficulty === d ? "selected" : ""}>${d}</option>`).join("")}</select>
          <button class="btn btn-sm btn-primary" id="mkFilterBtn">Filter</button>
        </div>

        ${courses.length ? `
          <div class="grid-3" style="gap:16px">
            ${courses.map(c => courseCardHTML(c)).join("")}
          </div>
        ` : `
          <div class="card" style="padding:38px;text-align:center">
            <div style="font-size:40px;margin-bottom:8px">🎓</div>
            <h3>No Published Teacher Courses Yet</h3>
            <p class="muted" style="max-width:520px;margin:6px auto 16px">Once a registered teacher creates a course and submits it for review, it appears here automatically right after the Atlas Academy administrator approves it!</p>
            <div class="row" style="justify-content:center;gap:10px">
              <button class="btn btn-primary btn-sm" id="mkEmptyTeach">👩‍🏫 Create First Course</button>
              <button class="btn btn-sm" id="mkEmptyCatalog">Browse Official Courses →</button>
            </div>
          </div>
        `}
      `;

      container.querySelector("#mkSignIn")?.addEventListener("click", () => openAuthModal({ toast, onSuccess: () => loadAndPaint() }));
      container.querySelector("#mkSignOut")?.addEventListener("click", async () => { await api("POST", "/api/auth/logout"); setToken(""); cachedUser = null; loadAndPaint(); });
      container.querySelector("#mkTeachBtn")?.addEventListener("click", () => onNavigate("teachers"));
      container.querySelector("#mkEmptyTeach")?.addEventListener("click", () => onNavigate("teachers"));
      container.querySelector("#mkEmptyCatalog")?.addEventListener("click", () => onNavigate("courses"));
      container.querySelector("#mkFilterBtn")?.addEventListener("click", () => {
        q = container.querySelector("#mkQ").value.trim();
        subject = container.querySelector("#mkSub").value;
        grade = container.querySelector("#mkGrade").value;
        difficulty = container.querySelector("#mkDiff").value;
        loadAndPaint();
      });
      container.querySelectorAll("[data-open-crs]").forEach(el => el.addEventListener("click", () => {
        renderCoursePlayer(container, el.dataset.openCrs, { onBack: () => loadAndPaint(), toast });
      }));
    };
    loadAndPaint();
  }

  /* =====================================================================
     4. TEACHER STUDIO + CONTENT BUILDER + ADMIN CONTROL CENTRE
     ===================================================================== */
  async function renderTeacherStudio(container, { onNavigate, toast }) {
    let user = await ensureUser();
    let tab = user?.role === "admin" ? "admin" : user?.role === "student" ? "enrolled" : "courses";
    let editingCourse = null;
    let builderCourseId = null;

    const paint = async () => {
      user = await ensureUser();

      if (!user) {
        container.innerHTML = `
          <div class="tcr-page">
            <section class="tcr-hero">
              <div>
                <div class="tcr-badge-row">
                  <span class="chip success">✓ LIVE • CLOUDFLARE D1 BACKEND</span>
                  <span class="tcr-badge-org">Role-Based Publishing System</span>
                </div>
                <h1 class="tcr-title">Teachers' Course Run &amp; Publishing Studio</h1>
                <p class="tcr-sub">Create full multi-module courses with videos, PDFs, notes, images, MCQ quizzes &amp; assignments. Submit for Atlas Academy Administrator review, and publish straight to <strong>EXPLORE COURSES</strong> worldwide!</p>
                <div class="row" style="gap:10px;flex-wrap:wrap">
                  <button class="btn btn-primary" id="tsLoginBtn">🔐 Sign In</button>
                  <button class="btn btn-light" id="tsRegTeachBtn">👩‍🏫 Register as Teacher</button>
                  <button class="btn btn-light" id="tsRegStuBtn">🎓 Register as Student</button>
                  <button class="btn btn-light" id="tsExploreBtn">🌐 Explore Courses</button>
                </div>
              </div>
              <div class="tcr-hero-card">
                <div class="tcr-hc-icon">🛡️</div>
                <div class="tcr-hc-status">SERVER-VERIFIED</div>
                <div class="tcr-hc-stat">Real DB + RBAC</div>
                <div class="tcr-hc-note">Strict Draft → Pending Review → Admin Approval → Published workflow enforced server-side.</div>
              </div>
            </section>
          </div>
        `;
        container.querySelector("#tsLoginBtn").onclick = () => openAuthModal({ defaultMode: "login", toast, onSuccess: u => { tab = u.role === "admin" ? "admin" : u.role === "student" ? "enrolled" : "courses"; paint(); } });
        container.querySelector("#tsRegTeachBtn").onclick = () => openAuthModal({ defaultMode: "register", defaultRole: "teacher", toast, onSuccess: () => { tab = "courses"; paint(); } });
        container.querySelector("#tsRegStuBtn").onclick = () => openAuthModal({ defaultMode: "register", defaultRole: "student", toast, onSuccess: () => { tab = "enrolled"; paint(); } });
        container.querySelector("#tsExploreBtn").onclick = () => onNavigate("explore");
        return;
      }

      const isTeacher = user.role === "teacher" || user.role === "admin";
      const isAdmin = user.role === "admin";

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">👩‍🏫 Teachers' Course Run</h1>
            <p class="view-sub">Signed in as <strong>${esc(user.name)}</strong> (<span style="text-transform:uppercase">${esc(user.role)}</span>) • Persistent Cloudflare D1 Database</p>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <button class="btn btn-sm" id="tsGoExplore">🌐 Explore Courses</button>
            <button class="btn btn-sm" id="tsLogout">Sign Out</button>
          </div>
        </div>

        <div class="row mb-2" style="gap:7px;flex-wrap:wrap">
          ${isTeacher ? `<button class="wc-fpill ${tab === "courses" ? "active" : ""}" data-tst="courses">📚 My Courses</button>` : ""}
          ${isTeacher ? `<button class="wc-fpill ${tab === "create" ? "active" : ""}" data-tst="create">➕ ${editingCourse ? "Edit Course" : "Create Course"}</button>` : ""}
          ${isTeacher && builderCourseId ? `<button class="wc-fpill ${tab === "builder" ? "active" : ""}" data-tst="builder">🧱 Content Builder</button>` : ""}
          <button class="wc-fpill ${tab === "enrolled" ? "active" : ""}" data-tst="enrolled">🎓 My Enrollments</button>
          <button class="wc-fpill ${tab === "profile" ? "active" : ""}" data-tst="profile">👤 Profile</button>
          ${isAdmin ? `<button class="wc-fpill ${tab === "admin" ? "active" : ""}" data-tst="admin">👑 Admin Control Centre</button>` : ""}
        </div>

        <div id="tsBody"><div class="card" style="padding:22px;text-align:center">Loading...</div></div>
      `;

      container.querySelector("#tsGoExplore").onclick = () => onNavigate("explore");
      container.querySelector("#tsLogout").onclick = async () => { await api("POST", "/api/auth/logout"); setToken(""); cachedUser = null; paint(); };
      container.querySelectorAll("[data-tst]").forEach(b => b.addEventListener("click", () => {
        tab = b.dataset.tst;
        if (tab !== "create") editingCourse = null;
        paint();
      }));

      const body = container.querySelector("#tsBody");

      /* ---- TAB: TEACHER MY COURSES ---- */
      if (tab === "courses" && isTeacher) {
        const { ok, data } = await api("GET", "/api/teacher/courses");
        const list = ok ? (data.courses || []) : [];
        body.innerHTML = `
          ${list.length ? `
            <div class="grid-2" style="gap:14px">
              ${list.map(c => `
                <div class="card">
                  <div class="row-between mb-1">
                    <strong>${esc(c.title)}</strong>
                    ${statusBadge(c.status)}
                  </div>
                  <div class="muted" style="font-size:12px">${esc(c.subject)} • ${esc(c.grade_level)} • ${esc(c.difficulty)} • ${esc(c.language)}</div>
                  <div class="row mt-1 mb-1" style="gap:10px;font-size:11.8px;color:var(--text-muted)">
                    <span>🧱 ${c.module_count} modules</span>
                    <span>📘 ${c.lesson_count} lessons</span>
                    <span>👥 ${c.enrollment_count} enrolled</span>
                    <span>✅ ${c.total_completions} completions</span>
                  </div>
                  ${c.admin_feedback ? `<div class="quiz-explain mb-1" style="font-size:12px"><strong>Admin Feedback:</strong> ${esc(c.admin_feedback)}</div>` : ""}
                  <div class="row mt-2" style="gap:6px;flex-wrap:wrap">
                    <button class="btn btn-sm btn-primary" data-tc-build="${c.id}">🧱 Content Builder</button>
                    <button class="btn btn-sm" data-tc-edit="${c.id}">✏️ Edit</button>
                    ${(c.status === "draft" || c.status === "rejected") ? `<button class="btn btn-sm btn-success" data-tc-sub="${c.id}">🚀 Submit for Review</button>` : ""}
                    <button class="btn btn-sm" data-tc-prev="${c.id}">👀 Preview</button>
                    <button class="btn btn-sm btn-danger" data-tc-del="${c.id}">🗑</button>
                  </div>
                </div>
              `).join("")}
            </div>
          ` : `<div class="card" style="padding:30px;text-align:center"><h3>No courses yet</h3><p class="muted">Click <strong>Create Course</strong> to build your first course draft.</p><button class="btn btn-primary btn-sm" id="tcNewOne">➕ Create First Course</button></div>`}
        `;
        body.querySelector("#tcNewOne")?.addEventListener("click", () => { editingCourse = null; tab = "create"; paint(); });
        body.querySelectorAll("[data-tc-build]").forEach(b => b.addEventListener("click", () => { builderCourseId = b.dataset.tcBuild; tab = "builder"; paint(); }));
        body.querySelectorAll("[data-tc-edit]").forEach(b => b.addEventListener("click", () => { editingCourse = list.find(x => x.id === b.dataset.tcEdit); tab = "create"; paint(); }));
        body.querySelectorAll("[data-tc-prev]").forEach(b => b.addEventListener("click", () => renderCoursePlayer(body, b.dataset.tcPrev, { onBack: () => paint(), toast })));
        body.querySelectorAll("[data-tc-sub]").forEach(b => b.addEventListener("click", async () => {
          const r = await api("POST", `/api/teacher/courses/${b.dataset.tcSub}/submit`);
          if (r.ok) { toast?.("Submitted for admin review!", "success"); paint(); }
          else toast?.(r.data?.error || "Submit failed.", "warn");
        }));
        body.querySelectorAll("[data-tc-del]").forEach(b => b.addEventListener("click", async () => {
          if (!confirm("Delete this course and all its modules/lessons?")) return;
          const r = await api("DELETE", `/api/teacher/courses/${b.dataset.tcDel}`);
          if (r.ok) { toast?.("Course deleted."); paint(); }
        }));
      }

      /* ---- TAB: CREATE / EDIT COURSE ---- */
      if (tab === "create" && isTeacher) {
        const c = editingCourse || {};
        body.innerHTML = `
          <form id="tcForm" class="card" style="max-width:860px;display:flex;flex-direction:column;gap:12px">
            <h3 style="margin:0">${editingCourse ? "Edit Course Draft" : "Create New Course (Starts as Draft)"}</h3>
            <div class="grid-2" style="gap:10px">
              <div class="control-row"><label>Course Title *</label><input type="text" id="cfTitle" value="${esc(c.title || "")}" required /></div>
              <div class="control-row"><label>Subject *</label><select id="cfSub">${SUBJECT_OPTS.map(s => `<option ${c.subject === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
              <div class="control-row"><label>Category</label><input type="text" id="cfCat" value="${esc(c.category || "Academic")}" placeholder="e.g. Board Prep, Coding" /></div>
              <div class="control-row"><label>Class / Grade Level *</label><select id="cfGrade">${GRADE_OPTS.map(g => `<option ${c.grade_level === g ? "selected" : ""}>${g}</option>`).join("")}</select></div>
              <div class="control-row"><label>Difficulty</label><select id="cfDiff">${["Beginner", "Intermediate", "Advanced"].map(d => `<option ${c.difficulty === d ? "selected" : ""}>${d}</option>`).join("")}</select></div>
              <div class="control-row"><label>Course Duration</label><input type="text" id="cfDur" value="${esc(c.duration || "4 Weeks")}" placeholder="e.g., 4 Weeks • 6 Hours" /></div>
              <div class="control-row"><label>Language</label><input type="text" id="cfLang" value="${esc(c.language || "English")}" /></div>
              <div class="control-row"><label>Cover Image URL (or upload below)</label><input type="text" id="cfCover" value="${esc(c.cover_url || "")}" placeholder="https://... or upload" /></div>
            </div>
            <div class="row" style="gap:8px;align-items:center">
              <label class="btn btn-sm" style="cursor:pointer">📤 Upload Cover Image (≤1.5 MB)<input type="file" id="cfCoverFile" accept="image/png,image/jpeg,image/webp" style="display:none" /></label>
              <span class="muted" id="cfUploadSt" style="font-size:12px"></span>
            </div>
            <div class="control-row"><label>Course Description *</label><textarea id="cfDesc" rows="3" required>${esc(c.description || "")}</textarea></div>
            <div class="control-row"><label>Learning Objectives</label><textarea id="cfObj" rows="2" placeholder="What will students master after finishing?">${esc(c.objectives || "")}</textarea></div>
            <div class="row" style="gap:8px">
              <button type="submit" class="btn btn-primary">${editingCourse ? "Save Changes" : "Save Draft & Open Content Builder →"}</button>
              <span class="muted" style="font-size:11.8px">Note: New courses always start as <strong>Draft</strong> until approved by an Administrator.</span>
            </div>
          </form>
        `;
        body.querySelector("#cfCoverFile").addEventListener("change", async e => {
          const f = e.target.files?.[0]; if (!f) return;
          const st = body.querySelector("#cfUploadSt"); st.textContent = "Uploading...";
          const up = await uploadFile(f, c.id || "", true);
          if (up.ok) { body.querySelector("#cfCover").value = up.url; st.textContent = `Uploaded: ${up.filename}`; }
          else st.textContent = up.error;
        });
        body.querySelector("#tcForm").addEventListener("submit", async e => {
          e.preventDefault();
          const payload = {
            title: body.querySelector("#cfTitle").value.trim(),
            subject: body.querySelector("#cfSub").value,
            category: body.querySelector("#cfCat").value.trim(),
            grade_level: body.querySelector("#cfGrade").value,
            difficulty: body.querySelector("#cfDiff").value,
            duration: body.querySelector("#cfDur").value.trim(),
            language: body.querySelector("#cfLang").value.trim(),
            cover_url: body.querySelector("#cfCover").value.trim(),
            description: body.querySelector("#cfDesc").value.trim(),
            objectives: body.querySelector("#cfObj").value.trim()
          };
          const res = editingCourse
            ? await api("PATCH", `/api/teacher/courses/${editingCourse.id}`, payload)
            : await api("POST", "/api/teacher/courses", payload);
          if (!res.ok) { toast?.(res.data?.error || "Save failed.", "warn"); return; }
          toast?.(editingCourse ? "Course updated!" : "Draft created!", "success");
          builderCourseId = editingCourse ? editingCourse.id : res.data.id;
          editingCourse = null;
          tab = "builder";
          paint();
        });
      }

      /* ---- TAB: CONTENT BUILDER (MODULES & LESSONS) ---- */
      if (tab === "builder" && isTeacher && builderCourseId) {
        const { ok, data } = await api("GET", `/api/courses/${builderCourseId}`);
        if (!ok) { body.innerHTML = `<div class="card">Error loading course.</div>`; return; }
        const { course, modules } = data;

        body.innerHTML = `
          <div class="card mb-2">
            <div class="row-between" style="flex-wrap:wrap;gap:10px">
              <div><div class="row" style="gap:6px">${statusBadge(course.status)}<strong>${esc(course.title)}</strong></div><div class="muted" style="font-size:12px">Add modules &amp; lessons, reorder with ↑↓, upload PDFs/images, then submit for admin review!</div></div>
              <div class="row" style="gap:6px">
                <button class="btn btn-sm" id="cbPrevBtn">👀 Preview</button>
                ${(course.status === "draft" || course.status === "rejected") ? `<button class="btn btn-sm btn-success" id="cbSubmitBtn">🚀 Submit for Review</button>` : ""}
              </div>
            </div>
          </div>

          <form id="cbAddModForm" class="card mb-2 row" style="gap:8px">
            <input type="text" id="cbModTitle" placeholder="New module title (e.g., Week 1: Motion Fundamentals)" style="flex:1" required />
            <button type="submit" class="btn btn-primary btn-sm">+ Add Module</button>
          </form>

          ${modules.map((m, mi) => `
            <div class="card mb-2">
              <div class="row-between mb-1">
                <strong>Module ${mi + 1}: ${esc(m.title)}</strong>
                <div class="row" style="gap:4px">
                  ${mi > 0 ? `<button class="btn btn-sm" data-mup="${m.id}:${mi - 1}">↑</button>` : ""}
                  <button class="btn btn-sm btn-danger" data-mdel="${m.id}">Delete Module</button>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;margin:8px 0">
                ${m.lessons.map((l, li) => `
                  <div class="lesson-list-item" style="cursor:default;padding:7px 10px;font-size:12.4px">
                    <span>${LESSON_TYPES.find(t => t.id === l.lesson_type)?.icon || "📘"}</span>
                    <span style="flex:1"><strong>${esc(l.title)}</strong> (${esc(l.lesson_type)}) ${l.is_preview ? `<span class="chip success" style="font-size:9px">FREE INTRO</span>` : ""}</span>
                    ${li > 0 ? `<button class="btn btn-sm" data-lup="${l.id}:${li - 1}">↑</button>` : ""}
                    <button class="btn btn-sm btn-danger" data-ldel="${l.id}">✕</button>
                  </div>
                `).join("")}
              </div>
              <form data-add-les="${m.id}" style="background:var(--bg-input);padding:10px;border-radius:10px;display:flex;flex-direction:column;gap:7px">
                <div class="row" style="gap:7px;flex-wrap:wrap">
                  <input type="text" name="title" placeholder="Lesson title" style="flex:1;min-width:170px" required />
                  <select name="lesson_type">${LESSON_TYPES.map(t => `<option value="${t.id}">${t.icon} ${t.label}</option>`).join("")}</select>
                  <label style="font-size:12px;display:flex;align-items:center;gap:4px"><input type="checkbox" name="is_preview" /> Free Intro</label>
                </div>
                <input type="text" name="media_url" placeholder="YouTube link, PDF/Image URL, or upload below" />
                <div class="row" style="gap:8px;align-items:center">
                  <label class="btn btn-sm" style="cursor:pointer">📤 Upload PDF / Image<input type="file" data-lfile="${m.id}" accept="image/png,image/jpeg,image/webp,application/pdf" style="display:none" /></label>
                  <span class="muted" style="font-size:11px" data-lfile-st="${m.id}"></span>
                </div>
                <textarea name="content_text" rows="2" placeholder="Notes, explanation, assignment instructions, or practice questions..."></textarea>
                <textarea name="quiz_json" rows="1" placeholder='Optional Quiz JSON: [{"q":"2+2?","opts":["3","4"],"ans":1}]'></textarea>
                <button type="submit" class="btn btn-sm btn-primary" style="align-self:flex-start">+ Add Lesson</button>
              </form>
            </div>
          `).join("")}
        `;

        body.querySelector("#cbPrevBtn").onclick = () => renderCoursePlayer(body, builderCourseId, { onBack: () => paint(), toast });
        body.querySelector("#cbSubmitBtn")?.addEventListener("click", async () => {
          const r = await api("POST", `/api/teacher/courses/${builderCourseId}/submit`);
          if (r.ok) { toast?.("Course submitted for admin approval!", "success"); tab = "courses"; paint(); }
          else toast?.(r.data?.error || "Submit failed.", "warn");
        });
        body.querySelector("#cbAddModForm").addEventListener("submit", async e => {
          e.preventDefault();
          const r = await api("POST", `/api/teacher/courses/${builderCourseId}/modules`, { title: body.querySelector("#cbModTitle").value.trim() });
          if (r.ok) paint(); else toast?.(r.data?.error || "Failed.", "warn");
        });
        body.querySelectorAll("[data-mdel]").forEach(b => b.addEventListener("click", async () => { await api("DELETE", `/api/teacher/modules/${b.dataset.mdel}`); paint(); }));
        body.querySelectorAll("[data-ldel]").forEach(b => b.addEventListener("click", async () => { await api("DELETE", `/api/teacher/lessons/${b.dataset.ldel}`); paint(); }));
        body.querySelectorAll("[data-mup]").forEach(b => b.addEventListener("click", async () => {
          const [id, ord] = b.dataset.mup.split(":"); await api("PATCH", `/api/teacher/modules/${id}`, { sort_order: Number(ord) }); paint();
        }));
        body.querySelectorAll("[data-lup]").forEach(b => b.addEventListener("click", async () => {
          const [id, ord] = b.dataset.lup.split(":"); await api("PATCH", `/api/teacher/lessons/${id}`, { sort_order: Number(ord) }); paint();
        }));
        body.querySelectorAll("[data-lfile]").forEach(inp => inp.addEventListener("change", async e => {
          const f = e.target.files?.[0]; if (!f) return;
          const mid = inp.dataset.lfile;
          const st = body.querySelector(`[data-lfile-st="${mid}"]`);
          const form = body.querySelector(`[data-add-les="${mid}"]`);
          st.textContent = "Uploading...";
          const up = await uploadFile(f, builderCourseId, false);
          if (up.ok) { form.media_url.value = up.url; st.textContent = `Uploaded: ${up.filename}`; }
          else st.textContent = up.error;
        }));
        body.querySelectorAll("[data-add-les]").forEach(f => f.addEventListener("submit", async e => {
          e.preventDefault();
          const r = await api("POST", `/api/teacher/modules/${f.dataset.addLes}/lessons`, {
            title: f.title.value.trim(),
            lesson_type: f.lesson_type.value,
            is_preview: f.is_preview.checked,
            media_url: f.media_url.value.trim(),
            content_text: f.content_text.value.trim(),
            quiz_json: f.quiz_json.value.trim()
          });
          if (r.ok) { toast?.("Lesson added!", "success"); paint(); }
          else toast?.(r.data?.error || "Failed.", "warn");
        }));
      }

      /* ---- TAB: STUDENT ENROLLMENTS ---- */
      if (tab === "enrolled") {
        const { ok, data } = await api("GET", "/api/student/enrollments");
        const list = ok ? (data.enrollments || []) : [];
        body.innerHTML = list.length ? `
          <div class="grid-2" style="gap:14px">
            ${list.map(e => {
              const pct = e.total_lessons ? Math.round((e.completed_lessons / e.total_lessons) * 100) : 0;
              return `
                <div class="card">
                  <strong>${esc(e.title)}</strong>
                  <div class="muted" style="font-size:12px">${esc(e.teacher_name)} • ${esc(e.subject)} • ${esc(e.grade_level)}</div>
                  <div class="progress-bar mt-2 mb-1"><div class="progress-fill" style="width:${pct}%;background:#10b981"></div></div>
                  <div class="row-between"><span class="muted" style="font-size:11.5px">${e.completed_lessons}/${e.total_lessons} lessons (${pct}%)</span><button class="btn btn-sm btn-primary" data-enr-open="${e.id}">Continue →</button></div>
                </div>
              `;
            }).join("")}
          </div>
        ` : `<div class="card" style="padding:28px;text-align:center">No enrolled courses yet. Browse <strong>Explore Courses</strong> to enrol free!</div>`;
        body.querySelectorAll("[data-enr-open]").forEach(b => b.addEventListener("click", () => renderCoursePlayer(body, b.dataset.enrOpen, { onBack: () => paint(), toast })));
      }

      /* ---- TAB: PROFILE ---- */
      if (tab === "profile") {
        body.innerHTML = `
          <form id="pfForm" class="card" style="max-width:540px;display:flex;flex-direction:column;gap:10px">
            <h3 style="margin:0">Update Profile</h3>
            <input type="text" id="pfName" value="${esc(user.name)}" placeholder="Full name" required />
            <input type="text" id="pfExp" value="${esc(user.expertise || "")}" placeholder="Expertise (e.g., Physics, NCERT Class 10)" />
            <textarea id="pfBio" rows="3" placeholder="Short bio shown on your courses">${esc(user.bio || "")}</textarea>
            <input type="text" id="pfAv" value="${esc(user.avatar_url || "")}" placeholder="Avatar URL (optional)" />
            <button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start">Save Profile</button>
          </form>
        `;
        body.querySelector("#pfForm").addEventListener("submit", async e => {
          e.preventDefault();
          const r = await api("PATCH", "/api/profile", {
            name: body.querySelector("#pfName").value.trim(),
            expertise: body.querySelector("#pfExp").value.trim(),
            bio: body.querySelector("#pfBio").value.trim(),
            avatar_url: body.querySelector("#pfAv").value.trim()
          });
          if (r.ok) { cachedUser = r.data.user; toast?.("Profile saved!", "success"); paint(); }
        });
      }

      /* ---- TAB: ADMINISTRATOR CONTROL CENTRE ---- */
      if (tab === "admin" && isAdmin) {
        const [cRes, uRes] = await Promise.all([api("GET", "/api/admin/courses"), api("GET", "/api/admin/users")]);
        const courses = cRes.ok ? (cRes.data.courses || []) : [];
        const users = uRes.ok ? (uRes.data.users || []) : [];
        body.innerHTML = `
          <h3 class="mb-1">Course Moderation Queue (${courses.length})</h3>
          <div style="display:flex;flex-direction:column;gap:10px" class="mb-3">
            ${courses.length ? courses.map(c => `
              <div class="card">
                <div class="row-between" style="flex-wrap:wrap;gap:8px">
                  <div>
                    <div class="row" style="gap:6px">${statusBadge(c.status)} ${c.featured ? `<span class="chip warn">⭐ FEATURED</span>` : ""} <strong>${esc(c.title)}</strong></div>
                    <div class="muted" style="font-size:12px">Teacher: ${esc(c.teacher_name)} (${esc(c.teacher_email)}) • ${c.lesson_count} lessons • ${c.enrollment_count} enrolled</div>
                  </div>
                  <div class="row" style="gap:6px;flex-wrap:wrap">
                    <button class="btn btn-sm" data-ad-prev="${c.id}">👀 Review</button>
                    <button class="btn btn-sm btn-success" data-ad-act="approve:${c.id}">✓ Approve</button>
                    <button class="btn btn-sm" data-ad-act="reject:${c.id}">✗ Reject</button>
                    <button class="btn btn-sm" data-ad-act="unpublish:${c.id}">⏸ Unpublish</button>
                    <button class="btn btn-sm" data-ad-act="${c.featured ? "unfeature" : "feature"}:${c.id}">${c.featured ? "Unfeature" : "⭐ Feature"}</button>
                    <button class="btn btn-sm btn-danger" data-ad-del="${c.id}">🗑</button>
                  </div>
                </div>
              </div>
            `).join("") : `<div class="card muted">No teacher courses submitted yet.</div>`}
          </div>

          <h3 class="mb-1">Registered Users (${users.length})</h3>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${users.map(u => `
              <div class="card" style="padding:10px 14px">
                <div class="row-between" style="flex-wrap:wrap;gap:8px">
                  <div><strong>${esc(u.name)}</strong> <span class="muted">(${esc(u.email)})</span> — <span class="chip">${esc(u.role)}</span> <span class="chip ${u.status === "active" ? "success" : "danger"}">${esc(u.status)}</span></div>
                  ${u.id !== user.id ? `<button class="btn btn-sm" data-ad-ust="${u.id}:${u.status === "active" ? "suspended" : "active"}">${u.status === "active" ? "Suspend" : "Activate"}</button>` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        `;
        body.querySelectorAll("[data-ad-prev]").forEach(b => b.addEventListener("click", () => renderCoursePlayer(body, b.dataset.adPrev, { onBack: () => paint(), toast })));
        body.querySelectorAll("[data-ad-act]").forEach(b => b.addEventListener("click", async () => {
          const [action, id] = b.dataset.adAct.split(":");
          const feedback = (action === "reject" || action === "unpublish") ? (prompt("Optional feedback for the teacher:") || "") : "";
          const r = await api("POST", `/api/admin/courses/${id}/review`, { action, feedback });
          if (r.ok) { toast?.(`Course ${action}d!`, "success"); paint(); }
        }));
        body.querySelectorAll("[data-ad-del]").forEach(b => b.addEventListener("click", async () => {
          if (!confirm("Permanently remove this course?")) return;
          await api("DELETE", `/api/admin/courses/${b.dataset.adDel}`); paint();
        }));
        body.querySelectorAll("[data-ad-ust]").forEach(b => b.addEventListener("click", async () => {
          const [id, status] = b.dataset.adUst.split(":");
          await api("POST", `/api/admin/users/${id}/status`, { status }); paint();
        }));
      }
    };

    paint();
  }

  /* =====================================================================
     5. HOME HUB FEATURED PUBLISHED COURSES INJECTOR
     ===================================================================== */
  async function mountHomeFeatured() {
    const content = document.getElementById("content");
    if (!content) return;
    const anchor = content.querySelector(".dir-home-card");
    if (!anchor || content.querySelector("#atlasFeaturedTeacherCourses")) return;
    try {
      const { ok, data } = await api("GET", "/api/courses/public?featured=1");
      if (!ok || !data.courses?.length) return;
      const sec = document.createElement("div");
      sec.id = "atlasFeaturedTeacherCourses";
      sec.className = "mt-3";
      sec.innerHTML = `
        <div class="row-between mb-1">
          <h2>⭐ Featured Teacher Courses</h2>
          <button class="btn btn-sm btn-ghost" id="homeExpAllBtn">Explore all →</button>
        </div>
        <div class="grid-3" style="gap:14px">${data.courses.slice(0, 3).map(c => courseCardHTML(c)).join("")}</div>
      `;
      anchor.insertAdjacentElement("beforebegin", sec);
      sec.querySelector("#homeExpAllBtn")?.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "explore" } }));
      });
      sec.querySelectorAll("[data-open-crs]").forEach(el => el.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "explore" } }));
      }));
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", () => {
    const c = document.getElementById("content");
    if (c) {
      mountHomeFeatured();
      new MutationObserver(() => mountHomeFeatured()).observe(c, { childList: true });
    }
  });

  return { API_BASE, renderMarketplace, renderTeacherStudio, renderCoursePlayer, openAuthModal };
})();
