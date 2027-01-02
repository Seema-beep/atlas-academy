/* =====================================================================
   ATLAS ACADEMY — Brand Ambassador Page (Tejash Bhuyan)
   U-8 Skating Champion • 3× Assam Gold • National Silver 2026 • Team India
   Ready for Jakarta International Skating Challenge!
   ===================================================================== */

window.AtlasAmbassador = (() => {
  const CHEER_KEY = "atlas_tejash_cheers_v1";
  let rafId = null;

  const MILESTONES = [
    {
      icon: "🥇",
      badge: "3× GOLD MEDALIST",
      accent: "#facc15",
      title: "3 Gold Medals — Assam Skating Competitions",
      detail: "Dominated the track with fearless speed, clean cornering, and unstoppable determination — winning three gold medals across Assam Skating Competitions."
    },
    {
      icon: "🥈",
      badge: "NATIONAL SILVER • 2026",
      accent: "#cbd5e1",
      title: "Silver Medal — 26th National Speed Skating Championship 2026",
      detail: "Raced against India's fastest young skaters on the national stage and proudly brought home the Silver medal at the 26th National Speed Skating Championship 2026!"
    },
    {
      icon: "🇮🇳",
      badge: "TEAM INDIA",
      accent: "#38bdf8",
      title: "Selected for the Indian Skating Team",
      detail: "Earned his place wearing the tricolour — officially selected to represent India at the international level as a proud U-8 speed skating champion."
    },
    {
      icon: "✈️",
      badge: "JAKARTA • INTERNATIONAL",
      accent: "#34d399",
      title: "Road to Jakarta — First International Skating Challenge",
      detail: "All eyes on Jakarta! Tejash is now geared up and ready to compete in his very first international skating challenge, carrying the pride of Assam & India."
    }
  ];

  function stop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
  }

  function getCheers() {
    try { return Math.max(108, parseInt(localStorage.getItem(CHEER_KEY) || "108", 10) || 108); } catch (_) { return 108; }
  }

  function render(container, { onNavigate, toast } = {}) {
    stop();
    let cheers = getCheers();

    container.innerHTML = `
      <div style="max-width:1080px;margin:0 auto;display:flex;flex-direction:column;gap:20px;padding-bottom:36px">
        <!-- SPEED-TRACK HERO -->
        <section style="position:relative;overflow:hidden;border-radius:24px;padding:34px;background:linear-gradient(125deg,#091224 0%,#0c4a6e 48%,#1e1b4b 82%,#422006 100%);border:2px solid rgba(250,204,21,0.52);box-shadow:0 24px 56px rgba(0,0,0,0.42);color:#f8fafc">
          <canvas id="tbHeroCanvas" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0.65"></canvas>
          <div style="position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:26px;align-items:center;justify-content:space-between">
            <div style="flex:1 1 320px;min-width:0">
              <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:12px">
                <span class="chip warn" style="font-weight:900">🛼 OFFICIAL BRAND AMBASSADOR</span>
                <span class="chip" style="background:rgba(56,189,248,0.2);border-color:#38bdf8;color:#e0f2fe">🇮🇳 INDIAN SKATING TEAM</span>
                <span class="chip success">✈️ JAKARTA BOUND</span>
              </div>
              <h1 style="margin:0 0 8px;font-size:clamp(30px,4.5vw,48px);font-weight:950;line-height:1.08;letter-spacing:-0.02em">
                Tejash Bhuyan
              </h1>
              <div style="font-size:17px;font-weight:800;color:#fde047;margin-bottom:12px">
                U-8 Skating Champion &bull; Brand Ambassador of Atlas Academy
              </div>
              <p style="margin:0 0 18px;font-size:14.5px;color:#e2e8f0;max-width:620px;line-height:1.65">
                Winner of <strong>3 Gold Medals in Assam Skating Competitions</strong>, <strong>Silver Medalist at the 26th National Speed Skating Championship 2026</strong>, and proud member of the <strong>Indian Skating Team</strong> heading to <strong>Jakarta</strong> for his first international skating challenge!
              </p>
              <div class="row" style="gap:10px;flex-wrap:wrap">
                <button class="btn btn-primary" id="tbCheerBtn" style="background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;font-weight:900">
                  🎉 Cheer for Jakarta! (<span id="tbCheerCnt">${cheers}</span>)
                </button>
                <button class="btn btn-light" id="tbCopyBioBtn">📋 Copy Ambassador Bio</button>
                <button class="btn btn-light" id="tbPrintBtn">🖨 Print Profile</button>
              </div>
            </div>

            <!-- TEJASH BHUYAN OFFICIAL ACTION PHOTO -->
            <div style="display:grid;place-items:center;flex:0 0 auto;margin:0 auto">
              <div style="width:236px;border-radius:22px;background:linear-gradient(145deg,#fde047 0%,#f59e0b 40%,#38bdf8 75%,#34d399 100%);padding:4px;box-shadow:0 16px 44px rgba(0,0,0,0.5),0 0 36px rgba(250,204,21,0.38)">
                <div style="position:relative;border-radius:18px;overflow:hidden;background:#091224">
                  <img src="./assets/tejash-bhuyan.jpg?v=73" alt="Tejash Bhuyan competing in speed skating representing Assam" style="display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;object-position:center top" />
                  <div style="position:absolute;left:0;right:0;bottom:0;padding:22px 12px 10px;background:linear-gradient(180deg,rgba(9,18,36,0) 0%,rgba(9,18,36,0.92) 72%);text-align:center">
                    <div style="font-size:11px;font-weight:950;letter-spacing:0.1em;color:#fde047">U-8 SKATING CHAMPION</div>
                    <div style="font-size:10px;font-weight:800;color:#67e8f9;margin-top:2px">ASSAM • TEAM INDIA 🇮🇳</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 3-STRIPE INDIAN TRICOLOR PRIDE BAR -->
        <div style="height:6px;border-radius:99px;background:linear-gradient(90deg,#ff9933 0%,#ff9933 33.3%,#ffffff 33.3%,#ffffff 66.6%,#138808 66.6%,#138808 100%);box-shadow:0 2px 10px rgba(0,0,0,0.3)"></div>

        <!-- ACHIEVEMENT CARDS -->
        <section>
          <div class="row-between mb-2">
            <div>
              <div style="font-size:11px;font-weight:900;letter-spacing:0.12em;color:var(--accent)">CHAMPIONSHIP JOURNEY</div>
              <h2 style="margin:2px 0 0">Medals, Honours &amp; Road to Jakarta</h2>
            </div>
            <span class="chip warn">🥇 3 Gold • 🥈 1 National Silver</span>
          </div>
          <div class="grid-2" style="gap:14px">
            ${MILESTONES.map(m => `
              <div class="card" style="border-color:${m.accent}66;background:linear-gradient(155deg,var(--bg-card),rgba(15,23,42,0.5))">
                <div class="row-between mb-1">
                  <span style="font-size:32px">${m.icon}</span>
                  <span class="chip" style="background:${m.accent}22;border-color:${m.accent};color:${m.accent};font-weight:900">${m.badge}</span>
                </div>
                <h3 style="margin:6px 0 6px">${m.title}</h3>
                <p class="muted" style="font-size:13.2px;margin:0;line-height:1.58">${m.detail}</p>
              </div>
            `).join("")}
          </div>
        </section>

        <!-- CHAMPION HIGHLIGHTS STRIP -->
        <section class="grid-4" style="gap:12px">
          <div class="card" style="text-align:center;border-color:rgba(250,204,21,0.45)"><div style="font-size:30px;font-weight:950;color:#fde047">3</div><div class="muted" style="font-size:11.5px;font-weight:800">ASSAM GOLD MEDALS</div></div>
          <div class="card" style="text-align:center;border-color:rgba(203,213,225,0.45)"><div style="font-size:30px;font-weight:950;color:#e2e8f0">1</div><div class="muted" style="font-size:11.5px;font-weight:800">NATIONAL SILVER 2026</div></div>
          <div class="card" style="text-align:center;border-color:rgba(56,189,248,0.45)"><div style="font-size:30px;font-weight:950;color:#38bdf8">U-8</div><div class="muted" style="font-size:11.5px;font-weight:800">INDIAN SKATING TEAM</div></div>
          <div class="card" style="text-align:center;border-color:rgba(52,211,153,0.45)"><div style="font-size:24px;font-weight:950;color:#34d399">JAKARTA</div><div class="muted" style="font-size:11.5px;font-weight:800">1ST INT'L CHALLENGE</div></div>
        </section>

        <!-- MESSAGE ON BEHALF OF TEJASH BHUYAN + CALLIGRAPHIC E-SIGNATURE -->
        <section class="card" style="padding:30px 32px;background:linear-gradient(145deg,var(--bg-card),rgba(12,74,110,0.22));border:1.5px solid rgba(56,189,248,0.42)">
          <div class="chip primary mb-2">💬 MESSAGE FROM OUR BRAND AMBASSADOR</div>
          <h2 style="margin:4px 0 14px;font-size:24px">“Skate Fast, Dream Big, and Never Stop Learning!”</h2>
          <div style="font-size:14.8px;line-height:1.78;color:var(--text);display:flex;flex-direction:column;gap:12px">
            <p style="margin:0">Hello everyone!</p>
            <p style="margin:0">I am so proud and excited to be the <strong>Brand Ambassador of Atlas Academy</strong>! On the skating track, every race starts with practice, focus, courage, and believing in yourself — and I think learning is just the same.</p>
            <p style="margin:0">After winning <strong>3 gold medals in Assam Skating Competitions</strong> and earning the <strong>Silver Medal at the 26th National Speed Skating Championship 2026</strong>, being selected for the <strong>Indian Skating Team</strong> is a dream come true for me. Now I am getting ready to travel to <strong>Jakarta</strong> for my very first international skating challenge, and I promise to give my very best for Assam and for India!</p>
            <p style="margin:0">Whether you love sports, science, maths, coding, or drawing — keep practicing every single day, stay curious, and enjoy learning on <strong>Atlas Academy</strong>. Let us chase our biggest dreams together!</p>
          </div>

          <!-- OFFICIAL E-SIGNATURE BLOCK & VERIFIED SEAL -->
          <div style="margin-top:26px;padding-top:20px;border-top:1px solid var(--border-strong);display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px">
            <div>
              <div style="font-size:10.5px;font-weight:800;letter-spacing:0.12em;color:var(--text-dim);margin-bottom:4px">OFFICIAL E-SIGNATURE</div>
              <!-- Bespoke Calligraphic SVG E-Signature -->
              <svg viewBox="0 0 360 88" width="290" height="72" xmlns="http://www.w3.org/2000/svg" aria-label="E-Signature of Tejash Bhuyan" style="display:block">
                <defs>
                  <linearGradient id="tbSigGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#fde047"/>
                    <stop offset="55%" stop-color="#38bdf8"/>
                    <stop offset="100%" stop-color="#34d399"/>
                  </linearGradient>
                </defs>
                <text x="8" y="54" fill="url(#tbSigGrad)" style="font-family:'Brush Script MT','Segoe Script','Lucida Handwriting',cursive;font-size:46px;font-style:italic;font-weight:700;letter-spacing:0.5px">Tejash Bhuyan</text>
                <path d="M12 66 Q110 56 218 68 T338 58" stroke="url(#tbSigGrad)" stroke-width="2.6" fill="none" stroke-linecap="round"/>
                <circle cx="342" cy="57" r="3" fill="#fde047"/>
              </svg>
              <div style="font-size:18px;font-weight:900;color:var(--text);margin-top:2px">Tejash Bhuyan</div>
              <div style="font-size:13.5px;font-weight:750;color:#fde047">Brand Ambassador of Atlas Academy</div>
            </div>

            <!-- Gold Verified Ambassador Seal -->
            <div style="padding:14px 20px;border-radius:16px;border:2px dashed rgba(250,204,21,0.65);background:rgba(250,204,21,0.08);text-align:center;min-width:190px">
              <div style="font-size:22px">🏅</div>
              <div style="font-size:10.5px;font-weight:900;letter-spacing:0.12em;color:#fde047">VERIFIED AMBASSADOR</div>
              <div style="font-size:12px;font-weight:700;color:var(--text);margin-top:2px">Atlas Academy &bull; 2026–27</div>
            </div>
          </div>
        </section>

        <!-- QUICK NAV FOOTER -->
        <div class="row" style="gap:10px;flex-wrap:wrap;justify-content:center">
          <button class="btn btn-sm" id="tbGoDirector">👑 Meet Director Manvik Talukdar</button>
          <button class="btn btn-sm btn-primary" id="tbGoCourses">🎓 Explore Atlas Academy Courses →</button>
        </div>
      </div>
    `;

    // Animated speed-track sparkle canvas in hero
    const cv = container.querySelector("#tbHeroCanvas");
    if (cv) {
      const ctx = cv.getContext("2d");
      const resize = () => { cv.width = cv.offsetWidth || 900; cv.height = cv.offsetHeight || 300; };
      resize();
      const streaks = Array.from({ length: 16 }, (_, i) => ({
        x: Math.random() * 900,
        y: (i / 16) * 300 + 10,
        len: 45 + Math.random() * 95,
        spd: 1.6 + Math.random() * 2.8,
        col: i % 3 === 0 ? "rgba(253,224,71,0.35)" : i % 3 === 1 ? "rgba(56,189,248,0.38)" : "rgba(52,211,153,0.3)"
      }));
      const tick = () => {
        if (!cv.isConnected) return;
        ctx.clearRect(0, 0, cv.width, cv.height);
        streaks.forEach(s => {
          s.x += s.spd;
          if (s.x - s.len > cv.width) s.x = -20;
          ctx.strokeStyle = s.col;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(s.x - s.len, s.y); ctx.lineTo(s.x, s.y); ctx.stroke();
        });
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    container.querySelector("#tbCheerBtn")?.addEventListener("click", () => {
      cheers += 1;
      try { localStorage.setItem(CHEER_KEY, String(cheers)); } catch (_) {}
      const el = container.querySelector("#tbCheerCnt");
      if (el) el.textContent = String(cheers);
      window.AtlasFamous?.celebrate?.(85);
      toast?.("Go Tejash! All the best in Jakarta! 🇮🇳🛼", "success");
    });

    container.querySelector("#tbCopyBioBtn")?.addEventListener("click", async () => {
      const bio = `Tejash Bhuyan — U-8 Skating Champion & Brand Ambassador of Atlas Academy.\n• 3 Gold Medals — Assam Skating Competitions\n• Silver Medal — 26th National Speed Skating Championship 2026\n• Selected for the Indian Skating Team\n• Ready to go to Jakarta for his first international skating challenge!\n\nTejash Bhuyan, Brand Ambassador of Atlas Academy`;
      try { await navigator.clipboard.writeText(bio); toast?.("Ambassador bio copied!", "success"); } catch (_) {}
    });

    container.querySelector("#tbPrintBtn")?.addEventListener("click", () => window.print());
    container.querySelector("#tbGoDirector")?.addEventListener("click", () => onNavigate?.("director"));
    container.querySelector("#tbGoCourses")?.addEventListener("click", () => onNavigate?.("courses"));
  }

  return { render, stop };
})();
