/* =====================================================================
   ATLAS ACADEMY — Ventures, Debate, MUN & Career Sims (45–50)
   45. Atlas Startup Simulator   48. Atlas Debate Arena
   46. Atlas Patent Studio       49. Atlas Model United Nations
   47. Atlas Project Incubator   50. Atlas Career Simulator
   ZERO fake student names — 100% interactive user-owned workspaces!
   ===================================================================== */

window.AtlasVentures = (() => {
  const STORE_KEY = "atlas_ventures_v1";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        startups: Array.isArray(s.startups) ? s.startups : [],
        patents: Array.isArray(s.patents) ? s.patents : [],
        incubations: Array.isArray(s.incubations) ? s.incubations : [],
        debates: Array.isArray(s.debates) ? s.debates : [],
        munDocs: Array.isArray(s.munDocs) ? s.munDocs : [],
        careerDone: s.careerDone && typeof s.careerDone === "object" ? s.careerDone : {}
      };
    } catch (_) {
      return { startups: [], patents: [], incubations: [], debates: [], munDocs: [], careerDone: {} };
    }
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  const DEBATE_TOPICS = [
    "Should AI tutors be integrated into every school classroom?",
    "Should space exploration receive more public funding than deep-ocean research?",
    "Are continuous project assessments better than single annual exams?",
    "Should all schools teach financial literacy & coding from Class 6?"
  ];

  const CAREER_SCENARIOS = [
    {
      id: "cs-eng", role: "Software / Site Reliability Engineer", icon: "💻",
      prompt: "Minutes before a big school exam portal launch, users report pages loading in 9 seconds instead of 1 second. What do you do FIRST?",
      choices: [
        { txt: "Measure bottlenecks (network, cache & DB queries) with logs before editing code", ok: true, fb: "Spot on! Root-cause diagnosis saves time and prevents breaking other systems." },
        { txt: "Randomly delete features until it feels faster", ok: false, fb: "Guessing risks breaking critical flows without confirming the true bottleneck." },
        { txt: "Ignore it and hope fewer students visit", ok: false, fb: "Proactive engineering fixes performance before launch traffic spikes!" }
      ]
    },
    {
      id: "cs-med", role: "Doctor / Emergency Triage", icon: "🩺",
      prompt: "Two patients arrive together: one has a mild ankle sprain and another has sudden shortness of breath. How do you prioritize?",
      choices: [
        { txt: "Assess & stabilize the breathing emergency immediately (Airway/Breathing first)", ok: true, fb: "Correct! Clinical triage prioritizes life-threatening airway & breathing risks first." },
        { txt: "Always treat whoever checked in first regardless of symptoms", ok: false, fb: "First-come-first-served fails in emergency medicine — urgency dictates triage." },
        { txt: "Send both home without vital checks", ok: false, fb: "Vital checks & symptom screening are mandatory for patient safety." }
      ]
    },
    {
      id: "cs-ias", role: "Civil Services / District Administrator", icon: "🏛️",
      prompt: "Heavy monsoon rains flood two rural roads connecting schools to a district town. Which response balances speed & long-term resilience?",
      choices: [
        { txt: "Restore safe temporary access & school continuity now, then audit drainage for permanent rebuild", ok: true, fb: "Balanced governance protects citizens immediately while fixing the root infrastructure flaw." },
        { txt: "Close schools for the entire season with no remote/alternate plan", ok: false, fb: "Public administration protects continuity of essential education." },
        { txt: "Repaint the road signs only", ok: false, fb: "Cosmetic fixes don't resolve flooding or safety hazards." }
      ]
    },
    {
      id: "cs-founder", role: "Startup Founder / Entrepreneur", icon: "🚀",
      prompt: "Only 4 of 50 students renew your ₹99/month study app after the first month. What is the smartest next step?",
      choices: [
        { txt: "Interview those students to learn what they valued & what was missing before spending on ads", ok: true, fb: "Smart entrepreneurship! Fix product-market retention before scaling marketing spend." },
        { txt: "Triple the price immediately without improving the product", ok: false, fb: "Raising prices on low retention usually drives away remaining users." },
        { txt: "Spend all funds on billboards right away", ok: false, fb: "Marketing into a leaky bucket wastes capital." }
      ]
    }
  ];

  function render(container, { state, onXP, openModal, toast, initialTab = "startup" }) {
    let tab = initialTab;
    let scIdx = 0;
    let scPicked = null;

    const paint = () => {
      const st = loadStore();
      const sess = window.AtlasAuth?.getSession?.();
      const meName = String(sess?.name || state?.studentName || "").trim() || "Atlas Scholar";

      const TABS = [
        { id: "startup", label: "🚀 Startup Sim" },
        { id: "patent", label: "📑 Patent Studio" },
        { id: "incubator", label: "🏗️ Project Incubator" },
        { id: "debate", label: "🎙️ Debate Arena" },
        { id: "mun", label: "🕊️ Model UN" },
        { id: "career", label: "🎭 Career Simulator" }
      ];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🚀 Ventures, Debate &amp; Simulations (45–50)</h1>
            <p class="view-sub">Practice entrepreneurship, invention patents, structured project incubation, moderated debates, MUN diplomacy &amp; career decisions!</p>
          </div>
          <span class="chip accent">6 Studios</span>
        </div>
        <div class="row mb-2" style="gap:7px; flex-wrap:wrap">
          ${TABS.map(t => `<button type="button" class="wc-fpill ${tab === t.id ? "active" : ""}" data-vtab="${t.id}">${t.label}</button>`).join("")}
        </div>
        <div id="venBody"></div>
      `;
      container.querySelectorAll("[data-vtab]").forEach(b => b.onclick = () => { tab = b.dataset.vtab; scPicked = null; paint(); });
      const body = container.querySelector("#venBody");

      /* ========== 45. STARTUP SIMULATOR ========== */
      if (tab === "startup") {
        body.innerHTML = `
          <form id="stForm" class="card mb-2" style="border-color:rgba(99,102,241,0.45)">
            <h3 style="margin-top:0">🚀 Build &amp; Test a Fictional Startup Idea (+45 XP)</h3>
            <div class="grid-3" style="gap:8px">
              <input id="stName" placeholder="Startup name" required />
              <input id="stCust" placeholder="Target customer (e.g., Class 8-10 students)" required />
              <input id="stPrice" type="number" min="1" value="99" placeholder="Price per user (₹/mo)" required />
              <input id="stUsers" type="number" min="1" value="100" placeholder="Est. paying users" required />
              <input id="stCost" type="number" min="0" value="4000" placeholder="Monthly operating cost (₹)" required />
              <input id="stPitch" placeholder="1-line value proposition" required />
            </div>
            <button type="submit" class="btn btn-primary btn-sm mt-2">Simulate Financials &amp; Save</button>
          </form>
          ${st.startups.length ? `
            <div class="grid-2" style="gap:12px">
              ${st.startups.map(s => {
                const rev = s.price * s.users;
                const prof = rev - s.cost;
                const be = s.price > 0 ? Math.ceil(s.cost / s.price) : 0;
                const margin = rev > 0 ? Math.round((prof / rev) * 100) : 0;
                return `
                  <div class="card">
                    <div class="row-between"><strong>🚀 ${esc(s.name)}</strong><button type="button" class="btn btn-sm" data-stdel="${s.id}" style="color:#f87171">✕</button></div>
                    <div class="muted" style="font-size:12px; margin:3px 0">${esc(s.customer)} • "${esc(s.pitch)}"</div>
                    <div class="grid-2 mt-1" style="gap:6px; font-size:12.5px">
                      <div class="card" style="padding:8px">Revenue: <strong>₹${rev.toLocaleString()}/mo</strong></div>
                      <div class="card" style="padding:8px">Profit: <strong style="color:${prof >= 0 ? "#10b981" : "#f87171"}">₹${prof.toLocaleString()}/mo</strong></div>
                      <div class="card" style="padding:8px">Margin: <strong>${margin}%</strong></div>
                      <div class="card" style="padding:8px">Break-even: <strong>${be} users</strong></div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          ` : `<div class="card" style="padding:24px; text-align:center"><p class="muted">Enter your first fictional business idea above to test revenue, profit, margin &amp; break-even users!</p></div>`}
        `;
        body.querySelector("#stForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.startups.unshift({ id: "su-" + Date.now(), name: body.querySelector("#stName").value.trim(), customer: body.querySelector("#stCust").value.trim(), price: Number(body.querySelector("#stPrice").value), users: Number(body.querySelector("#stUsers").value), cost: Number(body.querySelector("#stCost").value), pitch: body.querySelector("#stPitch").value.trim() });
          saveStore(cur); onXP?.(45, `startup:${cur.startups[0].id}`); toast?.("Startup simulated! +45 XP!", "success"); paint();
        };
        body.querySelectorAll("[data-stdel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.startups = cur.startups.filter(x => x.id !== b.dataset.stdel); saveStore(cur); paint();
        });
      }

      /* ========== 46. PATENT STUDIO ========== */
      if (tab === "patent") {
        body.innerHTML = `
          <form id="ptForm" class="card mb-2" style="border-color:rgba(245,158,11,0.45)">
            <h3 style="margin-top:0">📑 Invention Disclosure Notebook (+50 XP)</h3>
            <div class="grid-2" style="gap:8px">
              <input id="ptTitle" placeholder="Invention title" required />
              <input id="ptField" placeholder="Technical field (e.g., Clean Water, Robotics)" required />
            </div>
            <textarea id="ptGap" rows="2" placeholder="Prior Art Gap — Why do existing solutions fall short?" style="width:100%; margin-top:8px" required></textarea>
            <textarea id="ptMech" rows="2" placeholder="How It Works — Core mechanism / design" style="width:100%; margin-top:8px" required></textarea>
            <textarea id="ptClaim" rows="2" placeholder="Key Novel Claim — What is uniquely yours?" style="width:100%; margin-top:8px" required></textarea>
            <button type="submit" class="btn btn-primary btn-sm mt-2">Save Invention Disclosure</button>
          </form>
          ${st.patents.map(p => `
            <div class="card mb-2">
              <div class="row-between"><span class="chip warn">DRAFT DISCLOSURE • ${esc(p.field)}</span><button type="button" class="btn btn-sm" data-ptdel="${p.id}" style="color:#f87171">✕</button></div>
              <h3 style="margin:6px 0 3px">${esc(p.title)}</h3>
              <div class="muted" style="font-size:12px">Inventor: <strong>${esc(p.inventor)}</strong> • Logged ${esc(p.date)}</div>
              <p style="font-size:12.8px; margin:6px 0"><strong>Novelty Claim:</strong> ${esc(p.claim)}</p>
              <button type="button" class="btn btn-sm" data-ptview="${p.id}">Open Printable Disclosure</button>
            </div>
          `).join("")}
        `;
        body.querySelector("#ptForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.patents.unshift({ id: "pt-" + Date.now(), title: body.querySelector("#ptTitle").value.trim(), field: body.querySelector("#ptField").value.trim(), gap: body.querySelector("#ptGap").value.trim(), mech: body.querySelector("#ptMech").value.trim(), claim: body.querySelector("#ptClaim").value.trim(), inventor: meName, date: new Date().toLocaleDateString("en-IN") });
          saveStore(cur); onXP?.(50, `patent:${cur.patents[0].id}`); toast?.("Invention documented! +50 XP!", "success"); paint();
        };
        body.querySelectorAll("[data-ptview]").forEach(b => b.onclick = () => {
          const p = st.patents.find(x => x.id === b.dataset.ptview);
          if (p) openModal?.(`📑 Disclosure: ${p.title}`, `<p class="muted">Inventor: <strong>${esc(p.inventor)}</strong> • Field: ${esc(p.field)} • ${esc(p.date)}</p><h4>Prior Art Gap</h4><p>${esc(p.gap)}</p><h4>Technical Mechanism</h4><p>${esc(p.mech)}</p><h4>Novel Claim</h4><p>${esc(p.claim)}</p><p class="muted" style="font-size:11.5px"><em>Note: Educational disclosure notebook only — not a government patent filing.</em></p>`);
        });
        body.querySelectorAll("[data-ptdel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.patents = cur.patents.filter(x => x.id !== b.dataset.ptdel); saveStore(cur); paint();
        });
      }

      /* ========== 47. PROJECT INCUBATOR ========== */
      if (tab === "incubator") {
        const phases = ["Discovery", "Design", "Build Prototype", "Test & Launch"];
        body.innerHTML = `
          <form id="incForm" class="card mb-2">
            <h3 style="margin-top:0">🏗️ Start a 4-Phase Incubated Project (+40 XP)</h3>
            <div class="row" style="gap:8px; flex-wrap:wrap">
              <input id="incTitle" placeholder="Project name" style="flex:1; min-width:220px" required />
              <input id="incGoal" placeholder="Measurable outcome" style="flex:1; min-width:220px" required />
              <button type="submit" class="btn btn-primary btn-sm">Launch Incubator Track</button>
            </div>
          </form>
          ${st.incubations.map(p => {
            const done = (p.checks || []).filter(Boolean).length;
            const pct = Math.round((done / 4) * 100);
            return `
              <div class="card mb-2">
                <div class="row-between"><strong>🏗️ ${esc(p.title)}</strong><div class="row" style="gap:6px"><span class="chip success">${pct}%</span><button type="button" class="btn btn-sm" data-incdel="${p.id}" style="color:#f87171">✕</button></div></div>
                <div class="muted" style="font-size:12px; margin:3px 0 8px">Goal: ${esc(p.goal)}</div>
                <div class="grid-4" style="gap:8px">
                  ${phases.map((ph, i) => `
                    <label style="display:flex; gap:6px; align-items:center; padding:8px; border:1px solid var(--border); border-radius:8px; font-size:12.5px; cursor:pointer">
                      <input type="checkbox" data-incchk="${p.id}" data-idx="${i}" ${p.checks?.[i] ? "checked" : ""} /> ${i + 1}. ${ph}
                    </label>
                  `).join("")}
                </div>
              </div>
            `;
          }).join("")}
        `;
        body.querySelector("#incForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.incubations.unshift({ id: "inc-" + Date.now(), title: body.querySelector("#incTitle").value.trim(), goal: body.querySelector("#incGoal").value.trim(), checks: [false, false, false, false] });
          saveStore(cur); onXP?.(40, `inc:${cur.incubations[0].id}`); toast?.("Project added to Incubator! +40 XP!", "success"); paint();
        };
        body.querySelectorAll("[data-incchk]").forEach(chk => chk.onchange = () => {
          const cur = loadStore(); const p = cur.incubations.find(x => x.id === chk.dataset.incchk);
          if (p) { p.checks[Number(chk.dataset.idx)] = chk.checked; saveStore(cur); paint(); }
        });
        body.querySelectorAll("[data-incdel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.incubations = cur.incubations.filter(x => x.id !== b.dataset.incdel); saveStore(cur); paint();
        });
      }

      /* ========== 48. DEBATE ARENA ========== */
      if (tab === "debate") {
        body.innerHTML = `
          <form id="dbForm" class="card mb-2">
            <h3 style="margin-top:0">🎙️ Moderated Academic Debate Arena (+30 XP)</h3>
            <div class="grid-2" style="gap:8px">
              <select id="dbTopic">${DEBATE_TOPICS.map(t => `<option>${esc(t)}</option>`).join("")}</select>
              <select id="dbSide"><option value="FOR">Stance: FOR (Pro)</option><option value="AGAINST">Stance: AGAINST (Con)</option></select>
            </div>
            <textarea id="dbArg" rows="3" placeholder="Write your structured Claim + Evidence + Rebuttal (keep respectful & academic)..." style="width:100%; margin-top:8px" required></textarea>
            <button type="submit" class="btn btn-primary btn-sm mt-2">Submit Moderated Argument</button>
          </form>
          ${st.debates.map(d => `
            <div class="card mb-2">
              <div class="row-between"><span class="chip ${d.side === "FOR" ? "success" : "warn"}">${esc(d.side)}</span><button type="button" class="btn btn-sm" data-dbdel="${d.id}" style="color:#f87171">✕</button></div>
              <h4 style="margin:6px 0 3px">${esc(d.topic)}</h4>
              <div class="muted" style="font-size:11.5px">By <strong>${esc(d.author)}</strong></div>
              <p style="font-size:13px; margin:6px 0 0">${esc(d.arg)}</p>
            </div>
          `).join("")}
        `;
        body.querySelector("#dbForm").onsubmit = e => {
          e.preventDefault();
          const arg = body.querySelector("#dbArg").value.trim();
          if (/\b(hate|idiot|stupid|dumb|shut up)\b/i.test(arg)) return toast?.("Flagged by moderation — keep debate points respectful & evidence-based!", "warn");
          const cur = loadStore();
          cur.debates.unshift({ id: "db-" + Date.now(), topic: body.querySelector("#dbTopic").value, side: body.querySelector("#dbSide").value, arg, author: meName });
          saveStore(cur); onXP?.(30, `deb:${cur.debates[0].id}`); toast?.("Argument posted! +30 XP!", "success"); paint();
        };
        body.querySelectorAll("[data-dbdel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.debates = cur.debates.filter(x => x.id !== b.dataset.dbdel); saveStore(cur); paint();
        });
      }

      /* ========== 49. MODEL UNITED NATIONS ========== */
      if (tab === "mun") {
        body.innerHTML = `
          <form id="munForm" class="card mb-2">
            <h3 style="margin-top:0">🕊️ Model United Nations — Position Paper &amp; Resolution Builder (+40 XP)</h3>
            <div class="grid-3" style="gap:8px">
              <select id="munCom"><option>UNGA</option><option>UNESCO</option><option>UNEP</option><option>WHO</option><option>UNSC</option></select>
              <input id="munCountry" placeholder="Delegation (e.g., India)" required />
              <input id="munAgenda" placeholder="Agenda topic" required />
            </div>
            <textarea id="munSpeech" rows="3" placeholder="Opening Speech (Formal diplomatic tone: 'Honorable Chair, distinguished delegates...')" style="width:100%; margin-top:8px" required></textarea>
            <textarea id="munClause" rows="2" placeholder="Draft Operative Clause (e.g., 'Calls upon member states to...')" style="width:100%; margin-top:8px"></textarea>
            <button type="submit" class="btn btn-primary btn-sm mt-2">Save Position Paper</button>
          </form>
          ${st.munDocs.map(m => `
            <div class="card mb-2">
              <div class="row-between"><span class="chip accent">${esc(m.com)} • ${esc(m.country)}</span><button type="button" class="btn btn-sm" data-mundel="${m.id}" style="color:#f87171">✕</button></div>
              <h4 style="margin:6px 0 3px">${esc(m.agenda)}</h4>
              <p style="font-size:13px; margin:6px 0">${esc(m.speech)}</p>
              ${m.clause ? `<div class="muted" style="font-size:12.5px"><strong>Clause:</strong> ${esc(m.clause)}</div>` : ""}
            </div>
          `).join("")}
        `;
        body.querySelector("#munForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.munDocs.unshift({ id: "mun-" + Date.now(), com: body.querySelector("#munCom").value, country: body.querySelector("#munCountry").value.trim(), agenda: body.querySelector("#munAgenda").value.trim(), speech: body.querySelector("#munSpeech").value.trim(), clause: body.querySelector("#munClause").value.trim() });
          saveStore(cur); onXP?.(40, `mun:${cur.munDocs[0].id}`); toast?.("MUN position paper saved! +40 XP!", "success"); paint();
        };
        body.querySelectorAll("[data-mundel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.munDocs = cur.munDocs.filter(x => x.id !== b.dataset.mundel); saveStore(cur); paint();
        });
      }

      /* ========== 50. CAREER SIMULATOR ========== */
      if (tab === "career") {
        const sc = CAREER_SCENARIOS[scIdx];
        body.innerHTML = `
          <div class="row mb-2" style="gap:6px; flex-wrap:wrap">
            ${CAREER_SCENARIOS.map((s, i) => `<button type="button" class="wc-fpill ${i === scIdx ? "active" : ""}" data-csel="${i}">${s.icon} ${esc(s.role.split(" ")[0])} ${st.careerDone[s.id] ? "✓" : ""}</button>`).join("")}
          </div>
          <div class="card">
            <div class="row-between mb-1"><span class="chip accent">${sc.icon} ${esc(sc.role)}</span><span class="chip ${st.careerDone[sc.id] ? "success" : "warn"}">${st.careerDone[sc.id] ? "✓ COMPLETED" : "+30 XP"}</span></div>
            <h3 style="margin:6px 0 12px">${esc(sc.prompt)}</h3>
            <div style="display:flex; flex-direction:column; gap:8px">
              ${sc.choices.map((ch, i) => `
                <button type="button" class="quiz-opt ${scPicked !== null ? (ch.ok ? "correct" : (scPicked === i ? "wrong" : "")) : ""}" data-cpick="${i}" ${scPicked !== null ? "disabled" : ""}>
                  <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
                  <span>${esc(ch.txt)}</span>
                </button>
              `).join("")}
            </div>
            ${scPicked !== null ? `<div class="quiz-explain mt-2"><strong>${sc.choices[scPicked].ok ? "Great decision! 🎉" : "Consider this:"}</strong> ${esc(sc.choices[scPicked].fb)}</div>` : ""}
          </div>
        `;
        body.querySelectorAll("[data-csel]").forEach(b => b.onclick = () => { scIdx = Number(b.dataset.csel); scPicked = null; paint(); });
        body.querySelectorAll("[data-cpick]").forEach(b => b.onclick = () => {
          scPicked = Number(b.dataset.cpick);
          if (sc.choices[scPicked].ok) {
            const cur = loadStore(); cur.careerDone[sc.id] = true; saveStore(cur);
            onXP?.(30, `csim:${sc.id}`); toast?.("Scenario mastered! +30 XP!", "success");
          }
          paint();
        });
      }
    };

    paint();
  }

  return { render };
})();
