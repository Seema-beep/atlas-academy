/* =====================================================================
   ATLAS ACADEMY — Teachers' Course Run (COMING SOON)
   Dedicated Educator Hub where teachers, tutors & mentors will launch,
   run, and manage live & self-paced courses on Atlas Academy.
   ===================================================================== */

(() => {
  const ROADMAP_FEATURES = [
    { icon: "🎥", title: "Live Cohort & Batch Classroom", desc: "Schedule weekly live classes, share screens, run polls, and track attendance across batches effortlessly." },
    { icon: "🦏", title: "Built-In Kaaji 3D Video & PPT Builder", desc: "Auto-generate narrated 3D animated explainer videos and downloadable OpenXML `.pptx` slide decks for every lecture." },
    { icon: "⚡", title: "Auto-Grading Quizzes & Analytics", desc: "Assign practice quizzes, spot weak topics instantly, and view student mastery streaks in one dashboard." },
    { icon: "💳", title: "Razorpay & UPI Teacher Payouts", desc: "Launch affordable courses (from ₹1 winter drives to ₹49+ packs) with instant student checkout and transparent educator revenue." },
    { icon: "🏆", title: "Verified Atlas Certificates", desc: "Automatically issue signed PNG/PDF completion certificates featuring the teacher's name, Kaaji & Manvik Talukdar." },
    { icon: "📣", title: "Parent Updates & Doubt Support", desc: "Send progress snapshots, homework reminders, and handle student questions smoothly right inside Atlas Academy." }
  ];

  const PHASES = [
    { tag: "PHASE 1 • NOW OPEN", title: "Founding Educator Waitlist", desc: "Reserve your verified teacher badge and early-access seat — first founding mentors get priority listing on the Home Hub." },
    { tag: "PHASE 2 • NEXT", title: "Pilot Live Course Runs", desc: "Selected school teachers, abacus coaches, and STEM tutors launch the first pilot batches with Atlas Academy tools." },
    { tag: "PHASE 3 • LAUNCH", title: "Public Teachers' Course Run", desc: "Open enrollment for thousands of students worldwide — “Education should be a right, not a luxury.”" }
  ];

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function render(el, { state, onSave, onNavigate, toast } = {}) {
    if (window.AtlasCoursePlatform?.renderTeacherStudio) {
      window.AtlasCoursePlatform.renderTeacherStudio(el, { state, onSave, onNavigate, toast });
      return;
    }
    const email = window.ATLAS_CONFIG?.contactEmail || "worldofmanvik.management@gmail.com";
    const savedList = (state?.waitlist || []).filter(w => String(w.item || "").startsWith("teacher-run"));

    el.innerHTML = `
      <div class="tcr-page">
        <!-- HERO BANNER -->
        <section class="tcr-hero">
          <div class="tcr-hero-left">
            <div class="tcr-badge-row">
              <span class="tcr-badge-soon">🚧 COMING SOON</span>
              <span class="tcr-badge-org">Educator Studio • Atlas Academy</span>
            </div>
            <h1 class="tcr-title">Teachers' Course Run</h1>
            <p class="tcr-sub">
              Soon, verified teachers, tutors, coaches, and young mentors will be able to <strong>design, launch, and run their own live &amp; self-paced courses</strong> directly on Atlas Academy — backed by Kaaji 3D AI videos, `.pptx` decks, interactive labs, and verified certificates!
            </p>
            <div class="row" style="gap:10px; flex-wrap:wrap">
              <button class="btn btn-primary" id="tcrJumpWaitlist">✨ Join Educator Waitlist</button>
              <button class="btn btn-light" id="tcrExploreCourses">🎓 Browse Existing Courses</button>
              <button class="btn btn-light" id="tcrDirectorBtn">👑 Meet Director</button>
            </div>
          </div>
          <div class="tcr-hero-card">
            <div class="tcr-hc-icon">👩‍🏫</div>
            <div class="tcr-hc-status">COMING SOON</div>
            <div class="tcr-hc-stat">0% Hassle Setup</div>
            <div class="tcr-hc-note">Bring your subject expertise. Atlas Academy powers the labs, slides, quizzes, AI tutor &amp; certificates!</div>
          </div>
        </section>

        <!-- UPCOMING TOOLS GRID -->
        <section class="card" style="padding:24px 26px">
          <div class="row-between mb-2">
            <div>
              <div class="muted" style="font-size:11px;font-weight:800;letter-spacing:0.1em;text-transform:uppercase">Upcoming Educator Toolkit</div>
              <h2 style="margin:2px 0 0">What Teachers Will Get in Course Run</h2>
            </div>
            <span class="chip">6 Planned Modules</span>
          </div>
          <div class="tcr-grid">
            ${ROADMAP_FEATURES.map(f => `
              <div class="tcr-feat-card">
                <div class="tcr-feat-icon">${f.icon}</div>
                <div class="tcr-feat-title">${esc(f.title)}</div>
                <div class="tcr-feat-desc">${esc(f.desc)}</div>
              </div>
            `).join("")}
          </div>
        </section>

        <!-- LAUNCH TIMELINE -->
        <section class="card" style="padding:24px 26px">
          <h2 style="margin:0 0 14px">🗺 Rollout Roadmap</h2>
          <div class="tcr-phases">
            ${PHASES.map(p => `
              <div class="tcr-phase">
                <div class="tcr-phase-tag">${esc(p.tag)}</div>
                <div class="tcr-phase-title">${esc(p.title)}</div>
                <div class="tcr-phase-desc">${esc(p.desc)}</div>
              </div>
            `).join("")}
          </div>
        </section>

        <!-- EARLY ACCESS WAITLIST FORM -->
        <section class="tcr-waitlist-card" id="tcrWaitlistBox">
          <div>
            <div class="tcr-badge-soon" style="margin-bottom:8px">EARLY ACCESS • FOUNDING TEACHERS</div>
            <h2 style="margin:0 0 6px;color:#fff">Apply to Run a Course on Atlas Academy</h2>
            <p style="margin:0;color:#cbd5e1;font-size:13.8px">Leave your details below to be notified first when <strong>Teachers' Course Run</strong> launches, or send your teaching proposal directly to <strong>${esc(email)}</strong>.</p>
          </div>

          <form id="tcrForm" class="tcr-form mt-2">
            <div class="tcr-form-grid">
              <div class="control-row">
                <label>Full Name</label>
                <input type="text" id="tcrName" value="${esc(state?.studentName || "")}" placeholder="e.g., Priya Sharma" required />
              </div>
              <div class="control-row">
                <label>Email or WhatsApp Number</label>
                <input type="text" id="tcrContact" placeholder="you@email.com or +91 ..." required />
              </div>
              <div class="control-row">
                <label>Subject / Course You Want to Run</label>
                <input type="text" id="tcrSubject" placeholder="e.g., Class 10 Math, Abacus, Python..." required />
              </div>
              <div class="control-row">
                <label>Expected Batch Size</label>
                <select id="tcrBatch">
                  <option>10–30 students</option>
                  <option>30–100 students</option>
                  <option>100+ students</option>
                  <option>Self-paced (unlimited)</option>
                </select>
              </div>
            </div>
            <div class="row mt-2" style="gap:10px; flex-wrap:wrap">
              <button type="submit" class="btn btn-primary">🚀 Reserve My Teacher Spot</button>
              <a class="btn btn-light" id="tcrMailLink" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent("Teachers' Course Run — Proposal for Atlas Academy")}">📧 Email Proposal via Gmail</a>
            </div>
          </form>

          ${savedList.length ? `
            <div class="tcr-saved mt-2">
              ✅ You have <strong>${savedList.length}</strong> saved educator waitlist ${savedList.length === 1 ? "entry" : "entries"} on this device:
              ${savedList.map(w => `<span class="chip" style="margin-left:6px">${esc(w.subject || "Course Run")}</span>`).join("")}
            </div>
          ` : ""}
        </section>
      </div>
    `;

    el.querySelector("#tcrJumpWaitlist")?.addEventListener("click", () => {
      el.querySelector("#tcrWaitlistBox")?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => el.querySelector("#tcrName")?.focus(), 350);
    });
    el.querySelector("#tcrExploreCourses")?.addEventListener("click", () => onNavigate?.("courses"));
    el.querySelector("#tcrDirectorBtn")?.addEventListener("click", () => onNavigate?.("director"));

    el.querySelector("#tcrForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const name = el.querySelector("#tcrName").value.trim();
      const contact = el.querySelector("#tcrContact").value.trim();
      const subject = el.querySelector("#tcrSubject").value.trim();
      const batch = el.querySelector("#tcrBatch").value;
      if (!name || !contact || !subject) return;

      if (state) {
        if (!Array.isArray(state.waitlist)) state.waitlist = [];
        state.waitlist.push({
          item: `teacher-run:${Date.now()}`,
          name, contact, subject, batch,
          ts: Date.now()
        });
        onSave?.();
      }
      if (window.AtlasFamous?.celebrate) window.AtlasFamous.celebrate(60);
      toast?.(`Thank you, ${name}! Your Teachers' Course Run spot is reserved.`, "success");
      render(el, { state, onSave, onNavigate, toast });
    });
  }

  window.AtlasTeachersRun = { render };
})();
