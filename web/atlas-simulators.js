/* =====================================================================
   ATLAS ACADEMY — 6 Live Interactive STEM Simulators (33–38)
   33. Atlas Physics Simulator (Projectile, Gravity + Ohm's Law Circuit)
   34. Atlas Biology Explorer (3D Cell Organelles + Ecosystem Pyramid)
   35. Atlas Chemistry Molecular Studio (3D Molecules + Safe Reaction Mixer)
   36. Atlas Robotics Arena (Programmable Grid Robot w/ 3 Levels)
   37. Atlas Earth Observatory (3D Globe, Climate Sim & Earth Layers)
   38. Atlas Engineering Workshop (Bridge Stress/Load Sim + Simple Machines)
   ===================================================================== */

window.AtlasSimulators = (() => {
  let rafId = null;
  let roboTimer = null;

  function stop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (roboTimer) { clearInterval(roboTimer); roboTimer = null; }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function render(container, { onXP, toast, initialTab = "physics" }) {
    stop();
    let tab = initialTab;

    // Physics state
    let pAngle = 45, pSpeed = 26, pGrav = 9.81, pMode = "proj", cVolt = 12, cRes = 6, projT = 0;
    // Bio state
    let bMode = "cell", bPlant = true, bSelOrg = "nucleus", bProd = 100, bHerb = 40, bCarn = 12;
    // Chem state
    let molId = "h2o", rxIdx = 0;
    // Robotics state
    let roboLevel = 0, roboCmds = ["F", "F", "R", "F", "F"], roboRun = null;
    // Earth state
    let eCo2 = 420, eLayer = "crust";
    // Engineering state
    let brType = "truss", brLoad = 35, brSpan = 40, leverE = 2, leverL = 0.5;

    const ORGANELLES = [
      { id: "nucleus", name: "Nucleus", x: 0, y: 0, z: 0, r: 28, color: "#a855f7", fn: "Control centre holding DNA instructions for growth, repair & division." },
      { id: "mito", name: "Mitochondria", x: 64, y: -22, z: 32, r: 16, color: "#f97316", fn: "Powerhouse producing cellular ATP energy via aerobic respiration." },
      { id: "ribo", name: "Ribosomes", x: -55, y: 34, z: -26, r: 10, color: "#38bdf8", fn: "Tiny factories that assemble proteins from amino acids." },
      { id: "golgi", name: "Golgi Apparatus", x: -52, y: -38, z: 30, r: 15, color: "#facc15", fn: "Packages, modifies & ships proteins and lipids where needed." },
      { id: "vac", name: "Vacuole", x: 42, y: 42, z: -20, r: 18, color: "#22d3ee", fn: "Stores water, nutrients & maintains cell turgor pressure (huge in plants!)." },
      { id: "chloro", name: "Chloroplast (Plant)", x: 18, y: -62, z: -18, r: 15, color: "#10b981", fn: "Runs photosynthesis using sunlight, CO₂ & water to make glucose!" }
    ];

    const MOLECULES = {
      h2o: {
        name: "Water (H₂O)", angle: "104.5° Bent", bond: "Polar Covalent",
        atoms: [{ el: "O", x: 0, y: -12, z: 0, r: 24, c: "#ef4444" }, { el: "H", x: -54, y: 28, z: 0, r: 15, c: "#e2e8f0" }, { el: "H", x: 54, y: 28, z: 0, r: 15, c: "#e2e8f0" }],
        bonds: [[0, 1], [0, 2]]
      },
      co2: {
        name: "Carbon Dioxide (CO₂)", angle: "180° Linear", bond: "Double Covalent (O=C=O)",
        atoms: [{ el: "C", x: 0, y: 0, z: 0, r: 22, c: "#475569" }, { el: "O", x: -72, y: 0, z: 0, r: 20, c: "#ef4444" }, { el: "O", x: 72, y: 0, z: 0, r: 20, c: "#ef4444" }],
        bonds: [[0, 1], [0, 2]]
      },
      ch4: {
        name: "Methane (CH₄)", angle: "109.5° Tetrahedral", bond: "Non-polar Covalent",
        atoms: [
          { el: "C", x: 0, y: 0, z: 0, r: 22, c: "#475569" },
          { el: "H", x: 52, y: 52, z: 52, r: 14, c: "#e2e8f0" },
          { el: "H", x: -52, y: -52, z: 52, r: 14, c: "#e2e8f0" },
          { el: "H", x: -52, y: 52, z: -52, r: 14, c: "#e2e8f0" },
          { el: "H", x: 52, y: -52, z: -52, r: 14, c: "#e2e8f0" }
        ],
        bonds: [[0, 1], [0, 2], [0, 3], [0, 4]]
      },
      nh3: {
        name: "Ammonia (NH₃)", angle: "107° Trigonal Pyramidal", bond: "Polar Covalent",
        atoms: [
          { el: "N", x: 0, y: -22, z: 0, r: 22, c: "#3b82f6" },
          { el: "H", x: 56, y: 30, z: 24, r: 14, c: "#e2e8f0" },
          { el: "H", x: -56, y: 30, z: 24, r: 14, c: "#e2e8f0" },
          { el: "H", x: 0, y: 30, z: -56, r: 14, c: "#e2e8f0" }
        ],
        bonds: [[0, 1], [0, 2], [0, 3]]
      },
      o2: {
        name: "Oxygen (O₂)", angle: "180° Diatomic", bond: "Double Covalent (O=O)",
        atoms: [{ el: "O", x: -42, y: 0, z: 0, r: 24, c: "#ef4444" }, { el: "O", x: 42, y: 0, z: 0, r: 24, c: "#ef4444" }],
        bonds: [[0, 1]]
      }
    };

    const REACTIONS = [
      { name: "Neutralization (Acid + Base)", eq: "HCl + NaOH → NaCl + H₂O", type: "Exothermic", color: "#38bdf8", obs: "Temperature rises slightly; pH moves toward neutral 7 (safe salt water formed)." },
      { name: "Baking Soda + Vinegar", eq: "NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑", type: "Effervescence (Gas)", color: "#10b981", obs: "Vigorous fizzy bubbles of CO₂ gas released (extinguishes a glowing splint!)." },
      { name: "Combustion of Hydrogen", eq: "2H₂ + O₂ → 2H₂O + Energy", type: "Strongly Exothermic", color: "#f97316", obs: "Clean water vapor formed; releases large heat energy — powers rocket engines!" },
      { name: "Photosynthesis", eq: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂↑", type: "Endothermic (Light)", color: "#22c55e", obs: "Plants capture sunlight energy to produce glucose and release breathable oxygen." }
    ];

    const ROBO_LEVELS = [
      { name: "Level 1: First Steps", start: { x: 0, y: 2, d: 1 }, goal: { x: 4, y: 2 }, walls: ["2,1", "2,3"], gem: "2,2" },
      { name: "Level 2: Corner Turn", start: { x: 0, y: 4, d: 0 }, goal: { x: 4, y: 0 }, walls: ["1,4", "1,3", "1,2", "3,1", "3,2"], gem: "2,1" },
      { name: "Level 3: Maze Runner", start: { x: 0, y: 0, d: 1 }, goal: { x: 4, y: 4 }, walls: ["2,0", "2,1", "1,3", "2,3", "3,3"], gem: "4,2" }
    ];

    const LAYERS = {
      crust: { name: "Crust", depth: "0 – 70 km", temp: "~15°C to 400°C", color: "#10b981", info: "Solid rocky outer shell forming continents & ocean basins." },
      mantle: { name: "Mantle", depth: "70 – 2,900 km", temp: "500°C – 3,700°C", color: "#f97316", info: "Hot silicate rock flowing slowly by convection, driving plate tectonics!" },
      outer: { name: "Outer Core", depth: "2,900 – 5,150 km", temp: "4,400°C – 5,500°C", color: "#eab308", info: "Liquid iron & nickel generating Earth's protective magnetic field!" },
      inner: { name: "Inner Core", depth: "5,150 – 6,371 km", temp: "~5,700°C", color: "#ef4444", info: "Super-dense solid iron-nickel sphere under immense pressure." }
    };

    const paint = () => {
      stop();
      const TABS = [
        { id: "physics", label: "⚡ Physics Sim" },
        { id: "bio", label: "🧬 Biology 3D" },
        { id: "chem", label: "🧪 Chem Molecules" },
        { id: "robo", label: "🤖 Robotics Arena" },
        { id: "earth", label: "🌍 Earth Observatory" },
        { id: "eng", label: "🌉 Engineering Lab" }
      ];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🔬 Atlas STEM Simulators (33–38)</h1>
            <p class="view-sub">Live animated Physics, 3D Biology, 3D Molecular Chemistry, Programmable Robotics, Earth Climate &amp; Bridge Engineering labs!</p>
          </div>
          <span class="chip accent">6 Live Simulators</span>
        </div>
        <div class="row mb-2" style="gap:7px; flex-wrap:wrap">
          ${TABS.map(t => `<button type="button" class="wc-fpill ${tab === t.id ? "active" : ""}" data-simt="${t.id}">${t.label}</button>`).join("")}
        </div>
        <div id="simBody"></div>
      `;
      container.querySelectorAll("[data-simt]").forEach(b => b.onclick = () => { tab = b.dataset.simt; paint(); });
      const body = container.querySelector("#simBody");

      /* ========== 33. ATLAS PHYSICS SIMULATOR ========== */
      if (tab === "physics") {
        const rad = pAngle * Math.PI / 180;
        const tFlight = (2 * pSpeed * Math.sin(rad)) / pGrav;
        const maxH = (Math.pow(pSpeed * Math.sin(rad), 2)) / (2 * pGrav);
        const range = (Math.pow(pSpeed, 2) * Math.sin(2 * rad)) / pGrav;
        const amps = (cVolt / Math.max(1, cRes)).toFixed(2);
        const watts = (cVolt * (cVolt / Math.max(1, cRes))).toFixed(1);

        body.innerHTML = `
          <div class="row mb-2" style="gap:6px">
            <button type="button" class="btn btn-sm ${pMode === "proj" ? "btn-primary" : ""}" id="pmProj">🚀 Projectile &amp; Gravity</button>
            <button type="button" class="btn btn-sm ${pMode === "ohm" ? "btn-primary" : ""}" id="pmOhm">⚡ Electricity (Ohm's Law)</button>
          </div>
          ${pMode === "proj" ? `
            <div class="card mb-2" style="background:#060b18; padding:10px">
              <canvas id="phyCanvas" width="840" height="320" style="width:100%; height:auto; display:block"></canvas>
            </div>
            <div class="grid-3 mb-2" style="gap:10px">
              <div class="card" style="padding:12px"><label>Launch Angle: <strong>${pAngle}°</strong></label><input type="range" id="paRng" min="15" max="80" value="${pAngle}" style="width:100%" /></div>
              <div class="card" style="padding:12px"><label>Initial Speed: <strong>${pSpeed} m/s</strong></label><input type="range" id="psRng" min="10" max="42" value="${pSpeed}" style="width:100%" /></div>
              <div class="card" style="padding:12px"><label>Gravity Planet</label>
                <select id="pgSel" style="width:100%; margin-top:4px">
                  <option value="9.81" ${pGrav === 9.81 ? "selected" : ""}>🌍 Earth (9.81 m/s²)</option>
                  <option value="1.62" ${pGrav === 1.62 ? "selected" : ""}>🌙 Moon (1.62 m/s²)</option>
                  <option value="3.72" ${pGrav === 3.72 ? "selected" : ""}>🔴 Mars (3.72 m/s²)</option>
                  <option value="24.79" ${pGrav === 24.79 ? "selected" : ""}>🪐 Jupiter (24.79 m/s²)</option>
                </select>
              </div>
            </div>
            <div class="grid-3" style="gap:10px">
              <div class="card" style="text-align:center"><strong>Max Height</strong><div style="font-size:22px;color:#38bdf8;font-weight:800">${maxH.toFixed(1)} m</div></div>
              <div class="card" style="text-align:center"><strong>Range</strong><div style="font-size:22px;color:#10b981;font-weight:800">${range.toFixed(1)} m</div></div>
              <div class="card" style="text-align:center"><strong>Flight Time</strong><div style="font-size:22px;color:#fde047;font-weight:800">${tFlight.toFixed(2)} s</div></div>
            </div>
          ` : `
            <div class="card mb-2" style="background:#060b18; padding:10px">
              <canvas id="ohmCanvas" width="840" height="270" style="width:100%; height:auto; display:block"></canvas>
            </div>
            <div class="grid-2" style="gap:10px">
              <div class="card"><label>Voltage (V): <strong>${cVolt} V</strong></label><input type="range" id="ovRng" min="1" max="24" value="${cVolt}" style="width:100%" /></div>
              <div class="card"><label>Resistance (R): <strong>${cRes} Ω</strong></label><input type="range" id="orRng" min="1" max="24" value="${cRes}" style="width:100%" /></div>
            </div>
            <div class="grid-2 mt-2" style="gap:10px">
              <div class="card" style="text-align:center"><strong>Current (I = V / R)</strong><div style="font-size:26px;color:#38bdf8;font-weight:850">${amps} A</div></div>
              <div class="card" style="text-align:center"><strong>Power (P = V × I)</strong><div style="font-size:26px;color:#fde047;font-weight:850">${watts} W</div></div>
            </div>
          `}
        `;
        body.querySelector("#pmProj").onclick = () => { pMode = "proj"; paint(); };
        body.querySelector("#pmOhm").onclick = () => { pMode = "ohm"; paint(); };

        if (pMode === "proj") {
          body.querySelector("#paRng").oninput = e => { pAngle = Number(e.target.value); projT = 0; paint(); };
          body.querySelector("#psRng").oninput = e => { pSpeed = Number(e.target.value); projT = 0; paint(); };
          body.querySelector("#pgSel").onchange = e => { pGrav = Number(e.target.value); projT = 0; paint(); };
          const c = body.querySelector("#phyCanvas");
          const ctx = c.getContext("2d");
          let last = performance.now();
          const draw = (now) => {
            if (!c.isConnected) { stop(); return; }
            projT += (now - last) * 0.001; last = now;
            if (projT > tFlight + 0.6) projT = 0;
            ctx.fillStyle = "#060b18"; ctx.fillRect(0, 0, c.width, c.height);
            const gY = c.height - 36, oX = 52;
            const scale = Math.min(720 / Math.max(40, range), 240 / Math.max(15, maxH));
            ctx.strokeStyle = "#334155"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(20, gY); ctx.lineTo(c.width - 20, gY); ctx.stroke();
            ctx.strokeStyle = "rgba(56,189,248,0.4)"; ctx.setLineDash([6, 5]); ctx.beginPath();
            for (let s = 0; s <= 60; s++) {
              const tt = (s / 60) * tFlight;
              const x = oX + pSpeed * Math.cos(rad) * tt * scale;
              const y = gY - (pSpeed * Math.sin(rad) * tt - 0.5 * pGrav * tt * tt) * scale;
              if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
            }
            ctx.stroke(); ctx.setLineDash([]);
            const ct = Math.min(tFlight, projT);
            const bx = oX + pSpeed * Math.cos(rad) * ct * scale;
            const by = gY - Math.max(0, pSpeed * Math.sin(rad) * ct - 0.5 * pGrav * ct * ct) * scale;
            ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
            rafId = requestAnimationFrame(draw);
          };
          rafId = requestAnimationFrame(draw);
        } else {
          body.querySelector("#ovRng").oninput = e => { cVolt = Number(e.target.value); paint(); };
          body.querySelector("#orRng").oninput = e => { cRes = Number(e.target.value); paint(); };
          const c = body.querySelector("#ohmCanvas");
          const ctx = c.getContext("2d");
          const draw = (now) => {
            if (!c.isConnected) { stop(); return; }
            const t = now * 0.001;
            ctx.fillStyle = "#060b18"; ctx.fillRect(0, 0, c.width, c.height);
            ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
            ctx.strokeRect(160, 52, 520, 166);
            // Battery
            ctx.fillStyle = "#0f172a"; ctx.fillRect(130, 108, 60, 54);
            ctx.fillStyle = "#fde047"; ctx.font = "800 14px sans-serif"; ctx.textAlign = "center";
            ctx.fillText(`${cVolt}V`, 160, 140);
            // Resistor
            ctx.fillStyle = "#f97316"; ctx.fillRect(360, 34, 120, 36);
            ctx.fillStyle = "#fff"; ctx.fillText(`${cRes} Ω`, 420, 57);
            // Animated electrons proportional to current!
            const spd = Math.min(2.6, Math.max(0.15, Number(amps) * 0.25));
            for (let i = 0; i < 16; i++) {
              const p = (i / 16 + t * spd * 0.25) % 1;
              const perim = p * 4;
              let ex, ey;
              if (perim < 1) { ex = 160 + perim * 520; ey = 52; }
              else if (perim < 2) { ex = 680; ey = 52 + (perim - 1) * 166; }
              else if (perim < 3) { ex = 680 - (perim - 2) * 520; ey = 218; }
              else { ex = 160; ey = 218 - (perim - 3) * 166; }
              ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(ex, ey, 5.5, 0, Math.PI * 2); ctx.fill();
            }
            ctx.textAlign = "left";
            rafId = requestAnimationFrame(draw);
          };
          rafId = requestAnimationFrame(draw);
        }
      }

      /* ========== 34. ATLAS BIOLOGY EXPLORER ========== */
      if (tab === "bio") {
        const orgs = bPlant ? ORGANELLES : ORGANELLES.filter(o => o.id !== "chloro");
        const sel = orgs.find(o => o.id === bSelOrg) || orgs[0];
        const status = bHerb > bProd * 0.7 ? "⚠ Overgrazing risk: not enough producers!" : bCarn > bHerb * 0.5 ? "⚠ Predator imbalance: herbivores declining!" : "✅ Healthy balanced ecosystem (≈10% energy rule)!";

        body.innerHTML = `
          <div class="row mb-2" style="gap:6px">
            <button type="button" class="btn btn-sm ${bMode === "cell" ? "btn-primary" : ""}" id="bmCell">🧬 3D Cell Explorer</button>
            <button type="button" class="btn btn-sm ${bMode === "eco" ? "btn-primary" : ""}" id="bmEco">🌿 Ecosystem Energy Pyramid</button>
          </div>
          ${bMode === "cell" ? `
            <div class="grid-2" style="gap:14px; align-items:start">
              <div class="card" style="background:#060b18; padding:10px">
                <canvas id="bioCanvas" width="460" height="330" style="width:100%; height:auto; display:block; cursor:pointer"></canvas>
                <div class="row mt-1" style="justify-content:center; gap:8px">
                  <button type="button" class="btn btn-sm ${bPlant ? "btn-primary" : ""}" id="bTypePlant">Plant Cell</button>
                  <button type="button" class="btn btn-sm ${!bPlant ? "btn-primary" : ""}" id="bTypeAnim">Animal Cell</button>
                </div>
              </div>
              <div class="card">
                <h3 style="margin-top:0; color:${sel.color}">${esc(sel.name)}</h3>
                <p style="font-size:14px; line-height:1.55">${esc(sel.fn)}</p>
                <div class="row" style="gap:6px; flex-wrap:wrap; margin-top:10px">
                  ${orgs.map(o => `<button type="button" class="wc-fpill ${o.id === sel.id ? "active" : ""}" data-org="${o.id}">${esc(o.name)}</button>`).join("")}
                </div>
              </div>
            </div>
          ` : `
            <div class="card">
              <h3 style="margin-top:0">🌿 Ecosystem Trophic Balance (10% Energy Law)</h3>
              <div class="grid-3 mb-2" style="gap:10px">
                <div><label>Producers (Plants): <strong>${bProd}</strong></label><input type="range" id="epP" min="20" max="150" value="${bProd}" style="width:100%" /></div>
                <div><label>Herbivores: <strong>${bHerb}</strong></label><input type="range" id="epH" min="5" max="100" value="${bHerb}" style="width:100%" /></div>
                <div><label>Carnivores: <strong>${bCarn}</strong></label><input type="range" id="epC" min="1" max="50" value="${bCarn}" style="width:100%" /></div>
              </div>
              <div style="display:flex; flex-direction:column; align-items:center; gap:8px; margin:14px 0">
                <div style="width:${Math.max(18, bCarn * 2.2)}%; background:#ef4444; padding:10px; border-radius:8px; text-align:center; font-weight:700">🦁 Carnivores (${bCarn})</div>
                <div style="width:${Math.max(30, bHerb * 0.9)}%; background:#f59e0b; padding:10px; border-radius:8px; text-align:center; font-weight:700">🦌 Herbivores (${bHerb})</div>
                <div style="width:${Math.max(45, bProd * 0.65)}%; background:#10b981; padding:12px; border-radius:8px; text-align:center; font-weight:700">🌳 Producers (${bProd})</div>
              </div>
              <div class="quiz-explain">${status}</div>
            </div>
          `}
        `;
        body.querySelector("#bmCell").onclick = () => { bMode = "cell"; paint(); };
        body.querySelector("#bmEco").onclick = () => { bMode = "eco"; paint(); };
        if (bMode === "cell") {
          body.querySelector("#bTypePlant").onclick = () => { bPlant = true; paint(); };
          body.querySelector("#bTypeAnim").onclick = () => { bPlant = false; paint(); };
          body.querySelectorAll("[data-org]").forEach(b => b.onclick = () => { bSelOrg = b.dataset.org; paint(); });
          const c = body.querySelector("#bioCanvas");
          const ctx = c.getContext("2d");
          const draw = (now) => {
            if (!c.isConnected) { stop(); return; }
            const t = now * 0.001, cx = c.width / 2, cy = c.height / 2;
            ctx.fillStyle = "#060b18"; ctx.fillRect(0, 0, c.width, c.height);
            ctx.strokeStyle = bPlant ? "#10b981" : "#38bdf8"; ctx.lineWidth = bPlant ? 5 : 3;
            if (bPlant) { ctx.beginPath(); ctx.roundRect(cx - 140, cy - 105, 280, 210, 34); ctx.stroke(); }
            else { ctx.beginPath(); ctx.ellipse(cx, cy, 138, 102, 0, 0, Math.PI * 2); ctx.stroke(); }
            orgs.map(o => {
              const rx = o.x * Math.cos(t * 0.55) - o.z * Math.sin(t * 0.55);
              const rz = o.x * Math.sin(t * 0.55) + o.z * Math.cos(t * 0.55);
              const sc = 280 / (280 + rz);
              return { ...o, px: cx + rx * sc, py: cy + o.y * sc, pr: o.r * sc, rz };
            }).sort((a, b) => b.rz - a.rz).forEach(o => {
              ctx.fillStyle = o.color; ctx.beginPath(); ctx.arc(o.px, o.py, o.pr, 0, Math.PI * 2); ctx.fill();
              if (o.id === sel.id) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.stroke(); }
            });
            rafId = requestAnimationFrame(draw);
          };
          rafId = requestAnimationFrame(draw);
        } else {
          body.querySelector("#epP").oninput = e => { bProd = Number(e.target.value); paint(); };
          body.querySelector("#epH").oninput = e => { bHerb = Number(e.target.value); paint(); };
          body.querySelector("#epC").oninput = e => { bCarn = Number(e.target.value); paint(); };
        }
      }

      /* ========== 35. CHEMISTRY MOLECULAR STUDIO ========== */
      if (tab === "chem") {
        const m = MOLECULES[molId];
        const rx = REACTIONS[rxIdx];
        body.innerHTML = `
          <div class="grid-2" style="gap:14px; align-items:start">
            <div class="card">
              <div class="row mb-2" style="gap:6px; flex-wrap:wrap">
                ${Object.entries(MOLECULES).map(([id, mol]) => `<button type="button" class="wc-fpill ${id === molId ? "active" : ""}" data-mol="${id}">${esc(mol.name.split(" ")[0])}</button>`).join("")}
              </div>
              <canvas id="chemCanvas" width="440" height="290" style="width:100%; height:auto; display:block; background:#060b18; border-radius:10px"></canvas>
              <div class="mt-2" style="font-size:13px"><strong>${esc(m.name)}</strong> • Geometry: ${esc(m.angle)} • Bond: ${esc(m.bond)}</div>
            </div>
            <div class="card">
              <h3 style="margin-top:0">🧪 Safe Virtual Reaction Mixer</h3>
              <select id="rxSel" style="width:100%; margin-bottom:10px">
                ${REACTIONS.map((r, i) => `<option value="${i}" ${i === rxIdx ? "selected" : ""}>${esc(r.name)}</option>`).join("")}
              </select>
              <div style="padding:14px; border-radius:10px; background:rgba(15,23,42,0.7); border:2px solid ${rx.color}">
                <div class="chip mb-1" style="background:${rx.color}33">${esc(rx.type)}</div>
                <div style="font-family:Consolas,monospace; font-size:15px; font-weight:700; color:#fde047; margin:6px 0">${esc(rx.eq)}</div>
                <p style="margin:6px 0 0; font-size:13px">${esc(rx.obs)}</p>
              </div>
            </div>
          </div>
        `;
        body.querySelectorAll("[data-mol]").forEach(b => b.onclick = () => { molId = b.dataset.mol; paint(); });
        body.querySelector("#rxSel").onchange = e => { rxIdx = Number(e.target.value); paint(); };
        const c = body.querySelector("#chemCanvas");
        const ctx = c.getContext("2d");
        const draw = (now) => {
          if (!c.isConnected) { stop(); return; }
          const t = now * 0.001, cx = c.width / 2, cy = c.height / 2;
          ctx.fillStyle = "#060b18"; ctx.fillRect(0, 0, c.width, c.height);
          const pts = m.atoms.map(a => {
            const x1 = a.x * Math.cos(t * 0.9) - a.z * Math.sin(t * 0.9);
            const z1 = a.x * Math.sin(t * 0.9) + a.z * Math.cos(t * 0.9);
            const y2 = a.y * Math.cos(0.32) - z1 * Math.sin(0.32);
            const z2 = a.y * Math.sin(0.32) + z1 * Math.cos(0.32);
            const sc = 300 / (300 + z2);
            return { ...a, px: cx + x1 * sc, py: cy + y2 * sc, pr: a.r * sc, pz: z2 };
          });
          m.bonds.forEach(([i, j]) => {
            ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 6;
            ctx.beginPath(); ctx.moveTo(pts[i].px, pts[i].py); ctx.lineTo(pts[j].px, pts[j].py); ctx.stroke();
          });
          [...pts].sort((a, b) => b.pz - a.pz).forEach(p => {
            ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.px, p.py, p.pr, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = p.el === "H" ? "#0f172a" : "#ffffff";
            ctx.font = "800 13px sans-serif"; ctx.textAlign = "center";
            ctx.fillText(p.el, p.px, p.py + 5);
          });
          ctx.textAlign = "left";
          rafId = requestAnimationFrame(draw);
        };
        rafId = requestAnimationFrame(draw);
      }

      /* ========== 36. ATLAS ROBOTICS ARENA ========== */
      if (tab === "robo") {
        const lv = ROBO_LEVELS[roboLevel];
        const pos = roboRun || { x: lv.start.x, y: lv.start.y, d: lv.start.d, gemGot: false, status: "Ready" };
        const arrows = ["▲", "▶", "▼", "◀"];
        body.innerHTML = `
          <div class="grid-2" style="gap:14px; align-items:start">
            <div class="card">
              <div class="row-between mb-2">
                <select id="rbLvl">${ROBO_LEVELS.map((l, i) => `<option value="${i}" ${i === roboLevel ? "selected" : ""}>${esc(l.name)}</option>`).join("")}</select>
                <span class="chip accent">${esc(pos.status)}</span>
              </div>
              <div style="display:grid; grid-template-columns:repeat(5,1fr); gap:6px; max-width:340px; margin:0 auto">
                ${Array.from({ length: 25 }, (_, k) => {
                  const gx = k % 5, gy = Math.floor(k / 5);
                  const isWall = lv.walls.includes(`${gx},${gy}`);
                  const isGoal = lv.goal.x === gx && lv.goal.y === gy;
                  const isGem = lv.gem === `${gx},${gy}` && !pos.gemGot;
                  const isBot = pos.x === gx && pos.y === gy;
                  return `<div style="aspect-ratio:1; border-radius:8px; border:1px solid var(--border); background:${isWall ? "#334155" : isGoal ? "rgba(16,185,129,0.28)" : "#0f172a"}; display:flex; align-items:center; justify-content:center; font-size:22px">${isBot ? `🤖<span style="font-size:11px;color:#fde047">${arrows[pos.d]}</span>` : isGoal ? "🏁" : isGem ? "💎" : isWall ? "🧱" : ""}</div>`;
                }).join("")}
              </div>
            </div>
            <div class="card">
              <h3 style="margin-top:0">Program Queue (${roboCmds.length} steps)</h3>
              <div class="row mb-2" style="gap:6px; flex-wrap:wrap">
                <button type="button" class="btn btn-sm" data-rbadd="F">↑ Forward</button>
                <button type="button" class="btn btn-sm" data-rbadd="L">↶ Turn Left</button>
                <button type="button" class="btn btn-sm" data-rbadd="R">↷ Turn Right</button>
                <button type="button" class="btn btn-sm" id="rbClear">🗑 Clear</button>
              </div>
              <div class="row mb-2" style="gap:5px; flex-wrap:wrap; min-height:38px; padding:8px; border:1px solid var(--border); border-radius:8px">
                ${roboCmds.map((cm, i) => `<span class="chip primary">${i + 1}. ${cm === "F" ? "FWD" : cm === "L" ? "LEFT" : "RIGHT"}</span>`).join("") || `<span class="muted">Add commands above!</span>`}
              </div>
              <button type="button" class="btn btn-primary" id="rbRun">▶ Run Robot Program</button>
            </div>
          </div>
        `;
        body.querySelector("#rbLvl").onchange = e => { stop(); roboLevel = Number(e.target.value); roboRun = null; paint(); };
        body.querySelectorAll("[data-rbadd]").forEach(b => b.onclick = () => { if (roboCmds.length < 18) roboCmds.push(b.dataset.rbadd); paint(); });
        body.querySelector("#rbClear").onclick = () => { stop(); roboCmds = []; roboRun = null; paint(); };
        body.querySelector("#rbRun").onclick = () => {
          stop();
          const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
          let cur = { x: lv.start.x, y: lv.start.y, d: lv.start.d, gemGot: false, status: "Running..." };
          roboRun = cur;
          let step = 0;
          roboTimer = setInterval(() => {
            if (step >= roboCmds.length) {
              clearInterval(roboTimer); roboTimer = null;
              const won = cur.x === lv.goal.x && cur.y === lv.goal.y;
              cur.status = won ? "GOAL REACHED! 🎉" : "Stopped — try adjusting steps!";
              if (won) { onXP?.(40, `robo:${roboLevel}`); toast?.(`Robot reached the goal! +40 XP! 🤖`, "success"); }
              paint(); return;
            }
            const cmd = roboCmds[step++];
            if (cmd === "L") cur.d = (cur.d + 3) % 4;
            else if (cmd === "R") cur.d = (cur.d + 1) % 4;
            else {
              const nx = cur.x + dirs[cur.d][0], ny = cur.y + dirs[cur.d][1];
              if (nx >= 0 && nx < 5 && ny >= 0 && ny < 5 && !lv.walls.includes(`${nx},${ny}`)) { cur.x = nx; cur.y = ny; }
            }
            if (`${cur.x},${cur.y}` === lv.gem) cur.gemGot = true;
            roboRun = { ...cur };
            paint();
          }, 360);
        };
      }

      /* ========== 37. ATLAS EARTH OBSERVATORY ========== */
      if (tab === "earth") {
        const tempShift = ((eCo2 - 280) * 0.0085).toFixed(2);
        const iceLeft = Math.max(25, Math.round(100 - (eCo2 - 280) * 0.16));
        const lay = LAYERS[eLayer];
        body.innerHTML = `
          <div class="grid-2" style="gap:14px; align-items:start">
            <div class="card">
              <canvas id="earthCanvas" width="440" height="300" style="width:100%; height:auto; display:block; background:#050816; border-radius:10px"></canvas>
              <div class="mt-2">
                <label>Atmospheric CO₂: <strong>${eCo2} ppm</strong></label>
                <input type="range" id="eCo2Rng" min="280" max="600" value="${eCo2}" style="width:100%" />
                <div class="grid-2 mt-1" style="gap:8px; font-size:12.5px">
                  <div class="card" style="padding:8px">Warming Anomaly: <strong style="color:${Number(tempShift) > 1.5 ? "#f87171" : "#34d399"}">+${tempShift}°C</strong></div>
                  <div class="card" style="padding:8px">Est. Polar Ice Index: <strong style="color:#67e8f9">${iceLeft}%</strong></div>
                </div>
              </div>
            </div>
            <div class="card">
              <h3 style="margin-top:0">🌋 Earth Interior Layers</h3>
              <div class="row mb-2" style="gap:6px; flex-wrap:wrap">
                ${Object.entries(LAYERS).map(([id, l]) => `<button type="button" class="wc-fpill ${id === eLayer ? "active" : ""}" data-el="${id}">${esc(l.name)}</button>`).join("")}
              </div>
              <div style="padding:14px; border-radius:10px; border-left:4px solid ${lay.color}; background:rgba(15,23,42,0.7)">
                <h4 style="margin:0 0 6px; color:${lay.color}">${esc(lay.name)}</h4>
                <div style="font-size:13px"><strong>Depth:</strong> ${esc(lay.depth)} • <strong>Temp:</strong> ${esc(lay.temp)}</div>
                <p class="muted" style="margin:8px 0 0; font-size:13px">${esc(lay.info)}</p>
              </div>
            </div>
          </div>
        `;
        body.querySelector("#eCo2Rng").oninput = e => { eCo2 = Number(e.target.value); paint(); };
        body.querySelectorAll("[data-el]").forEach(b => b.onclick = () => { eLayer = b.dataset.el; paint(); });
        const c = body.querySelector("#earthCanvas");
        const ctx = c.getContext("2d");
        const draw = (now) => {
          if (!c.isConnected) { stop(); return; }
          const t = now * 0.001, cx = c.width / 2, cy = c.height / 2, R = 96;
          ctx.fillStyle = "#050816"; ctx.fillRect(0, 0, c.width, c.height);
          const g = ctx.createRadialGradient(cx - 24, cy - 24, 12, cx, cy, R);
          g.addColorStop(0, "#38bdf8"); g.addColorStop(0.65, "#1d4ed8"); g.addColorStop(1, "#0b193d");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "rgba(103,232,249,0.45)"; ctx.lineWidth = 1.4;
          for (let lon = 0; lon < 4; lon++) {
            const w = Math.abs(Math.cos(t * 0.6 + lon * Math.PI / 4)) * R;
            ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(4, w), R, 0, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.strokeStyle = "#fde04788"; ctx.beginPath(); ctx.ellipse(cx, cy, R, 16, 0, 0, Math.PI * 2); ctx.stroke();
          rafId = requestAnimationFrame(draw);
        };
        rafId = requestAnimationFrame(draw);
      }

      /* ========== 38. ATLAS ENGINEERING WORKSHOP ========== */
      if (tab === "eng") {
        const capMap = { beam: 42, arch: 78, truss: 86, suspension: 105 };
        const spanFactor = 40 / Math.max(15, brSpan);
        const safeCap = capMap[brType] * spanFactor;
        const sf = safeCap / Math.max(5, brLoad);
        const statusCol = sf >= 1.4 ? "#10b981" : sf >= 1.0 ? "#f59e0b" : "#ef4444";
        const ma = (leverE / Math.max(0.1, leverL)).toFixed(2);

        body.innerHTML = `
          <div class="card mb-2">
            <div class="row-between mb-2" style="flex-wrap:wrap; gap:8px">
              <div class="row" style="gap:6px; flex-wrap:wrap">
                ${[["beam", "Beam"], ["arch", "Arch"], ["truss", "Truss"], ["suspension", "Suspension"]].map(([id, lbl]) => `<button type="button" class="wc-fpill ${brType === id ? "active" : ""}" data-br="${id}">${lbl} Bridge</button>`).join("")}
              </div>
              <span class="chip" style="background:${statusCol}33; color:${statusCol}">Safety Factor: ${sf.toFixed(2)}× (${sf >= 1.4 ? "SAFE" : sf >= 1.0 ? "HIGH STRESS" : "OVERLOAD!"})</span>
            </div>
            <canvas id="engCanvas" width="820" height="230" style="width:100%; height:auto; display:block; background:#060b18; border-radius:10px"></canvas>
            <div class="grid-2 mt-2" style="gap:10px">
              <div><label>Truck Load: <strong>${brLoad} tonnes</strong></label><input type="range" id="brLoadR" min="5" max="100" value="${brLoad}" style="width:100%" /></div>
              <div><label>Span Length: <strong>${brSpan} m</strong></label><input type="range" id="brSpanR" min="15" max="80" value="${brSpan}" style="width:100%" /></div>
            </div>
          </div>

          <div class="card">
            <h3 style="margin-top:0">⚙️ Simple Machines — Lever Mechanical Advantage</h3>
            <div class="grid-3" style="gap:10px; align-items:center">
              <div><label>Effort Arm: <strong>${leverE} m</strong></label><input type="range" id="lvER" min="0.5" max="5" step="0.5" value="${leverE}" style="width:100%" /></div>
              <div><label>Load Arm: <strong>${leverL} m</strong></label><input type="range" id="lvLR" min="0.5" max="4" step="0.5" value="${leverL}" style="width:100%" /></div>
              <div class="card" style="text-align:center; padding:10px"><strong>MA = Effort / Load</strong><div style="font-size:24px;color:#fde047;font-weight:850">${ma}×</div></div>
            </div>
          </div>
        `;
        body.querySelectorAll("[data-br]").forEach(b => b.onclick = () => { brType = b.dataset.br; paint(); });
        body.querySelector("#brLoadR").oninput = e => { brLoad = Number(e.target.value); paint(); };
        body.querySelector("#brSpanR").oninput = e => { brSpan = Number(e.target.value); paint(); };
        body.querySelector("#lvER").oninput = e => { leverE = Number(e.target.value); paint(); };
        body.querySelector("#lvLR").oninput = e => { leverL = Number(e.target.value); paint(); };
        const c = body.querySelector("#engCanvas");
        const ctx = c.getContext("2d");
        const bend = Math.min(28, (1 / Math.max(0.25, sf)) * 12);
        ctx.fillStyle = "#060b18"; ctx.fillRect(0, 0, c.width, c.height);
        // Piers
        ctx.fillStyle = "#475569"; ctx.fillRect(90, 128, 36, 95); ctx.fillRect(694, 128, 36, 95);
        // Deck curve
        ctx.strokeStyle = statusCol; ctx.lineWidth = 8; ctx.beginPath();
        ctx.moveTo(90, 128); ctx.quadraticCurveTo(410, 128 + bend, 730, 128); ctx.stroke();
        // Type geometry
        ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
        if (brType === "arch") { ctx.beginPath(); ctx.arc(410, 225, 295, Math.PI * 1.11, Math.PI * 1.89); ctx.stroke(); }
        if (brType === "truss") {
          for (let x = 120; x < 700; x += 64) {
            ctx.beginPath(); ctx.moveTo(x, 128); ctx.lineTo(x + 32, 74); ctx.lineTo(x + 64, 128); ctx.stroke();
          }
        }
        if (brType === "suspension") {
          ctx.fillStyle = "#94a3b8"; ctx.fillRect(156, 36, 16, 94); ctx.fillRect(648, 36, 16, 94);
          ctx.beginPath(); ctx.moveTo(164, 42); ctx.quadraticCurveTo(410, 122 + bend * 0.5, 656, 42); ctx.stroke();
          for (let x = 210; x < 640; x += 48) { ctx.beginPath(); ctx.moveTo(x, 128); ctx.lineTo(x, 78); ctx.stroke(); }
        }
        // Load truck
        ctx.fillStyle = "#fde047"; ctx.fillRect(376, 96 + bend * 0.5, 68, 28);
        ctx.fillStyle = "#0f172a"; ctx.font = "800 12px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(`${brLoad}t`, 410, 114 + bend * 0.5);
      }
    };

    paint();
  }

  return { render, stop };
})();
