/* =====================================================================
   ATLAS ACADEMY — NCERT Practical Labs Pack (Labs 19–22!)
   Built directly to match official ncert.nic.in Class 6–10 activities:
   19. Acids, Bases, pH Scale & Indicators Lab (Class 7 Ch 2 & Class 10 Ch 2)
   20. Magnetic Field Lines & Solenoid Lab (Class 6 Ch 4, 8 Ch 4 & 10 Ch 12)
   21. States of Matter & Latent Heat Simulator (Class 6 Ch 8, 8 Ch 7, 9 Ch 1)
   22. NCERT Maths Explorer (Pythagoras/Heron, Quadratic Δ & Heights/Trig)
   ===================================================================== */

(() => {
  if (!window.AtlasLabs || !Array.isArray(window.AtlasLabs.LAB_CATALOG)) return;

  const NCERT_LABS = [
    {
      id: "ncert-ph",
      icon: "🧪",
      name: "NCERT pH & Indicators Lab",
      tag: "NCERT • Class 7 & 10",
      color: "#ec4899",
      desc: "Test 10 real solutions with Litmus, Turmeric, Phenolphthalein & Universal pH paper (0–14) + neutralize acids & bases!"
    },
    {
      id: "ncert-magnet",
      icon: "🧲",
      name: "NCERT Magnets & Solenoid Lab",
      tag: "NCERT • Class 6, 8 & 10",
      color: "#ef4444",
      desc: "Explore live field lines, drag a compass needle around N/S poles, and flip solenoid current via the Right-Hand Thumb Rule!"
    },
    {
      id: "ncert-states",
      icon: "🌡️",
      name: "NCERT States of Matter & Heat",
      tag: "NCERT • Class 6, 8 & 9",
      color: "#38bdf8",
      desc: "Heat ice from −25°C to 130°C! Watch particle motion, 0°C/100°C latent heat plateaus & a live heating curve!"
    },
    {
      id: "ncert-coord",
      icon: "📐",
      name: "NCERT Maths Explorer Lab",
      tag: "NCERT • Class 8, 9 & 10",
      color: "#f59e0b",
      desc: "Interactive Heron's Triangle/Pythagoras, Class 10 Quadratic roots (Δ = b²−4ac) & Trigonometry Heights/Distances!"
    }
  ];

  NCERT_LABS.forEach(l => {
    if (!window.AtlasLabs.LAB_CATALOG.some(x => x.id === l.id)) {
      window.AtlasLabs.LAB_CATALOG.push(l);
    }
  });

  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------------- LAB 19: NCERT pH & INDICATORS LAB ---------------- */
  function renderPhLab(container, opts) {
    const SAMPLES = [
      { name: "Dilute HCl (Lab Acid)", pH: 1.0, note: "Strong acid — turns blue litmus red; zero color in phenolphthalein." },
      { name: "Gastric Juice", pH: 1.6, note: "Stomach acid helps digest proteins cleanly." },
      { name: "Lemon Juice", pH: 2.3, note: "Contains citric acid — sour taste, pH < 7." },
      { name: "Vinegar (Ethanoic Acid)", pH: 3.0, note: "Weak organic acid used in cooking & preservation." },
      { name: "Tomato Juice", pH: 4.2, note: "Mildly acidic (oxalic & citric acids)." },
      { name: "Distilled Water", pH: 7.0, note: "Neutral! Neither red nor blue litmus changes color." },
      { name: "Baking Soda Solution", pH: 8.5, note: "Mild base (NaHCO₃) — neutralizes ant bites & acidity." },
      { name: "Milk of Magnesia", pH: 10.2, note: "Antacid Mg(OH)₂ — turns turmeric reddish-brown!" },
      { name: "Soap Solution", pH: 10.8, note: "Slippery basic solution; turns phenolphthalein pink." },
      { name: "Dilute NaOH (Lab Base)", pH: 13.5, note: "Strong alkali — handle carefully with lab safety." }
    ];
    let cur = SAMPLES[2];
    let ind = "universal";

    const phColor = (p) => {
      const stops = [
        [0,"#dc2626"],[2,"#ef4444"],[4,"#f97316"],[6,"#eab308"],
        [7,"#22c55e"],[8.5,"#14b8a6"],[10.5,"#3b82f6"],[12,"#6366f1"],[14,"#7e22ce"]
      ];
      for (let i = 0; i < stops.length - 1; i++) {
        if (p <= stops[i + 1][0]) return stops[i][1];
      }
      return "#7e22ce";
    };

    const getStrip = (p) => {
      if (ind === "blue-litmus") return p < 7 ? { bg: "#ef4444", txt: "Turns RED (Acidic!)" } : { bg: "#2563eb", txt: "Stays BLUE" };
      if (ind === "red-litmus") return p > 7 ? { bg: "#2563eb", txt: "Turns BLUE (Basic!)" } : { bg: "#ef4444", txt: "Stays RED" };
      if (ind === "turmeric") return p > 7.5 ? { bg: "#991b1b", txt: "Reddish-Brown (Base!)" } : { bg: "#facc15", txt: "Stays YELLOW" };
      if (ind === "phenol") return p > 8.2 ? { bg: "#ec4899", txt: "Turns PINK (Basic!)" } : { bg: "#f1f5f9", txt: "Colorless" };
      return { bg: phColor(p), txt: p < 6.8 ? "Acidic (pH < 7)" : p > 7.2 ? "Basic (pH > 7)" : "Neutral (pH = 7)" };
    };

    const paint = () => {
      const st = getStrip(cur.pH);
      const isDarkTxt = ["#f1f5f9", "#facc15", "#eab308"].includes(st.bg);
      container.innerHTML = `
        <div class="row-between mb-2">
          <div class="row" style="gap:10px">
            <button class="btn btn-sm" id="labBackBtn">&larr; All Labs</button>
            <div>
              <h2 style="margin:0">🧪 NCERT pH Scale, Acids, Bases &amp; Indicators</h2>
              <div class="muted" style="font-size:12.2px">Class 7 <em>Curiosity</em> Ch 2 &amp; Class 10 <em>Science</em> Ch 2 — Acid + Base → Salt + Water</div>
            </div>
          </div>
          <span class="chip primary">pH = ${cur.pH.toFixed(1)}</span>
        </div>
        <div class="grid-2" style="gap:16px;align-items:start">
          <div class="card">
            <div style="font-size:12px;font-weight:800;color:var(--accent);margin-bottom:8px">CHOOSE INDICATOR</div>
            <div class="row mb-2" style="gap:6px;flex-wrap:wrap">
              ${[["universal","Universal pH"],["blue-litmus","Blue Litmus"],["red-litmus","Red Litmus"],["turmeric","Turmeric"],["phenol","Phenolphthalein"]].map(([k, lbl]) => `
                <button class="wc-fpill ${ind === k ? "active" : ""}" data-ind="${k}">${lbl}</button>
              `).join("")}
            </div>
            <div style="background:#070c1b;border-radius:16px;padding:28px 18px;text-align:center;border:1px solid var(--border)">
              <div class="muted" style="font-size:11.5px;margin-bottom:10px">Dipping <strong>${ind.replace("-", " ").toUpperCase()}</strong> into <strong>${esc(cur.name)}</strong></div>
              <div style="width:120px;height:130px;margin:0 auto;border:3px solid #94a3b8;border-top:none;border-radius:0 0 22px 22px;position:relative;overflow:hidden;background:rgba(148,163,184,0.08)">
                <div style="position:absolute;bottom:0;left:0;right:0;height:66%;background:${phColor(cur.pH)}44;border-top:2px solid ${phColor(cur.pH)}"></div>
                <div style="position:absolute;top:0;left:50%;transform:translateX(-50%);width:28px;height:96px;border-radius:0 0 6px 6px;background:${st.bg};box-shadow:0 0 18px ${st.bg}99;border:1px solid rgba(255,255,255,0.45)"></div>
              </div>
              <div style="display:inline-block;margin-top:16px;padding:7px 16px;border-radius:99px;background:${st.bg};color:${isDarkTxt ? "#0f172a" : "#fff"};font-weight:900;font-size:13.5px">${st.txt}</div>
              <div class="mt-2" style="font-size:12.5px;color:#e2e8f0">${esc(cur.note)}</div>
            </div>
            <div class="mt-2" style="height:18px;border-radius:99px;background:linear-gradient(90deg,#dc2626,#f97316,#eab308,#22c55e,#14b8a6,#3b82f6,#7e22ce);position:relative">
              <div style="position:absolute;top:-5px;left:${(cur.pH / 14) * 100}%;transform:translateX(-50%);width:14px;height:28px;border-radius:6px;background:#fff;border:2px solid #0f172a"></div>
            </div>
            <div class="row-between muted mt-1" style="font-size:11px;font-weight:700"><span>0 Strongly Acidic</span><span>7 Neutral</span><span>14 Strongly Basic</span></div>
          </div>
          <div class="card">
            <h3 style="margin-top:0">Select Test Solution</h3>
            <div style="display:flex;flex-direction:column;gap:6px">
              ${SAMPLES.map((s, i) => `
                <button class="lesson-list-item ${s.name === cur.name ? "active" : ""}" data-smp="${i}" style="padding:8px 10px">
                  <span style="width:14px;height:14px;border-radius:99px;background:${phColor(s.pH)};flex-shrink:0"></span>
                  <span style="flex:1;font-size:12.8px">${esc(s.name)}</span>
                  <span class="chip" style="font-size:10.5px">pH ${s.pH}</span>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      `;
      container.querySelector("#labBackBtn")?.addEventListener("click", () => opts.onBack());
      container.querySelectorAll("[data-ind]").forEach(b => b.addEventListener("click", () => { ind = b.dataset.ind; paint(); }));
      container.querySelectorAll("[data-smp]").forEach(b => b.addEventListener("click", () => { cur = SAMPLES[Number(b.dataset.smp)]; paint(); }));
    };
    paint();
    return () => {};
  }

  /* ---------------- LAB 20: MAGNETIC FIELD LINES & SOLENOID ---------------- */
  function renderMagnetLab(container, opts) {
    let mode = "bar", turns = 6, current = 1.0;
    let compX = 520, compY = 120, dragging = false;
    let rafId = null;

    container.innerHTML = `
      <div class="row-between mb-2">
        <div class="row" style="gap:10px">
          <button class="btn btn-sm" id="labBackBtn">&larr; All Labs</button>
          <div>
            <h2 style="margin:0">🧲 NCERT Magnetic Field Lines &amp; Solenoid Lab</h2>
            <div class="muted" style="font-size:12.2px">Class 6 Ch 4, Class 8 Ch 4 &amp; Class 10 Ch 12 — Drag the compass around N/S poles!</div>
          </div>
        </div>
        <div class="row" style="gap:6px">
          <button class="btn btn-sm btn-primary" id="mgBarBtn">Bar Magnet</button>
          <button class="btn btn-sm" id="mgSolBtn">Solenoid Coil</button>
        </div>
      </div>
      <div class="grid-2" style="grid-template-columns:minmax(0,1.65fr) minmax(240px,0.85fr);gap:16px">
        <div class="card" style="padding:12px">
          <canvas id="mgCanvas" width="760" height="390" style="width:100%;height:auto;border-radius:12px;background:#070c1b;display:block;cursor:grab"></canvas>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Field Controls</h3>
          <div class="control-row"><label>Current Direction / Strength: <strong id="mgCurVal">+1.0 A</strong></label><input type="range" id="mgCur" min="-2" max="2" step="0.5" value="1" /></div>
          <div class="control-row mt-2"><label>Solenoid Turns: <strong id="mgTurnVal">6</strong></label><input type="range" id="mgTurns" min="3" max="12" value="6" /></div>
          <div class="quiz-explain mt-2" id="mgInfo" style="font-size:12.4px">
            <strong>Right-Hand Thumb Rule:</strong> Field lines always emerge from the <strong>North (N)</strong> pole and curve smoothly back into <strong>South (S)</strong> outside the magnet!
          </div>
        </div>
      </div>
    `;
    const cv = container.querySelector("#mgCanvas");
    const ctx = cv.getContext("2d");

    const getPos = (e) => {
      const r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (cv.width / r.width), y: (e.clientY - r.top) * (cv.height / r.height) };
    };
    cv.addEventListener("pointerdown", e => { dragging = true; const p = getPos(e); compX = p.x; compY = p.y; });
    cv.addEventListener("pointermove", e => { if (!dragging) return; const p = getPos(e); compX = p.x; compY = p.y; });
    window.addEventListener("pointerup", () => { dragging = false; });

    container.querySelector("#mgBarBtn").addEventListener("click", () => {
      mode = "bar";
      container.querySelector("#mgBarBtn").classList.add("btn-primary");
      container.querySelector("#mgSolBtn").classList.remove("btn-primary");
    });
    container.querySelector("#mgSolBtn").addEventListener("click", () => {
      mode = "solenoid";
      container.querySelector("#mgSolBtn").classList.add("btn-primary");
      container.querySelector("#mgBarBtn").classList.remove("btn-primary");
    });
    container.querySelector("#mgCur").addEventListener("input", e => {
      current = parseFloat(e.target.value);
      container.querySelector("#mgCurVal").textContent = `${current >= 0 ? "+" : ""}${current.toFixed(1)} A`;
    });
    container.querySelector("#mgTurns").addEventListener("input", e => {
      turns = parseInt(e.target.value, 10);
      container.querySelector("#mgTurnVal").textContent = String(turns);
    });
    container.querySelector("#labBackBtn").addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });

    const fieldAt = (x, y) => {
      const pol = current >= 0 ? 1 : -1;
      const strength = mode === "bar" ? 1 : Math.abs(current) * (turns / 6);
      const nX = 380 - 95 * pol, sX = 380 + 95 * pol, cy = 195;
      const dx1 = x - nX, dy1 = y - cy, d1 = Math.pow(dx1 * dx1 + dy1 * dy1 + 400, 1.5);
      const dx2 = x - sX, dy2 = y - cy, d2 = Math.pow(dx2 * dx2 + dy2 * dy2 + 400, 1.5);
      return { bx: strength * (dx1 / d1 - dx2 / d2), by: strength * (dy1 / d1 - dy2 / d2) };
    };

    const loop = (now) => {
      const t = now * 0.001;
      ctx.clearRect(0, 0, cv.width, cv.height);
      const pol = current >= 0 ? 1 : -1;

      // Animated curved field loops
      const loops = mode === "bar" ? 5 : Math.max(2, Math.round(Math.abs(current) * turns * 0.45));
      for (let i = 1; i <= loops; i++) {
        const ry = 38 + i * 28;
        [-1, 1].forEach(sign => {
          ctx.strokeStyle = `rgba(56,189,248,${0.25 + 0.45 / i})`;
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 8]);
          ctx.lineDashOffset = -t * 28 * pol;
          ctx.beginPath();
          ctx.ellipse(380, 195 + sign * (ry * 0.42), 110 + i * 28, ry * 0.72, 0, 0, Math.PI * 2);
          ctx.stroke();
        });
      }
      ctx.setLineDash([]);

      // Draw Bar Magnet or Solenoid
      if (mode === "bar") {
        ctx.fillStyle = pol > 0 ? "#ef4444" : "#2563eb";
        ctx.fillRect(280, 165, 100, 60);
        ctx.fillStyle = pol > 0 ? "#2563eb" : "#ef4444";
        ctx.fillRect(380, 165, 100, 60);
        ctx.fillStyle = "#fff"; ctx.font = "900 22px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(pol > 0 ? "N" : "S", 330, 203);
        ctx.fillText(pol > 0 ? "S" : "N", 430, 203);
      } else {
        ctx.fillStyle = "#475569"; ctx.fillRect(275, 178, 210, 34);
        for (let k = 0; k < turns; k++) {
          const sx = 285 + (k / Math.max(1, turns - 1)) * 190;
          ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.ellipse(sx, 195, 10, 36, 0, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = "#fde047"; ctx.font = "800 13px monospace"; ctx.textAlign = "center";
        ctx.fillText(current === 0 ? "CURRENT OFF (0 A)" : `ELECTROMAGNET • ${pol > 0 ? "N ←—— S" : "S ——→ N"}`, 380, 146);
      }

      // Draggable compass needle aligned smoothly to B-field
      const B = fieldAt(compX, compY);
      const ang = Math.atan2(B.by, B.bx);
      ctx.save(); ctx.translate(compX, compY);
      ctx.fillStyle = "rgba(15,23,42,0.9)"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.rotate(ang);
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(-4, -6); ctx.lineTo(-4, 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(4, -6); ctx.lineTo(4, 6); ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.fillStyle = "#fde047"; ctx.font = "700 11px sans-serif"; ctx.textAlign = "center";
      ctx.fillText("Drag Compass", compX, compY + 42);
      ctx.textAlign = "left";

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  /* ---------------- LAB 21: STATES OF MATTER & LATENT HEAT ---------------- */
  function renderStatesLab(container, opts) {
    let tempC = -10;
    let rafId = null;
    const parts = Array.from({ length: 30 }, (_, i) => ({
      bx: 95 + (i % 6) * 44,
      by: 245 + Math.floor(i / 6) * 26,
      x: 95 + (i % 6) * 44,
      y: 245 + Math.floor(i / 6) * 26,
      vx: (Math.random() - 0.5) * 3,
      vy: (Math.random() - 0.5) * 3
    }));

    container.innerHTML = `
      <div class="row-between mb-2">
        <div class="row" style="gap:10px">
          <button class="btn btn-sm" id="labBackBtn">&larr; All Labs</button>
          <div>
            <h2 style="margin:0">🌡️ NCERT States of Matter &amp; Latent Heat Lab</h2>
            <div class="muted" style="font-size:12.2px">Class 6 Ch 8, Class 8 Ch 7 &amp; Class 9 Ch 1 — Heat water from −25°C to 130°C!</div>
          </div>
        </div>
        <span class="chip primary" id="stBadge">SOLID (ICE)</span>
      </div>
      <div class="grid-2" style="grid-template-columns:minmax(0,1.65fr) minmax(240px,0.85fr);gap:16px">
        <div class="card" style="padding:12px">
          <canvas id="stCanvas" width="760" height="390" style="width:100%;height:auto;border-radius:12px;background:#070c1b;display:block"></canvas>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Thermal Controls</h3>
          <div class="control-row">
            <label>Temperature: <strong id="stTempLbl">−10°C (263.15 K)</strong></label>
            <input type="range" id="stTemp" min="-25" max="130" value="-10" />
          </div>
          <div class="row mt-2" style="gap:6px;flex-wrap:wrap">
            <button class="btn btn-sm" data-stpreset="-15">🧊 Ice (−15°C)</button>
            <button class="btn btn-sm" data-stpreset="0">💧 Melting (0°C)</button>
            <button class="btn btn-sm" data-stpreset="45">💦 Liquid (45°C)</button>
            <button class="btn btn-sm" data-stpreset="100">♨️ Boiling (100°C)</button>
            <button class="btn btn-sm" data-stpreset="125">☁️ Steam (125°C)</button>
          </div>
          <div class="quiz-explain mt-2" style="font-size:12.3px" id="stExplain">
            <strong>Latent Heat:</strong> Temperature stays FLAT at <strong>0°C (Fusion)</strong> &amp; <strong>100°C (Vaporisation)</strong> while heat breaks inter-particle bonds!
          </div>
        </div>
      </div>
    `;
    const cv = container.querySelector("#stCanvas");
    const ctx = cv.getContext("2d");

    const updateUI = () => {
      const k = (tempC + 273.15).toFixed(2);
      container.querySelector("#stTempLbl").textContent = `${tempC}°C (${k} K)`;
      const badge = tempC < 0 ? "SOLID (ICE)" : tempC === 0 ? "MELTING PLATEAU (0°C)" : tempC < 100 ? "LIQUID (WATER)" : tempC === 100 ? "BOILING PLATEAU (100°C)" : "GAS (STEAM)";
      container.querySelector("#stBadge").textContent = badge;
    };
    updateUI();

    container.querySelector("#stTemp").addEventListener("input", e => { tempC = Number(e.target.value); updateUI(); });
    container.querySelectorAll("[data-stpreset]").forEach(b => b.addEventListener("click", () => {
      tempC = Number(b.dataset.stpreset);
      container.querySelector("#stTemp").value = String(tempC);
      updateUI();
    }));
    container.querySelector("#labBackBtn").addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });

    const loop = (now) => {
      const t = now * 0.001;
      ctx.clearRect(0, 0, cv.width, cv.height);
      // Chamber box
      ctx.strokeStyle = "#64748b"; ctx.lineWidth = 3;
      ctx.strokeRect(48, 48, 330, 310);

      // Move particles based on state
      parts.forEach((p, idx) => {
        if (tempC < 0) {
          const vib = 1.4 + (tempC + 25) * 0.08;
          p.x = p.bx + Math.sin(t * 14 + idx * 1.7) * vib;
          p.y = p.by + Math.cos(t * 13 + idx * 2.1) * vib;
          ctx.fillStyle = "#67e8f9";
        } else if (tempC < 100) {
          const spd = 0.8 + (tempC / 100) * 2.2;
          p.x += p.vx * spd; p.y += p.vy * spd;
          if (p.x < 62 || p.x > 364) p.vx *= -1;
          if (p.y < 168 || p.y > 346) p.vy *= -1;
          p.x = Math.max(62, Math.min(364, p.x)); p.y = Math.max(168, Math.min(346, p.y));
          ctx.fillStyle = "#38bdf8";
        } else {
          const spd = 2.6 + (tempC - 100) * 0.08;
          p.x += p.vx * spd; p.y += p.vy * spd;
          if (p.x < 62 || p.x > 364) p.vx *= -1;
          if (p.y < 62 || p.y > 346) p.vy *= -1;
          p.x = Math.max(62, Math.min(364, p.x)); p.y = Math.max(62, Math.min(346, p.y));
          ctx.fillStyle = "#f472b6";
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2); ctx.fill();
      });

      // Heating curve chart on right
      const gx = 420, gy = 310, gw = 300, gh = 220;
      ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();
      ctx.fillStyle = "#cbd5e1"; ctx.font = "700 11px sans-serif";
      ctx.fillText("Heating Curve (Temp vs Heat)", gx + 65, gy - gh - 12);
      ctx.fillText("Heat Added →", gx + gw - 76, gy + 20);
      const pts = [[0,-25],[0.15,0],[0.33,0],[0.62,100],[0.82,100],[1,130]];
      const mapX = f => gx + f * gw, mapY = tc => gy - ((tc + 30) / 170) * gh;
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.2; ctx.beginPath();
      pts.forEach(([f, tc], i) => { if (i === 0) ctx.moveTo(mapX(f), mapY(tc)); else ctx.lineTo(mapX(f), mapY(tc)); });
      ctx.stroke();

      // Current temp dot
      const fNow = tempC < 0 ? ((tempC + 25) / 25) * 0.15 : tempC === 0 ? 0.24 : tempC < 100 ? 0.33 + (tempC / 100) * 0.29 : tempC === 100 ? 0.72 : 0.82 + ((tempC - 100) / 30) * 0.18;
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(mapX(fNow), mapY(tempC), 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e2e8f0"; ctx.font = "700 11px monospace";
      ctx.fillText("0°C Melting", mapX(0.16), mapY(0) + 16);
      ctx.fillText("100°C Boiling", mapX(0.60), mapY(100) - 10);

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  /* ---------------- LAB 22: NCERT MATHS EXPLORER LAB ---------------- */
  function renderMathsLab(container, opts) {
    let tab = "heron";
    let a = 6, b = 8, c = 10;
    let qa = 1, qb = -5, qc = 6;
    let angle = 30, dist = 40;

    const paint = () => {
      container.innerHTML = `
        <div class="row-between mb-2">
          <div class="row" style="gap:10px">
            <button class="btn btn-sm" id="labBackBtn">&larr; All Labs</button>
            <div>
              <h2 style="margin:0">📐 NCERT Maths Explorer Lab</h2>
              <div class="muted" style="font-size:12.2px">Class 8 Pythagoras, Class 9 Heron's Formula, Class 10 Quadratics &amp; Trigonometry!</div>
            </div>
          </div>
          <div class="row" style="gap:6px">
            <button class="btn btn-sm ${tab === "heron" ? "btn-primary" : ""}" data-mt="heron">Heron / Pythagoras</button>
            <button class="btn btn-sm ${tab === "quad" ? "btn-primary" : ""}" data-mt="quad">Quadratic Δ</button>
            <button class="btn btn-sm ${tab === "trig" ? "btn-primary" : ""}" data-mt="trig">Heights &amp; Trig</button>
          </div>
        </div>
        <div class="grid-2" style="grid-template-columns:minmax(0,1.55fr) minmax(250px,0.9fr);gap:16px">
          <div class="card" style="padding:12px">
            <canvas id="mtCanvas" width="760" height="390" style="width:100%;height:auto;border-radius:12px;background:#070c1b;display:block"></canvas>
          </div>
          <div class="card" id="mtControls"></div>
        </div>
      `;
      const cv = container.querySelector("#mtCanvas");
      const ctx = cv.getContext("2d");
      const ctrl = container.querySelector("#mtControls");

      if (tab === "heron") {
        const valid = a + b > c && a + c > b && b + c > a;
        const s = (a + b + c) / 2;
        const area = valid ? Math.sqrt(s * (s - a) * (s - b) * (s - c)) : 0;
        const sides = [a, b, c].sort((x, y) => x - y);
        const isRight = valid && Math.abs(sides[0] * sides[0] + sides[1] * sides[1] - sides[2] * sides[2]) < 0.05;
        ctrl.innerHTML = `
          <h3 style="margin-top:0">Triangle Sides</h3>
          <div class="control-row"><label>Side a: <strong>${a}</strong></label><input type="range" id="ha" min="2" max="15" value="${a}"/></div>
          <div class="control-row mt-1"><label>Side b: <strong>${b}</strong></label><input type="range" id="hb" min="2" max="15" value="${b}"/></div>
          <div class="control-row mt-1"><label>Side c: <strong>${c}</strong></label><input type="range" id="hc" min="2" max="15" value="${c}"/></div>
          <div class="quiz-explain mt-2" style="font-size:12.6px">
            ${valid ? `<strong>s = ${s.toFixed(1)}</strong><br/>Heron's Area = <strong>${area.toFixed(2)} sq units</strong><br/>${isRight ? "✅ Exact Right Triangle (a² + b² = c²)!" : "Check: a²+b² = c² for right triangles."}` : "⚠️ Invalid triangle — sum of any 2 sides must exceed the 3rd!"}
          </div>
        `;
        if (valid) {
          const scale = 280 / Math.max(a, b, c);
          const x0 = 240, y0 = 310, x1 = x0 + c * scale, y1 = y0;
          const xLoc = (b * b + c * c - a * a) / (2 * c);
          const yLoc = Math.sqrt(Math.max(0, b * b - xLoc * xLoc));
          const x2 = x0 + xLoc * scale, y2 = y0 - yLoc * scale;
          ctx.fillStyle = "rgba(245,158,11,0.22)"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#fff"; ctx.font = "800 14px sans-serif";
          ctx.fillText(`c = ${c}`, (x0 + x1) / 2 - 14, y0 + 24);
          ctx.fillText(`b = ${b}`, (x0 + x2) / 2 - 36, (y0 + y2) / 2);
          ctx.fillText(`a = ${a}`, (x1 + x2) / 2 + 12, (y1 + y2) / 2);
        }
        ctrl.querySelector("#ha").oninput = e => { a = Number(e.target.value); paint(); };
        ctrl.querySelector("#hb").oninput = e => { b = Number(e.target.value); paint(); };
        ctrl.querySelector("#hc").oninput = e => { c = Number(e.target.value); paint(); };
      } else if (tab === "quad") {
        const disc = qb * qb - 4 * qa * qc;
        const roots = disc > 0
          ? `${((-qb + Math.sqrt(disc)) / (2 * qa)).toFixed(2)}, ${((-qb - Math.sqrt(disc)) / (2 * qa)).toFixed(2)}`
          : disc === 0 ? `${(-qb / (2 * qa)).toFixed(2)} (equal)` : "No real roots";
        ctrl.innerHTML = `
          <h3 style="margin-top:0">${qa}x² ${qb >= 0 ? "+" : ""}${qb}x ${qc >= 0 ? "+" : ""}${qc} = 0</h3>
          <div class="control-row"><label>a: <strong>${qa}</strong></label><input type="range" id="qa" min="-3" max="3" step="1" value="${qa}"/></div>
          <div class="control-row mt-1"><label>b: <strong>${qb}</strong></label><input type="range" id="qb" min="-10" max="10" value="${qb}"/></div>
          <div class="control-row mt-1"><label>c: <strong>${qc}</strong></label><input type="range" id="qc" min="-10" max="10" value="${qc}"/></div>
          <div class="quiz-explain mt-2" style="font-size:12.6px">
            <strong>Δ = b² − 4ac = ${disc}</strong><br/>
            Nature: <strong>${disc > 0 ? "2 distinct real roots" : disc === 0 ? "2 equal real roots" : "Imaginary roots"}</strong><br/>
            Roots: <strong>${roots}</strong>
          </div>
        `;
        const ox = 380, oy = 195, sx = 32, sy = 18;
        ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(40, oy); ctx.lineTo(720, oy); ctx.moveTo(ox, 20); ctx.lineTo(ox, 370); ctx.stroke();
        ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3; ctx.beginPath();
        for (let px = -10; px <= 10; px += 0.1) {
          const y = qa * px * px + qb * px + qc;
          const cx = ox + px * sx, cy = oy - y * sy;
          if (px === -10) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
        }
        ctx.stroke();
        ctrl.querySelector("#qa").oninput = e => { const v = Number(e.target.value); qa = v === 0 ? 1 : v; paint(); };
        ctrl.querySelector("#qb").oninput = e => { qb = Number(e.target.value); paint(); };
        ctrl.querySelector("#qc").oninput = e => { qc = Number(e.target.value); paint(); };
      } else {
        const rad = angle * Math.PI / 180;
        const h = dist * Math.tan(rad);
        ctrl.innerHTML = `
          <h3 style="margin-top:0">Heights &amp; Distances</h3>
          <div class="control-row"><label>Angle of Elevation (θ): <strong>${angle}°</strong></label><input type="range" id="ta" min="15" max="75" value="${angle}"/></div>
          <div class="control-row mt-1"><label>Base Distance (d): <strong>${dist} m</strong></label><input type="range" id="td" min="10" max="100" value="${dist}"/></div>
          <div class="quiz-explain mt-2" style="font-size:12.6px">
            <strong>tan(${angle}°) = Height ÷ ${dist}</strong><br/>
            Tower Height = <strong>${h.toFixed(2)} m</strong><br/>
            Line of Sight = <strong>${(dist / Math.cos(rad)).toFixed(2)} m</strong>
          </div>
        `;
        const x0 = 160, y0 = 330, w = Math.min(420, dist * 4.2), hp = Math.min(265, h * 3.1);
        ctx.fillStyle = "#334155"; ctx.fillRect(x0 + w - 18, y0 - hp, 36, hp);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + w, y0); ctx.lineTo(x0 + w, y0 - hp); ctx.closePath(); ctx.stroke();
        ctx.fillStyle = "#67e8f9"; ctx.font = "800 14px sans-serif";
        ctx.fillText(`θ = ${angle}°`, x0 + 24, y0 - 12);
        ctx.fillText(`d = ${dist} m`, x0 + w / 2 - 22, y0 + 22);
        ctx.fillText(`h = ${h.toFixed(1)} m`, x0 + w + 24, y0 - hp / 2);
        ctrl.querySelector("#ta").oninput = e => { angle = Number(e.target.value); paint(); };
        ctrl.querySelector("#td").oninput = e => { dist = Number(e.target.value); paint(); };
      }

      container.querySelector("#labBackBtn")?.addEventListener("click", () => opts.onBack());
      container.querySelectorAll("[data-mt]").forEach(b => b.addEventListener("click", () => { tab = b.dataset.mt; paint(); }));
    };
    paint();
    return () => {};
  }

  // Register mount & stop cleanly on top of AtlasLabs chain
  const prevMount = window.AtlasLabs.mount;
  const prevStop = window.AtlasLabs.stopActive;
  let activeClean = null;
  window.AtlasLabs.stopActive = function () {
    if (typeof activeClean === "function") { try { activeClean(); } catch (_) {} activeClean = null; }
    prevStop();
  };
  window.AtlasLabs.mount = function (labId, container, opts) {
    const map = {
      "ncert-ph": renderPhLab,
      "ncert-magnet": renderMagnetLab,
      "ncert-states": renderStatesLab,
      "ncert-coord": renderMathsLab
    };
    if (map[labId]) {
      window.AtlasLabs.stopActive();
      if (opts?.onXP) opts.onXP(12, `lab:${labId}`, true);
      activeClean = map[labId](container, opts);
      return;
    }
    return prevMount(labId, container, opts);
  };
})();
