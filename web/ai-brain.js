/* =====================================================================
   ATLAS ACADEMY — Gemini-Powered Universal AI Brain (Ask Kaaji & KAI-9)
   Answers EVERYTHING including full live knowledge of Atlas Academy!
   Priority order (zero hardcoded secrets in code!):
   1. Instant local engines (Math, Units, Date/Time, Website Q&A, 118 elements,
      36 countries, 20 subjects, 142 lessons, 18 labs, courses, payments!)
   2. Official Gemini Interactions API (`gemini-helium`):
      a) Secure server proxy `/.netlify/functions/gemini-chat` (when deployed on Netlify)
      b) Optional user's own Gemini API key saved locally in browser localStorage (⚙ button)
   3. Automatic global Wikipedia summary fallback when no Gemini key is set yet
   ===================================================================== */

(() => {
  if (!window.AtlasUltimate) return;

  const GEMINI_KEY_STORAGE = "atlas_user_gemini_key_v1";
  const MODEL_ID = "gemini-helium";
  const origAnswer = window.AtlasUltimate.answerQuestion;
  const chatHistory = []; // [{ role: "user"|"bot", text }]
  let proxyAvailable = null; // null = unknown, true/false after check

  function getUserGeminiKey() {
    try { return (localStorage.getItem(GEMINI_KEY_STORAGE) || "").trim(); } catch (_) { return ""; }
  }
  function setUserGeminiKey(k) {
    try {
      if (k && k.trim()) localStorage.setItem(GEMINI_KEY_STORAGE, k.trim());
      else localStorage.removeItem(GEMINI_KEY_STORAGE);
    } catch (_) {}
  }

  function buildAtlasSystemInstruction() {
    const subs = window.ATLAS_SUBJECTS || [];
    const lessonCount = subs.reduce((a, s) => a + (s.lessons?.length || 0), 0) || 142;
    const labNames = (window.AtlasLabs?.LAB_CATALOG || []).map(l => l.name).join(", ");
    const subNames = subs.map(s => s.name).join(", ");
    const st = window.__ATLAS_GET_STATE ? window.__ATLAS_GET_STATE() : {};
    const student = st.studentName ? `Current student: ${st.studentName} (${st.xp || 0} XP, ${st.streak || 1}-day streak).` : "";

    return `You are Kaaji, the friendly, warm, smart rhinoceros AI teacher of Atlas Academy (with your floating robot companion KAI-9). Answer ANY question in the world — academics, science, math, coding, general knowledge, writing, life skills — AND accurately answer questions about the Atlas Academy website!

Atlas Academy Facts:
- Philosophy: "Education should be a right, not a luxury."
- Director & Founder: Manvik Talukdar (School Rank 1 in OGO Mathematics 27/30, State Winner – Guru Abacus 2024, 3rd Place Inter-School Quiz, 1st Place Whizzkids Online Speech Competition 2023, Founder of World of Manvik & The ManvikVerse, World of Manvik Management Company & Co.).
- Brand Ambassador: Tejash Bhuyan (U-8 Skating Champion, 3 Gold Medals in Assam Skating Competitions, Silver Medal at 26th National Speed Skating Championship 2026, selected for the Indian Skating Team, heading to Jakarta for his first international skating challenge).
- ${subs.length} Subjects: ${subNames}.
- ${lessonCount} interactive lessons, ${lessonCount + 6} core + 127 NCERT chapter animated 3D Kaaji videos (291 total!), ${lessonCount} downloadable .pptx slide decks, ${(window.ATLAS_QUIZZES || []).length} quizzes, ${(window.ATLAS_FLASHCARDS || []).length} SM-2 flashcards, 118 periodic elements, 36 World Atlas countries, 12 3D World Monuments.
- ${(window.AtlasLabs?.LAB_CATALOG || []).length} Interactive Labs (including NCERT pH/Indicators, Magnets/Solenoid, States of Matter/Latent Heat & Maths Explorer): ${labNames}.
- NEW Atlas AI Learning Hub (5 pillars): 1) Atlas AI Mentor (Socratic tutor), 2) Smart Weakness Detector, 3) Ask Atlas with a Photo, 4) Voice Learning Assistant (EN/HI), 5) Adaptive 4-Week Learning Path.
- Courses: 12 Free guided courses, 10 NCERT Class 6–10 courses (exact ncert.nic.in syllabus, 127 chapters), Winter Special Course (₹1), 8 × ₹49 Starter Packs, 6 Open Pro Masterclasses (incl. LIVE Sunday Zoom Cohort ₹499), ₹699 Olympiad Pack (OPEN NOW).
- Standalone Paid Pro Apps (strict direct purchase ONLY — NOT in subscriptions): JEE Models (₹2,399, 24 models + Bohr/Gibbs/Conics sims) & NEET Models (₹2,399, 24 models + Punnett/ECG/BMI-RQ sims).
- Subscriptions (Available Now): Explorer ₹0, Atlas Plus ₹99/mo, Atlas Pro ₹199/mo, Family/School ₹499/mo.
- Live Sunday Masterclass: Full-Stack Web & AI Engineering Masterclass (₹499), repeats every Sunday 10:30 AM – 13:30 PM, 1st starting 3/1/2027 (auto-advances weekly), Zoom link & passcode delivered every Saturday via Gmail, mid-class join supported.
- Coming Soon: Teachers' Course Run (waitlist open), ₹699 Olympiad Pack, Applied Calculus & ML (₹399), Physics & Robotics (₹599).
- Login Portal: Floating ATLAS ACADEMY screen with Name + Password (SHA-256) and Firebase Phone Auth Mobile OTP.
- Payments & Support: PhonePe/UPI 7005695397 / 7005695397@axl, Razorpay Checkout (razorpay.html), contact Gmail worldofmanvik.management@gmail.com.
- Never share or invent secrets, API keys, or private Zoom passcodes. Keep answers clear, accurate, concise, and encouraging!
${student}`;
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

  // Owner's live Cloudflare Worker Gemini proxy (holds GEMINI_API_KEY encrypted server-side!).
  // Powers ALL visitors on GitHub Pages, Firebase Hosting, Netlify & localhost with zero key exposure!
  const DEFAULT_PROXY_URL = "https://atlas-gemini-proxy.atlas-academy-manvik.workers.dev";
  const GEMINI_PROXY_URL = () => (window.ATLAS_GEMINI_PROXY_URL || DEFAULT_PROXY_URL).trim();

  async function askGemini(message) {
    const historySnippet = chatHistory.slice(-6).map(h => `${h.role === "user" ? "Student" : "Kaaji"}: ${h.text.slice(0, 350)}`).join("\n");
    const fullInput = historySnippet ? `${historySnippet}\nStudent: ${message}` : message;

    // 1. Try owner's secure server-side Gemini proxy (powers ALL students with owner's GEMINI_API_KEY!)
    const targetProxy = GEMINI_PROXY_URL();
    if (targetProxy && proxyAvailable !== false) {
      try {
        const res = await fetch(targetProxy, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message,
            history: chatHistory.slice(-6),
            pageContext: buildAtlasSystemInstruction().slice(0, 800)
          })
        });
        if (res.ok) {
          proxyAvailable = true;
          const d = await res.json();
          if (d?.ok && d.text) return { text: d.text, source: `Gemini (${d.model || MODEL_ID})` };
        } else if (res.status === 404 || res.status === 503) {
          proxyAvailable = false;
        }
      } catch (_) {
        proxyAvailable = false;
      }
    }

    // 2. Try user's own local Gemini API key (stored ONLY in their browser localStorage!)
    const userKey = getUserGeminiKey();
    if (userKey) {
      const res = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
        method: "POST",
        headers: {
          "x-goog-api-key": userKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: MODEL_ID,
          system_instruction: buildAtlasSystemInstruction(),
          input: fullInput,
          generation_config: { max_output_tokens: 700 }
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error?.message || `Gemini API HTTP ${res.status}`);
      }
      const text = extractInteractionsText(data);
      if (text) return { text, source: `Gemini (${MODEL_ID})` };
    }
    return null;
  }

  function tryMath(raw) {
    const q = raw.trim().toLowerCase();
    const pctM = q.match(/^(-?\d+(?:\.\d+)?)\s*%\s*(?:of)\s*(-?\d+(?:\.\d+)?)$/);
    if (pctM) {
      const a = parseFloat(pctM[1]), b = parseFloat(pctM[2]);
      return `${a}% of ${b} = ${parseFloat(((a / 100) * b).toFixed(6))}`;
    }
    const expr = q
      .replace(/^(what\s+is|calculate|solve|compute|evaluate|math|find)\s+/i, "")
      .replace(/[?=]/g, "")
      .replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-")
      .replace(/\bpi\b/g, "Math.PI")
      .replace(/\bsqrt\(/g, "Math.sqrt(")
      .replace(/\babs\(/g, "Math.abs(")
      .replace(/\^/g, "**")
      .trim();
    if (!expr || !/\d/.test(expr) || !/[+\-*/%]|Math\./.test(expr)) return null;
    if (/[^0-9+\-*/().,\sMathsqrtabPI]/.test(expr)) return null;
    try {
      const val = new Function(`"use strict"; return (${expr});`)();
      if (typeof val === "number" && Number.isFinite(val)) {
        return `${raw.replace(/[?]/g, "").trim()} = ${parseFloat(val.toFixed(6))}`;
      }
    } catch (_) {}
    return null;
  }

  function tryUnit(raw) {
    const m = raw.trim().toLowerCase().match(/(-?\d+(?:\.\d+)?)\s*(miles|lbs|km|cm|mi|ft|kg|lb|gb|mb|kb|hr|min|m|g|c|f|k|s)\b\s+(?:to|in|into)\s+(miles|lbs|km|cm|mi|ft|kg|lb|gb|mb|kb|hr|min|m|g|c|f|k|s)\b/i);
    if (!m) return null;
    const v = parseFloat(m[1]), f = m[2].replace("miles", "mi").replace("lbs", "lb"), t = m[3].replace("miles", "mi").replace("lbs", "lb");
    const groups = [
      { km: 1000, m: 1, cm: 0.01, mi: 1609.344, ft: 0.3048 },
      { kg: 1, g: 0.001, lb: 0.45359237 },
      { gb: 1048576, mb: 1024, kb: 1 },
      { hr: 3600, min: 60, s: 1 }
    ];
    for (const g of groups) {
      if (g[f] && g[t]) return `${v} ${f} = ${parseFloat(((v * g[f]) / g[t]).toFixed(4))} ${t}`;
    }
    if (["c", "f", "k"].includes(f) && ["c", "f", "k"].includes(t)) {
      const c = f === "c" ? v : f === "f" ? (v - 32) * 5 / 9 : v - 273.15;
      const res = t === "c" ? c : t === "f" ? c * 9 / 5 + 32 : c + 273.15;
      return `${v}°${f.toUpperCase()} = ${parseFloat(res.toFixed(2))}°${t.toUpperCase()}`;
    }
    return null;
  }

  function localAtlasAnswer(raw) {
    const q = String(raw || "").trim();
    const low = q.toLowerCase();

    if (/\b(time right now|current time|what time)\b/.test(low)) {
      return { text: `⏰ The current time is ${new Date().toLocaleTimeString()} on ${new Date().toLocaleDateString()}.` };
    }
    if (/\b(today'?s? date|what date|what day is it)\b/.test(low)) {
      return { text: `📅 Today is ${new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })}.` };
    }
    if (/\b(login|log in|sign in|sign up|signup|otp|my account|change password|switch account|sign out)\b/.test(low)) {
      return {
        text: `🔐 Atlas Academy Login Portal supports both:\n• Name + Password sign-in (salted SHA-256 hashed on your device)\n• Live Firebase Phone Auth OTP sign-in (project: atlas-academy-otp)\n\nClick the Account / Sign In button at the top-right anytime!`,
        actions: [{ label: "🔐 Open Login Portal", view: "auth" }]
      };
    }
    if (/\b(teachers?\s*course|teacher\s*run|teach on atlas|educator|host a course|become a teacher)\b/.test(low)) {
      return {
        text: `👩‍🏫 Teachers' Course Run is Coming Soon!\nTeachers, tutors & mentors will be able to launch live batches, build Kaaji 3D videos & PPTs, grade quizzes, receive Razorpay/UPI payouts, and issue verified certificates.\n\nReserve your founding teacher spot on the waitlist right now!`,
        actions: [{ label: "👩‍🏫 Open Teachers' Course Run", view: "teachers" }]
      };
    }
    if (/\b(zoom|sunday class|full[- ]?stack|masterclass|live class|mid[- ]?class)\b/.test(low)) {
      return {
        text: `🚀 Full-Stack Web & AI Engineering Masterclass (LIVE Cohort — ₹499)\n• Schedule: Repeats Every Sunday, 10:30 AM – 13:30 PM\n• 1st Starting: 3/1/2027 (auto-advances weekly)\n• Fresh Zoom link & passcode sent every Saturday via Gmail\n• Mid-class join supported!`,
        actions: [{ label: "📅 View Live Class & Schedule", view: "courses" }]
      };
    }
    if (/\b(manvik|talukdar|director|founder|manvikverse|world of manvik|ogo|guru abacus|whizzkids|why choose atlas)\b/.test(low)) {
      return {
        text: `👑 Manvik Talukdar — Director & Founder\nEducational Content Creator | Founder & Creator of World of Manvik | Creator of The ManvikVerse | World of Manvik Management Company & Co.\n\n🏆 Highlights:\n• School Rank 1 in OGO Mathematics (27/30)\n• State Winner – Guru Abacus 2024\n• Third Place – Inter-School Quiz Competition\n• First Place – Whizzkids Online Speech Competition 2023\n\nPhilosophy: "Education should be a right, not a luxury."`,
        actions: [
          { label: "👑 Open Director's Page", view: "director" },
          { label: "🎓 Explore Courses", view: "courses" }
        ]
      };
    }
    if (/\b(winter|1\s*rs|rs\s*1|₹\s*1|one rupee|razorpay|debit card|credit card|subscription|atlas plus|atlas pro|e-?receipt|receipt|pay|upi|phonepe)\b/.test(low)) {
      return {
        text: `💳 Atlas Academy Pricing & Payments:\n• Explorer: ₹0 (20 subjects, 142 lessons, 18 labs, 148 3D videos!)\n• Winter Special Course: ₹1 (9 modules, 2 free previews!)\n• 4 Starter Packs: ₹49 each (8 modules each)\n• Subscriptions: Atlas Plus ₹99/mo • Atlas Pro ₹199/mo • Family/School ₹499/mo\n• UPI / PhonePe: 7005695397 / 7005695397@axl • Cards via Razorpay Checkout\n• Support: worldofmanvik.management@gmail.com`,
        actions: [
          { label: "❄️ View Courses & Plans", view: "courses" },
          { label: "💳 Open Checkout", href: "razorpay.html?course=Winter%20Special%20Course&amount=1" }
        ]
      };
    }
    if (/\b(new lab|all labs|how many labs|wave|optics|sorting|anatomy|human body|abacus|monument|piano)\b/.test(low)) {
      return {
        text: `🧪 Atlas Academy now has 18 Interactive Virtual Labs!\nIncluding Sound & Wave Interference, Ray Optics & Lenses, Algorithm Sorting Visualizer, Human Body & Organs, 7-Rod Soroban Abacus, Piano Studio, Code Playground, Periodic Table 118, Circuits, Reactions, World Atlas & 3D Monuments!`,
        actions: [{ label: "🧪 Open All 18 Labs", view: "labs" }]
      };
    }
    if (/\b(what is atlas academy|about atlas|about this website|what can i do here|features|how many subjects|how many lessons)\b/.test(low)) {
      const subs = (window.ATLAS_SUBJECTS || []).length || 20;
      const lessons = (window.ATLAS_SUBJECTS || []).reduce((a, s) => a + (s.lessons?.length || 0), 0) || 142;
      const labs = window.AtlasLabs?.LAB_CATALOG?.length || 18;
      return {
        text: `🌐 Atlas Academy — Quality Education, Affordable for Everyone!\n• ${subs} Subjects & ${lessons} Interactive Lessons\n• ${labs} Live Virtual Labs & ${lessons + 6} Narrated 3D AI Videos\n• ${lessons} Downloadable .PPTX Decks & 96 Course Modules\n• 215 Quizzes, 156 Flashcards & Official Certificates\n• Directed by Manvik Talukdar (World of Manvik Management Company & Co.)`,
        actions: [
          { label: "👑 Director's Page", view: "director" },
          { label: "🧪 18 Labs", view: "labs" },
          { label: "🎓 Courses", view: "courses" }
        ]
      };
    }

    const mathRes = tryMath(q);
    if (mathRes) {
      return { text: `🧮 Instant Calculation:\n${mathRes}`, actions: [{ label: "📈 Open Function Grapher", view: "labs", labId: "grapher" }] };
    }
    const unitRes = tryUnit(q);
    if (unitRes) {
      return { text: `📏 Instant Conversion:\n${unitRes}`, actions: [{ label: "📐 Full Unit Converter", view: "reference" }] };
    }
    const countries = window.AtlasUltimate2?.COUNTRIES || [];
    const cHit = countries.find(c => low.includes(c[0].toLowerCase()) || low.includes(c[1].toLowerCase()));
    if (cHit) {
      return {
        text: `${cHit[3]} ${cHit[0]} — Capital: ${cHit[1]}\nContinent: ${cHit[2]} • Population: ${cHit[4]}\n\n${cHit[5]}`,
        actions: [{ label: "🗺️ Open World Atlas Lab", view: "labs", labId: "worldatlas" }]
      };
    }
    return origAnswer(q);
  }

  // Expose synchronous helper (keeps compatibility with callers)
  window.AtlasUltimate.answerQuestion = localAtlasAnswer;

  function openGeminiSettingsModal() {
    document.getElementById("atlasGeminiModal")?.remove();
    const cur = getUserGeminiKey();
    const wrap = document.createElement("div");
    wrap.id = "atlasGeminiModal";
    wrap.className = "modal-backdrop";
    wrap.innerHTML = `
      <div class="info-modal" style="max-width:480px">
        <div class="info-modal-head">
          <h3>✨ Connect Gemini AI (${MODEL_ID})</h3>
          <button class="icon-btn" id="closeGmModal">✕</button>
        </div>
        <div class="info-modal-body">
          <p class="muted" style="font-size:13px; margin-top:0">
            Paste your own free <strong>Google AI Studio Gemini API Key</strong> to power <strong>Ask Kaaji &amp; KAI-9</strong> with live <code>${MODEL_ID}</code> answers for <em>literally anything</em>!
          </p>
          <p style="font-size:11.8px; color:#6ee7b7; margin:6px 0 10px">
            🔒 <strong>100% Private &amp; Safe:</strong> Your key is stored <em>only</em> in your own browser's local storage — never uploaded to GitHub or shared with anyone.
          </p>
          <input type="password" id="gmKeyInput" value="${cur.replace(/"/g, "&quot;")}" placeholder="Paste your Gemini API key from aistudio.google.com..." style="width:100%; margin-bottom:10px" />
          <div class="row" style="gap:8px; flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" id="gmSaveBtn">💾 Save &amp; Activate Gemini</button>
            <button class="btn btn-sm" id="gmClearBtn">Clear Key</button>
            <a class="btn btn-sm btn-ghost" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="text-decoration:none">Get Free Key &rarr;</a>
          </div>
          <div id="gmStatus" class="muted mt-2" style="font-size:12px">${cur ? "🟢 Gemini key saved on this device!" : "ℹ️ No personal key saved (uses local Atlas brain + Wikipedia fallback)."}</div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.querySelector("#closeGmModal").addEventListener("click", () => wrap.remove());
    wrap.addEventListener("click", e => { if (e.target === wrap) wrap.remove(); });
    wrap.querySelector("#gmSaveBtn").addEventListener("click", () => {
      const val = wrap.querySelector("#gmKeyInput").value.trim();
      setUserGeminiKey(val);
      updateHeaderSubtitle();
      wrap.querySelector("#gmStatus").textContent = val ? "🟢 Gemini AI activated! Ask Kaaji anything now!" : "Cleared — using local Atlas brain + Wikipedia.";
      if (val) setTimeout(() => wrap.remove(), 700);
    });
    wrap.querySelector("#gmClearBtn").addEventListener("click", () => {
      setUserGeminiKey("");
      wrap.querySelector("#gmKeyInput").value = "";
      updateHeaderSubtitle();
      wrap.querySelector("#gmStatus").textContent = "Cleared — using local Atlas brain + Wikipedia.";
    });
  }

  function updateHeaderSubtitle() {
    const sub = document.querySelector("#kaajiDockPanel .kd-head div div:nth-child(2)");
    if (!sub) return;
    const hasProxy = !!GEMINI_PROXY_URL() || proxyAvailable === true;
    const hasKey = !!getUserGeminiKey() || hasProxy;
    sub.textContent = hasKey ? `✨ Powered by Gemini (${MODEL_ID}) • Atlas Tutor` : `Ask Kaaji • 20 Subjects & 18 Labs`;
  }

  function enhanceKaajiDock() {
    const panel = document.getElementById("kaajiDockPanel");
    const msgs = document.getElementById("kdMsgs");
    if (!panel || !msgs || panel.__geminiEnhanced) return;
    panel.__geminiEnhanced = true;

    // Add ⚙ Gemini Key button beside close button
    const closeBtn = panel.querySelector("#kdClose");
    if (closeBtn && !panel.querySelector("#kdGeminiCfg")) {
      const gear = document.createElement("button");
      gear.id = "kdGeminiCfg";
      gear.className = "icon-btn sm";
      gear.title = "Connect Gemini AI Key (gemini-helium)";
      gear.textContent = "⚙️";
      gear.style.marginRight = "4px";
      gear.addEventListener("click", openGeminiSettingsModal);
      closeBtn.parentNode.insertBefore(gear, closeBtn);
    }
    updateHeaderSubtitle();

    // Watch every new bot reply: if a Gemini key/proxy is active OR it's an unknown topic, upgrade with live Gemini (or Wikipedia)!
    const mo = new MutationObserver(() => {
      const last = msgs.lastElementChild;
      if (!last || !last.classList.contains("bot") || last.__geminiChecked) return;
      last.__geminiChecked = true;

      const users = msgs.querySelectorAll(".kd-msg.user");
      const query = users[users.length - 1]?.textContent?.trim();
      if (!query || query.length < 2) return;
      chatHistory.push({ role: "user", text: query });

      const isFallback = last.textContent.includes("I don't have an exact prewritten note");
      const geminiReady = !!getUserGeminiKey() || proxyAvailable === true;

      // Keep instant Atlas Academy / Math / Unit / Element answers ultra-fast; upgrade with Gemini for unknowns OR any conversational query when Gemini is active!
      const isSimpleUtil = last.textContent.includes("Instant Calculation") || last.textContent.includes("Instant Conversion") || last.textContent.includes("current time is") || last.textContent.includes("Today is");
      if (!isFallback && (!geminiReady || isSimpleUtil)) {
        chatHistory.push({ role: "bot", text: last.firstChild?.textContent || last.textContent });
        return;
      }

      const status = document.createElement("div");
      status.style.cssText = "font-size:11px; color:#67e8f9; margin-top:6px";
      status.textContent = geminiReady ? `✨ Thinking with Gemini (${MODEL_ID})…` : "🌐 Checking global encyclopedia…";
      last.appendChild(status);

      askGemini(query)
        .then(g => {
          if (g && g.text) {
            status.remove();
            // If it was a fallback message, cleanly replace body with Gemini's brilliant answer!
            if (isFallback) {
              const actRow = last.querySelector(".kd-act-row");
              last.textContent = g.text;
              const tag = document.createElement("div");
              tag.style.cssText = "font-size:10.5px; color:#67e8f9; margin-top:6px; font-weight:700";
              tag.textContent = `✨ ${g.source}`;
              last.appendChild(tag);
              if (actRow) last.appendChild(actRow);
            } else {
              const box = document.createElement("div");
              box.style.cssText = "margin-top:8px; padding-top:8px; border-top:1px solid rgba(103,232,249,0.28); font-size:12.6px; color:#e2e8f0; white-space:pre-wrap";
              box.textContent = `✨ Gemini (${MODEL_ID}):\n${g.text}`;
              last.insertBefore(box, last.querySelector(".kd-act-row"));
            }
            chatHistory.push({ role: "bot", text: g.text });
            msgs.scrollTop = msgs.scrollHeight;
            return true;
          }
          return false;
        })
        .catch(err => {
          status.textContent = `⚠️ Gemini error: ${err?.message || "Could not reach Gemini."} (Check ⚙ key)`;
          return true;
        })
        .then(handled => {
          if (handled || !isFallback) return;
          const cleanTopic = query
            .replace(/^(who is|who was|what is|what are|tell me about|explain|define|about)\s+/i, "")
            .replace(/[?!.]+$/g, "")
            .trim();
          if (!cleanTopic) { status.remove(); return; }
          fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanTopic.replace(/\s+/g, "_"))}`)
            .then(r => r.ok ? r.json() : null)
            .then(data => {
              if (data && data.extract) {
                status.remove();
                const info = document.createElement("div");
                info.style.cssText = "margin-top:8px; padding-top:8px; border-top:1px solid rgba(148,163,184,0.22); font-size:12.6px; color:#e2e8f0";
                info.textContent = `🌍 ${data.title}: ${data.extract}`;
                const tip = document.createElement("button");
                tip.type = "button";
                tip.className = "kd-act-btn";
                tip.style.marginTop = "6px";
                tip.textContent = "✨ Connect Gemini AI for full answers";
                tip.addEventListener("click", openGeminiSettingsModal);
                info.appendChild(document.createElement("br"));
                info.appendChild(tip);
                last.insertBefore(info, last.querySelector(".kd-act-row"));
                msgs.scrollTop = msgs.scrollHeight;
              } else {
                status.textContent = "💡 Tap ⚙ in the top bar to connect Gemini AI for answers to literally anything!";
              }
            })
            .catch(() => {
              status.textContent = "📴 Offline mode — tap ⚙ when online to connect Gemini AI!";
            });
        });
    });
    mo.observe(msgs, { childList: true });
  }

  window.AtlasGemini = { openSettings: openGeminiSettingsModal, ask: askGemini };
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(enhanceKaajiDock, 500);
    setTimeout(enhanceKaajiDock, 1500);
  });
})();
