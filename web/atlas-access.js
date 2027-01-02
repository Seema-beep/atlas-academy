/* =====================================================================
   ATLAS ACADEMY — Atlas Global Access (window.AtlasAccess)
   Makes Atlas Academy usable by learners around the world:
   - Multiple interface languages (EN, HI, AS, BN, ES, FR) — live nav translation!
   - Country & curriculum selection (NCERT/CBSE, SEBA Assam, ICSE, UK, US, IB, SG, ID)
   - Localised educational content & pathways
   - Translation support for courses (live Gemini proxy + offline fallback)
   - Time-zone-aware schedules (auto-converts Sunday 10:30 AM IST live class!)
   - Accessibility options (Font Scale, High Contrast, Dyslexia Spacing,
     Reduced Motion, Focus Rings, Read Aloud) — applied live app-wide!
   ===================================================================== */

window.AtlasAccess = (() => {
  const STORE_KEY = "atlas_global_access_v1";
  const GEMINI_PROXY = "https://atlas-gemini-proxy.atlas-academy-manvik.workers.dev";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function detectTZ() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata"; }
    catch (_) { return "Asia/Kolkata"; }
  }

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        lang: s.lang || "en",
        country: s.country || "in-cbse",
        tz: s.tz || detectTZ(),
        fontScale: Number(s.fontScale || 100),
        highContrast: Boolean(s.highContrast),
        dyslexiaMode: Boolean(s.dyslexiaMode),
        reducedMotion: Boolean(s.reducedMotion),
        focusBoost: Boolean(s.focusBoost),
        sessions: Array.isArray(s.sessions) ? s.sessions : []
      };
    } catch (_) {
      return {
        lang: "en", country: "in-cbse", tz: detectTZ(),
        fontScale: 100, highContrast: false, dyslexiaMode: false,
        reducedMotion: false, focusBoost: false, sessions: []
      };
    }
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  /* -------------------------------------------------------------------
     LIVE INTERFACE LANGUAGE PACKS
     ------------------------------------------------------------------- */
  const LANGS = {
    en: {
      label: "English",
      nav: {
        dashboard: "Home Hub", aihub: "AI Learning Hub", studios: "Atlas Studios",
        universe: "Atlas Universe", arena: "Atlas Arena", future: "Future & Careers",
        institute: "Institute Hub", intelligence: "Atlas AI Lab", simulators: "STEM Simulators",
        global: "Global Campus", ventures: "Ventures & MUN", campusops: "School Ops",
        access: "Global Access", library: "Subjects", courses: "Courses",
        videos: "AI Videos", labs: "Interactive Labs", quiz: "Quiz Arena"
      }
    },
    hi: {
      label: "हिन्दी (Hindi)",
      nav: {
        dashboard: "होम हब", aihub: "एआई लर्निंग हब", studios: "एटलस स्टूडियो",
        universe: "एटलस यूनिवर्स", arena: "एटलस अरीना", future: "भविष्य और करियर",
        institute: "संस्थान हब", intelligence: "एटलस एआई लैब", simulators: "स्टेम सिमुलेटर",
        global: "ग्लोबल कैंपस", ventures: "वेंचर्स और एमयूएन", campusops: "स्कूल प्रबंधन",
        access: "ग्लोबल एक्सेस", library: "विषय", courses: "कोर्स",
        videos: "एआई वीडियो", labs: "इंटरैक्टिव लैब", quiz: "क्विज़ अरीना"
      }
    },
    as: {
      label: "অসমীয়া (Assamese)",
      nav: {
        dashboard: "হোম হাব", aihub: "এআই শিক্ষণ হাব", studios: "এটলাছ ষ্টুডিঅ'",
        universe: "এটলাছ ইউনিভাৰ্ছ", arena: "এটলাছ এৰিনা", future: "ভৱিষ্যৎ আৰু কেৰিয়াৰ",
        institute: "প্ৰতিষ্ঠান হাব", intelligence: "এটলাছ এআই লেব", simulators: "বিজ্ঞান চিমুলেটৰ",
        global: "বিশ্ব কেম্পাছ", ventures: "উদ্যোগ আৰু এমইউএন", campusops: "বিদ্যালয় ব্যৱস্থাপনা",
        access: "গ্ল'বেল এক্সেছ", library: "বিষয়সমূহ", courses: "পাঠ্যক্ৰম",
        videos: "এআই ভিডিঅ'", labs: "ইণ্টাৰেক্টিভ লেব", quiz: "কুইজ এৰিনা"
      }
    },
    bn: {
      label: "বাংলা (Bengali)",
      nav: {
        dashboard: "হোম হাব", aihub: "এআই লার্নিং হাব", studios: "অ্যাটলাস স্টুডিও",
        universe: "অ্যাটলাস ইউনিভার্স", arena: "অ্যাটলাস অ্যারিনা", future: "ভবিষ্যৎ ও ক্যারিয়ার",
        institute: "ইনস্টিটিউট হাব", intelligence: "অ্যাটলাস এআই ল্যাব", simulators: "স্টেম সিমুলেটর",
        global: "গ্লোবাল ক্যাম্পাস", ventures: "ভেঞ্চার্স ও এমইউএন", campusops: "স্কুল পরিচালনা",
        access: "গ্লোবাল অ্যাক্সেস", library: "বিষয়", courses: "কোর্স",
        videos: "এআই ভিডিও", labs: "ইন্টারঅ্যাক্টিভ ল্যাব", quiz: "কুইজ অ্যারিনা"
      }
    },
    es: {
      label: "Español (Spanish)",
      nav: {
        dashboard: "Inicio", aihub: "Centro IA", studios: "Estudios Atlas",
        universe: "Universo Atlas", arena: "Arena Atlas", future: "Futuro y Carreras",
        institute: "Instituto", intelligence: "Lab IA Atlas", simulators: "Simuladores STEM",
        global: "Campus Global", ventures: "Proyectos y ONU", campusops: "Gestión Escolar",
        access: "Acceso Global", library: "Materias", courses: "Cursos",
        videos: "Videos IA", labs: "Laboratorios", quiz: "Arena de Quizzes"
      }
    },
    fr: {
      label: "Français (French)",
      nav: {
        dashboard: "Accueil", aihub: "Hub IA", studios: "Studios Atlas",
        universe: "Univers Atlas", arena: "Arène Atlas", future: "Avenir & Carrières",
        institute: "Institut", intelligence: "Labo IA Atlas", simulators: "Simulateurs STEM",
        global: "Campus Mondial", ventures: "Projets & ONU", campusops: "Gestion Scolaire",
        access: "Accès Mondial", library: "Matières", courses: "Cours",
        videos: "Vidéos IA", labs: "Laboratoires", quiz: "Quiz Arène"
      }
    }
  };

  /* -------------------------------------------------------------------
     COUNTRY & CURRICULUM PACKS
     ------------------------------------------------------------------- */
  const CURRICULA = [
    { id: "in-cbse", flag: "🇮🇳", name: "India — CBSE / NCERT", exams: "Class 6–12 Boards, JEE, NEET, Olympiad", focus: "Mapped directly to ncert.nic.in (127 Maths & Science chapters) + JEE/NEET Pro Apps.", currency: "INR (₹)", go: "ncert", goLabel: "Open NCERT Hub →" },
    { id: "in-seba", flag: "🇮🇳", name: "India — Assam (SEBA / AHSEC)", exams: "HSLC (Class 10), HS (Class 12), CEE", focus: "Strong bilingual English + Assamese support via Language Studio + NCERT alignment.", currency: "INR (₹)", go: "studios", goLabel: "Open Assamese Studio →" },
    { id: "in-icse", flag: "🇮🇳", name: "India — ICSE / ISC", exams: "ICSE (10th), ISC (12th), Olympiads", focus: "Deep conceptual Physics, Chemistry, Biology, Maths & English writing tools.", currency: "INR (₹)", go: "library", goLabel: "Browse Core Subjects →" },
    { id: "uk-gcse", flag: "🇬🇧", name: "United Kingdom — GCSE / A-Level", exams: "GCSE, IGCSE, A-Level", focus: "Core STEM simulators, essay skills, coding studio & structured revision decks.", currency: "GBP (£)", go: "simulators", goLabel: "Open STEM Simulators →" },
    { id: "us-ap", flag: "🇺🇸", name: "United States — Common Core / AP", exams: "SAT, ACT, AP Calc / Physics / CS", focus: "Conceptual Calculus, Python/HTML studio, Research Hub & debate/MUN prep.", currency: "USD ($)", go: "intelligence", goLabel: "Open Exam Generator →" },
    { id: "sg-moe", flag: "🇸🇬", name: "Singapore — MOE / O- & A-Level", exams: "PSLE, O-Level, A-Level", focus: "High-rigor Maths logic, Abacus speed fluency, Olympiad challenges & labs.", currency: "SGD (S$)", go: "arena", goLabel: "Open Daily Challenge →" },
    { id: "id-km", flag: "🇮🇩", name: "Indonesia — Kurikulum Merdeka", exams: "SMP, SMA, UTBK-SNBT", focus: "Project-based Innovation Lab, STEM simulations, Science Fair & global exchange.", currency: "IDR (Rp)", go: "universe", goLabel: "Enter Atlas Universe →" },
    { id: "intl-ib", flag: "🌐", name: "International — IB / Cambridge", exams: "IB MYP / DP, Cambridge IGCSE", focus: "Inquiry-led Research Journal, TOK/Debate Arena, Knowledge Graph & CAS portfolio.", currency: "Multi-currency", go: "global", goLabel: "Open Global Campus →" }
  ];

  const TIMEZONES = [
    ["Asia/Kolkata", "India Standard Time (IST, UTC+5:30)"],
    ["Asia/Jakarta", "Indonesia Western (WIB, UTC+7)"],
    ["Asia/Singapore", "Singapore (SGT, UTC+8)"],
    ["Asia/Tokyo", "Japan (JST, UTC+9)"],
    ["Asia/Dubai", "Gulf (GST, UTC+4)"],
    ["Europe/London", "United Kingdom (GMT/BST)"],
    ["Europe/Berlin", "Central Europe (CET/CEST)"],
    ["America/New_York", "US Eastern (EST/EDT)"],
    ["America/Los_Angeles", "US Pacific (PST/PDT)"],
    ["Australia/Sydney", "Australia Eastern (AEST/AEDT)"]
  ];

  /* -------------------------------------------------------------------
     APPLY LIVE ACCESSIBILITY & LANGUAGE EFFECTS APP-WIDE
     ------------------------------------------------------------------- */
  function injectA11yStyles() {
    if (document.getElementById("atlasA11yStyles")) return;
    const s = document.createElement("style");
    s.id = "atlasA11yStyles";
    s.textContent = `
      html.atlas-a11y-contrast { filter: contrast(1.16) saturate(1.06); }
      html.atlas-a11y-dyslexia body,
      html.atlas-a11y-dyslexia p,
      html.atlas-a11y-dyslexia button,
      html.atlas-a11y-dyslexia input,
      html.atlas-a11y-dyslexia select {
        font-family: Verdana, "Trebuchet MS", "Segoe UI", sans-serif !important;
        letter-spacing: 0.04em !important;
        word-spacing: 0.1em !important;
        line-height: 1.72 !important;
      }
      html.atlas-a11y-reduced *, html.atlas-a11y-reduced *::before, html.atlas-a11y-reduced *::after {
        animation-duration: 0.001ms !important;
        transition-duration: 0.001ms !important;
      }
      html.atlas-a11y-focus *:focus-visible {
        outline: 3px solid #fde047 !important;
        outline-offset: 2px !important;
      }
    `;
    document.head.appendChild(s);
  }

  function applySettings(st = loadStore()) {
    injectA11yStyles();
    const html = document.documentElement;
    html.lang = st.lang || "en";
    html.style.fontSize = st.fontScale && st.fontScale !== 100 ? `${st.fontScale}%` : "";
    html.classList.toggle("atlas-a11y-contrast", Boolean(st.highContrast));
    html.classList.toggle("atlas-a11y-dyslexia", Boolean(st.dyslexiaMode));
    html.classList.toggle("atlas-a11y-reduced", Boolean(st.reducedMotion));
    html.classList.toggle("atlas-a11y-focus", Boolean(st.focusBoost));

    // Translate sidebar nav labels live!
    const pack = LANGS[st.lang] || LANGS.en;
    document.querySelectorAll(".nav-item[data-view]").forEach(btn => {
      const lbl = btn.querySelector(".nav-label");
      const key = btn.dataset.view;
      if (lbl && pack.nav[key]) lbl.textContent = pack.nav[key];
    });
  }

  function formatInTZ(dateObj, tz) {
    try {
      return new Intl.DateTimeFormat("en-IN", {
        timeZone: tz,
        weekday: "short", day: "numeric", month: "short",
        hour: "2-digit", minute: "2-digit", hour12: true,
        timeZoneName: "short"
      }).format(dateObj);
    } catch (_) {
      return dateObj.toLocaleString();
    }
  }

  function nextSundayISTDate() {
    // 3 Jan 2027 10:30 AM IST = 05:00 UTC
    const d = new Date(Date.UTC(2027, 0, 3, 5, 0, 0));
    const now = new Date();
    while (d.getTime() + 3 * 3600 * 1000 < now.getTime()) d.setUTCDate(d.getUTCDate() + 7);
    return d;
  }

  function render(container, { onNavigate, toast }) {
    let translatedOut = "";
    let translating = false;

    const paint = () => {
      const st = loadStore();
      applySettings(st);
      const cur = CURRICULA.find(c => c.id === st.country) || CURRICULA[0];
      const sunStart = nextSundayISTDate();
      const sunEnd = new Date(sunStart.getTime() + 3 * 3600 * 1000);

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🌐 Atlas Global Access</h1>
            <p class="view-sub">Interface languages, country &amp; curriculum selection, localised learning paths, course translator, time-zone schedules &amp; accessibility!</p>
          </div>
          <span class="chip accent">${esc(LANGS[st.lang]?.label || "English")} • ${esc(st.tz)}</span>
        </div>

        <div class="grid-2 mb-2" style="gap:14px; align-items:start">
          <!-- 1. INTERFACE LANGUAGE -->
          <div class="card">
            <h3 style="margin-top:0">🗣️ Interface Language (Live Switch)</h3>
            <p class="muted" style="font-size:12.5px">Instantly translates sidebar navigation &amp; document language across Atlas Academy:</p>
            <div class="row" style="gap:7px; flex-wrap:wrap">
              ${Object.entries(LANGS).map(([code, info]) => `
                <button type="button" class="wc-fpill ${st.lang === code ? "active" : ""}" data-glang="${code}">${esc(info.label)}</button>
              `).join("")}
            </div>
          </div>

          <!-- 2. ACCESSIBILITY OPTIONS -->
          <div class="card">
            <h3 style="margin-top:0">♿ Accessibility Options (Live App-Wide)</h3>
            <div style="display:flex; flex-direction:column; gap:9px; font-size:13px">
              <div class="row-between">
                <span>Text Size</span>
                <div class="row" style="gap:5px">
                  ${[100, 112, 125].map(sc => `<button type="button" class="wc-fpill ${st.fontScale === sc ? "active" : ""}" data-gfsc="${sc}">${sc}%</button>`).join("")}
                </div>
              </div>
              <label class="row" style="gap:8px; cursor:pointer"><input type="checkbox" id="axContrast" ${st.highContrast ? "checked" : ""} /> High-Contrast Visual Mode</label>
              <label class="row" style="gap:8px; cursor:pointer"><input type="checkbox" id="axDyslexia" ${st.dyslexiaMode ? "checked" : ""} /> Dyslexia-Friendly Font &amp; Spacing</label>
              <label class="row" style="gap:8px; cursor:pointer"><input type="checkbox" id="axMotion" ${st.reducedMotion ? "checked" : ""} /> Reduced Motion (Calm Animations)</label>
              <label class="row" style="gap:8px; cursor:pointer"><input type="checkbox" id="axFocus" ${st.focusBoost ? "checked" : ""} /> Strong Keyboard Focus Rings</label>
              <div class="row" style="gap:8px; margin-top:4px">
                <button type="button" class="btn btn-sm btn-primary" id="axReadAloud">🔊 Read Summary Aloud</button>
                <button type="button" class="btn btn-sm" id="axReset">Reset Defaults</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. COUNTRY & CURRICULUM + LOCALISED CONTENT -->
        <div class="card mb-2">
          <h3 style="margin-top:0">🗺️ Country &amp; Curriculum Selection</h3>
          <div class="grid-4 mb-2" style="gap:8px">
            ${CURRICULA.map(c => `
              <button type="button" class="card interactive" data-gcur="${c.id}" style="text-align:left; font-family:inherit; padding:10px; border-color:${c.id === st.country ? "#38bdf8" : "var(--border)"}; background:${c.id === st.country ? "rgba(56,189,248,0.14)" : ""}">
                <div style="font-size:20px">${c.flag}</div>
                <div style="font-weight:750; font-size:12.5px; margin-top:3px">${esc(c.name)}</div>
              </button>
            `).join("")}
          </div>
          <div style="padding:14px; border-radius:10px; background:rgba(15,23,42,0.62); border:1px solid rgba(56,189,248,0.35)">
            <div class="row-between" style="flex-wrap:wrap; gap:10px">
              <div>
                <strong>${cur.flag} Localised Pathway: ${esc(cur.name)}</strong>
                <div class="muted" style="font-size:12.5px; margin-top:3px">Key Exams: ${esc(cur.exams)} • Currency Display: ${esc(cur.currency)}</div>
                <div style="font-size:13px; margin-top:4px">${esc(cur.focus)}</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="curGoBtn">${esc(cur.goLabel)}</button>
            </div>
          </div>
        </div>

        <div class="grid-2" style="gap:14px; align-items:start">
          <!-- 4. COURSE TRANSLATION SUPPORT -->
          <div class="card">
            <h3 style="margin-top:0">✨ Translate Course Content</h3>
            <form id="trForm" style="display:flex; flex-direction:column; gap:8px">
              <select id="trTarget">
                <option>Hindi</option><option>Assamese</option><option>Bengali</option>
                <option>Spanish</option><option>French</option><option>German</option>
                <option>Japanese</option><option>Arabic</option><option>Tamil</option><option>Marathi</option>
              </select>
              <textarea id="trInput" rows="3" placeholder="Paste any lesson paragraph, formula explanation, or course description..." required></textarea>
              <button type="submit" class="btn btn-primary btn-sm">${translating ? "⏳ Translating..." : "Translate with Atlas AI"}</button>
            </form>
            ${translatedOut ? `<div class="quiz-explain mt-2" style="white-space:pre-wrap; line-height:1.55">${esc(translatedOut)}</div>` : ""}
          </div>

          <!-- 5. TIME-ZONE-AWARE SCHEDULES -->
          <div class="card">
            <h3 style="margin-top:0">🕒 Time-Zone-Aware Live Schedules</h3>
            <label class="muted" style="font-size:12px">Display all class times in:</label>
            <select id="tzSel" style="width:100%; margin:4px 0 12px">
              <option value="${esc(detectTZ())}" ${st.tz === detectTZ() ? "selected" : ""}>Auto-Detected: ${esc(detectTZ())}</option>
              ${TIMEZONES.map(([id, lbl]) => `<option value="${id}" ${st.tz === id ? "selected" : ""}>${esc(lbl)}</option>`).join("")}
            </select>
            <div style="padding:12px; border-radius:10px; border:1px solid rgba(250,204,21,0.45); background:rgba(250,204,21,0.08); margin-bottom:10px">
              <div style="font-weight:800; font-size:13.5px">🎥 Live Sunday Masterclass (Web &amp; AI)</div>
              <div style="font-size:12.5px; margin-top:4px">Starts: <strong>${esc(formatInTZ(sunStart, st.tz))}</strong></div>
              <div style="font-size:12.5px">Ends: <strong>${esc(formatInTZ(sunEnd, st.tz))}</strong></div>
              <div class="muted" style="font-size:11px; margin-top:4px">Source schedule: Every Sunday 10:30 AM – 1:30 PM IST (Meeting ID: 882 8911 9638)</div>
            </div>
            <form id="tzAddForm" class="row" style="gap:6px; flex-wrap:wrap">
              <input id="tzSessTitle" placeholder="Personal study session" style="flex:1; min-width:140px" required />
              <input id="tzSessTime" type="datetime-local" required />
              <button type="submit" class="btn btn-sm btn-primary">+ Save</button>
            </form>
            ${st.sessions.map(s => `
              <div class="row-between mt-1" style="padding:7px 9px; border:1px solid var(--border); border-radius:8px; font-size:12px">
                <div><strong>${esc(s.title)}</strong><div class="muted">${esc(formatInTZ(new Date(s.iso), st.tz))}</div></div>
                <button type="button" class="btn btn-sm" data-tzdel="${s.id}" style="color:#f87171">✕</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;

      // Language buttons
      container.querySelectorAll("[data-glang]").forEach(b => b.onclick = () => {
        const next = loadStore(); next.lang = b.dataset.glang; saveStore(next);
        applySettings(next); toast?.(`Interface language: ${LANGS[next.lang].label}`, "success"); paint();
      });

      // Accessibility toggles
      container.querySelectorAll("[data-gfsc]").forEach(b => b.onclick = () => {
        const next = loadStore(); next.fontScale = Number(b.dataset.gfsc); saveStore(next); paint();
      });
      const bindAx = (sel, key) => {
        container.querySelector(sel)?.addEventListener("change", e => {
          const next = loadStore(); next[key] = e.target.checked; saveStore(next); applySettings(next);
        });
      };
      bindAx("#axContrast", "highContrast");
      bindAx("#axDyslexia", "dyslexiaMode");
      bindAx("#axMotion", "reducedMotion");
      bindAx("#axFocus", "focusBoost");
      container.querySelector("#axReadAloud").onclick = () => {
        const msg = `Welcome to Atlas Global Access. Current curriculum is ${cur.name}. Your timezone is ${st.tz}. The next live Sunday Masterclass starts at ${formatInTZ(sunStart, st.tz)}.`;
        window.AtlasVoice?.speakText?.(msg, { lang: "en-IN" });
      };
      container.querySelector("#axReset").onclick = () => {
        const next = { ...loadStore(), lang: "en", fontScale: 100, highContrast: false, dyslexiaMode: false, reducedMotion: false, focusBoost: false };
        saveStore(next); applySettings(next); toast?.("Accessibility & language reset to defaults.", "info"); paint();
      };

      // Country & curriculum
      container.querySelectorAll("[data-gcur]").forEach(b => b.onclick = () => {
        const next = loadStore(); next.country = b.dataset.gcur; saveStore(next); paint();
      });
      container.querySelector("#curGoBtn").onclick = () => onNavigate?.(cur.go);

      // Translator
      container.querySelector("#trForm").onsubmit = async e => {
        e.preventDefault();
        const target = container.querySelector("#trTarget").value;
        const txt = container.querySelector("#trInput").value.trim();
        translating = true; paint();
        try {
          const res = await fetch(GEMINI_PROXY, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              message: `Translate the following educational text accurately into ${target}. Return ONLY the translated text:\n\n${txt.slice(0, 1200)}`
            })
          });
          const data = await res.json().catch(() => ({}));
          translating = false;
          translatedOut = res.ok && data?.text
            ? `[${target}]\n${data.text}`
            : `Offline mode — could not reach translation service right now. Please try again when online.`;
        } catch (_) {
          translating = false;
          translatedOut = "Offline mode — translation requires an active internet connection.";
        }
        paint();
      };

      // Timezone
      container.querySelector("#tzSel").onchange = e => {
        const next = loadStore(); next.tz = e.target.value; saveStore(next); paint();
      };
      container.querySelector("#tzAddForm").onsubmit = e => {
        e.preventDefault();
        const val = container.querySelector("#tzSessTime").value;
        const dt = new Date(val);
        if (isNaN(dt.getTime())) return;
        const next = loadStore();
        next.sessions.unshift({ id: "tz-" + Date.now(), title: container.querySelector("#tzSessTitle").value.trim(), iso: dt.toISOString() });
        saveStore(next); paint();
      };
      container.querySelectorAll("[data-tzdel]").forEach(b => b.onclick = () => {
        const next = loadStore(); next.sessions = next.sessions.filter(x => x.id !== b.dataset.tzdel); saveStore(next); paint();
      });
    };

    paint();
  }

  // Apply saved language & accessibility preferences immediately on page boot!
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => applySettings());
  } else {
    applySettings();
  }

  return { render, applySettings, loadStore };
})();
