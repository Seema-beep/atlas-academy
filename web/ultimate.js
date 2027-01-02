/* =====================================================================
   ATLAS ACADEMY — ULTIMATE EDITION SUITE
   1. Floating "Ask Kaaji" Smart AI Tutor Dock (searches all 122 lessons,
      118 elements, 85 glossary terms, 32 formulas, 12 labs & voice!)
   2. Flash Anzan Speed Mental Math Trainer (real timed flashing sums!)
   3. Timed Olympiad Mock Exam Mode (20 Qs, timer, navigator, breakdown)
   4. Daily Missions / Quests Widget (bonus XP!)
   5. Backup Export / Import (transfer progress across devices!)
   ===================================================================== */

window.AtlasUltimate = (() => {
  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function speakFriendly(text) {
    try {
      if (window.AtlasVoice) {
        window.AtlasVoice.speakText(text, { lang: "en-IN", rate: 0.98 });
        return;
      }
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/[^\w\s.,!?'"():;+\-*/=%]/g, " "));
      const voices = window.speechSynthesis.getVoices() || [];
      const best = voices.find(v => /en|hi/i.test(v.lang) && /Online\s*\(Natural\)|Natural|Neural|Aria|Jenny|Neerja|Google|Samantha/i.test(v.name)) || voices.find(v => /^en/i.test(v.lang));
      if (best) u.voice = best;
      u.rate = 0.96;
      u.pitch = 1.0;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  /* -------------------------------------------------------------------
     1. SMART "ASK KAAJI" TUTOR ENGINE (100% offline & instant!)
     ------------------------------------------------------------------- */
  function answerQuestion(raw) {
    const q = String(raw || "").trim().toLowerCase();
    const getState = window.__ATLAS_GET_STATE || (() => ({}));
    const name = (getState().studentName || "").trim().split(/\s+/)[0];
    const hi = name ? `${name}, ` : "";

    if (!q) return { text: `Hi ${hi}ask me anything about Math, Science, Abacus, Coding, History, Elements, or say "quiz me"!` };

    if (/^(hi|hello|hey|namaste|yo)\b/.test(q)) {
      return {
        text: `Hey ${name || "friend"}! 🦏 I'm Kaaji, your Atlas Academy teacher. Ask me to explain any topic, check an element (like "gold" or "oxygen"), look up a formula, or launch Flash Anzan & Mock Exams!`,
        actions: [
          { label: "⚡ Flash Anzan", view: "ultimate" },
          { label: "🎬 3D AI Videos", view: "videos" },
          { label: "🧪 12 Labs", view: "labs" }
        ]
      };
    }

    if (q.includes("quiz") || q.includes("test me")) {
      const qs = window.ATLAS_QUIZZES || [];
      const pick = qs[Math.floor(Math.random() * qs.length)];
      if (pick) {
        return {
          text: `Quick Challenge for you!\n\n${pick.q}\n\n${pick.opts.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join("\n")}\n\nAnswer: ${String.fromCharCode(65 + pick.ans)} — ${pick.exp}`,
          actions: [{ label: "⚡ Open Full Quiz Arena", view: "quiz" }]
        };
      }
    }

    if (q.includes("random fact") || q.includes("fun fact")) {
      const el = window.ATLAS_ELEMENTS[Math.floor(Math.random() * window.ATLAS_ELEMENTS.length)];
      return {
        text: `Fun Science Fact! Element #${el[0]} is ${el[2]} (${el[1]}): ${el[10]}`,
        actions: [{ label: "🧪 Open Periodic Table", view: "labs", labId: "periodic" }]
      };
    }

    if (q.includes("study tip") || q.includes("how to study") || q.includes("memory")) {
      return {
        text: `Here's my favorite study trick, ${hi}the Feynman Technique: read a lesson once, close it, and explain it aloud in simple words! Combine it with spaced flashcards and our 25-min Pomodoro timer for 3× better memory.`,
        actions: [
          { label: "🗂 Review Flashcards", view: "flashcards" },
          { label: "⏱ Focus Timer", view: "tools" }
        ]
      };
    }

    if (q.includes("abacus") || q.includes("anzan") || q.includes("soroban")) {
      return {
        text: `On the Soroban abacus, each rod holds 1 Heaven bead (worth 5) and 4 Earth beads (worth 1 each). Start with Level 1–2 direct moves, master Level 3 Small Friends (+4 = +5−1) & Level 4 Big Friends (+9 = −1+10), then train Level 8 Flash Anzan!`,
        actions: [
          { label: "🧮 Open Abacus Lab", view: "labs", labId: "abacus" },
          { label: "⚡ Try Flash Anzan", view: "ultimate" },
          { label: "📖 Abacus Levels 1–8", view: "library", subjectId: "abacus" }
        ]
      };
    }

    if (q.includes("pay") || q.includes("49") || q.includes("upi") || q.includes("phonepe") || q.includes("rupay")) {
      const cfg = window.ATLAS_CONFIG || {};
      return {
        text: `Our special Starter Courses are just ₹49! Pay to PhonePe/UPI number ${cfg.phonepeNumber || "7005695397"} (UPI ID: ${cfg.upiId || "7005695397@axl"}), then confirm at ${cfg.contactEmail || "worldofmanvik.management@gmail.com"}.`,
        actions: [
          { label: "💳 Open RuPay / UPI Page", href: "pay.html?course=Atlas%20Academy%20Starter%20Course&amount=49" },
          { label: "📧 Gmail & Support", view: "contact" }
        ]
      };
    }

    // Search Elements (exact name/symbol)
    const tokens = q.replace(/[?.,!]/g, "").split(/\s+/).filter(w => w.length >= 2 && !["what","is","the","how","does","explain","tell","me","about","define","for","are","and","who"].includes(w));
    const elHit = (window.ATLAS_ELEMENTS || []).find(e =>
      tokens.some(t => e[2].toLowerCase() === t || (t.length <= 2 && e[1].toLowerCase() === t))
    );
    if (elHit) {
      return {
        text: `⚛ ${elHit[2]} (${elHit[1]}) — Atomic #${elHit[0]}\nMass: ${elHit[3]} u • Phase: ${elHit[5]} • Shells: [${elHit[8].join(", ")}]\n\n${elHit[10]}`,
        actions: [{ label: "🧪 Inspect in Periodic Table", view: "labs", labId: "periodic" }]
      };
    }

    // Search Lessons
    let bestLes = null, bestScore = 0;
    (window.ATLAS_SUBJECTS || []).forEach(sub => {
      sub.lessons.forEach(les => {
        const titleL = les.title.toLowerCase();
        const hay = `${titleL} ${sub.name} ${les.intro} ${(les.takeaways || []).join(" ")}`.toLowerCase();
        let score = 0;
        if (titleL.includes(q)) score += 10;
        tokens.forEach(t => {
          if (titleL.includes(t)) score += 4;
          else if (hay.includes(t)) score += 1.5;
        });
        if (score > bestScore) { bestScore = score; bestLes = { les, sub }; }
      });
    });

    if (bestLes && bestScore >= 3) {
      const { les, sub } = bestLes;
      return {
        text: `📘 ${les.title} (${sub.name})\n\n${les.intro}\n${les.formula ? `\nFormula:\n${String(les.formula).split("\n")[0]}\n` : ""}\nKey takeaway: ${(les.takeaways || [])[0] || ""}`,
        actions: [
          { label: "📖 Read Full Lesson", view: "library", subjectId: sub.id, lessonId: les.id },
          { label: "🎬 Watch 3D Video", view: "videos", videoLesson: les, videoSub: sub },
          { label: "📊 Open PPT Slides", view: "ppt" }
        ]
      };
    }

    // Search Formulas
    const fmHit = (window.ATLAS_FORMULAS || []).find(f => tokens.some(t => f.title.toLowerCase().includes(t) || f.cat.toLowerCase().includes(t)));
    if (fmHit) {
      return {
        text: `📐 ${fmHit.title} (${fmHit.cat})\n${fmHit.expr}\n\n${fmHit.note}`,
        actions: [{ label: "📐 Formula Vault", view: "reference" }]
      };
    }

    // Search Glossary
    const glHit = (window.ATLAS_GLOSSARY || []).find(g => tokens.some(t => g.term.toLowerCase().includes(t)));
    if (glHit) {
      return {
        text: `📖 ${glHit.term} (${glHit.cat})\n\n${glHit.def}`,
        actions: [{ label: "📖 Full Glossary", view: "reference" }]
      };
    }

    // Friendly fallback with instant AI video & course generation!
    return {
      text: `Great question, ${hi}I don't have an exact prewritten note for "${raw}" yet — but I can instantly generate a 3D narrated AI Video OR a full multi-module Course on it!`,
      actions: [
        { label: `🎬 Generate 3D Video on "${raw.slice(0, 18)}"`, view: "videos", videoTopic: raw },
        { label: "🎓 Generate AI Course", view: "courses" }
      ]
    };
  }

  function mountKaajiDock(onNavigate) {
    if (document.getElementById("kaajiDockBtn")) return;
    const btn = document.createElement("button");
    btn.id = "kaajiDockBtn";
    btn.className = "kaaji-dock-btn";
    btn.title = "Ask Kaaji — Your AI Study Tutor";
    btn.innerHTML = `<img src="assets/kaaji-teacher.jpg" alt="Ask Kaaji" /><span class="kd-pulse"></span>`;
    document.body.appendChild(btn);

    const panel = document.createElement("div");
    panel.id = "kaajiDockPanel";
    panel.className = "kaaji-dock-panel hidden";
    panel.innerHTML = `
      <div class="kd-head">
        <div class="row" style="gap:9px; flex-wrap:nowrap">
          <img src="assets/kaaji-teacher.jpg" alt="Kaaji" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:2px solid #38bdf8" />
          <div>
            <div style="font-weight:800; font-size:14px">Ask Kaaji</div>
            <div style="font-size:11px; color:#67e8f9">Offline AI Tutor • 122 Lessons</div>
          </div>
        </div>
        <button class="icon-btn sm" id="kdClose">&#10005;</button>
      </div>
      <div class="kd-msgs" id="kdMsgs">
        <div class="kd-msg bot">Hi! I'm <strong>Kaaji</strong> 🦏 Ask me any Math, Science, Coding, Abacus, or Element question — or click a chip below!</div>
      </div>
      <div class="kd-chips">
        <button class="kd-chip" data-kq="Quiz me">⚡ Quiz me</button>
        <button class="kd-chip" data-kq="Random fact">🎲 Random fact</button>
        <button class="kd-chip" data-kq="Abacus small friends">🧮 Abacus tip</button>
        <button class="kd-chip" data-kq="Study tip">🧠 Study tip</button>
        <button class="kd-chip" data-kq="Gold">⚛ Gold</button>
      </div>
      <div class="kd-input-row">
        <input type="text" id="kdInput" placeholder="Ask Kaaji anything..." />
        <button class="btn btn-primary btn-sm" id="kdSend">Ask</button>
      </div>
    `;
    document.body.appendChild(panel);

    const msgs = panel.querySelector("#kdMsgs");
    const inp = panel.querySelector("#kdInput");

    function pushMsg(who, text, actions = []) {
      const div = document.createElement("div");
      div.className = `kd-msg ${who}`;
      div.textContent = text;
      if (who === "bot") {
        const bar = document.createElement("div");
        bar.className = "kd-act-row";
        const sp = document.createElement("button");
        sp.className = "kd-act-btn";
        sp.textContent = "🔊 Read";
        sp.addEventListener("click", () => speakFriendly(text));
        bar.appendChild(sp);
        actions.forEach(a => {
          const b = document.createElement(a.href ? "a" : "button");
          b.className = "kd-act-btn primary";
          b.textContent = a.label;
          if (a.href) {
            b.href = a.href;
            b.style.textDecoration = "none";
          } else {
            b.addEventListener("click", () => {
              panel.classList.add("hidden");
              if (a.videoLesson && window.AtlasStudio) {
                onNavigate("videos", { videoObj: window.AtlasStudio.buildVideoFromLesson(a.videoLesson, a.videoSub) });
              } else {
                onNavigate(a.view, a);
              }
            });
          }
          bar.appendChild(b);
        });
        div.appendChild(bar);
      }
      msgs.appendChild(div);
      msgs.scrollTop = msgs.scrollHeight;
    }

    function send(val) {
      const text = (val !== undefined ? val : inp.value).trim();
      if (!text) return;
      if (val === undefined) inp.value = "";
      pushMsg("user", text);
      const ans = answerQuestion(text);
      setTimeout(() => pushMsg("bot", ans.text, ans.actions || []), 140);
    }

    btn.addEventListener("click", () => {
      panel.classList.toggle("hidden");
      if (!panel.classList.contains("hidden")) setTimeout(() => inp.focus(), 60);
    });
    panel.querySelector("#kdClose").addEventListener("click", () => {
      panel.classList.add("hidden");
      try { window.speechSynthesis?.cancel(); } catch (_) {}
    });
    panel.querySelector("#kdSend").addEventListener("click", () => send());
    inp.addEventListener("keydown", e => { if (e.key === "Enter") send(); });
    panel.querySelectorAll("[data-kq]").forEach(c => c.addEventListener("click", () => send(c.dataset.kq)));
  }

  /* -------------------------------------------------------------------
     2. DAILY QUESTS WIDGET (For Home Hub!)
     ------------------------------------------------------------------- */
  function renderDailyQuestsHTML(state) {
    const today = new Date().toISOString().slice(0, 10);
    const claimed = state.dailyClaimDay === today;
    const tasks = [
      { id: "q-les", icon: "📖", label: "Complete at least 1 lesson", done: state.completedLessons.length > 0 },
      { id: "q-lab", icon: "🧪", label: "Explore 2+ interactive labs", done: state.visitedLabs.length >= 2 },
      { id: "q-quiz", icon: "⚡", label: "Answer 5+ quiz questions", done: state.questionsAnswered >= 5 },
      { id: "q-fc", icon: "🗂", label: "Review 3+ flashcards", done: state.flashcardsReviewed >= 3 }
    ];
    const doneCnt = tasks.filter(t => t.done).length;
    return `
      <div class="card mt-3" style="border-color:rgba(253,224,71,0.35); background:linear-gradient(125deg, rgba(99,102,241,0.10), rgba(245,158,11,0.08))">
        <div class="row-between mb-2">
          <div>
            <h3 style="margin:0">🎯 Daily Explorer Quests (${doneCnt}/${tasks.length})</h3>
            <div class="muted" style="font-size:12px">Complete all 4 milestones to claim a <strong>+100 XP</strong> bonus!</div>
          </div>
          <button class="btn btn-sm ${claimed ? "btn-success" : doneCnt === tasks.length ? "btn-primary" : ""}" id="claimDailyBtn" ${claimed || doneCnt < tasks.length ? "disabled" : ""}>
            ${claimed ? "✓ Bonus Claimed Today" : "Claim +100 XP"}
          </button>
        </div>
        <div class="grid-4" style="gap:10px">
          ${tasks.map(t => `
            <div class="card" style="padding:10px 12px; background:var(--bg-input); border-color:${t.done ? "rgba(16,185,129,0.5)" : "var(--border)"}">
              <div class="row-between"><span style="font-size:18px">${t.icon}</span><span class="chip ${t.done ? "success" : ""}">${t.done ? "✓ Done" : "Todo"}</span></div>
              <div style="font-size:12.5px; font-weight:650; margin-top:6px">${t.label}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  /* -------------------------------------------------------------------
     3. ULTIMATE ARENA VIEW: FLASH ANZAN + TIMED OLYMPIAD MOCK EXAM + BACKUP
     ------------------------------------------------------------------- */
  let anzanTimer = null;
  let mockTimer = null;

  function stopTimers() {
    if (anzanTimer) { clearInterval(anzanTimer); anzanTimer = null; }
    if (mockTimer) { clearInterval(mockTimer); mockTimer = null; }
  }

  function tickSound() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 780; g.gain.setValueAtTime(0.05, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.09);
    } catch (_) {}
  }

  function renderArena(container, { state, onSave, onXP, toast }) {
    stopTimers();
    let tab = "anzan";

    function draw() {
      stopTimers();
      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🚀 Ultimate Arena</h1>
            <p class="view-sub">Train lightning mental speed with <strong>Flash Anzan</strong>, conquer a <strong>Timed Olympiad Mock Exam</strong>, and back up your progress anywhere!</p>
          </div>
          <div class="kaaji-chip">
            <img src="assets/kaaji-space.jpg" alt="Kaaji" />
            <span>Pro Training Zone</span>
          </div>
        </div>
        <div class="filter-bar">
          <button class="tab-pill ${tab === "anzan" ? "active" : ""}" data-utab="anzan">🧮 Flash Anzan Trainer</button>
          <button class="tab-pill ${tab === "mock" ? "active" : ""}" data-utab="mock">🏆 Olympiad Mock Exam</button>
          <button class="tab-pill ${tab === "backup" ? "active" : ""}" data-utab="backup">💾 Analytics &amp; Backup</button>
        </div>
        <div id="ultBody"></div>
      `;
      container.querySelectorAll("[data-utab]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.utab; draw(); }));
      const body = container.querySelector("#ultBody");
      if (tab === "anzan") renderAnzan(body);
      else if (tab === "mock") renderMock(body);
      else renderBackup(body);
    }

    function renderAnzan(host) {
      let answer = 0, running = false, seq = [];
      host.innerHTML = `
        <div class="grid-2">
          <div class="card" style="text-align:center; padding:32px 24px">
            <div class="muted" style="font-size:12px; letter-spacing:0.1em; text-transform:uppercase; font-weight:700" id="azStatus">Ready for Flash Anzan</div>
            <div class="mono" id="azDisplay" style="font-size:96px; font-weight:900; color:#fde047; min-height:130px; display:grid; place-items:center; text-shadow:0 0 32px rgba(253,224,71,0.35)">?</div>
            <div id="azInputWrap" style="display:none; margin-top:10px">
              <div class="row" style="justify-content:center">
                <input type="number" id="azGuess" placeholder="Enter sum..." style="width:170px; font-size:20px; text-align:center; font-weight:800" />
                <button class="btn btn-success" id="azCheck">Check!</button>
              </div>
            </div>
            <div id="azResult" class="mt-2" style="font-size:14.5px; font-weight:700"></div>
          </div>
          <div class="card lab-controls">
            <h3>Configure Speed Drill</h3>
            <div class="control-row">
              <label>Digits per Number</label>
              <select id="azDigits">
                <option value="1" selected>1-Digit (1–9)</option>
                <option value="2">2-Digit (10–99)</option>
                <option value="3">3-Digit (100–999 — Grandmaster!)</option>
              </select>
            </div>
            <div class="control-row">
              <label>How Many Numbers</label>
              <select id="azCount">
                <option value="3">3 Numbers</option>
                <option value="5" selected>5 Numbers</option>
                <option value="7">7 Numbers</option>
                <option value="10">10 Numbers</option>
              </select>
            </div>
            <div class="control-row">
              <label>Flash Speed</label>
              <select id="azSpeed">
                <option value="1300">Relaxed (1.3s)</option>
                <option value="950" selected>Medium (0.95s)</option>
                <option value="650">Fast (0.65s)</option>
                <option value="420">Pro Lightning (0.42s)</option>
              </select>
            </div>
            <button class="btn btn-primary mt-2" id="azStart">⚡ Start Flash Anzan!</button>
            <p class="muted mt-2" style="font-size:12.5px">Visualize sliding Soroban beads mentally! Each correct sum awards <strong>+25 XP</strong>.</p>
          </div>
        </div>
      `;
      const $ = id => host.querySelector(id);
      $("#azStart").addEventListener("click", () => {
        if (running) return;
        stopTimers();
        const digits = parseInt($("#azDigits").value, 10);
        const count = parseInt($("#azCount").value, 10);
        const ms = parseInt($("#azSpeed").value, 10);
        const min = digits === 1 ? 1 : digits === 2 ? 10 : 100;
        const max = digits === 1 ? 9 : digits === 2 ? 99 : 999;
        seq = Array.from({ length: count }, () => min + Math.floor(Math.random() * (max - min + 1)));
        answer = seq.reduce((a, b) => a + b, 0);
        running = true;
        $("#azInputWrap").style.display = "none";
        $("#azResult").innerHTML = "";
        let i = 0;
        $("#azStatus").textContent = "Watch closely…";
        const showNext = () => {
          if (i >= seq.length) {
            stopTimers();
            running = false;
            $("#azDisplay").textContent = "=";
            $("#azStatus").textContent = "What was the total sum?";
            $("#azInputWrap").style.display = "block";
            $("#azGuess").value = "";
            $("#azGuess").focus();
            return;
          }
          $("#azDisplay").style.opacity = "0";
          setTimeout(() => {
            if (!host.querySelector("#azDisplay")) return;
            $("#azDisplay").textContent = String(seq[i]);
            $("#azDisplay").style.opacity = "1";
            $("#azStatus").textContent = `Number ${i + 1} / ${seq.length}`;
            tickSound();
            i++;
          }, 90);
        };
        showNext();
        anzanTimer = setInterval(showNext, ms);
      });

      const checkAns = () => {
        const g = parseInt($("#azGuess").value, 10);
        if (g === answer) {
          $("#azResult").innerHTML = `<span style="color:var(--success)">🎉 Spot on! ${seq.join(" + ")} = ${answer} (+25 XP)</span>`;
          if (onXP) onXP(25, null, false);
        } else {
          $("#azResult").innerHTML = `<span style="color:var(--danger)">Not quite! ${seq.join(" + ")} = <strong>${answer}</strong></span>`;
        }
        $("#azInputWrap").style.display = "none";
      };
      $("#azCheck").addEventListener("click", checkAns);
      $("#azGuess").addEventListener("keydown", e => { if (e.key === "Enter") checkAns(); });
    }

    function renderMock(host) {
      let pool = [], answers = {}, idx = 0, secLeft = 600, finished = false;
      host.innerHTML = `
        <div class="card" style="text-align:center; padding:34px; max-width:680px; margin:0 auto">
          <div style="font-size:48px">🏆</div>
          <h2 style="margin:8px 0">Timed Olympiad Mock Exam</h2>
          <p class="muted">20 randomized multi-subject questions • 10-minute countdown timer • Question jump palette • Instant subject breakdown &amp; score report!</p>
          <button class="btn btn-primary mt-2" id="mkStart">Start 10-Minute Mock Exam &rarr;</button>
        </div>
      `;

      function drawExam() {
        if (finished) {
          stopTimers();
          let correct = 0;
          const bySub = {};
          pool.forEach((q, i) => {
            bySub[q.subject] = bySub[q.subject] || { c: 0, t: 0 };
            bySub[q.subject].t++;
            if (answers[i] === q.ans) { correct++; bySub[q.subject].c++; }
          });
          const pct = Math.round((correct / pool.length) * 100);
          if (onXP) onXP(correct * 8, null, false);
          host.innerHTML = `
            <div class="card" style="max-width:740px; margin:0 auto; padding:28px">
              <div style="text-align:center">
                <div style="font-size:48px">${pct >= 80 ? "🥇" : pct >= 55 ? "🥈" : "🥉"}</div>
                <h2>Mock Exam Result: <span style="color:${pct >= 80 ? "var(--success)" : "var(--accent)"}">${pct}%</span></h2>
                <p class="muted">${correct} / ${pool.length} correct • Earned +${correct * 8} XP!</p>
              </div>
              <h3 class="mt-2">Subject Breakdown</h3>
              <div class="grid-2 mt-1" style="gap:10px">
                ${Object.entries(bySub).map(([k, v]) => {
                  const sp = Math.round((v.c / v.t) * 100);
                  return `<div class="card" style="padding:10px"><div class="row-between" style="font-size:12.5px"><strong style="text-transform:capitalize">${esc(k)}</strong><span>${v.c}/${v.t} (${sp}%)</span></div><div class="progress-bar mt-1"><div class="progress-fill" style="width:${sp}%"></div></div></div>`;
                }).join("")}
              </div>
              <div class="row mt-3" style="justify-content:center">
                <button class="btn btn-primary" id="mkAgain">Retake New Mock Exam</button>
              </div>
            </div>
          `;
          host.querySelector("#mkAgain").addEventListener("click", () => renderMock(host));
          return;
        }
        const q = pool[idx];
        const mm = String(Math.floor(secLeft / 60)).padStart(2, "0");
        const ss = String(secLeft % 60).padStart(2, "0");
        host.innerHTML = `
          <div class="card" style="max-width:780px; margin:0 auto; padding:24px">
            <div class="row-between mb-2">
              <span class="chip accent">Q ${idx + 1} / ${pool.length} • ${esc(q.subject)}</span>
              <span class="chip ${secLeft < 60 ? "danger" : "warn"} mono" id="mkClock">⏱ ${mm}:${ss}</span>
            </div>
            <div class="row mb-2" style="gap:5px; flex-wrap:wrap">
              ${pool.map((_, i) => `<button class="tab-pill ${i === idx ? "active" : ""}" data-mki="${i}" style="padding:4px 9px; font-size:11px; ${answers[i] !== undefined && i !== idx ? "border-color:#10b981;color:#10b981" : ""}">${i + 1}</button>`).join("")}
            </div>
            <h3 style="font-size:19px; line-height:1.45">${esc(q.q)}</h3>
            <div class="mt-2">
              ${q.opts.map((o, oi) => `
                <button class="quiz-opt ${answers[idx] === oi ? "correct" : ""}" data-mko="${oi}">
                  <span class="opt-letter">${String.fromCharCode(65 + oi)}</span><span>${esc(o)}</span>
                </button>
              `).join("")}
            </div>
            <div class="row-between mt-3">
              <button class="btn btn-sm" id="mkPrev" ${idx === 0 ? "disabled" : ""}>&larr; Prev</button>
              <div class="row">
                ${idx < pool.length - 1 ? `<button class="btn btn-sm btn-primary" id="mkNext">Next &rarr;</button>` : ""}
                <button class="btn btn-sm btn-success" id="mkSubmit">Submit Exam</button>
              </div>
            </div>
          </div>
        `;
        host.querySelectorAll("[data-mki]").forEach(b => b.addEventListener("click", () => { idx = parseInt(b.dataset.mki, 10); drawExam(); }));
        host.querySelectorAll("[data-mko]").forEach(b => b.addEventListener("click", () => { answers[idx] = parseInt(b.dataset.mko, 10); drawExam(); }));
        host.querySelector("#mkPrev")?.addEventListener("click", () => { idx--; drawExam(); });
        host.querySelector("#mkNext")?.addEventListener("click", () => { idx++; drawExam(); });
        host.querySelector("#mkSubmit").addEventListener("click", () => { finished = true; drawExam(); });
      }

      host.querySelector("#mkStart").addEventListener("click", () => {
        pool = window.ATLAS_QUIZZES.slice().sort(() => Math.random() - 0.5).slice(0, 20);
        answers = {}; idx = 0; secLeft = 600; finished = false;
        drawExam();
        mockTimer = setInterval(() => {
          secLeft--;
          const clk = host.querySelector("#mkClock");
          if (clk) clk.textContent = `⏱ ${String(Math.floor(secLeft / 60)).padStart(2, "0")}:${String(secLeft % 60).padStart(2, "0")}`;
          if (secLeft <= 0) { finished = true; drawExam(); }
        }, 1000);
      });
    }

    function renderBackup(host) {
      host.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <h3>📊 Subject Mastery Overview</h3>
            <div style="display:flex; flex-direction:column; gap:8px; margin-top:10px">
              ${window.ATLAS_SUBJECTS.map(s => {
                const d = s.lessons.filter(l => state.completedLessons.includes(l.id)).length;
                const p = Math.round((d / s.lessons.length) * 100);
                return `<div><div class="row-between" style="font-size:12px"><span>${s.icon} ${esc(s.name)}</span><span>${d}/${s.lessons.length} (${p}%)</span></div><div class="progress-bar"><div class="progress-fill" style="width:${p}%; background:${s.color}"></div></div></div>`;
              }).join("")}
            </div>
          </div>
          <div class="card">
            <h3>💾 Export / Restore Full Backup</h3>
            <p class="muted" style="font-size:13px">Transfer ALL your XP, completed lessons, custom flashcards, notes, personal labs, AI-generated courses, and student name between laptop and phone!</p>
            <div class="row mt-2">
              <button class="btn btn-primary" id="bkExport">⬇ Download Backup (.json)</button>
              <label class="btn" style="cursor:pointer">⬆ Restore Backup<input type="file" id="bkImport" accept="application/json" style="display:none" /></label>
            </div>
            <div class="quiz-explain mt-3">
              <strong>Pro Tip:</strong> Saved JSON backups work offline forever and never expire!
            </div>
          </div>
        </div>
      `;
      host.querySelector("#bkExport").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `atlas-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        toast("Backup JSON downloaded!", "success");
      });
      host.querySelector("#bkImport").addEventListener("change", async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const data = JSON.parse(await file.text());
          if (!data || typeof data !== "object") throw new Error("Invalid backup file");
          Object.assign(state, data);
          onSave();
          toast("Backup restored! Refreshing view…", "success");
          setTimeout(() => location.reload(), 500);
        } catch (err) {
          toast("Could not restore backup: " + err.message, "warn");
        }
      });
    }

    draw();
  }

  return { mountKaajiDock, renderDailyQuestsHTML, renderArena, stopTimers, answerQuestion };
})();
