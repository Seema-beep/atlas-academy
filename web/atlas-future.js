/* =====================================================================
   ATLAS ACADEMY — Future & Careers Hub (Pillars 18–21)
   18. Career Explorer (engineering, medicine, research, law, civil services & more)
   19. Future Skills Centre (AI, robotics, communication & problem-solving)
   20. Student Portfolio (100% real account-backed projects, certs & achievements)
   21. Atlas Innovation Lab (turn ideas into real projects & publish to Science Fair)
   ===================================================================== */

window.AtlasFuture = (() => {
  const STORE_KEY = "atlas_future_state_v1";
  const ARENA_KEY = "atlas_arena_state_v1";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        savedCareers: Array.isArray(s.savedCareers) ? s.savedCareers : [],
        skillsDone: s.skillsDone && typeof s.skillsDone === "object" ? s.skillsDone : {},
        innovations: Array.isArray(s.innovations) ? s.innovations : [],
        achievements: Array.isArray(s.achievements) ? s.achievements : []
      };
    } catch (_) {
      return { savedCareers: [], skillsDone: {}, innovations: [], achievements: [] };
    }
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function loadArenaProjects() {
    try {
      const a = JSON.parse(localStorage.getItem(ARENA_KEY) || "{}");
      return Array.isArray(a.userProjects) ? a.userProjects : [];
    } catch (_) { return []; }
  }

  function pushToScienceFair(proj, authorName) {
    try {
      const a = JSON.parse(localStorage.getItem(ARENA_KEY) || "{}");
      if (!Array.isArray(a.userProjects)) a.userProjects = [];
      a.userProjects.unshift({
        id: "sf-inn-" + Date.now(),
        title: proj.title,
        author: authorName || "Atlas Scholar",
        grade: proj.category || "Innovation Lab",
        school: a.mySchool || "Atlas Academy",
        cat: proj.fairCat || "Coding & AI",
        icon: "💡",
        likes: 0,
        hypothesis: proj.problem,
        method: proj.plan || proj.solution,
        result: proj.impact || "Prototype developed in Atlas Innovation Lab.",
        createdAt: Date.now()
      });
      localStorage.setItem(ARENA_KEY, JSON.stringify(a));
      return true;
    } catch (_) { return false; }
  }

  /* -------------------------------------------------------------------
     18. CAREER EXPLORER DATA
     ------------------------------------------------------------------- */
  const CAREERS = [
    { id: "eng", icon: "⚙️", name: "Engineering", stream: "PCM (Physics, Chemistry, Maths)", exams: "JEE Main / Advanced, BITSAT, State CETs", degree: "B.Tech / B.E. (4 yrs)", roles: ["Software Engineer", "Aerospace Engineer", "Mechanical / Civil Engineer", "Robotics Engineer"], skills: ["Problem Solving", "Mathematics", "CAD / Coding", "Systems Design"], desc: "Design machines, bridges, chips, rockets, and software systems that power modern life.", go: "jee", goLabel: "Explore JEE Models →" },
    { id: "med", icon: "🩺", name: "Medicine & Healthcare", stream: "PCB (Physics, Chemistry, Biology)", exams: "NEET-UG, AIIMS / JIPMER (via NEET)", degree: "MBBS (5.5 yrs) / BDS / B.Pharm", roles: ["Physician / Surgeon", "Pediatrician", "Cardiologist", "Medical Researcher"], skills: ["Biology & Anatomy", "Empathy", "Attention to Detail", "Decision Under Pressure"], desc: "Diagnose illness, perform surgeries, save lives, and advance global public health.", go: "neet", goLabel: "Explore NEET Models →" },
    { id: "res", icon: "🔬", name: "Scientific Research", stream: "PCM / PCB / Pure Sciences", exams: "IISER IAT, NEST, CUET, KVPY/INSPIRE, GATE", degree: "BS-MS / B.Sc + M.Sc + Ph.D.", roles: ["Astrophysicist", "Biotechnologist", "Quantum Physicist", "Climate Scientist"], skills: ["Experimental Design", "Statistics", "Curiosity", "Academic Writing"], desc: "Discover new laws of nature, invent medicines, and explore space and materials at labs like ISRO & IISc.", go: "labs", goLabel: "Open Science Labs →" },
    { id: "law", icon: "⚖️", name: "Law & Judiciary", stream: "Any Stream (Arts / Commerce / Science)", exams: "CLAT, AILET, LSAT-India, Judiciary Exams", degree: "BA LL.B / BBA LL.B (5 yrs) or LL.B (3 yrs)", roles: ["Advocate", "Corporate Counsel", "Constitutional Lawyer", "Judge / Magistrate"], skills: ["Critical Reading", "Argumentation", "Ethics", "Legal Writing"], desc: "Protect rights, interpret constitutions, resolve disputes, and shape fair public policy.", go: "studios", goLabel: "Open Language Studio →" },
    { id: "civil", icon: "🏛️", name: "Civil Services (IAS / IPS / IFS)", stream: "Any Stream + Graduation", exams: "UPSC CSE, State PSC (APSC, etc.)", degree: "Any Bachelor's Degree + UPSC Prep", roles: ["IAS Officer (District Collector)", "IPS Officer", "IFS Diplomat", "IRS Officer"], skills: ["General Studies", "Governance & Policy", "Leadership", "Analytical Writing"], desc: "Serve the nation directly by administering districts, public safety, diplomacy, and development.", go: "reference", goLabel: "Open Reference Vault →" },
    { id: "ai", icon: "🤖", name: "AI & Computer Science", stream: "PCM / Computer Science", exams: "JEE, CUET, Portfolio & Olympiads", degree: "B.Tech CSE / B.Sc CS / Data Science", roles: ["AI / ML Engineer", "Cybersecurity Analyst", "Full-Stack Developer", "Data Scientist"], skills: ["Python & Algorithms", "Linear Algebra", "Prompt Engineering", "System Architecture"], desc: "Build intelligent applications, robots, secure networks, and tools used by millions worldwide.", go: "aihub", goLabel: "Open AI Learning Hub →" },
    { id: "fin", icon: "📈", name: "Finance, Economics & Entrepreneurship", stream: "Commerce / Maths / Any Stream", exams: "CA, CFA, CUET, IPMAT, CAT", degree: "B.Com / B.A. Economics / BBA / MBA", roles: ["Economist", "Chartered Accountant", "Startup Founder", "Investment Analyst"], skills: ["Financial Literacy", "Data Modeling", "Strategy", "Communication"], desc: "Guide smart investments, grow impactful companies, and understand how economies thrive.", go: "studios", goLabel: "Open Finance Academy →" },
    { id: "space", icon: "🚀", name: "Aerospace & Space Exploration", stream: "PCM (Physics & Maths)", exams: "JEE Advanced (IIST), IISER IAT, GATE", degree: "B.Tech Aerospace / Astrophysics", roles: ["ISRO Mission Engineer", "Propulsion Specialist", "Orbital Analyst", "Satellite Designer"], skills: ["Orbital Mechanics", "Simulation", "Thermodynamics", "Precision"], desc: "Launch satellites, build rockets, and design missions to the Moon, Mars, and beyond.", go: "studios", goLabel: "Open Space Centre →" },
    { id: "design", icon: "🎨", name: "Architecture & Design", stream: "Any / Maths (for B.Arch)", exams: "NATA, JEE Paper 2, UCEED, NID DAT", degree: "B.Arch (5 yrs) / B.Des (4 yrs)", roles: ["Architect", "UX/UI Product Designer", "Industrial Designer", "Game Designer"], skills: ["Spatial Thinking", "Visual Storytelling", "Prototyping", "Creativity"], desc: "Shape sustainable cities, iconic buildings, and intuitive digital products people love.", go: "labs", goLabel: "Explore 3D Monuments →" },
    { id: "edu", icon: "🎓", name: "Education & EdTech Leadership", stream: "Any Stream + Subject Expertise", exams: "CTET, NET, B.Ed, CUET-PG", degree: "Subject Degree + B.Ed / M.Ed", roles: ["Professor / Educator", "Curriculum Designer", "EdTech Founder", "Science Communicator"], skills: ["Clarity", "Mentorship", "Public Speaking", "Pedagogy"], desc: "Inspire generations of learners and build accessible education for students everywhere.", go: "teachers", goLabel: "Open Teachers' Run →" }
  ];

  /* -------------------------------------------------------------------
     19. FUTURE SKILLS MODULES
     ------------------------------------------------------------------- */
  const SKILL_TRACKS = [
    {
      id: "sk-ai", icon: "🤖", title: "AI Literacy & Smart Prompting",
      summary: "Learn how to give clear context, constraints, and examples to get trustworthy AI explanations.",
      tip: "Formula: ROLE + TOPIC + GOAL + FORMAT (e.g., 'Act as a physics tutor. Explain Newton's 2nd law for Class 8 with 2 cricket examples and 3 practice questions.')."
    },
    {
      id: "sk-robo", icon: "🦾", title: "Robotics & Sensor Thinking",
      summary: "Understand the universal Input → Logic → Output loop powering every robot and smart device.",
      tip: "Every robot combines Sensors (inputs like light, distance, temperature), a Controller (rules/AI decision), and Actuators (motors, LEDs, grippers)."
    },
    {
      id: "sk-comm", icon: "🎤", title: "Communication & Public Speaking",
      summary: "Present ideas confidently using the 60-second Hook → Point → Example → Call-to-Action structure.",
      tip: "Start with a surprising question or fact, make ONE crystal-clear main point, back it up with a story or number, and end with one memorable line."
    },
    {
      id: "sk-prob", icon: "🧩", title: "Critical Thinking & Problem Solving",
      summary: "Break big confusing challenges down to their root cause using the 5-Whys method.",
      tip: "When something breaks or feels hard, ask 'Why?' up to 5 times in a row — fixing the deepest root cause solves the problem permanently!"
    }
  ];

  function render(container, { state, onSave, onNavigate, onXP, openModal, toast, initialTab = "careers" }) {
    let tab = initialTab;
    let careerQ = "";
    let showSavedOnly = false;
    let selectedRobotInput = "obstacle";
    let speechSec = 60;
    let speechTimer = null;

    const getStore = () => loadStore();
    const stopTimer = () => { if (speechTimer) { clearInterval(speechTimer); speechTimer = null; } };

    const paint = () => {
      stopTimer();
      const st = getStore();
      const sess = window.AtlasAuth?.getSession?.();
      const meName = String(sess?.name || state?.studentName || "").trim() || "Atlas Scholar";

      const TABS = [
        { id: "careers", label: "🧭 Career Explorer" },
        { id: "skills", label: "🤖 Future Skills Centre" },
        { id: "portfolio", label: "🗂️ Student Portfolio" },
        { id: "innovation", label: "💡 Atlas Innovation Lab" }
      ];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🧭 Future, Careers &amp; Innovation Hub</h1>
            <p class="view-sub">Explore global career paths, master future-ready skills, manage your verified student portfolio &amp; turn your ideas into real projects!</p>
          </div>
          <div class="row" style="gap:8px; flex-wrap:wrap">
            <span class="chip accent">⭐ ${st.savedCareers.length} Saved Careers</span>
            <span class="chip success">💡 ${st.innovations.length} Projects</span>
          </div>
        </div>

        <div class="row mb-2" style="gap:7px; flex-wrap:wrap">
          ${TABS.map(t => `<button type="button" class="wc-fpill ${tab === t.id ? "active" : ""}" data-ftab="${t.id}">${t.label}</button>`).join("")}
        </div>
        <div id="futureBody"></div>
      `;

      container.querySelectorAll("[data-ftab]").forEach(b => b.onclick = () => { tab = b.dataset.ftab; paint(); });
      const body = container.querySelector("#futureBody");

      /* ========== 18. CAREER EXPLORER ========== */
      if (tab === "careers") {
        let list = CAREERS.filter(c => {
          if (showSavedOnly && !st.savedCareers.includes(c.id)) return false;
          if (!careerQ.trim()) return true;
          const q = careerQ.toLowerCase();
          return c.name.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q) || c.exams.toLowerCase().includes(q) || c.roles.some(r => r.toLowerCase().includes(q));
        });

        body.innerHTML = `
          <div class="card mb-2">
            <div class="row-between" style="flex-wrap:wrap; gap:8px">
              <input id="carSearch" type="search" value="${esc(careerQ)}" placeholder="Search careers, exams (JEE, NEET, CLAT, UPSC), or roles..." style="flex:1; min-width:240px; padding:7px 12px" />
              <button type="button" class="btn btn-sm ${showSavedOnly ? "btn-primary" : ""}" id="carSavedToggle">⭐ Saved Only (${st.savedCareers.length})</button>
            </div>
          </div>

          <div class="grid-2" style="gap:14px">
            ${list.length ? list.map(c => {
              const saved = st.savedCareers.includes(c.id);
              return `
                <div class="card" style="display:flex; flex-direction:column; gap:8px">
                  <div class="row-between">
                    <div class="row" style="gap:8px">
                      <span style="font-size:28px">${c.icon}</span>
                      <h3 style="margin:0">${esc(c.name)}</h3>
                    </div>
                    <button type="button" class="btn btn-sm ${saved ? "btn-primary" : ""}" data-carsave="${c.id}">${saved ? "★ Saved" : "☆ Save"}</button>
                  </div>
                  <p class="muted" style="margin:0; font-size:13px">${esc(c.desc)}</p>
                  <div style="font-size:12.5px"><strong>Stream:</strong> ${esc(c.stream)}</div>
                  <div style="font-size:12.5px"><strong>Key Exams:</strong> ${esc(c.exams)}</div>
                  <div style="font-size:12.5px"><strong>Degree Path:</strong> ${esc(c.degree)}</div>
                  <div class="row" style="gap:5px; flex-wrap:wrap">${c.roles.map(r => `<span class="chip" style="font-size:11px">${esc(r)}</span>`).join("")}</div>
                  <div class="row-between mt-1" style="border-top:1px solid var(--border); padding-top:8px; gap:8px; flex-wrap:wrap">
                    <button type="button" class="btn btn-sm" data-cardet="${c.id}">View Roadmap</button>
                    <button type="button" class="btn btn-sm btn-primary" data-cargo="${c.go}">${esc(c.goLabel)}</button>
                  </div>
                </div>
              `;
            }).join("") : `<div class="card" style="grid-column:1/-1; padding:26px; text-align:center">No matching careers found.</div>`}
          </div>
        `;
        body.querySelector("#carSearch").oninput = e => { careerQ = e.target.value; paint(); body.querySelector("#carSearch")?.focus(); };
        body.querySelector("#carSavedToggle").onclick = () => { showSavedOnly = !showSavedOnly; paint(); };
        body.querySelectorAll("[data-carsave]").forEach(b => b.onclick = () => {
          const cur = getStore();
          const id = b.dataset.carsave;
          if (cur.savedCareers.includes(id)) cur.savedCareers = cur.savedCareers.filter(x => x !== id);
          else cur.savedCareers.push(id);
          saveStore(cur);
          paint();
        });
        body.querySelectorAll("[data-cargo]").forEach(b => b.onclick = () => onNavigate?.(b.dataset.cargo));
        body.querySelectorAll("[data-cardet]").forEach(b => b.onclick = () => {
          const c = CAREERS.find(x => x.id === b.dataset.cardet);
          if (!c) return;
          openModal?.(`${c.icon} ${c.name} — Roadmap`, `
            <p>${esc(c.desc)}</p>
            <h4>Step-by-Step Pathway</h4>
            <ol style="line-height:1.8">
              <li><strong>Class 9–10:</strong> Build strong fundamentals in core subjects &amp; explore clubs/labs.</li>
              <li><strong>Class 11–12:</strong> Choose <strong>${esc(c.stream)}</strong>.</li>
              <li><strong>Entrance Exams:</strong> Prepare for <strong>${esc(c.exams)}</strong>.</li>
              <li><strong>Degree:</strong> Complete <strong>${esc(c.degree)}</strong>.</li>
              <li><strong>Target Roles:</strong> ${c.roles.map(esc).join(", ")}.</li>
            </ol>
            <h4>Core Skills to Practice Now</h4>
            <p>${c.skills.map(s => `<span class="chip primary" style="margin:2px">${esc(s)}</span>`).join(" ")}</p>
          `);
        });
      }

      /* ========== 19. FUTURE SKILLS CENTRE ========== */
      if (tab === "skills") {
        const logicMap = {
          obstacle: { sensor: "Ultrasonic Distance Sensor (< 20 cm)", logic: "IF distance < 20 cm → STOP & TURN RIGHT 90°", actuator: "Left Motor Forward, Right Motor Reverse" },
          dark: { sensor: "LDR Light Sensor (brightness < 30%)", logic: "IF ambient light is LOW → Turn ON Headlight", actuator: "LED Array ON at 100% PWM" },
          heat: { sensor: "Temperature Sensor (> 35 °C)", logic: "IF temp > 35 °C → Activate Cooling Fan", actuator: "DC Cooling Fan ON + Alert Buzzer" },
          line: { sensor: "Infrared (IR) Ground Sensor", logic: "IF black line detected on Left → Steer Left", actuator: "Adjust Left Wheel Speed Down" }
        };
        const sim = logicMap[selectedRobotInput];

        body.innerHTML = `
          <div class="grid-2 mb-2" style="gap:14px">
            ${SKILL_TRACKS.map(sk => {
              const done = Boolean(st.skillsDone[sk.id]);
              return `
                <div class="card" style="border-color:${done ? "rgba(16,185,129,0.6)" : "var(--border)"}">
                  <div class="row-between">
                    <div class="row" style="gap:8px"><span style="font-size:26px">${sk.icon}</span><h3 style="margin:0">${esc(sk.title)}</h3></div>
                    ${done ? `<span class="chip success">✓ DONE</span>` : `<span class="chip">+30 XP</span>`}
                  </div>
                  <p class="muted" style="font-size:13px; margin:8px 0">${esc(sk.summary)}</p>
                  <div style="font-size:12.5px; padding:10px; border-radius:8px; background:rgba(15,23,42,0.55); border:1px solid rgba(56,189,248,0.28); margin-bottom:10px">${esc(sk.tip)}</div>
                  <button type="button" class="btn btn-sm ${done ? "" : "btn-primary"}" data-skdone="${sk.id}">${done ? "✓ Completed" : "Mark Skill Practiced (+30 XP)"}</button>
                </div>
              `;
            }).join("")}
          </div>

          <div class="grid-2" style="gap:14px">
            <div class="card">
              <h3 style="margin-top:0">🦾 Interactive Robot Logic Simulator</h3>
              <p class="muted" style="font-size:12.5px">Pick a sensor trigger to watch the <strong>Input → Logic → Actuator</strong> loop respond:</p>
              <div class="row mb-2" style="gap:6px; flex-wrap:wrap">
                <button type="button" class="wc-fpill ${selectedRobotInput === "obstacle" ? "active" : ""}" data-rbin="obstacle">Wall Ahead</button>
                <button type="button" class="wc-fpill ${selectedRobotInput === "dark" ? "active" : ""}" data-rbin="dark">Room Dark</button>
                <button type="button" class="wc-fpill ${selectedRobotInput === "heat" ? "active" : ""}" data-rbin="heat">Too Hot</button>
                <button type="button" class="wc-fpill ${selectedRobotInput === "line" ? "active" : ""}" data-rbin="line">Line Follow</button>
              </div>
              <div style="display:flex; flex-direction:column; gap:8px; font-size:13px">
                <div style="padding:10px; border-radius:8px; background:rgba(56,189,248,0.12); border-left:3px solid #38bdf8"><strong>INPUT:</strong> ${esc(sim.sensor)}</div>
                <div style="padding:10px; border-radius:8px; background:rgba(168,85,247,0.12); border-left:3px solid #a855f7"><strong>LOGIC:</strong> ${esc(sim.logic)}</div>
                <div style="padding:10px; border-radius:8px; background:rgba(16,185,129,0.12); border-left:3px solid #10b981"><strong>OUTPUT:</strong> ${esc(sim.actuator)}</div>
              </div>
            </div>

            <div class="card">
              <h3 style="margin-top:0">🎤 60-Second Pitch Practice Timer</h3>
              <p class="muted" style="font-size:12.5px">Practice introducing your project clearly using <strong>Hook → Core Idea → Result</strong>.</p>
              <div style="font-size:44px; font-weight:850; text-align:center; color:#fde047; font-family:Consolas,monospace; margin:10px 0" id="spTimerDisplay">01:00</div>
              <div class="row" style="justify-content:center; gap:8px">
                <button type="button" class="btn btn-primary btn-sm" id="spStart">▶ Start 60s Pitch</button>
                <button type="button" class="btn btn-sm" id="spReset">↺ Reset</button>
              </div>
            </div>
          </div>
        `;
        body.querySelectorAll("[data-skdone]").forEach(b => b.onclick = () => {
          const cur = getStore();
          if (!cur.skillsDone[b.dataset.skdone]) {
            cur.skillsDone[b.dataset.skdone] = true;
            saveStore(cur);
            onXP?.(30, `skill:${b.dataset.skdone}`);
            toast?.("Future skill completed! +30 XP! 🤖", "success");
            paint();
          }
        });
        body.querySelectorAll("[data-rbin]").forEach(b => b.onclick = () => { selectedRobotInput = b.dataset.rbin; paint(); });
        body.querySelector("#spStart").onclick = () => {
          stopTimer();
          speechSec = 60;
          const el = body.querySelector("#spTimerDisplay");
          speechTimer = setInterval(() => {
            speechSec = Math.max(0, speechSec - 1);
            if (el) el.textContent = `00:${String(speechSec).padStart(2, "0")}`;
            if (speechSec === 0) { stopTimer(); toast?.("Time's up! Great pitch practice! 🎤", "success"); }
          }, 1000);
        };
        body.querySelector("#spReset").onclick = () => {
          stopTimer();
          speechSec = 60;
          const el = body.querySelector("#spTimerDisplay");
          if (el) el.textContent = "01:00";
        };
      }

      /* ========== 20. STUDENT PORTFOLIO (100% Real Account Data!) ========== */
      if (tab === "portfolio") {
        const fairProjs = loadArenaProjects();
        const xp = Number(state?.xp || 0);
        const lessons = (state?.completedLessons || []).length;
        const streak = Number(state?.streak || 1);
        const certs = (state?.certificates || []);

        body.innerHTML = `
          <div class="card mb-2" style="background:linear-gradient(125deg,rgba(99,102,241,0.2),rgba(6,182,212,0.12)); border-color:rgba(99,102,241,0.45)">
            <div class="row-between" style="flex-wrap:wrap; gap:12px">
              <div>
                <span class="chip success mb-1">${sess?.name ? "✓ VERIFIED ACCOUNT PORTFOLIO" : "STUDENT PORTFOLIO"}</span>
                <h2 style="margin:4px 0">${esc(meName)}</h2>
                <div class="muted" style="font-size:13px">${xp.toLocaleString()} XP • ${lessons} Lessons Completed • 🔥 ${streak}-Day Streak • ${fairProjs.length + st.innovations.length} Projects</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="pfPrint">🖨 Print / Save Portfolio PDF</button>
            </div>
          </div>

          <div class="grid-2 mb-2" style="gap:14px">
            <div class="card">
              <h3 style="margin-top:0">🎓 Certificates &amp; Courses (${certs.length})</h3>
              ${certs.length ? certs.map(c => `<div style="padding:8px 10px; border:1px solid var(--border); border-radius:8px; margin-bottom:6px">🏆 <strong>${esc(c.title || c)}</strong></div>`).join("")
                : `<p class="muted" style="font-size:13px">Complete a guided course to earn your official Kaaji &amp; Manvik Talukdar signed certificate here.</p><button type="button" class="btn btn-sm" id="pfGoCourses">Browse Courses →</button>`}
            </div>

            <div class="card">
              <h3 style="margin-top:0">🔬 Projects &amp; Innovations (${fairProjs.length + st.innovations.length})</h3>
              ${(fairProjs.length + st.innovations.length) ? [
                ...fairProjs.map(p => `<div style="padding:8px 10px; border:1px solid var(--border); border-radius:8px; margin-bottom:6px">🔬 <strong>${esc(p.title)}</strong> <span class="chip" style="font-size:10px">Science Fair</span></div>`),
                ...st.innovations.map(p => `<div style="padding:8px 10px; border:1px solid var(--border); border-radius:8px; margin-bottom:6px">💡 <strong>${esc(p.title)}</strong> <span class="chip accent" style="font-size:10px">${esc(p.status)}</span></div>`)
              ].join("") : `<p class="muted" style="font-size:13px">Create your first idea in the <strong>Atlas Innovation Lab</strong> or submit to the <strong>Science Fair</strong>!</p>`}
            </div>
          </div>

          <div class="card">
            <h3 style="margin-top:0">🏅 Verified Personal Achievements (${st.achievements.length})</h3>
            <form id="pfAchForm" class="row mb-2" style="gap:8px; flex-wrap:wrap">
              <input id="pfAchTitle" placeholder="Achievement (e.g., 1st Place School Science Quiz)" style="flex:2; min-width:200px" required />
              <input id="pfAchOrg" placeholder="School / Organizer" style="flex:1; min-width:150px" required />
              <input id="pfAchYear" placeholder="Year" value="${new Date().getFullYear()}" style="width:82px" required />
              <button type="submit" class="btn btn-primary btn-sm">➕ Add</button>
            </form>
            ${st.achievements.length ? st.achievements.map(a => `
              <div class="row-between" style="padding:10px 12px; border:1px solid var(--border); border-radius:8px; margin-bottom:6px">
                <div><strong>🏅 ${esc(a.title)}</strong><div class="muted" style="font-size:12px">${esc(a.org)} • ${esc(a.year)}</div></div>
                <button type="button" class="btn btn-sm" data-pfdel="${a.id}" style="color:#f87171">Remove</button>
              </div>
            `).join("") : `<div class="muted" style="font-size:13px">Add your real competitions, medals, certificates &amp; awards to build your digital CV!</div>`}
          </div>
        `;
        body.querySelector("#pfPrint").onclick = () => window.print();
        body.querySelector("#pfGoCourses")?.addEventListener("click", () => onNavigate?.("courses"));
        body.querySelector("#pfAchForm").onsubmit = e => {
          e.preventDefault();
          const cur = getStore();
          cur.achievements.unshift({
            id: "ach-" + Date.now(),
            title: body.querySelector("#pfAchTitle").value.trim(),
            org: body.querySelector("#pfAchOrg").value.trim(),
            year: body.querySelector("#pfAchYear").value.trim()
          });
          saveStore(cur);
          toast?.("Achievement added to your portfolio!", "success");
          paint();
        };
        body.querySelectorAll("[data-pfdel]").forEach(b => b.onclick = () => {
          const cur = getStore();
          cur.achievements = cur.achievements.filter(x => x.id !== b.dataset.pfdel);
          saveStore(cur);
          paint();
        });
      }

      /* ========== 21. ATLAS INNOVATION LAB ========== */
      if (tab === "innovation") {
        const statuses = ["Idea", "Building", "Testing", "Ready to Showcase"];
        body.innerHTML = `
          <form id="innForm" class="card mb-2" style="border-color:rgba(250,204,21,0.48)">
            <h3 style="margin-top:0">💡 Turn Your Idea into a Real Project (+50 XP)</h3>
            <div class="grid-2" style="gap:10px">
              <input id="innTitle" placeholder="Project / Idea name" required />
              <select id="innCat">
                <option value="Coding & AI">Coding &amp; AI</option>
                <option value="Physics">Physics &amp; Electronics</option>
                <option value="Environment">Environment &amp; Sustainability</option>
                <option value="Biology">Biology &amp; Health</option>
                <option value="Space">Space &amp; Astronomy</option>
                <option value="Chemistry">Chemistry &amp; Materials</option>
              </select>
            </div>
            <textarea id="innProb" rows="2" placeholder="1. Problem — What real-world problem are you solving?" style="width:100%; margin-top:10px" required></textarea>
            <textarea id="innSol" rows="2" placeholder="2. Solution — How does your idea work?" style="width:100%; margin-top:8px" required></textarea>
            <textarea id="innPlan" rows="2" placeholder="3. Prototype Plan — Materials, code, or steps to build v1" style="width:100%; margin-top:8px"></textarea>
            <input id="innImpact" placeholder="4. Expected Impact — Who benefits and how?" style="width:100%; margin-top:8px" />
            <div class="row mt-2" style="gap:8px">
              <button type="submit" class="btn btn-primary">Save to Innovation Lab →</button>
            </div>
          </form>

          ${st.innovations.length ? `
            <div class="grid-2" style="gap:14px">
              ${st.innovations.map(p => `
                <div class="card" style="display:flex; flex-direction:column; gap:8px">
                  <div class="row-between">
                    <span class="chip accent">${esc(p.fairCat)}</span>
                    <select data-innst="${p.id}" style="padding:4px 8px; font-size:12px">
                      ${statuses.map(s => `<option value="${s}" ${p.status === s ? "selected" : ""}>${s}</option>`).join("")}
                    </select>
                  </div>
                  <h3 style="margin:2px 0">${esc(p.title)}</h3>
                  <div style="font-size:12.8px"><strong>Problem:</strong> ${esc(p.problem)}</div>
                  <div style="font-size:12.8px"><strong>Solution:</strong> ${esc(p.solution)}</div>
                  ${p.plan ? `<div class="muted" style="font-size:12px"><strong>Plan:</strong> ${esc(p.plan)}</div>` : ""}
                  <div class="row mt-1" style="gap:6px; flex-wrap:wrap">
                    <button type="button" class="btn btn-sm btn-primary" data-innpub="${p.id}">${p.published ? "✓ In Science Fair" : "📤 Publish to Science Fair"}</button>
                    <button type="button" class="btn btn-sm" data-inndel="${p.id}" style="color:#f87171">Delete</button>
                  </div>
                </div>
              `).join("")}
            </div>
          ` : `
            <div class="card" style="padding:28px; text-align:center">
              <div style="font-size:36px">💡</div>
              <h3 style="margin:8px 0 4px">Your Innovation Lab is ready!</h3>
              <p class="muted" style="max-width:460px; margin:0 auto">Describe any problem you want to solve above — track it from <strong>Idea → Building → Testing → Showcase</strong> and publish straight to the Atlas Science Fair!</p>
            </div>
          `}
        `;
        body.querySelector("#innForm").onsubmit = e => {
          e.preventDefault();
          const cur = getStore();
          cur.innovations.unshift({
            id: "inn-" + Date.now(),
            title: body.querySelector("#innTitle").value.trim(),
            fairCat: body.querySelector("#innCat").value,
            problem: body.querySelector("#innProb").value.trim(),
            solution: body.querySelector("#innSol").value.trim(),
            plan: body.querySelector("#innPlan").value.trim(),
            impact: body.querySelector("#innImpact").value.trim(),
            status: "Idea",
            published: false,
            createdAt: Date.now()
          });
          saveStore(cur);
          onXP?.(50, `inn:${cur.innovations[0].id}`);
          toast?.("Project saved to your Innovation Lab! +50 XP! 💡", "success");
          paint();
        };
        body.querySelectorAll("[data-innst]").forEach(sel => sel.onchange = () => {
          const cur = getStore();
          const hit = cur.innovations.find(x => x.id === sel.dataset.innst);
          if (hit) { hit.status = sel.value; saveStore(cur); }
        });
        body.querySelectorAll("[data-innpub]").forEach(b => b.onclick = () => {
          const cur = getStore();
          const hit = cur.innovations.find(x => x.id === b.dataset.innpub);
          if (!hit || hit.published) return;
          if (pushToScienceFair(hit, meName)) {
            hit.published = true;
            saveStore(cur);
            toast?.("Published directly to Atlas Science Fair! 🔬", "success");
            paint();
          }
        });
        body.querySelectorAll("[data-inndel]").forEach(b => b.onclick = () => {
          const cur = getStore();
          cur.innovations = cur.innovations.filter(x => x.id !== b.dataset.inndel);
          saveStore(cur);
          paint();
        });
      }
    };

    paint();
  }

  return { render };
})();
