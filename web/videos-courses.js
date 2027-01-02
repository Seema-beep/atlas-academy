/* =====================================================================
   ATLAS ACADEMY — Kaaji AI Interactive Video Studio, Courses,
   ₹49 PhonePe/UPI Flow, Subscriptions Coming Soon & Gmail Contact Box
   ===================================================================== */

window.AtlasStudio = (() => {
  let videoStop = null;

  // Preload Kaaji the Rhinoceros Teacher AI Illustrations
  const KAAJI_IMGS = {};
  const KAAJI_SRCS = {
    teacher: "assets/kaaji-teacher.jpg",
    lab: "assets/kaaji-lab.jpg",
    space: "assets/kaaji-space.jpg"
  };
  Object.entries(KAAJI_SRCS).forEach(([key, src]) => {
    const img = new Image();
    img.src = src;
    KAAJI_IMGS[key] = img;
  });

  function stopVideo() {
    if (typeof videoStop === "function") {
      try { videoStop(); } catch (_) {}
      videoStop = null;
    }
    try { window.AtlasVoiceover?.stopPlayback?.(); } catch (_) {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pickKaajiScene(subId, visual) {
    const s = String(subId || "").toLowerCase();
    if (s.includes("chem") || s.includes("phys") || s.includes("bio") || visual === "waves") return "lab";
    if (s.includes("geo") || s.includes("music") || s.includes("cs") || visual === "orbit" || visual === "stars") return "space";
    return "teacher";
  }

  function studentFirst() {
    try {
      const n = (window.__ATLAS_GET_STATE?.()?.studentName || "").trim();
      return n ? n.split(/\s+/)[0] : "";
    } catch (_) { return ""; }
  }

  function buildVideoFromLesson(lesson, sub) {
    const color = sub?.color || "#6366f1";
    const s0 = lesson.sections?.[0];
    const s1 = lesson.sections?.[1];
    const fn = studentFirst();
    const scenes = [
      {
        badge: "KAAJI AI INTRO",
        title: lesson.title,
        narration: `Hi${fn ? " " + fn : ""}, I'm Kaaji your rhinoceros teacher! Welcome to our 3D interactive video on ${lesson.title}. ${lesson.intro}`,
        bullets: [sub?.name || "Atlas Academy", lesson.level || "Core Concept", lesson.readTime || "Interactive"],
        visual: "orbit",
        art: pickKaajiScene(sub?.id, "orbit"),
        color
      },
      {
        badge: "CORE IDEA",
        title: s0?.heading || "How It Works",
        narration: s0?.text || lesson.intro,
        bullets: (lesson.takeaways || []).slice(0, 2),
        visual: "waves",
        art: pickKaajiScene(sub?.id, "waves"),
        color
      }
    ];
    if (s1 || lesson.formula) {
      scenes.push({
        badge: lesson.formula ? "KEY FORMULA" : "DEEP DIVE",
        title: s1?.heading || "Formula & Pattern",
        narration: s1?.text || `Here is the key relationship to remember: ${String(lesson.formula || "").replace(/\n+/g, ". ")}`,
        formula: lesson.formula ? String(lesson.formula).split("\n")[0] : null,
        bullets: (lesson.takeaways || []).slice(1, 3),
        visual: "grid",
        art: "teacher",
        color
      });
    }
    scenes.push({
      badge: "KEY TAKEAWAYS",
      title: "Kaaji's Key Takeaways",
      narration: `Before our interactive quiz pause, remember: ${(lesson.takeaways || []).join(". ")}`,
      bullets: lesson.takeaways || [],
      visual: "nodes",
      art: "space",
      color
    });
    if (lesson.check) {
      scenes.push({
        badge: "INTERACTIVE CHECKPOINT",
        title: "Quick Pause & Check!",
        narration: `Let's pause and check your understanding with Kaaji. ${lesson.check.q}`,
        checkpoint: lesson.check,
        visual: "pulse",
        art: "teacher",
        color
      });
    }
    scenes.push({
      badge: "SUMMARY",
      title: "Great Job! What's Next?",
      narration: `Awesome job completing this AI video with Kaaji on ${lesson.title}. Try the matching interactive lab or quiz arena next to lock it into memory!`,
      bullets: ["Review flashcards tomorrow", "Teach it back in your own words", "Keep your daily streak alive!"],
      visual: "stars",
      art: "space",
      color
    });
    return {
      id: `vid-${lesson.id}`,
      title: lesson.title,
      subjectName: sub?.name || "Featured",
      subjectIcon: sub?.icon || "🎬",
      color,
      scenes,
      lessonRef: sub ? { subjectId: sub.id, lessonId: lesson.id } : null,
      labRef: sub?.labLink || null
    };
  }

  function inferSubjectKey(text) {
    const low = String(text || "").toLowerCase();
    if (/snow|winter|solstice|ice/.test(low)) return "winter";
    if (/abacus|soroban|anzan|bead/.test(low)) return "abacus";
    if (/quantum|qubit|photon|double-slit|relativity|superposition/.test(low)) return "quantum";
    if (/rocket|orbit|isro|chandrayaan|space|planet|black hole|astron|satellit|mars|moon/.test(low)) return "spaceexp";
    if (/startup|mvp|pricing|business|founder|money|compound|econ|market|supply/.test(low)) return "business";
    if (/psych|memory|habit|mindset|brain|recall|focus|sleep|emotion/.test(low)) return "psychology";
    if (/sql|python|code|binary|web app|full stack|chatbot|algorithm|cyber|git|api|ai /.test(low)) return "cs";
    if (/react|chem|exotherm|acid|molecule|periodic|atom|organic/.test(low)) return "chemistry";
    if (/dna|bio|cell|organ|genetic|punnett|health/.test(low)) return "biology";
    if (/music|chord|pitch|piano|song|rhythm/.test(low)) return "music";
    if (/speak|ethos|pathos|debate|persuad|story|script|write|essay|language|idiom|design/.test(low)) return "languages";
    if (/projectile|robot|circuit|ohm|optic|lens|sound|wave|pendulum|gravity|torque|kinemat|physics|thermo|airplane/.test(low)) return "physics";
    if (/math|quadrat|trig|calc|matrix|vector|gradient|pigeonhole|olympiad|prime|log|probab|geomet|zero/.test(low)) return "math";
    return "general";
  }

  function buildCustomAIVideo(topicRaw) {
    const topic = topicRaw.trim();
    const low = topic.toLowerCase();
    for (const sub of window.ATLAS_SUBJECTS) {
      const hit = sub.lessons.find(l => l.title.toLowerCase().includes(low));
      if (hit) return buildVideoFromLesson(hit, sub);
    }
    const palette = ["#6366f1", "#06b6d4", "#10b981", "#f43f5e", "#f59e0b", "#a855f7"];
    const color = palette[Math.abs(topic.split("").reduce((a, c) => a + c.charCodeAt(0), 0)) % palette.length];
    const inferredKey = inferSubjectKey(topic);
    return {
      id: `vid-custom-${Date.now()}`,
      title: topic,
      subjectId: inferredKey,
      subjectName: "Kaaji Custom Animated Topic",
      subjectIcon: "🦏",
      color,
      scenes: [
        {
          badge: "KAAJI AI INTRO",
          title: `Exploring ${topic}`,
          narration: `Hello friend! I'm Kaaji, your rhinoceros teacher! Today we're going to explore ${topic} step by step with visual intuition and a quick quiz pause.`,
          bullets: ["Big-picture intuition", "Core building blocks", "Interactive self-check"],
          visual: "orbit",
          art: "teacher",
          color
        },
        {
          badge: "FIRST PRINCIPLES",
          title: `What Makes ${topic} Work?`,
          narration: `To master ${topic} from first principles, ask three simple questions: What problem does it solve? What are its main parts? And what rules connect them together?`,
          bullets: [`Define ${topic} simply`, "Spot inputs, rules & outcomes", "Connect to real-world examples"],
          visual: "waves",
          art: "lab",
          color
        },
        {
          badge: "MENTAL MODEL",
          title: `Applying ${topic}`,
          narration: `Let's jump into the cosmic classroom! Visualizing ${topic} as a diagram or mini experiment locks concepts in far faster than rereading text.`,
          bullets: ["Sketch a quick picture", "Test extreme edge cases", "Notice common mistakes"],
          visual: "grid",
          art: "space",
          color
        },
        {
          badge: "MEMORY ANCHOR",
          title: "Kaaji's Feynman Recap",
          narration: `Try explaining ${topic} out loud as if teaching a curious friend. Wherever you pause marks the exact spot to write in Study Notes or turn into a flashcard.`,
          bullets: ["Recall without peeking", "Keep words simple & clear", "Add a custom flashcard"],
          visual: "nodes",
          art: "teacher",
          color
        },
        {
          badge: "INTERACTIVE CHECKPOINT",
          title: "Pause & Check!",
          narration: `Quick check from Kaaji: which habit locks ${topic} into long-term memory fastest?`,
          checkpoint: {
            q: `Which strategy builds the strongest mastery of "${topic}"?`,
            opts: [
              "Rereading notes passively once",
              "Explaining it simply + spaced active recall",
              "Highlighting every line",
              "Skipping practice problems"
            ],
            ans: 1,
            exp: "Active recall combined with the Feynman Technique and spaced repetition dramatically outperforms passive review."
          },
          visual: "pulse",
          art: "lab",
          color
        },
        {
          badge: "NEXT STEPS",
          title: "Well Done, Scholar!",
          narration: `You finished your custom animated AI video with Kaaji on ${topic}! Save a note, try one of our 18 interactive labs, or generate another topic anytime.`,
          bullets: ["Write a Study Note", "Explore 18 interactive labs", "Generate another topic!"],
          visual: "stars",
          art: "space",
          color
        }
      ],
      lessonRef: null,
      labRef: null
    };
  }

  const KAAJI_SPECIALS = [
    { topic: "How Black Holes Bend Time", icon: "🕳️", sub: "Kaaji Special • Space" },
    { topic: "Inside a Quantum Computer", icon: "⚛️", sub: "Kaaji Special • Future Tech" },
    { topic: "The Secret of Abacus Anzan Speed", icon: "🧮", sub: "Kaaji Special • Abacus" },
    { topic: "How Airplanes Actually Stay Aloft", icon: "✈️", sub: "Kaaji Special • Engineering" },
    { topic: "Zero: India's Greatest Gift to Math", icon: "0️⃣", sub: "Kaaji Special • History" },
    { topic: "How Your Brain Forms Lasting Habits", icon: "🧠", sub: "Kaaji Special • Brain Science" }
  ];

  const VIDEO_PLAYLISTS = [
    { id: "pl-space", icon: "🌌", title: "Space & Black Holes Marathon", subId: "astronomy", desc: "Stars, black holes, galaxies, rockets & gravitational waves." },
    { id: "pl-abacus", icon: "🧮", title: "Abacus Levels 1–8 Series", subId: "abacus", desc: "Full Soroban bead basics, friends, multiplication & Anzan!" },
    { id: "pl-code", icon: "💻", title: "Coding, AI & Cybersecurity", subId: "cs", desc: "Binary, Big-O, Internet, OOP, Git, SQL, Cyber & AI." },
    { id: "pl-math", icon: "∑", title: "Exam Math Power Pack", subId: "math", desc: "Primes, quadratics, trig, logs, matrices, complex & calculus." },
    { id: "pl-science", icon: "⚛️", title: "Physics & Chemistry Wonders", subId: "physics", desc: "Motion, magnets, circuits, thermodynamics, nuclear & quantum." },
    { id: "pl-mind", icon: "🧠", title: "Health, Money & Languages", subId: "health", desc: "Brain, sleep, habits, nutrition, stress & longevity." }
  ];

  function getFeaturedVideos() {
    const out = [];
    window.ATLAS_SUBJECTS.forEach(sub => {
      sub.lessons.forEach(les => {
        const v = buildVideoFromLesson(les, sub);
        v.subjectId = sub.id;
        out.push(v);
      });
    });
    KAAJI_SPECIALS.forEach((sp, i) => {
      const v = buildCustomAIVideo(sp.topic);
      v.id = `vid-special-${i}`;
      v.subjectId = "special";
      v.subjectName = sp.sub;
      v.subjectIcon = sp.icon;
      out.unshift(v);
    });
    return out;
  }

  /* -------------------------------------------------------------------
     VIEW: KAAJI AI INTERACTIVE VIDEO STUDIO
     ------------------------------------------------------------------- */
  function renderVideos(container, { onXP, onNavigate, openTopic = null }) {
    stopVideo();
    const featured = getFeaturedVideos();
    let activeVideo = openTopic
      ? (typeof openTopic === "string" ? buildCustomAIVideo(openTopic) : openTopic)
      : featured[0];
    let filterSub = "all";
    let filterQ = "";

    let sceneIdx = 0;
    let playing = false;
    let speed = 1.0;
    let voiceOn = true;
    let autoPlayNext = true;
    let sceneElapsed = 0;
    let sceneDur = 8500;
    let beatIdx = 0;
    let beatElapsed = 0;
    let activePartIdx = 0;
    let partCount = 1;
    let activeSentence = "";
    let partCharIdx = 0;
    let prevArtKey = "teacher";
    let curArtKey = "teacher";
    let usingRealVoice = false;
    let realVoiceLabel = "";
    let waitingAudio = false;
    let waitingCheckpoint = false;
    let checkpointAnswered = {};
    let rafId = null;
    let lastTs = performance.now();

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">🎬 Kaaji AI Interactive Video Studio</h1>
          <p class="view-sub"><strong>${featured.length} ready-to-play 3D animated videos</strong> taught by <strong>Kaaji the Rhinoceros</strong> — or generate a custom video on any topic!</p>
        </div>
        <div class="kaaji-chip">
          <img src="assets/kaaji-teacher.jpg" alt="Kaaji" />
          <span>${featured.length} Videos Ready 🦏</span>
        </div>
      </div>

      <div class="card mb-2" style="background:linear-gradient(125deg, rgba(99,102,241,0.16), rgba(6,182,212,0.10)); border-color:rgba(99,102,241,0.38)">
        <div class="row" style="gap:10px; flex-wrap:wrap">
          <input type="text" id="aiTopicInput" placeholder="Ask Kaaji to generate an AI video on any topic (e.g., Black Holes, Gravity, Supply & Demand)..." style="flex:1; min-width:260px" />
          <button class="btn btn-primary" id="aiGenBtn">✨ Generate Video</button>
          <button class="btn" id="aiJumpCourseBtn">🎓 Generate Course</button>
        </div>
      </div>

      <div class="lab-grid-layout">
        <div class="card" style="padding:14px">
          <div class="video-stage" id="videoStage">
            <canvas id="vidCanvas" width="900" height="506"></canvas>
            <div class="video-checkpoint hidden" id="vidCheckpoint"></div>
            <div class="video-subtitles" id="vidSubtitles"></div>
          </div>

          <div class="video-chapters mt-2" id="vidChapters"></div>

          <div class="row-between mt-2">
            <div class="row">
              <button class="btn btn-primary btn-sm" id="vidPlayBtn">&#9654; Play</button>
              <button class="btn btn-sm" id="vidPrevBtn">&laquo; Prev</button>
              <button class="btn btn-sm" id="vidNextBtn">Next &raquo;</button>
              <button class="btn btn-sm" id="vidRestartBtn">&#8635; Restart</button>
            </div>
            <div class="row">
              <button class="btn btn-sm" id="vidVoiceBtn">&#128266; Voice: ON</button>
              <button class="btn btn-sm" id="vidAutoNextBtn" title="Automatically advance to the next video">⏭ Auto-Next: ON</button>
              <button class="btn btn-sm" id="vidFullBtn" title="Fullscreen video stage">⛶ Full</button>
              <select id="vidTonePick" title="Kaaji's voice tone preset (extracted from Manvik's bright presenter style)" style="padding:5px 8px; font-size:12px; max-width:168px">
                <option value="bright-presenter">✨ Bright Tone</option>
                <option value="energetic-young">⚡ Youthful Tone</option>
                <option value="warm-teacher">😊 Warm Calm</option>
              </select>
              <select id="vidVoicePick" title="Choose Kaaji's warm human voice" style="padding:5px 8px; font-size:12px; max-width:170px"><option value="">Auto Warm Voice</option></select>
              <button class="btn btn-sm" id="vidTestVoiceBtn" title="Preview Kaaji's voice">🎧 Test</button>
              <button class="btn btn-sm" id="vidVoiceoverBtn" title="Record or upload YOUR real voice as Kaaji!" style="border-color:rgba(244,63,94,0.55)">🎙️ My Voice</button>
              <select id="vidSpeed" style="padding:5px 8px; font-size:12.5px">
                <option value="0.8">0.8×</option>
                <option value="0.95">0.95×</option>
                <option value="1" selected>1.0×</option>
                <option value="1.15">1.15×</option>
                <option value="1.35">1.35×</option>
              </select>
            </div>
          </div>

          <div class="row-between mt-2 muted" style="font-size:12.5px">
            <span id="vidSceneInfo">Scene 1 / 6</span>
            <div class="row" id="vidQuickLinks"></div>
          </div>
        </div>

        <div class="card" style="padding:14px; display:flex; flex-direction:column; gap:8px">
          <div class="row-between">
            <h3 style="margin:0">Video Library</h3>
            <span class="chip accent" id="vidCountChip">${featured.length}</span>
          </div>
          <input type="search" id="vidSearch" placeholder="Search videos..." style="width:100%; padding:7px 10px; font-size:12.5px" />
          <select id="vidSubFilter" style="width:100%; padding:6px 9px; font-size:12.5px">
            <option value="all">All Subjects &amp; Specials (${featured.length})</option>
            <option value="special">✨ Kaaji Specials (${KAAJI_SPECIALS.length})</option>
            ${window.ATLAS_SUBJECTS.map(s => `<option value="${s.id}">${s.icon} ${esc(s.name)} (${s.lessons.length})</option>`).join("")}
          </select>
          <div style="display:flex; flex-direction:column; gap:6px; max-height:395px; overflow-y:auto" id="vidList"></div>
        </div>
      </div>

      <div class="card mt-2">
        <h3 style="margin-bottom:10px">🔥 Curated Kaaji Video Playlists</h3>
        <div class="grid-3">
          ${VIDEO_PLAYLISTS.map(pl => `
            <button class="card interactive" data-pl="${pl.subId}" style="text-align:left; font-family:inherit; padding:12px 14px; cursor:pointer">
              <div class="row" style="gap:10px; flex-wrap:nowrap">
                <span style="font-size:24px">${pl.icon}</span>
                <div style="min-width:0">
                  <div style="font-weight:750; font-size:13.5px; color:var(--text)">${esc(pl.title)}</div>
                  <div class="muted" style="font-size:11.5px">${esc(pl.desc)}</div>
                </div>
              </div>
            </button>
          `).join("")}
        </div>
      </div>

      <div class="card mt-2">
        <h3 id="vidScriptTitle">Kaaji's Narration Script</h3>
        <div class="grid-3 mt-2" id="vidStoryboard"></div>
      </div>
    `;

    const $ = id => container.querySelector(id);
    const canvas = $("#vidCanvas");
    const ctx = canvas.getContext("2d");

    let selectedVoiceURI = window.AtlasVoice?.getSavedURI?.() || "";
    let speechSeq = 0;
    const ART_ORDER = ["teacher", "lab", "space"];

    function triggerBeatChange(nextBeat, sentence = "", partIdx = 0, totalParts = 1) {
      prevArtKey = curArtKey;
      const sc = activeVideo.scenes[sceneIdx];
      const baseKey = sc?.art && KAAJI_IMGS[sc.art] ? sc.art : "teacher";
      const basePos = ART_ORDER.indexOf(baseKey);
      curArtKey = ART_ORDER[(basePos + nextBeat) % ART_ORDER.length];
      beatIdx = nextBeat;
      beatElapsed = 0;
      activePartIdx = partIdx;
      partCount = Math.max(1, totalParts);
      if (sentence) activeSentence = sentence;
      partCharIdx = 0;
      if (sentence && $("#vidSubtitles")) {
        $("#vidSubtitles").textContent = sentence;
      }
    }

    function pickFriendlyVoice() {
      if (window.AtlasVoice) return window.AtlasVoice.pickVoice("en", selectedVoiceURI);
      const synth = window.speechSynthesis;
      if (!synth) return null;
      const voices = synth.getVoices() || [];
      if (!voices.length) return null;
      if (selectedVoiceURI) {
        const chosen = voices.find(v => v.voiceURI === selectedVoiceURI);
        if (chosen) return chosen;
      }
      return voices.find(v => /Online\s*\(Natural\)|Natural|Neural|Google UK English Female|Google US English|Neerja|Aria|Jenny/i.test(v.name))
        || voices.find(v => /^en/i.test(v.lang)) || voices[0];
    }

    function populateVoices() {
      const sel = $("#vidVoicePick");
      if (!sel) return;
      const studioList = window.AtlasVoice?.listStudioVoices?.() || [];
      const browserList = window.AtlasVoice
        ? window.AtlasVoice.listFriendlyVoices("en")
        : ((window.speechSynthesis?.getVoices?.() || []).filter(v => /en|hi/i.test(v.lang)));
      const studioOpts = studioList.length
        ? `<optgroup label="✨ Studio AI Voices (All Browsers)">` +
          studioList.map(v => {
            const val = `studio:${v.id}`;
            return `<option value="${esc(val)}" ${val === selectedVoiceURI ? "selected" : ""}>${esc(v.label)}</option>`;
          }).join("") + `</optgroup>`
        : "";
      const browserOpts = browserList.length
        ? `<optgroup label="Device / Browser Voices">` +
          browserList.slice(0, 18).map(v => {
            const lbl = window.AtlasVoice ? window.AtlasVoice.prettyName(v) : v.name.slice(0, 28);
            return `<option value="${esc(v.voiceURI)}" ${v.voiceURI === selectedVoiceURI ? "selected" : ""}>${esc(lbl)}</option>`;
          }).join("") + `</optgroup>`
        : "";
      sel.innerHTML = studioOpts + browserOpts || `<option value="studio:Leda">★ Studio Leda (Bright)</option>`;
      if (selectedVoiceURI) sel.value = selectedVoiceURI;
    }
    populateVoices();
    try { if (window.speechSynthesis) window.speechSynthesis.onvoiceschanged = populateVoices; } catch (_) {}

    function cancelSpeech() {
      speechSeq += 1;
      usingRealVoice = false;
      realVoiceLabel = "";
      waitingAudio = false;
      try { window.AtlasVoiceover?.stopPlayback?.(); } catch (_) {}
      if (window.AtlasVoice) window.AtlasVoice.cancel();
      else try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
    }

    async function speakScene(scene) {
      cancelSpeech();
      const previewParts = window.AtlasVoice
        ? window.AtlasVoice.splitSentences(scene.narration)
        : String(scene.narration || "").match(/[^.!?]+[.!?]*/g)?.map(s => s.trim()).filter(Boolean) || [scene.narration];
      partCount = Math.max(1, previewParts.length);
      activeSentence = previewParts[0] || scene.narration;
      const isStudio = Boolean(voiceOn && playing && window.AtlasVoice?.resolveStudioVoice?.(selectedVoiceURI));
      if (!isStudio) {
        triggerBeatChange(0, activeSentence, 0, partCount);
      }

      if (!voiceOn || !playing) return;
      const mySeq = speechSeq;

      // Priority 1: User's OWN recorded/uploaded voiceover (or public Studio voiceover)!
      if (window.AtlasVoiceover) {
        const res = await window.AtlasVoiceover.playForScene(activeVideo.id, sceneIdx, {
          speed,
          onStart: (label) => {
            if (mySeq !== speechSeq) return;
            usingRealVoice = true;
            realVoiceLabel = label || "My Voice";
          },
          onProgress: (cur, dur) => {
            if (mySeq !== speechSeq || !playing || waitingCheckpoint) return;
            const frac = dur > 0 ? Math.min(0.999, cur / dur) : 0;
            const targetPart = Math.min(previewParts.length - 1, Math.floor(frac * previewParts.length));
            if (targetPart !== activePartIdx) {
              triggerBeatChange(targetPart, previewParts[targetPart] || activeSentence, targetPart, previewParts.length);
            }
            const segStart = targetPart / Math.max(1, previewParts.length);
            const segFrac = Math.min(1, Math.max(0, (frac - segStart) * previewParts.length));
            partCharIdx = Math.floor(segFrac * Math.max(1, (previewParts[targetPart] || "").length));
          },
          onEnd: () => {
            if (mySeq !== speechSeq || !playing || waitingCheckpoint) return;
            usingRealVoice = false;
            if (scene.checkpoint && !checkpointAnswered[sceneIdx]) triggerCheckpoint(scene);
            else advanceScene();
          },
          onError: () => {
            if (mySeq !== speechSeq || !playing || waitingCheckpoint) return;
            usingRealVoice = false;
            if (window.AtlasVoice) speakSceneTTS(scene, previewParts, mySeq);
          }
        });
        if (mySeq !== speechSeq) { window.AtlasVoiceover.stopPlayback(); return; }
        if (res && res.used) return;
      }

      if (!window.AtlasVoice && !window.speechSynthesis) return;
      speakSceneTTS(scene, previewParts, mySeq);
    }

    function speakSceneTTS(scene, previewParts, mySeq) {
      if (mySeq !== speechSeq || !playing || !voiceOn || (!window.AtlasVoice && !window.speechSynthesis)) return;

      if (window.AtlasVoice) {
        // Also pre-warm the NEXT scene's opening line so scene changes feel instant!
        const nextSc = activeVideo.scenes[sceneIdx + 1];
        if (nextSc?.narration) {
          window.AtlasVoice.preloadScene?.(nextSc.narration, { voiceURI: selectedVoiceURI, count: 1 });
        }
        window.AtlasVoice.speakSequence(scene.narration, {
          lang: "en-IN",
          rate: speed,
          voiceURI: selectedVoiceURI,
          pauseMs: 180,
          shouldContinue: () => mySeq === speechSeq && playing && voiceOn && !waitingCheckpoint,
          onBuffering: (isBuf) => {
            if (mySeq !== speechSeq) return;
            waitingAudio = Boolean(isBuf);
          },
          onPartStart: (i, sentence, total) => {
            if (mySeq !== speechSeq) return;
            waitingAudio = false;
            // Sync 3D beat & background EXACTLY when audio starts speaking!
            triggerBeatChange(i, sentence, i, total);
          },
          onBoundary: (i, sentence, charIdx) => {
            if (mySeq !== speechSeq) return;
            partCharIdx = charIdx;
          },
          onDone: () => {
            if (mySeq !== speechSeq || !playing || waitingCheckpoint) return;
            waitingAudio = false;
            if (scene.checkpoint && !checkpointAnswered[sceneIdx]) triggerCheckpoint(scene);
            else advanceScene();
          }
        });
        return;
      }

      // Fallback if AtlasVoice wasn't loaded
      const voice = pickFriendlyVoice();
      const speakPart = (i) => {
        if (mySeq !== speechSeq || !playing || !voiceOn) return;
        if (i >= previewParts.length) {
          if (scene.checkpoint && !checkpointAnswered[sceneIdx]) triggerCheckpoint(scene);
          else advanceScene();
          return;
        }
        triggerBeatChange(i, previewParts[i], i, previewParts.length);
        try {
          const u = new SpeechSynthesisUtterance(previewParts[i]);
          if (voice) u.voice = voice;
          u.rate = Math.max(0.76, Math.min(1.35, speed * 0.96));
          u.pitch = 1.0;
          u.volume = 1.0;
          u.onend = () => {
            if (mySeq !== speechSeq || !playing || waitingCheckpoint) return;
            setTimeout(() => speakPart(i + 1), 220);
          };
          u.onerror = () => {
            if (mySeq !== speechSeq || !playing || waitingCheckpoint) return;
            setTimeout(() => speakPart(i + 1), 130);
          };
          window.speechSynthesis.speak(u);
        } catch (_) {}
      };
      speakPart(0);
    }

    function triggerCheckpoint(scene) {
      waitingCheckpoint = true;
      playing = false;
      cancelSpeech();
      $("#vidPlayBtn").innerHTML = "&#9654; Play";
      const box = $("#vidCheckpoint");
      box.classList.remove("hidden");
      box.innerHTML = `
        <div class="vc-card">
          <div class="row mb-1" style="gap:10px">
            <img src="assets/kaaji-teacher.jpg" alt="Kaaji" style="width:42px;height:42px;border-radius:50%;object-fit:cover;border:2px solid #38bdf8" />
            <span class="chip primary">Kaaji Checkpoint • +15 XP</span>
          </div>
          <h3 style="margin:6px 0 12px; color:#fff">${esc(scene.checkpoint.q)}</h3>
          <div>
            ${scene.checkpoint.opts.map((o, i) => `
              <button class="quiz-opt" data-vopt="${i}" style="margin-top:6px">
                <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
                <span>${esc(o)}</span>
              </button>
            `).join("")}
          </div>
          <div id="vcFeedback"></div>
          <button class="btn btn-primary btn-sm mt-2 hidden" id="vcResume">Resume Video &rarr;</button>
        </div>
      `;
      box.querySelectorAll("[data-vopt]").forEach(btn => {
        btn.addEventListener("click", () => {
          const picked = parseInt(btn.dataset.vopt, 10);
          const correct = scene.checkpoint.ans;
          checkpointAnswered[sceneIdx] = true;
          box.querySelectorAll("[data-vopt]").forEach((b, i) => {
            b.disabled = true;
            if (i === correct) b.classList.add("correct");
            else if (i === picked) b.classList.add("wrong");
          });
          box.querySelector("#vcFeedback").innerHTML = `<div class="quiz-explain"><strong>${picked === correct ? "Kaaji says: Spot on! 🎉" : "Kaaji says: Good try!"}</strong> ${esc(scene.checkpoint.exp)}</div>`;
          if (picked === correct && onXP) onXP(15, `vidchk:${activeVideo.id}:${sceneIdx}`);
          const resBtn = box.querySelector("#vcResume");
          resBtn.classList.remove("hidden");
          resBtn.addEventListener("click", () => {
            waitingCheckpoint = false;
            box.classList.add("hidden");
            playing = true;
            $("#vidPlayBtn").innerHTML = "&#10074;&#10074; Pause";
            advanceScene();
          });
        });
      });
    }

    function advanceScene() {
      if (sceneIdx < activeVideo.scenes.length - 1) {
        sceneIdx += 1;
        sceneElapsed = 0;
        const sc = activeVideo.scenes[sceneIdx];
        sceneDur = Math.max(6000, Math.min(18000, sc.narration.length * 62)) / speed;
        updateMetaUI();
        if (playing) {
          if (sc.checkpoint && !checkpointAnswered[sceneIdx]) triggerCheckpoint(sc);
          else speakScene(sc);
        }
      } else {
        playing = false;
        cancelSpeech();
        $("#vidPlayBtn").innerHTML = "&#9654; Replay";
        if (onXP) onXP(20, `vid:${activeVideo.id}`);
        if (autoPlayNext) {
          const idxNow = featured.findIndex(x => x.id === activeVideo.id);
          if (idxNow >= 0 && idxNow < featured.length - 1) {
            setTimeout(() => loadVideo(featured[idxNow + 1], true), 650);
          }
        }
      }
    }

    function jumpToScene(i) {
      waitingCheckpoint = false;
      $("#vidCheckpoint").classList.add("hidden");
      sceneIdx = Math.max(0, Math.min(activeVideo.scenes.length - 1, i));
      sceneElapsed = 0;
      const sc = activeVideo.scenes[sceneIdx];
      sceneDur = Math.max(6000, Math.min(18000, sc.narration.length * 62)) / speed;
      const parts = window.AtlasVoice ? window.AtlasVoice.splitSentences(sc.narration) : [sc.narration];
      triggerBeatChange(0, parts[0] || sc.narration, 0, Math.max(1, parts.length));
      updateMetaUI();
      if (playing) {
        if (sc.checkpoint && !checkpointAnswered[sceneIdx]) triggerCheckpoint(sc);
        else speakScene(sc);
      }
    }

    function updateMetaUI() {
      const sc = activeVideo.scenes[sceneIdx];
      $("#vidSceneInfo").textContent = `${activeVideo.title}  •  Scene ${sceneIdx + 1} / ${activeVideo.scenes.length}`;
      $("#vidSubtitles").textContent = sc.narration;
      $("#vidScriptTitle").textContent = `Kaaji's Narration Script — ${activeVideo.title}`;

      $("#vidChapters").innerHTML = activeVideo.scenes.map((s, i) => `
        <button class="vc-chapter ${i === sceneIdx ? "active" : ""} ${i < sceneIdx ? "done" : ""}" data-ch="${i}" title="${esc(s.title)}">
          <span>${window.AtlasVoiceover?.hasClipSync?.(activeVideo.id, i) ? "🎙️ " : ""}${i + 1}. ${esc(s.badge)}</span>
        </button>
      `).join("");
      $("#vidChapters").querySelectorAll("[data-ch]").forEach(b => {
        b.addEventListener("click", () => jumpToScene(parseInt(b.dataset.ch, 10)));
      });

      $("#vidStoryboard").innerHTML = activeVideo.scenes.map((s, i) => `
        <div class="card interactive" data-sb="${i}" style="padding:12px; border-color:${i === sceneIdx ? activeVideo.color : "var(--border)"}">
          <div class="chip ${i === sceneIdx ? "primary" : ""} mb-1">${i + 1} • ${esc(s.badge)}</div>
          <div style="font-weight:750; font-size:13.5px">${esc(s.title)}</div>
          <p class="muted mt-1" style="font-size:12px; margin-bottom:0">${esc(s.narration.slice(0, 120))}${s.narration.length > 120 ? "…" : ""}</p>
        </div>
      `).join("");
      $("#vidStoryboard").querySelectorAll("[data-sb]").forEach(b => {
        b.addEventListener("click", () => jumpToScene(parseInt(b.dataset.sb, 10)));
      });

      const ql = [];
      if (activeVideo.lessonRef) ql.push(`<button class="btn btn-sm btn-ghost" id="vlOpenLes">Open Lesson &rarr;</button>`);
      if (activeVideo.labRef) ql.push(`<button class="btn btn-sm btn-ghost" id="vlOpenLab">Open Lab &rarr;</button>`);
      $("#vidQuickLinks").innerHTML = ql.join("");
      if (activeVideo.lessonRef && $("#vlOpenLes")) {
        $("#vlOpenLes").addEventListener("click", () => onNavigate("library", activeVideo.lessonRef));
      }
      if (activeVideo.labRef && $("#vlOpenLab")) {
        $("#vlOpenLab").addEventListener("click", () => onNavigate("labs", { labId: activeVideo.labRef }));
      }
    }

    function drawFrame(now) {
      const dt = Math.min(80, now - lastTs);
      lastTs = now;
      // Hold beat & scene progression while waiting for Studio AI audio so visuals NEVER run ahead of voice!
      if (!waitingAudio) {
        beatElapsed += dt;
      }
      if (playing && !waitingCheckpoint && !waitingAudio) {
        sceneElapsed += dt;
        // When voice is OFF (or unsupported), keep cycling visual demonstration beats every 3.8s!
        if (!usingRealVoice && (!voiceOn || (!window.AtlasVoice && !window.speechSynthesis))) {
          const autoBeat = Math.floor(sceneElapsed / 3800);
          if (autoBeat !== beatIdx) {
            const pList = window.AtlasVoice
              ? window.AtlasVoice.splitSentences(activeVideo.scenes[sceneIdx]?.narration || "")
              : [activeVideo.scenes[sceneIdx]?.narration || ""];
            const idxMod = autoBeat % Math.max(1, pList.length);
            triggerBeatChange(autoBeat, pList[idxMod] || "", idxMod, pList.length);
          }
          if (sceneElapsed >= sceneDur) advanceScene();
        }
      }

      const t = now * 0.001;
      const W = canvas.width, H = canvas.height;
      const sc = activeVideo.scenes[sceneIdx];
      const baseCol = sc.color || activeVideo.color || "#6366f1";

      // Rotating atmospheric color mood & camera layout per spoken beat!
      const MOODS = [
        { accent: baseCol, glow: "#22d3ee", warm: "#fde047", label: "3D OVERVIEW" },
        { accent: "#10b981", glow: "#38bdf8", warm: "#67e8f9", label: "3D DEMO ZOOM" },
        { accent: "#f59e0b", glow: "#fb7185", warm: "#fde047", label: "FORMULA LAB" },
        { accent: "#a855f7", glow: "#38bdf8", warm: "#f472b6", label: "KEY SPOTLIGHT" },
        { accent: "#06b6d4", glow: "#a78bfa", warm: "#34d399", label: "DUAL 3D MODEL" },
        { accent: "#eab308", glow: "#22d3ee", warm: "#e0e7ff", label: "LIVE RECAP" }
      ];
      const layoutMode = (sceneIdx + beatIdx) % 6;
      const mood = MOODS[layoutMode];
      const col = mood.accent;

      // Smooth beat transition easing (0..1 over first 680ms after Kaaji starts a new sentence!)
      const beatFade = Math.min(1, beatElapsed / 680);
      const beatEase = 1 - Math.pow(1 - beatFade, 3);

      // Cross-fading Kaaji AI backdrop art (changes across scenes AND spoken beats!)
      ctx.fillStyle = "#050916";
      ctx.fillRect(0, 0, W, H);
      const drawBgLayer = (img, alpha, zoomAdd = 0, panShift = 0) => {
        if (!img || !img.complete || img.naturalWidth <= 0 || alpha <= 0.01) return;
        const zoom = 1.05 + zoomAdd + Math.sin(t * 0.28 + layoutMode) * 0.035;
        const panX = Math.sin(t * 0.34 + beatIdx * 0.9) * 18 + panShift;
        const panY = Math.cos(t * 0.22 + beatIdx * 0.6) * 10;
        const ratio = img.naturalWidth / img.naturalHeight;
        let dw = W * zoom, dh = dw / ratio;
        if (dh < H * zoom) { dh = H * zoom; dw = dh * ratio; }
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.drawImage(img, (W - dw) / 2 + panX, (H - dh) / 2 + panY, dw, dh);
        ctx.restore();
      };
      const prevImg = KAAJI_IMGS[prevArtKey] || KAAJI_IMGS.teacher;
      const curImg = KAAJI_IMGS[curArtKey] || KAAJI_IMGS[sc.art] || KAAJI_IMGS.teacher;
      drawBgLayer(prevImg, (1 - beatEase) * 0.78, 0.04 * beatEase, -16 * beatEase);
      drawBgLayer(curImg, (prevArtKey === curArtKey ? 0.84 : beatEase * 0.84), 0.05 * (1 - beatEase), 18 * (1 - beatEase));

      // Dynamic tinted cinematic scrim that subtly shifts with each demonstration mood
      const scrim = ctx.createLinearGradient(0, 0, W, H * 0.35);
      scrim.addColorStop(0, "rgba(4, 7, 20, 0.92)");
      scrim.addColorStop(0.52, "rgba(7, 11, 28, 0.62)");
      scrim.addColorStop(1, "rgba(5, 8, 22, 0.16)");
      ctx.fillStyle = scrim;
      ctx.fillRect(0, 0, W, H);

      // Pulsing radial holographic halo behind the active 3D demonstration stage
      const targetCx = layoutMode === 1 ? W * 0.69 : layoutMode === 4 ? W * 0.63 : layoutMode === 2 ? W * 0.75 : W * 0.73;
      const targetCy = layoutMode === 1 ? H * 0.44 : layoutMode === 3 ? H * 0.42 : H * 0.43;
      const camZoom = layoutMode === 1 ? 1.18 : layoutMode === 4 ? 0.88 : layoutMode === 5 ? 0.92 : 1.0;
      const cx3 = targetCx + Math.sin(t * 0.85) * 8;
      const cy3 = targetCy + Math.cos(t * 0.72) * 7;

      const aura = ctx.createRadialGradient(cx3, cy3, 18, cx3, cy3, 210 * camZoom);
      aura.addColorStop(0, mood.glow + "44");
      aura.addColorStop(0.55, col + "1f");
      aura.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = aura;
      ctx.beginPath(); ctx.arc(cx3, cy3, 210 * camZoom, 0, Math.PI * 2); ctx.fill();

      // --- 3D PERSPECTIVE FLOOR STAGE (rotates & glows with each beat!) ---
      const proj = (x, y, z, rx = 0, ry = 0, ox = cx3, oy = cy3, scMul = camZoom) => {
        const cosY = Math.cos(ry), sinY = Math.sin(ry);
        const x1 = x * cosY - z * sinY, z1 = x * sinY + z * cosY;
        const cosX = Math.cos(rx), sinX = Math.sin(rx);
        const y2 = y * cosX - z1 * sinX, z2 = y * sinX + z1 * cosX;
        const s = (360 / (360 + z2)) * scMul;
        return { x: ox + x1 * s, y: oy + y2 * s, s, z: z2 };
      };

      ctx.save();
      // Subtle glowing perspective grid floor under the 3D showcase
      ctx.strokeStyle = mood.glow + "28";
      ctx.lineWidth = 1.1;
      for (let gx = -4; gx <= 4; gx++) {
        const a = proj(gx * 52, 130, -90, 0.36, 0, cx3, cy3 + 22, 1.0);
        const b = proj(gx * 52, 130, 260, 0.36, 0, cx3, cy3 + 22, 1.0);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      const gScroll = (t * 48) % 44;
      for (let gz = -90; gz <= 260; gz += 44) {
        const a = proj(-210, 130, gz - gScroll, 0.36, 0, cx3, cy3 + 22, 1.0);
        const b = proj(210, 130, gz - gScroll, 0.36, 0, cx3, cy3 + 22, 1.0);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }

      // Continuous shooting comets / light streaks across the stage
      for (let m = 0; m < 3; m++) {
        const prog = ((t * (0.3 + m * 0.08) + m * 0.37) % 1.4) - 0.2;
        const sx = W * prog, sy = 70 + m * 145 + prog * 88;
        const grad = ctx.createLinearGradient(sx, sy, sx - 95, sy - 26);
        grad.addColorStop(0, m === 0 ? mood.glow + "dd" : mood.warm + "bb");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = grad; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 95, sy - 26); ctx.stroke();
      }

      // Floating 3D warp bokeh particles
      for (let i = 0; i < 36; i++) {
        const ang = i * 2.3999 + t * 0.32 + beatIdx * 0.4;
        const rad = 85 + ((i * 53 + t * 50) % 270);
        const px = W * 0.52 + Math.cos(ang) * rad * 1.6;
        const py = H * 0.48 + Math.sin(ang) * rad * 0.9;
        const r = 1.2 + (rad / 270) * 2.8;
        ctx.fillStyle = i % 3 === 0 ? mood.glow + "99" : i % 3 === 1 ? "#c4b5fd88" : mood.warm + "77";
        ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
      }

      // Pulsing holographic platform ring under the 3D demonstration object
      const ringPulse = 1 + Math.sin(t * 3.8) * 0.05;
      ctx.strokeStyle = mood.glow + "66";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(cx3, cy3 + 108 * camZoom * 0.85, 96 * camZoom * ringPulse, 20 * camZoom, 0, 0, Math.PI * 2);
      ctx.stroke();

      // --- 6 BRAND-NEW ROTATING 3D DEMONSTRATION HELPERS ---
      const draw3DAtom = (ox, oy, sm) => {
        const nGrad = ctx.createRadialGradient(ox - 5, oy - 5, 2, ox, oy, 20 * sm);
        nGrad.addColorStop(0, "#ffffff"); nGrad.addColorStop(0.5, mood.warm); nGrad.addColorStop(1, col);
        ctx.fillStyle = nGrad; ctx.beginPath(); ctx.arc(ox, oy, 18 * sm, 0, Math.PI * 2); ctx.fill();
        [0, 1.05, 2.1].forEach((tilt, si) => {
          ctx.strokeStyle = si === 0 ? "#67e8f9bb" : si === 1 ? "#c4b5fdbb" : "#fde047aa";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let a = 0; a <= 40; a++) {
            const th = (a / 40) * Math.PI * 2;
            const p = proj(Math.cos(th) * 96, Math.sin(th) * 32, Math.sin(th) * 26, tilt + 0.35, t * 0.55 + si, ox, oy, sm);
            if (a === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
          const ea = t * (2.6 + si * 0.5) + si * 2.1;
          const ep = proj(Math.cos(ea) * 96, Math.sin(ea) * 32, Math.sin(ea) * 26, tilt + 0.35, t * 0.55 + si, ox, oy, sm);
          ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ep.x, ep.y, 7 * ep.s, 0, Math.PI * 2); ctx.fill();
        });
      };

      const draw3DGlobe = (ox, oy, sm) => {
        const R = 78;
        ctx.strokeStyle = mood.glow + "cc"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(ox, oy, R * sm, 0, Math.PI * 2); ctx.stroke();
        // Latitude & longitude rotating wireframe rings
        for (let lat = -2; lat <= 2; lat++) {
          const ly = lat * 26, lr = Math.sqrt(Math.max(10, R * R - ly * ly));
          ctx.strokeStyle = "rgba(103,232,249,0.4)"; ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (let s = 0; s <= 32; s++) {
            const th = (s / 32) * Math.PI * 2;
            const p = proj(Math.cos(th) * lr, ly, Math.sin(th) * lr, 0.32, t * 0.85, ox, oy, sm);
            if (s === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
        for (let lon = 0; lon < 4; lon++) {
          const ry = t * 0.85 + lon * (Math.PI / 4);
          ctx.strokeStyle = "rgba(167,139,250,0.48)"; ctx.lineWidth = 1.6;
          ctx.beginPath();
          for (let s = 0; s <= 32; s++) {
            const th = (s / 32) * Math.PI * 2;
            const p = proj(Math.cos(th) * R, Math.sin(th) * R, 0, 0.32, ry, ox, oy, sm);
            if (s === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
        // Orbiting satellite beacon
        const sp = proj(Math.cos(t * 2.1) * 106, Math.sin(t * 2.1) * 18, Math.sin(t * 2.1) * 106, 0.45, 0, ox, oy, sm);
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(sp.x, sp.y, 7.5 * sp.s, 0, Math.PI * 2); ctx.fill();
      };

      const draw3DOrrery = (ox, oy, sm) => {
        const sunG = ctx.createRadialGradient(ox - 5, oy - 5, 3, ox, oy, 26 * sm);
        sunG.addColorStop(0, "#ffffff"); sunG.addColorStop(0.55, "#fde047"); sunG.addColorStop(1, "#f97316");
        ctx.fillStyle = sunG; ctx.beginPath(); ctx.arc(ox, oy, 22 * sm, 0, Math.PI * 2); ctx.fill();
        const planets = [
          { r: 44, spd: 2.2, sz: 6, c: "#94a3b8" },
          { r: 66, spd: 1.5, sz: 9, c: "#38bdf8" },
          { r: 88, spd: 1.05, sz: 8, c: "#f97316" },
          { r: 112, spd: 0.72, sz: 11, c: "#fde047" }
        ];
        planets.forEach((pl, pi) => {
          ctx.strokeStyle = "rgba(226,232,240,0.22)"; ctx.lineWidth = 1.4;
          ctx.beginPath();
          for (let s = 0; s <= 36; s++) {
            const th = (s / 36) * Math.PI * 2;
            const rp = proj(Math.cos(th) * pl.r, 0, Math.sin(th) * pl.r, 0.48, 0, ox, oy, sm);
            if (s === 0) ctx.moveTo(rp.x, rp.y); else ctx.lineTo(rp.x, rp.y);
          }
          ctx.stroke();
          const a = t * pl.spd + pi * 1.6;
          const pp = proj(Math.cos(a) * pl.r, 0, Math.sin(a) * pl.r, 0.48, 0, ox, oy, sm);
          ctx.fillStyle = pl.c; ctx.beginPath(); ctx.arc(pp.x, pp.y, pl.sz * pp.s, 0, Math.PI * 2); ctx.fill();
        });
      };

      const draw3DWaveSurface = (ox, oy, sm) => {
        for (let rz = -3; rz <= 3; rz++) {
          ctx.strokeStyle = rz === 0 ? mood.warm : mood.glow + "aa";
          ctx.lineWidth = rz === 0 ? 2.6 : 1.5;
          ctx.beginPath();
          for (let ix = -112; ix <= 112; ix += 14) {
            const dist = Math.hypot(ix, rz * 28);
            const wy = Math.sin(dist * 0.065 - t * 3.6) * 28;
            const p = proj(ix, wy + rz * 16, rz * 26, 0.48, Math.sin(t * 0.45) * 0.35, ox, oy, sm);
            if (ix === -112) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
      };

      const draw3DPrism = (ox, oy, sm) => {
        const top = proj(0, -82, 0, 0.25 + Math.sin(t * 0.7) * 0.18, t * 1.1, ox, oy, sm);
        const bot = proj(0, 82, 0, 0.25 + Math.sin(t * 0.7) * 0.18, t * 1.1, ox, oy, sm);
        const ring = [0, 1, 2, 3, 4, 5].map(i => {
          const a = (i / 6) * Math.PI * 2;
          return proj(Math.cos(a) * 68, Math.sin(t * 1.8 + i) * 6, Math.sin(a) * 68, 0.25 + Math.sin(t * 0.7) * 0.18, t * 1.1, ox, oy, sm);
        });
        ring.forEach((p, i) => {
          const nxt = ring[(i + 1) % ring.length];
          ctx.fillStyle = i % 2 === 0 ? col + "44" : mood.glow + "33";
          ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(p.x, p.y); ctx.lineTo(nxt.x, nxt.y); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = "#e0f2fecc"; ctx.lineWidth = 1.9;
          ctx.beginPath(); ctx.moveTo(top.x, top.y); ctx.lineTo(p.x, p.y); ctx.lineTo(bot.x, bot.y); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nxt.x, nxt.y); ctx.stroke();
        });
      };

      const DEMO_GALLERY = [draw3DAtom, draw3DGlobe, draw3DOrrery, draw3DWaveSurface, draw3DPrism];
      const subKey = String(activeVideo.subjectId || activeVideo.subjectName || "").toLowerCase();
      // Alternate between primary subject 3D model and rotating 3D demo models as Kaaji speaks!
      const showGallerySolo = layoutMode === 1 || layoutMode === 2 || layoutMode === 5;
      const showDual = layoutMode === 4;
      // Animated ambient topic particles across the whole frame!
      ctx.save();
      if (subKey.includes("winter")) {
        ctx.fillStyle = "rgba(224,242,254,0.82)";
        for (let i = 0; i < 28; i++) {
          const sx = ((i * 97 + t * (18 + (i % 5) * 8) + Math.sin(t * 1.4 + i) * 26) % (W + 40)) - 20;
          const sy = ((i * 67 + t * (34 + (i % 4) * 14)) % (H + 40)) - 20;
          ctx.beginPath(); ctx.arc(sx, sy, 1.8 + (i % 3) * 1.4, 0, Math.PI * 2); ctx.fill();
        }
      } else if (subKey.includes("cs")) {
        ctx.font = "700 13px Consolas, monospace";
        ctx.fillStyle = "rgba(56,189,248,0.3)";
        for (let c = 0; c < 14; c++) {
          const mx = 460 + c * 32;
          const my = ((t * (55 + (c % 4) * 22) + c * 57) % (H + 40)) - 20;
          ctx.fillText((Math.floor(t * 4 + c) % 2 === 0) ? "1" : "0", mx, my);
          ctx.fillText((Math.floor(t * 4 + c + 1) % 2 === 0) ? "0" : "1", mx, my - 22);
        }
      } else if (subKey.includes("math") || subKey.includes("olymp")) {
        const syms = ["∑", "π", "√", "∫", "Δ", "∞", "θ", "≈"];
        ctx.font = "800 22px Georgia, serif";
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = `rgba(196,181,253,${0.18 + 0.16 * Math.sin(t * 2 + i)})`;
          const gx = 510 + (i % 4) * 98 + Math.sin(t * 0.9 + i) * 16;
          const gy = 70 + Math.floor(i / 4) * 290 + Math.cos(t * 1.1 + i) * 18;
          ctx.fillText(syms[i], gx, gy);
        }
      }
      ctx.restore();

      if (showGallerySolo) {
        // Dynamically switch to a fresh 3D demonstration model on every spoken beat!
        DEMO_GALLERY[(sceneIdx * 2 + beatIdx) % DEMO_GALLERY.length](cx3, cy3, camZoom * (layoutMode === 1 ? 1.08 : 0.96));
      } else if (subKey.includes("winter")) {
        // Spinning 3D Crystalline Hexagon Snowflake!
        ctx.save();
        ctx.translate(cx3, cy3);
        ctx.rotate(t * 0.55);
        for (let k = 0; k < 6; k++) {
          ctx.rotate(Math.PI / 3);
          ctx.strokeStyle = k % 2 === 0 ? "#e0f2fe" : "#38bdf8";
          ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -104); ctx.stroke();
          [-38, -68].forEach(yy => {
            ctx.lineWidth = 2.6;
            ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(-22, yy - 18); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(22, yy - 18); ctx.stroke();
          });
        }
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.arc(0, 0, 9 + Math.sin(t * 4) * 2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (subKey.includes("quantum")) {
        // Animated 3D Bloch Sphere Qubit + Orbiting Probability Ring!
        ctx.strokeStyle = "rgba(129,140,248,0.65)"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(cx3, cy3, 94, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx3, cy3, 94, 28, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx3, cy3, 30, 94, 0.35 + Math.sin(t * 0.7) * 0.2, 0, Math.PI * 2); ctx.stroke();
        const theta = Math.sin(t * 1.1) * 0.9 + 0.3, phi = t * 1.8;
        const qv = proj(Math.sin(theta) * Math.cos(phi) * 90, -Math.cos(theta) * 90, Math.sin(theta) * Math.sin(phi) * 90, 0.18, 0);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(cx3, cy3); ctx.lineTo(qv.x, qv.y); ctx.stroke();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(qv.x, qv.y, 11 * qv.s, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#e0e7ff"; ctx.font = "700 13px Consolas, monospace"; ctx.textAlign = "center";
        ctx.fillText("|0⟩", cx3, cy3 - 104); ctx.fillText("|1⟩", cx3, cy3 + 114); ctx.textAlign = "left";
      } else if (subKey.includes("abacus")) {
        // 3D Moving Soroban Abacus Frame with Sliding Glowing Beads!
        ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3;
        ctx.strokeRect(cx3 - 92, cy3 - 92, 184, 184);
        ctx.fillStyle = "#b45309"; ctx.fillRect(cx3 - 92, cy3 - 30, 184, 8);
        for (let r = 0; r < 5; r++) {
          const rx = cx3 - 68 + r * 34;
          ctx.strokeStyle = "rgba(226,232,240,0.45)"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(rx, cy3 - 90); ctx.lineTo(rx, cy3 + 90); ctx.stroke();
          const hOn = Math.sin(t * 2.4 + r * 1.1) > 0;
          ctx.fillStyle = hOn ? "#38bdf8" : "#fde047";
          ctx.beginPath(); ctx.ellipse(rx, hOn ? cy3 - 44 : cy3 - 72, 13, 9, 0, 0, Math.PI * 2); ctx.fill();
          const eCount = 1 + Math.floor((Math.sin(t * 2.1 + r * 1.6) * 0.5 + 0.5) * 4);
          for (let e = 0; e < 4; e++) {
            const up = e < eCount;
            const ey = up ? cy3 - 8 + e * 20 : cy3 + 16 + e * 20;
            ctx.fillStyle = up ? "#34d399" : "#f59e0b";
            ctx.beginPath(); ctx.ellipse(rx, ey, 13, 8.5, 0, 0, Math.PI * 2); ctx.fill();
          }
        }
      } else if (subKey.includes("astro") || subKey.includes("geo") || subKey.includes("space")) {
        // Animated Ringed Planet + Orbiting Rocket with Flickering Exhaust Plume!
        const pr = 52;
        const pGrad = ctx.createRadialGradient(cx3 - 16, cy3 - 16, 6, cx3, cy3, pr);
        pGrad.addColorStop(0, "#67e8f9"); pGrad.addColorStop(0.55, "#2563eb"); pGrad.addColorStop(1, "#0f172a");
        ctx.fillStyle = pGrad; ctx.beginPath(); ctx.arc(cx3, cy3, pr, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "rgba(253,224,71,0.78)"; ctx.lineWidth = 6.5;
        ctx.beginPath(); ctx.ellipse(cx3, cy3, 114, 28, -0.28 + Math.sin(t * 0.5) * 0.08, 0, Math.PI * 2); ctx.stroke();
        const mp = proj(Math.cos(t * 1.45) * 124, Math.sin(t * 1.45) * 28, Math.sin(t * 1.45) * 124, 0.25, 0);
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(mp.x, mp.y, 10 * mp.s, 0, Math.PI * 2); ctx.fill();
        // Rocket flying vertically with pulsing exhaust
        const rkX = cx3 + 82 + Math.sin(t * 2.2) * 8, rkY = cy3 + Math.sin(t * 1.7) * 28;
        const fl = 18 + Math.abs(Math.sin(t * 18)) * 18;
        ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.moveTo(rkX - 8, rkY + 22); ctx.lineTo(rkX + 8, rkY + 22); ctx.lineTo(rkX, rkY + 22 + fl); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.moveTo(rkX - 4, rkY + 22); ctx.lineTo(rkX + 4, rkY + 22); ctx.lineTo(rkX, rkY + 22 + fl * 0.65); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(rkX, rkY - 34); ctx.lineTo(rkX + 11, rkY + 22); ctx.lineTo(rkX - 11, rkY + 22); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(rkX, rkY - 4, 5, 0, Math.PI * 2); ctx.fill();
      } else if (subKey.includes("math") || subKey.includes("olymp")) {
        // Animated Unit Circle + Live Tracing Sine Wave!
        const ux = cx3 - 54, uy = cy3, ur = 56;
        ctx.strokeStyle = "rgba(148,163,184,0.55)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ux, uy, ur, 0, Math.PI * 2); ctx.stroke();
        const ang = t * 1.85;
        const px = ux + Math.cos(ang) * ur, py = uy + Math.sin(ang) * ur;
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ux, uy); ctx.lineTo(px, py); ctx.stroke();
        ctx.setLineDash([4, 4]); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(ux + 72, py); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 3; ctx.beginPath();
        for (let k = 0; k <= 125; k += 4) {
          const sx = ux + 72 + k, sy = uy + Math.sin(ang - k * 0.055) * ur;
          if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      } else if (subKey.includes("phys") || subKey.includes("robot")) {
        // Animated Swinging Pendulum + Moving Projectile Arc!
        const px0 = cx3, py0 = cy3 - 86, len = 128;
        const th = Math.sin(t * 2.1) * 0.72;
        const bx = px0 + Math.sin(th) * len, by = py0 + Math.cos(th) * len;
        ctx.strokeStyle = "rgba(103,232,249,0.5)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(px0, py0, len, Math.PI / 2 - 0.72, Math.PI / 2 + 0.72); ctx.stroke();
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(px0, py0); ctx.lineTo(bx, by); ctx.stroke();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(px0, py0, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(bx, by, 18, 0, Math.PI * 2); ctx.fill();
        // Moving parabolic projectile ball
        const pf = (t * 0.55) % 1;
        const tx = cx3 - 105 + pf * 210, ty2 = cy3 + 78 - Math.sin(pf * Math.PI) * 102;
        ctx.fillStyle = "#f43f5e"; ctx.beginPath(); ctx.arc(tx, ty2, 7.5, 0, Math.PI * 2); ctx.fill();
      } else if (subKey.includes("psych") || subKey.includes("brain")) {
        // Animated Firing Neural Network with Glowing Synaptic Pulses!
        const pts = [
          [-92,-48],[-92,0],[-92,48],
          [0,-66],[0,-18],[0,32],[0,76],
          [92,-34],[92,28]
        ].map(([x, y]) => ({ x: cx3 + x, y: cy3 + y }));
        const links = [[0,3],[0,4],[1,3],[1,4],[1,5],[2,5],[2,6],[3,7],[4,7],[4,8],[5,7],[5,8],[6,8]];
        links.forEach(([a, b], idx) => {
          ctx.strokeStyle = "rgba(236,72,153,0.34)"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(pts[a].x, pts[a].y); ctx.lineTo(pts[b].x, pts[b].y); ctx.stroke();
          const prg = (t * 0.85 + idx * 0.21) % 1;
          ctx.fillStyle = idx % 2 === 0 ? "#fde047" : "#67e8f9";
          ctx.beginPath(); ctx.arc(pts[a].x + (pts[b].x - pts[a].x) * prg, pts[a].y + (pts[b].y - pts[a].y) * prg, 3.8, 0, Math.PI * 2); ctx.fill();
        });
        pts.forEach((p, idx) => {
          ctx.fillStyle = idx < 3 ? "#38bdf8" : idx < 7 ? "#ec4899" : "#34d399";
          ctx.beginPath(); ctx.arc(p.x, p.y, 10 + Math.sin(t * 3 + idx) * 2, 0, Math.PI * 2); ctx.fill();
        });
      } else if (subKey.includes("lang") || subKey.includes("speak")) {
        // Animated Speech Wave Rings + Floating Global Greetings!
        for (let r = 0; r < 3; r++) {
          const rad = 28 + ((t * 42 + r * 36) % 108);
          ctx.strokeStyle = `rgba(56,189,248,${1 - rad / 140})`; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.arc(cx3, cy3, rad, 0, Math.PI * 2); ctx.stroke();
        }
        const words = ["Hello!", "नमस्ते", "Hola!", "Bonjour", "こんにちは"];
        ctx.font = "800 15px 'Segoe UI', sans-serif"; ctx.textAlign = "center";
        words.forEach((wd, wi) => {
          const wa = t * 0.7 + (wi / words.length) * Math.PI * 2;
          const wx = cx3 + Math.cos(wa) * 86, wy = cy3 + Math.sin(wa) * 62;
          ctx.fillStyle = wi % 2 === 0 ? "#fde047" : "#e0f2fe";
          ctx.fillText(wd, wx, wy);
        });
        ctx.textAlign = "left";
      } else if (subKey.includes("bio") || subKey.includes("health") || sc.visual === "nodes") {
        // 3D Rotating DNA Double Helix
        for (let i = -8; i <= 8; i++) {
          const y = i * 15, a = i * 0.45 + t * 2.1;
          const p1 = proj(Math.cos(a) * 68, y, Math.sin(a) * 68, 0.25, t * 0.35);
          const p2 = proj(Math.cos(a + Math.PI) * 68, y, Math.sin(a + Math.PI) * 68, 0.25, t * 0.35);
          ctx.strokeStyle = "rgba(148,163,184,0.48)"; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
          ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(p1.x, p1.y, 6 * p1.s, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.arc(p2.x, p2.y, 6 * p2.s, 0, Math.PI * 2); ctx.fill();
        }
      } else if (subKey.includes("chem")) {
        // 3D Rotating Molecular Lattice + Orbiting Electrons
        const center = proj(0, 0, 0, 0, 0);
        const nodes = [0,1,2,3,4,5].map(i => {
          const a = (i / 6) * Math.PI * 2;
          return proj(Math.cos(a) * 86, Math.sin(a) * 86, Math.sin(a * 2) * 35, 0.45 + Math.sin(t * 0.6) * 0.2, t * 1.1);
        });
        nodes.forEach((n, i) => {
          ctx.strokeStyle = "#22d3ee99"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(center.x, center.y); ctx.lineTo(n.x, n.y); ctx.stroke();
          const nxt = nodes[(i + 1) % nodes.length];
          ctx.strokeStyle = "rgba(16,185,129,0.55)"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(nxt.x, nxt.y); ctx.stroke();
          ctx.fillStyle = i % 2 === 0 ? "#10b981" : "#38bdf8";
          ctx.beginPath(); ctx.arc(n.x, n.y, 12 * n.s, 0, Math.PI * 2); ctx.fill();
        });
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(center.x, center.y, 19, 0, Math.PI * 2); ctx.fill();
      } else if (subKey.includes("music")) {
        // 3D Bouncing Equalizer Towers & Floating Musical Notes
        for (let b = -4; b <= 4; b++) {
          const bh = 32 + Math.abs(Math.sin(t * 3.8 + b * 0.65)) * 115;
          const bx = cx3 + b * 24;
          ctx.fillStyle = b % 2 === 0 ? "#f43f5e" : "#38bdf8";
          ctx.beginPath(); ctx.roundRect(bx - 8, cy3 + 75 - bh, 16, bh, 5); ctx.fill();
        }
        ctx.fillStyle = "#fde047"; ctx.font = "bold 28px serif";
        for (let n = 0; n < 3; n++) {
          const nx = cx3 - 75 + n * 70 + Math.sin(t * 1.8 + n) * 14;
          const ny = cy3 - 55 - ((t * 35 + n * 40) % 65);
          ctx.fillText(n % 2 === 0 ? "♪" : "♫", nx, ny);
        }
      } else if (subKey.includes("cs") || sc.visual === "grid") {
        // 3D Spinning Cube inside Scrolling Synthwave Horizon Grid
        ctx.strokeStyle = col + "66"; ctx.lineWidth = 1.2;
        for (let gx = -5; gx <= 5; gx++) {
          const a = proj(gx * 52, 108, -40, 0.52, 0), b = proj(gx * 52, 108, 300, 0.52, 0);
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        const scroll = (t * 68) % 42;
        for (let gz = -40; gz <= 300; gz += 42) {
          const z = gz - scroll;
          const a = proj(-260, 108, z, 0.52, 0), b = proj(260, 108, z, 0.52, 0);
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        const cv = [[-46,-46,-46],[46,-46,-46],[46,46,-46],[-46,46,-46],[-46,-46,46],[46,-46,46],[46,46,46],[-46,46,46]].map(v => proj(v[0], v[1] - 18, v[2], t * 0.9, t * 1.2));
        [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([i,j]) => {
          ctx.strokeStyle = "#67e8f9"; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(cv[i].x, cv[i].y); ctx.lineTo(cv[j].x, cv[j].y); ctx.stroke();
        });
      } else if (subKey.includes("econ") || subKey.includes("bus")) {
        // 3D Animated Rising Growth Bars & Glowing Trend Arrow
        for (let i = 0; i < 6; i++) {
          const bh = 30 + (i * 22) + Math.sin(t * 2.5 + i) * 18;
          const bx = cx3 - 92 + i * 32;
          ctx.fillStyle = i === 5 ? "#fde047" : "#14b8a6";
          ctx.beginPath(); ctx.roundRect(bx, cy3 + 82 - bh, 22, bh, 4); ctx.fill();
        }
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(cx3 - 95, cy3 + 52); ctx.lineTo(cx3 - 20, cy3 + 10); ctx.lineTo(cx3 + 88, cy3 - 78 + Math.sin(t * 3) * 8);
        ctx.stroke();
      } else if (sc.visual === "waves") {
        // 3D Undulating Wave Ribbon
        for (let row = -2; row <= 2; row++) {
          ctx.strokeStyle = row === 0 ? "#22d3ee" : col + "99";
          ctx.lineWidth = row === 0 ? 2.8 : 1.6;
          ctx.beginPath();
          for (let ix = -140; ix <= 140; ix += 14) {
            const wy = Math.sin(ix * 0.045 + t * 3.0 + row * 0.7) * 34;
            const p = proj(ix, wy + row * 20, row * 24, 0.35, Math.sin(t * 0.45) * 0.28);
            if (ix === -140) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
      } else {
        // 3D Gyroscopic Rings + Spinning Octahedron Crystal + Orbiting Sparks
        for (let r = 0; r < 3; r++) {
          ctx.strokeStyle = r === 0 ? "#fde047cc" : r === 1 ? "#38bdf8cc" : col + "cc";
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let s = 0; s <= 36; s++) {
            const th = (s / 36) * Math.PI * 2;
            const rad = 74 + r * 20;
            const p = proj(Math.cos(th) * rad, Math.sin(th) * rad, 0, t * (0.9 + r * 0.4), t * (0.6 - r * 0.3));
            if (s === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
        const verts = [[0,-68,0],[0,68,0],[62,0,0],[-62,0,0],[0,0,62],[0,0,-62]].map(v => proj(v[0], v[1], v[2], 0.42 + Math.sin(t * 0.8) * 0.3, t * 1.15));
        [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]].forEach(([i, j]) => {
          ctx.strokeStyle = "#ffffffcc"; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(verts[i].x, verts[i].y); ctx.lineTo(verts[j].x, verts[j].y); ctx.stroke();
        });
      }
      // Dual 3D View: add a second orbiting companion 3D demonstration model!
      if (showDual) {
        DEMO_GALLERY[(sceneIdx + beatIdx + 2) % DEMO_GALLERY.length](W * 0.84, H * 0.25, 0.56);
      }
      ctx.restore();

      // --- FLOATING HOLOGRAPHIC TOPIC WRITING SCREENS (highlights active spoken beat!) ---
      const floatSnippets = [
        activeVideo.title.slice(0, 22),
        ...(sc.bullets || []).slice(0, 2).map(b => b.slice(0, 24)),
        sc.formula ? sc.formula.slice(0, 22) : (activeVideo.subjectName || "Key Concept").slice(0, 22)
      ].filter(Boolean);
      ctx.save();
      floatSnippets.slice(0, 3).forEach((txt, fi) => {
        const fx = (fi === 0 ? W * 0.56 : fi === 1 ? W * 0.72 : W * 0.48) + Math.sin(t * (0.75 + fi * 0.2) + fi * 2.1) * 18;
        const fy = (fi === 0 ? 52 : fi === 1 ? H - 156 : 196) + Math.cos(t * (0.85 + fi * 0.15) + fi * 1.4) * 12;
        const rot = Math.sin(t * 0.6 + fi * 1.7) * 0.045;
        ctx.save();
        ctx.translate(fx, fy);
        ctx.rotate(rot);
        ctx.fillStyle = "rgba(15, 23, 42, 0.54)";
        ctx.strokeStyle = fi === 1 ? "rgba(56, 189, 248, 0.45)" : "rgba(167, 139, 250, 0.42)";
        ctx.lineWidth = 1.4;
        const tw = Math.min(205, Math.max(115, txt.length * 7.8 + 26));
        ctx.beginPath(); ctx.roundRect(-tw / 2, -16, tw, 32, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = fi === 1 ? "#67e8f9" : fi === 2 ? "#fde047" : "#e0e7ff";
        ctx.font = "700 11.5px 'Segoe UI', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(txt, 0, 4);
        ctx.restore();
      });
      ctx.restore();

      // Smooth slide-in offset at start of each scene
      const enter = Math.min(1, sceneElapsed / 420);
      const slideX = (1 - Math.pow(1 - enter, 3)) * 0 + (1 - enter) * -28;
      ctx.save();
      ctx.globalAlpha = 0.25 + 0.75 * enter;
      ctx.translate(slideX, 0);

      // Animated badge pill
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(48, 44, Math.max(145, sc.badge.length * 9.5 + 34), 30, 15);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "700 12.5px 'Segoe UI', system-ui, sans-serif";
      ctx.fillText(sc.badge, 65, 64);

      // Title (with crisp kinetic typewriter reveal!)
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 36px 'Segoe UI', system-ui, sans-serif";
      const revealChars = playing ? Math.min(sc.title.length, Math.max(4, Math.floor(sceneElapsed / 22))) : sc.title.length;
      const shownTitle = sc.title.slice(0, revealChars);
      const words = shownTitle.split(" ");
      let line = "", ty = 132;
      for (const word of words) {
        const test = line ? line + " " + word : word;
        if (ctx.measureText(test).width > 475) {
          ctx.fillText(line, 48, ty);
          line = word;
          ty += 44;
        } else line = test;
      }
      if (line) { ctx.fillText(line, 48, ty); ty += 44; }

      // Optional formula box
      if (sc.formula) {
        ctx.fillStyle = "rgba(9,14,30,0.82)";
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(48, ty, 455, 52, 10);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#67e8f9";
        ctx.font = "700 18px Consolas, monospace";
        ctx.fillText(sc.formula.slice(0, 40), 66, ty + 32);
        ty += 70;
      }

      // Kinetic bullets
      if (sc.bullets && sc.bullets.length) {
        ctx.font = "600 18.5px 'Segoe UI', system-ui, sans-serif";
        sc.bullets.slice(0, 3).forEach((b, i) => {
          const reveal = Math.min(1, Math.max(0, (sceneElapsed - i * 380) / 450));
          const alpha = playing ? 0.45 + 0.55 * reveal : 0.94;
          ctx.fillStyle = `rgba(241,245,249,${alpha})`;
          ctx.fillText(`•  ${b.slice(0, 44)}${b.length > 44 ? "…" : ""}`, 52, ty + 14 + i * 36);
        });
      }
      ctx.restore();

      // Holographic laser beam projecting from Kaaji to the active 3D demonstration!
      const bounce = playing ? Math.sin(t * 7.2) * 4.5 : Math.sin(t * 2) * 2;
      const kx = W - 100, ky = H - 108 + bounce, kr = 54;
      if (playing) {
        const beamGrad = ctx.createLinearGradient(kx - 28, ky - 24, cx3, cy3 + 12);
        beamGrad.addColorStop(0, mood.glow + "66");
        beamGrad.addColorStop(1, "rgba(56,189,248,0)");
        ctx.save();
        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = 2.5 + Math.sin(t * 10) * 1.1;
        ctx.setLineDash([7, 7]);
        ctx.beginPath(); ctx.moveTo(kx - 28, ky - 24); ctx.lineTo(cx3, cy3 + 12); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Live "NOW EXPLAINING" lower-third demonstration caption synced with Kaaji's voice!
      const spokenLine = (activeSentence || sc.narration || "").replace(/\s+/g, " ").trim();
      if (spokenLine) {
        const boxW = W - 246;
        const boxY = H - 78;
        ctx.save();
        ctx.fillStyle = "rgba(6, 11, 28, 0.84)";
        ctx.strokeStyle = mood.glow + "66";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(36, boxY, boxW, 56, 12); ctx.fill(); ctx.stroke();
        // Animated progress fill across the spoken sentence
        const estChars = Math.max(18, spokenLine.length);
        const sentProg = playing
          ? (partCharIdx > 0 ? Math.min(1, partCharIdx / estChars) : Math.min(1, beatElapsed / Math.max(2400, estChars * 60 / speed)))
          : 0;
        ctx.fillStyle = mood.glow + "28";
        ctx.beginPath(); ctx.roundRect(36, boxY + 51, boxW * sentProg, 5, 3); ctx.fill();
        ctx.fillStyle = mood.warm;
        ctx.font = "800 10.5px 'Segoe UI', system-ui, sans-serif";
        ctx.fillText(`${playing ? "● LIVE DEMO" : "READY"} • ${mood.label} • PART ${Math.min(partCount, activePartIdx + 1)}/${partCount}`, 50, boxY + 18);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "600 13.5px 'Segoe UI', system-ui, sans-serif";
        ctx.fillText(spokenLine.length > 78 ? spokenLine.slice(0, 77) + "…" : spokenLine, 50, boxY + 39);
        ctx.restore();
      }

      // Animated equalizer bars beside Kaaji while speaking
      if (playing) {
        for (let b = 0; b < 5; b++) {
          const bh = 8 + Math.abs(Math.sin(t * 9.5 + b * 1.15)) * 26;
          ctx.fillStyle = b % 2 === 0 ? mood.glow : mood.warm;
          ctx.beginPath();
          ctx.roundRect(W - 196 + b * 7, H - 86 - bh, 4.5, bh, 2);
          ctx.fill();
        }
      }

      // Animated Kaaji the Rhinoceros Teacher PIP badge (bottom-right)
      if (playing) {
        for (let rr = 0; rr < 2; rr++) {
          const pulseR = kr + 6 + ((t * 28 + rr * 14) % 24);
          ctx.strokeStyle = `rgba(56,189,248,${Math.max(0, 0.72 - (pulseR - kr) / 34)})`;
          ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.arc(kx, ky, pulseR, 0, Math.PI * 2); ctx.stroke();
        }
      }
      ctx.save();
      ctx.beginPath(); ctx.arc(kx, ky, kr, 0, Math.PI * 2); ctx.clip();
      const tImg = KAAJI_IMGS.teacher;
      if (tImg && tImg.complete && tImg.naturalWidth > 0) {
        ctx.drawImage(tImg, kx - kr, ky - kr, kr * 2, kr * 2);
      } else {
        ctx.fillStyle = "#312e81"; ctx.fillRect(kx - kr, ky - kr, kr * 2, kr * 2);
      }
      ctx.restore();
      ctx.strokeStyle = mood.glow; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(kx, ky, kr, 0, Math.PI * 2); ctx.stroke();

      // Kaaji name tag
      ctx.fillStyle = "rgba(9,14,30,0.88)";
      ctx.beginPath(); ctx.roundRect(kx - 56, ky + kr - 10, 112, 24, 12); ctx.fill();
      ctx.fillStyle = mood.warm;
      ctx.font = "700 11.2px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        playing
          ? (waitingAudio
              ? "Kaaji • Syncing…"
              : (usingRealVoice ? `🎙 ${realVoiceLabel.slice(0, 14)}` : "Kaaji • Explaining"))
          : "Kaaji • Teacher",
        kx, ky + kr + 6
      );
      ctx.textAlign = "left";

      // Animated LIVE 3D badge + Demo Beat Dots (top-right)
      ctx.fillStyle = "rgba(15,23,42,0.78)";
      ctx.beginPath(); ctx.roundRect(W - 186, 18, 166, 28, 14); ctx.fill();
      ctx.fillStyle = playing ? (Math.sin(t * 7) > 0 ? "#ef4444" : "#f87171") : mood.glow;
      ctx.beginPath(); ctx.arc(W - 168, 32, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f1f5f9"; ctx.font = "800 10.5px 'Segoe UI', sans-serif";
      ctx.fillText(mood.label, W - 156, 36);
      // Beat progress dots
      const dotCount = Math.min(6, Math.max(2, partCount));
      for (let d = 0; d < dotCount; d++) {
        ctx.fillStyle = d === (activePartIdx % dotCount) ? mood.warm : "rgba(255,255,255,0.28)";
        ctx.beginPath(); ctx.arc(W - 62 + d * 8.5, 32, d === (activePartIdx % dotCount) ? 3.2 : 2.3, 0, Math.PI * 2); ctx.fill();
      }

      // Smooth holographic beat/scene transition sweep!
      if (beatElapsed < 540) {
        const wipe = 1 - beatElapsed / 540;
        ctx.fillStyle = mood.glow + Math.round(wipe * 42).toString(16).padStart(2, "0");
        ctx.fillRect(W * (1 - wipe), 0, Math.max(12, W * wipe * 0.28), H);
      }

      // Progress bar
      const prog = Math.min(1, sceneElapsed / sceneDur);
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.fillRect(0, H - 6, W, 6);
      ctx.fillStyle = col;
      ctx.fillRect(0, H - 6, W * ((sceneIdx + (playing ? prog : 0)) / activeVideo.scenes.length), 6);

      rafId = requestAnimationFrame(drawFrame);
    }

    function renderVidList() {
      const q = filterQ.trim().toLowerCase();
      const filtered = featured.filter(v => {
        const matchSub = filterSub === "all" || v.subjectId === filterSub;
        const matchQ = !q || v.title.toLowerCase().includes(q) || v.subjectName.toLowerCase().includes(q);
        return matchSub && matchQ;
      });
      $("#vidCountChip").textContent = String(filtered.length);
      const listEl = $("#vidList");
      listEl.innerHTML = filtered.length ? filtered.map(v => `
        <button class="lesson-list-item ${v.id === activeVideo.id ? "active" : ""}" data-vid-id="${v.id}">
          <span style="font-size:17px">${v.subjectIcon}</span>
          <span style="flex:1; min-width:0">
            <div style="font-weight:700; font-size:12.5px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${esc(v.title)}</div>
            <div class="muted" style="font-size:11px">${esc(v.subjectName)} • ${v.scenes.length} scenes</div>
          </span>
        </button>
      `).join("") : `<div class="muted" style="font-size:12.5px; padding:14px; text-align:center">No matching videos.</div>`;
      listEl.querySelectorAll("[data-vid-id]").forEach(btn => {
        btn.addEventListener("click", () => {
          const hit = featured.find(x => x.id === btn.dataset.vidId);
          if (hit) loadVideo(hit, true);
        });
      });
    }

    function loadVideo(v, autoplay = true) {
      cancelSpeech();
      activeVideo = v;
      sceneIdx = 0; sceneElapsed = 0;
      waitingCheckpoint = false;
      checkpointAnswered = {};
      $("#vidCheckpoint").classList.add("hidden");
      const sc = activeVideo.scenes[0];
      sceneDur = Math.max(6000, Math.min(18000, sc.narration.length * 62)) / speed;
      const parts = window.AtlasVoice ? window.AtlasVoice.splitSentences(sc.narration) : [sc.narration];
      triggerBeatChange(0, parts[0] || sc.narration, 0, Math.max(1, parts.length));
      playing = autoplay;
      $("#vidPlayBtn").innerHTML = playing ? "&#10074;&#10074; Pause" : "&#9654; Play";
      updateMetaUI();
      if (playing) speakScene(sc);
      renderVidList();
    }

    $("#aiGenBtn").addEventListener("click", () => {
      const val = $("#aiTopicInput").value.trim();
      if (!val) return;
      loadVideo(buildCustomAIVideo(val), true);
      if (onXP) onXP(15, null, false);
    });
    $("#aiJumpCourseBtn")?.addEventListener("click", () => onNavigate("courses"));
    $("#aiTopicInput").addEventListener("keydown", e => { if (e.key === "Enter") $("#aiGenBtn").click(); });
    $("#vidSearch").addEventListener("input", e => { filterQ = e.target.value; renderVidList(); });
    $("#vidSubFilter").addEventListener("change", e => { filterSub = e.target.value; renderVidList(); });
    container.querySelectorAll("[data-pl]").forEach(btn => {
      btn.addEventListener("click", () => {
        filterSub = btn.dataset.pl;
        filterQ = "";
        $("#vidSubFilter").value = filterSub;
        $("#vidSearch").value = "";
        renderVidList();
        const first = featured.find(v => v.subjectId === filterSub);
        if (first) loadVideo(first, true);
        $("#videoStage").scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });
    $("#vidPlayBtn").addEventListener("click", () => {
      if (waitingCheckpoint) return;
      if (!playing && sceneIdx === activeVideo.scenes.length - 1 && sceneElapsed > 200) jumpToScene(0);
      playing = !playing;
      $("#vidPlayBtn").innerHTML = playing ? "&#10074;&#10074; Pause" : "&#9654; Play";
      if (playing) speakScene(activeVideo.scenes[sceneIdx]);
      else cancelSpeech();
    });
    $("#vidPrevBtn").addEventListener("click", () => jumpToScene(sceneIdx - 1));
    $("#vidNextBtn").addEventListener("click", () => jumpToScene(sceneIdx + 1));
    $("#vidRestartBtn").addEventListener("click", () => { checkpointAnswered = {}; jumpToScene(0); });
    $("#vidVoiceBtn").addEventListener("click", () => {
      voiceOn = !voiceOn;
      $("#vidVoiceBtn").innerHTML = voiceOn ? "&#128266; Voice: ON" : "&#128263; Voice: OFF";
      if (!voiceOn) cancelSpeech();
      else if (playing) speakScene(activeVideo.scenes[sceneIdx]);
    });
    $("#vidAutoNextBtn")?.addEventListener("click", () => {
      autoPlayNext = !autoPlayNext;
      $("#vidAutoNextBtn").textContent = autoPlayNext ? "⏭ Auto-Next: ON" : "⏭ Auto-Next: OFF";
    });
    $("#vidFullBtn")?.addEventListener("click", () => {
      const stage = $("#videoStage");
      if (!stage) return;
      if (document.fullscreenElement) document.exitFullscreen?.();
      else stage.requestFullscreen?.().catch(() => {});
    });
    const toneSel = $("#vidTonePick");
    if (toneSel) {
      toneSel.value = window.AtlasVoice?.getToneId?.() || "bright-presenter";
      toneSel.addEventListener("change", e => {
        window.AtlasVoice?.setToneId?.(e.target.value);
        if (playing && !usingRealVoice) speakScene(activeVideo.scenes[sceneIdx]);
      });
    }
    $("#vidVoicePick")?.addEventListener("change", e => {
      selectedVoiceURI = e.target.value;
      window.AtlasVoice?.setSavedURI?.(selectedVoiceURI);
      if (playing) speakScene(activeVideo.scenes[sceneIdx]);
    });
    $("#vidTestVoiceBtn")?.addEventListener("click", () => {
      const sample = "Hello! I am Kaaji, your friendly Atlas Academy teacher. Watch the 3D screen change as I explain every concept clearly!";
      if (window.AtlasVoice) {
        window.AtlasVoice.speakText(sample, { lang: "en-IN", rate: speed, voiceURI: selectedVoiceURI });
      } else if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(sample);
        u.rate = 0.96; u.pitch = 1.0;
        window.speechSynthesis.speak(u);
      }
    });
    $("#vidVoiceoverBtn")?.addEventListener("click", () => {
      cancelSpeech();
      playing = false;
      $("#vidPlayBtn").innerHTML = "&#9654; Play";
      if (!window.AtlasVoiceover) return;
      window.AtlasVoiceover.openStudio({
        video: activeVideo,
        sceneIdx,
        toast: (m, t) => window.AtlasToast?.(m, t),
        onChanged: () => {
          updateMetaUI();
        }
      });
    });
    $("#vidSpeed").addEventListener("change", e => {
      speed = parseFloat(e.target.value);
      window.AtlasVoiceover?.setPlaybackSpeed?.(speed);
      window.AtlasVoice?.setSpeed?.(speed);
      if (playing && !usingRealVoice && !window.AtlasVoice) speakScene(activeVideo.scenes[sceneIdx]);
    });

    renderVidList();
    updateMetaUI();
    // Pre-warm Scene 1 Studio AI audio right on open so pressing Play starts instantly & in sync!
    if (activeVideo?.scenes?.[0]?.narration) {
      window.AtlasVoice?.preloadScene?.(activeVideo.scenes[0].narration, { voiceURI: selectedVoiceURI, count: 2 });
    }
    rafId = requestAnimationFrame(drawFrame);
    videoStop = () => { if (rafId) cancelAnimationFrame(rafId); cancelSpeech(); };
  }

  /* -------------------------------------------------------------------
     HELPER: PHONEPE / UPI ₹49 PAYMENT MODAL + GMAIL CONFIRMATION
     ------------------------------------------------------------------- */
  function openPaymentModal(course, { state, onSave, openModal, toast, onDone }) {
    const cfg = window.ATLAS_CONFIG;
    const amtFixed = Number(course.price || 49).toFixed(2);
    const safeNote = (`Atlas Academy ${String(course.title || "Course").replace(/[^a-zA-Z0-9 ]/g, " ").replace(/\s+/g, " ").trim()}`).slice(0, 40);
    const orderRef = "AA" + String(Date.now()).slice(-10);
    const upiUri = `upi://pay?pa=${cfg.upiId}&pn=${encodeURIComponent("Atlas Academy")}&am=${amtFixed}&cu=INR&tn=${encodeURIComponent(safeNote)}&tr=${orderRef}`;
    const subject = encodeURIComponent(`₹${course.price} Payment Confirmation — ${course.title}`);
    const body = encodeURIComponent(
      `Hi Atlas Academy Team,\n\nI would like to unlock the ₹${course.price} course:\n"${course.title}"\n\nMy PhonePe / UPI Number used: \nPayment UTR / Transaction ID: \n\nPlease confirm and send access instructions.\n\nThank you!`
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cfg.contactEmail)}&su=${subject}&body=${body}`;
    const mailtoUrl = `mailto:${cfg.contactEmail}?subject=${subject}&body=${body}`;

    openModal(`Unlock for ₹${course.price} — ${course.title}`, `
      <div style="text-align:center">
        <img src="assets/kaaji-teacher.jpg" alt="Kaaji" style="width:68px;height:68px;border-radius:50%;object-fit:cover;border:3px solid #f59e0b" />
        <div class="mt-1"><span class="chip warn">Special Starter Price: ₹${course.price} Only</span></div>
        <h3 class="mt-1">${esc(course.title)}</h3>
        <p class="muted" style="font-size:13px">Pay <strong>₹${course.price}</strong> on PhonePe / any UPI app, then click Gmail below to notify <strong>${esc(cfg.contactEmail)}</strong> so your access can be verified.</p>
      </div>

      <div class="card mt-2" style="background:var(--bg-input); border-color:rgba(168,85,247,0.4)">
        <div class="row-between">
          <div>
            <div class="muted" style="font-size:11px; text-transform:uppercase; letter-spacing:0.08em">PhonePe / UPI Number</div>
            <div class="mono" style="font-size:22px; font-weight:800; color:#e9d5ff">${esc(cfg.phonepeNumber)}</div>
            <div class="muted" style="font-size:12px">UPI ID: <span class="mono" style="color:#67e8f9; font-weight:700">${esc(cfg.upiId)}</span></div>
          </div>
          <div style="display:flex; flex-direction:column; gap:6px">
            <button class="btn btn-sm" id="copyPayNum">Copy Number</button>
            <button class="btn btn-sm" id="copyUpiId">Copy UPI ID</button>
          </div>
        </div>
      </div>

      <div class="grid-2 mt-2" style="gap:10px">
        <a href="razorpay.html?course=${encodeURIComponent(course.title)}&amount=${encodeURIComponent(course.price)}" class="btn btn-primary" style="text-decoration:none; background:linear-gradient(135deg,#1d4ed8,#3395ff)">💳 Razorpay (Cards / Debit / UPI) &rarr;</a>
        <a href="${gmailUrl}" target="_blank" rel="noopener" class="btn btn-success" style="text-decoration:none">📧 Confirm via Gmail</a>
      </div>
      <div class="row mt-2" style="justify-content:center; gap:8px">
        <a href="pay.html?course=${encodeURIComponent(course.title)}&amount=${encodeURIComponent(course.price)}" class="btn btn-sm" style="text-decoration:none">💜 Direct UPI Page</a>
        <a href="${mailtoUrl}" class="btn btn-sm" style="text-decoration:none">Default Mail App</a>
        <button class="btn btn-sm" id="markPaidReqBtn">✓ Mark Requested</button>
      </div>
      <p class="muted mt-2" style="font-size:11.5px; text-align:center">
        Note: On desktop browsers, the PhonePe/UPI link opens if a UPI app is installed — otherwise send ₹${course.price} manually to <strong>${esc(cfg.upiId)}</strong> (<strong>${esc(cfg.phonepeNumber)}</strong>) and confirm via <strong>${esc(cfg.contactEmail)}</strong>.
      </p>
    `);

    const cp = document.getElementById("copyPayNum");
    if (cp) cp.addEventListener("click", () => {
      navigator.clipboard?.writeText(cfg.phonepeNumber).catch(() => {});
      toast(`Copied PhonePe number: ${cfg.phonepeNumber}`, "success");
    });
    const cupi = document.getElementById("copyUpiId");
    if (cupi) cupi.addEventListener("click", () => {
      navigator.clipboard?.writeText(cfg.upiId).catch(() => {});
      toast(`Copied UPI ID: ${cfg.upiId}`, "success");
    });
    const req = document.getElementById("markPaidReqBtn");
    if (req) req.addEventListener("click", () => {
      state.paymentRequests = state.paymentRequests || [];
      if (!state.paymentRequests.includes(course.id)) state.paymentRequests.push(course.id);
      onSave();
      toast(`Marked "${course.title}" as payment requested!`, "success");
      if (onDone) onDone();
    });
  }

  /* -------------------------------------------------------------------
     VIEW: COURSES, ₹49 PACKS, SUBSCRIPTIONS COMING SOON & PRO
     ------------------------------------------------------------------- */
  function renderCourses(container, { state, onSave, onNavigate, openModal, toast }) {
    stopVideo();
    state.waitlist = state.waitlist || [];
    state.paymentRequests = state.paymentRequests || [];
    const cfg = window.ATLAS_CONFIG;

    function moduleDone(m) {
      if (m.type === "lesson") return state.completedLessons.includes(m.lessonId);
      if (m.type === "lab") return state.visitedLabs.includes(m.labId);
      return false;
    }

    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">🎓 Courses, ₹49 Packs &amp; Subscriptions</h1>
          <p class="view-sub">Free learning paths, affordable ₹49 starter packs via PhonePe/UPI, and upcoming Atlas subscriptions.</p>
        </div>
        <div class="kaaji-chip">
          <img src="assets/kaaji-teacher.jpg" alt="Kaaji" />
          <span>Guided by Kaaji</span>
        </div>
      </div>

      <!-- AI COURSE GENERATOR BOX -->
      <div class="card mb-2" style="background:linear-gradient(125deg, rgba(99,102,241,0.18), rgba(6,182,212,0.12)); border-color:rgba(99,102,241,0.45)">
        <div class="row-between mb-1">
          <div class="row" style="gap:10px">
            <img src="assets/kaaji-teacher.jpg" alt="Kaaji" style="width:38px;height:38px;border-radius:50%;object-fit:cover;border:2px solid #38bdf8" />
            <div>
              <h3 style="margin:0">✨ AI Course Generator — Build Any Course Instantly</h3>
              <div class="muted" style="font-size:12px">Type any topic and Kaaji designs a full multi-module course with lessons, AI videos, progress tracking &amp; certificate!</div>
            </div>
          </div>
          <span class="chip accent">AI Powered • Free</span>
        </div>
        <div class="row mt-2" style="gap:10px; flex-wrap:wrap">
          <input type="text" id="aiCourseTopic" placeholder="Enter any course topic (e.g., Robotics Basics, Chess Strategy, Olympiad Algebra, Python)..." style="flex:1; min-width:250px" />
          <select id="aiCourseLevel" style="padding:8px 10px">
            <option value="Beginner">Beginner</option>
            <option value="Intermediate" selected>Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          <select id="aiCourseCount" style="padding:8px 10px">
            <option value="4">4 Modules</option>
            <option value="6" selected>6 Modules</option>
            <option value="8">8 Modules</option>
          </select>
          <button class="btn btn-primary" id="aiGenCourseBtn">✨ Generate Course</button>
        </div>
      </div>

      ${(state.customCourses && state.customCourses.length) ? `
        <h2 class="mt-2 mb-1">✨ Your AI-Generated Courses (${state.customCourses.length})</h2>
        <div class="grid-2 mb-2">
          ${state.customCourses.map(cc => {
            const doneMap = state.customModuleDone || [];
            const dCount = cc.modules.filter(m => doneMap.includes(m.id)).length;
            const pct = Math.round((dCount / cc.modules.length) * 100);
            return `
              <div class="card" style="border-color:rgba(56,189,248,0.45)">
                <div class="row-between">
                  <div>
                    <span class="chip accent mb-1">AI Generated • ${esc(cc.level)}</span>
                    <h3 style="margin:4px 0 2px">${esc(cc.title)}</h3>
                    <div class="muted" style="font-size:12px">${cc.modules.length} Modules &bull; Created ${esc(cc.createdLabel || "today")}</div>
                  </div>
                  <div class="row">
                    <span class="chip ${pct === 100 ? "success" : "primary"}">${pct === 100 ? "✓ Done" : `${dCount}/${cc.modules.length}`}</span>
                    <button class="btn btn-sm btn-ghost" data-del-cc="${cc.id}" title="Delete course">&#10005;</button>
                  </div>
                </div>
                <div class="progress-bar mt-2 mb-2"><div class="progress-fill" style="width:${pct}%; background:#38bdf8"></div></div>
                <div style="display:flex; flex-direction:column; gap:5px">
                  ${cc.modules.map((m, idx) => {
                    const isD = doneMap.includes(m.id);
                    return `
                      <div class="lesson-list-item ${isD ? "done" : ""}" style="padding:7px 10px; font-size:12.5px; cursor:default">
                        <button class="check" data-tog-cm="${m.id}" title="Toggle complete" style="cursor:pointer; background:${isD ? "var(--success)" : "transparent"}">&#10003;</button>
                        <span style="flex:1; cursor:pointer" data-open-cm="${cc.id}:${idx}">${idx + 1}. ${esc(m.label)}</span>
                        <button class="btn btn-sm btn-ghost" data-vid-cm="${cc.id}:${idx}" title="Watch Kaaji AI Video" style="padding:2px 6px">&#127916;</button>
                      </div>
                    `;
                  }).join("")}
                </div>
                <div class="row-between mt-2">
                  <button class="btn btn-sm btn-primary" data-open-cc-next="${cc.id}">${pct === 100 ? "Review Modules" : "Continue &rarr;"}</button>
                  <button class="btn btn-sm" data-cc-cert="${cc.id}">🏆 ${pct === 100 ? "Get Certificate" : "Preview Certificate"}</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      ` : ""}

      <!-- ❄️ WINTER SPECIAL ₹1 COURSE BANNER -->
      ${window.ATLAS_WINTER_COURSE ? (() => {
        const wc = window.ATLAS_WINTER_COURSE;
        const unlocked = window.AtlasReceipts?.hasAccess?.(wc.id);
        return `
          <div class="card mb-2" style="background:linear-gradient(125deg,#0c4a6e 0%,#1e3a8a 52%,#312e81 100%); border:2px solid ${unlocked ? "#34d399" : "rgba(103,232,249,0.65)"}; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:18px; padding:22px 26px">
            <div style="flex:1; min-width:250px">
              <div class="row" style="gap:6px; margin-bottom:6px">
                <span class="chip accent" style="background:rgba(103,232,249,0.22); color:#e0f2fe">❄️ ONLY FOR WINTER</span>
                <span class="chip ${unlocked ? "success" : "warn"}">${unlocked ? "✓ UNLOCKED" : "Limited Edition"}</span>
              </div>
              <h2 style="margin:2px 0 6px; color:#fff; font-size:24px">${esc(wc.title)} — <span style="color:#fde047">₹${wc.price} Only!</span></h2>
              <p style="margin:0 0 8px; color:rgba(224,242,254,0.92); font-size:13.5px; max-width:640px">${esc(wc.desc)}</p>
              <div class="row" style="gap:10px; flex-wrap:wrap">
                <button class="btn btn-sm btn-light" id="prevWinterBtn">${unlocked ? "🔓 Open All" : "👀 Preview &amp; Free Videos"} (${(wc.modules || []).length} modules)</button>
                ${unlocked
                  ? `<button class="btn btn-sm btn-success" id="openMyReceiptsTop">🧾 View E-Receipt</button>`
                  : `<a href="razorpay.html?type=course&id=${encodeURIComponent(wc.id)}&course=${encodeURIComponent(wc.title)}&amount=1" class="btn btn-sm btn-primary" style="text-decoration:none; background:linear-gradient(135deg,#2563eb,#3395ff)">💳 Pay ₹1 via Razorpay (Auto-Unlock + E-Receipt) &rarr;</a>`}
              </div>
            </div>
            <div style="text-align:center; min-width:130px">
              <div style="font-size:48px; font-weight:900; color:#fde047; line-height:1">₹1</div>
              <div style="font-size:11px; color:#bae6fd; font-weight:700; margin-top:4px">${unlocked ? "ACTIVE" : "WINTER OFFER"}</div>
            </div>
          </div>
        `;
      })() : ""}

      <!-- Quick Bar: My E-Receipts & Free Review -->
      <div class="card mb-2" style="padding:14px 18px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; border-color:rgba(250,204,21,0.35)">
        <div>
          <strong style="font-size:14px">⭐ Free Plan Review &amp; Instant E-Receipts</strong>
          <div class="muted" style="font-size:12px">Review all subscription tiers free, leave a rating, or download your official Atlas Academy E-Receipts anytime.</div>
        </div>
        <div class="row" style="gap:8px; flex-wrap:wrap">
          <button class="btn btn-sm btn-primary" id="launchFreeReviewBtn">⭐ Launch Free Review</button>
          <button class="btn btn-sm" id="openMyReceiptsBtn">🧾 My E-Receipts &amp; Plans</button>
        </div>
      </div>

      <!-- 📗 OFFICIAL NCERT CLASS 6–10 BANNER -->
      <div class="card mb-2" style="background:linear-gradient(125deg,rgba(16,185,129,0.2),rgba(6,182,212,0.14)); border:1.5px solid rgba(52,211,153,0.5); padding:16px 20px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px">
        <div>
          <span class="chip success" style="margin-bottom:4px">FREE • OFFICIAL ncert.nic.in SYLLABUS</span>
          <h3 style="margin:2px 0">📗 NCERT Class 6–10 Courses (Maths &amp; Science)</h3>
          <div class="muted" style="font-size:12.5px">10 complete courses • <strong>127 exact syllabus chapters</strong> (<em>Ganita Prakash</em>, <em>Curiosity</em> &amp; Rationalized 9–10) — each with a chapter-exact <strong>Animated 3D Kaaji Video!</strong></div>
        </div>
        <button class="btn btn-success btn-sm" id="openNcertHubBtn">📗 Open NCERT Class 6–10 Hub &rarr;</button>
      </div>

      <!-- ⚡ STANDALONE JEE MODELS PAID PRO APP (₹2,399 DIRECT PURCHASE ONLY) -->
      ${(() => {
        const jeeUnlocked = !!window.AtlasReceipts?.hasDirectPurchase?.("jee-models-2399");
        return `
          <div class="card mb-2" style="background:linear-gradient(125deg,#0b1020,#1e1b4b,#422006); border:2px solid ${jeeUnlocked ? "#10b981" : "#f59e0b"}; padding:18px 22px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; color:#f8fafc">
            <div>
              <div class="row" style="gap:6px;margin-bottom:4px">
                <span class="chip ${jeeUnlocked ? "success" : "warn"}">${jeeUnlocked ? "✓ DIRECTLY PURCHASED" : "🔒 ₹2,399 ONLY • DIRECT PURCHASE"}</span>
                <span class="chip" style="background:rgba(239,68,68,0.2);border-color:#ef4444;color:#fecaca">NOT IN SUBSCRIPTIONS</span>
              </div>
              <h3 style="margin:2px 0;color:#fff">⚡ JEE Models — Paid Pro Course App (24 Visual Models + 3 Simulators)</h3>
              <div style="font-size:12.5px;color:#e2e8f0">Standalone Physics, Chemistry &amp; Maths JEE Main + Advanced app — unlocked strictly by paying ₹2,399 directly.</div>
            </div>
            <button class="btn btn-sm btn-primary" id="openJeeAppBtn" style="background:linear-gradient(135deg,#d97706,#f59e0b);color:#0b1020;font-weight:900">${jeeUnlocked ? "⚡ Open JEE Models App →" : "🔒 View Locked App (₹2,399) →"}</button>
          </div>
        `;
      })()}

      <!-- 🩺 STANDALONE NEET MODELS PAID PRO APP (₹2,399 DIRECT PURCHASE ONLY) -->
      ${(() => {
        const neetUnlocked = !!window.AtlasReceipts?.hasDirectPurchase?.("neet-models-2399");
        return `
          <div class="card mb-2" style="background:linear-gradient(125deg,#052e16,#064e3b,#1e1b4b); border:2px solid ${neetUnlocked ? "#34d399" : "#10b981"}; padding:18px 22px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; color:#f8fafc">
            <div>
              <div class="row" style="gap:6px;margin-bottom:4px">
                <span class="chip ${neetUnlocked ? "success" : "warn"}">${neetUnlocked ? "✓ DIRECTLY PURCHASED" : "🔒 ₹2,399 ONLY • DIRECT PURCHASE"}</span>
                <span class="chip" style="background:rgba(239,68,68,0.2);border-color:#ef4444;color:#fecaca">NOT IN SUBSCRIPTIONS</span>
              </div>
              <h3 style="margin:2px 0;color:#fff">🩺 NEET Models — Paid Pro Course App (24 Visual Models + 3 Simulators)</h3>
              <div style="font-size:12.5px;color:#e2e8f0">Standalone Biology, Chemistry &amp; Physics NEET UG app — unlocked strictly by paying ₹2,399 directly.</div>
            </div>
            <button class="btn btn-sm btn-primary" id="openNeetAppBtn" style="background:linear-gradient(135deg,#059669,#10b981);color:#052e16;font-weight:900">${neetUnlocked ? "🩺 Open NEET Models App →" : "🔒 View Locked App (₹2,399) →"}</button>
          </div>
        `;
      })()}

      <!-- ₹49 Courses Section -->
      <div class="row-between mb-1">
        <h2>💎 Special ₹49 Starter Packs <span class="chip success" style="margin-left:8px">${window.ATLAS_RUPEE49_COURSES.length} Packs • ₹49 Each</span></h2>
        <span class="chip primary">Razorpay + UPI: ${esc(cfg.phonepeNumber)}</span>
      </div>
      <div class="grid-4 mb-2">
        ${window.ATLAS_RUPEE49_COURSES.map(rc => {
          const unlocked = window.AtlasReceipts?.hasAccess?.(rc.id);
          const requested = state.paymentRequests.includes(rc.id);
          return `
            <div class="card paid-course-card" style="border-color:${unlocked ? "#10b981" : "rgba(168,85,247,0.42)"}">
              <div class="row-between mb-1">
                <div class="subject-icon" style="background:${rc.color}26; color:${rc.color}">${rc.icon}</div>
                <span class="chip ${unlocked ? "success" : "primary"}">${unlocked ? "✓ UNLOCKED" : esc(rc.badge)}</span>
              </div>
              <div class="row-between mt-1">
                <span style="font-size:24px; font-weight:800; color:#fde047">₹${rc.price}</span>
                <span class="muted" style="font-size:11px">One-time • Auto-Unlock</span>
              </div>
              <h3 class="mt-1">${esc(rc.title)}</h3>
              <div class="muted" style="font-size:11.5px; margin-bottom:6px">${esc(rc.duration)}</div>
              <p class="muted" style="font-size:12.5px; flex:1">${esc(rc.desc)}</p>
              <ul style="margin:0 0 10px; padding-left:16px; font-size:11.8px; color:var(--text-muted)">
                ${rc.highlights.map(h => `<li>${esc(h)}</li>`).join("")}
              </ul>
              <button class="btn btn-sm mb-1" data-prev49="${rc.id}" style="width:100%">${unlocked ? "🔓 Open All" : "👀 Preview &amp; Free Videos"} (${(rc.modules || []).length} modules)</button>
              ${unlocked
                ? `<span class="btn btn-sm btn-success" style="width:100%; cursor:default">✓ Access Granted</span>`
                : `<a class="btn btn-sm btn-primary" href="razorpay.html?type=course&id=${encodeURIComponent(rc.id)}&course=${encodeURIComponent(rc.title)}&amount=${encodeURIComponent(rc.price)}" style="width:100%; text-decoration:none; background:linear-gradient(135deg,#2563eb,#6d28d9)">${requested ? "💳 Complete Payment (₹49)" : "💳 Pay ₹49 (Razorpay / UPI)"}</a>`}
            </div>
          `;
        }).join("")}
      </div>

      <!-- Free Full Courses -->
      <h2 class="mt-3 mb-1">Free Full Guided Courses (${window.ATLAS_COURSES.length})</h2>
      <div class="grid-2">
        ${window.ATLAS_COURSES.map(c => {
          const doneCount = c.modules.filter(moduleDone).length;
          const pct = Math.round((doneCount / c.modules.length) * 100);
          return `
            <div class="card">
              <div class="row-between">
                <div class="row" style="gap:12px; flex-wrap:nowrap">
                  <div class="subject-icon" style="background:${c.color}26; color:${c.color}; font-size:22px; flex-shrink:0">${c.icon}</div>
                  <div>
                    <h3 style="margin:0">${esc(c.title)}</h3>
                    <div class="muted" style="font-size:12px">${esc(c.level)} &bull; ${esc(c.duration)}</div>
                  </div>
                </div>
                <span class="chip ${pct === 100 ? "success" : "primary"}">${pct === 100 ? "✓ Done" : `${doneCount}/${c.modules.length}`}</span>
              </div>
              <p class="muted mt-2" style="font-size:13px">${esc(c.desc)}</p>
              <div class="progress-bar mb-2"><div class="progress-fill" style="width:${pct}%; background:${c.color}"></div></div>
              <div style="display:flex; flex-direction:column; gap:5px">
                ${c.modules.map((m, idx) => `
                  <button class="lesson-list-item ${moduleDone(m) ? "done" : ""}" data-cm="${c.id}:${idx}" style="padding:7px 10px; font-size:12.5px">
                    <span class="check">&#10003;</span>
                    <span style="flex:1">${esc(m.label)}</span>
                    <span class="chip" style="font-size:10px">${m.type === "lab" ? "Lab" : "Lesson"}</span>
                  </button>
                `).join("")}
              </div>
              <div class="row-between mt-2">
                <button class="btn btn-sm btn-primary" data-cstart="${c.id}">${pct === 100 ? "Review Course" : pct > 0 ? "Continue &rarr;" : "Start Free &rarr;"}</button>
                <button class="btn btn-sm" data-ccert="${c.id}">${pct === 100 ? "🏆 Get Certificate" : "🏆 Preview Certificate"}</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Olympiad Pack ₹699 — NOW OPEN WITH FREE PREVIEW! -->
      ${window.ATLAS_OLYMPIAD_PACK ? (() => {
        const op = window.ATLAS_OLYMPIAD_PACK;
        const unlocked = window.AtlasReceipts?.hasAccess?.(op.id);
        const joined = state.waitlist.includes(op.id);
        const payUrl = `razorpay.html?type=course&id=${encodeURIComponent(op.id)}&course=${encodeURIComponent(op.title)}&amount=${encodeURIComponent(op.priceINR || 699)}`;
        return `
          <div class="olympiad-banner mt-3 mb-2" style="border-color:${unlocked ? "#10b981" : "rgba(250,204,21,0.55)"}">
            <div style="flex:1; min-width:260px">
              <div class="row" style="gap:8px; margin-bottom:8px">
                <span class="chip ${unlocked ? "success" : "success"}">${unlocked ? "✓ UNLOCKED" : "🏆 OPEN NOW"}</span>
                <span class="chip primary">${esc(op.badge)}</span>
              </div>
              <h2 style="margin:0 0 6px; font-size:24px; color:#fef08a">${esc(op.title)} — ${esc(op.price)}</h2>
              <p style="margin:0 0 10px; color:rgba(255,255,255,0.88); max-width:660px">${esc(op.desc)}</p>
              <div class="row" style="gap:6px; margin-bottom:10px">
                ${op.exams.map(e => `<span class="chip" style="background:rgba(0,0,0,0.32); color:#fde68a">${esc(e)}</span>`).join("")}
              </div>
              <ul style="margin:0; padding-left:18px; font-size:12.5px; color:#e2e8f0">
                ${op.highlights.map(h => `<li>${esc(h)}</li>`).join("")}
              </ul>
            </div>
            <div style="text-align:center; min-width:215px; display:flex; flex-direction:column; gap:8px">
              <div style="font-size:40px; font-weight:800; color:#fde047; line-height:1">${esc(op.price)}</div>
              <div class="muted" style="font-size:11.5px; color:#fde68a">${unlocked ? "Full Access Active" : "One-Time • 2 Free Preview Videos"}</div>
              <button class="btn btn-light btn-sm" id="prevOlympiadBtn" style="width:100%">${unlocked ? "🔓 Open All" : "👀 Free Preview &amp; Videos"} (${(op.modules || []).length} modules)</button>
              ${unlocked
                ? `<button class="btn btn-success btn-sm" data-open-receipts="1" style="width:100%">🧾 View E-Receipt</button>`
                : `<a href="${payUrl}" class="btn btn-primary btn-sm" style="width:100%; text-decoration:none; background:linear-gradient(135deg,#2563eb,#d97706)">💳 Unlock Full Pack (${esc(op.price)}) &rarr;</a>`}
              <button class="btn btn-sm btn-ghost" data-waitlist="${op.id}" style="width:100%; color:#fde68a">
                ${joined ? "✓ Early Alerts Saved" : "🔔 Get Exam Updates"}
              </button>
            </div>
          </div>
        `;
      })() : ""}

      <!-- Subscriptions — AVAILABLE NOW -->
      <div class="row-between mt-3 mb-1">
        <h2>⭐ Subscriptions <span class="chip success" style="margin-left:8px">Available Now</span></h2>
        <span class="muted" style="font-size:12.5px">Instant auto-access after payment + official E-Receipt!</span>
      </div>
      <div class="grid-4">
        ${window.ATLAS_SUBSCRIPTIONS.map(s => {
          const isUnlocked = window.AtlasReceipts?.hasAccess?.(s.id);
          const isActivePlan = window.AtlasReceipts?.loadEnt?.().activeSub === s.id;
          const amt = Number(s.amountINR || 0);
          return `
            <div class="card paid-course-card" style="border-color:${isActivePlan ? "#10b981" : (s.highlight ? "#6366f1" : "var(--border)")}">
              <div class="row-between mb-1">
                <strong>${esc(s.name)}</strong>
                <span class="chip success">${isActivePlan ? "✓ Active Plan" : esc(s.status)}</span>
              </div>
              <div style="font-size:28px; font-weight:800; color:${s.color}; margin:4px 0">${esc(s.price)}</div>
              <div class="muted" style="font-size:11.5px; margin-bottom:10px">${esc(s.period)}</div>
              <ul style="margin:0 0 14px; padding-left:16px; font-size:12.2px; color:var(--text-muted); flex:1">
                ${s.features.map(f => `<li style="margin-bottom:4px">${esc(f)}</li>`).join("")}
              </ul>
              ${amt === 0
                ? `<span class="btn btn-sm btn-success" style="width:100%; cursor:default">✓ Free &amp; Active</span>`
                : isActivePlan
                  ? `<button class="btn btn-sm btn-success" data-open-receipts="1" style="width:100%">🧾 Active — View E-Receipt</button>`
                  : `<a class="btn btn-sm btn-primary" href="razorpay.html?type=sub&id=${encodeURIComponent(s.id)}&course=${encodeURIComponent(s.name + " Subscription")}&amount=${amt}" style="width:100%; text-decoration:none; background:linear-gradient(135deg,#2563eb,#6366f1)">${isUnlocked ? "✓ Included — Switch" : `💳 Subscribe ${esc(s.price)}`}</a>`
              }
            </div>
          `;
        }).join("")}
      </div>

      <!-- Pro Masterclasses (ALL OPEN NOW + Live Sunday Zoom Cohort!) -->
      <div class="row-between mt-3 mb-1">
        <h2>🚀 Pro Masterclasses <span class="chip success" style="margin-left:8px">${window.ATLAS_PAID_COURSES.length} Open Now • Free Previews</span></h2>
      </div>
      <div class="grid-3">
        ${window.ATLAS_PAID_COURSES.map(pc => {
          const unlocked = window.AtlasReceipts?.hasAccess?.(pc.id);
          const priceNum = Number(pc.priceINR || String(pc.price || "0").replace(/[^0-9.]/g, "")) || 499;
          const payUrl = `razorpay.html?type=course&id=${encodeURIComponent(pc.id)}&course=${encodeURIComponent(pc.title)}&amount=${encodeURIComponent(priceNum)}`;
          if (pc.isLiveMasterclass) {
            const sched = getNextSundaySession(pc);
            return `
              <div class="card paid-course-card" style="border:2px solid ${sched.isLive ? "#ef4444" : "#6366f1"}; background:linear-gradient(155deg,rgba(99,102,241,0.16),var(--bg-card))">
                <div class="row-between mb-1">
                  <div class="subject-icon" style="background:${pc.color}26; color:${pc.color}">${pc.icon}</div>
                  <span class="chip ${sched.isLive ? "danger" : "success"}">${sched.isLive ? "🔴 LIVE NOW" : (unlocked ? "✓ ENROLLED" : "📅 EVERY SUNDAY")}</span>
                </div>
                <div class="row-between mt-1">
                  <span class="chip primary">${esc(pc.badge)}</span>
                  <strong class="mono" style="color:#fde047; font-size:18px">${esc(pc.price)}</strong>
                </div>
                <h3 class="mt-1">${esc(pc.title)}</h3>
                <p class="muted" style="font-size:12.4px">${esc(pc.desc)}</p>

                <div class="card mt-1 mb-1" style="padding:10px 12px; background:var(--bg-input); border-color:rgba(56,189,248,0.38); font-size:12px">
                  <div style="font-weight:800; color:#67e8f9">🗓 ${esc(pc.scheduleLabel)}</div>
                  <div style="margin-top:3px"><strong>${sched.isLive ? "Current Live Session:" : "Next Class:"}</strong> <span style="color:#fde047; font-weight:800">${sched.dateDMY}</span> (${sched.weekday})</div>
                  <div class="muted" style="font-size:11px; margin-top:2px">1st Starting: 3/1/2027 • Auto-advances every Sunday</div>
                  <div style="margin-top:4px; color:#a7f3d0; font-size:11.5px; font-weight:700">🔗 ${esc(pc.linkNote)}</div>
                  <div class="muted" style="font-size:11px; margin-top:2px">⏳ ${sched.countdownText}</div>
                </div>

                <div style="display:flex; flex-direction:column; gap:7px; margin-top:auto">
                  <button class="btn btn-sm" data-open-pro-prev="${pc.id}" style="width:100%">${unlocked ? "🔓 Open All" : "👀 Free Preview &amp; Animated Videos"} (${(pc.modules || []).length} modules)</button>
                  <button class="btn btn-sm" data-open-live-mc="${pc.id}" style="width:100%">📅 Schedule, Zoom Details &amp; Join</button>
                  ${unlocked
                    ? `<a href="${esc(pc.zoomUrl)}" target="_blank" rel="noopener" class="btn btn-sm btn-success" style="width:100%; text-decoration:none">🎥 ${sched.isLive ? "Join LIVE Zoom Class Now" : "Open Zoom Class Link"} &rarr;</a>`
                    : `<a href="${payUrl}" class="btn btn-sm btn-primary" style="width:100%; text-decoration:none; background:linear-gradient(135deg,${sched.isLive ? "#dc2626,#6366f1" : "#2563eb,#6366f1"})">💳 ${sched.isLive ? "Pay ₹499 &amp; Join Mid-Class LIVE" : "Pay ₹499 to Reserve Seat"} &rarr;</a>`}
                </div>
              </div>
            `;
          }
          return `
            <div class="card paid-course-card" style="border-color:${unlocked ? "#10b981" : pc.color + "66"}">
              <div class="row-between mb-1">
                <div class="subject-icon" style="background:${pc.color}26; color:${pc.color}">${pc.icon}</div>
                <span class="chip ${unlocked ? "success" : "success"}">${unlocked ? "✓ UNLOCKED" : esc(pc.badge || "OPEN NOW")}</span>
              </div>
              <div class="row-between mt-1">
                <span class="muted" style="font-size:11.5px">${esc(pc.duration)}</span>
                <strong class="mono" style="color:#fde047; font-size:18px">${esc(pc.price)}</strong>
              </div>
              <h3 class="mt-1">${esc(pc.title)}</h3>
              <p class="muted" style="font-size:12.4px; flex:1">${esc(pc.desc)}</p>
              <ul style="margin:0 0 10px; padding-left:16px; font-size:11.7px; color:var(--text-muted)">
                ${(pc.highlights || []).map(h => `<li>${esc(h)}</li>`).join("")}
              </ul>
              <button class="btn btn-sm mb-1" data-open-pro-prev="${pc.id}" style="width:100%">${unlocked ? "🔓 Open All" : "👀 Free Preview &amp; Animated Videos"} (${(pc.modules || []).length} modules)</button>
              ${unlocked
                ? `<span class="btn btn-sm btn-success" style="width:100%; cursor:default">✓ Full Access Active</span>`
                : `<a class="btn btn-sm btn-primary" href="${payUrl}" style="width:100%; text-decoration:none; background:linear-gradient(135deg,#2563eb,${pc.color})">💳 Pay ${esc(pc.price)} (Auto-Unlock + E-Receipt)</a>`}
            </div>
          `;
        }).join("")}
      </div>
    `;

    /* Helper: Auto-advancing Sunday Masterclass Scheduler (1st: 3/1/2027, 10:30–13:30) */
    function fmtDMY(d) {
      return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
    }
    function getNextSundaySession(pc) {
      const now = new Date();
      const [fy, fm, fd] = (pc.firstDateISO || "2027-01-03").split("-").map(Number);
      const [sh, sm] = (pc.startTime || "10:30").split(":").map(Number);
      const [eh, em] = (pc.endTime || "13:30").split(":").map(Number);

      let start = new Date(fy, fm - 1, fd, sh, sm, 0, 0);
      let end = new Date(fy, fm - 1, fd, eh, em, 0, 0);
      while (now.getTime() > end.getTime()) {
        start = new Date(start.getTime() + 7 * 86400000);
        end = new Date(end.getTime() + 7 * 86400000);
      }
      const isLive = now.getTime() >= start.getTime() && now.getTime() <= end.getTime();
      const upcoming = [];
      for (let i = 0; i < 4; i++) {
        const dt = new Date(start.getTime() + i * 7 * 86400000);
        upcoming.push({ dmy: fmtDMY(dt), full: dt.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" }), active: i === 0 });
      }
      let countdownText = "";
      if (isLive) {
        const minsLeft = Math.max(1, Math.round((end.getTime() - now.getTime()) / 60000));
        countdownText = `In progress! Join anytime (${minsLeft} min left today)`;
      } else {
        const diff = Math.max(0, start.getTime() - now.getTime());
        const days = Math.floor(diff / 86400000);
        const hrs = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        countdownText = `Starts in ${days}d ${hrs}h ${mins}m`;
      }
      return {
        isLive,
        dateDMY: fmtDMY(start),
        weekday: start.toLocaleDateString(undefined, { weekday: "long" }),
        countdownText,
        upcoming
      };
    }

    function openLiveMasterclassModal(pc) {
      const sched = getNextSundaySession(pc);
      const unlocked = window.AtlasReceipts?.hasAccess?.(pc.id);
      const payUrl = `razorpay.html?type=course&id=${encodeURIComponent(pc.id)}&course=${encodeURIComponent(pc.title)}&amount=${encodeURIComponent(pc.priceINR || 499)}`;
      const modalBox = document.getElementById("infoModalBox");
      if (modalBox) modalBox.style.maxWidth = "700px";
      openModal(`🚀 ${pc.title} — Live Sunday Cohort`, `
        <div class="row-between mb-2">
          <div class="row" style="gap:6px">
            <span class="chip ${sched.isLive ? "danger" : "success"}">${sched.isLive ? "🔴 LIVE NOW — Mid-Class Join Open!" : "Repeats Every Sunday"}</span>
            <span class="chip warn">10:30 AM – 13:30 PM</span>
          </div>
          <strong style="color:#fde047; font-size:20px">${esc(pc.price)}</strong>
        </div>

        <div class="card mb-2" style="background:linear-gradient(135deg,rgba(99,102,241,0.18),rgba(6,182,212,0.12)); border-color:rgba(56,189,248,0.45)">
          <div style="font-size:15px; font-weight:850; margin-bottom:4px">${sched.isLive ? "Live Today:" : "Next Scheduled Sunday:"} <span style="color:#fde047">${sched.dateDMY}</span> (${sched.weekday})</div>
          <div style="font-size:13px; color:#e2e8f0">⏰ Timing: <strong>10:30 AM to 13:30 PM</strong> • 1st Session Started/Starting: <strong>3/1/2027</strong></div>
          <div style="font-size:12.5px; color:#67e8f9; margin-top:4px">⏳ ${sched.countdownText}</div>
          <div style="font-size:12.5px; color:#a7f3d0; margin-top:6px">🔗 <strong>${esc(pc.linkNote)}</strong> — Once a Sunday class ends after 13:30 PM, this page automatically shifts to the next Sunday date!</div>
        </div>

        <div class="card mb-2" style="background:var(--bg-input); border-color:${unlocked ? "#10b981" : "var(--border-strong)"}">
          <div class="muted" style="font-size:11px; font-weight:800; letter-spacing:0.08em">ZOOM LIVE CLASSROOM</div>
          <div class="row-between mt-1">
            <div>
              <div class="mono" style="font-size:14px; font-weight:800">Meeting ID: ${esc(pc.meetingId || "882 8911 9638")}</div>
              <div class="muted" style="font-size:11.5px">Mid-class joining supported — pay anytime to join immediately!</div>
            </div>
            ${unlocked
              ? `<button class="btn btn-sm" id="copyMcZoomBtn">📋 Copy Link</button>`
              : `<span class="chip warn">🔒 Pay ${esc(pc.price)} to Unlock</span>`}
          </div>
          <div class="row mt-2" style="gap:8px; flex-wrap:wrap">
            ${unlocked
              ? `<a href="${esc(pc.zoomUrl)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="text-decoration:none; background:linear-gradient(135deg,#059669,#2563eb)">🎥 Join Zoom Class Now &rarr;</a>
                 <button class="btn btn-sm" id="copyMcZoomBtn2">📋 Copy Zoom Link</button>`
              : `<a href="${payUrl}" class="btn btn-primary btn-sm" style="text-decoration:none; background:linear-gradient(135deg,#2563eb,#6d28d9)">💳 ${sched.isLive ? "Pay ₹499 &amp; Join Middle of Class" : "Pay ₹499 (Cards / Debit / UPI)"} &rarr;</a>`}
          </div>
          ${unlocked
            ? `<div class="muted" style="font-size:11px; margin-top:6px">Zoom link: <span class="mono" style="word-break:break-all; color:#67e8f9">${esc(pc.zoomUrl)}</span></div>`
            : `<div class="muted" style="font-size:11.5px; margin-top:6px">🔒 Zoom link unlocks automatically right after payment (or with <strong>Atlas Pro / Family</strong> subscription).</div>`}
        </div>

        <h4 style="margin:12px 0 8px">Upcoming Sunday Schedule</h4>
        <div style="display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px">
          ${sched.upcoming.map((u, idx) => `
            <div class="card" style="padding:9px 12px; border-color:${u.active ? "#38bdf8" : "var(--border)"}">
              <div style="font-weight:800; font-size:13px">${u.dmy} ${u.active ? `<span class="chip primary" style="font-size:9.5px; margin-left:4px">${sched.isLive ? "LIVE" : "NEXT"}</span>` : ""}</div>
              <div class="muted" style="font-size:11.5px">${u.full} • 10:30–13:30</div>
            </div>
          `).join("")}
        </div>
      `);
      document.getElementById("copyMcZoomBtn")?.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(pc.zoomUrl); toast?.("Zoom link copied!", "success"); } catch (_) {}
      });
      document.getElementById("copyMcZoomBtn2")?.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(pc.zoomUrl); toast?.("Zoom link copied!", "success"); } catch (_) {}
      });
    }

    container.querySelectorAll("[data-open-live-mc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pc = window.ATLAS_PAID_COURSES.find(x => x.id === btn.dataset.openLiveMc);
        if (pc) openLiveMasterclassModal(pc);
      });
    });

    /* AI Course Generator & Custom Course Controls */
    function synthesizeCourse(topicRaw, level, count) {
      const topic = topicRaw.trim();
      const low = topic.toLowerCase();
      const words = low.split(/\s+/).filter(w => w.length >= 3);
      const matched = [];
      window.ATLAS_SUBJECTS.forEach(sub => {
        sub.lessons.forEach(les => {
          const hay = (les.title + " " + sub.name + " " + les.intro).toLowerCase();
          if (hay.includes(low) || words.some(w => hay.includes(w))) {
            matched.push({ les, sub });
          }
        });
      });

      const templates = [
        { prefix: "Foundations of", note: `Core principles, definitions, and why ${topic} matters in the real world.` },
        { prefix: "How", suffix: "Works", note: `Break down the inner mechanisms, rules, and building blocks behind ${topic}.` },
        { prefix: "Key Patterns & Models in", note: `Explore visual frameworks, mental models, and recurring patterns inside ${topic}.` },
        { prefix: "Hands-On Practice:", note: `Apply ${topic} through guided exercises, examples, and mini-experiments.` },
        { prefix: "Common Mistakes in", note: `Spot traps beginners hit when learning ${topic} and how to avoid them cleanly.` },
        { prefix: "Real-World Applications of", note: `See how experts, engineers, and creators use ${topic} every single day.` },
        { prefix: "Advanced Deep Dive:", note: `Push past basics with challenging problems and edge cases in ${topic}.` },
        { prefix: "Capstone Project & Review:", note: `Synthesize everything you learned in ${topic}, teach it back, and earn your certificate!` }
      ];

      const id = `ai-course-${Date.now()}`;
      const modules = [];
      for (let i = 0; i < count; i++) {
        if (i < matched.length) {
          const { les, sub } = matched[i];
          modules.push({
            id: `${id}-m${i}`,
            label: les.title,
            summary: les.intro,
            subjectId: sub.id,
            lessonId: les.id,
            linked: true
          });
        } else {
          const tp = templates[i % templates.length];
          const label = tp.suffix ? `${tp.prefix} ${topic} ${tp.suffix}` : `${tp.prefix} ${topic}`;
          modules.push({
            id: `${id}-m${i}`,
            label,
            summary: tp.note,
            linked: false
          });
        }
      }

      return {
        id,
        title: `${topic} Mastery Course`,
        topic,
        level,
        createdLabel: new Date().toLocaleDateString(),
        modules
      };
    }

    const genBtn = container.querySelector("#aiGenCourseBtn");
    const genInp = container.querySelector("#aiCourseTopic");
    if (genBtn && genInp) {
      const doGen = () => {
        const val = genInp.value.trim();
        if (!val) { toast("Enter a course topic first!", "warn"); return; }
        const lvl = container.querySelector("#aiCourseLevel").value;
        const cnt = parseInt(container.querySelector("#aiCourseCount").value, 10) || 6;
        state.customCourses = state.customCourses || [];
        const created = synthesizeCourse(val, lvl, cnt);
        state.customCourses.unshift(created);
        onSave();
        toast(`Generated "${created.title}" (${cnt} modules)!`, "success");
        renderCourses(container, { state, onSave, onNavigate, openModal, toast });
      };
      genBtn.addEventListener("click", doGen);
      genInp.addEventListener("keydown", e => { if (e.key === "Enter") doGen(); });
    }

    container.querySelectorAll("[data-del-cc]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.customCourses = (state.customCourses || []).filter(c => c.id !== btn.dataset.delCc);
        onSave();
        toast("Custom AI course removed.");
        renderCourses(container, { state, onSave, onNavigate, openModal, toast });
      });
    });

    container.querySelectorAll("[data-tog-cm]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.customModuleDone = state.customModuleDone || [];
        const mid = btn.dataset.togCm;
        if (state.customModuleDone.includes(mid)) state.customModuleDone = state.customModuleDone.filter(x => x !== mid);
        else state.customModuleDone.push(mid);
        onSave();
        renderCourses(container, { state, onSave, onNavigate, openModal, toast });
      });
    });

    function openCustomModule(cc, m) {
      if (m.linked && m.subjectId && m.lessonId) {
        onNavigate("library", { subjectId: m.subjectId, lessonId: m.lessonId });
        return;
      }
      openModal(`📘 ${m.label}`, `
        <div class="chip primary mb-1">${esc(cc.title)} • ${esc(cc.level)}</div>
        <p style="font-size:14.5px; line-height:1.6; margin-top:8px">${esc(m.summary)}</p>
        <div class="quiz-explain mt-2">
          <strong>Kaaji's Study Prompt:</strong> Explain <em>${esc(m.label)}</em> in 3 simple sentences in your Study Notes, then watch the 3D AI video to reinforce it!
        </div>
        <div class="row mt-2">
          <button class="btn btn-primary btn-sm" id="cmWatchBtn">&#127916; Watch Kaaji 3D Video</button>
          <button class="btn btn-success btn-sm" id="cmDoneBtn">✓ Mark Module Complete</button>
        </div>
      `);
      document.getElementById("cmWatchBtn")?.addEventListener("click", () => {
        document.getElementById("closeInfoModal")?.click();
        onNavigate("videos", { videoObj: buildCustomAIVideo(m.label) });
      });
      document.getElementById("cmDoneBtn")?.addEventListener("click", () => {
        state.customModuleDone = state.customModuleDone || [];
        if (!state.customModuleDone.includes(m.id)) state.customModuleDone.push(m.id);
        onSave();
        document.getElementById("closeInfoModal")?.click();
        toast("Module marked complete!", "success");
        renderCourses(container, { state, onSave, onNavigate, openModal, toast });
      });
    }

    container.querySelectorAll("[data-open-cm]").forEach(el => {
      el.addEventListener("click", () => {
        const [cid, idx] = el.dataset.openCm.split(":");
        const cc = (state.customCourses || []).find(c => c.id === cid);
        const m = cc?.modules[parseInt(idx, 10)];
        if (cc && m) openCustomModule(cc, m);
      });
    });

    container.querySelectorAll("[data-vid-cm]").forEach(el => {
      el.addEventListener("click", () => {
        const [cid, idx] = el.dataset.vidCm.split(":");
        const cc = (state.customCourses || []).find(c => c.id === cid);
        const m = cc?.modules[parseInt(idx, 10)];
        if (m) onNavigate("videos", { videoObj: buildCustomAIVideo(m.label) });
      });
    });

    container.querySelectorAll("[data-open-cc-next]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cc = (state.customCourses || []).find(c => c.id === btn.dataset.openCcNext);
        if (!cc) return;
        const doneMap = state.customModuleDone || [];
        const m = cc.modules.find(x => !doneMap.includes(x.id)) || cc.modules[0];
        openCustomModule(cc, m);
      });
    });

    container.querySelectorAll("[data-cc-cert]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cc = (state.customCourses || []).find(c => c.id === btn.dataset.ccCert);
        if (cc && window.AtlasCert) {
          window.AtlasCert.openBuilder(cc, { state, onSave, openModal, toast });
        }
      });
    });

    function openPaidPreview(rc) {
      const mods = rc.modules || [];
      const priceNum = Number(rc.priceINR || String(rc.price || "0").replace(/[^0-9.]/g, "")) || 49;
      const unlockedAll = !!window.AtlasReceipts?.hasAccess?.(rc.id);
      const modalBox = document.getElementById("infoModalBox");
      if (modalBox) modalBox.style.maxWidth = "780px";
      openModal(`${unlockedAll ? "🔓 Full Access" : "👀 Course Preview"}: ${rc.title} (₹${priceNum})`, `
        <div class="row-between mb-2">
          <div>
            <span class="chip success">${unlockedAll ? "✓ ALL MODULES UNLOCKED" : "2 FREE Preview Modules + Animated Videos"}</span>
            <span class="chip warn">₹${priceNum} One-Time</span>
            <p class="muted mt-1" style="font-size:13px; margin-bottom:0">${esc(rc.desc)}</p>
          </div>
          ${unlockedAll
            ? `<button class="btn btn-sm btn-success" id="prevCertBtn">🏆 Open Certificate</button>`
            : `<a href="razorpay.html?type=course&id=${encodeURIComponent(rc.id)}&course=${encodeURIComponent(rc.title)}&amount=${encodeURIComponent(priceNum)}" class="btn btn-primary btn-sm" style="text-decoration:none; background:linear-gradient(135deg,#1d4ed8,#5f259f)">💳 Pay ₹${priceNum} (Auto-Unlock + E-Receipt) &rarr;</a>`}
        </div>
        <div style="display:flex; flex-direction:column; gap:10px">
          ${mods.map((m, idx) => {
            const canRead = m.free || unlockedAll;
            return `
              <div class="card" style="padding:12px 14px; border-color:${canRead ? "rgba(16,185,129,0.45)" : "var(--border)"}; background:${canRead ? "rgba(16,185,129,0.06)" : "var(--bg-input)"}">
                <div class="row-between">
                  <strong style="font-size:14px">${idx + 1}. ${esc(m.title)}</strong>
                  <span class="chip ${canRead ? "success" : "warn"}">${m.free ? "FREE PREVIEW" : (unlockedAll ? "UNLOCKED" : "🔒 ₹" + priceNum + " Full Pack")}</span>
                </div>
                <div class="muted" style="font-size:11.5px; margin:2px 0 6px">${esc(m.duration || "")}</div>
                <p style="font-size:13px; margin:0 0 6px; opacity:${canRead ? 1 : 0.78}">${esc(m.body || "")}</p>
                ${canRead && m.formula ? `<div class="formula-box" style="margin:6px 0; font-size:12.5px">${esc(m.formula)}</div>` : ""}
                ${canRead ? `<button class="btn btn-sm btn-primary mt-1" data-pvid="${encodeURIComponent(m.videoTopic || m.title)}">&#127916; Watch Animated Kaaji Video</button>` : ""}
              </div>
            `;
          }).join("")}
        </div>
        <div class="row-between mt-2">
          <button class="btn btn-sm" id="prevCloseBuy">${unlockedAll ? "🧾 View E-Receipt" : "💜 Open Payment Details"}</button>
          <a href="razorpay.html?type=course&id=${encodeURIComponent(rc.id)}&course=${encodeURIComponent(rc.title)}&amount=${encodeURIComponent(priceNum)}" class="btn btn-sm btn-primary" style="text-decoration:none">Go to Razorpay / UPI Page &rarr;</a>
        </div>
      `);
      document.querySelectorAll("[data-pvid]").forEach(btn => {
        btn.addEventListener("click", () => {
          const topic = decodeURIComponent(btn.dataset.pvid);
          document.getElementById("closeInfoModal")?.click();
          onNavigate("videos", { videoObj: buildCustomAIVideo(topic) });
        });
      });
      document.getElementById("prevCertBtn")?.addEventListener("click", () => {
        if (window.AtlasCert) window.AtlasCert.openBuilder({ ...rc, price: priceNum }, { state, onSave, openModal, toast });
      });
      document.getElementById("prevCloseBuy")?.addEventListener("click", () => {
        if (unlockedAll) window.AtlasReceipts?.openMyReceipts?.(openModal);
        else openPaymentModal({ ...rc, price: priceNum }, { state, onSave, openModal, toast, onDone: () => renderCourses(container, { state, onSave, onNavigate, openModal, toast }) });
      });
    }

    container.querySelector("#launchFreeReviewBtn")?.addEventListener("click", () => {
      window.AtlasReceipts?.openFreeReviewModal?.(openModal, toast, state);
    });
    container.querySelector("#openNcertHubBtn")?.addEventListener("click", () => {
      onNavigate("ncert");
    });
    container.querySelector("#openJeeAppBtn")?.addEventListener("click", () => {
      onNavigate("jee");
    });
    container.querySelector("#openNeetAppBtn")?.addEventListener("click", () => {
      onNavigate("neet");
    });
    container.querySelector("#openMyReceiptsBtn")?.addEventListener("click", () => {
      window.AtlasReceipts?.openMyReceipts?.(openModal);
    });
    container.querySelector("#openMyReceiptsTop")?.addEventListener("click", () => {
      window.AtlasReceipts?.openMyReceipts?.(openModal);
    });
    container.querySelectorAll("[data-open-receipts]").forEach(btn => {
      btn.addEventListener("click", () => window.AtlasReceipts?.openMyReceipts?.(openModal));
    });

    container.querySelector("#prevWinterBtn")?.addEventListener("click", () => {
      if (window.ATLAS_WINTER_COURSE) openPaidPreview(window.ATLAS_WINTER_COURSE);
    });
    container.querySelector("#prevOlympiadBtn")?.addEventListener("click", () => {
      if (window.ATLAS_OLYMPIAD_PACK) openPaidPreview({ ...window.ATLAS_OLYMPIAD_PACK, price: 699 });
    });

    container.querySelectorAll("[data-prev49]").forEach(btn => {
      btn.addEventListener("click", () => {
        const rc = window.ATLAS_RUPEE49_COURSES.find(x => x.id === btn.dataset.prev49);
        if (rc) openPaidPreview(rc);
      });
    });

    container.querySelectorAll("[data-open-pro-prev]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pc = (window.ATLAS_PAID_COURSES || []).find(x => x.id === btn.dataset.openProPrev);
        if (pc) openPaidPreview(pc);
      });
    });

    container.querySelectorAll("[data-buy49]").forEach(btn => {
      btn.addEventListener("click", () => {
        const rc = window.ATLAS_RUPEE49_COURSES.find(x => x.id === btn.dataset.buy49);
        if (rc) openPaymentModal(rc, { state, onSave, openModal, toast, onDone: () => renderCourses(container, { state, onSave, onNavigate, openModal, toast }) });
      });
    });

    container.querySelectorAll("[data-cm]").forEach(btn => {
      btn.addEventListener("click", () => {
        const [cid, idxStr] = btn.dataset.cm.split(":");
        const c = window.ATLAS_COURSES.find(x => x.id === cid);
        const m = c?.modules[parseInt(idxStr, 10)];
        if (!m) return;
        if (m.type === "lab") onNavigate("labs", { labId: m.labId });
        else onNavigate("library", { subjectId: m.subjectId, lessonId: m.lessonId });
      });
    });

    container.querySelectorAll("[data-cstart]").forEach(btn => {
      btn.addEventListener("click", () => {
        const c = window.ATLAS_COURSES.find(x => x.id === btn.dataset.cstart);
        const m = c?.modules.find(x => !moduleDone(x)) || c?.modules[0];
        if (!m) return;
        if (m.type === "lab") onNavigate("labs", { labId: m.labId });
        else onNavigate("library", { subjectId: m.subjectId, lessonId: m.lessonId });
      });
    });

    container.querySelectorAll("[data-ccert]").forEach(btn => {
      btn.addEventListener("click", () => {
        const c = window.ATLAS_COURSES.find(x => x.id === btn.dataset.ccert);
        if (!c) return;
        if (window.AtlasCert) {
          window.AtlasCert.openBuilder(c, { state, onSave, openModal, toast });
        }
      });
    });

    container.querySelectorAll("[data-waitlist]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.waitlist;
        if (!state.waitlist.includes(id)) {
          state.waitlist.push(id);
          toast("Added to waitlist!", "success");
        } else {
          state.waitlist = state.waitlist.filter(x => x !== id);
          toast("Removed from waitlist.");
        }
        onSave();
        renderCourses(container, { state, onSave, onNavigate, openModal, toast });
      });
    });

    // Auto-open newly unlocked course / masterclass / receipts straight after UTR or Razorpay!
    const urlP = new URLSearchParams(location.search);
    const unlockId = urlP.get("unlockOpen");
    if (unlockId) {
      urlP.delete("unlockOpen");
      const cleanQ = urlP.toString();
      history.replaceState(null, "", location.pathname + (cleanQ ? "?" + cleanQ : ""));
      setTimeout(() => {
        window.AtlasFamous?.celebrate?.(75);
        if (window.ATLAS_WINTER_COURSE && window.ATLAS_WINTER_COURSE.id === unlockId) {
          openPaidPreview(window.ATLAS_WINTER_COURSE);
        } else {
          const r49 = (window.ATLAS_RUPEE49_COURSES || []).find(x => x.id === unlockId);
          if (r49) { openPaidPreview(r49); return; }
          if (window.ATLAS_OLYMPIAD_PACK && window.ATLAS_OLYMPIAD_PACK.id === unlockId) { openPaidPreview({ ...window.ATLAS_OLYMPIAD_PACK, price: 699 }); return; }
          const mc = (window.ATLAS_PAID_COURSES || []).find(x => x.id === unlockId);
          if (mc?.isLiveMasterclass) { openLiveMasterclassModal(mc); return; }
          if (mc) { openPaidPreview(mc); return; }
          window.AtlasReceipts?.openMyReceipts?.(openModal);
        }
      }, 150);
    }
  }

  /* -------------------------------------------------------------------
     VIEW: GMAIL CONTACT BOX (worldofmanvik.management@gmail.com)
     ------------------------------------------------------------------- */
  function renderContact(container, { toast }) {
    stopVideo();
    const cfg = window.ATLAS_CONFIG;
    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">📧 Gmail Box &amp; Support</h1>
          <p class="view-sub">Send course questions, ₹49 payment confirmations, or ideas directly to <strong>${esc(cfg.contactEmail)}</strong>.</p>
        </div>
        <div class="kaaji-chip">
          <img src="assets/kaaji-teacher.jpg" alt="Kaaji" />
          <span>Kaaji replies fast!</span>
        </div>
      </div>

      <div class="grid-2" style="align-items:start">
        <div class="card">
          <h3>Write a Message to Gmail</h3>
          <div class="control-row mt-2">
            <label>Your Name</label>
            <input type="text" id="gmName" placeholder="e.g. Aarav" />
          </div>
          <div class="control-row mt-2">
            <label>Topic</label>
            <select id="gmTopic">
              <option>₹49 Course Payment Confirmation</option>
              <option>General Question / Help</option>
              <option>Request a New Lesson or Topic</option>
              <option>Atlas Pro / Subscription Inquiry</option>
              <option>Feedback &amp; Bug Report</option>
            </select>
          </div>
          <div class="control-row mt-2">
            <label>Message</label>
            <textarea id="gmMsg" placeholder="Hi! I just paid ₹49 via PhonePe (7005695397) for..."></textarea>
          </div>
          <div class="row mt-2">
            <button class="btn btn-primary" id="gmSendWeb" style="flex:1">📧 Send via Gmail</button>
            <button class="btn" id="gmSendMailto">Open Mail App</button>
          </div>
        </div>

        <div class="card">
          <h3>Direct Details</h3>
          <div class="card mt-2" style="background:var(--bg-input)">
            <div class="muted" style="font-size:11px; text-transform:uppercase; letter-spacing:0.08em">Official Gmail</div>
            <div class="mono" style="font-weight:700; font-size:14px; word-break:break-all; margin:4px 0">${esc(cfg.contactEmail)}</div>
            <button class="btn btn-sm mt-1" id="gmCopyEmail">Copy Gmail Address</button>
          </div>
          <div class="card mt-2" style="background:var(--bg-input); border-color:rgba(168,85,247,0.4)">
            <div class="muted" style="font-size:11px; text-transform:uppercase; letter-spacing:0.08em">PhonePe / UPI (₹49 Courses)</div>
            <div class="mono" style="font-weight:800; font-size:20px; color:#e9d5ff; margin:4px 0 2px">${esc(cfg.phonepeNumber)}</div>
            <div class="muted" style="font-size:12px; margin-bottom:6px">UPI ID: <span class="mono" style="color:#67e8f9; font-weight:700">${esc(cfg.upiId)}</span></div>
            <div class="row mt-1">
              <button class="btn btn-sm" id="gmCopyPhone">Copy Number</button>
              <a class="btn btn-sm btn-primary" style="text-decoration:none; background:linear-gradient(135deg,#2563eb,#3395ff)" href="razorpay.html?course=Atlas%20Academy%20Starter%20Course&amount=49">💳 Razorpay Checkout &rarr;</a>
            </div>
          </div>
          <div class="row mt-2" style="gap:12px; align-items:center">
            <img src="assets/kaaji-space.jpg" alt="Kaaji" style="width:92px; height:64px; object-fit:cover; border-radius:10px; border:1px solid var(--border)" />
            <div class="muted" style="font-size:12.5px">Have a topic you want Kaaji to teach next? Send it over — every message goes straight to your Gmail box!</div>
          </div>
        </div>
      </div>
    `;

    const buildMsg = () => {
      const name = container.querySelector("#gmName").value.trim() || "Student";
      const topic = container.querySelector("#gmTopic").value;
      const msg = container.querySelector("#gmMsg").value.trim() || "(Write your message here)";
      return {
        su: encodeURIComponent(`[Atlas Academy] ${topic} — ${name}`),
        body: encodeURIComponent(`From: ${name}\nTopic: ${topic}\n\n${msg}\n\n— Sent from Atlas Academy`)
      };
    };

    container.querySelector("#gmSendWeb").addEventListener("click", () => {
      const { su, body } = buildMsg();
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cfg.contactEmail)}&su=${su}&body=${body}`, "_blank", "noopener");
      toast("Opening Gmail compose window!", "success");
    });
    container.querySelector("#gmSendMailto").addEventListener("click", () => {
      const { su, body } = buildMsg();
      window.location.href = `mailto:${cfg.contactEmail}?subject=${su}&body=${body}`;
    });
    container.querySelector("#gmCopyEmail").addEventListener("click", () => {
      navigator.clipboard?.writeText(cfg.contactEmail).catch(() => {});
      toast("Gmail copied!", "success");
    });
    container.querySelector("#gmCopyPhone").addEventListener("click", () => {
      navigator.clipboard?.writeText(cfg.phonepeNumber).catch(() => {});
      toast("PhonePe number copied!", "success");
    });
  }

  return { renderVideos, renderCourses, renderContact, stopVideo, buildVideoFromLesson };
})();
