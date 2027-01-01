/* =====================================================================
   ATLAS ACADEMY — Super-Smart Universal AI Brain ("Answer Everything!")
   Upgrades Ask Kaaji & KAI-9 with:
   1. Safe live Math & Percentage calculator (e.g. "25*48", "15% of 400")
   2. Live Unit Converter ("10 km in miles", "100 c in f", "5 kg in lb")
   3. Live Date, Time & Countdown answers
   4. Full search across 20 subjects, 142 lessons, 118 elements, 36 countries,
      6 monuments, 85 glossary terms, 32 formulas, ₹1 Winter & ₹49 courses!
   5. Live Wikipedia REST summary lookup when online for ANYTHING else!
   ===================================================================== */

(() => {
  if (!window.AtlasUltimate) return;

  const origAnswer = window.AtlasUltimate.answerQuestion;

  function tryMath(raw) {
    const q = raw.trim().toLowerCase();
    // Percentage: "15% of 400"
    const pctM = q.match(/^(-?\d+(?:\.\d+)?)\s*%\s*(?:of)\s*(-?\d+(?:\.\d+)?)$/);
    if (pctM) {
      const a = parseFloat(pctM[1]), b = parseFloat(pctM[2]);
      return `${a}% of ${b} = ${parseFloat(((a / 100) * b).toFixed(6))}`;
    }
    // Strip natural prefixes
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
      if (g[f] && g[t]) {
        const res = (v * g[f]) / g[t];
        return `${v} ${f} = ${parseFloat(res.toFixed(4))} ${t}`;
      }
    }
    if (["c", "f", "k"].includes(f) && ["c", "f", "k"].includes(t)) {
      const c = f === "c" ? v : f === "f" ? (v - 32) * 5 / 9 : v - 273.15;
      const res = t === "c" ? c : t === "f" ? c * 9 / 5 + 32 : c + 273.15;
      return `${v}°${f.toUpperCase()} = ${parseFloat(res.toFixed(2))}°${t.toUpperCase()}`;
    }
    return null;
  }

  window.AtlasUltimate.answerQuestion = function (raw) {
    const q = String(raw || "").trim();
    const low = q.toLowerCase();

    // 1. Date / Time
    if (/\b(time right now|current time|what time)\b/.test(low)) {
      return { text: `⏰ The current time is ${new Date().toLocaleTimeString()} on ${new Date().toLocaleDateString()}.` };
    }
    if (/\b(today'?s? date|what date|what day is it)\b/.test(low)) {
      return { text: `📅 Today is ${new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })}.` };
    }

    // 1b. Login Portal (Password & Mobile OTP)
    if (/\b(login|log in|sign in|sign up|signup|otp|my account|change password|switch account|sign out)\b/.test(low)) {
      return {
        text: `🔐 Atlas Academy Login Portal supports both:\n• Name + Password sign-in (salted SHA-256 hashed on your device)\n• Live Firebase Phone Auth OTP sign-in (project: atlas-academy-otp — real SMS OTP sent straight to your mobile number!).\n\nClick the Account/Sign In button at the top-right anytime to switch accounts or sign out!`,
        actions: [{ label: "🔐 Open Login Portal", view: "auth" }]
      };
    }

    // 1c. Teachers' Course Run (Coming Soon)
    if (/\b(teachers?\s*course|teacher\s*run|teach on atlas|educator|host a course|become a teacher)\b/.test(low)) {
      return {
        text: `👩‍🏫 Teachers' Course Run is Coming Soon!\nTeachers, tutors & mentors will be able to launch live batches, build Kaaji 3D videos & PPTs, grade quizzes, receive Razorpay/UPI payouts, and issue verified certificates.\n\nReserve your founding teacher spot on the waitlist right now!`,
        actions: [{ label: "👩‍🏫 Open Teachers' Course Run", view: "teachers" }]
      };
    }

    // 1d. Live Sunday Masterclass (Zoom)
    if (/\b(zoom|sunday class|full[- ]?stack|masterclass|live class|mid[- ]?class)\b/.test(low)) {
      return {
        text: `🚀 Full-Stack Web & AI Engineering Masterclass (LIVE Cohort — ₹499)\n• Schedule: Repeats Every Sunday, 10:30 AM – 13:30 PM\n• 1st Starting: 3/1/2027 (auto-advances to next Sunday after each class ends)\n• Fresh Zoom link provided every Saturday\n• Mid-class join supported — pay ₹499 anytime via Razorpay/UPI to unlock instantly!`,
        actions: [{ label: "📅 View Live Class & Zoom", view: "courses" }]
      };
    }

    // 2. Director's Page — Manvik Talukdar
    if (/\b(manvik|talukdar|director|founder|manvikverse|world of manvik|ogo|guru abacus|whizzkids|why choose atlas)\b/.test(low)) {
      return {
        text: `👑 Manvik Talukdar — Director & Founder\nEducational Content Creator | Founder & Creator of World of Manvik | Creator of The ManvikVerse | World of Manvik Management Company & Co.\n\n🏆 Highlights:\n• School Rank 1 in OGO Mathematics (27/30)\n• State Winner – Guru Abacus 2024\n• Third Place – Inter-School Quiz Competition\n• First Place – Whizzkids Online Speech Competition 2023\n\nPhilosophy: "Education should be a right, not a luxury."`,
        actions: [
          { label: "👑 Open Director's Page", view: "director" },
          { label: "🎓 Explore Courses", view: "courses" }
        ]
      };
    }

    // 3. Winter ₹1 Course & Razorpay
    if (/\b(winter|1\s*rs|rs\s*1|₹\s*1|one rupee|razorpay|debit card|credit card)\b/.test(low)) {
      return {
        text: `❄️ Our Winter Special Course is just ₹1 (limited winter edition)! You can pay via our Razorpay Checkout page supporting Cards (Visa/Mastercard/RuPay/Amex), Debit Cards, and ALL UPI apps (7005695397@axl).`,
        actions: [
          { label: "💳 Pay ₹1 (Razorpay)", href: "razorpay.html?course=Winter%20Special%20Course&amount=1" },
          { label: "❄️ View Winter Course", view: "courses" }
        ]
      };
    }

    // 3. Live Math Calculator
    const mathRes = tryMath(q);
    if (mathRes) {
      return { text: `🧮 Instant Calculation:\n${mathRes}`, actions: [{ label: "📈 Open Function Grapher", view: "labs", labId: "grapher" }] };
    }

    // 4. Live Unit Converter
    const unitRes = tryUnit(q);
    if (unitRes) {
      return { text: `📏 Instant Conversion:\n${unitRes}`, actions: [{ label: "📐 Full Unit Converter", view: "reference" }] };
    }

    // 5. World Atlas Countries (36 nations!)
    const countries = window.AtlasUltimate2?.COUNTRIES || [];
    const cHit = countries.find(c => low.includes(c[0].toLowerCase()) || low.includes(c[1].toLowerCase()));
    if (cHit) {
      return {
        text: `${cHit[3]} ${cHit[0]} — Capital: ${cHit[1]}\nContinent: ${cHit[2]} • Population: ${cHit[4]}\n\n${cHit[5]}`,
        actions: [{ label: "🗺️ Open World Atlas Lab", view: "labs", labId: "worldatlas" }]
      };
    }

    // 6. Standard local knowledge search (all 20 subjects, 142 lessons, 118 elements, formulas, glossary)
    return origAnswer(q);
  };

  // Enhance the Ask Kaaji chat panel with live Wikipedia lookup fallback for ANY unknown topic!
  function hookOnlineWiki() {
    const msgs = document.getElementById("kdMsgs");
    const inp = document.getElementById("kdInput");
    if (!msgs || !inp || inp.__wikiHooked) return;
    inp.__wikiHooked = true;

    const mo = new MutationObserver(() => {
      const last = msgs.lastElementChild;
      if (!last || !last.classList.contains("bot") || last.__checked) return;
      last.__checked = true;
      if (last.textContent.includes("I don't have an exact prewritten note")) {
        const users = msgs.querySelectorAll(".kd-msg.user");
        const query = users[users.length - 1]?.textContent?.trim();
        if (!query || query.length < 2) return;
        const cleanTopic = query
          .replace(/^(who is|who was|what is|what are|tell me about|explain|define|about)\s+/i, "")
          .replace(/[?!.]+$/g, "")
          .trim();
        if (!cleanTopic) return;
        const status = document.createElement("div");
        status.style.cssText = "font-size:11px; color:#67e8f9; margin-top:6px";
        status.textContent = "🌐 Searching global encyclopedia…";
        last.appendChild(status);

        fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanTopic.replace(/\s+/g, "_"))}`)
          .then(r => r.ok ? r.json() : null)
          .then(data => {
            if (data && data.extract) {
              status.remove();
              const info = document.createElement("div");
              info.style.cssText = "margin-top:8px; padding-top:8px; border-top:1px solid rgba(148,163,184,0.22); font-size:12.6px; color:#e2e8f0";
              info.textContent = `🌍 ${data.title}: ${data.extract}`;
              last.insertBefore(info, last.querySelector(".kd-act-row"));
              msgs.scrollTop = msgs.scrollHeight;
            } else {
              status.textContent = "💡 Try phrasing just the topic name (or click Generate 3D Video above)!";
            }
          })
          .catch(() => {
            status.textContent = "📴 Offline mode — click Generate 3D Video above to learn this topic!";
          });
      }
    });
    mo.observe(msgs, { childList: true });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(hookOnlineWiki, 600);
  });
})();
