/* =====================================================================
   ATLAS ACADEMY — Lab #12: My Personal Lab (Build Your Own Lab!)
   Users can invent, customize, save, and run live interactive simulations.
   ===================================================================== */

(() => {
  if (!window.AtlasLabs) return;

  if (!window.AtlasLabs.LAB_CATALOG.some(l => l.id === "mylab")) {
    window.AtlasLabs.LAB_CATALOG.push({
      id: "mylab",
      icon: "🧬",
      name: "My Personal Lab",
      tag: "Your Lab",
      color: "#ec4899",
      desc: "Create, save, and run your own custom physics, orbit, particle, wave, or chemistry simulations!"
    });
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function defaultLabs() {
    return [
      {
        id: "my-starter-1",
        title: "My Neon Gravity Sandbox",
        engine: "particles",
        color: "#06b6d4",
        count: 28,
        speed: 1.4,
        gravity: 0.16,
        equation: "v_y = v_y + g · dt",
        hypothesis: "Lower gravity lets neon particles stay airborne much longer before bouncing.",
        notes: "Try setting gravity to 0.02 for a near-weightless space station feel!"
      }
    ];
  }

  function renderMyLab(container, opts) {
    const getState = window.__ATLAS_GET_STATE || (() => ({ myLabs: defaultLabs() }));
    const saveState = window.__ATLAS_SAVE_STATE || (() => {});
    const state = getState();
    if (!Array.isArray(state.myLabs) || state.myLabs.length === 0) {
      state.myLabs = defaultLabs();
    }
    let activeId = state.myLabs[0].id;
    let rafId = null;
    let particles = [];

    function activeLab() {
      return state.myLabs.find(l => l.id === activeId) || state.myLabs[0];
    }

    function resetParticles(lab, W, H) {
      const n = Math.max(4, Math.min(80, Number(lab.count) || 24));
      particles = Array.from({ length: n }, (_, i) => ({
        x: 60 + Math.random() * (W - 120),
        y: 40 + Math.random() * (H * 0.6),
        vx: (Math.random() - 0.5) * 4.5 * (lab.speed || 1),
        vy: (Math.random() - 0.5) * 3.0 * (lab.speed || 1),
        r: 4 + (i % 5) * 2.4,
        phase: Math.random() * Math.PI * 2,
        hue: (i * 360) / n
      }));
    }

    const ownerName = (state.studentName || "").trim();
    container.innerHTML = `
      <div class="view-header">
        <div>
          <button class="btn btn-sm btn-ghost mb-1" id="labBackBtn">&larr; All Labs</button>
          <h1 class="view-title">🛠️ ${ownerName ? `${esc(ownerName)}'s Personal Lab` : "My Personal Lab"}</h1>
          <p class="view-sub">Design, save, and experiment inside your very own interactive simulations — saved automatically to your profile!</p>
        </div>
        <button class="btn btn-primary btn-sm" id="mlNewBtn">+ New Custom Lab</button>
      </div>

      <div class="lab-grid-layout">
        <div class="card" style="padding:12px">
          <div class="row-between mb-2">
            <div style="display:flex; gap:6px; flex-wrap:wrap" id="mlTabs"></div>
            <button class="btn btn-sm btn-danger" id="mlDelBtn" title="Delete current lab">Delete</button>
          </div>
          <div class="lab-canvas-wrap">
            <canvas id="mlCanvas" width="840" height="420"></canvas>
          </div>
          <div class="formula-box mt-2" id="mlEqBox" style="text-align:center; margin-bottom:10px"></div>
          <div class="control-row">
            <label>My Lab Observations &amp; Notes</label>
            <textarea id="mlNotes" style="min-height:80px" placeholder="Write what happened when you changed speed, gravity, or particles..."></textarea>
          </div>
        </div>

        <div class="card lab-controls">
          <h3>Customize Your Lab</h3>
          <div class="control-row">
            <label>Lab Name</label>
            <input type="text" id="mlTitle" />
          </div>
          <div class="control-row">
            <label>Simulation Engine</label>
            <select id="mlEngine">
              <option value="particles">Particles &amp; Gravity Bounce</option>
              <option value="orbit">Custom Planet &amp; Star System</option>
              <option value="wave">Animated Wave Studio</option>
              <option value="chem">Custom Chemistry Beaker</option>
              <option value="projectile">Auto-Launch Cannon Arcs</option>
            </select>
          </div>
          <div class="control-row">
            <label>Accent Color</label>
            <input type="color" id="mlColor" style="width:100%; height:36px; padding:2px; cursor:pointer" />
          </div>
          <div class="control-row">
            <label>Object / Bubble Count <span id="mlCountVal">28</span></label>
            <input type="range" id="mlCount" min="4" max="75" step="1" />
          </div>
          <div class="control-row">
            <label>Speed Multiplier <span id="mlSpeedVal">1.4×</span></label>
            <input type="range" id="mlSpeed" min="0.2" max="3.5" step="0.1" />
          </div>
          <div class="control-row">
            <label>Gravity Strength <span id="mlGravVal">0.16</span></label>
            <input type="range" id="mlGrav" min="0" max="0.6" step="0.02" />
          </div>
          <div class="control-row">
            <label>Equation / Rule Label</label>
            <input type="text" id="mlEq" class="mono" />
          </div>
          <div class="control-row">
            <label>My Hypothesis</label>
            <input type="text" id="mlHypo" />
          </div>
          <button class="btn btn-sm btn-primary" id="mlRestartBtn">&#8635; Reset Simulation</button>
        </div>
      </div>
    `;

    const $ = id => container.querySelector(id);
    const canvas = $("#mlCanvas");
    const ctx = canvas.getContext("2d");

    function renderTabs() {
      $("#mlTabs").innerHTML = state.myLabs.map(l => `
        <button class="tab-pill ${l.id === activeId ? "active" : ""}" data-mlid="${l.id}">${esc(l.title)}</button>
      `).join("");
      $("#mlTabs").querySelectorAll("[data-mlid]").forEach(btn => {
        btn.addEventListener("click", () => {
          activeId = btn.dataset.mlid;
          loadInputs();
          renderTabs();
        });
      });
    }

    function loadInputs() {
      const lab = activeLab();
      $("#mlTitle").value = lab.title || "";
      $("#mlEngine").value = lab.engine || "particles";
      $("#mlColor").value = lab.color || "#06b6d4";
      $("#mlCount").value = lab.count ?? 28;
      $("#mlSpeed").value = lab.speed ?? 1.4;
      $("#mlGrav").value = lab.gravity ?? 0.16;
      $("#mlEq").value = lab.equation || "";
      $("#mlHypo").value = lab.hypothesis || "";
      $("#mlNotes").value = lab.notes || "";
      $("#mlCountVal").textContent = String(lab.count ?? 28);
      $("#mlSpeedVal").textContent = `${Number(lab.speed ?? 1.4).toFixed(1)}×`;
      $("#mlGravVal").textContent = Number(lab.gravity ?? 0.16).toFixed(2);
      $("#mlEqBox").textContent = `${lab.equation || "Custom Experiment"}  •  Hypothesis: ${lab.hypothesis || "Test & observe!"}`;
      $("#mlDelBtn").disabled = state.myLabs.length <= 1;
      resetParticles(lab, canvas.width, canvas.height);
    }

    function bindInput(sel, key, parse = v => v, rebuild = false) {
      $(sel).addEventListener("input", e => {
        const lab = activeLab();
        lab[key] = parse(e.target.value);
        if (key === "title") renderTabs();
        if (key === "count") $("#mlCountVal").textContent = String(lab.count);
        if (key === "speed") $("#mlSpeedVal").textContent = `${Number(lab.speed).toFixed(1)}×`;
        if (key === "gravity") $("#mlGravVal").textContent = Number(lab.gravity).toFixed(2);
        $("#mlEqBox").textContent = `${lab.equation || "Custom Experiment"}  •  Hypothesis: ${lab.hypothesis || "Test & observe!"}`;
        if (rebuild) resetParticles(lab, canvas.width, canvas.height);
        saveState();
      });
    }

    bindInput("#mlTitle", "title");
    bindInput("#mlEngine", "engine", v => v, true);
    bindInput("#mlColor", "color");
    bindInput("#mlCount", "count", Number, true);
    bindInput("#mlSpeed", "speed", Number);
    bindInput("#mlGrav", "gravity", Number);
    bindInput("#mlEq", "equation");
    bindInput("#mlHypo", "hypothesis");
    bindInput("#mlNotes", "notes");

    $("#mlNewBtn").addEventListener("click", () => {
      const n = state.myLabs.length + 1;
      const engines = ["orbit", "wave", "chem", "projectile", "particles"];
      const cols = ["#a855f7", "#10b981", "#f59e0b", "#ec4899", "#38bdf8"];
      const created = {
        id: "my-lab-" + Date.now(),
        title: `Custom Lab #${n}`,
        engine: engines[n % engines.length],
        color: cols[n % cols.length],
        count: 20,
        speed: 1.2,
        gravity: 0.14,
        equation: "y = f(x, t)",
        hypothesis: "Change sliders to observe how the system reacts!",
        notes: ""
      };
      state.myLabs.push(created);
      activeId = created.id;
      saveState();
      renderTabs();
      loadInputs();
      if (opts && opts.onXP) opts.onXP(20, null, false);
    });

    $("#mlDelBtn").addEventListener("click", () => {
      if (state.myLabs.length <= 1) return;
      state.myLabs = state.myLabs.filter(l => l.id !== activeId);
      activeId = state.myLabs[0].id;
      saveState();
      renderTabs();
      loadInputs();
    });
    $("#mlRestartBtn").addEventListener("click", () => resetParticles(activeLab(), canvas.width, canvas.height));
    $("#labBackBtn")?.addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });

    function draw(now) {
      const t = now * 0.001;
      const lab = activeLab();
      const W = canvas.width, H = canvas.height;
      const col = lab.color || "#06b6d4";
      const spd = Number(lab.speed) || 1;
      const grav = Number(lab.gravity) ?? 0.15;

      ctx.fillStyle = lab.engine === "particles" ? "rgba(6,10,22,0.28)" : "#060a16";
      ctx.fillRect(0, 0, W, H);

      if (lab.engine === "particles") {
        particles.forEach((p, idx) => {
          p.vy += grav;
          p.x += p.vx * (0.6 + spd * 0.4);
          p.y += p.vy;
          if (p.y + p.r > H - 6) { p.y = H - 6 - p.r; p.vy *= -0.9; }
          if (p.y - p.r < 6) { p.y = 6 + p.r; p.vy *= -0.9; }
          if (p.x + p.r > W - 6 || p.x - p.r < 6) p.vx *= -1;
          ctx.fillStyle = idx % 2 === 0 ? col : `hsl(${p.hue}, 82%, 64%)`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        });
      } else if (lab.engine === "orbit") {
        const cx = W / 2, cy = H / 2;
        const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, 66);
        glow.addColorStop(0, "#fde047"); glow.addColorStop(0.5, col + "66"); glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, 66, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
        const count = Math.min(12, Math.max(2, Math.floor((lab.count || 8) / 4)));
        for (let i = 1; i <= count; i++) {
          const r = 36 + i * Math.min(28, 165 / count);
          ctx.strokeStyle = "rgba(148,163,184,0.22)"; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.45, r * 0.72, 0, 0, Math.PI * 2); ctx.stroke();
          const a = t * spd * (1.2 / Math.sqrt(i)) + i * 1.7;
          ctx.fillStyle = `hsl(${(i * 55) % 360}, 85%, 66%)`;
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r * 1.45, cy + Math.sin(a) * r * 0.72, 5 + (i % 4) * 2, 0, Math.PI * 2); ctx.fill();
        }
      } else if (lab.engine === "wave") {
        const layers = Math.min(8, Math.max(2, Math.floor((lab.count || 16) / 6)));
        for (let l = 0; l < layers; l++) {
          ctx.strokeStyle = l === 0 ? col : `hsla(${(l * 45 + 170) % 360}, 85%, 65%, 0.75)`;
          ctx.lineWidth = l === 0 ? 3 : 2;
          ctx.beginPath();
          const amp = 45 + (grav * 220) + l * 6;
          for (let x = 0; x <= W; x += 6) {
            const y = H / 2 + Math.sin(x * 0.012 * (1 + l * 0.25) + t * spd * (1.8 + l * 0.35) + l) * Math.min(165, amp);
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      } else if (lab.engine === "chem") {
        ctx.fillStyle = "#1e293b"; ctx.fillRect(0, H - 40, W, 40);
        ctx.fillStyle = col + "cc";
        ctx.beginPath(); ctx.roundRect(300, 170, 240, 200, [6, 6, 20, 20]); ctx.fill();
        particles.forEach(p => {
          p.y -= (1 + spd * 1.8) + grav * 2;
          if (p.y < 80) { p.y = 360; p.x = 315 + Math.random() * 210; }
          ctx.fillStyle = "rgba(255,255,255,0.75)";
          ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(2, p.r * 0.65), 0, Math.PI * 2); ctx.fill();
        });
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(295, 95); ctx.lineTo(300, 368); ctx.quadraticCurveTo(300, 378, 316, 378);
        ctx.lineTo(524, 378); ctx.quadraticCurveTo(540, 378, 540, 368); ctx.lineTo(545, 95); ctx.stroke();
      } else {
        // Auto-launch cannon arcs
        ctx.fillStyle = "#14532d"; ctx.fillRect(0, H - 36, W, 36);
        const g = Math.max(1.2, grav * 40);
        const shots = Math.min(6, Math.max(2, Math.floor((lab.count || 16) / 6)));
        for (let s = 0; s < shots; s++) {
          const ang = (25 + s * 11) * Math.PI / 180;
          const v0 = 42 + spd * 20;
          const vx = v0 * Math.cos(ang), vy = v0 * Math.sin(ang);
          const tf = (2 * vy) / g;
          ctx.strokeStyle = `hsla(${s * 55}, 85%, 65%, 0.65)`; ctx.lineWidth = 2;
          ctx.beginPath();
          for (let i = 0; i <= 40; i++) {
            const tt = (tf * i) / 40;
            const px = 45 + vx * tt * 4;
            const py = H - 36 - (vy * tt - 0.5 * g * tt * tt) * 4;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          const curT = (t * (1 + s * 0.1)) % tf;
          const bx = 45 + vx * curT * 4;
          const by = H - 36 - (vy * curT - 0.5 * g * curT * curT) * 4;
          ctx.fillStyle = "#fde047";
          ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Corner lab title watermark
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.font = "700 13px 'Segoe UI', sans-serif";
      ctx.fillText(lab.title || "My Lab", 16, 26);

      rafId = requestAnimationFrame(draw);
    }

    renderTabs();
    loadInputs();
    rafId = requestAnimationFrame(draw);
    return () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  const prevMount = window.AtlasLabs.mount;
  const prevStop = window.AtlasLabs.stopActive;
  let mlCleanup = null;

  window.AtlasLabs.stopActive = function () {
    if (typeof mlCleanup === "function") { try { mlCleanup(); } catch (_) {} mlCleanup = null; }
    prevStop();
  };

  window.AtlasLabs.mount = function (labId, container, opts) {
    if (labId === "mylab") {
      window.AtlasLabs.stopActive();
      if (opts && opts.onXP) opts.onXP(15, "lab:mylab", true);
      mlCleanup = renderMyLab(container, opts);
      return;
    }
    return prevMount(labId, container, opts);
  };
})();
