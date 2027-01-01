/* =====================================================================
   ATLAS ACADEMY — ULTIMATE 2.0 EXPANSION
   1. Lab #13: World Atlas & Capitals Explorer + Flag/Capital Quiz
   2. Brain Games Hub: Term Decoder, 60s Equation Blitz, Symbol Match
   3. Personalized Weekly Study Planner (saveable + printable!)
   4. Ambient Web Audio Focus Soundscape (Rain / Waves / Alpha Hum)
   5. Accent Theme Studio (Indigo / Emerald / Amber / Rose / Cyan)
   ===================================================================== */

(() => {
  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------------- 1. WORLD ATLAS DATASET (36 Key Countries) ---------------- */
  const COUNTRIES = [
    ["India","New Delhi","Asia","🇮🇳","1.4B+","World's largest democracy; birthplace of zero, decimal numbers, chess & yoga."],
    ["Japan","Tokyo","Asia","🇯🇵","125M","Known for robotics, Shinkansen bullet trains, Soroban abacus & Mount Fuji."],
    ["China","Beijing","Asia","🇨🇳","1.4B+","Home to the Great Wall, paper-making, compass & ancient Silk Road origins."],
    ["South Korea","Seoul","Asia","🇰🇷","52M","Pioneered Hangul alphabet (1443) and global semiconductors & tech."],
    ["Thailand","Bangkok","Asia","🇹🇭","72M","Renowned for ornate temples, vibrant markets & tropical islands."],
    ["Singapore","Singapore","Asia","🇸🇬","6M","City-state hub for green skyscrapers, ports & global STEM innovation."],
    ["UAE","Abu Dhabi","Asia","🇦🇪","10M","Home to Burj Khalifa (828 m) and the Mars Hope orbiter mission."],
    ["Saudi Arabia","Riyadh","Asia","🇸🇦","36M","Largest country on the Arabian Peninsula with vast desert ecosystems."],
    ["Indonesia","Jakarta","Asia","🇮🇩","277M","Archipelago of 17,000+ islands spanning the Pacific Ring of Fire."],
    ["Nepal","Kathmandu","Asia","🇳🇵","30M","Home to Mount Everest (8,849 m), Earth's highest peak above sea level."],
    ["United Kingdom","London","Europe","🇬🇧","68M","Birthplace of the Industrial Revolution, Newton & the Prime Meridian."],
    ["France","Paris","Europe","🇫🇷","68M","Global center for art, science (Curie, Pasteur), cuisine & the Eiffel Tower."],
    ["Germany","Berlin","Europe","🇩🇪","84M","Famous for engineering, Gutenberg's press, Einstein & Beethoven."],
    ["Italy","Rome","Europe","🇮🇹","59M","Heart of the Roman Empire, Renaissance art & Galileo's astronomy."],
    ["Spain","Madrid","Europe","🇪🇸","48M","Rich heritage linking Europe, the Americas & Arabic scholarship."],
    ["Switzerland","Bern","Europe","🇨🇭","9M","Alpine nation hosting CERN, where the World Wide Web was invented."],
    ["Norway","Oslo","Europe","🇳🇴","5.5M","Land of dramatic fjords, midnight sun & renewable hydropower."],
    ["Greece","Athens","Europe","🇬🇷","10M","Cradle of democracy, philosophy, Euclid's geometry & Olympic Games."],
    ["Netherlands","Amsterdam","Europe","🇳🇱","18M","Engineering marvel of canals, windmills & low-lying flood defenses."],
    ["Russia","Moscow","Europe","🇷🇺","144M","Largest country by land area, spanning 11 time zones & early spaceflight."],
    ["United States","Washington, D.C.","North America","🇺🇸","335M","Home to NASA Apollo Moon landings, Silicon Valley & Grand Canyon."],
    ["Canada","Ottawa","North America","🇨🇦","40M","Has more lakes than the rest of the world combined."],
    ["Mexico","Mexico City","North America","🇲🇽","128M","Ancient Maya & Aztec astronomy, pyramids & chocolate origin."],
    ["Brazil","Brasília","South America","🇧🇷","216M","Contains ~60% of the Amazon rainforest, Earth's richest land biome."],
    ["Argentina","Buenos Aires","South America","🇦🇷","46M","Spans the towering Andes to Patagonian glaciers."],
    ["Peru","Lima","South America","🇵🇪","34M","Home to the Inca citadel Machu Picchu high in the Andes."],
    ["Chile","Santiago","South America","🇨🇱","19M","Atacama Desert hosts the world's clearest astronomical observatories."],
    ["Egypt","Cairo","Africa","🇪🇬","112M","Nile River Valley & the Great Pyramids of Giza (built ~2560 BCE)."],
    ["Kenya","Nairobi","Africa","🇰🇪","55M","Famous for Great Rift Valley geology & wildlife conservation."],
    ["South Africa","Pretoria","Africa","🇿🇦","60M","Three capital cities and extraordinarily diverse coastlines."],
    ["Nigeria","Abuja","Africa","🇳🇬","223M","Africa's most populous nation with vibrant tech & film hubs."],
    ["Morocco","Rabat","Africa","🇲🇦","37M","Gateway between Africa & Europe; home to the oldest university (al-Qarawiyyin)."],
    ["Ethiopia","Addis Ababa","Africa","🇪🇹","126M","Ancient highland kingdom & birthplace of coffee."],
    ["Australia","Canberra","Oceania","🇦🇺","27M","Continent-nation with the Great Barrier Reef & unique marsupials."],
    ["New Zealand","Wellington","Oceania","🇳🇿","5M","Two dramatic volcanic islands known for Maori heritage & dark skies."],
    ["Fiji","Suva","Oceania","🇫🇯","0.9M","South Pacific archipelago of over 330 tropical coral islands."]
  ];

  /* ---------------- 2. LAB #13: WORLD ATLAS & CAPITALS LAB ---------------- */
  if (window.AtlasLabs) {
    if (!window.AtlasLabs.LAB_CATALOG.some(l => l.id === "worldatlas")) {
      window.AtlasLabs.LAB_CATALOG.push({
        id: "worldatlas",
        icon: "🗺️",
        name: "World Atlas & Capitals",
        tag: "Geography",
        color: "#0ea5e9",
        desc: "Explore 36 countries, capitals, flags, populations, and play the Capital Speed Quiz!"
      });
    }

    function renderWorldAtlas(container, opts) {
      let region = "All", q = "", quizItem = null, qScore = 0;
      const regions = ["All", "Asia", "Europe", "Africa", "North America", "South America", "Oceania"];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <button class="btn btn-sm btn-ghost mb-1" id="labBackBtn">&larr; All Labs</button>
            <h1 class="view-title">🗺️ World Atlas &amp; Capitals Explorer</h1>
            <p class="view-sub">Discover ${COUNTRIES.length} nations across all 6 inhabited continents — plus play the live Capital Quiz!</p>
          </div>
          <span class="chip accent">Quiz Score: <strong id="waScore">0</strong></span>
        </div>

        <div class="card mb-2" style="background:linear-gradient(125deg, rgba(14,165,233,0.14), rgba(99,102,241,0.12)); border-color:rgba(14,165,233,0.4)">
          <div class="row-between">
            <div>
              <strong style="font-size:14.5px">🎯 Quick Capital Challenge</strong>
              <div id="waQuizPrompt" class="muted" style="font-size:13px">Click "Ask a Capital!" to test your world geography!</div>
            </div>
            <button class="btn btn-primary btn-sm" id="waAskBtn">Ask a Capital!</button>
          </div>
          <div class="row mt-2" id="waQuizOpts" style="gap:8px"></div>
        </div>

        <div class="filter-bar">
          <input type="search" id="waSearch" placeholder="Search country or capital..." style="min-width:220px" />
          ${regions.map(r => `<button class="tab-pill ${r === region ? "active" : ""}" data-reg="${r}">${r}</button>`).join("")}
        </div>
        <div class="grid-3" id="waGrid"></div>
      `;

      const $ = id => container.querySelector(id);
      function drawGrid() {
        const low = q.trim().toLowerCase();
        const hits = COUNTRIES.filter(c =>
          (region === "All" || c[2] === region) &&
          (!low || c[0].toLowerCase().includes(low) || c[1].toLowerCase().includes(low))
        );
        $("#waGrid").innerHTML = hits.map(c => `
          <div class="card">
            <div class="row-between">
              <span style="font-size:28px">${c[3]}</span>
              <span class="chip primary">${c[2]}</span>
            </div>
            <h3 style="margin:6px 0 2px">${esc(c[0])}</h3>
            <div class="muted" style="font-size:12.5px">Capital: <strong style="color:var(--accent)">${esc(c[1])}</strong> &bull; Pop: ${esc(c[4])}</div>
            <p class="muted mt-1" style="font-size:12px; margin-bottom:0">${esc(c[5])}</p>
          </div>
        `).join("") || `<div class="empty-state">No countries matched.</div>`;
      }

      function nextQuiz() {
        quizItem = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
        const distractors = COUNTRIES.filter(c => c[0] !== quizItem[0]).sort(() => Math.random() - 0.5).slice(0, 3);
        const choices = [quizItem, ...distractors].sort(() => Math.random() - 0.5);
        $("#waQuizPrompt").innerHTML = `What is the capital of <strong style="color:#fff">${quizItem[3]} ${esc(quizItem[0])}</strong>?`;
        $("#waQuizOpts").innerHTML = choices.map(ch => `<button class="btn btn-sm" data-wans="${esc(ch[1])}">${esc(ch[1])}</button>`).join("");
        $("#waQuizOpts").querySelectorAll("[data-wans]").forEach(b => {
          b.addEventListener("click", () => {
            const ok = b.dataset.wans === quizItem[1];
            $("#waQuizOpts").querySelectorAll("[data-wans]").forEach(x => {
              x.disabled = true;
              if (x.dataset.wans === quizItem[1]) x.classList.add("btn-success");
            });
            if (ok) {
              qScore++; $("#waScore").textContent = String(qScore);
              $("#waQuizPrompt").innerHTML = `<span style="color:var(--success);font-weight:700">✓ Correct! ${esc(quizItem[1])} is the capital of ${esc(quizItem[0])}! (+10 XP)</span>`;
              if (opts?.onXP) opts.onXP(10, null, false);
            } else {
              $("#waQuizPrompt").innerHTML = `<span style="color:var(--warn)">Almost! Capital of ${esc(quizItem[0])} is <strong>${esc(quizItem[1])}</strong>.</span>`;
            }
          });
        });
      }

      $("#waAskBtn").addEventListener("click", nextQuiz);
      $("#waSearch").addEventListener("input", e => { q = e.target.value; drawGrid(); });
      container.querySelectorAll("[data-reg]").forEach(b => b.addEventListener("click", () => {
        container.querySelectorAll("[data-reg]").forEach(x => x.classList.remove("active"));
        b.classList.add("active"); region = b.dataset.reg; drawGrid();
      }));
      $("#labBackBtn")?.addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });
      drawGrid();
    }

    const prevMount = window.AtlasLabs.mount;
    window.AtlasLabs.mount = function (labId, container, opts) {
      if (labId === "worldatlas") {
        window.AtlasLabs.stopActive();
        if (opts?.onXP) opts.onXP(10, "lab:worldatlas", true);
        renderWorldAtlas(container, opts);
        return;
      }
      return prevMount(labId, container, opts);
    };
  }

  /* ---------------- 3. AMBIENT WEB AUDIO SOUNDSCAPE ---------------- */
  const ambient = { ctx: null, src: null, gain: null, mode: "off" };
  function setAmbient(mode, vol = 0.25) {
    if (ambient.src) { try { ambient.src.stop(); } catch (_) {} ambient.src = null; }
    ambient.mode = mode;
    if (mode === "off") return;
    try {
      if (!ambient.ctx) ambient.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ambient.ctx.state === "suspended") ambient.ctx.resume();
      const ctx = ambient.ctx;
      const gain = ctx.createGain();
      gain.gain.value = vol;
      gain.connect(ctx.destination);
      ambient.gain = gain;

      if (mode === "rain" || mode === "waves") {
        const bufSize = ctx.sampleRate * 2;
        const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let last = 0;
        for (let i = 0; i < bufSize; i++) {
          const white = Math.random() * 2 - 1;
          last = (last + (mode === "rain" ? 0.04 : 0.012) * white) / (mode === "rain" ? 1.04 : 1.012);
          data[i] = last * (mode === "rain" ? 2.5 : 3.4);
        }
        const src = ctx.createBufferSource();
        src.buffer = buf; src.loop = true;
        const filt = ctx.createBiquadFilter();
        filt.type = "lowpass"; filt.frequency.value = mode === "rain" ? 1400 : 420;
        src.connect(filt); filt.connect(gain); src.start();
        ambient.src = src;
      } else {
        // Gentle warm focus drone (174 Hz soft sine)
        const osc = ctx.createOscillator();
        osc.type = "sine"; osc.frequency.value = 174;
        gain.gain.value = vol * 0.25;
        osc.connect(gain); osc.start();
        ambient.src = osc;
      }
    } catch (_) {}
  }

  /* ---------------- 4. ACCENT THEME STUDIO ---------------- */
  const ACCENTS = {
    indigo: { name: "Cosmic Indigo", primary: "#6366f1", accent: "#06b6d4" },
    emerald: { name: "Emerald Lab", primary: "#10b981", accent: "#38bdf8" },
    amber: { name: "Solar Amber", primary: "#f59e0b", accent: "#f43f5e" },
    rose: { name: "Crimson Studio", primary: "#f43f5e", accent: "#a855f7" },
    cyan: { name: "Aurora Cyan", primary: "#06b6d4", accent: "#6366f1" }
  };

  function applyAccent(key) {
    const a = ACCENTS[key] || ACCENTS.indigo;
    const root = document.documentElement;
    root.style.setProperty("--primary", a.primary);
    root.style.setProperty("--accent", a.accent);
    root.style.setProperty("--primary-soft", a.primary + "28");
    root.style.setProperty("--primary-glow", a.primary + "52");
  }

  /* ---------------- 5. BRAIN GAMES, PLANNER, SOUNDS & THEMES VIEW ---------------- */
  let blitzTimer = null;
  function stopAll() {
    if (blitzTimer) { clearInterval(blitzTimer); blitzTimer = null; }
  }

  function renderGamesHub(container, { state, onSave, onXP, toast }) {
    stopAll();
    let tab = "blitz";

    function draw() {
      stopAll();
      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🎮 Brain Games &amp; Study Studio</h1>
            <p class="view-sub">Play fast learning games, plan your weekly schedule, mix ambient focus sounds, and customize your app colors!</p>
          </div>
          <div class="kaaji-chip">
            <img src="assets/kaaji-lab.jpg" alt="Kaaji" />
            <span>Fun + Focus Mode</span>
          </div>
        </div>
        <div class="filter-bar">
          <button class="tab-pill ${tab === "blitz" ? "active" : ""}" data-gt="blitz">⚡ 60s Equation Blitz</button>
          <button class="tab-pill ${tab === "decode" ? "active" : ""}" data-gt="decode">🧠 Term Decoder</button>
          <button class="tab-pill ${tab === "symbol" ? "active" : ""}" data-gt="symbol">⚛ Element Match</button>
          <button class="tab-pill ${tab === "planner" ? "active" : ""}" data-gt="planner">📅 Study Planner</button>
          <button class="tab-pill ${tab === "customize" ? "active" : ""}" data-gt="customize">🎨 Sounds &amp; Themes</button>
        </div>
        <div id="bgBody"></div>
      `;
      container.querySelectorAll("[data-gt]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.gt; draw(); }));
      const host = container.querySelector("#bgBody");
      if (tab === "blitz") renderBlitz(host);
      else if (tab === "decode") renderDecode(host);
      else if (tab === "symbol") renderSymbolMatch(host);
      else if (tab === "planner") renderPlanner(host);
      else renderCustomize(host);
    }

    function renderBlitz(host) {
      let score = 0, sec = 60, ans = 0, active = false;
      state.bestBlitz = state.bestBlitz || 0;
      host.innerHTML = `
        <div class="card" style="max-width:620px; margin:0 auto; text-align:center; padding:30px">
          <div class="row-between mb-2">
            <span class="chip warn mono" id="bzTime">⏱ 60s</span>
            <span class="chip success">Score: <strong id="bzScore">0</strong></span>
            <span class="chip primary">Best: ${state.bestBlitz}</span>
          </div>
          <div class="mono" id="bzQ" style="font-size:48px; font-weight:900; color:#67e8f9; margin:18px 0">Ready?</div>
          <div id="bzPlayArea" style="display:none">
            <input type="number" id="bzAns" placeholder="Type answer..." style="width:180px; font-size:22px; text-align:center; font-weight:800" />
            <div class="muted mt-1" style="font-size:12px">Press Enter to submit fast!</div>
          </div>
          <button class="btn btn-primary mt-2" id="bzStart">Start 60-Second Blitz!</button>
        </div>
      `;
      const $ = id => host.querySelector(id);
      function nextQ() {
        const ops = ["+", "−", "×"];
        const op = ops[Math.floor(Math.random() * ops.length)];
        let a = 2 + Math.floor(Math.random() * 14), b = 2 + Math.floor(Math.random() * 12);
        if (op === "−" && b > a) [a, b] = [b, a];
        ans = op === "+" ? a + b : op === "−" ? a - b : a * b;
        $("#bzQ").textContent = `${a} ${op} ${b} = ?`;
      }
      $("#bzStart").addEventListener("click", () => {
        score = 0; sec = 60; active = true;
        $("#bzScore").textContent = "0";
        $("#bzStart").style.display = "none";
        $("#bzPlayArea").style.display = "block";
        nextQ(); $("#bzAns").value = ""; $("#bzAns").focus();
        blitzTimer = setInterval(() => {
          sec--;
          if ($("#bzTime")) $("#bzTime").textContent = `⏱ ${sec}s`;
          if (sec <= 0) {
            stopAll(); active = false;
            if (score > state.bestBlitz) state.bestBlitz = score;
            onSave();
            if (score > 0) onXP(Math.min(120, score * 4), null, false);
            $("#bzQ").textContent = `Time! Score: ${score}`;
            $("#bzPlayArea").style.display = "none";
            $("#bzStart").style.display = "inline-flex";
            $("#bzStart").textContent = "Play Again!";
          }
        }, 1000);
      });
      $("#bzAns").addEventListener("keydown", e => {
        if (e.key !== "Enter" || !active) return;
        const val = parseInt($("#bzAns").value, 10);
        if (val === ans) { score++; $("#bzScore").textContent = String(score); }
        $("#bzAns").value = ""; nextQ();
      });
    }

    function renderDecode(host) {
      const words = (window.ATLAS_GLOSSARY || []).filter(g => g.term.length >= 4 && g.term.length <= 12 && /^[a-zA-Z]+$/.test(g.term));
      let cur = null, streak = 0;
      const scramble = w => w.toUpperCase().split("").sort(() => Math.random() - 0.5).join("");
      host.innerHTML = `
        <div class="card" style="max-width:640px; margin:0 auto; text-align:center; padding:28px">
          <div class="row-between mb-2"><span class="chip accent" id="dcCat">Hint</span><span class="chip success">Streak: <strong id="dcStreak">0</strong></span></div>
          <div class="mono" id="dcWord" style="font-size:38px; font-weight:900; letter-spacing:0.2em; color:#fde047; margin:14px 0">---</div>
          <p class="muted" id="dcHint" style="font-size:13.5px"></p>
          <div class="row mt-2" style="justify-content:center">
            <input type="text" id="dcInput" placeholder="Unscramble term..." style="width:220px; text-align:center; font-weight:700" />
            <button class="btn btn-primary btn-sm" id="dcCheck">Check</button>
            <button class="btn btn-sm" id="dcSkip">Skip</button>
          </div>
          <div id="dcMsg" class="mt-2" style="font-weight:700"></div>
        </div>
      `;
      const $ = id => host.querySelector(id);
      function load() {
        cur = words[Math.floor(Math.random() * words.length)];
        $("#dcCat").textContent = cur.cat;
        let sc = scramble(cur.term);
        if (sc === cur.term.toUpperCase()) sc = sc.split("").reverse().join("");
        $("#dcWord").textContent = sc;
        $("#dcHint").textContent = `Hint: ${cur.def}`;
        $("#dcInput").value = ""; $("#dcMsg").textContent = "";
      }
      const check = () => {
        if ($("#dcInput").value.trim().toLowerCase() === cur.term.toLowerCase()) {
          streak++; $("#dcStreak").textContent = String(streak);
          onXP(12, null, false);
          toast(`Decoded "${cur.term}"! +12 XP`, "success");
          load();
        } else {
          streak = 0; $("#dcStreak").textContent = "0";
          $("#dcMsg").innerHTML = `<span style="color:var(--warn)">Try again! Starts with <strong>${cur.term[0].toUpperCase()}</strong></span>`;
        }
      };
      $("#dcCheck").addEventListener("click", check);
      $("#dcInput").addEventListener("keydown", e => { if (e.key === "Enter") check(); });
      $("#dcSkip").addEventListener("click", load);
      load();
    }

    function renderSymbolMatch(host) {
      let score = 0, target = null;
      host.innerHTML = `
        <div class="card" style="max-width:640px; margin:0 auto; text-align:center; padding:28px">
          <div class="row-between mb-2"><span class="chip primary">All 118 Elements</span><span class="chip success">Score: <strong id="smScore">0</strong></span></div>
          <div class="muted">Which element matches symbol</div>
          <div class="mono" id="smSym" style="font-size:66px; font-weight:900; color:#38bdf8; margin:8px 0">Au</div>
          <div class="grid-2 mt-2" id="smOpts" style="gap:10px"></div>
          <div id="smMsg" class="mt-2" style="font-weight:700"></div>
        </div>
      `;
      const $ = id => host.querySelector(id);
      function next() {
        const els = window.ATLAS_ELEMENTS;
        target = els[Math.floor(Math.random() * els.length)];
        const others = els.filter(e => e[0] !== target[0]).sort(() => Math.random() - 0.5).slice(0, 3);
        const opts = [target, ...others].sort(() => Math.random() - 0.5);
        $("#smSym").textContent = target[1];
        $("#smMsg").textContent = "";
        $("#smOpts").innerHTML = opts.map(o => `<button class="btn" data-sm="${o[0]}">${esc(o[2])} (#${o[0]})</button>`).join("");
        $("#smOpts").querySelectorAll("[data-sm]").forEach(b => b.addEventListener("click", () => {
          const ok = parseInt(b.dataset.sm, 10) === target[0];
          if (ok) {
            score++; $("#smScore").textContent = String(score);
            onXP(10, null, true);
            toast(`✓ ${target[1]} = ${target[2]}! (+10 XP)`, "success");
            next();
          } else {
            $("#smMsg").innerHTML = `<span style="color:var(--warn)">${target[1]} is <strong>${esc(target[2])}</strong>!</span>`;
            setTimeout(next, 1100);
          }
        }));
      }
      next();
    }

    function renderPlanner(host) {
      const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
      state.planner = state.planner || [
        { day: "Monday", task: "Math Lesson + Function Grapher Lab (25 min)", done: false },
        { day: "Tuesday", task: "Physics + Circuit & Ohm's Lab (25 min)", done: false },
        { day: "Wednesday", task: "Abacus Level Practice + Flash Anzan (20 min)", done: false },
        { day: "Thursday", task: "Chemistry + Periodic Table Quiz (25 min)", done: false },
        { day: "Friday", task: "Coding Lesson + Visual Code Playground (30 min)", done: false },
        { day: "Saturday", task: "Watch 2 Kaaji 3D Videos + Flashcards (25 min)", done: false },
        { day: "Sunday", task: "Olympiad Mock Exam + Review Missed Qs (30 min)", done: false }
      ];
      host.innerHTML = `
        <div class="card">
          <div class="row-between mb-2">
            <h3 style="margin:0">📅 My Weekly Study Planner</h3>
            <button class="btn btn-sm" id="plPrint">🖨 Print Timetable</button>
          </div>
          <div class="row mb-2" style="gap:8px; flex-wrap:wrap">
            <select id="plDay">${DAYS.map(d => `<option>${d}</option>`).join("")}</select>
            <input type="text" id="plTask" placeholder="Add study task..." style="flex:1; min-width:220px" />
            <button class="btn btn-primary btn-sm" id="plAdd">+ Add Task</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px">
            ${state.planner.map((p, i) => `
              <div class="lesson-list-item ${p.done ? "done" : ""}" style="cursor:default">
                <button class="check" data-ptog="${i}" style="cursor:pointer; background:${p.done ? "var(--success)" : "transparent"}">&#10003;</button>
                <span class="chip primary" style="min-width:92px; justify-content:center">${esc(p.day)}</span>
                <span style="flex:1; ${p.done ? "text-decoration:line-through; opacity:0.65" : ""}">${esc(p.task)}</span>
                <button class="btn btn-sm btn-ghost" data-pdel="${i}">&#10005;</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
      host.querySelector("#plAdd").addEventListener("click", () => {
        const t = host.querySelector("#plTask").value.trim();
        if (!t) return;
        state.planner.push({ day: host.querySelector("#plDay").value, task: t, done: false });
        onSave(); renderPlanner(host);
      });
      host.querySelectorAll("[data-ptog]").forEach(b => b.addEventListener("click", () => {
        const i = parseInt(b.dataset.ptog, 10);
        state.planner[i].done = !state.planner[i].done;
        onSave(); renderPlanner(host);
      }));
      host.querySelectorAll("[data-pdel]").forEach(b => b.addEventListener("click", () => {
        state.planner.splice(parseInt(b.dataset.pdel, 10), 1);
        onSave(); renderPlanner(host);
      }));
      host.querySelector("#plPrint").addEventListener("click", () => {
        const w = window.open("", "_blank"); if (!w) return;
        w.document.write(`<h2>Atlas Academy — Weekly Study Timetable</h2><ul>${state.planner.map(p => `<li><strong>${esc(p.day)}:</strong> ${esc(p.task)}</li>`).join("")}</ul><script>window.onload=()=>window.print();<\/script>`);
        w.document.close();
      });
    }

    function renderCustomize(host) {
      host.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <h3>🎧 Ambient Focus Soundscape (Offline!)</h3>
            <p class="muted" style="font-size:13px">Pure Web Audio synthesized sounds — zero MP3 downloads!</p>
            <div class="row mt-2" style="gap:8px">
              <button class="btn btn-sm ${ambient.mode === "off" ? "btn-primary" : ""}" data-amb="off">🔇 Off</button>
              <button class="btn btn-sm ${ambient.mode === "rain" ? "btn-primary" : ""}" data-amb="rain">🌧 Soft Rain</button>
              <button class="btn btn-sm ${ambient.mode === "waves" ? "btn-primary" : ""}" data-amb="waves">🌊 Ocean Waves</button>
              <button class="btn btn-sm ${ambient.mode === "drone" ? "btn-primary" : ""}" data-amb="drone">🧘 Focus Drone</button>
            </div>
            <div class="control-row mt-2">
              <label>Volume</label>
              <input type="range" id="ambVol" min="0.02" max="0.6" step="0.02" value="0.22" />
            </div>
          </div>
          <div class="card">
            <h3>🎨 Accent Theme Studio</h3>
            <p class="muted" style="font-size:13px">Pick your favorite Atlas Academy color palette!</p>
            <div class="grid-2 mt-2" style="gap:8px">
              ${Object.entries(ACCENTS).map(([k, v]) => `
                <button class="btn btn-sm" data-acc="${k}" style="border-color:${v.primary}">
                  <span style="width:14px;height:14px;border-radius:50%;background:linear-gradient(135deg,${v.primary},${v.accent})"></span>
                  ${v.name}
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      `;
      host.querySelectorAll("[data-amb]").forEach(b => b.addEventListener("click", () => {
        setAmbient(b.dataset.amb, parseFloat(host.querySelector("#ambVol").value));
        renderCustomize(host);
      }));
      host.querySelector("#ambVol").addEventListener("input", e => {
        if (ambient.gain) ambient.gain.gain.value = parseFloat(e.target.value) * (ambient.mode === "drone" ? 0.25 : 1);
      });
      host.querySelectorAll("[data-acc]").forEach(b => b.addEventListener("click", () => {
        const k = b.dataset.acc;
        state.accentTheme = k;
        applyAccent(k);
        onSave();
        toast(`Theme switched to ${ACCENTS[k].name}!`, "success");
      }));
    }

    draw();
  }

  window.AtlasUltimate2 = { renderGamesHub, stopAll, applyAccent, COUNTRIES };

  // Re-apply saved accent color on boot
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      const s = window.__ATLAS_GET_STATE?.();
      if (s && s.accentTheme) applyAccent(s.accentTheme);
    }, 150);
  });
})();
