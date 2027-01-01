/* =====================================================================
   ATLAS ACADEMY — WORLD-CLASS EDITION
   1. Floating 3D Monument Widget (subtle hover badge + quick opener!)
   2. Lab #14: Interactive 3D World Monuments Explorer (6 rotating 3D models!)
   3. Floating Talking AI Robot ("KAI-9") with blinking eyes, waving arm,
      glowing antenna & lip-sync animated mouth whenever AI Chat talks!
   ===================================================================== */

(() => {
  const MONUMENTS = [
    { id: "taj", name: "Taj Mahal", country: "Agra, India 🇮🇳", year: "1632–1653", color: "#fde047", fact: "White marble Mughal masterpiece engineered with outward-leaning minarets so they fall away from the tomb during earthquakes." },
    { id: "eiffel", name: "Eiffel Tower", country: "Paris, France 🇫🇷", year: "1889", color: "#38bdf8", fact: "330 m wrought-iron lattice tower; expands ~15 cm taller in summer heat due to thermal expansion!" },
    { id: "pyramid", name: "Great Pyramid of Giza", country: "Giza, Egypt 🇪🇬", year: "~2560 BCE", color: "#f59e0b", fact: "Built from ~2.3 million stone blocks aligned with remarkable accuracy to true north." },
    { id: "colosseum", name: "Roman Colosseum", country: "Rome, Italy 🇮🇹", year: "80 CE", color: "#fb7185", fact: "Elliptical amphitheater using Roman arches & concrete to seat 50,000+ spectators efficiently." },
    { id: "burj", name: "Burj Khalifa", country: "Dubai, UAE 🇦🇪", year: "2010", color: "#67e8f9", fact: "World's tallest skyscraper (828 m); its stepped Y-shaped setbacks confuse swirling wind vortices!" },
    { id: "liberty", name: "Statue of Liberty", country: "New York, USA 🇺🇸", year: "1886", color: "#34d399", fact: "Copper skin (~2.4 mm thick) oxidized green into a protective patina atop an iron skeleton by Eiffel." }
  ];

  function draw3DMonument(ctx, W, H, id, t, col) {
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H * 0.56;
    const ry = t * 0.72, rx = 0.28 + Math.sin(t * 0.45) * 0.08;
    const proj = (x, y, z) => {
      const cyr = Math.cos(ry), syr = Math.sin(ry);
      const x1 = x * cyr - z * syr, z1 = x * syr + z * cyr;
      const cxr = Math.cos(rx), sxr = Math.sin(rx);
      const y2 = y * cxr - z1 * sxr, z2 = y * sxr + z1 * cxr;
      const s = 380 / (380 + z2);
      return { x: cx + x1 * s, y: cy + y2 * s, s, z: z2 };
    };
    const seg = (a, b, color = col, lw = 2.2) => {
      const pa = proj(a[0], a[1], a[2]), pb = proj(b[0], b[1], b[2]);
      ctx.strokeStyle = color; ctx.lineWidth = lw;
      ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); ctx.stroke();
    };

    // Subtle floating pedestal ring glow
    ctx.strokeStyle = col + "44"; ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const p = proj(Math.cos(a) * 120, 72, Math.sin(a) * 120);
      if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();

    if (id === "pyramid") {
      const top = [0, -108, 0];
      const base = [[-86, 68, -86], [86, 68, -86], [86, 68, 86], [-86, 68, 86]];
      for (let i = 0; i < 4; i++) {
        seg(base[i], base[(i + 1) % 4], col, 3);
        seg(base[i], top, "#fde047", 2.8);
      }
      // horizontal tiers
      for (let k = 1; k <= 4; k++) {
        const f = k / 5, y = 68 - 176 * f, r = 86 * (1 - f);
        const sq = [[-r, y, -r], [r, y, -r], [r, y, r], [-r, y, r]];
        for (let i = 0; i < 4; i++) seg(sq[i], sq[(i + 1) % 4], col + "88", 1.3);
      }
    } else if (id === "eiffel") {
      const tiers = [{ y: 68, r: 78 }, { y: 12, r: 44 }, { y: -48, r: 22 }, { y: -120, r: 5 }, { y: -148, r: 0 }];
      for (let ti = 0; ti < tiers.length - 1; ti++) {
        const a = tiers[ti], b = tiers[ti + 1];
        const ca = [[-a.r, a.y, -a.r], [a.r, a.y, -a.r], [a.r, a.y, a.r], [-a.r, a.y, a.r]];
        const cb = [[-b.r, b.y, -b.r], [b.r, b.y, -b.r], [b.r, b.y, b.r], [-b.r, b.y, b.r]];
        for (let i = 0; i < 4; i++) {
          seg(ca[i], cb[i], "#38bdf8", 2.6);
          seg(ca[i], ca[(i + 1) % 4], col, 2);
          seg(ca[i], cb[(i + 1) % 4], col + "66", 1.1);
        }
      }
    } else if (id === "taj") {
      // Base platform
      const b1 = [[-96, 68, -96], [96, 68, -96], [96, 68, 96], [-96, 68, 96]];
      const b2 = [[-52, 68, -52], [52, 68, -52], [52, 68, 52], [-52, 68, 52]];
      const t2 = [[-52, -8, -52], [52, -8, -52], [52, -8, 52], [-52, -8, 52]];
      for (let i = 0; i < 4; i++) {
        seg(b1[i], b1[(i + 1) % 4], col, 2);
        seg(b2[i], b2[(i + 1) % 4], "#fff", 2);
        seg(t2[i], t2[(i + 1) % 4], "#fff", 2);
        seg(b2[i], t2[i], "#fde047", 2.4);
        // 4 minarets
        const mx = b1[i][0] * 0.88, mz = b1[i][2] * 0.88;
        seg([mx, 68, mz], [mx, -58, mz], col, 3.2);
        const cap = proj(mx, -66, mz);
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(cap.x, cap.y, 4 * cap.s, 0, Math.PI * 2); ctx.fill();
      }
      // Central glowing marble dome
      for (let lat = 0; lat <= 5; lat++) {
        const phi = (lat / 5) * (Math.PI / 2);
        const rr = Math.cos(phi) * 40, yy = -8 - Math.sin(phi) * 58;
        for (let s = 0; s < 12; s++) {
          const a1 = (s / 12) * Math.PI * 2, a2 = ((s + 1) / 12) * Math.PI * 2;
          seg([Math.cos(a1) * rr, yy, Math.sin(a1) * rr], [Math.cos(a2) * rr, yy, Math.sin(a2) * rr], "#fef08a", 1.8);
        }
      }
      seg([0, -66, 0], [0, -96, 0], "#fde047", 2.5);
    } else if (id === "colosseum") {
      for (let tier = 0; tier < 4; tier++) {
        const y = 68 - tier * 24;
        for (let s = 0; s < 20; s++) {
          const a1 = (s / 20) * Math.PI * 2, a2 = ((s + 1) / 20) * Math.PI * 2;
          const p1 = [Math.cos(a1) * 90, y, Math.sin(a1) * 64];
          const p2 = [Math.cos(a2) * 90, y, Math.sin(a2) * 64];
          seg(p1, p2, col, 2.2);
          if (tier < 3) seg(p1, [p1[0], y - 24, p1[2]], "#fde04788", 1.4);
        }
      }
    } else if (id === "burj") {
      const steps = [[68, 56], [28, 42], [-12, 30], [-52, 20], [-92, 12], [-124, 5], [-156, 0]];
      for (let k = 0; k < steps.length - 1; k++) {
        const [y1, r1] = steps[k], [y2, r2] = steps[k + 1];
        for (let b = 0; b < 3; b++) {
          const ang = (b / 3) * Math.PI * 2 + k * 0.22;
          const p1 = [Math.cos(ang) * r1, y1, Math.sin(ang) * r1];
          const p2 = [Math.cos(ang) * r2, y2, Math.sin(ang) * r2];
          seg(p1, p2, "#67e8f9", 3.2);
          seg([0, y1, 0], p1, col + "88", 1.6);
        }
      }
    } else {
      // Statue of Liberty pedestal + figure + glowing torch
      const ped = [[-38, 68, -38], [38, 68, -38], [38, 68, 38], [-38, 68, 38]];
      const top = [[-26, 2, -26], [26, 2, -26], [26, 2, 26], [-26, 2, 26]];
      for (let i = 0; i < 4; i++) {
        seg(ped[i], ped[(i + 1) % 4], col, 2.4);
        seg(top[i], top[(i + 1) % 4], col, 2.4);
        seg(ped[i], top[i], col, 2.2);
      }
      seg([0, 2, 0], [0, -76, 0], "#34d399", 8);
      seg([0, -52, 0], [28, -110, 0], "#34d399", 4);
      const torch = proj(28, -120, 0);
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(torch.x, torch.y, 10 + Math.sin(t * 7) * 3, 0, Math.PI * 2); ctx.fill();
    }
  }

  /* ---------------- 1. LAB #14: INTERACTIVE 3D WORLD MONUMENTS ---------------- */
  if (window.AtlasLabs) {
    if (!window.AtlasLabs.LAB_CATALOG.some(l => l.id === "monuments")) {
      window.AtlasLabs.LAB_CATALOG.push({
        id: "monuments",
        icon: "🏛️",
        name: "3D World Monuments",
        tag: "Architecture",
        color: "#f472b6",
        desc: "Spin real-time 3D models of the Taj Mahal, Eiffel Tower, Giza Pyramid, Colosseum & more!"
      });
    }

    function renderMonumentsLab(container, opts) {
      let cur = MONUMENTS[0];
      let rafId = null;

      container.innerHTML = `
        <div class="view-header">
          <div>
            <button class="btn btn-sm btn-ghost mb-1" id="labBackBtn">&larr; All Labs</button>
            <h1 class="view-title">🏛️ Floating 3D World Monuments</h1>
            <p class="view-sub">Explore iconic world wonders rendered live in spinning 3D perspective — with history &amp; engineering facts!</p>
          </div>
        </div>
        <div class="lab-grid-layout">
          <div class="card" style="padding:12px">
            <div class="lab-canvas-wrap" style="background:radial-gradient(circle at center,#172554,#050914)">
              <canvas id="monCanvas" width="840" height="460"></canvas>
            </div>
            <div class="quiz-explain mt-2" id="monFact"><strong>${cur.name} (${cur.country}, ${cur.year})</strong> — ${cur.fact}</div>
          </div>
          <div class="card lab-controls">
            <h3>Select Monument</h3>
            <div style="display:flex; flex-direction:column; gap:6px" id="monList">
              ${MONUMENTS.map((m, i) => `<button class="lesson-list-item ${i === 0 ? "active" : ""}" data-mon="${m.id}"><span>🏛️</span><span style="flex:1">${m.name}<div class="muted" style="font-size:11px">${m.country}</div></span></button>`).join("")}
            </div>
          </div>
        </div>
      `;
      const canvas = container.querySelector("#monCanvas");
      const ctx = canvas.getContext("2d");

      container.querySelectorAll("[data-mon]").forEach(btn => btn.addEventListener("click", () => {
        container.querySelectorAll("[data-mon]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        cur = MONUMENTS.find(m => m.id === btn.dataset.mon) || MONUMENTS[0];
        container.querySelector("#monFact").innerHTML = `<strong>${cur.name} (${cur.country}, ${cur.year})</strong> — ${cur.fact}`;
      }));
      container.querySelector("#labBackBtn")?.addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });

      const loop = (now) => {
        draw3DMonument(ctx, canvas.width, canvas.height, cur.id, now * 0.001, cur.color);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
      return () => { if (rafId) cancelAnimationFrame(rafId); };
    }

    const prevMount = window.AtlasLabs.mount;
    const prevStop = window.AtlasLabs.stopActive;
    let monClean = null;
    window.AtlasLabs.stopActive = function () {
      if (typeof monClean === "function") { try { monClean(); } catch (_) {} monClean = null; }
      prevStop();
    };
    window.AtlasLabs.mount = function (labId, container, opts) {
      if (labId === "monuments") {
        window.AtlasLabs.stopActive();
        if (opts?.onXP) opts.onXP(10, "lab:monuments", true);
        monClean = renderMonumentsLab(container, opts);
        return;
      }
      return prevMount(labId, container, opts);
    };
  }

  /* ---------------- 2. FLOATING 3D MONUMENT BADGE (BOTTOM-LEFT!) ---------------- */
  function mountFloatingMonument() {
    if (document.getElementById("floatMonWidget")) return;
    const w = document.createElement("div");
    w.id = "floatMonWidget";
    w.className = "float-mon-widget";
    w.title = "Floating 3D Monument — Click to explore all 6 wonders!";
    w.innerHTML = `<canvas id="fmMiniCanvas" width="110" height="90"></canvas><div class="fm-label" id="fmMiniLabel">Taj Mahal</div>`;
    document.body.appendChild(w);

    const canvas = w.querySelector("#fmMiniCanvas");
    const ctx = canvas.getContext("2d");
    const label = w.querySelector("#fmMiniLabel");
    let mIdx = 0;

    setInterval(() => {
      mIdx = (mIdx + 1) % MONUMENTS.length;
      label.textContent = MONUMENTS[mIdx].name;
    }, 6500);

    const anim = (now) => {
      const m = MONUMENTS[mIdx];
      draw3DMonument(ctx, 110, 90, m.id, now * 0.0011, m.color);
      requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);

    w.addEventListener("click", () => {
      window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "labs", labId: "monuments" } }));
    });
  }

  /* ---------------- 3. TALKING & FLOATING AI ROBOT ("KAI-9") ---------------- */
  function mountTalkingRobot() {
    if (document.getElementById("floatingRobot")) return;
    const robot = document.createElement("div");
    robot.id = "floatingRobot";
    robot.className = "floating-robot hidden";
    robot.innerHTML = `
      <svg viewBox="0 0 120 140" width="108" height="126" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rbBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#6366f1"/>
          </linearGradient>
        </defs>
        <!-- Antenna -->
        <line x1="60" y1="22" x2="60" y2="8" stroke="#94a3b8" stroke-width="3"/>
        <circle cx="60" cy="6" r="5" fill="#fde047" class="rb-ant"/>
        <!-- Hover thruster glow -->
        <ellipse cx="60" cy="128" rx="22" ry="6" fill="rgba(56,189,248,0.45)" class="rb-thruster"/>
        <!-- Body -->
        <rect x="34" y="66" width="52" height="44" rx="14" fill="url(#rbBody)" stroke="#e0f2fe" stroke-width="2"/>
        <circle cx="60" cy="88" r="9" fill="#0f172a" stroke="#67e8f9" stroke-width="2"/>
        <circle cx="60" cy="88" r="4" fill="#22d3ee"/>
        <!-- Arms -->
        <rect x="18" y="72" width="12" height="28" rx="6" fill="#6366f1" stroke="#e0f2fe" stroke-width="1.5" class="rb-arm-l"/>
        <rect x="90" y="72" width="12" height="28" rx="6" fill="#6366f1" stroke="#e0f2fe" stroke-width="1.5" class="rb-arm-r"/>
        <!-- Head -->
        <rect x="26" y="22" width="68" height="42" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
        <!-- Eyes -->
        <circle cx="46" cy="40" r="6" fill="#22d3ee" class="rb-eye"/>
        <circle cx="74" cy="40" r="6" fill="#22d3ee" class="rb-eye"/>
        <!-- Animated talking mouth bars -->
        <g class="rb-mouth">
          <rect x="46" y="51" width="5" height="6" rx="2" fill="#fde047"/>
          <rect x="54" y="49" width="5" height="10" rx="2" fill="#67e8f9"/>
          <rect x="62" y="50" width="5" height="8" rx="2" fill="#fde047"/>
          <rect x="70" y="51" width="4" height="6" rx="2" fill="#67e8f9"/>
        </g>
      </svg>
      <div class="rb-tag">KAI-9 • AI Robot</div>
    `;
    document.body.appendChild(robot);

    // Sync robot visibility & talking animation with Ask Kaaji chat panel!
    const observer = new MutationObserver(() => {
      const panel = document.getElementById("kaajiDockPanel");
      if (!panel) return;
      const open = !panel.classList.contains("hidden");
      robot.classList.toggle("hidden", !open);
    });
    setTimeout(() => {
      const panel = document.getElementById("kaajiDockPanel");
      if (panel) {
        observer.observe(panel, { attributes: true, attributeFilter: ["class"] });
        // Also hook AI chat button click to animate robot greeting!
        const dockBtn = document.getElementById("kaajiDockBtn");
        if (dockBtn) {
          dockBtn.addEventListener("click", () => {
            const nowOpen = !panel.classList.contains("hidden");
            robot.classList.toggle("hidden", !nowOpen);
            if (nowOpen) {
              robot.classList.add("talking");
              try {
                if (window.speechSynthesis && !window.speechSynthesis.speaking) {
                  const u = new SpeechSynthesisUtterance("Hello! I am Kai-Nine, your floating AI robot assistant. Ask me anything!");
                  u.rate = 1.05; u.pitch = 1.12;
                  u.onend = () => robot.classList.remove("talking");
                  u.onerror = () => robot.classList.remove("talking");
                  window.speechSynthesis.speak(u);
                }
              } catch (_) {}
              setTimeout(() => robot.classList.remove("talking"), 4500);
            } else {
              robot.classList.remove("talking");
            }
          });
        }
        // Pulse talking animation whenever speechSynthesis speaks
        setInterval(() => {
          const speaking = Boolean(window.speechSynthesis && window.speechSynthesis.speaking);
          robot.classList.toggle("talking", speaking);
        }, 220);
      }
    }, 350);
  }

  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
      mountFloatingMonument();
      mountTalkingRobot();
    }, 400);
  });
})();
