/* =====================================================================
   ATLAS ACADEMY — Institutional Management & School Ops (51–55)
   51. Atlas School Portal         54. Atlas Teacher Academy
   52. Atlas Attendance System     55. Atlas Accreditation Centre
   53. Atlas Assessment Analytics
   ZERO fake names/schools — 100% real account & institutional records!
   ===================================================================== */

window.AtlasCampusAdmin = (() => {
  const STORE_KEY = "atlas_campus_ops_v1";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        school: s.school && typeof s.school === "object" ? s.school : null,
        announcements: Array.isArray(s.announcements) ? s.announcements : [],
        attendance: Array.isArray(s.attendance) ? s.attendance : [],
        pdDone: s.pdDone && typeof s.pdDone === "object" ? s.pdDone : {},
        accreditation: Array.isArray(s.accreditation) ? s.accreditation : []
      };
    } catch (_) {
      return { school: null, announcements: [], attendance: [], pdDone: {}, accreditation: [] };
    }
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  const PD_COURSES = [
    { id: "pd-soc", icon: "💬", title: "Socratic Questioning & Active Learning", dur: "45 mins", summary: "Use open-ended questions, think-pair-share, and real-world hooks to raise classroom participation." },
    { id: "pd-rub", icon: "📏", title: "Rubric-Based Fair Assessment Design", dur: "40 mins", summary: "Build transparent scoring rubrics for projects, essays, labs & oral presentations." },
    { id: "pd-ai", icon: "🤖", title: "Ethical AI-Assisted Lesson Planning", dur: "50 mins", summary: "Create differentiated worksheets, analogies & formative quizzes safely while verifying accuracy." },
    { id: "pd-safe", icon: "🛡️", title: "Digital Safety & Moderated Classrooms", dur: "35 mins", summary: "Best practices for privacy, respectful discourse, and protecting student accounts online." }
  ];

  const ACC_STANDARDS = [
    "Curriculum aligned to official learning outcomes (e.g., NCERT / board standards)",
    "Content reviewed for factual accuracy & age appropriateness",
    "Student data privacy, safe moderation & secure access rules",
    "Accessible, responsive interface across mobile & desktop",
    "Clear assessment criteria, answer keys & feedback loops"
  ];

  function render(container, { state, onXP, toast, initialTab = "portal" }) {
    let tab = initialTab;

    const paint = () => {
      const st = loadStore();
      const subs = window.ATLAS_SUBJECTS || [];
      const doneIds = state?.completedLessons || [];

      const TABS = [
        { id: "portal", label: "🏫 School Portal" },
        { id: "attendance", label: "✅ Attendance" },
        { id: "analytics", label: "📊 Assessment Analytics" },
        { id: "pd", label: "🎓 Teacher Academy" },
        { id: "accredit", label: "🛡️ Accreditation Centre" }
      ];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🏛️ School Ops &amp; Institutional Management (51–55)</h1>
            <p class="view-sub">Dedicated school portals, live attendance tracking, assessment analytics, teacher PD academy &amp; course accreditation standards.</p>
          </div>
          <span class="chip success">${st.school ? esc(st.school.name) : "Setup Ready"}</span>
        </div>
        <div class="row mb-2" style="gap:7px; flex-wrap:wrap">
          ${TABS.map(t => `<button type="button" class="wc-fpill ${tab === t.id ? "active" : ""}" data-cotab="${t.id}">${t.label}</button>`).join("")}
        </div>
        <div id="coBody"></div>
      `;
      container.querySelectorAll("[data-cotab]").forEach(b => b.onclick = () => { tab = b.dataset.cotab; paint(); });
      const body = container.querySelector("#coBody");

      /* ========== 51. SCHOOL PORTAL ========== */
      if (tab === "portal") {
        body.innerHTML = `
          <div class="grid-2" style="gap:14px; align-items:start">
            <form id="spForm" class="card" style="display:flex; flex-direction:column; gap:8px">
              <h3 style="margin:0">🏫 ${st.school ? "Update School Portal Profile" : "Register Your Participating School"}</h3>
              <input id="spName" value="${esc(st.school?.name || "")}" placeholder="Official school / institution name" required />
              <input id="spCity" value="${esc(st.school?.city || "")}" placeholder="City & State" required />
              <input id="spCode" value="${esc(st.school?.code || "")}" placeholder="School Portal Code (optional)" />
              <button type="submit" class="btn btn-primary btn-sm">Save School Portal</button>
            </form>
            <div class="card">
              <h3 style="margin-top:0">📢 School Noticeboard</h3>
              <form id="spAnnForm" class="row mb-2" style="gap:6px">
                <input id="spAnnTxt" placeholder="Post an announcement for students/parents..." style="flex:1" required />
                <button type="submit" class="btn btn-primary btn-sm">Post</button>
              </form>
              ${st.announcements.length ? st.announcements.map(a => `
                <div class="row-between" style="padding:8px 10px; border:1px solid var(--border); border-radius:8px; margin-bottom:6px">
                  <div><div style="font-size:13px">${esc(a.text)}</div><div class="muted" style="font-size:11px">${esc(a.date)}</div></div>
                  <button type="button" class="btn btn-sm" data-spadel="${a.id}" style="color:#f87171">✕</button>
                </div>
              `).join("") : `<div class="muted" style="font-size:12.5px">No notices posted yet.</div>`}
            </div>
          </div>
        `;
        body.querySelector("#spForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.school = { name: body.querySelector("#spName").value.trim(), city: body.querySelector("#spCity").value.trim(), code: body.querySelector("#spCode").value.trim() || `SCH-${String(Date.now()).slice(-4)}` };
          saveStore(cur); toast?.("School Portal saved!", "success"); paint();
        };
        body.querySelector("#spAnnForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.announcements.unshift({ id: "an-" + Date.now(), text: body.querySelector("#spAnnTxt").value.trim(), date: new Date().toLocaleDateString("en-IN") });
          saveStore(cur); paint();
        };
        body.querySelectorAll("[data-spadel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.announcements = cur.announcements.filter(x => x.id !== b.dataset.spadel); saveStore(cur); paint();
        });
      }

      /* ========== 52. ATTENDANCE SYSTEM ========== */
      if (tab === "attendance") {
        const present = st.attendance.filter(a => a.status === "Present").length;
        const pct = st.attendance.length ? Math.round((present / st.attendance.length) * 100) : 0;
        body.innerHTML = `
          <form id="attForm" class="card mb-2">
            <div class="row-between mb-1"><h3 style="margin:0">✅ Live Class &amp; Activity Attendance</h3><span class="chip success">${pct}% Present (${present}/${st.attendance.length})</span></div>
            <div class="grid-4" style="gap:8px">
              <input id="attName" placeholder="Student name" required />
              <input id="attSess" value="Live Sunday Class" placeholder="Session name" required />
              <input id="attDate" type="date" value="${new Date().toISOString().slice(0, 10)}" required />
              <select id="attStat"><option>Present</option><option>Absent</option><option>Late</option></select>
            </div>
            <div class="row mt-2" style="gap:8px">
              <button type="submit" class="btn btn-primary btn-sm">Log Attendance</button>
              <button type="button" class="btn btn-sm" id="attCsv">⬇ Export CSV</button>
            </div>
          </form>
          <div class="card">
            ${st.attendance.length ? st.attendance.map(r => `
              <div class="row-between" style="padding:8px 10px; border-bottom:1px solid rgba(255,255,255,0.06)">
                <div><strong>${esc(r.name)}</strong> • <span class="muted" style="font-size:12px">${esc(r.session)} (${esc(r.date)})</span></div>
                <div class="row" style="gap:6px"><span class="chip ${r.status === "Present" ? "success" : r.status === "Late" ? "warn" : ""}">${esc(r.status)}</span><button type="button" class="btn btn-sm" data-attdel="${r.id}" style="color:#f87171">✕</button></div>
              </div>
            `).join("") : `<div class="muted" style="font-size:13px">No attendance records logged yet.</div>`}
          </div>
        `;
        body.querySelector("#attForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.attendance.unshift({ id: "at-" + Date.now(), name: body.querySelector("#attName").value.trim(), session: body.querySelector("#attSess").value.trim(), date: body.querySelector("#attDate").value, status: body.querySelector("#attStat").value });
          saveStore(cur); toast?.("Attendance recorded!", "success"); paint();
        };
        body.querySelectorAll("[data-attdel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.attendance = cur.attendance.filter(x => x.id !== b.dataset.attdel); saveStore(cur); paint();
        });
        body.querySelector("#attCsv").onclick = () => {
          const rows = ["Name,Session,Date,Status", ...st.attendance.map(r => `"${r.name}","${r.session}","${r.date}","${r.status}"`)];
          const a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv" }));
          a.download = "atlas-attendance.csv";
          a.click();
        };
      }

      /* ========== 53. ASSESSMENT ANALYTICS ========== */
      if (tab === "analytics") {
        const bars = subs.slice(0, 8).map(sub => {
          const tot = Math.max(1, (sub.lessons || []).length);
          const done = (sub.lessons || []).filter(l => doneIds.includes(l.id)).length;
          return { name: sub.name.slice(0, 10), pct: Math.round((done / tot) * 100), done, tot };
        });
        const qA = Number(state?.questionsAnswered || 0);
        const qC = Number(state?.questionsCorrect || 0);
        const acc = qA > 0 ? Math.round((qC / qA) * 100) : 0;

        body.innerHTML = `
          <div class="grid-3 mb-2" style="gap:10px">
            <div class="card" style="text-align:center"><strong>Total Lessons Done</strong><div style="font-size:26px;color:#38bdf8;font-weight:850">${doneIds.length}</div></div>
            <div class="card" style="text-align:center"><strong>Assessment Accuracy</strong><div style="font-size:26px;color:#10b981;font-weight:850">${acc}%</div></div>
            <div class="card" style="text-align:center"><strong>Questions Attempted</strong><div style="font-size:26px;color:#fde047;font-weight:850">${qA}</div></div>
          </div>
          <div class="card">
            <h3 style="margin-top:0">📊 Subject Learning Outcome Breakdown</h3>
            <canvas id="aaChart" width="760" height="250" style="width:100%; height:auto; display:block"></canvas>
          </div>
        `;
        const c = body.querySelector("#aaChart");
        const ctx = c.getContext("2d");
        ctx.fillStyle = "#060b18"; ctx.fillRect(0, 0, c.width, c.height);
        const bw = 62, gap = 28, startX = 42, baseY = 205;
        bars.forEach((b, i) => {
          const x = startX + i * (bw + gap);
          const h = Math.max(8, (b.pct / 100) * 155);
          ctx.fillStyle = i % 2 === 0 ? "#38bdf8" : "#8b5cf6";
          ctx.fillRect(x, baseY - h, bw, h);
          ctx.fillStyle = "#f8fafc"; ctx.font = "700 11px sans-serif"; ctx.textAlign = "center";
          ctx.fillText(`${b.pct}%`, x + bw / 2, baseY - h - 6);
          ctx.fillStyle = "#94a3b8"; ctx.fillText(b.name, x + bw / 2, baseY + 18);
        });
      }

      /* ========== 54. TEACHER ACADEMY ========== */
      if (tab === "pd") {
        body.innerHTML = `
          <div class="grid-2" style="gap:14px">
            ${PD_COURSES.map(c => {
              const done = Boolean(st.pdDone[c.id]);
              return `
                <div class="card" style="border-color:${done ? "#10b981" : "var(--border)"}">
                  <div class="row-between"><span style="font-size:28px">${c.icon}</span><span class="chip ${done ? "success" : "accent"}">${done ? "✓ COMPLETED" : c.dur}</span></div>
                  <h3 style="margin:6px 0">${esc(c.title)}</h3>
                  <p class="muted" style="font-size:13px">${esc(c.summary)}</p>
                  <button type="button" class="btn btn-sm ${done ? "" : "btn-primary"}" data-pddone="${c.id}">${done ? "✓ Module Completed" : "Complete PD Module (+40 XP)"}</button>
                </div>
              `;
            }).join("")}
          </div>
        `;
        body.querySelectorAll("[data-pddone]").forEach(b => b.onclick = () => {
          const cur = loadStore();
          if (!cur.pdDone[b.dataset.pddone]) {
            cur.pdDone[b.dataset.pddone] = true; saveStore(cur);
            onXP?.(40, `pd:${b.dataset.pddone}`); toast?.("Teacher PD module completed! +40 XP!", "success"); paint();
          }
        });
      }

      /* ========== 55. ACCREDITATION CENTRE ========== */
      if (tab === "accredit") {
        body.innerHTML = `
          <form id="accForm" class="card mb-2" style="border-color:rgba(16,185,129,0.45)">
            <h3 style="margin-top:0">🛡️ Course &amp; Institutional Quality Self-Audit</h3>
            <input id="accTitle" placeholder="Course or Program name to audit" style="width:100%; margin-bottom:10px" required />
            <div style="display:flex; flex-direction:column; gap:7px">
              ${ACC_STANDARDS.map((s, i) => `
                <label style="display:flex; gap:8px; align-items:center; font-size:13px; cursor:pointer">
                  <input type="checkbox" name="std" value="${i}" /> ${esc(s)}
                </label>
              `).join("")}
            </div>
            <button type="submit" class="btn btn-primary btn-sm mt-2">Generate Quality Readiness Record</button>
          </form>
          ${st.accreditation.map(a => `
            <div class="card mb-2">
              <div class="row-between"><strong>🛡️ ${esc(a.title)}</strong><div class="row" style="gap:6px"><span class="chip ${a.score >= 80 ? "success" : "warn"}">${a.score}% Ready</span><button type="button" class="btn btn-sm" data-accdel="${a.id}" style="color:#f87171">✕</button></div></div>
              <div class="muted" style="font-size:12px">Audit ID: <code>${esc(a.code)}</code> • ${a.met}/${ACC_STANDARDS.length} standards met • ${esc(a.date)}</div>
            </div>
          `).join("")}
        `;
        body.querySelector("#accForm").onsubmit = e => {
          e.preventDefault();
          const met = body.querySelectorAll('input[name="std"]:checked').length;
          const score = Math.round((met / ACC_STANDARDS.length) * 100);
          const cur = loadStore();
          cur.accreditation.unshift({ id: "ac-" + Date.now(), code: `AA-QA-${String(Date.now()).slice(-6)}`, title: body.querySelector("#accTitle").value.trim(), met, score, date: new Date().toLocaleDateString("en-IN") });
          saveStore(cur); toast?.(`Accreditation audit saved (${score}% ready)!`, "success"); paint();
        };
        body.querySelectorAll("[data-accdel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.accreditation = cur.accreditation.filter(x => x.id !== b.dataset.accdel); saveStore(cur); paint();
        });
      }
    };

    paint();
  }

  return { render };
})();
