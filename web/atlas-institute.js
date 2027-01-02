/* =====================================================================
   ATLAS ACADEMY — Institutional & Premium Suite (window.AtlasInstitute)
   ZERO invented/fake student names — 100% real account & app data!
   1. Parent Dashboard (progress, completed lessons & upcoming assessments)
   2. Teacher Control Centre (create tests, upload notes, monitor progress)
   3. Smart Progress Reports (automated monthly report + recommendations + Print/PDF)
   4. Atlas Academy Digital Library (e-books, notes, PPTs & NCERT PDFs)
   5. Atlas Live Classroom (live Sunday class + doubt-clearing sessions)
   6. Atlas Certification Centre (issue & verify signed certificates)
   7. Atlas Community (moderated academic discussions & collaborative projects)
   ===================================================================== */

window.AtlasInstitute = (() => {
  const STORE_KEY = "atlas_institute_state_v1";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        tests: Array.isArray(s.tests) ? s.tests : [],
        notes: Array.isArray(s.notes) ? s.notes : [],
        assessments: Array.isArray(s.assessments) ? s.assessments : [],
        doubts: Array.isArray(s.doubts) ? s.doubts : [],
        issuedCerts: Array.isArray(s.issuedCerts) ? s.issuedCerts : [],
        posts: Array.isArray(s.posts) ? s.posts : [],
        libraryBookmarks: Array.isArray(s.libraryBookmarks) ? s.libraryBookmarks : []
      };
    } catch (_) {
      return { tests: [], notes: [], assessments: [], doubts: [], issuedCerts: [], posts: [], libraryBookmarks: [] };
    }
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function nextSundayLabel() {
    const start = new Date(2027, 0, 3, 10, 30, 0); // 3/1/2027 10:30 AM
    const now = new Date();
    const d = new Date(start.getTime());
    while (d.getTime() + 3 * 3600 * 1000 < now.getTime()) d.setDate(d.getDate() + 7);
    return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }

  function makeCertCode(name, course) {
    const seed = `${name}|${course}|${Date.now()}`;
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
    const hex = (h >>> 0).toString(16).toUpperCase().padStart(8, "0");
    return `AA-${hex.slice(0, 4)}-${hex.slice(4, 8)}`;
  }

  function moderateText(text) {
    const blocked = /\b(hate|idiot|stupid|scam|spam|abuse|cheat)\b/i;
    if (blocked.test(String(text || ""))) {
      return { ok: false, reason: "Flagged by Atlas Community moderation filter — please keep discussions respectful and academic." };
    }
    return { ok: true };
  }

  function drawOfficialCertificateCanvas(cert) {
    const c = document.createElement("canvas");
    c.width = 1200; c.height = 820;
    const ctx = c.getContext("2d");

    // Rich royal certificate backdrop
    const g = ctx.createLinearGradient(0, 0, 1200, 820);
    g.addColorStop(0, "#0b1224"); g.addColorStop(0.5, "#111b36"); g.addColorStop(1, "#090f1f");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1200, 820);
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 10; ctx.strokeRect(28, 28, 1144, 764);
    ctx.strokeStyle = "rgba(56,189,248,0.6)"; ctx.lineWidth = 2.5; ctx.strokeRect(46, 46, 1108, 728);

    ctx.textAlign = "center";
    ctx.fillStyle = "#fde047"; ctx.font = "800 22px 'Segoe UI', sans-serif";
    ctx.fillText("ATLAS ACADEMY", 600, 120);
    ctx.fillStyle = "#94a3b8"; ctx.font = "600 14px 'Segoe UI', sans-serif";
    ctx.fillText("EDUCATION SHOULD BE A RIGHT, NOT A LUXURY", 600, 148);

    ctx.fillStyle = "#ffffff"; ctx.font = "800 46px Georgia, serif";
    ctx.fillText("Certificate of Completion", 600, 240);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "500 20px 'Segoe UI', sans-serif";
    ctx.fillText("This officially certifies that", 600, 305);

    ctx.fillStyle = "#67e8f9"; ctx.font = "800 44px Georgia, serif";
    ctx.fillText(cert.studentName, 600, 372);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "500 20px 'Segoe UI', sans-serif";
    ctx.fillText("has successfully completed the course / program", 600, 428);

    ctx.fillStyle = "#fde047"; ctx.font = "700 30px 'Segoe UI', sans-serif";
    ctx.fillText(cert.courseTitle, 600, 480);

    ctx.fillStyle = "#94a3b8"; ctx.font = "600 15px Consolas, monospace";
    ctx.fillText(`Certificate ID: ${cert.code}  •  Issued: ${cert.issuedDate}`, 600, 535);

    // EXACT REQUIRED SIGNATURES:
    // Left = ONLY Kaaji / HEAD AI TEACHER
    ctx.fillStyle = "#38bdf8"; ctx.font = "italic 800 30px Georgia, serif";
    ctx.fillText("Kaaji", 290, 646);
    ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(155, 660); ctx.lineTo(425, 660); ctx.stroke();
    ctx.fillStyle = "#f8fafc"; ctx.font = "800 15px 'Segoe UI', sans-serif";
    ctx.fillText("Kaaji", 290, 686);
    ctx.fillStyle = "#94a3b8"; ctx.font = "600 12px 'Segoe UI', sans-serif";
    ctx.fillText("HEAD AI TEACHER", 290, 708);

    // Right = Calligraphic e-signature + MANVIK TALUKDAR / HEAD OF SIT INSTITUTE / WORLD OF MANVIK PUBLISHING COMPANY & CO.
    ctx.fillStyle = "#fde047"; ctx.font = "italic 700 34px Georgia, serif";
    ctx.fillText("Manvik Talukdar", 890, 646);
    ctx.beginPath(); ctx.moveTo(735, 660); ctx.lineTo(1045, 660); ctx.stroke();
    ctx.fillStyle = "#f8fafc"; ctx.font = "800 15px 'Segoe UI', sans-serif";
    ctx.fillText("MANVIK TALUKDAR", 890, 686);
    ctx.fillStyle = "#94a3b8"; ctx.font = "600 11.5px 'Segoe UI', sans-serif";
    ctx.fillText("HEAD OF SIT INSTITUTE", 890, 706);
    ctx.fillText("WORLD OF MANVIK PUBLISHING COMPANY & CO.", 890, 725);

    return c;
  }

  function render(container, { state, onSave, onNavigate, onXP, openModal, toast, initialTab = "parent" }) {
    let tab = initialTab;
    let libFilter = "All";
    let libQuery = "";
    let commCat = "All";
    let activeTestId = null;
    let verifyResult = null;

    const getStore = () => loadStore();

    const paint = () => {
      const st = getStore();
      const sess = window.AtlasAuth?.getSession?.();
      const meName = String(sess?.name || state?.studentName || "").trim() || "Atlas Scholar";
      const subs = window.ATLAS_SUBJECTS || [];
      const doneIds = state?.completedLessons || [];
      const totalLessons = subs.reduce((a, s) => a + (s.lessons?.length || 0), 0) || 1;
      const pctAll = Math.round((doneIds.length / totalLessons) * 100);
      const qAns = Number(state?.questionsAnswered || 0);
      const qCor = Number(state?.questionsCorrect || 0);
      const acc = qAns > 0 ? Math.round((qCor / qAns) * 100) : 0;

      const TABS = [
        { id: "parent", label: "👨‍👩‍👧 Parent Dashboard" },
        { id: "teacher", label: "🧑‍🏫 Teacher Control Centre" },
        { id: "reports", label: "📈 Smart Progress Reports" },
        { id: "library", label: "📚 Digital Library" },
        { id: "classroom", label: "🎥 Live Classroom" },
        { id: "certs", label: "📜 Certification Centre" },
        { id: "community", label: "💬 Community" }
      ];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🏛️ Atlas Institutional Suite</h1>
            <p class="view-sub">Parent insights, Teacher controls, Smart Monthly Reports, Digital Library, Live Classroom, Verifiable Certificates &amp; Moderated Community.</p>
          </div>
          <div class="row" style="gap:8px; flex-wrap:wrap">
            <span class="chip success">${sess?.name ? `✓ ${esc(sess.name)}` : "Local Profile"}</span>
            <span class="chip accent">${pctAll}% Curriculum</span>
          </div>
        </div>

        <div class="row mb-2" style="gap:7px; flex-wrap:wrap">
          ${TABS.map(t => `<button type="button" class="wc-fpill ${tab === t.id ? "active" : ""}" data-itab="${t.id}">${t.label}</button>`).join("")}
        </div>
        <div id="instBody"></div>
      `;

      container.querySelectorAll("[data-itab]").forEach(b => b.onclick = () => { tab = b.dataset.itab; activeTestId = null; paint(); });
      const body = container.querySelector("#instBody");

      /* ========== 1. PARENT DASHBOARD ========== */
      if (tab === "parent") {
        const subRows = subs.slice(0, 12).map(sub => {
          const done = (sub.lessons || []).filter(l => doneIds.includes(l.id)).length;
          const tot = Math.max(1, (sub.lessons || []).length);
          return { name: sub.name, icon: sub.icon || "📘", done, tot, pct: Math.round((done / tot) * 100) };
        });

        body.innerHTML = `
          <div class="grid-4 mb-2" style="gap:12px">
            <div class="card" style="text-align:center"><div style="font-size:26px;font-weight:850;color:#38bdf8">${doneIds.length} / ${totalLessons}</div><div class="muted" style="font-size:12px">Lessons Completed</div></div>
            <div class="card" style="text-align:center"><div style="font-size:26px;font-weight:850;color:#10b981">${acc}%</div><div class="muted" style="font-size:12px">Quiz Accuracy (${qCor}/${qAns})</div></div>
            <div class="card" style="text-align:center"><div style="font-size:26px;font-weight:850;color:#fde047">${Number(state?.xp || 0).toLocaleString()}</div><div class="muted" style="font-size:12px">Total XP Earned</div></div>
            <div class="card" style="text-align:center"><div style="font-size:26px;font-weight:850;color:#fb7185">🔥 ${Number(state?.streak || 1)}d</div><div class="muted" style="font-size:12px">Study Streak</div></div>
          </div>

          <div class="grid-2" style="gap:14px; align-items:start">
            <div class="card">
              <h3 style="margin-top:0">📊 Subject Completion Overview (${esc(meName)})</h3>
              <div style="display:flex; flex-direction:column; gap:10px; max-height:360px; overflow-y:auto">
                ${subRows.map(r => `
                  <div>
                    <div class="row-between" style="font-size:13px; margin-bottom:4px">
                      <span>${r.icon} <strong>${esc(r.name)}</strong></span>
                      <span class="muted">${r.done}/${r.tot} (${r.pct}%)</span>
                    </div>
                    <div style="height:7px; background:rgba(255,255,255,0.1); border-radius:99px; overflow:hidden">
                      <div style="height:100%; width:${r.pct}%; background:linear-gradient(90deg,#38bdf8,#10b981)"></div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="card">
              <div class="row-between mb-1">
                <h3 style="margin:0">🗓 Upcoming Assessments</h3>
                <button type="button" class="btn btn-sm" id="parGoRep">Open Report →</button>
              </div>
              <form id="parAssForm" class="row mb-2" style="gap:6px; flex-wrap:wrap">
                <input id="parAssTitle" placeholder="Assessment title (e.g., Maths Unit Test)" style="flex:1; min-width:160px" required />
                <input id="parAssDate" type="date" required />
                <button type="submit" class="btn btn-sm btn-primary">+ Add</button>
              </form>
              <div style="display:flex; flex-direction:column; gap:8px">
                <div style="padding:10px; border:1px solid rgba(56,189,248,0.35); border-radius:9px">
                  <strong>🎥 Live Sunday Masterclass Check-In</strong>
                  <div class="muted" style="font-size:12px">${nextSundayLabel()} • 10:30 AM – 13:30 PM</div>
                </div>
                ${st.assessments.map(a => `
                  <div class="row-between" style="padding:10px; border:1px solid var(--border); border-radius:9px">
                    <div><strong>📝 ${esc(a.title)}</strong><div class="muted" style="font-size:12px">Due: ${esc(a.date)}</div></div>
                    <button type="button" class="btn btn-sm" data-assdel="${a.id}" style="color:#f87171">✕</button>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `;
        body.querySelector("#parGoRep").onclick = () => { tab = "reports"; paint(); };
        body.querySelector("#parAssForm").onsubmit = e => {
          e.preventDefault();
          const cur = getStore();
          cur.assessments.push({ id: "as-" + Date.now(), title: body.querySelector("#parAssTitle").value.trim(), date: body.querySelector("#parAssDate").value });
          saveStore(cur);
          toast?.("Assessment added to Parent Dashboard!", "success");
          paint();
        };
        body.querySelectorAll("[data-assdel]").forEach(b => b.onclick = () => {
          const cur = getStore();
          cur.assessments = cur.assessments.filter(x => x.id !== b.dataset.assdel);
          saveStore(cur);
          paint();
        });
      }

      /* ========== 2. TEACHER CONTROL CENTRE ========== */
      if (tab === "teacher") {
        const activeTest = activeTestId ? st.tests.find(t => t.id === activeTestId) : null;
        body.innerHTML = `
          <div class="card mb-2" style="background:linear-gradient(125deg,rgba(99,102,241,0.16),rgba(6,182,212,0.10)); border-color:rgba(99,102,241,0.42)">
            <div class="row-between" style="flex-wrap:wrap; gap:10px">
              <div>
                <h3 style="margin:0">🧑‍🏫 Teacher Control Centre</h3>
                <p class="muted" style="margin:4px 0 0; font-size:13px">Create custom tests, share study notes &amp; monitor real learner progress. Need the multi-teacher D1 course publisher?</p>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="tcOpenD1">Open Teachers' Course Run (Cloudflare D1) →</button>
            </div>
          </div>

          ${activeTest ? `
            <div class="card mb-2" style="border-color:rgba(16,185,129,0.55)">
              <div class="row-between mb-1">
                <h3 style="margin:0">⚡ Taking Test: ${esc(activeTest.title)}</h3>
                <button type="button" class="btn btn-sm" id="tcCloseTest">Close</button>
              </div>
              <p style="font-size:15.5px">${esc(activeTest.question)}</p>
              <div style="display:flex; flex-direction:column; gap:8px">
                ${activeTest.opts.map((o, i) => `<button type="button" class="quiz-opt" data-tcans="${i}"><span class="opt-letter">${String.fromCharCode(65 + i)}</span><span>${esc(o)}</span></button>`).join("")}
              </div>
              <div id="tcTestFb" class="mt-2"></div>
            </div>
          ` : ""}

          <div class="grid-2" style="gap:14px; align-items:start">
            <div class="card">
              <h3 style="margin-top:0">📝 Create Custom Test Question</h3>
              <form id="tcTestForm" style="display:flex; flex-direction:column; gap:8px">
                <input id="tcTTitle" placeholder="Test title (e.g., Physics Ch-2 Quiz)" required />
                <input id="tcTQ" placeholder="Question prompt" required />
                <input id="tcTO1" placeholder="Option A" required />
                <input id="tcTO2" placeholder="Option B" required />
                <input id="tcTO3" placeholder="Option C" required />
                <input id="tcTO4" placeholder="Option D" required />
                <select id="tcTAns">
                  <option value="0">Correct: Option A</option>
                  <option value="1">Correct: Option B</option>
                  <option value="2">Correct: Option C</option>
                  <option value="3">Correct: Option D</option>
                </select>
                <button type="submit" class="btn btn-primary btn-sm">Publish Test Question</button>
              </form>
              <div class="mt-2" style="display:flex; flex-direction:column; gap:6px">
                ${st.tests.map(t => `
                  <div class="row-between" style="padding:8px 10px; border:1px solid var(--border); border-radius:8px">
                    <strong style="font-size:12.5px">${esc(t.title)}</strong>
                    <div class="row" style="gap:5px">
                      <button type="button" class="btn btn-sm btn-primary" data-tcplay="${t.id}">Play</button>
                      <button type="button" class="btn btn-sm" data-tcdel="${t.id}" style="color:#f87171">✕</button>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="card">
              <h3 style="margin-top:0">📎 Upload Study Notes &amp; Resources</h3>
              <form id="tcNoteForm" style="display:flex; flex-direction:column; gap:8px">
                <input id="tcNTitle" placeholder="Note / Resource title" required />
                <input id="tcNSub" placeholder="Subject / Class (e.g., Class 9 Science)" required />
                <textarea id="tcNBody" rows="3" placeholder="Key notes summary or paste a safe Google Drive / PDF link..." required></textarea>
                <button type="submit" class="btn btn-primary btn-sm">Save Note to Digital Library</button>
              </form>
              <div class="mt-2" style="display:flex; flex-direction:column; gap:6px">
                ${st.notes.map(n => `
                  <div class="row-between" style="padding:8px 10px; border:1px solid var(--border); border-radius:8px">
                    <div><strong style="font-size:12.5px">${esc(n.title)}</strong><div class="muted" style="font-size:11px">${esc(n.subject)}</div></div>
                    <button type="button" class="btn btn-sm" data-tcndel="${n.id}" style="color:#f87171">✕</button>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `;
        body.querySelector("#tcOpenD1").onclick = () => onNavigate?.("teachers");
        body.querySelector("#tcCloseTest")?.addEventListener("click", () => { activeTestId = null; paint(); });
        body.querySelectorAll("[data-tcplay]").forEach(b => b.onclick = () => { activeTestId = b.dataset.tcplay; paint(); });
        body.querySelectorAll("[data-tcdel]").forEach(b => b.onclick = () => {
          const cur = getStore(); cur.tests = cur.tests.filter(x => x.id !== b.dataset.tcdel); saveStore(cur); paint();
        });
        body.querySelectorAll("[data-tcndel]").forEach(b => b.onclick = () => {
          const cur = getStore(); cur.notes = cur.notes.filter(x => x.id !== b.dataset.tcndel); saveStore(cur); paint();
        });
        body.querySelectorAll("[data-tcans]").forEach(b => b.onclick = () => {
          const picked = Number(b.dataset.tcans);
          const ok = picked === activeTest.ans;
          body.querySelectorAll("[data-tcans]").forEach((x, i) => {
            x.disabled = true;
            if (i === activeTest.ans) x.classList.add("correct");
            else if (i === picked) x.classList.add("wrong");
          });
          body.querySelector("#tcTestFb").innerHTML = `<div class="quiz-explain"><strong>${ok ? "Correct! +20 XP 🎉" : "Not quite — correct answer highlighted above."}</strong></div>`;
          if (ok) onXP?.(20, `tctest:${activeTest.id}`);
        });
        body.querySelector("#tcTestForm").onsubmit = e => {
          e.preventDefault();
          const cur = getStore();
          cur.tests.unshift({
            id: "tt-" + Date.now(),
            title: body.querySelector("#tcTTitle").value.trim(),
            question: body.querySelector("#tcTQ").value.trim(),
            opts: [body.querySelector("#tcTO1").value.trim(), body.querySelector("#tcTO2").value.trim(), body.querySelector("#tcTO3").value.trim(), body.querySelector("#tcTO4").value.trim()],
            ans: Number(body.querySelector("#tcTAns").value)
          });
          saveStore(cur);
          toast?.("Custom test created!", "success");
          paint();
        };
        body.querySelector("#tcNoteForm").onsubmit = e => {
          e.preventDefault();
          const cur = getStore();
          cur.notes.unshift({
            id: "tn-" + Date.now(),
            title: body.querySelector("#tcNTitle").value.trim(),
            subject: body.querySelector("#tcNSub").value.trim(),
            body: body.querySelector("#tcNBody").value.trim(),
            createdAt: new Date().toLocaleDateString("en-IN")
          });
          saveStore(cur);
          toast?.("Study note saved to Digital Library!", "success");
          paint();
        };
      }

      /* ========== 3. SMART PROGRESS REPORTS ========== */
      if (tab === "reports") {
        const month = new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" });
        const strengths = subs.filter(s => (s.lessons || []).some(l => doneIds.includes(l.id))).map(s => s.name).slice(0, 4);
        const untouched = subs.filter(s => !(s.lessons || []).some(l => doneIds.includes(l.id))).map(s => s.name).slice(0, 4);
        const recs = [];
        if (doneIds.length < 5) recs.push("Complete 3 more core lessons this week to build foundational momentum.");
        if (acc < 75) recs.push("Practice Daily Brain Challenges & Quiz Arena to lift accuracy above 80%.");
        if (Number(state?.streak || 1) < 5) recs.push("Aim for a 5-day consistent streak using the 25-minute Focus Timer.");
        if (untouched.length) recs.push(`Explore a new subject next: ${untouched.slice(0, 2).join(" or ")}.`);
        if (!recs.length) recs.push("Outstanding consistency! Try the Olympiad Mock Exam or submit a Science Fair project.");

        const reportText = [
          `ATLAS ACADEMY — SMART MONTHLY PROGRESS REPORT (${month})`,
          `Student: ${meName}`,
          `Lessons Completed: ${doneIds.length} / ${totalLessons} (${pctAll}%)`,
          `Quiz Accuracy: ${acc}% (${qCor}/${qAns})`,
          `Total XP: ${Number(state?.xp || 0)} | Study Streak: ${Number(state?.streak || 1)} days`,
          `Active Subjects: ${strengths.length ? strengths.join(", ") : "Getting started"}`,
          `Recommendations:\n` + recs.map((r, i) => `${i + 1}. ${r}`).join("\n")
        ].join("\n");

        body.innerHTML = `
          <div class="card" style="border-color:rgba(56,189,248,0.45)">
            <div class="row-between mb-2" style="flex-wrap:wrap; gap:10px">
              <div>
                <span class="chip primary">AUTO-GENERATED • ${month.toUpperCase()}</span>
                <h2 style="margin:6px 0 2px">${esc(meName)} — Monthly Report</h2>
                <div class="muted" style="font-size:12.5px">Calculated live from your verified Atlas Academy learning data.</div>
              </div>
              <div class="row" style="gap:8px">
                <button type="button" class="btn btn-sm" id="repDownload">⬇ Download .TXT</button>
                <button type="button" class="btn btn-sm btn-primary" id="repPrint">🖨 Print / PDF</button>
              </div>
            </div>
            <div class="grid-3 mb-2" style="gap:10px">
              <div class="card" style="padding:12px"><strong>Curriculum Progress</strong><div style="font-size:24px;font-weight:850;color:#38bdf8">${pctAll}%</div></div>
              <div class="card" style="padding:12px"><strong>Quiz Accuracy</strong><div style="font-size:24px;font-weight:850;color:#10b981">${acc}%</div></div>
              <div class="card" style="padding:12px"><strong>Momentum Grade</strong><div style="font-size:24px;font-weight:850;color:#fde047">${pctAll >= 50 ? "A+" : pctAll >= 20 ? "A" : Number(state?.xp || 0) >= 100 ? "B+" : "Starter"}</div></div>
            </div>
            <div class="grid-2" style="gap:14px">
              <div>
                <h4 style="margin-top:0">✅ Strengths &amp; Active Subjects</h4>
                <p class="muted" style="font-size:13px">${strengths.length ? strengths.map(esc).join(", ") : "Start your first lesson to populate subject strengths."}</p>
              </div>
              <div>
                <h4 style="margin-top:0">🎯 Smart Recommendations</h4>
                <ul style="margin:0; padding-left:18px; font-size:13px; line-height:1.65">
                  ${recs.map(r => `<li>${esc(r)}</li>`).join("")}
                </ul>
              </div>
            </div>
          </div>
        `;
        body.querySelector("#repPrint").onclick = () => window.print();
        body.querySelector("#repDownload").onclick = () => {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([reportText], { type: "text/plain" }));
          a.download = `atlas-report-${month.replace(/\s+/g, "-").toLowerCase()}.txt`;
          a.click();
        };
      }

      /* ========== 4. ATLAS ACADEMY DIGITAL LIBRARY ========== */
      if (tab === "library") {
        const resources = [
          { cat: "NCERT E-Books", icon: "📗", title: "NCERT Official Textbooks (Class 6–10 Maths & Science)", meta: "ncert.nic.in • 127 mapped chapters", go: "ncert" },
          { cat: "PPT & Slides", icon: "📊", title: "Notes-Ready PowerPoint (.PPTX) Slide Decks", meta: `${totalLessons} downloadable decks`, go: "ppt" },
          { cat: "Reference", icon: "📐", title: "Formula Vault & Science Glossary", meta: "Quick exam revision sheets", go: "reference" },
          { cat: "Subjects", icon: "📚", title: `All ${subs.length} Core Subject Guides`, meta: `${totalLessons} structured lessons`, go: "library" },
          { cat: "Exam Prep", icon: "⚡", title: "JEE & NEET Standalone Pro Model Libraries", meta: "24+24 exclusive models & sims", go: "jee" },
          ...st.notes.map(n => ({ cat: "Teacher Notes", icon: "📝", title: n.title, meta: `${n.subject} • Added ${n.createdAt}`, noteBody: n.body })),
          ...st.libraryBookmarks.map(b => ({ cat: "Bookmarks", icon: "🔖", title: b.title, meta: b.url, url: b.url }))
        ];
        const cats = ["All", "NCERT E-Books", "PPT & Slides", "Reference", "Teacher Notes", "Bookmarks"];
        const filtered = resources.filter(r => (libFilter === "All" || r.cat === libFilter) && (!libQuery.trim() || r.title.toLowerCase().includes(libQuery.toLowerCase())));

        body.innerHTML = `
          <div class="card mb-2">
            <div class="row-between" style="flex-wrap:wrap; gap:8px">
              <input id="libQ" type="search" value="${esc(libQuery)}" placeholder="Search e-books, notes, PPTs, NCERT PDFs..." style="flex:1; min-width:220px; padding:6px 10px" />
              <div class="row" style="gap:6px; flex-wrap:wrap">${cats.map(c => `<button type="button" class="wc-fpill ${libFilter === c ? "active" : ""}" data-libc="${c}">${c}</button>`).join("")}</div>
            </div>
          </div>
          <div class="grid-2" style="gap:12px">
            ${filtered.map((r, i) => `
              <div class="card" style="display:flex; flex-direction:column; gap:6px">
                <div class="row-between">
                  <span style="font-size:24px">${r.icon}</span>
                  <span class="chip accent">${esc(r.cat)}</span>
                </div>
                <strong>${esc(r.title)}</strong>
                <div class="muted" style="font-size:12px">${esc(r.meta)}</div>
                ${r.go ? `<button type="button" class="btn btn-sm btn-primary mt-1" data-libgo="${r.go}">Open Resource →</button>`
                  : r.noteBody ? `<button type="button" class="btn btn-sm mt-1" data-libnote="${i}">Read Note</button>`
                  : `<a class="btn btn-sm btn-primary mt-1" href="${esc(r.url)}" target="_blank" rel="noopener">Open Link ↗</a>`}
              </div>
            `).join("")}
          </div>
        `;
        body.querySelector("#libQ").oninput = e => { libQuery = e.target.value; paint(); body.querySelector("#libQ")?.focus(); };
        body.querySelectorAll("[data-libc]").forEach(b => b.onclick = () => { libFilter = b.dataset.libc; paint(); });
        body.querySelectorAll("[data-libgo]").forEach(b => b.onclick = () => onNavigate?.(b.dataset.libgo));
        body.querySelectorAll("[data-libnote]").forEach(b => b.onclick = () => {
          const item = filtered[Number(b.dataset.libnote)];
          if (item) openModal?.(item.title, `<p style="white-space:pre-wrap">${esc(item.noteBody)}</p>`);
        });
      }

      /* ========== 5. ATLAS LIVE CLASSROOM ========== */
      if (tab === "classroom") {
        body.innerHTML = `
          <div class="card mb-2" style="background:linear-gradient(125deg,rgba(244,63,94,0.16),rgba(99,102,241,0.16)); border-color:rgba(244,63,94,0.45)">
            <div class="row-between" style="flex-wrap:wrap; gap:12px">
              <div>
                <span class="chip warn">🔴 WEEKLY LIVE COHORT</span>
                <h2 style="margin:6px 0 4px">Full-Stack Web &amp; AI Engineering Masterclass</h2>
                <div class="muted" style="font-size:13px">Next Session: <strong>${nextSundayLabel()}</strong> • <strong>10:30 AM – 13:30 PM</strong> (repeats every Sunday)</div>
                <div class="muted" style="font-size:12.5px; margin-top:4px">Zoom Meeting ID: <strong>882 8911 9638</strong> • Fresh passcode &amp; link emailed every Saturday via Gmail.</div>
              </div>
              <button type="button" class="btn btn-primary" id="clsOpenCourses">View Cohort &amp; Join →</button>
            </div>
          </div>

          <div class="card">
            <h3 style="margin-top:0">🙋 Ask a Doubt for the Next Live Clearing Session</h3>
            <form id="clsDoubtForm" class="row mb-2" style="gap:8px; flex-wrap:wrap">
              <input id="clsDoubtInp" placeholder="Type your question (e.g., How does Newton's 3rd law work on rockets?)" style="flex:1; min-width:240px" required />
              <button type="submit" class="btn btn-primary btn-sm">Queue Doubt</button>
            </form>
            ${st.doubts.length ? st.doubts.map(d => `
              <div class="row-between" style="padding:10px 12px; border:1px solid var(--border); border-radius:8px; margin-bottom:6px">
                <div><strong>${esc(d.q)}</strong><div class="muted" style="font-size:11.5px">Asked by ${esc(d.by)} • ${esc(d.at)}</div></div>
                <button type="button" class="btn btn-sm" data-ddel="${d.id}" style="color:#f87171">✕</button>
              </div>
            `).join("") : `<div class="muted" style="font-size:13px">No doubts queued yet — submit a question for your next live session!</div>`}
          </div>
        `;
        body.querySelector("#clsOpenCourses").onclick = () => onNavigate?.("courses");
        body.querySelector("#clsDoubtForm").onsubmit = e => {
          e.preventDefault();
          const cur = getStore();
          cur.doubts.unshift({ id: "db-" + Date.now(), q: body.querySelector("#clsDoubtInp").value.trim(), by: meName, at: new Date().toLocaleDateString("en-IN") });
          saveStore(cur);
          toast?.("Doubt queued for live clearing!", "success");
          paint();
        };
        body.querySelectorAll("[data-ddel]").forEach(b => b.onclick = () => {
          const cur = getStore(); cur.doubts = cur.doubts.filter(x => x.id !== b.dataset.ddel); saveStore(cur); paint();
        });
      }

      /* ========== 6. ATLAS CERTIFICATION CENTRE ========== */
      if (tab === "certs") {
        const completedSubs = subs.filter(sub => (sub.lessons || []).length && (sub.lessons || []).every(l => doneIds.includes(l.id)));

        body.innerHTML = `
          <div class="grid-2" style="gap:14px; align-items:start">
            <div class="card">
              <h3 style="margin-top:0">📜 Issue Verifiable Certificate</h3>
              <p class="muted" style="font-size:12.5px">Signed by <strong>Kaaji</strong> (HEAD AI TEACHER) &amp; <strong>MANVIK TALUKDAR</strong> (HEAD OF SIT INSTITUTE, WORLD OF MANVIK PUBLISHING COMPANY &amp; CO.).</p>
              <form id="certIssueForm" style="display:flex; flex-direction:column; gap:8px">
                <input id="certStuName" value="${esc(meName)}" placeholder="Recipient full name" required />
                <input id="certCourse" value="${completedSubs[0]?.name || ""}" placeholder="Completed course / subject name" required />
                <button type="submit" class="btn btn-primary btn-sm">🎓 Generate &amp; Download Certificate (PNG)</button>
              </form>
              <div class="mt-2">
                <h4 style="margin:8px 0">Issued Certificates (${st.issuedCerts.length})</h4>
                ${st.issuedCerts.length ? st.issuedCerts.map(c => `
                  <div class="row-between" style="padding:8px 10px; border:1px solid var(--border); border-radius:8px; margin-bottom:6px">
                    <div>
                      <strong style="font-size:12.5px">${esc(c.courseTitle)}</strong>
                      <div class="muted" style="font-size:11px">${esc(c.studentName)} • <code>${esc(c.code)}</code></div>
                    </div>
                    <button type="button" class="btn btn-sm" data-certdl="${c.code}">⬇ PNG</button>
                  </div>
                `).join("") : `<div class="muted" style="font-size:12.5px">No certificates issued yet on this device.</div>`}
              </div>
            </div>

            <div class="card">
              <h3 style="margin-top:0">🔍 Verify Certificate ID</h3>
              <form id="certVerifyForm" class="row mb-2" style="gap:8px">
                <input id="certVerifyCode" placeholder="Enter ID (e.g., AA-1A2B-3C4D)" style="flex:1" required />
                <button type="submit" class="btn btn-primary btn-sm">Verify</button>
              </form>
              ${verifyResult === null ? `<div class="muted" style="font-size:12.5px">Enter an Atlas Academy Certificate ID to confirm its authenticity on this device.</div>`
                : verifyResult ? `<div class="card" style="border-color:#10b981; background:rgba(16,185,129,0.1)"><strong>✅ VERIFIED CERTIFICATE</strong><div>Holder: ${esc(verifyResult.studentName)}</div><div>Course: ${esc(verifyResult.courseTitle)}</div><div class="muted" style="font-size:12px">ID: <code>${esc(verifyResult.code)}</code> • Issued ${esc(verifyResult.issuedDate)}</div></div>`
                : `<div class="card" style="border-color:#f87171; background:rgba(248,113,113,0.1)"><strong>✕ Not Found</strong><div class="muted" style="font-size:12px">No matching certificate ID found in local registry.</div></div>`}
            </div>
          </div>
        `;
        body.querySelector("#certIssueForm").onsubmit = e => {
          e.preventDefault();
          const studentName = body.querySelector("#certStuName").value.trim();
          const courseTitle = body.querySelector("#certCourse").value.trim();
          const cert = { code: makeCertCode(studentName, courseTitle), studentName, courseTitle, issuedDate: new Date().toLocaleDateString("en-IN") };
          const cur = getStore();
          cur.issuedCerts.unshift(cert);
          saveStore(cur);
          const canvas = drawOfficialCertificateCanvas(cert);
          const a = document.createElement("a");
          a.href = canvas.toDataURL("image/png");
          a.download = `atlas-certificate-${cert.code}.png`;
          a.click();
          toast?.(`Certificate ${cert.code} issued & downloaded! 📜`, "success");
          paint();
        };
        body.querySelectorAll("[data-certdl]").forEach(b => b.onclick = () => {
          const hit = st.issuedCerts.find(x => x.code === b.dataset.certdl);
          if (!hit) return;
          const a = document.createElement("a");
          a.href = drawOfficialCertificateCanvas(hit).toDataURL("image/png");
          a.download = `atlas-certificate-${hit.code}.png`;
          a.click();
        });
        body.querySelector("#certVerifyForm").onsubmit = e => {
          e.preventDefault();
          const code = body.querySelector("#certVerifyCode").value.trim().toUpperCase();
          verifyResult = st.issuedCerts.find(x => x.code === code) || false;
          paint();
        };
      }

      /* ========== 7. ATLAS COMMUNITY (Moderated, Zero Fake Posts!) ========== */
      if (tab === "community") {
        const cats = ["All", "Study Help", "Projects", "Exam Prep", "Ideas"];
        const list = commCat === "All" ? st.posts : st.posts.filter(p => p.cat === commCat);

        body.innerHTML = `
          <div class="card mb-2">
            <h3 style="margin-top:0">💬 Moderated Academic Community</h3>
            <p class="muted" style="font-size:12.5px; margin-top:-4px">Respectful peer discussions &amp; collaborative projects — zero spam, automated moderation active, zero placeholder posts.</p>
            <form id="comForm" style="display:flex; flex-direction:column; gap:8px">
              <div class="row" style="gap:8px; flex-wrap:wrap">
                <input id="comTitle" placeholder="Discussion or project title" style="flex:2; min-width:200px" required />
                <select id="comCat">${cats.slice(1).map(c => `<option value="${c}">${c}</option>`).join("")}</select>
              </div>
              <textarea id="comBody" rows="2" placeholder="Share your question, study tip, or collaboration invite..." required></textarea>
              <button type="submit" class="btn btn-primary btn-sm" style="align-self:flex-start">Post to Community</button>
            </form>
          </div>

          <div class="row mb-2" style="gap:6px; flex-wrap:wrap">
            ${cats.map(c => `<button type="button" class="wc-fpill ${commCat === c ? "active" : ""}" data-comc="${c}">${c}</button>`).join("")}
          </div>

          ${list.length ? list.map(p => `
            <div class="card mb-2">
              <div class="row-between">
                <span class="chip accent">${esc(p.cat)}</span>
                <button type="button" class="btn btn-sm" data-comdel="${p.id}" style="color:#f87171">Remove</button>
              </div>
              <h4 style="margin:6px 0 4px">${esc(p.title)}</h4>
              <div class="muted" style="font-size:11.5px; margin-bottom:6px">Posted by <strong>${esc(p.author)}</strong> • ${esc(p.at)}</div>
              <p style="margin:0 0 8px; font-size:13.5px">${esc(p.body)}</p>
              ${(p.replies || []).map(r => `<div style="padding:7px 10px; border-left:2px solid #38bdf8; background:rgba(255,255,255,0.04); margin:4px 0; font-size:12.5px"><strong>${esc(r.author)}:</strong> ${esc(r.text)}</div>`).join("")}
              <form data-comrep="${p.id}" class="row mt-1" style="gap:6px">
                <input name="reply" placeholder="Write a helpful reply..." style="flex:1; padding:5px 9px; font-size:12.5px" required />
                <button type="submit" class="btn btn-sm btn-primary">Reply</button>
              </form>
            </div>
          `).join("") : `<div class="card" style="padding:26px; text-align:center"><div style="font-size:32px">💬</div><h3 style="margin:6px 0">Start the first academic discussion!</h3><p class="muted" style="font-size:13px">All posts here come from real students &amp; teachers.</p></div>`}
        `;
        body.querySelectorAll("[data-comc]").forEach(b => b.onclick = () => { commCat = b.dataset.comc; paint(); });
        body.querySelector("#comForm").onsubmit = e => {
          e.preventDefault();
          const title = body.querySelector("#comTitle").value.trim();
          const text = body.querySelector("#comBody").value.trim();
          const mod = moderateText(title + " " + text);
          if (!mod.ok) return toast?.(mod.reason, "warn");
          const cur = getStore();
          cur.posts.unshift({ id: "cp-" + Date.now(), title, body: text, cat: body.querySelector("#comCat").value, author: meName, at: new Date().toLocaleDateString("en-IN"), replies: [] });
          saveStore(cur);
          toast?.("Posted to Atlas Community!", "success");
          paint();
        };
        body.querySelectorAll("[data-comdel]").forEach(b => b.onclick = () => {
          const cur = getStore(); cur.posts = cur.posts.filter(x => x.id !== b.dataset.comdel); saveStore(cur); paint();
        });
        body.querySelectorAll("[data-comrep]").forEach(f => f.onsubmit = e => {
          e.preventDefault();
          const text = f.reply.value.trim();
          const mod = moderateText(text);
          if (!mod.ok) return toast?.(mod.reason, "warn");
          const cur = getStore();
          const post = cur.posts.find(x => x.id === f.dataset.comrep);
          if (post) {
            post.replies = post.replies || [];
            post.replies.push({ author: meName, text });
            saveStore(cur);
            paint();
          }
        });
      }
    };

    paint();
  }

  return { render };
})();
