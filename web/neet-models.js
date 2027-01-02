/* =====================================================================
   ATLAS ACADEMY — NEET Models Paid Pro Course App (₹2,399 Standalone)
   STRICT ACCESS RULE: Unlocked ONLY by direct verified purchase of
   `neet-models-2399` — NEVER unlocked by subscriptions or external bypass.
   ===================================================================== */

window.AtlasNEET = (() => {
  const COURSE_ID = "neet-models-2399";
  const PRICE_INR = 2399;
  const TITLE = "NEET Models — Paid Pro Course App";
  const DONE_KEY = "atlas_neet_done_v1";

  const SUBJECT_MODELS = [
    {
      id: "bio",
      name: "Biology NEET Models (Botany & Zoology)",
      icon: "🧬",
      color: "#10b981",
      key: "biology",
      modules: [
        { id: "nb1", title: "Cell Cycle, Mitosis & Meiosis I/II", formula: "Meiosis: 2n → 4 haploid (n) cells | Crossing over in Pachytene", body: "Master prophase I sub-stages (L-Z-P-D-D: Leptotene → Zygotene → Pachytene → Diplotene → Diakinesis) and ploidy tracking.", trap: "DNA replicates ONLY once (S-phase), even though Meiosis divides twice!" },
        { id: "nb2", title: "Photosynthesis: Light, Calvin & C4 Cycle", formula: "6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂ + 6H₂O", body: "Compare non-cyclic photophosphorylation (Z-scheme), RuBisCO oxygenation in photorespiration, and Kranz anatomy in C4 plants.", trap: "1 glucose in Calvin cycle consumes 18 ATP + 12 NADPH!" },
        { id: "nb3", title: "Respiration, Glycolysis & Krebs Cycle", formula: "Glucose (6C) → 2 Pyruvate (3C) + 2 ATP + 2 NADH", body: "Map exact ATP/NADH/FADH₂ yields across cytoplasm, matrix, and inner mitochondrial membrane (ETS).", trap: "O₂ acts strictly as the final electron acceptor at Complex IV!" },
        { id: "nb4", title: "Human Heart, Double Circulation & ECG", formula: "Cardiac Output (CO) = HR × Stroke Volume (≈ 5 L/min)", body: "Track SA node pacing, P-QRS-T waves, systole/diastole valves, and hepatic portal circulation.", trap: "SA node sits in the RIGHT upper corner of the right atrium!" },
        { id: "nb5", title: "Breathing, Gas Exchange & O₂ Curve", formula: "Hb + 4O₂ ⇌ Hb(O₂)₄   |   Bohr Shift right at high CO₂/H⁺", body: "Vital capacity, partial pressures (pO₂ = 104 mmHg alveoli), chloride shift, and carbonic anhydrase.", trap: "~70% of CO₂ travels as bicarbonate (HCO₃⁻) in blood plasma!" },
        { id: "nb6", title: "Nephron, GFR & Counter-Current Mechanism", formula: "GFR ≈ 125 mL/min (180 L/day) → ~1.5 L urine!", body: "Compare PCT (reabsorption), Henle's loop (osmolality 300→1200 mOsm/L), ADH, and RAAS renin pathway.", trap: "99% of filtrate is reabsorbed — descending limb is water-permeable only." },
        { id: "nb7", title: "Neurons, Impulse & Sliding Filament", formula: "Resting −70 mV → Depolarize (Na⁺ in) → Repolarize (K⁺ out)", body: "Saltatory conduction across myelin, neuromuscular acetylcholine, and troponin–Ca²⁺ actin binding.", trap: "A-band length stays CONSTANT during muscle contraction!" },
        { id: "nb8", title: "Molecular Basis: DNA, Lac Operon & Genetic Code", formula: "Replication: 5' → 3'   |   Leading continuous, Lagging Okazaki", body: "Chargaff's rules, Meselson–Stahl semi-conservative proof, transcription splicing, and wobble codon degeneracy.", trap: "AUG codes for Methionine AND acts as start codon; UAA/UAG/UGA stop." },
        { id: "nb9", title: "Mendelian Genetics, Linkage & Pedigree", formula: "Monohybrid 3:1 (1:2:1)  |  Dihybrid 9:3:3:1", body: "Spot autosomal vs. X-linked recessive/dominant pedigrees, incomplete dominance (Snapdragon), and ABO codominance.", trap: "Independent assortment fails for closely linked genes on one chromosome!" },
        { id: "nb10", title: "Biotechnology: PCR, Vectors & Recombinant DNA", formula: "Restriction Endonuclease → Palindromic site (e.g. EcoRI GAATTC)", body: "Master agarose gel electrophoresis (DNA migrates toward anode +), pBR322 selection, and Taq polymerase PCR.", trap: "Ethidium bromide stains DNA orange only under UV light!" }
      ]
    },
    {
      id: "chem",
      name: "Chemistry NEET Models (Organic / Inorganic / Physical)",
      icon: "🧪",
      color: "#ec4899",
      key: "chemistry",
      modules: [
        { id: "nc1", title: "Solutions, Raoult's Law & Colligative Props", formula: "π = iCRT   |   ΔT_b = i·K_b·m", body: "Compute van 't Hoff factor (i) for dissociation/association and spot positive vs. negative azeotropes.", trap: "Always include van 't Hoff factor i for ionic electrolytes like NaCl/AlCl₃!" },
        { id: "nc2", title: "Equilibrium, pH Buffers & K_sp Solubility", formula: "pH = pK_a + log([Salt]/[Acid])  (Henderson)", body: "Common ion effect, buffer action, salt hydrolysis pH formulas, and selective precipitation.", trap: "Adding acid or base slightly is resisted best when [Salt] = [Acid]!" },
        { id: "nc3", title: "Chemical Bonding, MOT & Bond Order", formula: "Bond Order = ½(N_b − N_a)   |   Higher BO → Shorter bond", body: "Check O₂ paramagnetism (2 unpaired e⁻ in π* orbitals), dipole moments, and H-bonding boiling-point spikes.", trap: "CO (BO=3) and N₂ (BO=3) are isoelectronic diamagnetic species!" },
        { id: "nc4", title: "Biomolecules: Sugars, Amino Acids & Enzymes", formula: "Zwitterion: Net charge = 0 at Isoelectric Point (pI)", body: "Distinguish reducing vs. non-reducing sugars (sucrose!), peptide links, and Michaelis–Menten enzyme inhibition.", trap: "Sucrose is a NON-REDUCING disaccharide (glycosidic lock on both carbons)." },
        { id: "nc5", title: "GOC: Resonance, Inductive & Aromaticity", formula: "Hückel Aromatic Rule: (4n + 2) π electrons (planar cyclic)", body: "Rank carbocation, carbanion, and radical stability plus acidic/basic strength of phenols vs. alcohols vs. anilines.", trap: "Nitro (−NO₂) at ortho/para dramatically boosts phenol acidity!" },
        { id: "nc6", title: "Named Reactions Blitz (Aldol, Cannizzaro, Reimer)", formula: "Aldol needs α-H  |  Cannizzaro needs NO α-H", body: "High-yield NCERT reagents: Tollen's, Fehling's, Iodoform, Hofmann bromamide, Sandmeyer, and Grignard.", trap: "Formaldehyde & benzaldehyde undergo Cannizzaro disproportionation!" },
        { id: "nc7", title: "d & f Block, Lanthanoid Contraction & Colors", formula: "μ = √[n(n + 2)] Bohr Magnetons (spin-only)", body: "Predict KMnO₄/K₂Cr₂O₇ oxidizing behavior across pH and explain Zr ≈ Hf atomic radius similarity.", trap: "Zn²⁺, Cu⁺, and Sc³⁺ are colorless (d¹⁰ / d⁰ configurations)!" }
      ]
    },
    {
      id: "phy",
      name: "Physics NEET Models (Medical High-Yield)",
      icon: "⚛️",
      color: "#38bdf8",
      key: "physics",
      modules: [
        { id: "np1", title: "Units, Dimensions & Error Propagation", formula: "% Error in (A²·B / C³) = 2ΔA% + ΔB% + 3ΔC%", body: "Verify equations dimensionally and compute screw gauge / vernier caliper zero errors cleanly.", trap: "Errors ALWAYS add up — never subtract them!" },
        { id: "np2", title: "Fluid Mechanics, Bernoulli & Viscosity", formula: "P + ½ρv² + ρgh = Constant  |  F_v = 6πηrv", body: "Terminal velocity, Poiseuille blood flow (~r⁴!), surface tension capillarity, and excess bubble pressure (4T/R).", trap: "Halving blood-vessel radius multiplies flow resistance by 16×!" },
        { id: "np3", title: "Ray Optics, Human Eye & Instruments", formula: "1/f = 1/v − 1/u  |  Magnifying Power M = L/f_o · (1 + D/f_e)", body: "Compound microscope, astronomical telescope, critical angle sin(i_c) = 1/μ, and prism minimum deviation.", trap: "Two thin lenses in contact add powers: P = P₁ + P₂." },
        { id: "np4", title: "Current Electricity, Bridges & Kirchhoff", formula: "Balanced Wheatstone: R₁/R₂ = R₃/R₄", body: "Drift velocity, meter bridge, temperature coefficient α, and bulb brightness in series vs. parallel.", trap: "In parallel, the HIGHER-wattage rated bulb glows brighter!" },
        { id: "np5", title: "Modern Physics, Nuclei & Radioactivity", formula: "N = N₀·(1/2)^(t/T₁/₂)  |  Q-value = Δm × 931.5 MeV", body: "Photoelectric graphs, de Broglie wavelength λ = h/√(2mE), alpha/beta decay shifts, and nuclear radius R ∝ A^(1/3).", trap: "Doubling accelerating voltage shrinks λ by √2, not 2!" },
        { id: "np6", title: "Semiconductors, Diodes & Logic Gates", formula: "AND (·) | OR (+) | NOT (') | NAND | NOR", body: "Forward vs. reverse bias depletion layer, Zener voltage regulator, and universal NAND/NOR truth tables.", trap: "Reverse-bias current is tiny (μA) from minority carriers." },
        { id: "np7", title: "Thermodynamics, Carnot & Kinetic Theory", formula: "η = 1 − T_cold / T_hot  (in Kelvin!)  |  f/2·RT", body: "Isothermal, adiabatic (PV^γ = const), isochoric, and isobaric P–V loop work comparisons.", trap: "Always convert °C to Kelvin before computing Carnot efficiency!" }
      ]
    }
  ];

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function hasDirectAccess() {
    // STRICT CHECK: direct purchase of `neet-models-2399` ONLY — zero subscription bypass!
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

  function buildNEETVideo(sub, mod) {
    const color = sub.color || "#10b981";
    return {
      id: `neet-vid-${mod.id}`,
      title: mod.title,
      subjectId: sub.key,
      subjectName: `NEET Models Pro • ${sub.name}`,
      subjectIcon: sub.icon,
      color,
      scenes: [
        { badge: "NEET PRO MODEL", title: mod.title, narration: `Welcome to the paid NEET Models Pro Course App! Today Kaaji breaks down ${mod.title} from ${sub.name}.`, bullets: ["NEET UG High-Yield NCERT Focus", sub.name, "Exclusive ₹2,399 Pro App"], visual: "orbit", art: sub.id === "bio" ? "lab" : "space", color },
        { badge: "CORE CONCEPT", title: "NCERT Mechanism & Logic", narration: mod.body, bullets: [mod.body.slice(0, 62)], visual: "waves", art: "lab", color },
        { badge: "HIGH-YIELD ANCHOR", title: "Key Formula / Rule", narration: `Lock this exact NEET anchor into memory: ${mod.formula}`, formula: mod.formula, bullets: ["Recall cleanly in 10 seconds", "Review NCERT diagrams too"], visual: "grid", art: "teacher", color },
        { badge: "NEET TRAP ALERT", title: "Don't Lose −1 Mark Here!", narration: `Be careful! ${mod.trap}`, bullets: [mod.trap], visual: "pulse", art: "teacher", color },
        { badge: "RECAP", title: "Model Mastered!", narration: `Mark ${mod.title} complete inside your NEET Models Pro App to earn XP and build your verified certificate!`, bullets: ["Practice in Punnett / ECG / BMI Lab", "Aim for 720/720!"], visual: "stars", art: "space", color }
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
        <div class="card" style="background:linear-gradient(135deg,#052e16 0%,#064e3b 48%,#1e1b4b 100%);border:2px solid #10b981;padding:32px;color:#f8fafc">
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:10px">
            <span class="chip success">🔒 PAID PRO COURSE APP • ₹2,399</span>
            <span class="chip" style="background:rgba(239,68,68,0.22);border-color:#ef4444;color:#fecaca">NO SUBSCRIPTION / EXTERNAL BYPASS</span>
          </div>
          <h1 style="margin:4px 0 10px;font-size:clamp(26px,3.8vw,40px);font-weight:950;line-height:1.12">🩺 NEET Models — Paid Pro Course App</h1>
          <p style="margin:0 0 18px;font-size:14.5px;color:#e2e8f0;max-width:720px;line-height:1.6">
            Exclusive standalone <strong>NEET UG</strong> medical entrance preparation suite featuring <strong>${totalMods} high-yield Biology, Chemistry &amp; Physics models</strong>, NCERT trap alerts, <strong>3 exclusive interactive NEET simulators</strong> (Punnett Square, Cardiac Output &amp; ECG, BMI &amp; RQ), animated 3D videos, and a verified certificate.
          </p>
          <div class="row" style="gap:14px;flex-wrap:wrap;align-items:center">
            <div style="font-size:40px;font-weight:950;color:#6ee7b7;line-height:1">₹2,399</div>
            <a href="${payUrl()}" class="btn btn-primary" style="text-decoration:none;background:linear-gradient(135deg,#059669,#10b981);color:#052e16;font-weight:900;padding:12px 22px">💳 Pay ₹2,399 to Unlock App &rarr;</a>
          </div>
          <div style="font-size:12px;color:#a7f3d0;margin-top:12px">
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
              <div class="muted" style="font-size:11.8px;margin-bottom:10px">${sub.modules.length} NEET UG High-Yield Models</div>
              <ul style="margin:0;padding-left:18px;font-size:12.4px;color:var(--text-muted);line-height:1.65">
                ${sub.modules.map(m => `<li>${esc(m.title)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>

        <div class="card" style="border-color:rgba(16,185,129,0.4);padding:18px 22px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
          <div>
            <strong style="font-size:15px">Ready to unlock all ${totalMods} NEET Models + 3 Exclusive Simulators?</strong>
            <div class="muted" style="font-size:12.5px">Instant E-Receipt + unlocks immediately after verified ₹2,399 payment via Razorpay / UPI (7005695397@axl).</div>
          </div>
          <a href="${payUrl()}" class="btn btn-primary btn-sm" style="text-decoration:none;background:linear-gradient(135deg,#059669,#2563eb)">💳 Unlock NEET Models (₹2,399) &rarr;</a>
        </div>
      </div>
    `;
  }

  /* ---------------- UNLOCKED FULL PRO APP ---------------- */
  function renderUnlocked(container, { onNavigate, onXP, openModal, toast, state, onSave }) {
    let activeSub = "bio";
    let simTab = "punnett";
    let p1 = "Tt", p2 = "Tt";
    let hr = 72, sv = 70;
    let wt = 62, ht = 168, subRq = "carb";

    function paint() {
      const done = loadDone();
      const totalMods = SUBJECT_MODELS.reduce((a, s) => a + s.modules.length, 0);
      const curSub = SUBJECT_MODELS.find(s => s.id === activeSub) || SUBJECT_MODELS[0];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <div class="chip success mb-1">✓ VERIFIED DIRECT PURCHASE • ₹2,399 UNLOCKED</div>
            <h1 class="view-title">🩺 NEET Models — Paid Pro Course App</h1>
            <p class="view-sub">Full access to all ${totalMods} NEET UG Biology, Chemistry &amp; Physics models, trap alerts, animated videos &amp; 3 exclusive simulators.</p>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <span class="chip primary">Mastered: ${done.length}/${totalMods}</span>
            <button class="btn btn-sm" id="neetRecBtn">🧾 E-Receipt</button>
            <button class="btn btn-sm btn-success" id="neetCertBtn">🏆 Certificate</button>
          </div>
        </div>

        <div class="card mb-2" style="border-color:rgba(16,185,129,0.45)">
          <div class="row-between mb-2" style="flex-wrap:wrap;gap:8px">
            <h3 style="margin:0">🧬 Exclusive Interactive NEET Model Simulator</h3>
            <div class="row" style="gap:6px">
              <button class="wc-fpill ${simTab === "punnett" ? "active" : ""}" data-nsim="punnett">Punnett Square</button>
              <button class="wc-fpill ${simTab === "ecg" ? "active" : ""}" data-nsim="ecg">Cardiac Output &amp; ECG</button>
              <button class="wc-fpill ${simTab === "bmi" ? "active" : ""}" data-nsim="bmi">BMI &amp; RQ Analyzer</button>
            </div>
          </div>
          <div id="neetSimHost"></div>
        </div>

        <div class="row mb-2" style="gap:8px;flex-wrap:wrap">
          ${SUBJECT_MODELS.map(s => `
            <button class="btn btn-sm ${s.id === activeSub ? "btn-primary" : ""}" data-nsub="${s.id}">${s.icon} ${esc(s.name)} (${s.modules.length})</button>
          `).join("")}
        </div>

        <div class="grid-2" style="gap:14px">
          ${curSub.modules.map((m, idx) => {
            const isD = done.includes(m.id);
            return `
              <div class="card" style="border-color:${isD ? "#10b981" : curSub.color + "55"}">
                <div class="row-between mb-1">
                  <strong style="font-size:14.5px">${idx + 1}. ${esc(m.title)}</strong>
                  <button class="check" data-ntog="${m.id}" style="cursor:pointer;background:${isD ? "var(--success)" : "transparent"}" title="Mark mastered (+25 XP)">&#10003;</button>
                </div>
                <div class="formula-box" style="margin:6px 0;font-size:12.5px">${esc(m.formula)}</div>
                <p style="font-size:12.8px;margin:6px 0;color:var(--text-muted)">${esc(m.body)}</p>
                <div class="quiz-explain" style="padding:8px 10px;font-size:12px;margin:6px 0"><strong>⚠️ NEET Trap:</strong> ${esc(m.trap)}</div>
                <button class="btn btn-sm btn-primary mt-1" data-nvid="${m.id}">&#127916; Watch Animated NEET Video</button>
              </div>
            `;
          }).join("")}
        </div>
      `;

      const host = container.querySelector("#neetSimHost");
      if (simTab === "punnett") {
        const a = p1.split(""), b = p2.split("");
        const norm = (x, y) => [x, y].sort((u, v) => (u === u.toUpperCase() && v !== v.toUpperCase() ? -1 : u !== u.toUpperCase() && v === v.toUpperCase() ? 1 : u.localeCompare(v))).join("");
        const cells = [norm(a[0], b[0]), norm(a[0], b[1]), norm(a[1], b[0]), norm(a[1], b[1])];
        const dom = cells.filter(g => /[A-Z]/.test(g)).length;
        const rec = 4 - dom;
        const counts = {};
        cells.forEach(g => { counts[g] = (counts[g] || 0) + 1; });
        host.innerHTML = `
          <div class="grid-2" style="gap:14px;align-items:center">
            <div>
              <div class="row mb-2" style="gap:10px">
                <label>Parent 1: <select id="nP1">${["TT","Tt","tt"].map(g => `<option value="${g}" ${g===p1?"selected":""}>${g}</option>`).join("")}</select></label>
                <label>Parent 2: <select id="nP2">${["TT","Tt","tt"].map(g => `<option value="${g}" ${g===p2?"selected":""}>${g}</option>`).join("")}</select></label>
              </div>
              <div class="quiz-explain" style="font-size:12.8px">
                Phenotype: <strong>${dom} Dominant : ${rec} Recessive</strong><br/>
                Genotypes: <strong>${Object.entries(counts).map(([k, v]) => `${k}(${v})`).join("  •  ")}</strong>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-width:240px;margin:0 auto">
              ${cells.map(g => `<div style="padding:18px;border-radius:12px;text-align:center;font-weight:900;font-size:20px;background:${/[A-Z]/.test(g) ? "rgba(16,185,129,0.22)" : "rgba(244,63,94,0.2)"};border:2px solid ${/[A-Z]/.test(g) ? "#10b981" : "#f43f5e"}">${g}</div>`).join("")}
            </div>
          </div>
        `;
        host.querySelector("#nP1").onchange = e => { p1 = e.target.value; paint(); };
        host.querySelector("#nP2").onchange = e => { p2 = e.target.value; paint(); };
      } else if (simTab === "ecg") {
        const co = (hr * sv) / 1000;
        const cycleSec = 60 / hr;
        host.innerHTML = `
          <div class="grid-2" style="gap:14px;align-items:center">
            <div>
              <div class="control-row"><label>Heart Rate (HR): <strong>${hr} bpm</strong></label><input type="range" id="nHr" min="45" max="160" value="${hr}"/></div>
              <div class="control-row mt-1"><label>Stroke Volume (SV): <strong>${sv} mL</strong></label><input type="range" id="nSv" min="45" max="110" value="${sv}"/></div>
              <div class="quiz-explain mt-2" style="font-size:12.6px">
                <strong>Cardiac Output = ${co.toFixed(2)} L/min</strong><br/>
                Cardiac Cycle Duration = <strong>${cycleSec.toFixed(2)} s/beat</strong>
              </div>
            </div>
            <canvas id="nEcgCv" width="400" height="150" style="width:100%;height:auto;background:#070c1b;border-radius:10px"></canvas>
          </div>
        `;
        const cv = host.querySelector("#nEcgCv"), ctx = cv.getContext("2d");
        ctx.strokeStyle = "#34d399"; ctx.lineWidth = 2.6; ctx.beginPath();
        const beats = Math.max(2, Math.round(hr / 28));
        for (let x = 0; x <= 400; x++) {
          const ph = ((x / 400) * beats) % 1;
          let y = 85;
          if (ph > 0.1 && ph < 0.18) y -= Math.sin(((ph - 0.1) / 0.08) * Math.PI) * 14; // P
          else if (ph > 0.25 && ph < 0.28) y += 12; // Q
          else if (ph >= 0.28 && ph < 0.33) y -= 58; // R spike
          else if (ph >= 0.33 && ph < 0.37) y += 18; // S
          else if (ph > 0.50 && ph < 0.65) y -= Math.sin(((ph - 0.5) / 0.15) * Math.PI) * 20; // T
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        host.querySelector("#nHr").oninput = e => { hr = Number(e.target.value); paint(); };
        host.querySelector("#nSv").oninput = e => { sv = Number(e.target.value); paint(); };
      } else {
        const hm = ht / 100;
        const bmi = wt / (hm * hm);
        const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal (Healthy)" : bmi < 30 ? "Overweight" : "Obese";
        const rqMap = {
          carb: ["1.0", "Glucose: 6CO₂ / 6O₂ = 1.0"],
          fat: ["0.7", "Tripalmitin: 102 CO₂ / 145 O₂ ≈ 0.7"],
          protein: ["0.9", "Proteins ≈ 0.9"],
          anaerobic: ["∞", "Zero O₂ consumed → RQ = ∞"]
        };
        const [rqVal, rqNote] = rqMap[subRq];
        host.innerHTML = `
          <div class="grid-2" style="gap:14px;align-items:center">
            <div>
              <div class="control-row"><label>Weight: <strong>${wt} kg</strong></label><input type="range" id="nWt" min="35" max="120" value="${wt}"/></div>
              <div class="control-row mt-1"><label>Height: <strong>${ht} cm</strong></label><input type="range" id="nHt" min="135" max="200" value="${ht}"/></div>
              <div class="control-row mt-1"><label>Substrate (RQ):</label>
                <select id="nRq">
                  <option value="carb" ${subRq==="carb"?"selected":""}>Carbohydrates (1.0)</option>
                  <option value="fat" ${subRq==="fat"?"selected":""}>Fats / Tripalmitin (0.7)</option>
                  <option value="protein" ${subRq==="protein"?"selected":""}>Proteins (0.9)</option>
                  <option value="anaerobic" ${subRq==="anaerobic"?"selected":""}>Anaerobic (∞)</option>
                </select>
              </div>
            </div>
            <div class="card" style="background:var(--bg-input);padding:14px">
              <div style="font-size:20px;font-weight:900;color:#6ee7b7">BMI = ${bmi.toFixed(1)} • ${cat}</div>
              <div style="font-size:15px;font-weight:800;color:#fde047;margin-top:8px">RQ = ${rqVal}</div>
              <div class="muted" style="font-size:12px">${rqNote}</div>
            </div>
          </div>
        `;
        host.querySelector("#nWt").oninput = e => { wt = Number(e.target.value); paint(); };
        host.querySelector("#nHt").oninput = e => { ht = Number(e.target.value); paint(); };
        host.querySelector("#nRq").onchange = e => { subRq = e.target.value; paint(); };
      }

      container.querySelectorAll("[data-nsim]").forEach(b => b.addEventListener("click", () => { simTab = b.dataset.nsim; paint(); }));
      container.querySelectorAll("[data-nsub]").forEach(b => b.addEventListener("click", () => { activeSub = b.dataset.nsub; paint(); }));
      container.querySelectorAll("[data-ntog]").forEach(b => b.addEventListener("click", () => {
        const id = b.dataset.ntog;
        let list = loadDone();
        if (list.includes(id)) list = list.filter(x => x !== id);
        else { list.push(id); if (onXP) onXP(25, `neet:${id}`, false); }
        saveDone(list); paint();
      }));
      container.querySelectorAll("[data-nvid]").forEach(b => b.addEventListener("click", () => {
        const mod = curSub.modules.find(m => m.id === b.dataset.nvid);
        if (mod) onNavigate("videos", { videoObj: buildNEETVideo(curSub, mod) });
      }));
      container.querySelector("#neetRecBtn")?.addEventListener("click", () => window.AtlasReceipts?.openMyReceipts?.(openModal));
      container.querySelector("#neetCertBtn")?.addEventListener("click", () => {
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
