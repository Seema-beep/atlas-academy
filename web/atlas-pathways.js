/* =====================================================================
   ATLAS ACADEMY — Atlas Pathways (Complete Academic Journey Planner)
   - Select school grade (Class 6–12) & curriculum
   - Choose academic & career goals
   - Generate subject-wise learning pathways w/ prerequisite chains
   - Track syllabus completion (auto-synced w/ real completedLessons!)
   - Recommend next prerequisite-ready learning milestones
   - Optional AI Strategy powered by atlas-gemini-proxy
   ===================================================================== */

window.AtlasPathways = (() => {
  const STORE_KEY = "atlas_pathways_v1";
  const GEMINI_PROXY = "https://atlas-gemini-proxy.atlas-academy-manvik.workers.dev";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        grade: s.grade || "Class 9",
        curriculum: s.curriculum || "CBSE / NCERT",
        goals: Array.isArray(s.goals) && s.goals.length ? s.goals : ["Board Excellence"],
        checked: s.checked && typeof s.checked === "object" ? s.checked : {}
      };
    } catch (_) {
      return { grade: "Class 9", curriculum: "CBSE / NCERT", goals: ["Board Excellence"], checked: {} };
    }
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  const GRADES = ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];
  const CURRICULA = ["CBSE / NCERT", "SEBA / AHSEC (Assam)", "ICSE / ISC", "IB / Cambridge", "UK GCSE / A-Level", "US Common Core / AP"];
  const GOALS = [
    { id: "Board Excellence", icon: "📘", subjects: ["math", "physics", "chemistry", "biology", "english"] },
    { id: "JEE Engineering", icon: "⚡", subjects: ["math", "physics", "chemistry", "cs"] },
    { id: "NEET Medicine", icon: "🩺", subjects: ["biology", "chemistry", "physics"] },
    { id: "Olympiad Medals", icon: "🏆", subjects: ["math", "physics", "abacus"] },
    { id: "AI & Coding", icon: "💻", subjects: ["cs", "math", "english"] },
    { id: "Space & Research", icon: "🚀", subjects: ["physics", "math", "space"] },
    { id: "Law / Civil Services", icon: "⚖️", subjects: ["english", "history", "economics"] },
    { id: "Entrepreneurship", icon: "💡", subjects: ["economics", "cs", "english"] }
  ];

  // Prerequisite chains per subject domain!
  const SUBJECT_BLUEPRINTS = {
    math: {
      name: "Mathematics", icon: "📐", color: "#6366f1", go: "ncert",
      chain: [
        { id: "m-1", stage: "Foundation", title: "Number Sense, Fractions & Ratios", prereq: "Start here", match: ["math", "abacus"] },
        { id: "m-2", stage: "Core", title: "Algebraic Expressions & Linear Equations", prereq: "Number Sense, Fractions & Ratios", match: ["math"] },
        { id: "m-3", stage: "Core", title: "Triangles, Circles & Coordinate Geometry", prereq: "Linear Equations", match: ["math"] },
        { id: "m-4", stage: "Applied", title: "Trigonometry, Quadratics & Probability", prereq: "Geometry & Algebra", match: ["math", "olymp"] },
        { id: "m-5", stage: "Milestone", title: "Functions, Limits & Intro Calculus / Olympiad Proofs", prereq: "Trigonometry & Quadratics", match: ["jee", "olymp"] }
      ]
    },
    physics: {
      name: "Physics", icon: "⚡", color: "#38bdf8", go: "simulators",
      chain: [
        { id: "p-1", stage: "Foundation", title: "Units, Measurement & Scalars vs Vectors", prereq: "Basic Algebra", match: ["phys"] },
        { id: "p-2", stage: "Core", title: "Motion, Velocity & Newton's Laws of Force", prereq: "Units & Vectors", match: ["phys"] },
        { id: "p-3", stage: "Core", title: "Work, Energy, Power & Gravitation", prereq: "Newton's Laws", match: ["phys"] },
        { id: "p-4", stage: "Applied", title: "Electricity, Circuits (Ohm's Law) & Magnetism", prereq: "Work & Energy", match: ["phys"] },
        { id: "p-5", stage: "Milestone", title: "Optics, Waves & Modern / Quantum Physics", prereq: "Electricity & Trig", match: ["phys", "jee"] }
      ]
    },
    chemistry: {
      name: "Chemistry", icon: "🧪", color: "#10b981", go: "simulators",
      chain: [
        { id: "c-1", stage: "Foundation", title: "Matter, States & Physical vs Chemical Change", prereq: "Start here", match: ["chem"] },
        { id: "c-2", stage: "Core", title: "Atomic Structure & Periodic Table Trends", prereq: "States of Matter", match: ["chem"] },
        { id: "c-3", stage: "Core", title: "Chemical Bonding & Balanced Equations", prereq: "Atomic Structure", match: ["chem"] },
        { id: "c-4", stage: "Applied", title: "Acids, Bases, Salts & pH Scale Lab", prereq: "Balanced Equations", match: ["chem"] },
        { id: "c-5", stage: "Milestone", title: "Carbon Compounds, Thermodynamics & Stoichiometry", prereq: "Chemical Bonding & pH", match: ["chem", "neet"] }
      ]
    },
    biology: {
      name: "Biology", icon: "🧬", color: "#34d399", go: "simulators",
      chain: [
        { id: "b-1", stage: "Foundation", title: "Cell Structure & Organelles (Plant vs Animal)", prereq: "Start here", match: ["bio"] },
        { id: "b-2", stage: "Core", title: "Tissues, Nutrition & Respiration", prereq: "Cell Structure", match: ["bio"] },
        { id: "b-3", stage: "Core", title: "Circulation, Nervous Control & Homeostasis", prereq: "Tissues & Respiration", match: ["bio"] },
        { id: "b-4", stage: "Applied", title: "DNA, Heredity & Mendelian Genetics (Punnett)", prereq: "Cell Structure", match: ["bio", "neet"] },
        { id: "b-5", stage: "Milestone", title: "Ecology, Evolution & Biotechnology", prereq: "Genetics & Physiology", match: ["bio", "neet"] }
      ]
    },
    cs: {
      name: "Computer Science & AI", icon: "💻", color: "#06b6d4", go: "studios",
      chain: [
        { id: "cs-1", stage: "Foundation", title: "Binary Logic, Flowcharts & Algorithms", prereq: "Start here", match: ["cs"] },
        { id: "cs-2", stage: "Core", title: "HTML, CSS & Responsive Web Building", prereq: "Basic Logic", match: ["cs"] },
        { id: "cs-3", stage: "Core", title: "Python Basics: Variables, Loops & Functions", prereq: "Algorithms", match: ["cs"] },
        { id: "cs-4", stage: "Applied", title: "Data Structures, Problem Solving & Projects", prereq: "Python Basics", match: ["cs"] },
        { id: "cs-5", stage: "Milestone", title: "AI Concepts, Prompt Engineering & ML Intro", prereq: "Python & Basic Probability", match: ["cs", "ai"] }
      ]
    },
    space: {
      name: "Space & Astronomy", icon: "🚀", color: "#8b5cf6", go: "universe",
      chain: [
        { id: "sp-1", stage: "Foundation", title: "Solar System, Planets & Moon Phases", prereq: "Start here", match: ["geo", "space"] },
        { id: "sp-2", stage: "Core", title: "Gravity, Orbits & Escape Velocity", prereq: "Newton's Laws", match: ["phys", "space"] },
        { id: "sp-3", stage: "Applied", title: "Rocket Propulsion & ISRO Missions", prereq: "Gravity & Orbits", match: ["space"] }
      ]
    },
    abacus: {
      name: "Abacus & Mental Math", icon: "🧮", color: "#f59e0b", go: "ultimate",
      chain: [
        { id: "ab-1", stage: "Foundation", title: "Bead Representation & Direct Add/Sub (Lvl 1–2)", prereq: "Start here", match: ["abacus"] },
        { id: "ab-2", stage: "Core", title: "5- & 10-Complements Fluency (Lvl 3–5)", prereq: "Bead Representation", match: ["abacus"] },
        { id: "ab-3", stage: "Milestone", title: "Anzan Speed Visualization & Multiplication (Lvl 6–8)", prereq: "Complements Fluency", match: ["abacus"] }
      ]
    },
    english: {
      name: "English & Communication", icon: "🗣️", color: "#f472b6", go: "studios",
      chain: [
        { id: "en-1", stage: "Foundation", title: "Grammar, Vocabulary & Active Reading", prereq: "Start here", match: ["lang", "eng"] },
        { id: "en-2", stage: "Core", title: "Structured Essays & Analytical Writing", prereq: "Grammar & Reading", match: ["lang", "eng"] },
        { id: "en-3", stage: "Milestone", title: "Public Speaking, Debates & Pitching", prereq: "Analytical Writing", match: ["speak", "lang"] }
      ]
    },
    history: {
      name: "History & Civics", icon: "🏛️", color: "#eab308", go: "library",
      chain: [
        { id: "hi-1", stage: "Foundation", title: "World & Indian Historical Timelines", prereq: "Start here", match: ["hist"] },
        { id: "hi-2", stage: "Core", title: "Constitution, Governance & Rights", prereq: "Timelines", match: ["hist", "geo"] },
        { id: "hi-3", stage: "Milestone", title: "Policy Analysis & Current Affairs", prereq: "Governance", match: ["hist", "econ"] }
      ]
    },
    economics: {
      name: "Economics & Finance", icon: "📈", color: "#14b8a6", go: "studios",
      chain: [
        { id: "ec-1", stage: "Foundation", title: "Needs vs Wants, Budgeting & Compounding", prereq: "Percentages", match: ["econ", "bus"] },
        { id: "ec-2", stage: "Core", title: "Supply, Demand & Market Equilibrium", prereq: "Basic Graphs", match: ["econ"] },
        { id: "ec-3", stage: "Milestone", title: "Unit Economics & Startup Pitching", prereq: "Supply & Demand", match: ["econ", "bus"] }
      ]
    }
  };

  function render(container, { state, onNavigate, onXP, toast }) {
    let aiAdvice = "";
    let aiLoading = false;

    const paint = () => {
      const st = loadStore();
      const doneLessons = state?.completedLessons || [];
      const activeSubIds = new Set();
      st.goals.forEach(gName => {
        const g = GOALS.find(x => x.id === gName);
        if (g) g.subjects.forEach(s => activeSubIds.add(s));
      });
      if (!activeSubIds.size) ["math", "physics", "chemistry", "english"].forEach(s => activeSubIds.add(s));

      const pathways = Array.from(activeSubIds).map(id => SUBJECT_BLUEPRINTS[id]).filter(Boolean);
      const allSteps = pathways.flatMap(pw => pw.chain.map(step => ({ ...step, pwName: pw.name, pwIcon: pw.icon, pwGo: pw.go, pwColor: pw.color })));
      const completedCount = allSteps.filter(s => st.checked[s.id]).length;
      const totalPct = allSteps.length ? Math.round((completedCount / allSteps.length) * 100) : 0;

      // Recommend next 3 uncompleted prerequisite-ready milestones!
      const nextMilestones = [];
      for (const pw of pathways) {
        const nxt = pw.chain.find(s => !st.checked[s.id]);
        if (nxt) nextMilestones.push({ ...nxt, pwName: pw.name, pwIcon: pw.icon, pwGo: pw.go, pwColor: pw.color });
      }

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🗺️ Atlas Pathways — Academic Journey Planner</h1>
            <p class="view-sub">Pick your grade, curriculum &amp; goals to generate subject-wise prerequisite roadmaps, track syllabus completion &amp; get next milestones!</p>
          </div>
          <div class="row" style="gap:8px; flex-wrap:wrap">
            <span class="chip accent">${esc(st.grade)} • ${esc(st.curriculum)}</span>
            <span class="chip success">${totalPct}% Syllabus Done</span>
          </div>
        </div>

        <!-- PLANNER CONFIG -->
        <div class="card mb-2" style="border-color:rgba(99,102,241,0.45)">
          <div class="grid-2 mb-2" style="gap:10px">
            <div>
              <label class="muted" style="font-size:12px">School Grade / Class</label>
              <select id="pwGrade" style="width:100%; margin-top:4px">
                ${GRADES.map(g => `<option ${st.grade === g ? "selected" : ""}>${g}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="muted" style="font-size:12px">Curriculum / Board</label>
              <select id="pwCurr" style="width:100%; margin-top:4px">
                ${CURRICULA.map(c => `<option ${st.curriculum === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="muted mb-1" style="font-size:12px">Select Academic &amp; Career Goals (pathway updates live):</div>
          <div class="row mb-2" style="gap:6px; flex-wrap:wrap">
            ${GOALS.map(g => `
              <button type="button" class="wc-fpill ${st.goals.includes(g.id) ? "active" : ""}" data-pwgoal="${esc(g.id)}">${g.icon} ${esc(g.id)}</button>
            `).join("")}
          </div>
          <div class="row-between" style="flex-wrap:wrap; gap:8px">
            <div style="flex:1; min-width:220px">
              <div class="row-between muted" style="font-size:11.5px; margin-bottom:4px"><span>Overall Pathway Progress</span><span>${completedCount} / ${allSteps.length} milestones (${totalPct}%)</span></div>
              <div style="height:8px; background:rgba(255,255,255,0.1); border-radius:99px; overflow:hidden">
                <div style="height:100%; width:${totalPct}%; background:linear-gradient(90deg,#38bdf8,#10b981,#fde047)"></div>
              </div>
            </div>
            <div class="row" style="gap:6px; flex-wrap:wrap">
              <button type="button" class="btn btn-sm btn-primary" id="pwAskAI">${aiLoading ? "⏳ Planning..." : "✨ AI Milestone Advice"}</button>
              <button type="button" class="btn btn-sm" id="pwExport">⬇ Export Plan</button>
            </div>
          </div>
          ${aiAdvice ? `<div class="quiz-explain mt-2" style="white-space:pre-wrap; line-height:1.55">${esc(aiAdvice)}</div>` : ""}
        </div>

        <!-- RECOMMENDED NEXT MILESTONES -->
        <div class="card mb-2" style="background:linear-gradient(125deg,rgba(16,185,129,0.14),rgba(56,189,248,0.10)); border-color:rgba(16,185,129,0.4)">
          <h3 style="margin-top:0">🎯 Recommended Next Milestones</h3>
          ${nextMilestones.length ? `
            <div class="grid-3" style="gap:10px">
              ${nextMilestones.slice(0, 3).map(m => `
                <div style="padding:12px; border-radius:10px; border:1px solid ${m.pwColor}77; background:rgba(15,23,42,0.62); display:flex; flex-direction:column; gap:6px">
                  <span class="chip" style="align-self:flex-start; border-color:${m.pwColor}">${m.pwIcon} ${esc(m.pwName)} • ${esc(m.stage)}</span>
                  <strong style="font-size:13.5px">${esc(m.title)}</strong>
                  <div class="muted" style="font-size:11.5px">Prerequisite: ${esc(m.prereq)}</div>
                  <button type="button" class="btn btn-sm btn-primary mt-1" data-pwgo="${m.pwGo}">Start Learning →</button>
                </div>
              `).join("")}
            </div>
          ` : `<div style="color:#34d399; font-weight:700">🎉 Incredible! You completed every milestone in this pathway! Add another goal above to keep climbing.</div>`}
        </div>

        <!-- SUBJECT-WISE PREREQUISITE PATHWAYS -->
        <div style="display:flex; flex-direction:column; gap:14px">
          ${pathways.map(pw => {
            const done = pw.chain.filter(s => st.checked[s.id]).length;
            const pct = Math.round((done / pw.chain.length) * 100);
            return `
              <div class="card" style="border-color:${pw.color}66">
                <div class="row-between mb-2" style="flex-wrap:wrap; gap:8px">
                  <div class="row" style="gap:8px"><span style="font-size:26px">${pw.icon}</span><div><h3 style="margin:0">${esc(pw.name)} Pathway</h3><div class="muted" style="font-size:12px">${done} / ${pw.chain.length} completed (${pct}%)</div></div></div>
                  <button type="button" class="btn btn-sm" data-pwgo="${pw.go}">Open ${esc(pw.name)} →</button>
                </div>
                <div style="display:flex; flex-direction:column; gap:8px">
                  ${pw.chain.map((step, i) => {
                    const isDone = Boolean(st.checked[step.id]);
                    const prevDone = i === 0 || Boolean(st.checked[pw.chain[i - 1].id]);
                    return `
                      <label style="display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:10px; border:1px solid ${isDone ? "#10b98188" : prevDone ? pw.color + "55" : "var(--border)"}; background:${isDone ? "rgba(16,185,129,0.10)" : "rgba(15,23,42,0.45)"}; cursor:pointer">
                        <input type="checkbox" data-pwchk="${step.id}" ${isDone ? "checked" : ""} />
                        <div style="flex:1">
                          <div style="font-weight:700; font-size:13.5px; text-decoration:${isDone ? "line-through" : "none"}">${esc(step.title)}</div>
                          <div class="muted" style="font-size:11.5px">Stage: <strong>${esc(step.stage)}</strong> • Prerequisite: ${esc(step.prereq)}</div>
                        </div>
                        <span class="chip ${isDone ? "success" : prevDone ? "primary" : ""}" style="font-size:10.5px">${isDone ? "✓ DONE" : prevDone ? "READY" : "NEXT"}</span>
                      </label>
                    `;
                  }).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      container.querySelector("#pwGrade").onchange = e => { const n = loadStore(); n.grade = e.target.value; saveStore(n); paint(); };
      container.querySelector("#pwCurr").onchange = e => { const n = loadStore(); n.curriculum = e.target.value; saveStore(n); paint(); };
      container.querySelectorAll("[data-pwgoal]").forEach(b => b.onclick = () => {
        const n = loadStore();
        const g = b.dataset.pwgoal;
        if (n.goals.includes(g)) {
          if (n.goals.length > 1) n.goals = n.goals.filter(x => x !== g);
        } else n.goals.push(g);
        saveStore(n); paint();
      });
      container.querySelectorAll("[data-pwchk]").forEach(chk => chk.onchange = () => {
        const n = loadStore();
        n.checked[chk.dataset.pwchk] = chk.checked;
        saveStore(n);
        if (chk.checked) { onXP?.(20, `pw:${chk.dataset.pwchk}`); toast?.("Milestone completed! +20 XP! 🎯", "success"); }
        paint();
      });
      container.querySelectorAll("[data-pwgo]").forEach(b => b.onclick = () => onNavigate?.(b.dataset.pwgo));
      container.querySelector("#pwExport").onclick = () => {
        const lines = [
          `ATLAS PATHWAYS — ${st.grade} (${st.curriculum})`,
          `Goals: ${st.goals.join(", ")}`,
          `Overall Syllabus Progress: ${completedCount}/${allSteps.length} (${totalPct}%)`,
          "",
          ...pathways.flatMap(pw => [`[${pw.name}]`, ...pw.chain.map(s => `  ${st.checked[s.id] ? "[x]" : "[ ]"} (${s.stage}) ${s.title}  | Prereq: ${s.prereq}`), ""])
        ];
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
        a.download = `atlas-pathway-${st.grade.replace(/\s+/g, "-").toLowerCase()}.txt`;
        a.click();
      };
      container.querySelector("#pwAskAI").onclick = async () => {
        aiLoading = true; paint();
        const msg = `Give 3 concise next-step study recommendations for a ${st.grade} (${st.curriculum}) student targeting: ${st.goals.join(", ")}. Completed ${completedCount}/${allSteps.length} pathway milestones and ${doneLessons.length} Atlas lessons. Next ready topics: ${nextMilestones.slice(0, 3).map(m => m.title).join("; ")}.`;
        try {
          const res = await fetch(GEMINI_PROXY, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: msg }) });
          const data = await res.json().catch(() => ({}));
          aiAdvice = res.ok && data?.text ? data.text : `Offline Strategy:\n1. Start with "${nextMilestones[0]?.title || "your first Foundation milestone"}".\n2. Pair each chapter with 1 interactive lab or 3D video.\n3. Check off milestones weekly to track ${totalPct}% → 100%!`;
        } catch (_) {
          aiAdvice = `Offline Strategy:\n1. Start with "${nextMilestones[0]?.title || "your first Foundation milestone"}".\n2. Pair each chapter with 1 interactive lab or 3D video.\n3. Check off milestones weekly to track ${totalPct}% → 100%!`;
        }
        aiLoading = false; paint();
      };
    };

    paint();
  }

  return { render };
})();
