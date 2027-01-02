/* =====================================================================
   ATLAS ACADEMY — Atlas Intelligence Suite (window.AtlasIntelligence)
   29. Atlas Learning Twin (evolving AI profile + strength radar + goals)
   30. Atlas Exam Generator (custom papers, difficulty, marking scheme & key)
   31. Atlas Knowledge Graph (interactive animated concept connection map)
   32. Atlas Lecture Intelligence (notes/transcript -> summary, flashcards & quiz)
   ZERO fake names — uses real learner state + live Gemini proxy (with offline fallback)!
   ===================================================================== */

window.AtlasIntelligence = (() => {
  const STORE_KEY = "atlas_intelligence_state_v1";
  const GEMINI_PROXY = "https://atlas-gemini-proxy.atlas-academy-manvik.workers.dev";
  let rafId = null;

  function stop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        goal: s.goal || "Master core concepts & top my exams",
        targetExam: s.targetExam || "School Boards / Olympiad",
        dailyMins: Number(s.dailyMins || 45),
        interests: Array.isArray(s.interests) ? s.interests : ["Science", "Technology", "Mathematics"],
        lectures: Array.isArray(s.lectures) ? s.lectures : [],
        savedExams: Number(s.savedExams || 0)
      };
    } catch (_) {
      return { goal: "Master core concepts & top my exams", targetExam: "School Boards / Olympiad", dailyMins: 45, interests: ["Science", "Technology", "Mathematics"], lectures: [], savedExams: 0 };
    }
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  async function askProxy(message, pageContext = "") {
    try {
      const res = await fetch(GEMINI_PROXY, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, pageContext })
      });
      if (!res.ok) return { ok: false };
      const data = await res.json().catch(() => ({}));
      if (data?.ok && data.text) return { ok: true, text: data.text };
      return { ok: false };
    } catch (_) {
      return { ok: false };
    }
  }

  /* -------------------------------------------------------------------
     31. KNOWLEDGE GRAPH DATA
     ------------------------------------------------------------------- */
  const KG_NODES = [
    { id: "math", label: "Mathematics", icon: "📐", x: 0.50, y: 0.50, color: "#6366f1", domain: "Core", go: "library", desc: "The universal language of patterns, quantity, logic, and modeling." },
    { id: "phys", label: "Physics", icon: "⚡", x: 0.30, y: 0.32, color: "#38bdf8", domain: "Science", go: "labs", desc: "Explains motion, forces, energy, waves, light, electricity & quantum rules." },
    { id: "chem", label: "Chemistry", icon: "🧪", x: 0.70, y: 0.30, color: "#10b981", domain: "Science", go: "labs", desc: "Studies atoms, bonds, reactions, acids/bases, and materials." },
    { id: "bio", label: "Biology", icon: "🧬", x: 0.78, y: 0.58, color: "#34d399", domain: "Science", go: "neet", desc: "Cells, genetics, human physiology, ecology, and evolution." },
    { id: "cs", label: "Computer Science", icon: "💻", x: 0.34, y: 0.72, color: "#06b6d4", domain: "Tech", go: "studios", desc: "Algorithms, coding, data structures, web systems & cybersecurity." },
    { id: "ai", label: "AI & ML", icon: "🤖", x: 0.16, y: 0.56, color: "#a855f7", domain: "Tech", go: "aihub", desc: "Neural networks, statistics, optimization & intelligent assistants." },
    { id: "space", label: "Space & Astro", icon: "🚀", x: 0.14, y: 0.22, color: "#8b5cf6", domain: "Space", go: "universe", desc: "Orbits, gravity, rockets, stars, exoplanets & ISRO missions." },
    { id: "econ", label: "Economics", icon: "📈", x: 0.60, y: 0.78, color: "#f59e0b", domain: "Humanities", go: "studios", desc: "Markets, supply/demand, finance, compounding & public policy." },
    { id: "eng", label: "Engineering", icon: "⚙️", x: 0.44, y: 0.18, color: "#60a5fa", domain: "Careers", go: "jee", desc: "Applies maths & physics to design real machines, software & structures." },
    { id: "med", label: "Medicine", icon: "🩺", x: 0.88, y: 0.38, color: "#fb7185", domain: "Careers", go: "neet", desc: "Applies biology & chemistry to diagnose, treat & prevent disease." },
    { id: "res", label: "Research", icon: "🔬", x: 0.52, y: 0.22, color: "#fde047", domain: "Careers", go: "studios", desc: "Hypothesis testing, statistics, evidence & scientific discovery." },
    { id: "lang", label: "Languages", icon: "🗣️", x: 0.80, y: 0.80, color: "#f472b6", domain: "Humanities", go: "studios", desc: "Clear communication, reading comprehension, speech & essays." }
  ];

  const KG_EDGES = [
    ["math", "phys", "Calculus & vectors describe motion, waves & fields"],
    ["math", "cs", "Discrete logic, graphs & algebra power algorithms"],
    ["math", "ai", "Linear algebra & probability train AI models"],
    ["math", "econ", "Statistics & calculus model growth & markets"],
    ["math", "chem", "Stoichiometry, rates & equilibrium equations"],
    ["phys", "space", "Gravity & Newton's laws govern orbits & rockets"],
    ["phys", "eng", "Mechanics, circuits & thermodynamics build systems"],
    ["phys", "chem", "Quantum structure explains chemical bonding"],
    ["chem", "bio", "Biochemistry drives DNA, enzymes & metabolism"],
    ["chem", "med", "Pharmacology designs safe, targeted medicines"],
    ["bio", "med", "Anatomy & physiology form clinical medicine"],
    ["cs", "ai", "Python & compute pipelines run machine learning"],
    ["cs", "eng", "Embedded software runs robots & smart devices"],
    ["res", "phys", "Controlled experiments test physical theories"],
    ["res", "bio", "Clinical trials validate biological discoveries"],
    ["res", "lang", "Clear writing publishes verifiable research"],
    ["econ", "lang", "Persuasive argument informs business & policy"]
  ];

  /* -------------------------------------------------------------------
     32. OFFLINE LECTURE ANALYZER (Instant & deterministic!)
     ------------------------------------------------------------------- */
  function analyzeLectureLocally(title, rawText) {
    const clean = String(rawText || "").replace(/\s+/g, " ").trim();
    const sents = clean.match(/[^.!?]+[.!?]*/g)?.map(s => s.trim()).filter(s => s.length > 22) || [clean];
    const summary = sents.slice(0, 4);

    // Extract key terms (capitalized concepts or long informative words)
    const stop = new Set(["there", "their", "about", "which", "these", "those", "where", "while", "could", "would", "should", "using", "because", "between", "through", "before", "after", "every", "other", "first", "second", "today", "lecture", "notes", "called", "known"]);
    const freq = new Map();
    (clean.match(/\b[A-Za-z][A-Za-z\-]{4,}\b/g) || []).forEach(w => {
      const lw = w.toLowerCase();
      if (stop.has(lw)) return;
      freq.set(w, (freq.get(w) || 0) + 1);
    });
    const terms = Array.from(freq.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([word]) => word);

    const flashcards = terms.slice(0, 5).map(term => {
      const hit = sents.find(s => s.toLowerCase().includes(term.toLowerCase())) || sents[0] || "";
      return {
        q: `Explain the role of "${term}" in ${title || "this lecture"}.`,
        a: hit.slice(0, 220)
      };
    });

    const quiz = summary.slice(0, 3).map((s, idx) => {
      const word = terms[idx] || (s.split(/\s+/).find(w => w.length > 5) || "concept").replace(/[^\w]/g, "");
      const blank = s.replace(new RegExp(`\\b${word}\\b`, "i"), "________");
      const distractors = terms.filter(t => t.toLowerCase() !== word.toLowerCase()).slice(0, 3);
      while (distractors.length < 3) distractors.push(["energy", "system", "pattern", "vector"][distractors.length]);
      const opts = [word, ...distractors].sort((a, b) => a.localeCompare(b));
      return { q: `Fill in the blank: ${blank.slice(0, 140)}`, opts, ans: opts.indexOf(word) };
    });

    return {
      summary: summary.length ? summary : ["Add a longer lecture note or transcript for richer takeaways."],
      terms,
      flashcards,
      quiz
    };
  }

  function render(container, { state, onSave, onNavigate, onXP, openModal, toast, initialTab = "twin" }) {
    stop();
    let tab = initialTab;
    let twinAdvice = "";
    let twinLoading = false;
    let generatedPaper = null;
    let showAnswerKey = false;
    let activeNodeId = "math";
    let lecFlipped = {};

    const getStore = () => loadStore();

    const paint = () => {
      stop();
      const st = getStore();
      const sess = window.AtlasAuth?.getSession?.();
      const meName = String(sess?.name || state?.studentName || "").trim() || "Atlas Scholar";
      const subs = window.ATLAS_SUBJECTS || [];
      const doneIds = state?.completedLessons || [];

      const TABS = [
        { id: "twin", label: "🧬 Atlas Learning Twin" },
        { id: "exam", label: "📝 Exam Generator" },
        { id: "graph", label: "🕸️ Knowledge Graph" },
        { id: "lecture", label: "🎙️ Lecture Intelligence" }
      ];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🧠 Atlas Intelligence Suite</h1>
            <p class="view-sub">Evolving AI Learning Twin, custom Exam Generator with marking schemes, interactive Knowledge Graph &amp; Lecture Intelligence!</p>
          </div>
          <div class="row" style="gap:8px; flex-wrap:wrap">
            <span class="chip accent">AI Powered</span>
            <span class="chip success">${sess?.name ? `✓ ${esc(sess.name)}` : "Live Profile"}</span>
          </div>
        </div>

        <div class="row mb-2" style="gap:7px; flex-wrap:wrap">
          ${TABS.map(t => `<button type="button" class="wc-fpill ${tab === t.id ? "active" : ""}" data-lntab="${t.id}">${t.label}</button>`).join("")}
        </div>
        <div id="intelBody"></div>
      `;

      container.querySelectorAll("[data-lntab]").forEach(b => b.onclick = () => { tab = b.dataset.lntab; paint(); });
      const body = container.querySelector("#intelBody");

      /* ========== 29. ATLAS LEARNING TWIN ========== */
      if (tab === "twin") {
        const domains = [
          { label: "Mathematics", match: ["math", "abacus", "olymp"] },
          { label: "Science", match: ["phys", "chem", "bio", "science"] },
          { label: "Tech & CS", match: ["cs", "code", "robot", "ai"] },
          { label: "Space & Geo", match: ["geo", "astro", "space"] },
          { label: "Languages", match: ["lang", "speak", "eng"] },
          { label: "Commerce", match: ["econ", "bus", "fin"] }
        ].map(d => {
          const matching = subs.filter(s => d.match.some(m => `${s.id} ${s.name}`.toLowerCase().includes(m)));
          const tot = matching.reduce((a, s) => a + (s.lessons?.length || 0), 0) || 1;
          const done = matching.reduce((a, s) => a + (s.lessons || []).filter(l => doneIds.includes(l.id)).length, 0);
          return { label: d.label, pct: Math.min(100, Math.round((done / tot) * 100)), done, tot };
        });
        const sorted = [...domains].sort((a, b) => b.pct - a.pct);
        const topStrength = sorted[0]?.pct > 0 ? sorted[0].label : "Building initial baseline";
        const growthArea = sorted[sorted.length - 1]?.label || "Any subject";

        body.innerHTML = `
          <div class="grid-2 mb-2" style="gap:14px; align-items:start">
            <div class="card" style="border-color:rgba(99,102,241,0.48)">
              <h3 style="margin-top:0">🧬 ${esc(meName)}'s Learning Twin</h3>
              <canvas id="twinRadar" width="420" height="280" style="width:100%; height:auto; display:block"></canvas>
              <div class="grid-2 mt-2" style="gap:8px; font-size:12.5px">
                <div style="padding:10px; border-radius:8px; background:rgba(16,185,129,0.12); border:1px solid rgba(16,185,129,0.35)"><strong>Top Strength:</strong> ${esc(topStrength)}</div>
                <div style="padding:10px; border-radius:8px; background:rgba(245,158,11,0.12); border:1px solid rgba(245,158,11,0.35)"><strong>Next Growth Focus:</strong> ${esc(growthArea)}</div>
              </div>
            </div>

            <div class="card">
              <h3 style="margin-top:0">🎯 Goals &amp; Interests Profile</h3>
              <form id="twinForm" style="display:flex; flex-direction:column; gap:9px">
                <label style="font-size:12px" class="muted">Academic Goal</label>
                <input id="twGoal" value="${esc(st.goal)}" required />
                <label style="font-size:12px" class="muted">Target Exam / Milestone</label>
                <input id="twExam" value="${esc(st.targetExam)}" required />
                <label style="font-size:12px" class="muted">Daily Study Time (minutes)</label>
                <input id="twMins" type="number" min="10" max="360" value="${st.dailyMins}" />
                <label style="font-size:12px" class="muted">Interests (comma-separated)</label>
                <input id="twInt" value="${esc(st.interests.join(", "))}" />
                <div class="row mt-1" style="gap:8px; flex-wrap:wrap">
                  <button type="submit" class="btn btn-primary btn-sm">💾 Update Twin Profile</button>
                  <button type="button" class="btn btn-sm" id="twAskAI">${twinLoading ? "⏳ Thinking..." : "✨ Generate AI Study Plan"}</button>
                </div>
              </form>
              ${twinAdvice ? `<div class="quiz-explain mt-2" style="white-space:pre-wrap; line-height:1.55">${esc(twinAdvice)}</div>` : ""}
            </div>
          </div>
        `;

        // Draw crisp mastery radar chart
        const rc = body.querySelector("#twinRadar");
        if (rc) {
          const ctx = rc.getContext("2d");
          const W = rc.width, H = rc.height, cx = W / 2, cy = H / 2 + 6, R = 95;
          ctx.clearRect(0, 0, W, H);
          [0.33, 0.66, 1].forEach(lvl => {
            ctx.strokeStyle = "rgba(148,163,184,0.28)"; ctx.lineWidth = 1;
            ctx.beginPath();
            domains.forEach((d, i) => {
              const a = (i / domains.length) * Math.PI * 2 - Math.PI / 2;
              const x = cx + Math.cos(a) * R * lvl, y = cy + Math.sin(a) * R * lvl;
              if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            });
            ctx.closePath(); ctx.stroke();
          });
          ctx.beginPath();
          domains.forEach((d, i) => {
            const a = (i / domains.length) * Math.PI * 2 - Math.PI / 2;
            const r = R * Math.max(0.14, d.pct / 100);
            const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          });
          ctx.closePath();
          ctx.fillStyle = "rgba(56,189,248,0.28)"; ctx.fill();
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.4; ctx.stroke();
          ctx.font = "700 11.5px 'Segoe UI', sans-serif"; ctx.fillStyle = "#e2e8f0"; ctx.textAlign = "center";
          domains.forEach((d, i) => {
            const a = (i / domains.length) * Math.PI * 2 - Math.PI / 2;
            const lx = cx + Math.cos(a) * (R + 30), ly = cy + Math.sin(a) * (R + 22);
            ctx.fillText(`${d.label} (${d.pct}%)`, lx, ly);
          });
        }

        body.querySelector("#twinForm").onsubmit = e => {
          e.preventDefault();
          const cur = getStore();
          cur.goal = body.querySelector("#twGoal").value.trim();
          cur.targetExam = body.querySelector("#twExam").value.trim();
          cur.dailyMins = Number(body.querySelector("#twMins").value || 45);
          cur.interests = body.querySelector("#twInt").value.split(",").map(s => s.trim()).filter(Boolean);
          saveStore(cur);
          toast?.("Learning Twin profile updated!", "success");
          paint();
        };
        body.querySelector("#twAskAI").onclick = async () => {
          twinLoading = true; paint();
          const cur = getStore();
          const prompt = `Create a concise 4-step personalized daily study plan (${cur.dailyMins} mins/day) for ${meName}. Goal: ${cur.goal}. Target exam: ${cur.targetExam}. Interests: ${cur.interests.join(", ")}. Completed lessons: ${doneIds.length}. Strength: ${topStrength}. Focus area: ${growthArea}. Keep it motivating and practical.`;
          const res = await askProxy(prompt);
          twinLoading = false;
          twinAdvice = res.ok ? res.text : `Personalized ${cur.dailyMins}-Min Daily Plan:\n1. Warm-up (10m): Solve today's Daily Brain Challenge.\n2. Focus Block (${Math.max(15, cur.dailyMins - 25)}m): Complete 1 lesson in ${growthArea}.\n3. Active Recall (10m): Review flashcards & 5 quiz questions in ${topStrength}.\n4. Reflection (5m): Note 1 mistake to re-test tomorrow for ${cur.targetExam}!`;
          paint();
        };
      }

      /* ========== 30. ATLAS EXAM GENERATOR ========== */
      if (tab === "exam") {
        const subOpts = ["All Subjects", ...subs.map(s => s.name)];
        body.innerHTML = `
          <form id="exForm" class="card mb-2" style="border-color:rgba(99,102,241,0.45)">
            <h3 style="margin-top:0">📝 Custom Examination Paper Builder</h3>
            <div class="grid-4" style="gap:10px">
              <input id="exTitle" value="Atlas Academy Assessment Paper" placeholder="Paper Title" required />
              <select id="exSub">${subOpts.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("")}</select>
              <select id="exDiff">
                <option value="Easy">Easy (Foundation)</option>
                <option value="Balanced" selected>Balanced (Standard)</option>
                <option value="Hard">Hard (Advanced)</option>
                <option value="Olympiad">Olympiad Challenge</option>
              </select>
              <select id="exLen">
                <option value="5">5 MCQs + 2 Long (15 Marks)</option>
                <option value="8" selected>8 MCQs + 3 Long (25 Marks)</option>
                <option value="10">10 MCQs + 4 Long (34 Marks)</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary btn-sm mt-2">✨ Generate Examination Paper</button>
          </form>

          ${generatedPaper ? `
            <div class="card" style="border-color:rgba(250,204,21,0.5)">
              <div class="row-between mb-2" style="flex-wrap:wrap; gap:8px">
                <div>
                  <h2 style="margin:0">${esc(generatedPaper.title)}</h2>
                  <div class="muted" style="font-size:12.5px">Subject: ${esc(generatedPaper.subject)} • Level: ${esc(generatedPaper.difficulty)} • Total Marks: <strong>${generatedPaper.totalMarks}</strong> • Time: <strong>${generatedPaper.timeMins} mins</strong></div>
                </div>
                <div class="row" style="gap:6px; flex-wrap:wrap">
                  <button type="button" class="btn btn-sm" id="exToggleKey">${showAnswerKey ? "Hide Marking Scheme & Key" : "👁 Show Marking Scheme & Key"}</button>
                  <button type="button" class="btn btn-sm" id="exDl">⬇ Download .TXT</button>
                  <button type="button" class="btn btn-sm btn-primary" id="exPrint">🖨 Print Paper</button>
                </div>
              </div>

              <h4>Section A — Objective Questions (1 Mark Each)</h4>
              <ol style="line-height:1.8; font-size:13.5px">
                ${generatedPaper.mcqs.map(m => `
                  <li style="margin-bottom:8px">
                    <div><strong>${esc(m.q)}</strong></div>
                    <div class="muted" style="font-size:12.5px">${m.opts.map((o, i) => `(${String.fromCharCode(65 + i)}) ${esc(o)}`).join(" &nbsp;&nbsp; ")}</div>
                    ${showAnswerKey ? `<div style="color:#34d399; font-size:12px">Answer: (${String.fromCharCode(65 + m.ans)}) ${esc(m.opts[m.ans])} ${m.exp ? "— " + esc(m.exp) : ""}</div>` : ""}
                  </li>
                `).join("")}
              </ol>

              <h4>Section B — Analytical &amp; Structured Questions (5 Marks Each)</h4>
              <ol style="line-height:1.8; font-size:13.5px">
                ${generatedPaper.longs.map(lq => `
                  <li style="margin-bottom:8px">
                    <div><strong>${esc(lq.q)}</strong> <span class="muted">[5 marks]</span></div>
                    ${showAnswerKey ? `<div style="color:#fde047; font-size:12px">Marking Scheme: ${esc(lq.rubric)}</div>` : ""}
                  </li>
                `).join("")}
              </ol>
            </div>
          ` : `<div class="card" style="padding:26px; text-align:center"><div style="font-size:34px">📝</div><p class="muted">Choose a subject, difficulty, and length above to generate a ready-to-print paper with a complete marking scheme &amp; answer key.</p></div>`}
        `;

        body.querySelector("#exForm").onsubmit = e => {
          e.preventDefault();
          const title = body.querySelector("#exTitle").value.trim();
          const subject = body.querySelector("#exSub").value;
          const difficulty = body.querySelector("#exDiff").value;
          const nMcq = Number(body.querySelector("#exLen").value);
          const nLong = nMcq === 5 ? 2 : nMcq === 8 ? 3 : 4;

          const allQs = (window.ATLAS_QUIZZES || []).map(q => ({
            q: q.q || q.question || "",
            opts: q.opts || q.options || ["A", "B", "C", "D"],
            ans: Number(q.ans ?? q.answer ?? 0),
            exp: q.exp || "",
            sub: q.subject || ""
          })).filter(q => q.q);

          let pool = subject === "All Subjects" ? allQs : allQs.filter(q => q.sub.toLowerCase().includes(subject.toLowerCase().split(" ")[0]));
          if (pool.length < nMcq) pool = allQs;
          const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, nMcq);

          const topicName = subject === "All Subjects" ? "core STEM & reasoning" : subject;
          const longs = Array.from({ length: nLong }, (_, i) => ({
            q: i === 0 ? `Explain one foundational principle of ${topicName} with a real-life example and labeled diagram.`
             : i === 1 ? `Compare two key concepts from ${topicName} and show how they connect in problem solving (${difficulty} level).`
             : i === 2 ? `Design a step-by-step experiment or worked solution demonstrating a core rule in ${topicName}.`
             : `Evaluate a common misconception in ${topicName} and justify the correct reasoning mathematically or scientifically.`,
            rubric: "2 marks: accurate core concept/definition • 2 marks: clear worked example/diagram • 1 mark: logical conclusion & units."
          }));

          generatedPaper = { title, subject, difficulty, mcqs: shuffled, longs, totalMarks: shuffled.length + nLong * 5, timeMins: nMcq * 2 + nLong * 10 };
          showAnswerKey = false;
          const cur = getStore(); cur.savedExams += 1; saveStore(cur);
          toast?.("Examination paper generated! 📝", "success");
          paint();
        };
        body.querySelector("#exToggleKey")?.addEventListener("click", () => { showAnswerKey = !showAnswerKey; paint(); });
        body.querySelector("#exPrint")?.addEventListener("click", () => window.print());
        body.querySelector("#exDl")?.addEventListener("click", () => {
          const lines = [
            `${generatedPaper.title} | ${generatedPaper.subject} | ${generatedPaper.difficulty}`,
            `Total Marks: ${generatedPaper.totalMarks} | Time: ${generatedPaper.timeMins} mins`,
            `\nSECTION A (1 mark each):`,
            ...generatedPaper.mcqs.map((m, i) => `${i + 1}. ${m.q}\n   ${m.opts.map((o, j) => `(${String.fromCharCode(65 + j)}) ${o}`).join("  ")}`),
            `\nSECTION B (5 marks each):`,
            ...generatedPaper.longs.map((l, i) => `${i + 1}. ${l.q}`),
            `\nANSWER KEY & MARKING SCHEME:`,
            ...generatedPaper.mcqs.map((m, i) => `A${i + 1}: (${String.fromCharCode(65 + m.ans)}) ${m.opts[m.ans]}`),
            ...generatedPaper.longs.map((l, i) => `B${i + 1}: ${l.rubric}`)
          ];
          const a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
          a.download = `atlas-exam-paper-${Date.now()}.txt`;
          a.click();
        });
      }

      /* ========== 31. ATLAS KNOWLEDGE GRAPH ========== */
      if (tab === "graph") {
        const active = KG_NODES.find(n => n.id === activeNodeId) || KG_NODES[0];
        const conns = KG_EDGES.filter(([a, b]) => a === active.id || b === active.id).map(([a, b, why]) => {
          const other = KG_NODES.find(n => n.id === (a === active.id ? b : a));
          return { other, why };
        });

        body.innerHTML = `
          <div class="grid-2" style="gap:14px; align-items:start; grid-template-columns: minmax(0, 1.8fr) minmax(260px, 1fr)">
            <div class="card" style="padding:10px; background:#050816; border-color:rgba(99,102,241,0.45)">
              <canvas id="kgCanvas" width="760" height="440" style="width:100%; height:auto; display:block; cursor:pointer; border-radius:10px"></canvas>
              <div class="muted" style="font-size:11.5px; text-align:center; padding-top:6px">Click any glowing node to trace how subjects &amp; careers connect!</div>
            </div>

            <div class="card" style="border-color:${active.color}88">
              <div class="row" style="gap:8px; align-items:center">
                <span style="font-size:34px">${active.icon}</span>
                <div>
                  <h3 style="margin:0">${esc(active.label)}</h3>
                  <span class="chip accent">${esc(active.domain)}</span>
                </div>
              </div>
              <p class="muted mt-1" style="font-size:13px">${esc(active.desc)}</p>
              <h4 style="margin:10px 0 6px">Connected Concepts (${conns.length})</h4>
              <div style="display:flex; flex-direction:column; gap:7px">
                ${conns.map(c => `
                  <button type="button" class="lesson-list-item" data-kgpick="${c.other.id}" style="text-align:left">
                    <span style="font-size:17px">${c.other.icon}</span>
                    <span style="flex:1">
                      <div style="font-weight:750; font-size:12.5px">${esc(c.other.label)}</div>
                      <div class="muted" style="font-size:11px">${esc(c.why)}</div>
                    </span>
                  </button>
                `).join("")}
              </div>
              <button type="button" class="btn btn-primary btn-sm mt-2" id="kgOpen" style="width:100%">Explore ${esc(active.label)} →</button>
            </div>
          </div>
        `;
        body.querySelectorAll("[data-kgpick]").forEach(b => b.onclick = () => { activeNodeId = b.dataset.kgpick; paint(); });
        body.querySelector("#kgOpen").onclick = () => onNavigate?.(active.go);

        const canvas = body.querySelector("#kgCanvas");
        if (canvas) {
          const ctx = canvas.getContext("2d");
          let pts = [];
          const draw = (now) => {
            if (!canvas.isConnected) { stop(); return; }
            const t = now * 0.001;
            const W = canvas.width, H = canvas.height;
            ctx.fillStyle = "#050816"; ctx.fillRect(0, 0, W, H);
            pts = KG_NODES.map((n, i) => ({
              ...n,
              px: n.x * W + Math.sin(t * 0.7 + i) * 5,
              py: n.y * H + Math.cos(t * 0.8 + i * 1.2) * 5
            }));
            // Edges
            KG_EDGES.forEach(([a, b]) => {
              const pa = pts.find(p => p.id === a), pb = pts.find(p => p.id === b);
              const hi = a === activeNodeId || b === activeNodeId;
              ctx.strokeStyle = hi ? "#38bdf8" : "rgba(148,163,184,0.22)";
              ctx.lineWidth = hi ? 2.6 : 1.2;
              ctx.beginPath(); ctx.moveTo(pa.px, pa.py); ctx.lineTo(pb.px, pb.py); ctx.stroke();
            });
            // Nodes
            pts.forEach(p => {
              const isA = p.id === activeNodeId;
              const isLinked = conns.some(c => c.other.id === p.id);
              const r = isA ? 28 : isLinked ? 23 : 18;
              ctx.fillStyle = isA ? p.color : "#0f172a";
              ctx.strokeStyle = isA ? "#ffffff" : isLinked ? p.color : p.color + "88";
              ctx.lineWidth = isA ? 3 : 2;
              ctx.beginPath(); ctx.arc(p.px, p.py, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
              ctx.font = `${isA ? 18 : 15}px sans-serif`; ctx.textAlign = "center";
              ctx.fillText(p.icon, p.px, p.py + 5);
              ctx.fillStyle = isA || isLinked ? "#f8fafc" : "#94a3b8";
              ctx.font = `${isA ? "800" : "600"} 11px 'Segoe UI', sans-serif`;
              ctx.fillText(p.label, p.px, p.py + r + 14);
            });
            ctx.textAlign = "left";
            rafId = requestAnimationFrame(draw);
          };
          canvas.onclick = e => {
            const rect = canvas.getBoundingClientRect();
            const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
            const my = (e.clientY - rect.top) * (canvas.height / rect.height);
            const hit = pts.find(p => Math.hypot(mx - p.px, my - p.py) <= 30);
            if (hit) { activeNodeId = hit.id; paint(); }
          };
          rafId = requestAnimationFrame(draw);
        }
      }

      /* ========== 32. ATLAS LECTURE INTELLIGENCE ========== */
      if (tab === "lecture") {
        const latest = st.lectures[0] || null;
        body.innerHTML = `
          <form id="lecForm" class="card mb-2" style="border-color:rgba(6,182,212,0.45)">
            <h3 style="margin-top:0">🎙️ Convert Lecture Notes / Transcript into Revision Material</h3>
            <div class="row mb-1" style="gap:8px; flex-wrap:wrap">
              <input id="lecTitle" placeholder="Lecture title (e.g., Photosynthesis Class 10)" style="flex:1; min-width:220px" required />
              <label class="btn btn-sm" style="cursor:pointer; margin:0">
                📄 Upload .TXT / .MD Notes
                <input type="file" id="lecFile" accept=".txt,.md,text/plain" style="display:none" />
              </label>
            </div>
            <textarea id="lecText" rows="5" placeholder="Paste your lecture notes or permitted recording transcript here..." style="width:100%" required></textarea>
            <div class="row mt-2" style="gap:8px; flex-wrap:wrap">
              <button type="submit" class="btn btn-primary btn-sm">✨ Generate Summary, Flashcards &amp; Quiz (+40 XP)</button>
            </div>
          </form>

          ${latest ? `
            <div class="card">
              <div class="row-between mb-2">
                <div>
                  <span class="chip success">ANALYZED LECTURE</span>
                  <h3 style="margin:4px 0">${esc(latest.title)}</h3>
                </div>
                <button type="button" class="btn btn-sm" id="lecDl">⬇ Download Revision Sheet</button>
              </div>
              <h4>📌 Key Summary</h4>
              <ul style="line-height:1.65; font-size:13.5px">${latest.summary.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
              <h4>🔑 Key Terms</h4>
              <div class="row mb-2" style="gap:6px; flex-wrap:wrap">${latest.terms.map(tm => `<span class="chip primary">${esc(tm)}</span>`).join("")}</div>
              <h4>🃏 Instant Revision Flashcards (click to flip)</h4>
              <div class="grid-2 mb-2" style="gap:10px">
                ${latest.flashcards.map((fc, i) => `
                  <button type="button" class="card interactive" data-lfc="${i}" style="text-align:left; font-family:inherit; border-color:${lecFlipped[i] ? "#10b981" : "var(--border)"}">
                    <div class="chip ${lecFlipped[i] ? "success" : "accent"} mb-1">${lecFlipped[i] ? "ANSWER" : "QUESTION"}</div>
                    <div style="font-size:13px">${esc(lecFlipped[i] ? fc.a : fc.q)}</div>
                  </button>
                `).join("")}
              </div>
              <h4>⚡ Quick Revision Quiz</h4>
              <div style="display:flex; flex-direction:column; gap:10px">
                ${latest.quiz.map((qz, qi) => `
                  <div style="padding:10px; border:1px solid var(--border); border-radius:10px">
                    <div style="font-weight:700; font-size:13px; margin-bottom:6px">${qi + 1}. ${esc(qz.q)}</div>
                    <div class="row" style="gap:6px; flex-wrap:wrap">
                      ${qz.opts.map((o, oi) => `<button type="button" class="btn btn-sm" data-lqz="${qi}" data-lqo="${oi}" data-lqa="${qz.ans}">${esc(o)}</button>`).join("")}
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : `<div class="card" style="padding:26px; text-align:center"><div style="font-size:34px">🎙️</div><p class="muted">Paste lecture notes or upload a <code>.txt</code>/<code>.md</code> transcript above to generate summaries, flip flashcards, and a revision quiz instantly.</p></div>`}
        `;
        body.querySelector("#lecFile").onchange = async e => {
          const f = e.target.files?.[0];
          if (!f) return;
          body.querySelector("#lecText").value = await f.text();
          if (!body.querySelector("#lecTitle").value) body.querySelector("#lecTitle").value = f.name.replace(/\.[^.]+$/, "");
        };
        body.querySelector("#lecForm").onsubmit = async e => {
          e.preventDefault();
          const title = body.querySelector("#lecTitle").value.trim();
          const text = body.querySelector("#lecText").value.trim();
          const out = analyzeLectureLocally(title, text);
          const cur = getStore();
          cur.lectures.unshift({ id: "lec-" + Date.now(), title, ...out, createdAt: new Date().toLocaleDateString("en-IN") });
          saveStore(cur);
          lecFlipped = {};
          onXP?.(40, `lec:${cur.lectures[0].id}`);
          toast?.("Lecture analyzed into summary, flashcards & quiz! +40 XP!", "success");
          paint();
        };
        body.querySelectorAll("[data-lfc]").forEach(b => b.onclick = () => {
          const idx = Number(b.dataset.lfc);
          lecFlipped[idx] = !lecFlipped[idx];
          paint();
        });
        body.querySelectorAll("[data-lqz]").forEach(b => b.onclick = () => {
          const ok = Number(b.dataset.lqo) === Number(b.dataset.lqa);
          b.style.background = ok ? "#10b981" : "#ef4444";
          b.style.color = "#fff";
        });
        body.querySelector("#lecDl")?.addEventListener("click", () => {
          const txt = [
            `ATLAS LECTURE INTELLIGENCE — ${latest.title}`,
            `\nSUMMARY:\n` + latest.summary.map(s => `- ${s}`).join("\n"),
            `\nKEY TERMS: ` + latest.terms.join(", "),
            `\nFLASHCARDS:\n` + latest.flashcards.map((f, i) => `Q${i + 1}: ${f.q}\nA${i + 1}: ${f.a}`).join("\n\n")
          ].join("\n");
          const a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([txt], { type: "text/plain" }));
          a.download = `atlas-revision-${latest.title.replace(/\s+/g, "-").toLowerCase()}.txt`;
          a.click();
        });
      }
    };

    paint();
  }

  return { render, stop };
})();
