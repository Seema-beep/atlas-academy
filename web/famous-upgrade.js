/* =====================================================================
   ATLAS ACADEMY — World-Class Famous Edition Upgrade
   Adds:
   1. Top Gradient Reading / Scroll Progress Rail
   2. One-Tap Viral Share Modal (WhatsApp, X, Telegram, LinkedIn, Copy Link)
   3. Shareable 1200×630 Social Trophy Card PNG Generator (for Status/Stories!)
   4. PWA "Install App" button (via beforeinstallprompt)
   5. Fullscreen Zen Mode toggle & Keyboard Shortcuts Guide (`?` key)
   6. Flagship Showcase Carousel + Platform Impact Ticker on Home Hub
   7. Confetti Celebration burst helper (`window.AtlasFamous.celebrate()`)
   ===================================================================== */

(() => {
  let deferredInstall = null;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function getStats() {
    const subs = window.ATLAS_SUBJECTS || [];
    const lessons = subs.reduce((a, s) => a + (s.lessons?.length || 0), 0) || 158;
    const labs = window.AtlasLabs?.LAB_CATALOG?.length || 22;
    const quizzes = (window.ATLAS_QUIZZES || []).length || 231;
    const cards = (window.ATLAS_FLASHCARDS || []).length || 172;
    const elements = (window.ATLAS_ELEMENTS || []).length || 118;
    const paidCourses = (window.ATLAS_WINTER_COURSE ? 1 : 0) + (window.ATLAS_RUPEE49_COURSES || []).length + (window.ATLAS_PAID_COURSES || []).length + (window.ATLAS_OLYMPIAD_PACK ? 1 : 0);
    return { subjects: subs.length || 24, lessons, labs, videos: lessons + 6, quizzes, cards, elements, paidCourses: paidCourses || 16 };
  }

  function getShareUrl() {
    if (location.protocol.startsWith("http") && !/localhost|127\.0\.0\.1/i.test(location.hostname)) {
      const cleanPath = location.pathname.replace(/index\.html$/i, "");
      return location.origin + (cleanPath.endsWith("/") ? cleanPath : cleanPath + "/");
    }
    return location.href;
  }

  function getShareText() {
    const st = getStats();
    const s = window.__ATLAS_GET_STATE ? window.__ATLAS_GET_STATE() : null;
    const namePart = s?.studentName ? `${s.studentName} is learning on ` : "Check out ";
    return `${namePart}Atlas Academy! 🚀 ${st.subjects} Subjects • ${st.lessons} Interactive Lessons • ${st.labs} Virtual Labs • ${st.videos} Animated 3D AI Videos with Kaaji • ${st.paidCourses} Paid Courses starting at ₹1! "Education should be a right, not a luxury."`;
  }

  /* ---------------- 1. CONFETTI BURST ---------------- */
  function celebrate(count = 75) {
    let canvas = document.getElementById("atlasConfettiCanvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.id = "atlasConfettiCanvas";
      canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:999;";
      document.body.appendChild(canvas);
    }
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#fde047", "#38bdf8", "#6366f1", "#34d399", "#f472b6", "#fb923c", "#ffffff"];
    const pieces = Array.from({ length: count }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * 0.28 + (Math.random() - 0.5) * 80,
      vx: (Math.random() - 0.5) * 14,
      vy: -6 - Math.random() * 10,
      r: 4 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      c: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      pieces.forEach(p => {
        p.vy += 0.28; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.011;
        if (p.life > 0 && p.y < canvas.height + 30) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.c;
          ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
          ctx.restore();
        }
      });
      if (alive > 0) requestAnimationFrame(tick);
      else canvas.remove();
    };
    tick();
  }

  /* ---------------- 2. SHAREABLE 1200x630 PROGRESS TROPHY CARD ---------------- */
  function generateShareCardCanvas() {
    const s = window.__ATLAS_GET_STATE ? window.__ATLAS_GET_STATE() : {};
    const st = getStats();
    const name = (s.studentName || "Atlas Scholar").trim();
    const xp = s.xp || 0;
    const streak = s.streak || 1;
    const done = (s.completedLessons || []).length;
    const acc = s.questionsAnswered > 0 ? Math.round((s.questionsCorrect / s.questionsAnswered) * 100) : 0;

    const c = document.createElement("canvas");
    c.width = 1200; c.height = 630;
    const ctx = c.getContext("2d");

    // Rich cosmic background
    const bg = ctx.createLinearGradient(0, 0, 1200, 630);
    bg.addColorStop(0, "#0b1020");
    bg.addColorStop(0.5, "#1e1b4b");
    bg.addColorStop(1, "#0c4a6e");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 1200, 630);

    // Decorative glow orbs
    const g1 = ctx.createRadialGradient(220, 120, 20, 220, 120, 320);
    g1.addColorStop(0, "rgba(250,204,21,0.22)"); g1.addColorStop(1, "transparent");
    ctx.fillStyle = g1; ctx.fillRect(0, 0, 1200, 630);

    const g2 = ctx.createRadialGradient(980, 480, 20, 980, 480, 360);
    g2.addColorStop(0, "rgba(56,189,248,0.26)"); g2.addColorStop(1, "transparent");
    ctx.fillStyle = g2; ctx.fillRect(0, 0, 1200, 630);

    // Gold inner frame
    ctx.strokeStyle = "rgba(253,224,71,0.55)"; ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, 1144, 574);
    ctx.strokeStyle = "rgba(103,232,249,0.28)"; ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, 1116, 546);

    // Header
    ctx.fillStyle = "#fde047"; ctx.font = "800 22px 'Segoe UI', sans-serif";
    ctx.fillText("ATLAS ACADEMY  •  OFFICIAL LEARNER CARD", 80, 108);

    ctx.fillStyle = "#ffffff"; ctx.font = "900 58px 'Segoe UI', sans-serif";
    ctx.fillText(name.slice(0, 24), 80, 190);

    ctx.fillStyle = "#67e8f9"; ctx.font = "700 26px 'Segoe UI', sans-serif";
    ctx.fillText(`“Education should be a right, not a luxury.”`, 80, 242);

    // 4 KPI Cards
    const kpis = [
      { lbl: "TOTAL XP", val: xp.toLocaleString(), col: "#fde047" },
      { lbl: "STREAK", val: `${streak} Days`, col: "#fb923c" },
      { lbl: "LESSONS", val: `${done}/${st.lessons}`, col: "#34d399" },
      { lbl: "QUIZ ACC", val: `${acc}%`, col: "#38bdf8" }
    ];
    kpis.forEach((k, i) => {
      const x = 80 + i * 265;
      ctx.fillStyle = "rgba(15,23,42,0.75)";
      ctx.fillRect(x, 310, 240, 150);
      ctx.strokeStyle = k.col; ctx.lineWidth = 2.5;
      ctx.strokeRect(x, 310, 240, 150);
      ctx.fillStyle = k.col; ctx.font = "900 44px 'Segoe UI', sans-serif";
      ctx.fillText(k.val, x + 22, 392);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "800 17px 'Segoe UI', sans-serif";
      ctx.fillText(k.lbl, x + 22, 430);
    });

    // Footer
    ctx.fillStyle = "#e2e8f0"; ctx.font = "700 20px 'Segoe UI', sans-serif";
    ctx.fillText(`${st.subjects} Subjects  •  ${st.labs} Virtual Labs  •  ${st.videos} Animated 3D Videos  •  ${st.paidCourses} Paid Courses (from ₹1)`, 80, 524);
    ctx.fillStyle = "#94a3b8"; ctx.font = "600 18px 'Segoe UI', sans-serif";
    ctx.fillText("Director: Manvik Talukdar  •  World of Manvik Management Company & Co.  •  worldofmanvik.management@gmail.com", 80, 558);

    return c;
  }

  /* ---------------- 3. SHARE & TROPHY MODAL ---------------- */
  function openShareModal() {
    document.getElementById("atlasShareModal")?.remove();
    const url = getShareUrl();
    const text = getShareText();
    const encText = encodeURIComponent(text);
    const encUrl = encodeURIComponent(url);

    const wrap = document.createElement("div");
    wrap.id = "atlasShareModal";
    wrap.className = "modal-backdrop";
    wrap.innerHTML = `
      <div class="info-modal" style="max-width:660px">
        <div class="info-modal-head">
          <h3>🌍 Share Atlas Academy &amp; Make It Famous!</h3>
          <button class="icon-btn" id="closeShareModal">✕</button>
        </div>
        <div class="info-modal-body">
          <p class="muted" style="margin-top:0;font-size:13.5px">Invite friends, classmates, and parents — or download your personal <strong>Atlas Trophy Card (PNG)</strong> to post on WhatsApp Status &amp; Instagram Stories!</p>
          <div id="shareCardPreviewHost" style="border-radius:14px;overflow:hidden;border:1px solid var(--border-strong);margin-bottom:14px"></div>
          <div class="row mb-2" style="gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary" id="dlShareCardBtn">⬇ Download Trophy Card (PNG)</button>
            <button class="btn" id="copyShareMsgBtn">📋 Copy Share Message</button>
            <button class="btn" id="confettiShareBtn">🎉 Celebrate!</button>
          </div>
          <div class="famous-share-grid">
            <a class="famous-soc wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(text + "\n" + url)}">💬 WhatsApp</a>
            <a class="famous-soc x" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${encText}&url=${encUrl}">𝕏 Post on X</a>
            <a class="famous-soc tg" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encUrl}&text=${encText}">✈ Telegram</a>
            <a class="famous-soc li" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}">in LinkedIn</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const cardCanvas = generateShareCardCanvas();
    cardCanvas.style.cssText = "width:100%;height:auto;display:block;";
    wrap.querySelector("#shareCardPreviewHost").appendChild(cardCanvas);

    wrap.querySelector("#closeShareModal").addEventListener("click", () => wrap.remove());
    wrap.addEventListener("click", e => { if (e.target === wrap) wrap.remove(); });
    wrap.querySelector("#dlShareCardBtn").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = cardCanvas.toDataURL("image/png");
      a.download = "Atlas_Academy_Trophy_Card.png";
      a.click();
      celebrate(55);
    });
    wrap.querySelector("#confettiShareBtn").addEventListener("click", () => celebrate(90));
    wrap.querySelector("#copyShareMsgBtn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        const b = wrap.querySelector("#copyShareMsgBtn");
        b.textContent = "✅ Copied!";
        setTimeout(() => { b.textContent = "📋 Copy Share Message"; }, 2000);
      } catch (_) {}
    });
  }

  /* ---------------- 4. KEYBOARD SHORTCUTS GUIDE (`?`) ---------------- */
  function openShortcutsModal() {
    document.getElementById("atlasShortcutsModal")?.remove();
    const wrap = document.createElement("div");
    wrap.id = "atlasShortcutsModal";
    wrap.className = "modal-backdrop";
    wrap.innerHTML = `
      <div class="info-modal" style="max-width:480px">
        <div class="info-modal-head">
          <h3>⌨ Keyboard Shortcuts</h3>
          <button class="icon-btn" id="closeScModal">✕</button>
        </div>
        <div class="info-modal-body">
          <div class="sc-grid">
            <div><kbd>Ctrl + K</kbd></div><div>Quick Search across lessons, labs &amp; elements</div>
            <div><kbd>?</kbd></div><div>Open this shortcuts guide</div>
            <div><kbd>Space</kbd></div><div>Flip active flashcard</div>
            <div><kbd>1 – 4</kbd></div><div>Rate flashcard (Again / Hard / Good / Easy)</div>
            <div><kbd>A–L</kbd></div><div>Play Piano Studio notes</div>
            <div><kbd>Ctrl + Enter</kbd></div><div>Run HTML/JS in Visual Code Playground</div>
            <div><kbd>Esc</kbd></div><div>Close open modal / search</div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    wrap.querySelector("#closeScModal").addEventListener("click", () => wrap.remove());
    wrap.addEventListener("click", e => { if (e.target === wrap) wrap.remove(); });
  }

  /* ---------------- 5. SCROLL PROGRESS RAIL ---------------- */
  function mountScrollRail() {
    if (document.getElementById("atlasScrollRail")) return;
    const rail = document.createElement("div");
    rail.id = "atlasScrollRail";
    rail.className = "atlas-scroll-rail";
    document.body.appendChild(rail);
    const content = document.getElementById("content");
    if (content) {
      content.addEventListener("scroll", () => {
        const max = Math.max(1, content.scrollHeight - content.clientHeight);
        rail.style.width = `${Math.min(100, (content.scrollTop / max) * 100)}%`;
      }, { passive: true });
    }
  }

  /* ---------------- 6. TOPBAR SHARE, ZEN & INSTALL BUTTONS ---------------- */
  function mountTopbarActions() {
    const bar = document.querySelector(".topbar-right");
    if (!bar || document.getElementById("famousShareBtn")) return;

    const shareBtn = document.createElement("button");
    shareBtn.id = "famousShareBtn";
    shareBtn.className = "pill-btn famous-share-btn";
    shareBtn.title = "Share Atlas Academy & download your Trophy Card!";
    shareBtn.innerHTML = `<span>🚀</span> <span class="famous-btn-txt">Share</span>`;
    shareBtn.addEventListener("click", openShareModal);
    bar.prepend(shareBtn);

    const zenBtn = document.createElement("button");
    zenBtn.id = "famousZenBtn";
    zenBtn.className = "pill-btn";
    zenBtn.title = "Toggle Fullscreen Zen Focus Mode";
    zenBtn.innerHTML = `<span>⛶</span>`;
    zenBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });
    bar.prepend(zenBtn);

    window.addEventListener("beforeinstallprompt", e => {
      e.preventDefault();
      deferredInstall = e;
      if (document.getElementById("famousInstallBtn")) return;
      const inst = document.createElement("button");
      inst.id = "famousInstallBtn";
      inst.className = "pill-btn famous-install-btn";
      inst.title = "Install Atlas Academy as an App!";
      inst.innerHTML = `<span>📲</span> <span class="famous-btn-txt">Install App</span>`;
      inst.addEventListener("click", async () => {
        if (!deferredInstall) return;
        deferredInstall.prompt();
        const choice = await deferredInstall.userChoice;
        if (choice?.outcome === "accepted") celebrate(80);
        deferredInstall = null;
        inst.remove();
      });
      bar.prepend(inst);
    });
  }

  /* ---------------- 7. WORLD-CLASS HOME HUB SHOWCASE ---------------- */
  function getSpotlights() {
    const st = getStats();
    return [
      { badge: "❄️ LIMITED WINTER EDITION", title: "Winter Special Course — Only ₹1", desc: "9 full modules, 2 free previews, animated Kaaji videos & Razorpay (Cards, Debit Cards & ALL UPI).", cta: "Claim for ₹1 →", view: "courses", grad: "linear-gradient(125deg,#0c4a6e,#1e1b4b,#312e81)" },
      { badge: "💎 16 PAID COURSES OPEN", title: "8 × ₹49 Packs + 6 Pro Masterclasses + Olympiad", desc: "Every paid course includes 2 FREE preview modules, animated 3D videos, instant auto-unlock & Gmail E-Receipt!", cta: "Explore Courses →", view: "courses", grad: "linear-gradient(125deg,#312e81,#0f172a,#065f46)" },
      { badge: "👑 DIRECTOR'S DESK", title: "Meet Manvik Talukdar — Founder & Creator", desc: "OGO Math Rank 1 (27/30) • Guru Abacus State Winner 2024 • World of Manvik & The ManvikVerse.", cta: "Open Director's Page →", view: "director", grad: "linear-gradient(125deg,#422006,#1e1b4b,#0f172a)" },
      { badge: "🎬 ANIMATED 3D STUDIO", title: `${st.videos} Animated 3D Videos with Kaaji`, desc: "Topic-matched 60 fps 3D animations, kinetic titles, auto-next, fullscreen & friendly voice narration!", cta: "Watch Videos →", view: "videos", grad: "linear-gradient(125deg,#3b0764,#1e1b4b,#0c4a6e)" },
      { badge: "📗 NCERT CLASS 6–10 HUB", title: "10 Official NCERT Courses • 127 Chapter Videos", desc: "Exact ncert.nic.in syllabus for Classes 6–10 (Ganita Prakash, Curiosity & Rationalized Maths/Science)!", cta: "Open NCERT Hub →", view: "ncert", grad: "linear-gradient(125deg,#064e3b,#0e7490,#1e1b4b)" },
      { badge: "🏛️ WORLD WONDERS 3D", title: `Explore ${st.labs} Virtual Labs & 20 3D Monuments`, desc: "Taj Mahal, Qutub Minar, Hawa Mahal, Statue of Unity, Gateway of India, Eiffel Tower, Golden Gate, Stonehenge, Petra & more!", cta: "Open Labs Hub →", view: "labs", grad: "linear-gradient(125deg,#064e3b,#0f172a,#1e1b4b)" }
    ];
  }

  let spotTimer = null;
  function injectDashboardShowcase() {
    const content = document.getElementById("content");
    if (!content) return;
    const hero = content.querySelector(".hero-banner");
    if (!hero || content.querySelector(".famous-showcase-wrap")) return;

    const st = getStats();
    const SPOTLIGHTS = getSpotlights();
    const wrap = document.createElement("div");
    wrap.className = "famous-showcase-wrap";
    wrap.innerHTML = `
      <div class="famous-ticker">
        <div class="famous-tick-track">
          <span>🌐 ${st.subjects} Complete Subjects</span>
          <span>📘 ${st.lessons} Interactive Lessons</span>
          <span>🧪 ${st.labs} Live Virtual Labs</span>
          <span>🎬 ${st.videos} Animated 3D Videos</span>
          <span>💎 ${st.paidCourses} Paid Courses (from ₹1)</span>
          <span>⚛ ${st.elements} Periodic Elements</span>
          <span>⚡ ${st.quizzes} Curated Quizzes</span>
          <span>🗂 ${st.cards} Smart Flashcards</span>
          <span>🏆 ₹699 Olympiad Pack Open</span>
          <span>🔐 Live Firebase OTP Login</span>
          <span>🌐 ${st.subjects} Complete Subjects</span>
          <span>📘 ${st.lessons} Interactive Lessons</span>
          <span>🧪 ${st.labs} Live Virtual Labs</span>
          <span>🎬 ${st.videos} Animated 3D Videos</span>
        </div>
      </div>

      <div class="famous-spotlight" id="famousSpotlight">
        <div class="fs-copy">
          <div class="fs-badge" id="fsBadge">${SPOTLIGHTS[0].badge}</div>
          <div class="fs-title" id="fsTitle">${SPOTLIGHTS[0].title}</div>
          <div class="fs-desc" id="fsDesc">${SPOTLIGHTS[0].desc}</div>
        </div>
        <div class="fs-actions">
          <button class="btn btn-primary" id="fsGoBtn">${SPOTLIGHTS[0].cta}</button>
          <button class="btn btn-light" id="fsShareBtn">🏆 My Trophy Card</button>
        </div>
        <div class="fs-dots" id="fsDots">
          ${SPOTLIGHTS.map((_, i) => `<button class="fs-dot ${i === 0 ? "active" : ""}" data-sdot="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}
        </div>
      </div>
    `;
    hero.insertAdjacentElement("afterend", wrap);

    let idx = 0;
    const paint = (i) => {
      idx = i;
      const sp = SPOTLIGHTS[idx];
      const box = wrap.querySelector("#famousSpotlight");
      if (!box) return;
      box.style.background = sp.grad;
      wrap.querySelector("#fsBadge").textContent = sp.badge;
      wrap.querySelector("#fsTitle").textContent = sp.title;
      wrap.querySelector("#fsDesc").textContent = sp.desc;
      wrap.querySelector("#fsGoBtn").textContent = sp.cta;
      wrap.querySelectorAll(".fs-dot").forEach((d, j) => d.classList.toggle("active", j === idx));
    };
    paint(0);

    wrap.querySelector("#fsGoBtn").addEventListener("click", () => {
      window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: SPOTLIGHTS[idx].view } }));
    });
    wrap.querySelector("#fsShareBtn").addEventListener("click", openShareModal);
    wrap.querySelectorAll(".fs-dot").forEach(d => d.addEventListener("click", () => paint(parseInt(d.dataset.sdot, 10))));

    if (spotTimer) clearInterval(spotTimer);
    spotTimer = setInterval(() => {
      if (!wrap.isConnected) { clearInterval(spotTimer); return; }
      paint((idx + 1) % SPOTLIGHTS.length);
    }, 5200);
  }

  function boot() {
    mountScrollRail();
    mountTopbarActions();

    // Watch #content mutations so Home Hub showcase injects smoothly whenever navigated back
    const content = document.getElementById("content");
    if (content) {
      injectDashboardShowcase();
      const mo = new MutationObserver(() => injectDashboardShowcase());
      mo.observe(content, { childList: true });
    }

    window.addEventListener("keydown", e => {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key === "?") openShortcutsModal();
    });
  }

  window.AtlasFamous = { celebrate, openShareModal, openShortcutsModal, generateShareCardCanvas };
  document.addEventListener("DOMContentLoaded", boot);
})();
