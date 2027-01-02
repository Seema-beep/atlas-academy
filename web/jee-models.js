/* =====================================================================
   ATLAS ACADEMY — JEE Models Paid Pro Course App (₹2,399 Standalone)
   STRICT ACCESS RULE: Unlocked ONLY by direct verified purchase of
   `jee-models-2399` — NEVER unlocked by subscriptions or external bypass.
   ===================================================================== */

window.AtlasJEE = (() => {
  const COURSE_ID = "jee-models-2399";
  const PRICE_INR = 2399;
  const TITLE = "JEE Models — Paid Pro Course App";
  const DONE_KEY = "atlas_jee_done_v1";

  const SUBJECT_MODELS = [
    {
      id: "phy",
      name: "Physics JEE Models",
      icon: "⚛️",
      color: "#38bdf8",
      key: "physics",
      modules: [
        { id: "jp1", title: "Rotational Inertia & Pure Rolling", formula: "v_cm = ω·R   |   a = g·sinθ / (1 + I/mR²)", body: "Compare hollow cylinder, solid sphere, and disc racing down an incline — smaller k = I/mR² always wins!", trap: "Static friction does ZERO work during pure rolling!" },
        { id: "jp2", title: "Electrostatics & Gauss's Law", formula: "∮E·dA = q_enclosed / ε₀", body: "Exploit spherical, cylindrical, and planar symmetry to compute E-fields in seconds without messy integrals.", trap: "External charges contribute zero net flux through a closed surface." },
        { id: "jp3", title: "SHM, Pendulums & Phase Space", formula: "x(t) = A·sin(ωt + φ)   |   T = 2π√(L/g)", body: "Link circular motion projection directly to velocity, acceleration, and kinetic–potential energy crossover points.", trap: "Total mechanical energy depends strictly on A², never mass alone." },
        { id: "jp4", title: "Biot–Savart, Ampere & Lorentz Force", formula: "F = q(v × B)   |   R = mv / (qB)", body: "Circular cyclotron trajectories, helical drift, and symmetry shortcuts for solenoids & toroids.", trap: "Magnetic force changes velocity direction — NEVER speed or KE." },
        { id: "jp5", title: "Wave Optics & Young's Double Slit", formula: "β = λD / d   |   I = 4I₀·cos²(Δφ/2)", body: "Phase shifts, thin glass slabs displacing central maxima, and diffraction minima conditions.", trap: "Placing a slab of thickness t shifts fringes by (μ−1)tD/d." },
        { id: "jp6", title: "Modern Physics, Bohr & Photoelectric", formula: "Eₙ = −13.6·Z²/n² eV   |   K_max = hν − φ", body: "Spectral series transitions (Lyman UV, Balmer Visible, Paschen IR), de Broglie waves, and binding energy.", trap: "Stopping potential depends on frequency, NOT intensity." },
        { id: "jp7", title: "AC Circuits, Phasors & RLC Resonance", formula: "Z = √[R² + (X_L − X_C)²]   |   ω₀ = 1/√(LC)", body: "Maximize power factor cosφ = R/Z cleanly using vector phasor diagrams.", trap: "At resonance V_L and V_C cancel — they can still exceed source V!" },
        { id: "jp8", title: "Gravitation, Orbits & Escape Velocity", formula: "v_esc = √(2GM/R) = √2 · v_orbit", body: "Kepler's areal speed conservation, satellite binding energy, and binary star reduced-mass orbits.", trap: "Total energy of a bound elliptical orbit is always negative." }
      ]
    },
    {
      id: "chem",
      name: "Chemistry JEE Models",
      icon: "🧪",
      color: "#ec4899",
      key: "chemistry",
      modules: [
        { id: "jc1", title: "Chemical Equilibrium & Le Chatelier", formula: "K_p = K_c(RT)^Δn_g", body: "Predict shift directions cleanly when pressure, temperature, inert gas, or concentration changes.", trap: "Inert gas at constant volume NEVER shifts equilibrium." },
        { id: "jc2", title: "Thermodynamics & Gibbs Free Energy", formula: "ΔG = ΔH − TΔS   |   ΔG° = −RT·lnK", body: "Classify spontaneous vs. non-spontaneous reactions across all 4 sign quadrants of ΔH and ΔS.", trap: "Always match units: ΔH in kJ/mol vs. ΔS in J/(mol·K)!" },
        { id: "jc3", title: "VSEPR, Hybridization & 3D Shapes", formula: "Steric No. = σ bonds + lone pairs", body: "Instant predictions for linear, trigonal planar, tetrahedral, trigonal bipyramidal, and octahedral shapes.", trap: "Lone pairs compress bond angles more strongly than bonding pairs." },
        { id: "jc4", title: "Chemical Kinetics & Arrhenius", formula: "k = A·e^(−Ea/RT)   |   t₁/₂(1st) = 0.693/k", body: "Zero/first/second order integrated rate laws, half-life scaling, and catalyst activation energy lowering.", trap: "First-order half-life is strictly independent of initial [A]₀." },
        { id: "jc5", title: "Electrochemistry & Nernst Equation", formula: "E = E° − (0.0591/n)·log₁₀Q   (at 298 K)", body: "Compute cell potentials, concentration cells, Faraday's electrolysis laws, and molar conductivity.", trap: "Always balance electron count n across both half-reactions!" },
        { id: "jc6", title: "Organic Mechanisms: SN1, SN2, E1 & E2", formula: "SN2: 1° > 2° > 3°   |   SN1: 3° > 2° > 1°", body: "Track backside inversion vs. racemic carbocation rearrangement, solvent polarity, and strong base elimination.", trap: "Check for 1,2-hydride or methyl shifts in SN1 intermediates!" },
        { id: "jc7", title: "Coordination Compounds & CFT", formula: "CFSE (oct) = (−0.4·t₂g + 0.6·e_g)Δ₀", body: "Spectrochemical series, high-spin vs. low-spin pairing, magnetic moment μ = √(n(n+2)) BM.", trap: "CN⁻ and CO are strong-field ligands causing pairing." },
        { id: "jc8", title: "Periodic Trends & Ionization Exceptions", formula: "Z_eff ≈ Z − σ   (Slater intuition)", body: "Spot classic IE₁ exceptions (Be > B, N > O) due to filled s-subshell and half-filled p-subshell stability.", trap: "F has lower electron affinity magnitude than Cl!" }
      ]
    },
    {
      id: "math",
      name: "Mathematics JEE Models",
      icon: "∑",
      color: "#f59e0b",
      key: "math",
      modules: [
        { id: "jm1", title: "Limits, Continuity & L'Hôpital / Taylor", formula: "sin(x) ≈ x − x³/6   |   eˣ ≈ 1 + x + x²/2", body: "Evaluate 0/0, ∞/∞, and 1^∞ indeterminate forms rapidly using standard series expansions.", trap: "Verify the exact indeterminate form before applying L'Hôpital!" },
        { id: "jm2", title: "Definite Integrals & King's Property", formula: "∫ₐᵇ f(x)dx = ∫ₐᵇ f(a + b − x)dx", body: "Crack tough JEE symmetric integrals in 2 lines using King's Property, Leibniz rule, and odd/even parity.", trap: "Check discontinuities inside [a, b] before applying FTC." },
        { id: "jm3", title: "Differential Equations & Integrating Factor", formula: "dy/dx + Py = Q  ⇒  IF = e^(∫P dx)", body: "Recognize separable, homogeneous, linear, and Bernoulli forms immediately.", trap: "Multiply the RHS Q(x) by IF too — never forget!" },
        { id: "jm4", title: "Matrices, Determinants & Cayley–Hamilton", formula: "det(adj A) = |A|^(n−1)   |   A(adj A) = |A|I", body: "Eigenvalue sums (= trace), products (= determinant), and fast matrix power identities.", trap: "Order matters: (AB)ᵀ = BᵀAᵀ and (AB)⁻¹ = B⁻¹A⁻¹." },
        { id: "jm5", title: "Complex Numbers & Argand Rotation", formula: "e^(iθ) = cosθ + i·sinθ   |   (z−z₀)e^(iα)", body: "Convert geometry problems—equilateral triangles, perpendiculars, circles—into effortless algebra.", trap: "Arg(z₁z₂) needs principal range (−π, π] adjustment." },
        { id: "jm6", title: "Conic Sections & Eccentricity", formula: "e = 0 Circle | <1 Ellipse | =1 Parabola | >1 Hyperbola", body: "Unified focus-directrix definition, focal chords, director circles, and reflection properties.", trap: "Check whether the major axis lies along x or y!" },
        { id: "jm7", title: "Permutations, Binomial & Bayes' Theorem", formula: "P(A|B) = P(B|A)P(A) / P(B)", body: "Stars & bars distributions, derangements, multinomial coefficients, and conditional tree diagrams.", trap: "Distinguish identical vs. distinct objects first!" },
        { id: "jm8", title: "3D Geometry, Vectors & Shortest Distance", formula: "d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|", body: "Compute skew-line distances, plane angles, vector triple products, and image-point reflections.", trap: "Parallel lines require |(a₂ − a₁) × b| / |b| instead." }
      ]
    }
  ];

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function hasDirectAccess() {
    // STRICT CHECK: direct purchase of `jee-models-2399` ONLY — zero subscription bypass!
    if (window.AtlasReceipts?.hasDirectPurchase) {
      return window.AtlasReceipts.hasDirectPurchase(COURSE_ID);
    }
    try {
      const r = JSON.parse(localStorage.getItem("atlas_academy_entitlements_v1") || "null");
      return Array.isArray(r?.courses) && r.courses.includes(COURSE_ID);
    } catch (_) {
      return false;
    }
  }

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(DONE_KEY) || "[]"); } catch (_) { return []; }
  }
  function saveDone(list) {
    try { localStorage.setItem(DONE_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function payUrl() {
    return `razorpay.html?type=course&id=${encodeURIComponent(COURSE_ID)}&course=${encodeURIComponent(TITLE)}&amount=${PRICE_INR}`;
  }

  function buildJEEVideo(sub, mod) {
    const color = sub.color || "#f59e0b";
    return {
      id: `jee-vid-${mod.id}`,
      title: mod.title,
      subjectId: sub.key,
      subjectName: `JEE Models Pro • ${sub.name}`,
      subjectIcon: sub.icon,
      color,
      scenes: [
        { badge: "JEE PRO MODEL", title: mod.title, narration: `Welcome to the paid JEE Models Pro Course App! Today Kaaji breaks down ${mod.title} from ${sub.name}.`, bullets: ["JEE Main & Advanced High-Yield", sub.name, "Exclusive ₹2,399 Pro App"], visual: "orbit", art: sub.id === "chem" ? "lab" : "space", color },
        { badge: "CORE CONCEPT", title: "Visual Model & Mechanism", narration: mod.body, bullets: [mod.body.slice(0, 62)], visual: "waves", art: "lab", color },
        { badge: "EXAM FORMULA", title: "Formula Anchor", narration: `Memorize this core JEE relationship: ${mod.formula}`, formula: mod.formula, bullets: ["Apply under timed pressure", "Verify units & signs"], visual: "grid", art: "teacher", color },
        { badge: "RANKER TRAP ALERT", title: "Avoid This Classic Mistake!", narration: `Watch out! ${mod.trap}`, bullets: [mod.trap], visual: "pulse", art: "teacher", color },
        { badge: "RECAP", title: "Model Mastered!", narration: `Mark ${mod.title} complete inside your JEE Models Pro App to earn XP and build your verified certificate!`, bullets: ["Review in Formula Vault", "Test in Bohr / Gibbs / Conics Lab"], visual: "stars", art: "space", color }
      ],
      lessonRef: null,
      labRef: null
    };
  }

  /* ---------------- LOCKED PAYWALL SHELL ---------------- */
  function renderLocked(container) {
    const totalMods = SUBJECT_MODELS.reduce((a, s) => a + s.modules.length, 0);
    container.innerHTML = `
      <div style="max-width:1060px;margin:0 auto;display:flex;flex-direction:column;gap:18px;padding-bottom:34px">
        <div class="card" style="background:linear-gradient(135deg,#0b0f1e 0%,#1e1b4b 52%,#422006 100%);border:2px solid #f59e0b;padding:32px;color:#f8fafc">
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <span class="chip warn">🔒 PAID PRO COURSE APP • ₹2,399</span>
            <span class="chip" style="background:rgba(239,68,68,0.22);border-color:#ef4444;color:#fecaca">NO SUBSCRIPTION / EXTERNAL BYPASS</span>
          </div>
          <h1 style="margin:4px 0 10px;font-size:clamp(26px,3.8vw,40px);font-weight:950;line-height:1.12">⚡ JEE Models — Paid Pro Course App</h1>
          <p style="margin:0 0 18px;font-size:14.5px;color:#e2e8f0;max-width:720px;line-height:1.6">
            Exclusive standalone <strong>JEE Main &amp; Advanced</strong> visual preparation suite featuring <strong>${totalMods} high-yield Physics, Chemistry &amp; Mathematics models</strong>, ranker trap alerts, <strong>3 exclusive interactive JEE simulators</strong> (Bohr Atom, Gibbs ΔG &amp; Conics), animated 3D videos, and a verified certificate.
          </p>
          <div class="row" style="gap:14px;flex-wrap:wrap;align-items:center">
            <div style="font-size:40px;font-weight:950;color:#fde047;line-height:1">₹2,399</div>
            <a href="${payUrl()}" class="btn btn-primary" style="text-decoration:none;background:linear-gradient(135deg,#d97706,#f59e0b);color:#0b1020;font-weight:900;padding:12px 22px">💳 Pay ₹2,399 to Unlock App &rarr;</a>
          </div>
          <div style="font-size:12px;color:#fde68a;margin-top:12px">
            🔐 Strict direct purchase only: <strong>Atlas Plus, Atlas Pro, Family/School plans, promo codes, and external links do NOT unlock this app.</strong> Price is locked at ₹2,399 on checkout &amp; server order creation.
          </div>
        </div>

        <div class="grid-3" style="gap:14px">
          ${SUBJECT_MODELS.map(sub => `
            <div class="card" style="border-color:${sub.color}55;background:var(--bg-card)">
              <div class="row-between mb-1">
                <div class="subject-icon" style="background:${sub.color}26;color:${sub.color};font-size:21px">${sub.icon}</div>
                <span class="chip warn">🔒 LOCKED</span>
              </div>
              <h3 style="margin:6px 0 4px">${esc(sub.name)}</h3>
              <div class="muted" style="font-size:11.8px;margin-bottom:10px">${sub.modules.length} JEE Main + Advanced Models</div>
              <ul style="margin:0;padding-left:18px;font-size:12.4px;color:var(--text-muted);line-height:1.65">
                ${sub.modules.map(m => `<li>${esc(m.title)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>

        <div class="card" style="border-color:rgba(245,158,11,0.4);padding:18px 22px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
          <div>
            <strong style="font-size:15px">Ready to unlock all ${totalMods} JEE Models + 3 Exclusive Simulators?</strong>
            <div class="muted" style="font-size:12.5px">Instant E-Receipt + unlocks immediately after verified ₹2,399 payment via Razorpay / UPI (7005695397@axl).</div>
          </div>
          <a href="${payUrl()}" class="btn btn-primary btn-sm" style="text-decoration:none;background:linear-gradient(135deg,#d97706,#2563eb)">💳 Unlock JEE Models (₹2,399) &rarr;</a>
        </div>
      </div>
    `;
  }

  /* ---------------- UNLOCKED FULL PRO APP ---------------- */
  function renderUnlocked(container, { onNavigate, onXP, openModal, toast, state, onSave }) {
    let activeSub = "phy";
    let simTab = "bohr";
    let ni = 4, nf = 2;
    let dH = -40, dS = -100, tempK = 300;
    let ecc = 0.7;

    function paint() {
      const done = loadDone();
      const totalMods = SUBJECT_MODELS.reduce((a, s) => a + s.modules.length, 0);
      const doneCount = done.length;
      const curSub = SUBJECT_MODELS.find(s => s.id === activeSub) || SUBJECT_MODELS[0];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <div class="chip success mb-1">✓ VERIFIED DIRECT PURCHASE • ₹2,399 UNLOCKED</div>
            <h1 class="view-title">⚡ JEE Models — Paid Pro Course App</h1>
            <p class="view-sub">Full access to all ${totalMods} JEE Main &amp; Advanced visual models, ranker traps, animated videos &amp; 3 exclusive simulators.</p>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <span class="chip primary">Mastered: ${doneCount}/${totalMods}</span>
            <button class="btn btn-sm" id="jeeRecBtn">🧾 E-Receipt</button>
            <button class="btn btn-sm btn-success" id="jeeCertBtn">🏆 Certificate</button>
          </div>
        </div>

        <div class="card mb-2" style="border-color:rgba(245,158,11,0.45)">
          <div class="row-between mb-2" style="flex-wrap:wrap;gap:8px">
            <h3 style="margin:0">🔬 Exclusive Interactive JEE Model Simulator</h3>
            <div class="row" style="gap:6px">
              <button class="wc-fpill ${simTab === "bohr" ? "active" : ""}" data-jsim="bohr">Bohr Atom Jump</button>
              <button class="wc-fpill ${simTab === "gibbs" ? "active" : ""}" data-jsim="gibbs">Gibbs ΔG Analyzer</button>
              <button class="wc-fpill ${simTab === "conic" ? "active" : ""}" data-jsim="conic">Conics (Eccentricity)</button>
            </div>
          </div>
          <div id="jeeSimHost"></div>
        </div>

        <div class="row mb-2" style="gap:8px;flex-wrap:wrap">
          ${SUBJECT_MODELS.map(s => `
            <button class="btn btn-sm ${s.id === activeSub ? "btn-primary" : ""}" data-jsub="${s.id}">${s.icon} ${esc(s.name)} (${s.modules.length})</button>
          `).join("")}
        </div>

        <div class="grid-2" style="gap:14px">
          ${curSub.modules.map((m, idx) => {
            const isD = done.includes(m.id);
            return `
              <div class="card" style="border-color:${isD ? "#10b981" : curSub.color + "55"}">
                <div class="row-between mb-1">
                  <strong style="font-size:14.5px">${idx + 1}. ${esc(m.title)}</strong>
                  <button class="check" data-jtog="${m.id}" style="cursor:pointer;background:${isD ? "var(--success)" : "transparent"}" title="Mark mastered (+25 XP)">&#10003;</button>
                </div>
                <div class="formula-box" style="margin:6px 0;font-size:12.5px">${esc(m.formula)}</div>
                <p style="font-size:12.8px;margin:6px 0;color:var(--text-muted)">${esc(m.body)}</p>
                <div class="quiz-explain" style="padding:8px 10px;font-size:12px;margin:6px 0"><strong>⚠️ Ranker Trap:</strong> ${esc(m.trap)}</div>
                <button class="btn btn-sm btn-primary mt-1" data-jvid="${m.id}">&#127916; Watch Animated JEE Video</button>
              </div>
            `;
          }).join("")}
        </div>
      `;

      // Render active simulator
      const host = container.querySelector("#jeeSimHost");
      if (simTab === "bohr") {
        const R = 1.09737e7;
        const valid = ni > nf;
        const dE = 13.6 * (1 / (nf * nf) - 1 / (ni * ni));
        const invL = R * (1 / (nf * nf) - 1 / (ni * ni));
        const nm = valid ? (1e9 / invL).toFixed(1) : "—";
        const series = nf === 1 ? "Lyman (UV)" : nf === 2 ? "Balmer (Visible)" : nf === 3 ? "Paschen (IR)" : "Brackett/Pfund (IR)";
        host.innerHTML = `
          <div class="grid-2" style="gap:14px;align-items:center">
            <div>
              <div class="control-row"><label>Initial Orbit nᵢ: <strong>${ni}</strong></label><input type="range" id="jNi" min="2" max="7" value="${ni}"/></div>
              <div class="control-row mt-2"><label>Final Orbit n_f: <strong>${nf}</strong></label><input type="range" id="jNf" min="1" max="6" value="${nf}"/></div>
            </div>
            <div class="card" style="background:var(--bg-input);padding:14px">
              ${valid ? `
                <div style="font-size:18px;font-weight:900;color:#fde047">λ = ${nm} nm • ΔE = ${dE.toFixed(2)} eV</div>
                <div class="muted mt-1" style="font-size:12.8px">Series: <strong>${series}</strong> • Transition: n=${ni} → n=${nf}</div>
              ` : `<div style="color:#f87171;font-weight:800">Select nᵢ &gt; n_f to emit a photon!</div>`}
            </div>
          </div>
        `;
        host.querySelector("#jNi").oninput = e => { ni = Number(e.target.value); paint(); };
        host.querySelector("#jNf").oninput = e => { nf = Number(e.target.value); paint(); };
      } else if (simTab === "gibbs") {
        const dG = dH - (tempK * dS) / 1000;
        const verdict = dG < 0 ? "SPONTANEOUS (ΔG < 0)" : dG === 0 ? "EQUILIBRIUM (ΔG = 0)" : "NON-SPONTANEOUS (ΔG > 0)";
        host.innerHTML = `
          <div class="grid-2" style="gap:14px;align-items:center">
            <div>
              <div class="control-row"><label>ΔH (kJ/mol): <strong>${dH}</strong></label><input type="range" id="jDH" min="-150" max="150" step="5" value="${dH}"/></div>
              <div class="control-row mt-1"><label>ΔS (J/mol·K): <strong>${dS}</strong></label><input type="range" id="jDS" min="-300" max="300" step="10" value="${dS}"/></div>
              <div class="control-row mt-1"><label>Temperature (K): <strong>${tempK} K</strong></label><input type="range" id="jT" min="100" max="1200" step="25" value="${tempK}"/></div>
            </div>
            <div class="card" style="background:var(--bg-input);padding:14px">
              <div style="font-size:20px;font-weight:900;color:${dG < 0 ? "#34d399" : dG === 0 ? "#fde047" : "#f87171"}">ΔG = ${dG.toFixed(2)} kJ/mol</div>
              <div style="font-weight:800;margin-top:4px">${verdict}</div>
              <div class="muted" style="font-size:12px;margin-top:4px">Formula: ΔG = ${dH} − (${tempK} × ${dS})/1000</div>
            </div>
          </div>
        `;
        host.querySelector("#jDH").oninput = e => { dH = Number(e.target.value); paint(); };
        host.querySelector("#jDS").oninput = e => { dS = Number(e.target.value); paint(); };
        host.querySelector("#jT").oninput = e => { tempK = Number(e.target.value); paint(); };
      } else {
        const type = ecc === 0 ? "Circle" : ecc < 1 ? "Ellipse" : ecc === 1 ? "Parabola" : "Hyperbola";
        host.innerHTML = `
          <div class="grid-2" style="gap:14px;align-items:center">
            <div>
              <div class="control-row"><label>Eccentricity (e): <strong>${ecc.toFixed(2)}</strong></label><input type="range" id="jEcc" min="0" max="2.2" step="0.1" value="${ecc}"/></div>
              <div class="quiz-explain mt-2" style="font-size:12.5px">Shape: <strong>${type}</strong> • Ratio PF / PM = e = <strong>${ecc.toFixed(2)}</strong></div>
            </div>
            <canvas id="jConicCv" width="380" height="170" style="width:100%;height:auto;background:#070c1b;border-radius:10px"></canvas>
          </div>
        `;
        const cv = host.querySelector("#jConicCv"), ctx = cv.getContext("2d");
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3; ctx.beginPath();
        const cx = 190, cy = 85;
        if (ecc < 1) {
          const rx = 72, ry = rx * Math.sqrt(1 - ecc * ecc);
          ctx.ellipse(cx, cy, rx, Math.max(12, ry), 0, 0, Math.PI * 2);
        } else if (ecc === 1) {
          for (let y = -65; y <= 65; y += 2) {
            const x = cx - 40 + (y * y) / 36;
            if (y === -65) ctx.moveTo(x, cy + y); else ctx.lineTo(x, cy + y);
          }
        } else {
          [-1, 1].forEach(s => {
            ctx.beginPath();
            for (let y = -60; y <= 60; y += 3) {
              const x = cx + s * (28 * Math.sqrt(1 + (y * y) / 900));
              if (y === -60) ctx.moveTo(x, cy + y); else ctx.lineTo(x, cy + y);
            }
            ctx.stroke();
          });
        }
        ctx.stroke();
        host.querySelector("#jEcc").oninput = e => { ecc = Number(e.target.value); paint(); };
      }

      container.querySelectorAll("[data-jsim]").forEach(b => b.addEventListener("click", () => { simTab = b.dataset.jsim; paint(); }));
      container.querySelectorAll("[data-jsub]").forEach(b => b.addEventListener("click", () => { activeSub = b.dataset.jsub; paint(); }));
      container.querySelectorAll("[data-jtog]").forEach(b => b.addEventListener("click", () => {
        const id = b.dataset.jtog;
        let list = loadDone();
        if (list.includes(id)) list = list.filter(x => x !== id);
        else { list.push(id); if (onXP) onXP(25, `jee:${id}`, false); }
        saveDone(list); paint();
      }));
      container.querySelectorAll("[data-jvid]").forEach(b => b.addEventListener("click", () => {
        const mod = curSub.modules.find(m => m.id === b.dataset.jvid);
        if (mod) onNavigate("videos", { videoObj: buildJEEVideo(curSub, mod) });
      }));
      container.querySelector("#jeeRecBtn")?.addEventListener("click", () => window.AtlasReceipts?.openMyReceipts?.(openModal));
      container.querySelector("#jeeCertBtn")?.addEventListener("click", () => {
        if (window.AtlasCert) window.AtlasCert.openBuilder({ id: COURSE_ID, title: TITLE }, { state, onSave, openModal, toast });
      });
    }
    paint();
  }

  function render(container, ctx) {
    if (hasDirectAccess()) renderUnlocked(container, ctx);
    else renderLocked(container);
  }

  return { COURSE_ID, PRICE_INR, TITLE, hasDirectAccess, render };
})();
