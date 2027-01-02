/* =====================================================================
   ATLAS ACADEMY — AI-Powered Learning Hub (v46 Flagship)
   5 High-Priority Pillars:
   1. Atlas AI Mentor (Socratic Tutor: Explain, Quiz, Hint, Check Understanding)
   2. Smart Weakness Detector (Real Telemetry + Mistake Log + Revision Actions)
   3. Ask Atlas with a Photo (Camera/Upload + Step-by-Step Guidance via Gemini)
   4. Voice Learning Assistant (Real Speech-to-Text + Live Gemini + Spoken Reply)
   5. Adaptive Learning Path (Dynamic Multi-Week Roadmap from Real Progress)
   ===================================================================== */

window.AtlasAIHub = (() => {
  const PROXY_URL = () => (window.ATLAS_GEMINI_PROXY_URL || "https://atlas-gemini-proxy.atlas-academy-manvik.workers.dev").trim();
  const USER_KEY_STORAGE = "atlas_user_gemini_key_v1";
  const UNDERSTAND_KEY = "atlas_ai_understanding_v1"; // { subjectId: 0..100 }
  const MISTAKE_KEY = "atlas_ai_mistakes_v1";         // [{ id, subjectId, topic, ts }]
  const MENTOR_LOG_KEY = "atlas_ai_mentor_log_v1";    // [{ role, text, mode }]
  const GOAL_PREF_KEY = "atlas_ai_goal_pref_v1";      // { goal, mins }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function loadJSON(key, fb) {
    try { const r = JSON.parse(localStorage.getItem(key) || "null"); return r ?? fb; } catch (_) { return fb; }
  }
  function saveJSON(key, v) {
    try { localStorage.setItem(key, JSON.stringify(v)); } catch (_) {}
  }
  function getUserKey() {
    try { return (localStorage.getItem(USER_KEY_STORAGE) || "").trim(); } catch (_) { return ""; }
  }

  function extractInteractionsText(data) {
    if (!data) return "";
    if (typeof data.output_text === "string" && data.output_text.trim()) return data.output_text.trim();
    const parts = [];
    if (Array.isArray(data.steps)) {
      for (const step of data.steps) {
        if (step?.type === "model_output" && Array.isArray(step.content)) {
          for (const item of step.content) {
            if (item?.type === "text" && typeof item.text === "string") parts.push(item.text);
          }
        }
      }
    }
    return parts.join("").trim();
  }

  async function askAI({ message, systemHint = "", imageBase64 = null, imageMime = null, history = [] }) {
    const userKey = getUserKey();

    // If an image is attached and user saved their own Gemini key, call multimodal Interactions API directly!
    if (imageBase64 && userKey) {
      const content = [
        { type: "text", text: `${systemHint ? systemHint + "\n\n" : ""}${message || "Please guide me step by step on this image."}` },
        { type: "image", data: imageBase64, mime_type: imageMime || "image/jpeg" }
      ];
      const res = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
        method: "POST",
        headers: { "x-goog-api-key": userKey, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gemini-helium",
          input: content,
          generation_config: { max_output_tokens: 900 }
        })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        const txt = extractInteractionsText(data);
        if (txt) return { ok: true, text: txt, source: "Gemini Vision (Your Key)" };
      }
      return { ok: false, error: data?.error?.message || `Gemini Vision HTTP ${res.status}` };
    }

    // Standard path: owner's live Cloudflare Worker Gemini proxy (encrypted server-side key!)
    const target = PROXY_URL();
    if (target) {
      try {
        const payload = {
          message: systemHint ? `${systemHint}\n\nStudent: ${message}` : message,
          history: history.slice(-6)
        };
        if (imageBase64) {
          payload.imageBase64 = imageBase64;
          payload.imageMime = imageMime || "image/jpeg";
        }
        const res = await fetch(target, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const d = await res.json().catch(() => ({}));
        if (res.ok && d?.ok && d.text) {
          return { ok: true, text: d.text, source: `Gemini (${d.model || "gemini-helium"})`, visionSupported: !imageBase64 || Boolean(d.visionUsed) };
        }
      } catch (_) {}
    }

    // Fallback: user's own local Gemini key (text-only)
    if (userKey && !imageBase64) {
      try {
        const res = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
          method: "POST",
          headers: { "x-goog-api-key": userKey, "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "gemini-helium",
            input: systemHint ? `${systemHint}\n\nStudent: ${message}` : message,
            generation_config: { max_output_tokens: 750 }
          })
        });
        const d = await res.json().catch(() => ({}));
        const txt = extractInteractionsText(d);
        if (res.ok && txt) return { ok: true, text: txt, source: "Gemini (Your Key)" };
      } catch (_) {}
    }

    return { ok: false, error: "AI proxy temporarily unreachable." };
  }

  function speakText(text, lang = "en-IN", onEnd = null) {
    try {
      if (window.AtlasVoice) {
        window.AtlasVoice.speakText(text, { lang, rate: 0.98, onEnd });
        return;
      }
      if (!window.speechSynthesis) { onEnd?.(); return; }
      window.speechSynthesis.cancel();
      const clean = String(text || "").replace(/[*_`#]+/g, "").replace(/\n+/g, ". ");
      const u = new SpeechSynthesisUtterance(clean.slice(0, 700));
      u.lang = lang;
      u.rate = 0.96;
      u.pitch = 1.0;
      const vs = window.speechSynthesis.getVoices() || [];
      const pick = vs.find(v => v.lang?.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()) && /Online\s*\(Natural\)|natural|neural|google|aria|neerja|prabhat|samantha/i.test(v.name))
        || vs.find(v => v.lang?.toLowerCase().startsWith(lang.slice(0, 2).toLowerCase()));
      if (pick) u.voice = pick;
      if (onEnd) u.onend = onEnd;
      u.onerror = () => onEnd?.();
      window.speechSynthesis.speak(u);
    } catch (_) { onEnd?.(); }
  }

  function computeWeaknesses(state) {
    const subs = window.ATLAS_SUBJECTS || [];
    const understand = loadJSON(UNDERSTAND_KEY, {});
    const mistakes = loadJSON(MISTAKE_KEY, []);
    const completed = state?.completedLessons || [];

    return subs.map(s => {
      const total = (s.lessons || []).length || 1;
      const done = (s.lessons || []).filter(l => completed.includes(l.id)).length;
      const compPct = Math.round((done / total) * 100);
      const uScore = Number.isFinite(understand[s.id]) ? understand[s.id] : null;
      const mCount = mistakes.filter(m => m.subjectId === s.id).length;

      // Composite mastery score (0..100): lower = weaker!
      let score = compPct * 0.65 + (uScore !== null ? uScore * 0.35 : compPct * 0.35) - mCount * 14;
      score = Math.max(0, Math.min(100, Math.round(score)));
      const level = (mCount > 0 || (uScore !== null && uScore < 55) || score < 35) ? "weak" : score < 70 ? "mid" : "strong";
      const nextLesson = (s.lessons || []).find(l => !completed.includes(l.id)) || (s.lessons || [])[0];
      return { sub: s, done, total, compPct, uScore, mCount, score, level, nextLesson };
    }).sort((a, b) => a.score - b.score);
  }

  function buildAdaptivePlan(state, goal, mins) {
    const ranked = computeWeaknesses(state);
    const weakFirst = ranked.filter(r => r.level === "weak");
    const goalFilters = {
      ncert: /math|phys|chem|bio|hist|geo|lang/,
      stem: /phys|chem|bio|math|engin|quantum|spaceexp/,
      olympiad: /math|abacus|phys|cs|think|quantum/,
      jee: /math|phys|chem|quantum/,
      neet: /bio|chem|phys|health/,
      coding: /cs|math|business|think/
    };
    const rx = goalFilters[goal] || /.*/;
    const pool = [
      ...weakFirst.filter(r => rx.test(r.sub.id)),
      ...ranked.filter(r => rx.test(r.sub.id) && r.level !== "weak"),
      ...ranked.filter(r => !rx.test(r.sub.id))
    ];
    const perWeek = mins >= 60 ? 5 : mins >= 30 ? 4 : 3;
    const weeks = [];
    for (let w = 0; w < 4; w++) {
      const items = [];
      for (let i = 0; i < perWeek; i++) {
        const entry = pool[(w * perWeek + i) % pool.length];
        if (!entry) continue;
        const lesson = entry.sub.lessons?.[i % (entry.sub.lessons.length || 1)] || entry.nextLesson;
        items.push({
          sub: entry.sub,
          lesson,
          reason: entry.mCount > 0 ? `${entry.mCount} logged mistake(s)` : entry.level === "weak" ? "Priority weakness" : entry.done < entry.total ? "Next unfinished" : "Revision boost",
          labId: entry.sub.labLink || null
        });
      }
      weeks.push({
        week: w + 1,
        title: w === 0 ? "Stabilize Core Foundations" : w === 1 ? "Deepen Concepts & Labs" : w === 2 ? "Speed, Traps & Practice" : "Mock Revision & Mastery",
        items
      });
    }
    return weeks;
  }

  let activeRecog = null;
  function stopVoice() {
    try { activeRecog?.stop?.(); } catch (_) {}
    activeRecog = null;
    try { window.speechSynthesis?.cancel(); } catch (_) {}
  }

  function render(container, { state, onSave, onNavigate, onXP, toast }) {
    stopVoice();
    let tab = "mentor";
    let mentorMode = "explain";
    let mentorSub = (window.ATLAS_SUBJECTS?.[0]?.id) || "math";
    let mentorBusy = false;

    let photoDataUrl = null;
    let photoB64 = null;
    let photoMime = "image/jpeg";
    let photoMode = "steps";
    let photoResult = "";
    let photoNote = "";
    let photoBusy = false;

    let voiceLang = "en-IN";
    let voiceAutoSpeak = true;
    let voiceListening = false;
    let voiceLog = [{ role: "bot", text: "Hi! Tap the microphone and ask me anything aloud — science, math, NCERT, JEE, NEET, or coding!" }];
    let voiceBusy = false;

    const goalPref = loadJSON(GOAL_PREF_KEY, { goal: "ncert", mins: 30 });

    const paint = () => {
      const subs = window.ATLAS_SUBJECTS || [];
      const understand = loadJSON(UNDERSTAND_KEY, {});
      const mistakes = loadJSON(MISTAKE_KEY, []);
      const mentorLog = loadJSON(MENTOR_LOG_KEY, [
        { role: "bot", mode: "explain", text: "Hi! I'm your **Atlas AI Mentor** (powered by Gemini). Pick a subject & mode above — I can explain concepts simply, quiz you, give just a hint without spoiling answers, and track your understanding!" }
      ]);

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🤖 Atlas AI Learning Hub</h1>
            <p class="view-sub">Personal Socratic AI Mentor, Smart Weakness Detector, Photo Doubt Solver, Voice Assistant &amp; Adaptive Roadmap.</p>
          </div>
          <span class="chip success">Gemini AI Powered</span>
        </div>

        <div class="row mb-2" style="gap:7px;flex-wrap:wrap">
          ${[
            ["mentor", "🧠 1. AI Mentor"],
            ["weakness", "🎯 2. Weakness Detector"],
            ["photo", "📸 3. Ask with Photo"],
            ["voice", "🎙️ 4. Voice Assistant"],
            ["path", "🗺️ 5. Adaptive Path"]
          ].map(([id, lbl]) => `
            <button class="wc-fpill ${tab === id ? "active" : ""}" data-aitab="${id}">${lbl}</button>
          `).join("")}
        </div>

        <div id="aiHubBody"></div>
      `;

      const body = container.querySelector("#aiHubBody");

      /* ---------------- TAB 1: ATLAS AI MENTOR ---------------- */
      if (tab === "mentor") {
        const curSub = subs.find(s => s.id === mentorSub) || subs[0];
        const uVal = Number.isFinite(understand[mentorSub]) ? understand[mentorSub] : 50;
        body.innerHTML = `
          <div class="grid-2" style="grid-template-columns:minmax(0,1.65fr) minmax(250px,0.85fr);gap:16px;align-items:start">
            <div class="card" style="display:flex;flex-direction:column;gap:10px">
              <div class="row" style="gap:6px;flex-wrap:wrap">
                ${[
                  ["explain", "💡 Explain Simply"],
                  ["quiz", "❓ Quiz Me"],
                  ["hint", "🗝️ Hint Only"],
                  ["solve", "🪜 Step-by-Step"]
                ].map(([m, lbl]) => `<button class="btn btn-sm ${mentorMode === m ? "btn-primary" : ""}" data-mmode="${m}">${lbl}</button>`).join("")}
              </div>
              <div id="mentorChatBox" style="background:var(--bg-input);border:1px solid var(--border);border-radius:12px;padding:12px;max-height:360px;overflow-y:auto;display:flex;flex-direction:column;gap:10px">
                ${mentorLog.map(m => `
                  <div style="align-self:${m.role === "user" ? "flex-end" : "flex-start"};max-width:86%;padding:10px 13px;border-radius:14px;background:${m.role === "user" ? "linear-gradient(135deg,var(--primary),#4f46e5)" : "var(--bg-card)"};color:${m.role === "user" ? "#fff" : "var(--text)"};border:1px solid var(--border);font-size:13.2px;white-space:pre-wrap;line-height:1.5">${esc(m.text)}</div>
                `).join("")}
                ${mentorBusy ? `<div class="muted" style="font-size:12.5px">🧠 Atlas AI Mentor is thinking...</div>` : ""}
              </div>
              <form id="mentorForm" class="row" style="gap:8px;flex-wrap:nowrap">
                <input type="text" id="mentorInput" placeholder="Ask anything about ${esc(curSub?.name || "any topic")}..." style="flex:1" required />
                <button type="submit" class="btn btn-primary" ${mentorBusy ? "disabled" : ""}>Send →</button>
              </form>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                <button class="btn btn-sm" id="mentorGotIt">✅ Got It! (+20%)</button>
                <button class="btn btn-sm" id="mentorNeedHint">🗝️ Still Need Hint</button>
                <button class="btn btn-sm" id="mentorConfused">😕 Confused (−10%)</button>
                <button class="btn btn-sm btn-ghost" id="mentorClear">Clear Chat</button>
              </div>
            </div>

            <div class="card">
              <h3 style="margin-top:0">Understanding Tracker</h3>
              <label style="font-size:12px;color:var(--text-muted)">Focus Subject:</label>
              <select id="mentorSubSel" style="width:100%;margin:6px 0 12px">
                ${subs.map(s => `<option value="${s.id}" ${s.id === mentorSub ? "selected" : ""}>${s.icon} ${esc(s.name)}</option>`).join("")}
              </select>
              <div class="row-between" style="font-size:12.5px;font-weight:800;margin-bottom:4px">
                <span>${esc(curSub?.name || "")}</span>
                <span style="color:${uVal >= 75 ? "#34d399" : uVal >= 45 ? "#fde047" : "#f87171"}">${uVal}%</span>
              </div>
              <div class="progress-bar mb-2"><div class="progress-fill" style="width:${uVal}%;background:${uVal >= 75 ? "#10b981" : uVal >= 45 ? "#f59e0b" : "#ef4444"}"></div></div>
              <p class="muted" style="font-size:12px">Your self-rated understanding automatically feeds into the <strong>Smart Weakness Detector</strong> and <strong>Adaptive Learning Path</strong>!</p>
              <div class="row mt-2" style="gap:6px;flex-wrap:wrap">
                <button class="btn btn-sm" id="mentorOpenSub">📖 Open Lessons</button>
                <button class="btn btn-sm" id="mentorOpenVid">🎬 Animated Video</button>
              </div>
            </div>
          </div>
        `;

        const box = body.querySelector("#mentorChatBox");
        if (box) box.scrollTop = box.scrollHeight;

        body.querySelectorAll("[data-mmode]").forEach(b => b.addEventListener("click", () => { mentorMode = b.dataset.mmode; paint(); }));
        body.querySelector("#mentorSubSel").onchange = e => { mentorSub = e.target.value; paint(); };
        body.querySelector("#mentorOpenSub").onclick = () => onNavigate("library", { subjectId: mentorSub, lessonId: null });
        body.querySelector("#mentorOpenVid").onclick = () => onNavigate("videos");
        body.querySelector("#mentorClear").onclick = () => { saveJSON(MENTOR_LOG_KEY, []); paint(); };

        const bumpUnderstand = (delta) => {
          const map = loadJSON(UNDERSTAND_KEY, {});
          const prev = Number.isFinite(map[mentorSub]) ? map[mentorSub] : 50;
          map[mentorSub] = Math.max(0, Math.min(100, prev + delta));
          saveJSON(UNDERSTAND_KEY, map);
          toast?.(`Understanding updated: ${map[mentorSub]}%`, delta > 0 ? "success" : "warn");
          if (delta > 0 && onXP) onXP(10, null, true);
          paint();
        };
        body.querySelector("#mentorGotIt").onclick = () => bumpUnderstand(20);
        body.querySelector("#mentorConfused").onclick = () => bumpUnderstand(-10);
        body.querySelector("#mentorNeedHint").onclick = () => {
          mentorMode = "hint";
          const inp = body.querySelector("#mentorInput");
          if (inp) { inp.value = "Give me just one small hint for this concept without revealing the final answer."; inp.focus(); }
        };

        body.querySelector("#mentorForm").addEventListener("submit", async e => {
          e.preventDefault();
          const msg = body.querySelector("#mentorInput").value.trim();
          if (!msg || mentorBusy) return;
          const log = loadJSON(MENTOR_LOG_KEY, mentorLog);
          log.push({ role: "user", mode: mentorMode, text: msg });
          saveJSON(MENTOR_LOG_KEY, log);
          mentorBusy = true;
          paint();

          const modePrompt = {
            explain: `Explain simply like a warm personal tutor with 1 real-world analogy, then end with 1 quick check question. Subject: ${curSub?.name}.`,
            quiz: `Act as a Socratic tutor: ask the student 2 short progressive quiz questions on this topic (do NOT give the answers yet!). Subject: ${curSub?.name}.`,
            hint: `Give ONLY a helpful nudge/hint — DO NOT reveal the final answer! Subject: ${curSub?.name}.`,
            solve: `Break this down into crisp numbered steps with clear reasoning. Subject: ${curSub?.name}.`
          }[mentorMode];

          const res = await askAI({ message: msg, systemHint: modePrompt, history: log.slice(-6) });
          log.push({
            role: "bot",
            mode: mentorMode,
            text: res.ok ? res.text : `Offline quick tip for "${msg}": Break it into Definition → Core Formula → 1 Worked Example → Teach it back in your own words! (AI proxy unreachable right now.)`
          });
          saveJSON(MENTOR_LOG_KEY, log.slice(-24));
          mentorBusy = false;
          if (onXP) onXP(10, null, true);
          paint();
        });
      }

      /* ---------------- TAB 2: SMART WEAKNESS DETECTOR ---------------- */
      if (tab === "weakness") {
        const ranked = computeWeaknesses(state);
        const weak = ranked.filter(r => r.level === "weak");
        const mid = ranked.filter(r => r.level === "mid");
        const strong = ranked.filter(r => r.level === "strong");

        body.innerHTML = `
          <div class="grid-3 mb-2" style="gap:12px">
            <div class="card" style="border-color:rgba(239,68,68,0.45)"><div class="muted" style="font-size:11px;font-weight:800">NEEDS REVISION</div><div style="font-size:28px;font-weight:900;color:#f87171">${weak.length}</div><div class="muted" style="font-size:12px">Priority topics right now</div></div>
            <div class="card" style="border-color:rgba(245,158,11,0.45)"><div class="muted" style="font-size:11px;font-weight:800">IN PROGRESS</div><div style="font-size:28px;font-weight:900;color:#fde047">${mid.length}</div><div class="muted" style="font-size:12px">Keep practicing steadily</div></div>
            <div class="card" style="border-color:rgba(16,185,129,0.45)"><div class="muted" style="font-size:11px;font-weight:800">STRONG MASTERY</div><div style="font-size:28px;font-weight:900;color:#34d399">${strong.length}</div><div class="muted" style="font-size:12px">Maintain with flashcards</div></div>
          </div>

          <div class="card mb-2" style="border-color:rgba(99,102,241,0.4)">
            <h3 style="margin-top:0">📝 Log a Test / Quiz Mistake (Auto-Prioritizes Revision!)</h3>
            <form id="wkLogForm" class="row" style="gap:8px;flex-wrap:wrap">
              <select id="wkSubSel" style="min-width:190px">
                ${subs.map(s => `<option value="${s.id}">${s.icon} ${esc(s.name)}</option>`).join("")}
              </select>
              <input type="text" id="wkTopicInp" placeholder="Topic where you struggled (e.g. Quadratic roots, Ohm's Law)" style="flex:1;min-width:220px" required />
              <button type="submit" class="btn btn-primary btn-sm">+ Log Weakness</button>
            </form>
            ${mistakes.length ? `
              <div class="row mt-2" style="gap:6px;flex-wrap:wrap">
                ${mistakes.slice(0, 8).map(m => {
                  const s = subs.find(x => x.id === m.subjectId);
                  return `<span class="chip warn">${esc(s?.icon || "⚠️")} ${esc(m.topic)} <button type="button" data-del-mk="${m.id}" style="border:0;background:none;color:inherit;cursor:pointer;font-weight:900;padding:0 0 0 4px">×</button></span>`;
                }).join("")}
              </div>
            ` : ""}
          </div>

          <h3 class="mb-1">Priority Revision Queue</h3>
          <div class="grid-2" style="gap:12px">
            ${ranked.slice(0, 10).map(r => `
              <div class="card" style="border-color:${r.level === "weak" ? "rgba(239,68,68,0.45)" : r.level === "mid" ? "rgba(245,158,11,0.4)" : "rgba(16,185,129,0.4)"}">
                <div class="row-between">
                  <div class="row" style="gap:8px"><span style="font-size:20px">${r.sub.icon}</span><strong>${esc(r.sub.name)}</strong></div>
                  <span class="chip ${r.level === "weak" ? "danger" : r.level === "mid" ? "warn" : "success"}">${r.score}%</span>
                </div>
                <div class="muted mt-1" style="font-size:11.8px">Lessons: ${r.done}/${r.total} • Understanding: ${r.uScore !== null ? r.uScore + "%" : "Not rated"} • Mistakes logged: ${r.mCount}</div>
                <div class="progress-bar mt-1 mb-2"><div class="progress-fill" style="width:${r.score}%;background:${r.level === "weak" ? "#ef4444" : r.level === "mid" ? "#f59e0b" : "#10b981"}"></div></div>
                <div class="row" style="gap:6px;flex-wrap:wrap">
                  ${r.nextLesson ? `<button class="btn btn-sm btn-primary" data-wk-les="${r.sub.id}:${r.nextLesson.id}">📖 Revise Lesson</button>` : ""}
                  <button class="btn btn-sm" data-wk-ment="${r.sub.id}">🧠 Ask Mentor</button>
                  <button class="btn btn-sm" data-wk-quiz="1">⚡ Quiz</button>
                </div>
              </div>
            `).join("")}
          </div>
        `;

        body.querySelector("#wkLogForm").addEventListener("submit", e => {
          e.preventDefault();
          const subjectId = body.querySelector("#wkSubSel").value;
          const topic = body.querySelector("#wkTopicInp").value.trim();
          if (!topic) return;
          const list = loadJSON(MISTAKE_KEY, []);
          list.unshift({ id: `mk-${Date.now()}`, subjectId, topic, ts: Date.now() });
          saveJSON(MISTAKE_KEY, list);
          toast?.("Logged! Smart Weakness Detector updated your queue.", "success");
          paint();
        });
        body.querySelectorAll("[data-del-mk]").forEach(b => b.addEventListener("click", () => {
          saveJSON(MISTAKE_KEY, loadJSON(MISTAKE_KEY, []).filter(x => x.id !== b.dataset.delMk));
          paint();
        }));
        body.querySelectorAll("[data-wk-les]").forEach(b => b.addEventListener("click", () => {
          const [sid, lid] = b.dataset.wkLes.split(":");
          onNavigate("library", { subjectId: sid, lessonId: lid });
        }));
        body.querySelectorAll("[data-wk-ment]").forEach(b => b.addEventListener("click", () => {
          mentorSub = b.dataset.wkMent; mentorMode = "explain"; tab = "mentor"; paint();
        }));
        body.querySelectorAll("[data-wk-quiz]").forEach(b => b.addEventListener("click", () => onNavigate("quiz")));
      }

      /* ---------------- TAB 3: ASK ATLAS WITH A PHOTO ---------------- */
      if (tab === "photo") {
        const hasKey = Boolean(getUserKey());
        body.innerHTML = `
          <div class="grid-2" style="gap:16px;align-items:start">
            <div class="card">
              <h3 style="margin-top:0">📸 Upload a Question or Your Working</h3>
              <p class="muted" style="font-size:12.5px;margin-top:0">Take a clear photo of a textbook question, diagram, or handwritten step — Atlas gives step-by-step guidance!</p>
              <label style="display:block;border:2px dashed rgba(56,189,248,0.5);border-radius:14px;padding:24px;text-align:center;cursor:pointer;background:var(--bg-input);margin-bottom:12px">
                <input type="file" id="phFileInp" accept="image/*" capture="environment" style="display:none" />
                ${photoDataUrl
                  ? `<img src="${photoDataUrl}" alt="Uploaded question" style="max-width:100%;max-height:240px;border-radius:10px;display:block;margin:0 auto" />`
                  : `<div style="font-size:38px;margin-bottom:6px">📷</div><strong>Tap to upload photo or open camera</strong><div class="muted" style="font-size:11.5px;margin-top:3px">Supports JPG, PNG, WebP</div>`}
              </label>
              <div class="row mb-2" style="gap:6px;flex-wrap:wrap">
                ${[
                  ["steps", "🪜 Step-by-Step"],
                  ["check", "🔍 Check My Working"],
                  ["hint", "🗝️ Hint Only"]
                ].map(([k, lbl]) => `<button type="button" class="btn btn-sm ${photoMode === k ? "btn-primary" : ""}" data-phm="${k}">${lbl}</button>`).join("")}
              </div>
              <textarea id="phNote" rows="2" placeholder="Optional: describe what you tried or type the question text too..." style="width:100%;margin-bottom:10px">${esc(photoNote)}</textarea>
              <button class="btn btn-primary" id="phAnalyzeBtn" style="width:100%" ${photoBusy ? "disabled" : ""}>${photoBusy ? "Analyzing Photo..." : "✨ Ask Atlas to Guide Me"}</button>
              <div class="muted mt-2" style="font-size:11.3px">
                ${hasKey ? "✅ Your local Gemini Vision key is set — full multimodal image reading is active!" : "ℹ️ Tip: For direct image-vision reading inside your browser, you can optionally paste your own Gemini API key in the Ask Kaaji chatbot ⚙ menu (stored only in your browser). Without it, we still guide you on any text you type above!"}
              </div>
            </div>
            <div class="card">
              <h3 style="margin-top:0">Step-by-Step Guidance</h3>
              <div id="phResultBox" style="background:var(--bg-input);border:1px solid var(--border);border-radius:12px;padding:14px;min-height:220px;white-space:pre-wrap;font-size:13.3px;line-height:1.58">
                ${photoResult ? esc(photoResult) : "Upload a question photo and click \"Ask Atlas to Guide Me\" to see step-by-step reasoning here!"}
              </div>
              ${photoResult ? `<button class="btn btn-sm mt-2" id="phSpeakBtn">🔊 Read Guidance Aloud</button>` : ""}
            </div>
          </div>
        `;

        body.querySelector("#phFileInp").addEventListener("change", e => {
          const f = e.target.files?.[0];
          if (!f) return;
          photoMime = f.type || "image/jpeg";
          const reader = new FileReader();
          reader.onload = () => {
            photoDataUrl = String(reader.result || "");
            photoB64 = photoDataUrl.includes(",") ? photoDataUrl.split(",")[1] : null;
            paint();
          };
          reader.readAsDataURL(f);
        });
        body.querySelectorAll("[data-phm]").forEach(b => b.addEventListener("click", () => { photoMode = b.dataset.phm; paint(); }));
        body.querySelector("#phNote").addEventListener("input", e => { photoNote = e.target.value; });
        body.querySelector("#phSpeakBtn")?.addEventListener("click", () => speakText(photoResult));

        body.querySelector("#phAnalyzeBtn").addEventListener("click", async () => {
          if (!photoB64 && !photoNote.trim()) {
            toast?.("Upload a photo or type the question first!", "warn");
            return;
          }
          photoBusy = true;
          photoResult = "";
          paint();
          const sys = {
            steps: "Give clear, encouraging step-by-step guidance for this student question. Show formulas and highlight the final answer cleanly.",
            check: "Inspect the student's working carefully, identify the exact first step where any mistake occurs, explain why, and show the corrected step.",
            hint: "Give ONLY 1–2 helpful hints to nudge the student forward — do NOT spoil the final answer!"
          }[photoMode];
          const res = await askAI({
            message: photoNote.trim() || "Please analyze this uploaded question photo and help me solve it.",
            systemHint: sys,
            imageBase64: photoB64,
            imageMime: photoMime
          });
          photoBusy = false;
          if (res.ok && res.text) {
            photoResult = (photoB64 && !getUserKey() && res.visionSupported === false
              ? "Note: Our shared proxy currently reads text only — add your own Gemini API key in Ask Kaaji ⚙ for direct pixel vision, or type the equation above!\n\n"
              : "") + res.text;
            if (onXP) onXP(15, null, true);
          } else {
            photoResult = "Could not reach Gemini Vision right now. Double-check your connection (or type the question text above / add a local Gemini key in Ask Kaaji ⚙).";
          }
          paint();
        });
      }

      /* ---------------- TAB 4: VOICE LEARNING ASSISTANT ---------------- */
      if (tab === "voice") {
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        body.innerHTML = `
          <div class="card" style="max-width:860px;margin:0 auto;text-align:center">
            <h3 style="margin-top:0">🎙️ Speak &amp; Learn with Atlas Voice Assistant</h3>
            <p class="muted" style="font-size:13px;margin-top:0">Tap the mic, speak naturally in English or Hindi, and Kaaji replies aloud in real time!</p>
            <div class="row mb-2" style="justify-content:center;gap:8px;flex-wrap:wrap">
              <select id="vcLangSel">
                <option value="en-IN" ${voiceLang === "en-IN" ? "selected" : ""}>English (India)</option>
                <option value="en-US" ${voiceLang === "en-US" ? "selected" : ""}>English (US)</option>
                <option value="hi-IN" ${voiceLang === "hi-IN" ? "selected" : ""}>Hindi (हिन्दी)</option>
              </select>
              <button class="btn btn-sm" id="vcAutoSpeakBtn">${voiceAutoSpeak ? "🔊 Auto-Speak: ON" : "🔇 Auto-Speak: OFF"}</button>
            </div>
            <button id="vcMicBtn" style="width:108px;height:108px;border-radius:999px;border:4px solid ${voiceListening ? "#ef4444" : "#38bdf8"};background:${voiceListening ? "rgba(239,68,68,0.22)" : "rgba(56,189,248,0.16)"};font-size:40px;cursor:pointer;box-shadow:0 0 ${voiceListening ? "34px #ef444488" : "20px #38bdf855"};transition:all 0.2s">
              ${voiceListening ? "⏹" : "🎙️"}
            </button>
            <div style="font-weight:800;margin-top:10px;color:${voiceListening ? "#f87171" : "var(--accent)"}">
              ${!SR ? "Voice input not supported in this browser — type below!" : voiceBusy ? "Thinking..." : voiceListening ? "Listening... speak now!" : "Tap Microphone to Speak"}
            </div>
            <div class="row mt-2" style="justify-content:center;gap:6px;flex-wrap:wrap">
              ${["Explain Newton's 3rd Law", "Quiz me on Class 10 Acids", "Give me a quadratic shortcut", "What is photosynthesis?"].map(p => `<button class="wc-fpill" data-vchip="${esc(p)}">${esc(p)}</button>`).join("")}
            </div>
            <div id="vcLogBox" style="text-align:left;background:var(--bg-input);border:1px solid var(--border);border-radius:12px;padding:12px;margin-top:14px;max-height:260px;overflow-y:auto;display:flex;flex-direction:column;gap:8px">
              ${voiceLog.map(m => `<div style="align-self:${m.role === "user" ? "flex-end" : "flex-start"};max-width:85%;padding:9px 12px;border-radius:12px;background:${m.role === "user" ? "var(--primary)" : "var(--bg-card)"};color:${m.role === "user" ? "#fff" : "var(--text)"};font-size:13px">${esc(m.text)}</div>`).join("")}
            </div>
            <form id="vcTextForm" class="row mt-2" style="gap:8px">
              <input type="text" id="vcTextInp" placeholder="Or type what you want to say..." style="flex:1" />
              <button type="submit" class="btn btn-primary btn-sm">Ask →</button>
            </form>
          </div>
        `;

        const sendVoiceQuery = async (spoken) => {
          const clean = String(spoken || "").trim();
          if (!clean) return;
          voiceLog.push({ role: "user", text: clean });
          voiceBusy = true;
          paint();
          const res = await askAI({
            message: clean,
            systemHint: "Reply in a warm, concise conversational tone (2–4 short sentences max) suitable for being read aloud to a student!",
            history: voiceLog.slice(-6)
          });
          const reply = res.ok ? res.text : "Sorry, I couldn't connect right now. Please try again in a moment!";
          voiceLog.push({ role: "bot", text: reply });
          voiceBusy = false;
          if (onXP) onXP(10, null, true);
          paint();
          if (voiceAutoSpeak) speakText(reply, voiceLang);
        };

        body.querySelector("#vcLangSel").onchange = e => { voiceLang = e.target.value; };
        body.querySelector("#vcAutoSpeakBtn").onclick = () => { voiceAutoSpeak = !voiceAutoSpeak; paint(); };
        body.querySelectorAll("[data-vchip]").forEach(b => b.addEventListener("click", () => sendVoiceQuery(b.dataset.vchip)));
        body.querySelector("#vcTextForm").addEventListener("submit", e => {
          e.preventDefault();
          sendVoiceQuery(body.querySelector("#vcTextInp").value);
        });
        body.querySelector("#vcMicBtn").addEventListener("click", () => {
          if (!SR) { toast?.("Use Chrome/Edge for live mic voice input!", "warn"); return; }
          if (voiceListening) { stopVoice(); voiceListening = false; paint(); return; }
          try {
            const rec = new SR();
            rec.lang = voiceLang;
            rec.interimResults = false;
            rec.maxAlternatives = 1;
            activeRecog = rec;
            voiceListening = true;
            paint();
            rec.onresult = ev => {
              voiceListening = false;
              const transcript = ev.results?.[0]?.[0]?.transcript || "";
              if (transcript) sendVoiceQuery(transcript);
              else paint();
            };
            rec.onerror = () => { voiceListening = false; toast?.("Could not hear speech — check mic permission.", "warn"); paint(); };
            rec.onend = () => { if (voiceListening) { voiceListening = false; paint(); } };
            rec.start();
          } catch (_) {
            voiceListening = false;
            toast?.("Mic access unavailable.", "warn");
            paint();
          }
        });
      }

      /* ---------------- TAB 5: ADAPTIVE LEARNING PATH ---------------- */
      if (tab === "path") {
        const pref = loadJSON(GOAL_PREF_KEY, goalPref);
        const weeks = buildAdaptivePlan(state, pref.goal, pref.mins);

        body.innerHTML = `
          <div class="card mb-2" style="background:linear-gradient(125deg,rgba(99,102,241,0.16),rgba(16,185,129,0.12));border-color:rgba(99,102,241,0.4)">
            <div class="row-between" style="flex-wrap:wrap;gap:12px">
              <div>
                <h3 style="margin:0 0 4px">🗺️ Personalized 4-Week Adaptive Roadmap</h3>
                <div class="muted" style="font-size:12.5px">Automatically prioritizes your weak subjects, logged mistakes &amp; unfinished lessons!</div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <select id="apGoalSel">
                  ${[
                    ["ncert", "School / NCERT (6–10)"],
                    ["stem", "STEM Explorer"],
                    ["olympiad", "Olympiad Prep"],
                    ["jee", "JEE Foundation"],
                    ["neet", "NEET Foundation"],
                    ["coding", "Coding & AI Builder"]
                  ].map(([k, lbl]) => `<option value="${k}" ${pref.goal === k ? "selected" : ""}>${lbl}</option>`).join("")}
                </select>
                <select id="apMinSel">
                  ${[15, 30, 60].map(m => `<option value="${m}" ${pref.mins === m ? "selected" : ""}>${m} min / day</option>`).join("")}
                </select>
                <button class="btn btn-primary btn-sm" id="apReplanBtn">🔄 Re-Plan Now</button>
              </div>
            </div>
          </div>

          <div class="grid-2" style="gap:14px">
            ${weeks.map(wk => `
              <div class="card">
                <div class="row-between mb-2">
                  <div>
                    <div class="wc-eyebrow">WEEK ${wk.week}</div>
                    <h3 style="margin:2px 0 0">${esc(wk.title)}</h3>
                  </div>
                  <span class="chip primary">${wk.items.length} Steps</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:8px">
                  ${wk.items.map((it, idx) => `
                    <div class="lesson-list-item" style="padding:9px 10px;cursor:default;align-items:center;gap:8px">
                      <span style="font-size:18px">${it.sub.icon}</span>
                      <div style="flex:1;min-width:0">
                        <div style="font-weight:750;font-size:12.6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${idx + 1}. ${esc(it.lesson?.title || it.sub.name)}</div>
                        <div class="muted" style="font-size:11px">${esc(it.sub.name)} • <span style="color:#67e8f9">${esc(it.reason)}</span></div>
                      </div>
                      <button class="btn btn-sm btn-primary" data-ap-go="${it.sub.id}:${it.lesson?.id || ""}" style="padding:4px 8px;font-size:11px">Start →</button>
                    </div>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        `;

        const savePref = () => {
          const goal = body.querySelector("#apGoalSel").value;
          const mins = Number(body.querySelector("#apMinSel").value);
          saveJSON(GOAL_PREF_KEY, { goal, mins });
          toast?.("Adaptive roadmap rebuilt from your latest progress!", "success");
          paint();
        };
        body.querySelector("#apGoalSel").onchange = savePref;
        body.querySelector("#apMinSel").onchange = savePref;
        body.querySelector("#apReplanBtn").onclick = savePref;
        body.querySelectorAll("[data-ap-go]").forEach(b => b.addEventListener("click", () => {
          const [sid, lid] = b.dataset.apGo.split(":");
          onNavigate("library", { subjectId: sid, lessonId: lid || null });
        }));
      }

      container.querySelectorAll("[data-aitab]").forEach(b => b.addEventListener("click", () => {
        stopVoice();
        tab = b.dataset.aitab;
        paint();
      }));
    };

    paint();
  }

  return { render, stopVoice, computeWeaknesses, buildAdaptivePlan };
})();
