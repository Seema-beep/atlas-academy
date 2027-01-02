/* =====================================================================
   ATLAS ACADEMY — ATLAS UNIVERSE (Central Digital Campus)
   Interactive animated orbital campus map connecting 7 Learning Worlds:
   - Mathematics World       - Science World         - Technology World
   - Space World             - Research World        - Innovation World
   - Competitive Exams World
   Each world features its own Lessons, Challenges, Projects & Achievements!
   ZERO fake/invented names — 100% real curriculum & learner progress!
   ===================================================================== */

window.AtlasUniverse = (() => {
  const STORE_KEY = "atlas_universe_state_v1";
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
        challengesDone: s.challengesDone && typeof s.challengesDone === "object" ? s.challengesDone : {},
        projectsDone: s.projectsDone && typeof s.projectsDone === "object" ? s.projectsDone : {},
        worldsVisited: s.worldsVisited && typeof s.worldsVisited === "object" ? s.worldsVisited : {}
      };
    } catch (_) {
      return { challengesDone: {}, projectsDone: {}, worldsVisited: {} };
    }
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  const WORLDS = [
    {
      id: "math", name: "Mathematics World", short: "Maths", icon: "📐", color: "#6366f1", glow: "#a5b4fc",
      tagline: "Master numbers, algebra, geometry, calculus & speed Abacus.",
      subjectHints: ["math", "abacus", "olymp", "algebra", "geom"],
      quickLinks: [{ label: "Open Maths Subjects", go: "library" }, { label: "Flash Anzan Arena", go: "ultimate" }, { label: "NCERT Maths", go: "ncert" }],
      challenges: [
        { id: "mc1", q: "What is the sum of interior angles of a regular hexagon?", opts: ["540°", "720°", "900°", "1080°"], ans: 1, exp: "(n−2)×180° = (6−2)×180° = 720°." },
        { id: "mc2", q: "Solve for x: 3x − 7 = 20", opts: ["7", "8", "9", "10"], ans: 2, exp: "3x = 27 → x = 9." }
      ],
      projects: [
        { id: "mp1", title: "Golden Ratio Nature Photo Log", desc: "Measure ratios in leaves, spirals, or architecture around you and test how close they come to φ ≈ 1.618." },
        { id: "mp2", title: "Abacus Speed Drill Tracker", desc: "Time 10 mental addition sets over 5 days and plot your accuracy & speed improvement curve." }
      ],
      badges: [
        { id: "mb1", title: "Number Explorer", req: "Visit Mathematics World" },
        { id: "mb2", title: "Equation Solver", req: "Solve both Maths World challenges" },
        { id: "mb3", title: "Geometry Builder", req: "Complete 1 Maths World project" }
      ]
    },
    {
      id: "science", name: "Science World", short: "Science", icon: "🔬", color: "#10b981", glow: "#6ee7b7",
      tagline: "Experiment with Physics, Chemistry, Biology & NCERT labs.",
      subjectHints: ["phys", "chem", "bio", "science", "health"],
      quickLinks: [{ label: "22 Interactive Labs", go: "labs" }, { label: "NCERT Science (6–10)", go: "ncert" }, { label: "Atlas Science Fair", go: "arena", opts: { arenaTab: "fair" } }],
      challenges: [
        { id: "sc1", q: "Which gas turns limewater milky during a classic chemistry test?", opts: ["Oxygen", "Hydrogen", "Carbon Dioxide", "Nitrogen"], ans: 2, exp: "CO₂ reacts with Ca(OH)₂ to form insoluble white CaCO₃!" },
        { id: "sc2", q: "Which organ pumps oxygenated blood into the aorta?", opts: ["Right Atrium", "Left Ventricle", "Right Ventricle", "Left Atrium"], ans: 1, exp: "The muscular left ventricle pumps oxygen-rich blood to the entire body." }
      ],
      projects: [
        { id: "sp1", title: "Kitchen Acid-Base Indicator Lab", desc: "Test turmeric or hibiscus water with lemon, vinegar, soap & baking soda — record pH color shifts." },
        { id: "sp2", title: "Simple Electromagnet Strength Test", desc: "Wrap 20 vs 40 coils around an iron nail and count how many paperclips each lifts." }
      ],
      badges: [
        { id: "sb1", title: "Lab Initiate", req: "Visit Science World" },
        { id: "sb2", title: "Experiment Ace", req: "Solve both Science World challenges" },
        { id: "sb3", title: "Young Scientist", req: "Complete 1 Science World project" }
      ]
    },
    {
      id: "tech", name: "Technology World", short: "Tech & AI", icon: "💻", color: "#06b6d4", glow: "#67e8f9",
      tagline: "Build with Python, HTML/CSS, AI thinking & robotics logic.",
      subjectHints: ["cs", "code", "ai", "robot", "tech", "web"],
      quickLinks: [{ label: "Coding Studio", go: "studios" }, { label: "AI Learning Hub", go: "aihub" }, { label: "Robot Logic Sim", go: "future", opts: { futureTab: "skills" } }],
      challenges: [
        { id: "tc1", q: "What is the decimal value of the binary number 10110?", opts: ["18", "20", "22", "26"], ans: 2, exp: "16 + 4 + 2 = 22." },
        { id: "tc2", q: "Which CSS property switches a container into a flexible row/column layout?", opts: ["position: flex", "display: flex", "float: flex", "layout: flex"], ans: 1, exp: "`display: flex;` enables Flexbox layout." }
      ],
      projects: [
        { id: "tp1", title: "Personal Study Dashboard Page", desc: "Use the Atlas Coding Studio to build a clean HTML/CSS page displaying your goals and favorite subjects." },
        { id: "tp2", title: "AI Study Prompt Playbook", desc: "Write 5 reusable prompts that help explain tough chapters, create quizzes, and check mistakes." }
      ],
      badges: [
        { id: "tb1", title: "Digital Citizen", req: "Visit Technology World" },
        { id: "tb2", title: "Code Challenger", req: "Solve both Technology World challenges" },
        { id: "tb3", title: "AI Builder", req: "Complete 1 Technology World project" }
      ]
    },
    {
      id: "space", name: "Space World", short: "Space", icon: "🚀", color: "#8b5cf6", glow: "#c4b5fd",
      tagline: "Explore planets, rockets, orbital mechanics & ISRO missions.",
      subjectHints: ["astro", "space", "geo"],
      quickLinks: [{ label: "Atlas Space Centre", go: "studios" }, { label: "Kaaji 3D Videos", go: "videos" }, { label: "Reference Vault", go: "reference" }],
      challenges: [
        { id: "spc1", q: "Which ISRO mission successfully landed near the Moon's south pole in 2023?", opts: ["Chandrayaan-1", "Chandrayaan-2", "Chandrayaan-3", "Mangalyaan"], ans: 2, exp: "Chandrayaan-3's Vikram lander made a historic soft landing on August 23, 2023!" },
        { id: "spc2", q: "What is the approximate escape velocity needed to leave Earth's gravity?", opts: ["3.4 km/s", "7.9 km/s", "11.2 km/s", "29.8 km/s"], ans: 2, exp: "Escape velocity at Earth's surface is about 11.2 km/s." }
      ],
      projects: [
        { id: "spp1", title: "Scale Solar System Distance Map", desc: "Pick a classroom/room length and calculate scaled AU positions for all 8 planets." },
        { id: "spp2", title: "30-Day Moon Phase Observation Journal", desc: "Sketch the Moon's shape every few nights and label waxing, full, waning & new phases." }
      ],
      badges: [
        { id: "spb1", title: "Star Gazer", req: "Visit Space World" },
        { id: "spb2", title: "Orbital Navigator", req: "Solve both Space World challenges" },
        { id: "spb3", title: "Mission Planner", req: "Complete 1 Space World project" }
      ]
    },
    {
      id: "research", name: "Research World", short: "Research", icon: "📚", color: "#f59e0b", glow: "#fde68a",
      tagline: "Turn curiosity into structured evidence, data & discoveries.",
      subjectHints: ["hist", "econ", "psych", "bio", "lang"],
      quickLinks: [{ label: "Atlas Research Hub", go: "studios" }, { label: "Digital Library", go: "institute", opts: { instTab: "library" } }, { label: "Smart Reports", go: "institute", opts: { instTab: "reports" } }],
      challenges: [
        { id: "rc1", q: "In a fair scientific experiment, what do we call the single variable you intentionally change?", opts: ["Control Variable", "Independent Variable", "Dependent Variable", "Bias"], ans: 1, exp: "The independent variable is the one you test; the dependent variable is what you measure." },
        { id: "rc2", q: "Which source is generally the MOST reliable for verifying scientific facts?", opts: ["Unverified rumor", "Peer-reviewed journal / NCERT textbook", "Anonymous meme", "Clickbait ad"], ans: 1, exp: "Peer-reviewed studies & official textbooks undergo expert verification." }
      ],
      projects: [
        { id: "rp1", title: "Mini Literature Summary Sheet", desc: "Research one real Indian scientist (e.g., C.V. Raman or Kalpana Chawla) with 3 verified sources." },
        { id: "rp2", title: "Home Electricity Audit Report", desc: "Log which appliances run longest over 3 days and propose 2 realistic ways to save energy." }
      ],
      badges: [
        { id: "rb1", title: "Curious Scholar", req: "Visit Research World" },
        { id: "rb2", title: "Evidence Detective", req: "Solve both Research World challenges" },
        { id: "rb3", title: "Published Thinker", req: "Complete 1 Research World project" }
      ]
    },
    {
      id: "innovation", name: "Innovation World", short: "Innovate", icon: "💡", color: "#ec4899", glow: "#f9a8d4",
      tagline: "Design solutions, prototype ideas, pitch clearly & lead change.",
      subjectHints: ["bus", "econ", "speak", "art", "music"],
      quickLinks: [{ label: "Atlas Innovation Lab", go: "future", opts: { futureTab: "innovation" } }, { label: "Student Portfolio", go: "future", opts: { futureTab: "portfolio" } }, { label: "Creative Studio", go: "studios" }],
      challenges: [
        { id: "ic1", q: "What is the FIRST step of Design Thinking?", opts: ["Build final product", "Empathize with users", "Launch ads", "Ignore feedback"], ans: 1, exp: "Understanding real user needs first leads to useful, impactful inventions!" },
        { id: "ic2", q: "What does MVP stand for when building an early student prototype?", opts: ["Maximum Value Prize", "Minimum Viable Product", "Most Verified Page", "Mobile Video Player"], ans: 1, exp: "An MVP is the simplest working version used to test and improve your idea." }
      ],
      projects: [
        { id: "ip1", title: "Solve One Daily School Problem", desc: "Write a 1-page Problem → Solution → Prototype plan in the Atlas Innovation Lab." },
        { id: "ip2", title: "60-Second Elevator Pitch", desc: "Use the Future Skills pitch timer to rehearse explaining your idea cleanly in under 1 minute." }
      ],
      badges: [
        { id: "ib1", title: "Idea Spark", req: "Visit Innovation World" },
        { id: "ib2", title: "Prototype Thinker", req: "Solve both Innovation World challenges" },
        { id: "ib3", title: "Changemaker", req: "Complete 1 Innovation World project" }
      ]
    },
    {
      id: "exams", name: "Competitive Exams World", short: "Exams", icon: "🏆", color: "#eab308", glow: "#fde047",
      tagline: "Train for JEE, NEET, Olympiads, Abacus & school championships.",
      subjectHints: ["olymp", "math", "phys", "chem", "bio"],
      quickLinks: [{ label: "JEE Models (₹2,399)", go: "jee" }, { label: "NEET Models (₹2,399)", go: "neet" }, { label: "Olympiad / Arena", go: "arena" }],
      challenges: [
        { id: "ec1", q: "Which exam strategy usually maximizes score in timed negative-marking exams?", opts: ["Guess every blank blindly", "Solve high-confidence questions first", "Spend 20 mins on Q1", "Skip checking units"], ans: 1, exp: "Banking sure-shot questions first builds score & confidence while avoiding penalties." },
        { id: "ec2", q: "How often should you use spaced repetition flashcards for long-term exam memory?", opts: ["Once before exam night", "At increasing intervals over days/weeks", "Never review old topics", "Only read passively"], ans: 1, exp: "Spaced retrieval locks concepts into long-term memory!" }
      ],
      projects: [
        { id: "ep1", title: "Personal Mistake Notebook", desc: "Record 10 tricky quiz questions you missed, write why, and re-solve them 3 days later." },
        { id: "ep2", title: "Weekly Mock + Review Plan", desc: "Complete 1 timed mock session in Ultimate Arena and review every weak subject." }
      ],
      badges: [
        { id: "eb1", title: "Contender", req: "Visit Competitive Exams World" },
        { id: "eb2", title: "Strategy Pro", req: "Solve both Exams World challenges" },
        { id: "eb3", title: "Exam Warrior", req: "Complete 1 Exams World project" }
      ]
    }
  ];

  function worldStats(w, st) {
    const cDone = w.challenges.filter(c => st.challengesDone[c.id]).length;
    const pDone = w.projects.filter(p => st.projectsDone[p.id]).length;
    const visited = st.worldsVisited[w.id] ? 1 : 0;
    const earned = [
      visited ? 1 : 0,
      cDone === w.challenges.length ? 1 : 0,
      pDone >= 1 ? 1 : 0
    ].reduce((a, b) => a + b, 0);
    const pct = Math.round(((cDone + pDone) / (w.challenges.length + w.projects.length)) * 100);
    return { cDone, pDone, visited, earned, pct };
  }

  function render(container, { state, onNavigate, onXP, toast, initialWorld = null }) {
    stop();
    let activeWorldId = initialWorld;
    let wTab = "lessons";

    const paint = () => {
      stop();
      const st = loadStore();

      /* ================= INSIDE A WORLD ================= */
      if (activeWorldId) {
        const w = WORLDS.find(x => x.id === activeWorldId) || WORLDS[0];
        if (!st.worldsVisited[w.id]) { st.worldsVisited[w.id] = true; saveStore(st); }
        const ws = worldStats(w, st);
        const matchingSubjects = (window.ATLAS_SUBJECTS || []).filter(sub =>
          w.subjectHints.some(h => `${sub.id} ${sub.name}`.toLowerCase().includes(h))
        );
        const matchingLessons = matchingSubjects.flatMap(sub =>
          (sub.lessons || []).slice(0, 3).map(l => ({ sub, lesson: l }))
        ).slice(0, 9);

        container.innerHTML = `
          <div class="card mb-2" style="background:linear-gradient(130deg,${w.color}33,rgba(15,23,42,0.88)); border-color:${w.color}88">
            <div class="row-between" style="flex-wrap:wrap; gap:12px">
              <div class="row" style="gap:14px; align-items:center">
                <button type="button" class="btn btn-sm" id="uvBack">← Campus Map</button>
                <span style="font-size:40px">${w.icon}</span>
                <div>
                  <h1 style="margin:0; font-size:24px">${esc(w.name)}</h1>
                  <div class="muted" style="font-size:13px">${esc(w.tagline)}</div>
                </div>
              </div>
              <div class="row" style="gap:8px; flex-wrap:wrap">
                <span class="chip accent">${ws.pct}% World Progress</span>
                <span class="chip warn">🏅 ${ws.earned} / 3 Badges</span>
              </div>
            </div>
            <div class="row mt-2" style="gap:7px; flex-wrap:wrap">
              ${w.quickLinks.map((lk, i) => `<button type="button" class="btn btn-sm btn-primary" data-uwql="${i}">${esc(lk.label)} →</button>`).join("")}
            </div>
          </div>

          <div class="row mb-2" style="gap:7px; flex-wrap:wrap">
            <button type="button" class="wc-fpill ${wTab === "lessons" ? "active" : ""}" data-utab="lessons">📖 Lessons (${matchingLessons.length})</button>
            <button type="button" class="wc-fpill ${wTab === "challenges" ? "active" : ""}" data-utab="challenges">⚡ Challenges (${ws.cDone}/${w.challenges.length})</button>
            <button type="button" class="wc-fpill ${wTab === "projects" ? "active" : ""}" data-utab="projects">🛠️ Projects (${ws.pDone}/${w.projects.length})</button>
            <button type="button" class="wc-fpill ${wTab === "achievements" ? "active" : ""}" data-utab="achievements">🏅 Achievements (${ws.earned}/3)</button>
          </div>
          <div id="worldBody"></div>
        `;

        container.querySelector("#uvBack").onclick = () => { activeWorldId = null; paint(); };
        container.querySelectorAll("[data-utab]").forEach(b => b.onclick = () => { wTab = b.dataset.utab; paint(); });
        container.querySelectorAll("[data-uwql]").forEach(b => b.onclick = () => {
          const lk = w.quickLinks[Number(b.dataset.uwql)];
          onNavigate?.(lk.go, lk.opts || {});
        });

        const wb = container.querySelector("#worldBody");

        if (wTab === "lessons") {
          wb.innerHTML = matchingLessons.length ? `
            <div class="grid-3" style="gap:12px">
              ${matchingLessons.map(({ sub, lesson }) => {
                const done = (state?.completedLessons || []).includes(lesson.id);
                return `
                  <div class="card interactive" data-uwles="${esc(sub.id)}" data-uwlid="${esc(lesson.id)}" style="border-color:${done ? "rgba(16,185,129,0.5)" : "var(--border)"}">
                    <div class="row-between mb-1">
                      <span class="chip">${esc(sub.icon || "📘")} ${esc(sub.name)}</span>
                      ${done ? `<span class="chip success">✓ DONE</span>` : ""}
                    </div>
                    <strong style="font-size:14px">${esc(lesson.title)}</strong>
                    <div class="muted mt-1" style="font-size:12px">${esc((lesson.summary || "Interactive lesson & PPT").slice(0, 88))}</div>
                    <button type="button" class="btn btn-sm btn-primary mt-2" style="width:100%">Start Lesson →</button>
                  </div>
                `;
              }).join("")}
            </div>
          ` : `<div class="card" style="padding:22px">Use the quick-launch buttons above to explore all courses and tools inside ${esc(w.name)}!</div>`;
          wb.querySelectorAll("[data-uwles]").forEach(el => el.onclick = () => {
            onNavigate?.("library", { subjectId: el.dataset.uwles, lessonId: el.dataset.uwlid });
          });
        }

        if (wTab === "challenges") {
          wb.innerHTML = `
            <div style="display:flex; flex-direction:column; gap:14px">
              ${w.challenges.map((ch, ci) => {
                const solved = Boolean(st.challengesDone[ch.id]);
                return `
                  <div class="card" style="border-color:${solved ? "rgba(16,185,129,0.55)" : w.color + "66"}">
                    <div class="row-between mb-1">
                      <span class="chip primary">CHALLENGE ${ci + 1}</span>
                      <span class="chip ${solved ? "success" : "warn"}">${solved ? "✓ SOLVED (+25 XP)" : "+25 XP"}</span>
                    </div>
                    <h3 style="margin:6px 0 12px">${esc(ch.q)}</h3>
                    <div style="display:flex; flex-direction:column; gap:7px">
                      ${ch.opts.map((o, oi) => `
                        <button type="button" class="quiz-opt ${solved && oi === ch.ans ? "correct" : ""}" data-uch="${ch.id}" data-uans="${oi}" ${solved ? "disabled" : ""}>
                          <span class="opt-letter">${String.fromCharCode(65 + oi)}</span>
                          <span>${esc(o)}</span>
                        </button>
                      `).join("")}
                    </div>
                    <div id="ufb-${ch.id}">${solved ? `<div class="quiz-explain mt-2">${esc(ch.exp)}</div>` : ""}</div>
                  </div>
                `;
              }).join("")}
            </div>
          `;
          wb.querySelectorAll("[data-uch]").forEach(btn => btn.onclick = () => {
            const cid = btn.dataset.uch;
            const pick = Number(btn.dataset.uans);
            const ch = w.challenges.find(x => x.id === cid);
            if (!ch) return;
            const ok = pick === ch.ans;
            wb.querySelectorAll(`[data-uch="${cid}"]`).forEach((b, i) => {
              b.disabled = true;
              if (i === ch.ans) b.classList.add("correct");
              else if (i === pick) b.classList.add("wrong");
            });
            wb.querySelector(`#ufb-${cid}`).innerHTML = `<div class="quiz-explain mt-2"><strong>${ok ? "Spot on! +25 XP 🎉" : "Check the explanation:"}</strong> ${esc(ch.exp)}</div>`;
            if (ok) {
              const cur = loadStore();
              cur.challengesDone[cid] = true;
              saveStore(cur);
              onXP?.(25, `univ:${cid}`);
              toast?.(`${w.name} challenge solved! +25 XP!`, "success");
            }
          });
        }

        if (wTab === "projects") {
          wb.innerHTML = `
            <div class="grid-2" style="gap:14px">
              ${w.projects.map(p => {
                const done = Boolean(st.projectsDone[p.id]);
                return `
                  <div class="card" style="border-color:${done ? "rgba(16,185,129,0.55)" : "var(--border)"}">
                    <div class="row-between mb-1">
                      <span class="chip accent">HANDS-ON PROJECT</span>
                      <span class="chip ${done ? "success" : "warn"}">${done ? "✓ COMPLETED" : "+60 XP"}</span>
                    </div>
                    <h3 style="margin:6px 0">${esc(p.title)}</h3>
                    <p class="muted" style="font-size:13.5px; line-height:1.5">${esc(p.desc)}</p>
                    <button type="button" class="btn btn-sm ${done ? "" : "btn-primary"}" data-uproj="${p.id}">${done ? "✓ Completed" : "Mark Project Completed (+60 XP)"}</button>
                  </div>
                `;
              }).join("")}
            </div>
          `;
          wb.querySelectorAll("[data-uproj]").forEach(b => b.onclick = () => {
            const cur = loadStore();
            if (!cur.projectsDone[b.dataset.uproj]) {
              cur.projectsDone[b.dataset.uproj] = true;
              saveStore(cur);
              onXP?.(60, `univp:${b.dataset.uproj}`);
              toast?.(`Project completed inside ${w.name}! +60 XP!`, "success");
              paint();
            }
          });
        }

        if (wTab === "achievements") {
          const unlockedFlags = [true, ws.cDone === w.challenges.length, ws.pDone >= 1];
          wb.innerHTML = `
            <div class="grid-3" style="gap:14px">
              ${w.badges.map((bd, i) => `
                <div class="card" style="text-align:center; border-color:${unlockedFlags[i] ? w.color : "var(--border)"}; opacity:${unlockedFlags[i] ? 1 : 0.6}">
                  <div style="font-size:38px">${unlockedFlags[i] ? w.icon : "🔒"}</div>
                  <h3 style="margin:8px 0 4px">${esc(bd.title)}</h3>
                  <div class="muted" style="font-size:12px; margin-bottom:8px">${esc(bd.req)}</div>
                  <span class="chip ${unlockedFlags[i] ? "success" : ""}">${unlockedFlags[i] ? "✓ UNLOCKED" : "LOCKED"}</span>
                </div>
              `).join("")}
            </div>
          `;
        }
        return;
      }

      /* ================= CENTRAL CAMPUS MAP ================= */
      const totalEarned = WORLDS.reduce((acc, w) => acc + worldStats(w, st).earned, 0);
      const totalPct = Math.round(WORLDS.reduce((acc, w) => acc + worldStats(w, st).pct, 0) / WORLDS.length);

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🌌 Atlas Universe — Digital Campus</h1>
            <p class="view-sub">Enter <strong>7 interactive learning worlds</strong> — each with its own lessons, challenges, projects &amp; achievements!</p>
          </div>
          <div class="row" style="gap:8px; flex-wrap:wrap">
            <span class="chip accent">🌍 7 Worlds</span>
            <span class="chip warn">🏅 ${totalEarned} / ${WORLDS.length * 3} Badges</span>
            <span class="chip success">${totalPct}% Universe Mastery</span>
          </div>
        </div>

        <div class="card mb-2" style="padding:10px; position:relative; overflow:hidden; background:#050816; border-color:rgba(99,102,241,0.45)">
          <canvas id="univCanvas" width="980" height="330" style="width:100%; height:auto; display:block; cursor:pointer; border-radius:10px"></canvas>
          <div style="position:absolute; bottom:18px; left:22px; font-size:12px; color:#cbd5e1; background:rgba(15,23,42,0.78); padding:5px 11px; border-radius:99px; border:1px solid rgba(56,189,248,0.35)">✨ Click any orbiting world portal above (or a card below) to enter!</div>
        </div>

        <div class="grid-3" style="gap:14px">
          ${WORLDS.map(w => {
            const ws = worldStats(w, st);
            return `
              <div class="card interactive" data-enter-world="${w.id}" style="border-color:${w.color}66; background:linear-gradient(145deg,${w.color}18,rgba(15,23,42,0.72)); display:flex; flex-direction:column; gap:8px">
                <div class="row-between">
                  <span style="font-size:32px">${w.icon}</span>
                  <span class="chip" style="border-color:${w.color}88">${ws.pct}%</span>
                </div>
                <h3 style="margin:0">${esc(w.name)}</h3>
                <p class="muted" style="margin:0; font-size:12.6px; flex:1">${esc(w.tagline)}</p>
                <div style="height:6px; background:rgba(255,255,255,0.1); border-radius:99px; overflow:hidden">
                  <div style="height:100%; width:${ws.pct}%; background:${w.color}"></div>
                </div>
                <div class="row-between muted" style="font-size:11.5px">
                  <span>⚡ ${ws.cDone}/${w.challenges.length} • 🛠️ ${ws.pDone}/${w.projects.length}</span>
                  <span>🏅 ${ws.earned}/3</span>
                </div>
                <button type="button" class="btn btn-sm btn-primary" style="width:100%; background:${w.color}; border-color:${w.color}">Enter World →</button>
              </div>
            `;
          }).join("")}
        </div>
      `;

      container.querySelectorAll("[data-enter-world]").forEach(el => {
        el.onclick = () => { activeWorldId = el.dataset.enterWorld; wTab = "lessons"; paint(); };
      });

      // Live animated Orbital Digital Campus Canvas
      const canvas = container.querySelector("#univCanvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      let hoveredId = null;
      let nodes = [];

      const draw = (now) => {
        if (!canvas.isConnected) { stop(); return; }
        const t = now * 0.001;
        const W = canvas.width, H = canvas.height;
        const cx = W / 2, cy = H / 2;

        // Deep cosmic campus backdrop
        const bg = ctx.createRadialGradient(cx, cy, 12, cx, cy, W * 0.62);
        bg.addColorStop(0, "#1e1b4b"); bg.addColorStop(0.55, "#0b1128"); bg.addColorStop(1, "#040712");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

        // Twinkling stars
        for (let i = 0; i < 65; i++) {
          const sx = (i * 173.3) % W, sy = (i * 97.7) % H;
          ctx.fillStyle = `rgba(226,232,240,${0.25 + 0.55 * Math.abs(Math.sin(t * 1.4 + i))})`;
          ctx.beginPath(); ctx.arc(sx, sy, 0.9 + (i % 3) * 0.5, 0, Math.PI * 2); ctx.fill();
        }

        // Orbit rings
        ctx.strokeStyle = "rgba(99,102,241,0.28)"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(cx, cy, 385, 118, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = "rgba(56,189,248,0.18)";
        ctx.beginPath(); ctx.ellipse(cx, cy, 225, 76, 0, 0, Math.PI * 2); ctx.stroke();

        // Central Atlas Citadel
        const cPulse = 1 + Math.sin(t * 2.4) * 0.05;
        const cg = ctx.createRadialGradient(cx - 10, cy - 10, 6, cx, cy, 46 * cPulse);
        cg.addColorStop(0, "#fef08a"); cg.addColorStop(0.55, "#6366f1"); cg.addColorStop(1, "rgba(99,102,241,0)");
        ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, 48 * cPulse, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(cx, cy, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fde047"; ctx.font = "800 10.5px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
        ctx.fillText("ATLAS", cx, cy - 2); ctx.fillText("CAMPUS", cx, cy + 12);

        // Orbiting 7 Learning World Portals
        nodes = WORLDS.map((w, i) => {
          const ang = (i / WORLDS.length) * Math.PI * 2 + t * 0.14 - Math.PI / 2;
          const x = cx + Math.cos(ang) * 375;
          const y = cy + Math.sin(ang) * 112;
          const isH = hoveredId === w.id;
          // Energy beam to central campus
          ctx.strokeStyle = isH ? w.glow : w.color + "44"; ctx.lineWidth = isH ? 2.4 : 1.2;
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
          // Portal orb
          const r = isH ? 31 : 25;
          const pg = ctx.createRadialGradient(x - 6, y - 6, 3, x, y, r + 10);
          pg.addColorStop(0, w.glow); pg.addColorStop(0.65, w.color); pg.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(x, y, r + 10, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#0b1224"; ctx.strokeStyle = isH ? "#ffffff" : w.glow; ctx.lineWidth = isH ? 2.8 : 1.8;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.font = `${isH ? 20 : 17}px sans-serif`;
          ctx.fillText(w.icon, x, y + 6);
          ctx.fillStyle = "#f8fafc"; ctx.font = "700 11px 'Segoe UI', sans-serif";
          ctx.fillText(w.short, x, y + r + 15);
          return { id: w.id, x, y, r: r + 10 };
        });
        ctx.textAlign = "left";
        rafId = requestAnimationFrame(draw);
      };

      const canvasCoords = (e) => {
        const rect = canvas.getBoundingClientRect();
        return {
          mx: (e.clientX - rect.left) * (canvas.width / rect.width),
          my: (e.clientY - rect.top) * (canvas.height / rect.height)
        };
      };
      canvas.onmousemove = (e) => {
        const { mx, my } = canvasCoords(e);
        const hit = nodes.find(n => Math.hypot(mx - n.x, my - n.y) <= n.r);
        hoveredId = hit ? hit.id : null;
      };
      canvas.onclick = (e) => {
        const { mx, my } = canvasCoords(e);
        const hit = nodes.find(n => Math.hypot(mx - n.x, my - n.y) <= n.r);
        if (hit) { activeWorldId = hit.id; wTab = "lessons"; paint(); }
      };

      rafId = requestAnimationFrame(draw);
    };

    paint();
  }

  return { render, stop };
})();
