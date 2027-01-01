/* =====================================================================
   ATLAS ACADEMY — 6 Interactive Learning Labs
   ===================================================================== */

window.AtlasLabs = (() => {
  let activeCleanup = null;

  function stopActive() {
    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch (_) {}
      activeCleanup = null;
    }
  }

  /* Safe mathematical expression compiler (no arbitrary JS access) */
  function compileMathExpr(raw) {
    const cleaned = String(raw || "")
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/π/g, "pi")
      .replace(/\^/g, "**");
    if (!cleaned || /[^0-9xabc+\-*/().,_a-z]/.test(cleaned)) return null;
    const allowedWords = new Set(["sin","cos","tan","asin","acos","atan","sqrt","abs","log","ln","exp","floor","ceil","round","pi","e","x","a","b","c","pow","min","max"]);
    const words = cleaned.match(/[a-z_]+/g) || [];
    for (const w of words) {
      if (!allowedWords.has(w)) return null;
    }
    const js = cleaned
      .replace(/\bln\b/g, "Math.log")
      .replace(/\blog\b/g, "Math.log10")
      .replace(/\b(sin|cos|tan|asin|acos|atan|sqrt|abs|exp|floor|ceil|round|pow|min|max)\b/g, "Math.$1")
      .replace(/\bpi\b/g, "Math.PI")
      .replace(/\be\b/g, "Math.E");
    try {
      const fn = new Function("x", "a", "b", "c", `"use strict"; return (${js});`);
      fn(1, 1, 1, 0);
      return fn;
    } catch (_) {
      return null;
    }
  }

  const LAB_CATALOG = [
    { id: "grapher", icon: "📈", name: "Function Grapher", tag: "Math", color: "#6366f1", desc: "Plot math functions with live a/b/c sliders, zoom, and derivative tangent lines." },
    { id: "projectile", icon: "🚀", name: "Projectile Physics", tag: "Physics", color: "#06b6d4", desc: "Launch projectiles on Earth, Moon, Mars, or Jupiter with real-time velocity vectors." },
    { id: "periodic", icon: "🧪", name: "Periodic Table (118)", tag: "Chemistry", color: "#10b981", desc: "Explore every element with category filters, search, and Bohr electron shell diagrams." },
    { id: "logic", icon: "🔌", name: "Logic Gates & Binary", tag: "CS", color: "#8b5cf6", desc: "Toggle 8-bit switches for Binary/Decimal/Hex/ASCII and test truth tables live." },
    { id: "punnett", icon: "🧬", name: "Punnett Square Lab", tag: "Biology", color: "#22c55e", desc: "Cross dominant and recessive alleles to visualize genotype and phenotype ratios." },
    { id: "solar", icon: "🪐", name: "Solar System Sim", tag: "Space", color: "#f59e0b", desc: "Watch all 8 planets orbit the Sun with adjustable speed, trails, and clickable facts." }
  ];

  function renderHub(container, onSelect) {
    stopActive();
    container.innerHTML = `
      <div class="view-header">
        <div>
          <h1 class="view-title">Interactive Labs</h1>
          <p class="view-sub">Hands-on simulations built right into Atlas Academy — experiment, break things, and learn visually.</p>
        </div>
      </div>
      <div class="grid-3">
        ${LAB_CATALOG.map(l => `
          <div class="card interactive subject-card" data-lab-id="${l.id}">
            <div class="subject-top">
              <div class="subject-icon" style="background:${l.color}26; color:${l.color}">${l.icon}</div>
              <span class="chip accent">${l.tag}</span>
            </div>
            <div class="subject-title">${l.name}</div>
            <div class="subject-desc">${l.desc}</div>
            <div class="mt-1"><span class="btn btn-sm btn-primary">Launch Lab &rarr;</span></div>
          </div>
        `).join("")}
      </div>
    `;
    container.querySelectorAll("[data-lab-id]").forEach(el => {
      el.addEventListener("click", () => onSelect(el.dataset.labId));
    });
  }

  function labShell(title, subtitle, bodyHtml) {
    return `
      <div class="view-header">
        <div>
          <button class="btn btn-sm btn-ghost mb-1" id="labBackBtn">&larr; All Labs</button>
          <h1 class="view-title">${title}</h1>
          <p class="view-sub">${subtitle}</p>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  function mount(labId, container, { onBack, onXP, openModal }) {
    stopActive();
    if (onXP) onXP(10, `lab:${labId}`, true); // award first-time lab visit XP
    switch (labId) {
      case "grapher": renderGrapher(container, onBack); break;
      case "projectile": renderProjectile(container, onBack); break;
      case "periodic": renderPeriodic(container, onBack, openModal); break;
      case "logic": renderLogic(container, onBack); break;
      case "punnett": renderPunnett(container, onBack); break;
      case "solar": renderSolar(container, onBack); break;
      default: renderHub(container, (id) => mount(id, container, { onBack, onXP, openModal }));
    }
    const back = container.querySelector("#labBackBtn");
    if (back) back.addEventListener("click", () => { stopActive(); onBack(); });
  }

  /* -------------------------------------------------------------------
     1. FUNCTION GRAPHER
     ------------------------------------------------------------------- */
  function renderGrapher(container) {
    container.innerHTML = labShell(
      "📈 Function Grapher & Calculus Explorer",
      "Enter expressions using x, parameters a, b, c, and sin, cos, tan, sqrt, abs, log, ln, exp, ^.",
      `
      <div class="lab-grid-layout">
        <div class="card" style="padding:12px">
          <div class="lab-canvas-wrap">
            <canvas id="graphCanvas" width="840" height="520"></canvas>
          </div>
          <div class="row-between mt-1 muted" style="font-size:12px">
            <span id="graphReadout">f(0) = 0.000 &nbsp;|&nbsp; f′(0) = 0.000</span>
            <span>Presets:
              <button class="btn btn-sm btn-ghost" data-preset="a*sin(b*x)+c">Sine</button>
              <button class="btn btn-sm btn-ghost" data-preset="a*x^2+b*x+c">Quadratic</button>
              <button class="btn btn-sm btn-ghost" data-preset="a*x^3-b*x">Cubic</button>
              <button class="btn btn-sm btn-ghost" data-preset="a*exp(-0.2*x^2)">Gaussian</button>
              <button class="btn btn-sm btn-ghost" data-preset="sin(b*x)/x">Sinc</button>
            </span>
          </div>
        </div>
        <div class="card lab-controls">
          <div class="control-row">
            <label>f(x) <span style="color:#818cf8">Indigo</span></label>
            <input type="text" id="gExpr1" value="a*sin(b*x)+c" class="mono" />
          </div>
          <div class="control-row">
            <label>g(x) (optional) <span style="color:#22d3ee">Cyan</span></label>
            <input type="text" id="gExpr2" value="0.2*x^2-2" class="mono" />
          </div>
          <div class="divider"></div>
          <div class="control-row">
            <label>Parameter a <span id="gaVal">1.5</span></label>
            <input type="range" id="ga" min="-5" max="5" step="0.1" value="1.5" />
          </div>
          <div class="control-row">
            <label>Parameter b <span id="gbVal">1.2</span></label>
            <input type="range" id="gb" min="-5" max="5" step="0.1" value="1.2" />
          </div>
          <div class="control-row">
            <label>Parameter c <span id="gcVal">0.0</span></label>
            <input type="range" id="gc" min="-5" max="5" step="0.1" value="0" />
          </div>
          <div class="control-row">
            <label>Zoom Scale <span id="gzVal">50 px/u</span></label>
            <input type="range" id="gz" min="18" max="110" step="2" value="50" />
          </div>
          <div class="divider"></div>
          <label class="row" style="font-size:13px; cursor:pointer">
            <input type="checkbox" id="gTan" checked /> Show derivative tangent line on f(x)
          </label>
          <div class="control-row">
            <label>Tangent Point x₀ <span id="gx0Val">1.0</span></label>
            <input type="range" id="gx0" min="-8" max="8" step="0.1" value="1" />
          </div>
          <div id="gErr" style="color:var(--danger); font-size:12px; min-height:16px"></div>
        </div>
      </div>`
    );

    const canvas = container.querySelector("#graphCanvas");
    const ctx = canvas.getContext("2d");
    const $ = (id) => container.querySelector(id);

    function draw() {
      const a = parseFloat($("#ga").value);
      const b = parseFloat($("#gb").value);
      const c = parseFloat($("#gc").value);
      const scale = parseFloat($("#gz").value);
      const x0 = parseFloat($("#gx0").value);
      const showTan = $("#gTan").checked;

      $("#gaVal").textContent = a.toFixed(1);
      $("#gbVal").textContent = b.toFixed(1);
      $("#gcVal").textContent = c.toFixed(1);
      $("#gzVal").textContent = `${scale} px/u`;
      $("#gx0Val").textContent = x0.toFixed(1);

      const f1 = compileMathExpr($("#gExpr1").value);
      const f2 = $("#gExpr2").value.trim() ? compileMathExpr($("#gExpr2").value) : null;
      $("#gErr").textContent = !f1 ? "Invalid syntax in f(x)" : ($("#gExpr2").value.trim() && !f2 ? "Invalid syntax in g(x)" : "");

      const W = canvas.width, H = canvas.height;
      const ox = W / 2, oy = H / 2;

      ctx.fillStyle = "#070b16";
      ctx.fillRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = "rgba(148,163,184,0.12)";
      ctx.lineWidth = 1;
      for (let gx = ox % scale; gx < W; gx += scale) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
      }
      for (let gy = oy % scale; gy < H; gy += scale) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = "rgba(226,232,240,0.4)";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, oy); ctx.lineTo(W, oy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ox, 0); ctx.lineTo(ox, H); ctx.stroke();

      // Axis ticks
      ctx.fillStyle = "rgba(148,163,184,0.75)";
      ctx.font = "11px monospace";
      const maxX = Math.floor(W / (2 * scale));
      for (let i = -maxX; i <= maxX; i++) {
        if (i === 0) continue;
        ctx.fillText(String(i), ox + i * scale - 4, oy + 14);
      }
      const maxY = Math.floor(H / (2 * scale));
      for (let j = -maxY; j <= maxY; j++) {
        if (j === 0) continue;
        ctx.fillText(String(j), ox + 6, oy - j * scale + 4);
      }

      function plotCurve(fn, color, lw) {
        if (!fn) return;
        ctx.strokeStyle = color;
        ctx.lineWidth = lw;
        ctx.beginPath();
        let drawing = false;
        let prevY = 0;
        for (let px = 0; px <= W; px += 1.5) {
          const x = (px - ox) / scale;
          let y;
          try { y = fn(x, a, b, c); } catch (_) { drawing = false; continue; }
          if (!Number.isFinite(y) || Math.abs(y) > 200) { drawing = false; continue; }
          const py = oy - y * scale;
          if (!drawing || Math.abs(py - prevY) > H * 0.7) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
          prevY = py;
          drawing = true;
        }
        ctx.stroke();
      }

      plotCurve(f2, "#22d3ee", 2.2);
      plotCurve(f1, "#818cf8", 2.8);

      // Tangent derivative line
      if (f1 && showTan) {
        const h = 1e-4;
        const y0 = f1(x0, a, b, c);
        const dy = (f1(x0 + h, a, b, c) - f1(x0 - h, a, b, c)) / (2 * h);
        if (Number.isFinite(y0) && Number.isFinite(dy)) {
          ctx.strokeStyle = "#f59e0b";
          ctx.lineWidth = 2;
          ctx.setLineDash([7, 5]);
          ctx.beginPath();
          const xL = -ox / scale, xR = (W - ox) / scale;
          ctx.moveTo(0, oy - (y0 + dy * (xL - x0)) * scale);
          ctx.lineTo(W, oy - (y0 + dy * (xR - x0)) * scale);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(ox + x0 * scale, oy - y0 * scale, 6, 0, Math.PI * 2);
          ctx.fill();

          $("#graphReadout").textContent = `f(${x0.toFixed(1)}) = ${y0.toFixed(3)}   |   slope f′(${x0.toFixed(1)}) = ${dy.toFixed(3)}`;
        }
      } else if (f1) {
        const y0 = f1(x0, a, b, c);
        $("#graphReadout").textContent = Number.isFinite(y0) ? `f(${x0.toFixed(1)}) = ${y0.toFixed(3)}` : "Undefined at x₀";
      }
    }

    ["#gExpr1","#gExpr2","#ga","#gb","#gc","#gz","#gTan","#gx0"].forEach(s => {
      $(s).addEventListener("input", draw);
      $(s).addEventListener("change", draw);
    });
    container.querySelectorAll("[data-preset]").forEach(btn => {
      btn.addEventListener("click", () => {
        $("#gExpr1").value = btn.dataset.preset;
        draw();
      });
    });
    draw();
  }

  /* -------------------------------------------------------------------
     2. PROJECTILE PHYSICS SIMULATOR
     ------------------------------------------------------------------- */
  function renderProjectile(container) {
    container.innerHTML = labShell(
      "🚀 Projectile & Gravity Simulator",
      "Explore parabolic kinematics across Earth, Moon, Mars, and Jupiter with live velocity vectors.",
      `
      <div class="lab-grid-layout">
        <div class="card" style="padding:12px">
          <div class="lab-canvas-wrap">
            <canvas id="projCanvas" width="840" height="460"></canvas>
          </div>
          <div class="grid-4 mt-2">
            <div class="card" style="padding:10px 12px"><div class="muted" style="font-size:11px">Max Height</div><div class="mono" style="font-size:18px;font-weight:800" id="pMaxH">0.0 m</div></div>
            <div class="card" style="padding:10px 12px"><div class="muted" style="font-size:11px">Range</div><div class="mono" style="font-size:18px;font-weight:800" id="pRange">0.0 m</div></div>
            <div class="card" style="padding:10px 12px"><div class="muted" style="font-size:11px">Flight Time</div><div class="mono" style="font-size:18px;font-weight:800" id="pTime">0.0 s</div></div>
            <div class="card" style="padding:10px 12px"><div class="muted" style="font-size:11px">Impact Speed</div><div class="mono" style="font-size:18px;font-weight:800" id="pImpact">0.0 m/s</div></div>
          </div>
        </div>
        <div class="card lab-controls">
          <div class="control-row">
            <label>Launch Angle θ <span id="pAngVal">45°</span></label>
            <input type="range" id="pAng" min="5" max="85" step="1" value="45" />
          </div>
          <div class="control-row">
            <label>Initial Speed v₀ <span id="pVelVal">28 m/s</span></label>
            <input type="range" id="pVel" min="8" max="50" step="1" value="28" />
          </div>
          <div class="control-row">
            <label>Gravity g <span id="pGravVal">9.81 m/s²</span></label>
            <input type="range" id="pGrav" min="1.6" max="24.8" step="0.1" value="9.81" />
          </div>
          <div class="row" style="gap:6px">
            <button class="btn btn-sm" data-g="9.81">Earth</button>
            <button class="btn btn-sm" data-g="1.62">Moon</button>
            <button class="btn btn-sm" data-g="3.72">Mars</button>
            <button class="btn btn-sm" data-g="24.79">Jupiter</button>
          </div>
          <div class="divider"></div>
          <div class="row">
            <button class="btn btn-primary" id="pLaunch" style="flex:1">Launch!</button>
            <button class="btn" id="pClear">Clear</button>
          </div>
          <div class="muted mt-1" style="font-size:12px">
            Tip: Compare 30° and 60° at the same speed on Earth — complementary angles achieve the exact same horizontal range!
          </div>
        </div>
      </div>`
    );

    const canvas = container.querySelector("#projCanvas");
    const ctx = canvas.getContext("2d");
    const $ = (id) => container.querySelector(id);
    const W = canvas.width, H = canvas.height;
    const groundY = H - 46;
    const startX = 56;
    let rafId = null;
    let trails = [];
    let activeBall = null;

    function computeStats() {
      const ang = parseFloat($("#pAng").value) * Math.PI / 180;
      const v0 = parseFloat($("#pVel").value);
      const g = parseFloat($("#pGrav").value);
      const vx = v0 * Math.cos(ang), vy = v0 * Math.sin(ang);
      const tFlight = (2 * vy) / g;
      const maxH = (vy * vy) / (2 * g);
      const range = vx * tFlight;
      return { ang, v0, g, vx, vy, tFlight, maxH, range };
    }

    function updateLabels() {
      $("#pAngVal").textContent = `${$("#pAng").value}°`;
      $("#pVelVal").textContent = `${$("#pVel").value} m/s`;
      $("#pGravVal").textContent = `${parseFloat($("#pGrav").value).toFixed(2)} m/s²`;
      const s = computeStats();
      $("#pMaxH").textContent = `${s.maxH.toFixed(1)} m`;
      $("#pRange").textContent = `${s.range.toFixed(1)} m`;
      $("#pTime").textContent = `${s.tFlight.toFixed(2)} s`;
      $("#pImpact").textContent = `${s.v0.toFixed(1)} m/s`;
    }

    // Dynamic pixels-per-meter so trajectories always fit nicely
    const ppm = 4.2;

    function drawScene() {
      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, "#081024");
      sky.addColorStop(1, "#112240");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, groundY);

      // Subtle ruler grid
      ctx.strokeStyle = "rgba(148,163,184,0.1)";
      ctx.lineWidth = 1;
      for (let m = 0; m <= 200; m += 20) {
        const x = startX + m * ppm;
        if (x > W) break;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, groundY); ctx.stroke();
        ctx.fillStyle = "rgba(148,163,184,0.55)";
        ctx.font = "11px monospace";
        ctx.fillText(`${m}m`, x - 8, groundY + 18);
      }
      for (let m = 20; m <= 120; m += 20) {
        const y = groundY - m * ppm;
        if (y < 10) break;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        ctx.fillStyle = "rgba(148,163,184,0.45)";
        ctx.fillText(`${m}m`, 8, y - 4);
      }

      // Ground
      ctx.fillStyle = "#14532d";
      ctx.fillRect(0, groundY, W, H - groundY);
      ctx.fillStyle = "#22c55e";
      ctx.fillRect(0, groundY, W, 3);

      // Preview dotted arc
      const st = computeStats();
      ctx.strokeStyle = "rgba(148,163,184,0.35)";
      ctx.setLineDash([5, 6]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const t = (st.tFlight * i) / 50;
        const px = startX + st.vx * t * ppm;
        const py = groundY - (st.vy * t - 0.5 * st.g * t * t) * ppm;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Past trails
      trails.forEach(tr => {
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        tr.pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
      });

      // Cannon barrel
      ctx.save();
      ctx.translate(startX, groundY - 4);
      ctx.rotate(-st.ang);
      ctx.fillStyle = "#64748b";
      ctx.fillRect(0, -7, 34, 14);
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(28, -8, 7, 16);
      ctx.restore();
      ctx.fillStyle = "#334155";
      ctx.beginPath(); ctx.arc(startX, groundY - 2, 11, 0, Math.PI * 2); ctx.fill();

      // Active ball + velocity vectors
      if (activeBall) {
        const b = activeBall;
        const px = startX + b.vx * b.t * ppm;
        const py = groundY - (b.vy * b.t - 0.5 * b.g * b.t * b.t) * ppm;
        const curVy = b.vy - b.g * b.t;

        // vx vector (cyan)
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + b.vx * 1.4, py); ctx.stroke();
        // vy vector (amber)
        ctx.strokeStyle = "#fbbf24";
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py - curVy * 1.4); ctx.stroke();

        ctx.fillStyle = "#f43f5e";
        ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.stroke();
      }
    }

    function launch() {
      if (rafId) cancelAnimationFrame(rafId);
      const st = computeStats();
      const colors = ["#6366f1", "#06b6d4", "#10b981", "#f59e0b", "#ec4899"];
      const trail = { color: colors[trails.length % colors.length], pts: [] };
      trails.push(trail);
      if (trails.length > 6) trails.shift();
      activeBall = { ...st, t: 0 };
      let last = performance.now();

      function step(now) {
        const dt = Math.min(0.05, (now - last) / 1000) * 1.15;
        last = now;
        activeBall.t += dt;
        const y = activeBall.vy * activeBall.t - 0.5 * activeBall.g * activeBall.t * activeBall.t;
        if (y < 0 || activeBall.t >= activeBall.tFlight) {
          activeBall.t = activeBall.tFlight;
          const fx = startX + activeBall.vx * activeBall.tFlight * ppm;
          trail.pts.push({ x: fx, y: groundY });
          drawScene();
          activeBall = null;
          rafId = null;
          return;
        }
        trail.pts.push({ x: startX + activeBall.vx * activeBall.t * ppm, y: groundY - y * ppm });
        drawScene();
        rafId = requestAnimationFrame(step);
      }
      rafId = requestAnimationFrame(step);
    }

    ["#pAng", "#pVel", "#pGrav"].forEach(s => $(s).addEventListener("input", () => { updateLabels(); drawScene(); }));
    container.querySelectorAll("[data-g]").forEach(btn => {
      btn.addEventListener("click", () => {
        $("#pGrav").value = btn.dataset.g;
        updateLabels(); drawScene();
      });
    });
    $("#pLaunch").addEventListener("click", launch);
    $("#pClear").addEventListener("click", () => { trails = []; activeBall = null; drawScene(); });

    updateLabels();
    drawScene();
    activeCleanup = () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  /* -------------------------------------------------------------------
     3. INTERACTIVE PERIODIC TABLE (ALL 118 ELEMENTS)
     ------------------------------------------------------------------- */
  function buildBohrSVG(shells, sym) {
    const size = 220, cx = 110, cy = 110;
    const rings = shells.map((count, i) => {
      const r = 28 + i * 13;
      const dots = Array.from({ length: count }, (_, j) => {
        const ang = (j / count) * Math.PI * 2 - Math.PI / 2;
        return `<circle cx="${(cx + Math.cos(ang) * r).toFixed(1)}" cy="${(cy + Math.sin(ang) * r).toFixed(1)}" r="3.4" fill="#38bdf8"/>`;
      }).join("");
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(148,163,184,0.32)" stroke-width="1.2"/>${dots}`;
    }).join("");
    return `<svg viewBox="0 0 ${size} ${size}" width="210" height="210" xmlns="http://www.w3.org/2000/svg">
      ${rings}
      <circle cx="${cx}" cy="${cy}" r="18" fill="#6366f1"/>
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">${sym}</text>
    </svg>`;
  }

  function inspectElement(el, openModal) {
    const [num, sym, name, mass, cat, phase, row, col, shells, year, fact] = el;
    const catName = window.ATLAS_ELEMENT_CATS[cat] || cat;
    openModal(`${name} (${sym}) — #${num}`, `
      <div class="row" style="gap:20px; align-items:center; flex-wrap:nowrap">
        <div class="lesson-diagram" style="margin:0; padding:8px; flex-shrink:0">${buildBohrSVG(shells, sym)}</div>
        <div style="flex:1; min-width:190px">
          <span class="chip primary">${catName}</span>
          <span class="chip accent">${phase}</span>
          <div class="mt-2" style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:13px">
            <div><div class="muted">Atomic Number</div><div class="mono" style="font-weight:700">${num}</div></div>
            <div><div class="muted">Atomic Mass</div><div class="mono" style="font-weight:700">${mass} u</div></div>
            <div><div class="muted">Electron Shells</div><div class="mono" style="font-weight:700">${shells.join(", ")}</div></div>
            <div><div class="muted">Discovered</div><div class="mono" style="font-weight:700">${year}</div></div>
          </div>
          <p class="mt-2 muted" style="font-size:13.5px">${fact}</p>
        </div>
      </div>
    `);
  }

  function renderPeriodic(container, _onBack, openModal) {
    const cats = Object.entries(window.ATLAS_ELEMENT_CATS);
    container.innerHTML = labShell(
      "🧪 Interactive Periodic Table (All 118 Elements)",
      "Search by name, symbol, or atomic number. Click any element to inspect its Bohr shell diagram & facts.",
      `
      <div class="filter-bar">
        <input type="search" id="ptSearch" placeholder="Search element (e.g. Gold, Fe, 79)..." style="min-width:250px" />
        <button class="tab-pill active" data-cat="all">All (118)</button>
        ${cats.map(([k, v]) => `<button class="tab-pill" data-cat="${k}">${v}</button>`).join("")}
      </div>
      <div class="card pt-scroll">
        <div class="pt-grid" id="ptGrid"></div>
      </div>`
    );

    const grid = container.querySelector("#ptGrid");
    const search = container.querySelector("#ptSearch");
    let activeCat = "all";

    function buildGrid() {
      const q = search.value.trim().toLowerCase();
      const cells = window.ATLAS_ELEMENTS.map(el => {
        const [num, sym, name, , cat, , row, col] = el;
        const matchCat = activeCat === "all" || cat === activeCat;
        const matchQ = !q || name.toLowerCase().includes(q) || sym.toLowerCase().includes(q) || String(num) === q;
        const dim = !(matchCat && matchQ) ? "dimmed" : "";
        return `<button class="el-cell cat-${cat} ${dim}" data-num="${num}" style="grid-row:${row}; grid-column:${col}" title="${name} (${massText(el)})">
          <span class="el-num">${num}</span>
          <span class="el-sym">${sym}</span>
          <span class="el-name">${name}</span>
        </button>`;
      }).join("");
      const gaps = `
        <div class="el-gap" style="grid-row:6; grid-column:3">57–71</div>
        <div class="el-gap" style="grid-row:7; grid-column:3">89–103</div>
      `;
      grid.innerHTML = cells + gaps;
      grid.querySelectorAll(".el-cell").forEach(btn => {
        btn.addEventListener("click", () => {
          const n = parseInt(btn.dataset.num, 10);
          const found = window.ATLAS_ELEMENTS.find(e => e[0] === n);
          if (found) inspectElement(found, openModal);
        });
      });
    }
    function massText(el) { return `${el[3]} u`; }

    container.querySelectorAll("[data-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        container.querySelectorAll("[data-cat]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCat = btn.dataset.cat;
        buildGrid();
      });
    });
    search.addEventListener("input", buildGrid);
    buildGrid();
  }

  /* -------------------------------------------------------------------
     4. LOGIC GATES & BINARY LAB
     ------------------------------------------------------------------- */
  function renderLogic(container) {
    const gates = {
      AND: (a, b) => a & b,
      OR: (a, b) => a | b,
      XOR: (a, b) => a ^ b,
      NAND: (a, b) => (a & b) ? 0 : 1,
      NOR: (a, b) => (a | b) ? 0 : 1,
      XNOR: (a, b) => (a ^ b) ? 0 : 1,
      NOT: (a) => a ? 0 : 1
    };
    let gate = "XOR", inA = 1, inB = 0;
    let byte = 65; // 'A'

    container.innerHTML = labShell(
      "🔌 Logic Gates & 8-Bit Binary Lab",
      "Flip individual bits to see Decimal, Hex, and ASCII live — and test Boolean truth tables.",
      `
      <div class="grid-2">
        <div class="card">
          <h3>8-Bit Binary Switchboard</h3>
          <p class="muted" style="font-size:13px">Click any bit (128 → 1) to toggle between 0 and 1.</p>
          <div class="bit-row mt-2" id="bitRow"></div>
          <div class="grid-2 mt-3" style="gap:10px">
            <div class="card" style="padding:12px"><div class="muted" style="font-size:11px">Decimal</div><div class="mono" style="font-size:24px;font-weight:800" id="binDec">65</div></div>
            <div class="card" style="padding:12px"><div class="muted" style="font-size:11px">Hexadecimal</div><div class="mono" style="font-size:24px;font-weight:800;color:#22d3ee" id="binHex">0x41</div></div>
            <div class="card" style="padding:12px"><div class="muted" style="font-size:11px">Octal</div><div class="mono" style="font-size:24px;font-weight:800" id="binOct">0101</div></div>
            <div class="card" style="padding:12px"><div class="muted" style="font-size:11px">ASCII Character</div><div class="mono" style="font-size:24px;font-weight:800;color:#fde047" id="binAscii">'A'</div></div>
          </div>
          <div class="row mt-2">
            <input type="number" id="decInput" min="0" max="255" value="65" style="width:120px" />
            <button class="btn btn-sm" id="randByte">Random Byte</button>
            <button class="btn btn-sm" id="clearByte">Zero (0)</button>
          </div>
        </div>

        <div class="card">
          <h3>Boolean Logic Gate Simulator</h3>
          <div class="filter-bar mt-1" id="gateTabs">
            ${Object.keys(gates).map(g => `<button class="tab-pill ${g === gate ? "active" : ""}" data-gate="${g}">${g}</button>`).join("")}
          </div>
          <div class="row mt-2" style="justify-content:center; gap:20px; padding:18px; background:var(--bg-input); border-radius:14px; border:1px solid var(--border)">
            <div style="text-align:center">
              <div class="muted" style="font-size:11px; margin-bottom:4px">Input A</div>
              <button class="bit-btn ${inA ? "on" : ""}" id="toggleA"><span class="bit-val">${inA}</span></button>
            </div>
            <div style="text-align:center" id="bWrap">
              <div class="muted" style="font-size:11px; margin-bottom:4px">Input B</div>
              <button class="bit-btn ${inB ? "on" : ""}" id="toggleB"><span class="bit-val">${inB}</span></button>
            </div>
            <div style="font-size:22px; color:var(--text-dim)">&rarr;</div>
            <div style="text-align:center">
              <div class="muted" style="font-size:11px; margin-bottom:4px" id="gateNameLabel">${gate} Output</div>
              <div class="bit-btn on" id="gateOut" style="cursor:default"><span class="bit-val">1</span></div>
            </div>
          </div>
          <table class="truth-table mt-2" id="truthTable"></table>
        </div>
      </div>`
    );

    const $ = (id) => container.querySelector(id);

    function renderByte() {
      const bitRow = $("#bitRow");
      bitRow.innerHTML = [7,6,5,4,3,2,1,0].map(pos => {
        const val = (byte >> pos) & 1;
        return `<button class="bit-btn ${val ? "on" : ""}" data-pos="${pos}">
          <span class="bit-val">${val}</span>
          <span class="bit-wt">${1 << pos}</span>
        </button>`;
      }).join("");
      bitRow.querySelectorAll(".bit-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          byte ^= (1 << parseInt(btn.dataset.pos, 10));
          renderByte();
        });
      });
      $("#binDec").textContent = String(byte);
      $("#binHex").textContent = "0x" + byte.toString(16).toUpperCase().padStart(2, "0");
      $("#binOct").textContent = "0" + byte.toString(8).padStart(3, "0");
      $("#binAscii").textContent = (byte >= 32 && byte <= 126) ? `'${String.fromCharCode(byte)}'` : "ctrl";
      $("#decInput").value = byte;
    }

    function renderGate() {
      const fn = gates[gate];
      const out = fn(inA, inB);
      $("#bWrap").style.display = gate === "NOT" ? "none" : "block";
      $("#gateNameLabel").textContent = `${gate} Output`;
      $("#toggleA").className = `bit-btn ${inA ? "on" : ""}`;
      $("#toggleA").innerHTML = `<span class="bit-val">${inA}</span>`;
      $("#toggleB").className = `bit-btn ${inB ? "on" : ""}`;
      $("#toggleB").innerHTML = `<span class="bit-val">${inB}</span>`;
      $("#gateOut").className = `bit-btn ${out ? "on" : ""}`;
      $("#gateOut").style.background = out ? "#10b981" : "";
      $("#gateOut").innerHTML = `<span class="bit-val">${out}</span>`;

      if (gate === "NOT") {
        $("#truthTable").innerHTML = `<thead><tr><th>A</th><th>NOT A</th></tr></thead><tbody>
          ${[0,1].map(a => `<tr class="${a === inA ? "active-row" : ""}"><td>${a}</td><td>${fn(a)}</td></tr>`).join("")}
        </tbody>`;
      } else {
        const rows = [[0,0],[0,1],[1,0],[1,1]];
        $("#truthTable").innerHTML = `<thead><tr><th>A</th><th>B</th><th>${gate}(A, B)</th></tr></thead><tbody>
          ${rows.map(([a,b]) => `<tr class="${a === inA && b === inB ? "active-row" : ""}"><td>${a}</td><td>${b}</td><td>${fn(a,b)}</td></tr>`).join("")}
        </tbody>`;
      }
    }

    $("#decInput").addEventListener("input", () => {
      const v = Math.max(0, Math.min(255, parseInt($("#decInput").value || "0", 10)));
      byte = Number.isNaN(v) ? 0 : v;
      renderByte();
    });
    $("#randByte").addEventListener("click", () => { byte = Math.floor(Math.random() * 256); renderByte(); });
    $("#clearByte").addEventListener("click", () => { byte = 0; renderByte(); });
    $("#toggleA").addEventListener("click", () => { inA ^= 1; renderGate(); });
    $("#toggleB").addEventListener("click", () => { inB ^= 1; renderGate(); });
    container.querySelectorAll("[data-gate]").forEach(btn => {
      btn.addEventListener("click", () => {
        container.querySelectorAll("[data-gate]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        gate = btn.dataset.gate;
        renderGate();
      });
    });

    renderByte();
    renderGate();
  }

  /* -------------------------------------------------------------------
     5. GENETICS PUNNETT SQUARE LAB
     ------------------------------------------------------------------- */
  function renderPunnett(container) {
    const presets = [
      { id: "eyes", name: "Eye Color (Simplified)", letter: "B", dom: "Brown Eyes", rec: "Blue Eyes" },
      { id: "pea", name: "Mendel's Pea Height", letter: "T", dom: "Tall Stem", rec: "Short Stem" },
      { id: "flower", name: "Pea Flower Color", letter: "P", dom: "Purple Flower", rec: "White Flower" },
      { id: "seed", name: "Seed Shape", letter: "R", dom: "Round Seed", rec: "Wrinkled Seed" }
    ];
    let preset = presets[0], p1 = "Aa", p2 = "Aa";

    container.innerHTML = labShell(
      "🧬 Genetics Punnett Square Lab",
      "Cross two parental genotypes to explore Mendelian dominance, genotype ratios, and phenotype odds.",
      `
      <div class="grid-2">
        <div class="card">
          <div class="row-between">
            <h3>2×2 Punnett Cross</h3>
            <span class="chip accent" id="pnTraitChip">Brown vs Blue</span>
          </div>
          <div id="pnTableWrap" class="mt-2"></div>
        </div>
        <div class="card lab-controls">
          <div class="control-row">
            <label>Trait Preset</label>
            <select id="pnPreset">${presets.map(p => `<option value="${p.id}">${p.name}</option>`).join("")}</select>
          </div>
          <div class="grid-2" style="gap:10px">
            <div class="control-row">
              <label>Parent 1 Genotype</label>
              <select id="pnP1"></select>
            </div>
            <div class="control-row">
              <label>Parent 2 Genotype</label>
              <select id="pnP2"></select>
            </div>
          </div>
          <div class="divider"></div>
          <h3>Genotype Ratios</h3>
          <div id="pnGenoBars"></div>
          <h3 class="mt-2">Phenotype Odds</h3>
          <div id="pnPhenoBars"></div>
        </div>
      </div>`
    );

    const $ = (id) => container.querySelector(id);

    function norm(a, b) {
      return a === a.toUpperCase() ? a + b : b + a;
    }

    function fillSelects() {
      const L = preset.letter, l = L.toLowerCase();
      const opts = [`${L}${L}`, `${L}${l}`, `${l}${l}`];
      $("#pnP1").innerHTML = opts.map(o => `<option value="${o}" ${o === p1 ? "selected" : ""}>${o}</option>`).join("");
      $("#pnP2").innerHTML = opts.map(o => `<option value="${o}" ${o === p2 ? "selected" : ""}>${o}</option>`).join("");
    }

    function update() {
      const L = preset.letter, l = L.toLowerCase();
      p1 = $("#pnP1").value; p2 = $("#pnP2").value;
      const g1 = [p1[0], p1[1]], g2 = [p2[0], p2[1]];
      const cells = [
        [norm(g1[0], g2[0]), norm(g1[1], g2[0])],
        [norm(g1[0], g2[1]), norm(g1[1], g2[1])]
      ];
      const flat = cells.flat();
      const counts = { [`${L}${L}`]: 0, [`${L}${l}`]: 0, [`${l}${l}`]: 0 };
      flat.forEach(c => counts[c] = (counts[c] || 0) + 1);
      const domCount = counts[`${L}${L}`] + counts[`${L}${l}`];
      const recCount = counts[`${l}${l}`];

      $("#pnTraitChip").textContent = `${preset.dom} (${L}) vs ${preset.rec} (${l})`;
      $("#pnTableWrap").innerHTML = `
        <table class="punnett-table">
          <thead><tr><th></th><th>${g1[0]}</th><th>${g1[1]}</th></tr></thead>
          <tbody>
            <tr><th>${g2[0]}</th>
              <td class="${cells[0][0].includes(L) ? "dom" : "rec"}">${cells[0][0]}</td>
              <td class="${cells[0][1].includes(L) ? "dom" : "rec"}">${cells[0][1]}</td>
            </tr>
            <tr><th>${g2[1]}</th>
              <td class="${cells[1][0].includes(L) ? "dom" : "rec"}">${cells[1][0]}</td>
              <td class="${cells[1][1].includes(L) ? "dom" : "rec"}">${cells[1][1]}</td>
            </tr>
          </tbody>
        </table>`;

      $("#pnGenoBars").innerHTML = Object.entries(counts).map(([k, v]) => `
        <div class="mb-1">
          <div class="row-between" style="font-size:12.5px"><span class="mono" style="font-weight:700">${k}</span><span>${v}/4 (${v * 25}%)</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${v * 25}%"></div></div>
        </div>
      `).join("");

      $("#pnPhenoBars").innerHTML = `
        <div class="mb-1">
          <div class="row-between" style="font-size:12.5px"><span>${preset.dom}</span><span style="color:#10b981;font-weight:700">${domCount * 25}%</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${domCount * 25}%; background:#10b981"></div></div>
        </div>
        <div>
          <div class="row-between" style="font-size:12.5px"><span>${preset.rec}</span><span style="color:#f59e0b;font-weight:700">${recCount * 25}%</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${recCount * 25}%; background:#f59e0b"></div></div>
        </div>
      `;
    }

    $("#pnPreset").addEventListener("change", () => {
      preset = presets.find(p => p.id === $("#pnPreset").value) || presets[0];
      p1 = preset.letter + preset.letter.toLowerCase();
      p2 = p1;
      fillSelects();
      update();
    });
    $("#pnP1").addEventListener("change", update);
    $("#pnP2").addEventListener("change", update);

    p1 = preset.letter + preset.letter.toLowerCase();
    p2 = p1;
    fillSelects();
    update();
  }

  /* -------------------------------------------------------------------
     6. SOLAR SYSTEM ORBIT SIMULATOR
     ------------------------------------------------------------------- */
  function renderSolar(container) {
    container.innerHTML = labShell(
      "🪐 Solar System Orbit Simulator",
      "Click any planet (or pick from the list) to inspect real astronomical data while watching relative orbital speeds.",
      `
      <div class="lab-grid-layout">
        <div class="card" style="padding:12px">
          <div class="lab-canvas-wrap">
            <canvas id="solarCanvas" width="840" height="540"></canvas>
          </div>
          <div class="row-between mt-1">
            <div class="row">
              <button class="btn btn-sm btn-primary" id="solPlay">Pause</button>
              <label class="row muted" style="font-size:12.5px; cursor:pointer"><input type="checkbox" id="solOrbits" checked /> Orbits</label>
              <label class="row muted" style="font-size:12.5px; cursor:pointer"><input type="checkbox" id="solLabels" checked /> Labels</label>
            </div>
            <div class="row" style="width:200px">
              <span class="muted" style="font-size:12px">Speed</span>
              <input type="range" id="solSpeed" min="0.2" max="5" step="0.1" value="1.2" />
            </div>
          </div>
        </div>
        <div class="card lab-controls">
          <div class="filter-bar" style="margin-bottom:6px; gap:5px" id="solButtons">
            ${window.ATLAS_SOLAR.map((b, i) => `<button class="tab-pill ${i === 3 ? "active" : ""}" data-body="${i}" style="padding:4px 10px; font-size:12px">${b.name}</button>`).join("")}
          </div>
          <div id="solInspector"></div>
        </div>
      </div>`
    );

    const canvas = container.querySelector("#solarCanvas");
    const ctx = canvas.getContext("2d");
    const $ = (id) => container.querySelector(id);
    const W = canvas.width, H = canvas.height, cx = W / 2, cy = H / 2;

    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.3,
      a: Math.random() * 0.65 + 0.25
    }));
    const angles = window.ATLAS_SOLAR.map((_, i) => i * 0.9);
    let selected = 3; // Earth
    let playing = true;
    let rafId = null;
    let last = performance.now();
    const scale = 0.74;

    function renderInspector() {
      const b = window.ATLAS_SOLAR[selected];
      $("#solInspector").innerHTML = `
        <div class="row mt-1">
          <div style="width:32px;height:32px;border-radius:50%;background:${b.color};box-shadow:0 0 18px ${b.color}88"></div>
          <div>
            <div style="font-weight:800;font-size:18px">${b.name}</div>
            <div class="muted" style="font-size:12px">${b.type}</div>
          </div>
        </div>
        <div class="grid-2 mt-2" style="gap:10px; font-size:12.5px">
          <div class="card" style="padding:9px"><div class="muted">Diameter</div><div class="mono" style="font-weight:700">${b.diameter}</div></div>
          <div class="card" style="padding:9px"><div class="muted">Distance</div><div class="mono" style="font-weight:700">${b.distance}</div></div>
          <div class="card" style="padding:9px"><div class="muted">Orbital Period</div><div class="mono" style="font-weight:700">${b.period}</div></div>
          <div class="card" style="padding:9px"><div class="muted">Temperature</div><div class="mono" style="font-weight:700">${b.temp}</div></div>
        </div>
        <div class="card mt-1" style="padding:9px; font-size:12.5px"><div class="muted">Known Moons</div><div class="mono" style="font-weight:700">${b.moons}</div></div>
        <p class="mt-2 muted" style="font-size:13.2px; line-height:1.55">${b.fact}</p>
      `;
      container.querySelectorAll("[data-body]").forEach(btn => {
        btn.classList.toggle("active", parseInt(btn.dataset.body, 10) === selected);
      });
    }

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const spd = parseFloat($("#solSpeed").value);
      const showOrbits = $("#solOrbits").checked;
      const showLabels = $("#solLabels").checked;

      ctx.fillStyle = "#040711";
      ctx.fillRect(0, 0, W, H);
      stars.forEach(s => {
        ctx.fillStyle = `rgba(226,232,240,${s.a})`;
        ctx.fillRect(s.x, s.y, s.r, s.r);
      });

      // Draw orbits first
      if (showOrbits) {
        window.ATLAS_SOLAR.forEach((b, i) => {
          if (!b.orbit) return;
          ctx.strokeStyle = i === selected ? "rgba(99,102,241,0.75)" : "rgba(148,163,184,0.18)";
          ctx.lineWidth = i === selected ? 1.8 : 1;
          ctx.beginPath();
          ctx.arc(cx, cy, b.orbit * scale, 0, Math.PI * 2);
          ctx.stroke();
        });
      }

      window.ATLAS_SOLAR.forEach((b, i) => {
        if (playing && b.speed) angles[i] += b.speed * spd * dt * 0.42;
        const x = cx + Math.cos(angles[i]) * b.orbit * scale;
        const y = cy + Math.sin(angles[i]) * b.orbit * scale;

        if (i === 0) {
          const glow = ctx.createRadialGradient(x, y, 4, x, y, 64);
          glow.addColorStop(0, "rgba(253,224,71,0.95)");
          glow.addColorStop(0.4, "rgba(251,146,60,0.4)");
          glow.addColorStop(1, "rgba(251,146,60,0)");
          ctx.fillStyle = glow;
          ctx.beginPath(); ctx.arc(x, y, 64, 0, Math.PI * 2); ctx.fill();
        }
        if (b.rings) {
          ctx.strokeStyle = "rgba(230,203,138,0.65)";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.ellipse(x, y, b.radius * 1.9, b.radius * 0.65, -0.35, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = b.color;
        ctx.beginPath(); ctx.arc(x, y, b.radius, 0, Math.PI * 2); ctx.fill();

        if (i === selected) {
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(x, y, b.radius + 5, 0, Math.PI * 2); ctx.stroke();
        }
        if (showLabels && i > 0) {
          ctx.fillStyle = i === selected ? "#fff" : "rgba(203,213,225,0.8)";
          ctx.font = i === selected ? "bold 11.5px sans-serif" : "10.5px sans-serif";
          ctx.fillText(b.name, x + b.radius + 5, y + 4);
        }
      });

      rafId = requestAnimationFrame(frame);
    }

    canvas.addEventListener("click", (ev) => {
      const rect = canvas.getBoundingClientRect();
      const mx = (ev.clientX - rect.left) * (W / rect.width);
      const my = (ev.clientY - rect.top) * (H / rect.height);
      let best = -1, bestDist = 28;
      window.ATLAS_SOLAR.forEach((b, i) => {
        const x = cx + Math.cos(angles[i]) * b.orbit * scale;
        const y = cy + Math.sin(angles[i]) * b.orbit * scale;
        const d = Math.hypot(mx - x, my - y);
        if (d < Math.max(bestDist, b.radius + 10)) { bestDist = d; best = i; }
      });
      if (best >= 0) { selected = best; renderInspector(); }
    });

    $("#solPlay").addEventListener("click", () => {
      playing = !playing;
      $("#solPlay").textContent = playing ? "Pause" : "Resume";
    });
    container.querySelectorAll("[data-body]").forEach(btn => {
      btn.addEventListener("click", () => { selected = parseInt(btn.dataset.body, 10); renderInspector(); });
    });

    renderInspector();
    rafId = requestAnimationFrame(frame);
    activeCleanup = () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  return { LAB_CATALOG, renderHub, mount, stopActive, inspectElement };
})();
