/* =====================================================================
   ATLAS ACADEMY — Specialized Studios Suite (Features 6–11, v48)
   6. Atlas Research Hub        (Guided projects + report export + AI help)
   7. Atlas Coding Studio       (Live HTML/CSS/JS sandbox + Python challenges)
   8. Atlas Space Centre        (8 Planets + weight calc + ISRO/NASA timeline)
   9. Atlas Finance Academy     (SIP Compounding + 50/30/20 + Margin calc)
   10. Atlas Language Studio    (English, Assamese, Hindi, Spanish, French, JP)
   11. Atlas Creative Studio    (Story writer + Thumbnail PNG designer + Slides)
   ===================================================================== */

window.AtlasStudios = (() => {
  const RES_KEY = "atlas_research_projects_v1";
  const CODE_DONE_KEY = "atlas_coding_done_v1";
  const STORY_KEY = "atlas_creative_story_v1";
  const PROXY_URL = "https://atlas-gemini-proxy.atlas-academy-manvik.workers.dev";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function loadJSON(k, fb) { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v ?? fb; } catch (_) { return fb; } }
  function saveJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }

  async function askGemini(msg) {
    try {
      const r = await fetch(PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, history: [] })
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d?.ok && d.text) return d.text;
    } catch (_) {}
    return "Offline tip: focus on clear structure, concrete evidence, and testing one variable at a time!";
  }

  function speakPhrase(text, lang = "en-IN") {
    try {
      if (window.AtlasVoice) {
        window.AtlasVoice.speakText(text, { lang, rate: 0.94 });
        return;
      }
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang; u.rate = 0.92; u.pitch = 1.0;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  const PLANETS = [
    { name: "Mercury", icon: "☿️", color: "#94a3b8", au: "0.39 AU", g: 3.7, orbit: "88 days", moons: 0, temp: "−180°C to 430°C", fact: "Smallest planet with the fastest orbit around the Sun." },
    { name: "Venus", icon: "♀️", color: "#fbbf24", au: "0.72 AU", g: 8.87, orbit: "225 days", moons: 0, temp: "465°C avg", fact: "Hottest planet due to runaway CO₂ greenhouse effect; spins backward!" },
    { name: "Earth", icon: "🌍", color: "#38bdf8", au: "1.00 AU", g: 9.81, orbit: "365.25 days", moons: 1, temp: "15°C avg", fact: "Only known world with liquid surface oceans, ozone shield & life." },
    { name: "Mars", icon: "🔴", color: "#f97316", au: "1.52 AU", g: 3.72, orbit: "687 days", moons: 2, temp: "−63°C avg", fact: "Home to Olympus Mons, the tallest volcano in the Solar System (22 km)." },
    { name: "Jupiter", icon: "🪐", color: "#d97706", au: "5.20 AU", g: 24.79, orbit: "11.9 yrs", moons: 95, temp: "−110°C", fact: "Largest planet — more than 2× as massive as all other planets combined!" },
    { name: "Saturn", icon: "💫", color: "#fde047", au: "9.58 AU", g: 10.44, orbit: "29.5 yrs", moons: 146, temp: "−140°C", fact: "Low enough density (< water) to float in a giant bathtub, iconic icy rings." },
    { name: "Uranus", icon: "🔵", color: "#67e8f9", au: "19.2 AU", g: 8.69, orbit: "84 yrs", moons: 28, temp: "−195°C", fact: "Tilted 98° on its side — it essentially rolls around the Sun!" },
    { name: "Neptune", icon: "🔷", color: "#6366f1", au: "30.1 AU", g: 11.15, orbit: "165 yrs", moons: 16, temp: "−200°C", fact: "Supersonic winds scream past 2,000 km/h across its methane sky." }
  ];

  const MISSIONS = [
    { year: "1969", org: "NASA", name: "Apollo 11", note: "First humans walk on the Moon." },
    { year: "1975", org: "ISRO", name: "Aryabhata", note: "India's first satellite launched into orbit." },
    { year: "1977", org: "NASA", name: "Voyager 1", note: "Farthest human-made object — now in interstellar space!" },
    { year: "2008", org: "ISRO", name: "Chandrayaan-1", note: "Discovered water molecules on the Moon." },
    { year: "2014", org: "ISRO", name: "Mangalyaan (MOM)", note: "India reached Mars orbit on its very first attempt!" },
    { year: "2021", org: "NASA/ESA", name: "James Webb Telescope", note: "Infrared space observatory peering 13.5+ billion yrs back." },
    { year: "2023", org: "ISRO", name: "Chandrayaan-3", note: "World's first soft landing near the Moon's south pole!" },
    { year: "2023", org: "ISRO", name: "Aditya-L1", note: "India's dedicated solar observatory at Lagrange point L1." }
  ];

  const LANG_PACK = [
    { code: "en-IN", name: "English", native: "English", phrases: [["Hello!", "Hello!", "Greeting"], ["Thank you very much", "Thank you very much", "Politeness"], ["How are you?", "How are you?", "Daily"], ["I love learning science", "I love learning science", "Study"], ["Education is a right", "Education is a right", "Motto"]] },
    { code: "bn-IN", name: "Assamese", native: "অসমীয়া", phrases: [["নমস্কাৰ!", "Nomoskar!", "Greeting"], ["ধন্যবাদ", "Dhanyabad", "Thank you"], ["আপুনি কেনে আছে?", "Apuni kene ase?", "How are you?"], ["মই বিজ্ঞান পঢ়ি ভাল পাওঁ", "Moi bigyan porhi bhal pao", "I love science"], ["মোৰ নাম...", "Mur naam...", "My name is..."]] },
    { code: "hi-IN", name: "Hindi", native: "हिन्दी", phrases: [["नमस्ते!", "Namaste!", "Greeting"], ["बहुत धन्यवाद", "Bahut dhanyavaad", "Thank you"], ["आप कैसे हैं?", "Aap kaise hain?", "How are you?"], ["मुझे विज्ञान पसंद है", "Mujhe vigyaan pasand hai", "I love science"], ["शिक्षा सबका अधिकार है", "Shiksha sabka adhikar hai", "Education is a right"]] },
    { code: "es-ES", name: "Spanish", native: "Español", phrases: [["¡Hola!", "OH-lah", "Hello!"], ["Muchas gracias", "MOO-chas GRAH-syas", "Thank you"], ["¿Cómo estás?", "KOH-moh es-TAHS", "How are you?"], ["Me encanta la ciencia", "Meh en-KAHN-tah la see-EN-sya", "I love science"]] },
    { code: "fr-FR", name: "French", native: "Français", phrases: [["Bonjour !", "bohn-ZHOOR", "Hello!"], ["Merci beaucoup", "mehr-SEE boh-KOO", "Thank you"], ["Comment allez-vous ?", "koh-mahn tah-lay VOO", "How are you?"], ["J'aime apprendre", "zhem ah-PRAHN-druh", "I love learning"]] },
    { code: "ja-JP", name: "Japanese", native: "日本語", phrases: [["こんにちは！", "Konnichiwa!", "Hello!"], ["ありがとうございます", "Arigatou gozaimasu", "Thank you"], ["お元気ですか？", "O-genki desu ka?", "How are you?"], ["科学が大好きです", "Kagaku ga daisuki desu", "I love science"]] }
  ];

  const PY_CHALLENGES = [
    { id: "py1", title: "1. Print Greeting", prompt: "Write a Python line that prints 'Hello Atlas!'", hint: "Use print(...)", starter: 'print("Hello Atlas!")', check: s => /print\s*\(\s*["']hello\s+atlas!?["']\s*\)/i.test(s) },
    { id: "py2", title: "2. Square Function", prompt: "Define def square(n): returning n * n", hint: "def square(n): return n * n", starter: "def square(n):\n    return n * n", check: s => /def\s+square\s*\(\s*\w+\s*\)/.test(s) && /return\s+\w+\s*(\*\s*\w+|\*\*\s*2)/.test(s) },
    { id: "py3", title: "3. Even or Odd Check", prompt: "Use modulo % 2 == 0 inside an if statement", hint: "if n % 2 == 0:", starter: 'n = 8\nif n % 2 == 0:\n    print("Even")', check: s => /%\s*2\s*==\s*0/.test(s) && /\bif\b/.test(s) },
    { id: "py4", title: "4. Loop Sum 1 to 10", prompt: "Use a for loop with range(1, 11) to sum numbers", hint: "for i in range(1, 11):", starter: "total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)", check: s => /for\s+\w+\s+in\s+range\s*\(\s*1\s*,\s*11\s*\)/.test(s) },
    { id: "py5", title: "5. Reverse a String", prompt: "Reverse text using Python slice [::-1]", hint: "text[::-1]", starter: 'word = "ATLAS"\nprint(word[::-1])', check: s => /\[::-1\]/.test(s) },
    { id: "py6", title: "6. List Comprehension", prompt: "Create a list of squares using [x*x for x in ...]", hint: "[x*x for x in range(5)]", starter: "sq = [x*x for x in range(5)]\nprint(sq)", check: s => /\[\s*\w+\s*(\*\s*\w+|\*\*\s*2)\s+for\s+\w+\s+in\s+/.test(s) }
  ];

  const RESEARCH_TEMPLATES = [
    { title: "Solar Panel Angle vs. Output Power", q: "Which tilt angle maximizes solar energy across midday?", hyp: "Panels tilted near local latitude capture maximum direct rays.", ind: "Tilt angle (0°, 15°, 30°, 45°)", dep: "Output voltage (V)" },
    { title: "Plant Growth: Sunlight vs. LED Light", q: "Do bean sprouts grow faster under sunlight or blue/red LEDs?", hyp: "Sunlight drives balanced chlorophyll growth across full spectrum.", ind: "Light source", dep: "Height after 14 days (cm)" },
    { title: "Active Recall vs. Rereading Retention", q: "Which revision method keeps vocabulary longer after 7 days?", hyp: "Active recall flashcards outperform rereading by >40%.", ind: "Study technique", dep: "Quiz score after 7 days (%)" },
    { title: "Water Filtration with Natural Layers", q: "Does activated charcoal improve sand/gravel filter clarity?", hyp: "Charcoal traps microscopic odor and color particles better.", ind: "Filter layers", dep: "Clarity & odor rating (1–10)" }
  ];

  function render(container, { onNavigate, onXP, toast, initialTab = "research" }) {
    let tab = initialTab;
    let selectedPlanet = PLANETS[2];
    let earthMass = 50;
    let selectedLang = LANG_PACK[1]; // highlight Assamese!
    let codeMode = "html";
    let htmlCode = `<style>\n  body{font-family:system-ui;background:#0f172a;color:#e0f2fe;display:grid;place-items:center;height:90vh;margin:0}\n  button{padding:12px 22px;border-radius:12px;border:0;background:#38bdf8;color:#0f172a;font-weight:800;cursor:pointer}\n</style>\n<div style="text-align:center">\n  <h1>Hello from Atlas Coding Studio!</h1>\n  <p id="msg">Click the button below 👇</p>\n  <button onclick="document.getElementById('msg').textContent='You built an interactive app! 🎉'">Run Magic</button>\n</div>`;
    let activePy = PY_CHALLENGES[0];
    let pyInput = activePy.starter;
    let pyMsg = "";
    let sipAmt = 1000, sipRate = 12, sipYears = 10;
    let budgetInc = 2000;
    let bizPrice = 49, bizCost = 12, bizUnits = 100;
    let thumbTitle = "HOW ROCKETS FLY", thumbBg = "linear-gradient(135deg,#0f172a,#1d4ed8,#06b6d4)", thumbSub = "ATLAS ACADEMY • 3D SCIENCE";
    let aiNote = "";

    const paint = () => {
      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🚀 Atlas Specialized Studios (6–11)</h1>
            <p class="view-sub">Research Hub • Coding Studio • Space Centre • Finance Academy • Language Studio • Creative Studio.</p>
          </div>
          <span class="chip success">6 Live Interactive Studios</span>
        </div>

        <div class="row mb-2" style="gap:7px;flex-wrap:wrap">
          ${[
            ["research", "🔬 6. Research Hub"],
            ["coding", "💻 7. Coding Studio"],
            ["space", "🌌 8. Space Centre"],
            ["finance", "💰 9. Finance Academy"],
            ["language", "🗣️ 10. Language Studio"],
            ["creative", "🎨 11. Creative Studio"]
          ].map(([id, lbl]) => `<button class="wc-fpill ${tab === id ? "active" : ""}" data-sttab="${id}">${lbl}</button>`).join("")}
        </div>
        <div id="stBody"></div>
      `;

      const body = container.querySelector("#stBody");

      /* ---- 6. ATLAS RESEARCH HUB ---- */
      if (tab === "research") {
        const projects = loadJSON(RES_KEY, []);
        body.innerHTML = `
          <div class="grid-2" style="gap:16px;align-items:start">
            <form id="resForm" class="card" style="display:flex;flex-direction:column;gap:9px">
              <div class="row-between"><h3 style="margin:0">🔬 Guided Research Project Builder</h3><button type="button" class="btn btn-sm" id="resAiBtn">✨ AI Sharpen Idea</button></div>
              <input type="text" id="rTitle" placeholder="Project Title" required />
              <input type="text" id="rQ" placeholder="Core Research Question" required />
              <textarea id="rHyp" rows="2" placeholder="Your Hypothesis (If..., then... because...)"></textarea>
              <div class="grid-2" style="gap:8px">
                <input type="text" id="rInd" placeholder="Independent variable (what you change)" />
                <input type="text" id="rDep" placeholder="Dependent variable (what you measure)" />
              </div>
              <textarea id="rObs" rows="2" placeholder="Observations / Data logged"></textarea>
              <textarea id="rConc" rows="2" placeholder="Conclusion & Sources"></textarea>
              ${aiNote ? `<div class="quiz-explain" style="font-size:12.2px;white-space:pre-wrap"><strong>AI Mentor Tip:</strong>\n${esc(aiNote)}</div>` : ""}
              <div class="row" style="gap:8px">
                <button type="submit" class="btn btn-primary btn-sm">💾 Save Research Project (+20 XP)</button>
                <button type="button" class="btn btn-sm" id="resExportBtn">⬇ Export .TXT</button>
              </div>
            </form>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div class="card">
                <h4 style="margin:0 0 8px">Starter Research Templates</h4>
                ${RESEARCH_TEMPLATES.map((t, i) => `
                  <button class="lesson-list-item mb-1" data-rtpl="${i}" style="padding:8px 10px;font-size:12.4px">
                    <span>🧪</span><span style="flex:1;text-align:left"><strong>${esc(t.title)}</strong><div class="muted" style="font-size:11px">${esc(t.q)}</div></span>
                  </button>
                `).join("")}
              </div>
              <div class="card">
                <h4 style="margin:0 0 8px">Saved Projects (${projects.length})</h4>
                ${projects.length ? projects.map((p, i) => `
                  <div class="row-between mb-1" style="font-size:12.5px">
                    <strong>${esc(p.title)}</strong>
                    <button class="btn btn-sm btn-danger" data-rdel="${i}">✕</button>
                  </div>
                `).join("") : `<div class="muted" style="font-size:12px">No saved projects yet — pick a template or write your own!</div>`}
              </div>
            </div>
          </div>
        `;
        body.querySelectorAll("[data-rtpl]").forEach(b => b.addEventListener("click", () => {
          const t = RESEARCH_TEMPLATES[Number(b.dataset.rtpl)];
          body.querySelector("#rTitle").value = t.title;
          body.querySelector("#rQ").value = t.q;
          body.querySelector("#rHyp").value = t.hyp;
          body.querySelector("#rInd").value = t.ind;
          body.querySelector("#rDep").value = t.dep;
        }));
        body.querySelector("#resAiBtn").onclick = async () => {
          const title = body.querySelector("#rTitle").value.trim() || "student science project";
          aiNote = "Thinking..."; paint();
          aiNote = await askGemini(`Suggest 2 crisp controls and 1 measurable data table idea for this student research project: "${title}". Keep it short!`);
          paint();
        };
        body.querySelector("#resExportBtn").onclick = () => {
          const txt = `ATLAS RESEARCH HUB REPORT\nTitle: ${body.querySelector("#rTitle").value}\nQuestion: ${body.querySelector("#rQ").value}\nHypothesis: ${body.querySelector("#rHyp").value}\nIndependent Variable: ${body.querySelector("#rInd").value}\nDependent Variable: ${body.querySelector("#rDep").value}\nObservations:\n${body.querySelector("#rObs").value}\nConclusion & Sources:\n${body.querySelector("#rConc").value}\n`;
          const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([txt], { type: "text/plain" })); a.download = "atlas-research-report.txt"; a.click();
        };
        body.querySelector("#resForm").addEventListener("submit", e => {
          e.preventDefault();
          const list = loadJSON(RES_KEY, []);
          list.unshift({ title: body.querySelector("#rTitle").value.trim(), q: body.querySelector("#rQ").value.trim(), ts: Date.now() });
          saveJSON(RES_KEY, list);
          if (onXP) onXP(20, null, false);
          toast?.("Research project saved!", "success");
          paint();
        });
        body.querySelectorAll("[data-rdel]").forEach(b => b.addEventListener("click", () => {
          const list = loadJSON(RES_KEY, []); list.splice(Number(b.dataset.rdel), 1); saveJSON(RES_KEY, list); paint();
        }));
      }

      /* ---- 7. ATLAS CODING STUDIO ---- */
      if (tab === "coding") {
        const done = loadJSON(CODE_DONE_KEY, []);
        body.innerHTML = `
          <div class="row mb-2" style="gap:8px">
            <button class="btn btn-sm ${codeMode === "html" ? "btn-primary" : ""}" id="cdHtmlBtn">🌐 HTML / CSS / JS Sandbox</button>
            <button class="btn btn-sm ${codeMode === "python" ? "btn-primary" : ""}" id="cdPyBtn">🐍 Python Challenges (${done.length}/${PY_CHALLENGES.length})</button>
          </div>
          ${codeMode === "html" ? `
            <div class="grid-2" style="gap:14px">
              <div class="card">
                <div class="row-between mb-1"><strong>Live Code Editor</strong><button class="btn btn-sm btn-primary" id="cdRunBtn">▶ Run Preview</button></div>
                <textarea id="cdHtmlInp" rows="14" class="mono" style="width:100%;font-size:12.5px">${esc(htmlCode)}</textarea>
              </div>
              <div class="card" style="padding:8px">
                <iframe id="cdFrame" sandbox="allow-scripts" style="width:100%;height:330px;border:1px solid var(--border);border-radius:10px;background:#0f172a"></iframe>
              </div>
            </div>
          ` : `
            <div class="grid-2" style="grid-template-columns:250px minmax(0,1fr);gap:14px;align-items:start">
              <div class="card">
                <h4 style="margin:0 0 8px">Challenges</h4>
                ${PY_CHALLENGES.map(ch => `
                  <button class="lesson-list-item ${ch.id === activePy.id ? "active" : ""} ${done.includes(ch.id) ? "done" : ""}" data-pyc="${ch.id}" style="padding:8px;font-size:12px;margin-bottom:5px">
                    <span>${done.includes(ch.id) ? "✓" : "🐍"}</span><span style="flex:1;text-align:left">${esc(ch.title)}</span>
                  </button>
                `).join("")}
              </div>
              <div class="card">
                <h3 style="margin-top:0">${esc(activePy.title)}</h3>
                <p class="muted" style="font-size:13px">${esc(activePy.prompt)}</p>
                <textarea id="cdPyInp" rows="8" class="mono" style="width:100%;font-size:13px">${esc(pyInput)}</textarea>
                <div class="row mt-2" style="gap:8px;flex-wrap:wrap">
                  <button class="btn btn-sm btn-primary" id="cdPyCheck">✅ Check Solution (+20 XP)</button>
                  <button class="btn btn-sm" id="cdPyHint">🗝️ Hint</button>
                  <button class="btn btn-sm" id="cdPyAi">✨ Explain via Gemini</button>
                </div>
                ${pyMsg ? `<div class="quiz-explain mt-2" style="font-size:12.6px;white-space:pre-wrap">${esc(pyMsg)}</div>` : ""}
              </div>
            </div>
          `}
        `;
        body.querySelector("#cdHtmlBtn").onclick = () => { codeMode = "html"; paint(); };
        body.querySelector("#cdPyBtn").onclick = () => { codeMode = "python"; paint(); };
        if (codeMode === "html") {
          const run = () => {
            htmlCode = body.querySelector("#cdHtmlInp").value;
            body.querySelector("#cdFrame").srcdoc = htmlCode;
          };
          run();
          body.querySelector("#cdRunBtn").onclick = run;
        } else {
          body.querySelectorAll("[data-pyc]").forEach(b => b.addEventListener("click", () => {
            activePy = PY_CHALLENGES.find(c => c.id === b.dataset.pyc) || PY_CHALLENGES[0];
            pyInput = activePy.starter; pyMsg = ""; paint();
          }));
          body.querySelector("#cdPyInp").oninput = e => { pyInput = e.target.value; };
          body.querySelector("#cdPyHint").onclick = () => { pyMsg = "Hint: " + activePy.hint; paint(); };
          body.querySelector("#cdPyCheck").onclick = () => {
            if (activePy.check(pyInput)) {
              const d = loadJSON(CODE_DONE_KEY, []);
              if (!d.includes(activePy.id)) { d.push(activePy.id); saveJSON(CODE_DONE_KEY, d); onXP?.(20, `py:${activePy.id}`, false); }
              pyMsg = "🎉 Passed! Great clean Python syntax!";
            } else {
              pyMsg = "Not quite yet — check the prompt & hint and try again!";
            }
            paint();
          };
          body.querySelector("#cdPyAi").onclick = async () => {
            pyMsg = "Asking Gemini..."; paint();
            pyMsg = await askGemini(`Briefly explain this Python code in 3 crisp bullets for a student:\n${pyInput}`);
            paint();
          };
        }
      }

      /* ---- 8. ATLAS SPACE CENTRE ---- */
      if (tab === "space") {
        const w = (earthMass * (selectedPlanet.g / 9.81)).toFixed(1);
        body.innerHTML = `
          <div class="grid-2" style="gap:16px;align-items:start">
            <div class="card">
              <div class="row-between mb-2">
                <h3 style="margin:0">${selectedPlanet.icon} ${esc(selectedPlanet.name)} Explorer</h3>
                <button class="btn btn-sm" id="spOpenLab">Open Orbit Lab →</button>
              </div>
              <div class="row mb-2" style="gap:6px;flex-wrap:wrap">
                ${PLANETS.map(p => `<button class="wc-fpill ${p.name === selectedPlanet.name ? "active" : ""}" data-pl="${p.name}">${p.icon} ${p.name}</button>`).join("")}
              </div>
              <div class="card" style="background:linear-gradient(135deg,#060b18,#1e1b4b);border-color:${selectedPlanet.color};padding:18px;color:#f8fafc">
                <div class="grid-2" style="gap:10px;font-size:13px">
                  <div><strong>Distance:</strong> ${selectedPlanet.au}</div>
                  <div><strong>Gravity:</strong> ${selectedPlanet.g} m/s²</div>
                  <div><strong>Orbit Period:</strong> ${selectedPlanet.orbit}</div>
                  <div><strong>Moons:</strong> ${selectedPlanet.moons}</div>
                  <div><strong>Temp:</strong> ${selectedPlanet.temp}</div>
                </div>
                <p style="margin:12px 0 0;color:#bae6fd;font-size:13px">${esc(selectedPlanet.fact)}</p>
              </div>
              <div class="control-row mt-2">
                <label>Your Weight on Earth: <strong>${earthMass} kg</strong> → On <strong>${selectedPlanet.name}</strong> you weigh <strong style="color:#fde047">${w} kg-eq</strong>!</label>
                <input type="range" id="spMass" min="20" max="120" value="${earthMass}" />
              </div>
            </div>
            <div class="card">
              <h3 style="margin-top:0">🛰️ ISRO &amp; Global Missions Timeline</h3>
              <div style="display:flex;flex-direction:column;gap:8px;max-height:360px;overflow-y:auto">
                ${MISSIONS.map(m => `
                  <div style="padding:9px 12px;border-radius:10px;background:var(--bg-input);border-left:3px solid #38bdf8">
                    <div style="font-size:13px;font-weight:800">${m.year} • ${esc(m.name)} <span class="chip" style="font-size:10px">${esc(m.org)}</span></div>
                    <div class="muted" style="font-size:12px">${esc(m.note)}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `;
        body.querySelectorAll("[data-pl]").forEach(b => b.addEventListener("click", () => { selectedPlanet = PLANETS.find(p => p.name === b.dataset.pl); paint(); }));
        body.querySelector("#spMass").oninput = e => { earthMass = Number(e.target.value); paint(); };
        body.querySelector("#spOpenLab").onclick = () => onNavigate("labs", { labId: "solar" });
      }

      /* ---- 9. ATLAS FINANCE ACADEMY ---- */
      if (tab === "finance") {
        const r = sipRate / 100 / 12, n = sipYears * 12;
        const fv = Math.round(sipAmt * (((Math.pow(1 + r, n) - 1) / r) * (1 + r)));
        const inv = sipAmt * n;
        const gain = Math.max(0, fv - inv);
        const profit = (bizPrice - bizCost) * bizUnits;
        const margin = bizPrice > 0 ? (((bizPrice - bizCost) / bizPrice) * 100).toFixed(1) : "0";
        body.innerHTML = `
          <div class="grid-2" style="gap:16px">
            <div class="card">
              <h3 style="margin-top:0">📈 SIP &amp; Compound Interest Simulator</h3>
              <div class="control-row"><label>Monthly Saving: <strong>₹${sipAmt.toLocaleString()}</strong></label><input type="range" id="fnAmt" min="100" max="20000" step="100" value="${sipAmt}"/></div>
              <div class="control-row mt-1"><label>Annual Return: <strong>${sipRate}%</strong></label><input type="range" id="fnRate" min="4" max="20" step="1" value="${sipRate}"/></div>
              <div class="control-row mt-1"><label>Years: <strong>${sipYears} yrs</strong></label><input type="range" id="fnYr" min="1" max="30" value="${sipYears}"/></div>
              <div class="card mt-2" style="background:var(--bg-input);padding:14px">
                <div>Invested: <strong>₹${inv.toLocaleString()}</strong> • Wealth Gained: <strong style="color:#34d399">₹${gain.toLocaleString()}</strong></div>
                <div style="font-size:24px;font-weight:950;color:#fde047;margin-top:4px">Final Value: ₹${fv.toLocaleString()}</div>
                <div style="height:14px;border-radius:99px;overflow:hidden;display:flex;margin-top:10px">
                  <div style="width:${Math.round((inv / fv) * 100)}%;background:#38bdf8"></div>
                  <div style="flex:1;background:#10b981"></div>
                </div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:14px">
              <div class="card">
                <h3 style="margin-top:0">💰 50 / 30 / 20 Smart Budget Split</h3>
                <input type="number" id="fnInc" value="${budgetInc}" min="0" style="width:100%;margin-bottom:10px" />
                <div class="grid-3" style="gap:8px;text-align:center">
                  <div class="card" style="padding:10px;background:var(--bg-input)"><div class="muted" style="font-size:10px">NEEDS 50%</div><strong>₹${Math.round(budgetInc * 0.5).toLocaleString()}</strong></div>
                  <div class="card" style="padding:10px;background:var(--bg-input)"><div class="muted" style="font-size:10px">WANTS 30%</div><strong>₹${Math.round(budgetInc * 0.3).toLocaleString()}</strong></div>
                  <div class="card" style="padding:10px;background:var(--bg-input)"><div class="muted" style="font-size:10px">SAVE 20%</div><strong style="color:#34d399">₹${Math.round(budgetInc * 0.2).toLocaleString()}</strong></div>
                </div>
              </div>
              <div class="card">
                <h3 style="margin-top:0">🏪 Mini-Startup Margin Calculator</h3>
                <div class="grid-3" style="gap:8px">
                  <label style="font-size:11px">Price ₹<input type="number" id="bzP" value="${bizPrice}" /></label>
                  <label style="font-size:11px">Cost ₹<input type="number" id="bzC" value="${bizCost}" /></label>
                  <label style="font-size:11px">Units<input type="number" id="bzU" value="${bizUnits}" /></label>
                </div>
                <div class="quiz-explain mt-2" style="font-size:12.6px">Profit: <strong style="color:${profit >= 0 ? "#34d399" : "#f87171"}">₹${profit.toLocaleString()}</strong> • Gross Margin: <strong>${margin}%</strong></div>
              </div>
            </div>
          </div>
        `;
        body.querySelector("#fnAmt").oninput = e => { sipAmt = Number(e.target.value); paint(); };
        body.querySelector("#fnRate").oninput = e => { sipRate = Number(e.target.value); paint(); };
        body.querySelector("#fnYr").oninput = e => { sipYears = Number(e.target.value); paint(); };
        body.querySelector("#fnInc").onchange = e => { budgetInc = Math.max(0, Number(e.target.value)); paint(); };
        body.querySelector("#bzP").onchange = e => { bizPrice = Number(e.target.value); paint(); };
        body.querySelector("#bzC").onchange = e => { bizCost = Number(e.target.value); paint(); };
        body.querySelector("#bzU").onchange = e => { bizUnits = Number(e.target.value); paint(); };
      }

      /* ---- 10. ATLAS LANGUAGE STUDIO ---- */
      if (tab === "language") {
        body.innerHTML = `
          <div class="row mb-2" style="gap:7px;flex-wrap:wrap">
            ${LANG_PACK.map(l => `<button class="wc-fpill ${l.name === selectedLang.name ? "active" : ""}" data-lng="${l.name}">${esc(l.name)} (${esc(l.native)})</button>`).join("")}
          </div>
          <div class="grid-2" style="gap:14px">
            ${selectedLang.phrases.map(([native, pron, mean], i) => `
              <div class="card row-between" style="padding:14px 16px">
                <div>
                  <div style="font-size:19px;font-weight:850">${esc(native)}</div>
                  <div style="font-size:12.5px;color:var(--accent)">${esc(pron)}</div>
                  <div class="muted" style="font-size:12px">${esc(mean)}</div>
                </div>
                <button class="btn btn-sm btn-primary" data-lspk="${i}">🔊 Listen</button>
              </div>
            `).join("")}
          </div>
        `;
        body.querySelectorAll("[data-lng]").forEach(b => b.addEventListener("click", () => { selectedLang = LANG_PACK.find(l => l.name === b.dataset.lng); paint(); }));
        body.querySelectorAll("[data-lspk]").forEach(b => b.addEventListener("click", () => {
          const p = selectedLang.phrases[Number(b.dataset.lspk)];
          speakPhrase(p[0], selectedLang.code);
        }));
      }

      /* ---- 11. ATLAS CREATIVE STUDIO ---- */
      if (tab === "creative") {
        const savedStory = localStorage.getItem(STORY_KEY) || "";
        const words = savedStory.trim() ? savedStory.trim().split(/\s+/).length : 0;
        body.innerHTML = `
          <div class="grid-2" style="gap:16px;align-items:start">
            <div class="card">
              <div class="row-between mb-1"><h3 style="margin:0">✍️ Story &amp; Essay Writer</h3><span class="chip">${words} words</span></div>
              <textarea id="crStory" rows="10" placeholder="Start writing your story, speech, or blog post — auto-saved!" style="width:100%">${esc(savedStory)}</textarea>
              <div class="row mt-2" style="gap:8px">
                <button class="btn btn-sm btn-primary" id="crPromptBtn">🎲 Story Prompt</button>
                <button class="btn btn-sm" id="crDlStory">⬇ Export .TXT</button>
              </div>
            </div>
            <div class="card">
              <h3 style="margin-top:0">🎨 16:9 Thumbnail &amp; Slide Cover Designer</h3>
              <div id="crThumbPrev" style="aspect-ratio:16/9;border-radius:14px;background:${thumbBg};display:grid;place-items:center;text-align:center;padding:20px;border:1px solid var(--border);margin-bottom:10px">
                <div>
                  <div style="font-size:11px;letter-spacing:0.14em;color:#fde047;font-weight:900">${esc(thumbSub)}</div>
                  <div style="font-size:28px;font-weight:950;color:#fff;line-height:1.1;margin-top:6px">${esc(thumbTitle)}</div>
                </div>
              </div>
              <input type="text" id="crTTitle" value="${esc(thumbTitle)}" placeholder="Headline" style="width:100%;margin-bottom:8px" />
              <input type="text" id="crTSub" value="${esc(thumbSub)}" placeholder="Subtitle / Badge" style="width:100%;margin-bottom:8px" />
              <div class="row" style="gap:6px;flex-wrap:wrap">
                ${[
                  ["Cosmic", "linear-gradient(135deg,#0f172a,#1d4ed8,#06b6d4)"],
                  ["Sunset", "linear-gradient(135deg,#3b0764,#be123c,#f59e0b)"],
                  ["Emerald", "linear-gradient(135deg,#052e16,#047857,#0ea5e9)"],
                  ["Gold", "linear-gradient(135deg,#1c1917,#92400e,#eab308)"]
                ].map(([lbl, g]) => `<button class="btn btn-sm" data-tbg="${g}">${lbl}</button>`).join("")}
                <button class="btn btn-sm btn-primary" id="crDlThumb">⬇ Download PNG</button>
              </div>
            </div>
          </div>
        `;
        body.querySelector("#crStory").oninput = e => { localStorage.setItem(STORY_KEY, e.target.value); };
        body.querySelector("#crPromptBtn").onclick = () => {
          const ps = ["A teenager discovers a notebook where tomorrow's science headlines already exist...", "Two friends build a tiny solar robot to clean their neighborhood pond...", "An ancient map hidden inside a math textbook points to a forgotten observatory..."];
          const val = ps[Math.floor(Math.random() * ps.length)] + "\n\n";
          localStorage.setItem(STORY_KEY, val); paint();
        };
        body.querySelector("#crDlStory").onclick = () => {
          const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([body.querySelector("#crStory").value], { type: "text/plain" })); a.download = "atlas-story.txt"; a.click();
        };
        body.querySelector("#crTTitle").oninput = e => { thumbTitle = e.target.value; paint(); };
        body.querySelector("#crTSub").oninput = e => { thumbSub = e.target.value; paint(); };
        body.querySelectorAll("[data-tbg]").forEach(b => b.addEventListener("click", () => { thumbBg = b.dataset.tbg; paint(); }));
        body.querySelector("#crDlThumb").onclick = () => {
          const cv = document.createElement("canvas"); cv.width = 1280; cv.height = 720;
          const ctx = cv.getContext("2d");
          const g = ctx.createLinearGradient(0, 0, 1280, 720);
          g.addColorStop(0, "#0f172a"); g.addColorStop(0.5, "#1d4ed8"); g.addColorStop(1, "#06b6d4");
          ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 720);
          ctx.textAlign = "center";
          ctx.fillStyle = "#fde047"; ctx.font = "900 26px 'Segoe UI', sans-serif";
          ctx.fillText(thumbSub, 640, 290);
          ctx.fillStyle = "#ffffff"; ctx.font = "900 68px 'Segoe UI', sans-serif";
          ctx.fillText(thumbTitle.slice(0, 28), 640, 390);
          const a = document.createElement("a"); a.href = cv.toDataURL("image/png"); a.download = "atlas-thumbnail.png"; a.click();
          toast?.("Downloaded 1280×720 PNG!", "success");
        };
      }

      container.querySelectorAll("[data-sttab]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.sttab; paint(); }));
    };
    paint();
  }

  return { render };
})();
