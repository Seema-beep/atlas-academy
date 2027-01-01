/* =====================================================================
   ATLAS ACADEMY — Upgraded Interactive Labs (Labs 9 & 10)
   - Lab 9: Chemical Reaction Sandbox (live particles, pH, temp)
   - Lab 10: Ohm's Law & Circuit Builder (animated electron current)
   ===================================================================== */

(() => {
  if (!window.AtlasLabs) return;

  const extraUpgrades = [
    {
      id: "reactions",
      icon: "🧪",
      name: "Chemical Reaction Sandbox",
      tag: "Chemistry",
      color: "#10b981",
      desc: "Mix virtual reagents and watch live bubbling, sparks, pH shifts, and balanced equations."
    },
    {
      id: "circuits",
      icon: "⚡",
      name: "Circuit & Ohm's Law Lab",
      tag: "Physics",
      color: "#fbbf24",
      desc: "Build series or parallel circuits and watch electron speed and bulb glow react to voltage & resistance."
    }
  ];

  extraUpgrades.forEach(l => {
    if (!window.AtlasLabs.LAB_CATALOG.some(x => x.id === l.id)) {
      window.AtlasLabs.LAB_CATALOG.push(l);
    }
  });

  function labShell(title, subtitle, bodyHtml) {
    return `
      <div class="view-header">
        <div>
          <button class="btn btn-sm btn-ghost mb-1" id="labBackBtn">&larr; All Labs</button>
          <h1 class="view-title">${title}</h1>
          <p class="view-sub">${subtitle}</p>
        </div>
        <div class="kaaji-chip">
          <img src="assets/kaaji-lab.jpg" alt="Kaaji" onerror="this.style.display='none'" />
          <span>Kaaji's Lab Guide</span>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  /* -------------------------------------------------------------------
     LAB 9: CHEMICAL REACTION SANDBOX
     ------------------------------------------------------------------- */
  function renderReactions(container) {
    const REACTIONS = [
      {
        id: "neutral",
        name: "HCl + NaOH (Acid + Base)",
        eq: "HCl + NaOH  →  NaCl + H₂O",
        type: "Neutralization • Exothermic",
        ph: 7.0,
        tempDelta: +14,
        color: "#38bdf8",
        particle: "#e0f2fe",
        bubbles: 35,
        fact: "Strong acid and strong base neutralize each other into harmless table salt water — releasing heat!"
      },
      {
        id: "baking",
        name: "Vinegar + Baking Soda",
        eq: "CH₃COOH + NaHCO₃  →  CH₃COONa + H₂O + CO₂↑",
        type: "Acid-Carbonate • Endothermic",
        ph: 6.2,
        tempDelta: -5,
        color: "#67e8f9",
        particle: "#ffffff",
        bubbles: 75,
        fact: "Produces rapid fizzing CO₂ gas bubbles while slightly cooling the beaker (endothermic)!"
      },
      {
        id: "sodium",
        name: "Sodium + Water (Na + H₂O)",
        eq: "2 Na + 2 H₂O  →  2 NaOH + H₂↑",
        type: "Single Replacement • Very Exothermic",
        ph: 13.0,
        tempDelta: +48,
        color: "#c084fc",
        particle: "#fde047",
        bubbles: 85,
        fact: "Alkali metal sodium reacts violently with water, releasing flammable hydrogen gas and alkaline NaOH!"
      },
      {
        id: "water",
        name: "Hydrogen + Oxygen (H₂ + O₂)",
        eq: "2 H₂ + O₂  →  2 H₂O + Energy",
        type: "Synthesis / Combustion • Exothermic",
        ph: 7.0,
        tempDelta: +95,
        color: "#60a5fa",
        particle: "#fb923c",
        bubbles: 60,
        fact: "Clean combustion! Hydrogen combines with oxygen to form pure water vapor and bright energy."
      },
      {
        id: "copper",
        name: "Iron + Copper Sulfate",
        eq: "Fe + CuSO₄  →  FeSO₄ + Cu↓",
        type: "Displacement • Color Shift",
        ph: 5.5,
        tempDelta: +7,
        color: "#34d399",
        particle: "#f97316",
        bubbles: 22,
        fact: "More reactive iron displaces copper, shifting the blue solution pale green as orange copper deposits."
      }
    ];

    let cur = REACTIONS[0];
    let reacting = false;
    let progress = 0;
    let particles = [];
    let rafId = null;

    container.innerHTML = labShell(
      "🧪 Chemical Reaction Sandbox",
      "Pick a classic reaction and ignite the beaker — observe bubbling, color shifts, pH, and temperature changes.",
      `
      <div class="lab-grid-layout">
        <div class="card" style="padding:12px">
          <div class="lab-canvas-wrap">
            <canvas id="rxCanvas" width="840" height="440"></canvas>
          </div>
          <div class="formula-box mt-2" id="rxEq" style="font-size:15px; text-align:center">${cur.eq}</div>
          <div class="grid-3 mt-1" style="gap:10px">
            <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">Final pH</div><div class="mono" style="font-size:20px; font-weight:800" id="rxPH">${cur.ph.toFixed(1)}</div></div>
            <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">Temperature</div><div class="mono" style="font-size:20px; font-weight:800" id="rxTemp">25.0 °C</div></div>
            <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">Energy Type</div><div style="font-size:12.5px; font-weight:750" id="rxType">${cur.type}</div></div>
          </div>
        </div>
        <div class="card lab-controls">
          <h3>Choose Reaction</h3>
          <div style="display:flex; flex-direction:column; gap:6px" id="rxList">
            ${REACTIONS.map((r, i) => `<button class="lesson-list-item ${i === 0 ? "active" : ""}" data-rx="${i}">${r.name}</button>`).join("")}
          </div>
          <div class="row mt-2">
            <button class="btn btn-primary" id="rxRunBtn" style="flex:1">⚗️ Mix Reagents!</button>
            <button class="btn" id="rxResetBtn">Reset</button>
          </div>
          <div class="quiz-explain mt-2" id="rxFact">${cur.fact}</div>
        </div>
      </div>`
    );

    const $ = id => container.querySelector(id);
    const canvas = $("#rxCanvas");
    const ctx = canvas.getContext("2d");

    function triggerReaction() {
      reacting = true;
      progress = 0;
      particles = Array.from({ length: cur.bubbles }, () => ({
        x: 325 + Math.random() * 190,
        y: 350 - Math.random() * 70,
        vy: -(1.2 + Math.random() * 3.4),
        vx: (Math.random() - 0.5) * 1.4,
        r: 2.5 + Math.random() * 5.5,
        life: 0.4 + Math.random() * 0.8
      }));
    }

    function draw() {
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = "#070c1a";
      ctx.fillRect(0, 0, W, H);

      // Lab bench
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(0, 385, W, H - 385);
      ctx.fillStyle = "#334155";
      ctx.fillRect(0, 385, W, 4);

      if (reacting && progress < 1) progress = Math.min(1, progress + 0.012);

      // Beaker glow when exothermic
      if (reacting && cur.tempDelta > 10) {
        const glow = ctx.createRadialGradient(420, 290, 20, 420, 290, 175);
        glow.addColorStop(0, cur.color + "55");
        glow.addColorStop(1, cur.color + "00");
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(420, 290, 175, 0, Math.PI * 2); ctx.fill();
      }

      // Liquid inside beaker
      ctx.fillStyle = reacting ? cur.color + "cc" : "#3b82f688";
      ctx.beginPath();
      ctx.roundRect(304, 240, 232, 138, [4, 4, 18, 18]);
      ctx.fill();

      // Meniscus highlight
      ctx.fillStyle = "rgba(255,255,255,0.2)";
      ctx.fillRect(308, 240, 224, 5);

      // Particles / bubbles / sparks
      if (reacting) {
        particles.forEach(p => {
          p.y += p.vy; p.x += p.vx;
          if (p.y < 140 || p.x < 306 || p.x > 534) {
            p.x = 325 + Math.random() * 190;
            p.y = 365;
          }
          ctx.fillStyle = cur.particle;
          ctx.globalAlpha = p.y < 238 ? 0.55 : 0.9;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1;
      }

      // Glass beaker outline
      ctx.strokeStyle = "rgba(226,232,240,0.75)";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(295, 130); ctx.lineTo(300, 366);
      ctx.quadraticCurveTo(300, 384, 318, 384);
      ctx.lineTo(522, 384);
      ctx.quadraticCurveTo(540, 384, 540, 366);
      ctx.lineTo(545, 130);
      ctx.stroke();

      // Graduation ticks
      ctx.strokeStyle = "rgba(226,232,240,0.35)";
      ctx.lineWidth = 2;
      for (let y = 180; y <= 340; y += 36) {
        ctx.beginPath(); ctx.moveTo(310, y); ctx.lineTo(334, y); ctx.stroke();
      }

      // Thermometer on right
      const curTemp = 25 + cur.tempDelta * progress;
      const fillH = Math.max(18, Math.min(180, (curTemp + 10) * 1.45));
      ctx.fillStyle = "#0f172a"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(625, 145, 22, 200, 11); ctx.fill(); ctx.stroke();
      ctx.fillStyle = curTemp > 30 ? "#ef4444" : curTemp < 23 ? "#38bdf8" : "#f59e0b";
      ctx.beginPath(); ctx.roundRect(629, 340 - fillH, 14, fillH, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(636, 355, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e2e8f0"; ctx.font = "bold 14px monospace";
      ctx.fillText(`${curTemp.toFixed(1)}°C`, 666, 250);

      // Update numeric cards
      $("#rxTemp").textContent = `${curTemp.toFixed(1)} °C`;
      const dispPH = 7 + (cur.ph - 7) * progress;
      $("#rxPH").textContent = dispPH.toFixed(1);

      rafId = requestAnimationFrame(draw);
    }

    container.querySelectorAll("[data-rx]").forEach(btn => {
      btn.addEventListener("click", () => {
        container.querySelectorAll("[data-rx]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        cur = REACTIONS[parseInt(btn.dataset.rx, 10)];
        reacting = false; progress = 0; particles = [];
        $("#rxEq").textContent = cur.eq;
        $("#rxType").textContent = cur.type;
        $("#rxFact").textContent = cur.fact;
        $("#rxPH").textContent = "7.0";
        $("#rxTemp").textContent = "25.0 °C";
      });
    });
    $("#rxRunBtn").addEventListener("click", triggerReaction);
    $("#rxResetBtn").addEventListener("click", () => { reacting = false; progress = 0; particles = []; });

    rafId = requestAnimationFrame(draw);
    return () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  /* -------------------------------------------------------------------
     LAB 10: OHM'S LAW & CIRCUIT BUILDER
     ------------------------------------------------------------------- */
  function renderCircuits(container) {
    let V = 12, R1 = 10, R2 = 10, mode = "single", switchOn = true;
    let rafId = null, offset = 0;

    container.innerHTML = labShell(
      "⚡ Ohm's Law & Live Circuit Lab",
      "Adjust Voltage, Resistance, and Series/Parallel mode to see real electron flow speed and lightbulb wattage.",
      `
      <div class="lab-grid-layout">
        <div class="card" style="padding:12px">
          <div class="lab-canvas-wrap">
            <canvas id="circCanvas" width="840" height="440"></canvas>
          </div>
          <div class="grid-4 mt-2" style="gap:10px">
            <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">Total Resistance</div><div class="mono" style="font-size:19px;font-weight:800" id="cRtot">10.0 Ω</div></div>
            <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">Current (I = V/R)</div><div class="mono" style="font-size:19px;font-weight:800;color:#22d3ee" id="cCurr">1.20 A</div></div>
            <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">Power (P = V·I)</div><div class="mono" style="font-size:19px;font-weight:800;color:#fde047" id="cPow">14.4 W</div></div>
            <div class="card" style="padding:10px"><div class="muted" style="font-size:11px">Switch</div><div style="font-size:16px;font-weight:800;color:#10b981" id="cStat">CLOSED</div></div>
          </div>
        </div>
        <div class="card lab-controls">
          <div class="control-row">
            <label>Circuit Mode</label>
            <select id="cMode">
              <option value="single">Single Bulb (R₁)</option>
              <option value="series">Two Bulbs in Series (R₁ + R₂)</option>
              <option value="parallel">Two Bulbs in Parallel (1/R₁ + 1/R₂)</option>
            </select>
          </div>
          <div class="control-row">
            <label>Battery Voltage (V) <span id="cVVal">12 V</span></label>
            <input type="range" id="cV" min="1.5" max="24" step="0.5" value="12" />
          </div>
          <div class="control-row">
            <label>Resistor / Bulb 1 (R₁) <span id="cR1Val">10 Ω</span></label>
            <input type="range" id="cR1" min="2" max="50" step="1" value="10" />
          </div>
          <div class="control-row" id="cR2Wrap">
            <label>Resistor / Bulb 2 (R₂) <span id="cR2Val">10 Ω</span></label>
            <input type="range" id="cR2" min="2" max="50" step="1" value="10" />
          </div>
          <button class="btn btn-primary mt-1" id="cSwitchBtn">Open / Close Switch</button>
          <div class="quiz-explain mt-1">
            Notice: Adding a second bulb in <strong>parallel</strong> drops total resistance and makes BOTH bulbs shine at full voltage! In <strong>series</strong>, resistance doubles and both dim.
          </div>
        </div>
      </div>`
    );

    const $ = id => container.querySelector(id);
    const canvas = $("#circCanvas");
    const ctx = canvas.getContext("2d");

    function calc() {
      const Rt = mode === "single" ? R1 : mode === "series" ? R1 + R2 : (R1 * R2) / (R1 + R2);
      const I = switchOn ? V / Rt : 0;
      const P = V * I;
      return { Rt, I, P };
    }

    function updateReadout() {
      $("#cVVal").textContent = `${V} V`;
      $("#cR1Val").textContent = `${R1} Ω`;
      $("#cR2Val").textContent = `${R2} Ω`;
      $("#cR2Wrap").style.display = mode === "single" ? "none" : "flex";
      const { Rt, I, P } = calc();
      $("#cRtot").textContent = `${Rt.toFixed(1)} Ω`;
      $("#cCurr").textContent = `${I.toFixed(2)} A`;
      $("#cPow").textContent = `${P.toFixed(1)} W`;
      $("#cStat").textContent = switchOn ? "CLOSED" : "OPEN";
      $("#cStat").style.color = switchOn ? "#10b981" : "#f87171";
    }

    function drawBulb(x, y, power) {
      const bright = Math.min(1, power / 28);
      if (bright > 0.02) {
        const g = ctx.createRadialGradient(x, y, 4, x, y, 32 + bright * 68);
        g.addColorStop(0, `rgba(253,224,71,${0.3 + bright * 0.65})`);
        g.addColorStop(1, "rgba(253,224,71,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, 32 + bright * 68, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = `rgba(253,224,71,${0.12 + bright * 0.85})`;
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#475569"; ctx.fillRect(x - 10, y + 24, 20, 10);
    }

    function draw() {
      const W = canvas.width, H = canvas.height;
      const { I, P } = calc();
      ctx.fillStyle = "#060b18"; ctx.fillRect(0, 0, W, H);

      // Main loop wires
      ctx.strokeStyle = "#475569"; ctx.lineWidth = 6;
      ctx.strokeRect(180, 105, 480, 230);

      // Parallel inner branch wire
      if (mode === "parallel") {
        ctx.beginPath(); ctx.moveTo(420, 105); ctx.lineTo(420, 335); ctx.stroke();
      }

      // Electron flow animation dots around loop
      if (switchOn && I > 0) {
        offset = (offset + Math.min(8, I * 1.4)) % 40;
        ctx.fillStyle = "#38bdf8";
        for (let x = 180 + offset; x <= 660; x += 40) {
          ctx.beginPath(); ctx.arc(x, 105, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(840 - x, 335, 4.5, 0, Math.PI * 2); ctx.fill();
        }
        for (let y = 105 + (offset % 40); y <= 335; y += 40) {
          ctx.beginPath(); ctx.arc(660, y, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(180, 440 - y, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Battery on left
      ctx.fillStyle = "#1e293b"; ctx.strokeStyle = "#6366f1"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(142, 175, 76, 90, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fde047"; ctx.font = "bold 16px monospace"; ctx.textAlign = "center";
      ctx.fillText(`${V}V`, 180, 224);
      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 11px sans-serif";
      ctx.fillText("BATTERY", 180, 244);

      // Bulbs
      if (mode === "single") {
        drawBulb(420, 105, P);
      } else if (mode === "series") {
        drawBulb(340, 105, switchOn ? I * I * R1 : 0);
        drawBulb(510, 105, switchOn ? I * I * R2 : 0);
      } else {
        drawBulb(420, 220, switchOn ? (V * V) / R1 : 0);
        drawBulb(660, 220, switchOn ? (V * V) / R2 : 0);
      }

      // Switch gap indicator at bottom
      ctx.fillStyle = switchOn ? "#10b981" : "#060b18";
      ctx.fillRect(380, 326, 80, 18);
      if (!switchOn) {
        ctx.strokeStyle = "#f87171"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(380, 335); ctx.lineTo(445, 300); ctx.stroke();
      }
      ctx.fillStyle = "#cbd5e1"; ctx.font = "bold 12px sans-serif";
      ctx.fillText(switchOn ? "SWITCH CLOSED" : "SWITCH OPEN", 420, 368);
      ctx.textAlign = "left";

      rafId = requestAnimationFrame(draw);
    }

    $("#cMode").addEventListener("change", e => { mode = e.target.value; updateReadout(); });
    $("#cV").addEventListener("input", e => { V = parseFloat(e.target.value); updateReadout(); });
    $("#cR1").addEventListener("input", e => { R1 = parseFloat(e.target.value); updateReadout(); });
    $("#cR2").addEventListener("input", e => { R2 = parseFloat(e.target.value); updateReadout(); });
    $("#cSwitchBtn").addEventListener("click", () => { switchOn = !switchOn; updateReadout(); });

    updateReadout();
    rafId = requestAnimationFrame(draw);
    return () => { if (rafId) cancelAnimationFrame(rafId); };
  }

  /* Wrap AtlasLabs.mount to dispatch reactions & circuits seamlessly */
  const prevMount = window.AtlasLabs.mount;
  const prevStop = window.AtlasLabs.stopActive;
  let upCleanup = null;

  window.AtlasLabs.stopActive = function () {
    if (typeof upCleanup === "function") {
      try { upCleanup(); } catch (_) {}
      upCleanup = null;
    }
    prevStop();
  };

  window.AtlasLabs.mount = function (labId, container, opts) {
    window.AtlasLabs.stopActive();
    if (labId === "reactions" || labId === "circuits") {
      if (opts && opts.onXP) opts.onXP(10, `lab:${labId}`, true);
      upCleanup = labId === "reactions" ? renderReactions(container) : renderCircuits(container);
      const back = container.querySelector("#labBackBtn");
      if (back) back.addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });
      return;
    }
    return prevMount(labId, container, opts);
  };
})();
