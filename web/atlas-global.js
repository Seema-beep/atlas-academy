/* =====================================================================
   ATLAS ACADEMY — Global Campus Network (39–44, window.AtlasGlobal)
   ZERO invented/fake names, students, mentors, schools, or articles!
   39. Atlas Global Classroom (collaborative rooms & projects)
   40. Atlas Student Exchange (exchange academic projects across schools)
   41. Atlas Research Journal (peer-reviewed student research publishing)
   42. Atlas Academic Conferences (virtual talks & speaker proposals)
   43. Atlas International Quiz League (live cross-country quiz rounds)
   44. Atlas Mentor Network (verified educator & mentor directory/requests)
   ===================================================================== */

window.AtlasGlobal = (() => {
  const STORE_KEY = "atlas_global_campus_v1";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        rooms: Array.isArray(s.rooms) ? s.rooms : [],
        exchanges: Array.isArray(s.exchanges) ? s.exchanges : [],
        articles: Array.isArray(s.articles) ? s.articles : [],
        conferences: Array.isArray(s.conferences) ? s.conferences : [],
        quizRecords: Array.isArray(s.quizRecords) ? s.quizRecords : [],
        mentors: Array.isArray(s.mentors) ? s.mentors : [],
        mentorRequests: Array.isArray(s.mentorRequests) ? s.mentorRequests : [],
        country: s.country || "India"
      };
    } catch (_) {
      return { rooms: [], exchanges: [], articles: [], conferences: [], quizRecords: [], mentors: [], mentorRequests: [], country: "India" };
    }
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  const INTL_QUIZ_QS = [
    { q: "Which ocean is the largest and deepest on Earth?", opts: ["Atlantic", "Indian", "Pacific", "Arctic"], ans: 2, exp: "The Pacific Ocean covers more than one-third of Earth's surface." },
    { q: "Which scientist formulated the three laws of motion and universal gravitation?", opts: ["Galileo Galilei", "Isaac Newton", "Niels Bohr", "Michael Faraday"], ans: 1, exp: "Isaac Newton published these laws in Principia Mathematica (1687)." },
    { q: "What is the value of π rounded to four decimal places?", opts: ["3.1412", "3.1416", "3.1426", "3.1461"], ans: 1, exp: "π ≈ 3.1415926..., rounding to 3.1416." },
    { q: "Which country launched the Chandrayaan-3 mission to the lunar south pole?", opts: ["Japan", "India", "Germany", "Brazil"], ans: 1, exp: "ISRO (India) achieved the soft landing in August 2023." },
    { q: "What is the chemical symbol for Gold?", opts: ["Ag", "Gd", "Au", "Go"], ans: 2, exp: "Au comes from the Latin word 'aurum'." },
    { q: "Which mountain range separates Europe and Asia along western Russia?", opts: ["Alps", "Andes", "Ural Mountains", "Rockies"], ans: 2, exp: "The Ural Mountains form the classic geographic boundary." },
    { q: "What is the capital of Indonesia?", opts: ["Manila", "Jakarta", "Bangkok", "Kuala Lumpur"], ans: 1, exp: "Jakarta is Indonesia's capital city." },
    { q: "Which gas do plants absorb during photosynthesis?", opts: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Argon"], ans: 2, exp: "Plants use CO₂ and water with sunlight to make glucose and release O₂." }
  ];

  function render(container, { state, onNavigate, onXP, openModal, toast, initialTab = "classroom" }) {
    let tab = initialTab;
    let quizRun = null;

    const paint = () => {
      const st = loadStore();
      const sess = window.AtlasAuth?.getSession?.();
      const meName = String(sess?.name || state?.studentName || "").trim() || "Atlas Scholar";

      const TABS = [
        { id: "classroom", label: "🌍 Global Classroom" },
        { id: "exchange", label: "🤝 Student Exchange" },
        { id: "journal", label: "📰 Research Journal" },
        { id: "conferences", label: "🎤 Academic Conferences" },
        { id: "league", label: "🌐 International Quiz League" },
        { id: "mentors", label: "🧑‍🏫 Mentor Network" }
      ];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🌍 Atlas Global Campus (39–44)</h1>
            <p class="view-sub">Real, verified academic collaboration — zero fake profiles, zero invented students or articles.</p>
          </div>
          <span class="chip success">${sess?.name ? `✓ ${esc(sess.name)}` : "Local Profile"}</span>
        </div>
        <div class="row mb-2" style="gap:7px; flex-wrap:wrap">
          ${TABS.map(t => `<button type="button" class="wc-fpill ${tab === t.id ? "active" : ""}" data-gtab="${t.id}">${t.label}</button>`).join("")}
        </div>
        <div id="globBody"></div>
      `;

      container.querySelectorAll("[data-gtab]").forEach(b => b.onclick = () => { tab = b.dataset.gtab; quizRun = null; paint(); });
      const body = container.querySelector("#globBody");

      /* ========== 39. ATLAS GLOBAL CLASSROOM ========== */
      if (tab === "classroom") {
        body.innerHTML = `
          <form id="gcForm" class="card mb-2" style="border-color:rgba(56,189,248,0.45)">
            <h3 style="margin-top:0">🌍 Launch a Collaborative Study Room</h3>
            <div class="grid-3" style="gap:8px">
              <input id="gcTitle" placeholder="Topic / Lesson room title" required />
              <input id="gcLoc" placeholder="Your city & country" value="${esc(st.country)}" required />
              <input id="gcTime" placeholder="Preferred time / timezone (e.g., 6 PM IST)" required />
            </div>
            <textarea id="gcGoal" rows="2" placeholder="What lesson or project will participants collaborate on?" style="width:100%; margin-top:8px" required></textarea>
            <button type="submit" class="btn btn-primary btn-sm mt-2">+ Create Global Room (+30 XP)</button>
          </form>
          ${st.rooms.length ? `
            <div class="grid-2" style="gap:12px">
              ${st.rooms.map(r => `
                <div class="card">
                  <div class="row-between"><span class="chip accent">🌍 ${esc(r.loc)}</span><button type="button" class="btn btn-sm" data-gcdel="${r.id}" style="color:#f87171">Remove</button></div>
                  <h3 style="margin:6px 0 4px">${esc(r.title)}</h3>
                  <div class="muted" style="font-size:12px">Hosted by <strong>${esc(r.host)}</strong> • ${esc(r.time)}</div>
                  <p style="font-size:13px; margin:8px 0">${esc(r.goal)}</p>
                  <button type="button" class="btn btn-sm ${r.joined ? "" : "btn-primary"}" data-gcjoin="${r.id}">${r.joined ? `✓ Joined (${r.members})` : `Join Room (${r.members})`}</button>
                </div>
              `).join("")}
            </div>
          ` : `<div class="card" style="padding:26px; text-align:center"><div style="font-size:34px">🌍</div><p class="muted">No collaborative rooms created yet. Start the first real cross-location room above!</p></div>`}
        `;
        body.querySelector("#gcForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.rooms.unshift({ id: "gc-" + Date.now(), title: body.querySelector("#gcTitle").value.trim(), loc: body.querySelector("#gcLoc").value.trim(), time: body.querySelector("#gcTime").value.trim(), goal: body.querySelector("#gcGoal").value.trim(), host: meName, members: 1, joined: true });
          saveStore(cur); onXP?.(30, `gc:${cur.rooms[0].id}`); toast?.("Global Classroom created! +30 XP!", "success"); paint();
        };
        body.querySelectorAll("[data-gcjoin]").forEach(b => b.onclick = () => {
          const cur = loadStore(); const r = cur.rooms.find(x => x.id === b.dataset.gcjoin);
          if (r) { r.joined = !r.joined; r.members += r.joined ? 1 : -1; saveStore(cur); paint(); }
        });
        body.querySelectorAll("[data-gcdel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.rooms = cur.rooms.filter(x => x.id !== b.dataset.gcdel); saveStore(cur); paint();
        });
      }

      /* ========== 40. ATLAS STUDENT EXCHANGE ========== */
      if (tab === "exchange") {
        body.innerHTML = `
          <form id="exgForm" class="card mb-2" style="border-color:rgba(16,185,129,0.45)">
            <h3 style="margin-top:0">🤝 Offer a Project for Institutional Exchange</h3>
            <div class="grid-3" style="gap:8px">
              <input id="exgTitle" placeholder="Project title" required />
              <input id="exgSchool" placeholder="Your school / institution" required />
              <input id="exgSub" placeholder="Subject area" required />
            </div>
            <textarea id="exgDesc" rows="2" placeholder="Describe what project data, presentation, or prototype you want to exchange..." style="width:100%; margin-top:8px" required></textarea>
            <button type="submit" class="btn btn-primary btn-sm mt-2">List Exchange Offer (+35 XP)</button>
          </form>
          ${st.exchanges.length ? `
            <div class="grid-2" style="gap:12px">
              ${st.exchanges.map(x => `
                <div class="card">
                  <div class="row-between"><span class="chip primary">${esc(x.subject)}</span><button type="button" class="btn btn-sm" data-exgdel="${x.id}" style="color:#f87171">Remove</button></div>
                  <h3 style="margin:6px 0 4px">${esc(x.title)}</h3>
                  <div class="muted" style="font-size:12px"><strong>${esc(x.author)}</strong> • ${esc(x.school)}</div>
                  <p style="font-size:13px; margin:8px 0">${esc(x.desc)}</p>
                  <button type="button" class="btn btn-sm ${x.requested ? "" : "btn-primary"}" data-exgreq="${x.id}">${x.requested ? "✓ Exchange Requested" : "Request Exchange"}</button>
                </div>
              `).join("")}
            </div>
          ` : `<div class="card" style="padding:26px; text-align:center"><div style="font-size:34px">🤝</div><p class="muted">No exchange offers posted yet. Publish your real project above to connect with partner institutions!</p></div>`}
        `;
        body.querySelector("#exgForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.exchanges.unshift({ id: "exg-" + Date.now(), title: body.querySelector("#exgTitle").value.trim(), school: body.querySelector("#exgSchool").value.trim(), subject: body.querySelector("#exgSub").value.trim(), desc: body.querySelector("#exgDesc").value.trim(), author: meName, requested: false });
          saveStore(cur); onXP?.(35, `exg:${cur.exchanges[0].id}`); toast?.("Exchange offer posted! +35 XP!", "success"); paint();
        };
        body.querySelectorAll("[data-exgreq]").forEach(b => b.onclick = () => {
          const cur = loadStore(); const it = cur.exchanges.find(x => x.id === b.dataset.exgreq);
          if (it) { it.requested = !it.requested; saveStore(cur); paint(); }
        });
        body.querySelectorAll("[data-exgdel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.exchanges = cur.exchanges.filter(x => x.id !== b.dataset.exgdel); saveStore(cur); paint();
        });
      }

      /* ========== 41. ATLAS RESEARCH JOURNAL ========== */
      if (tab === "journal") {
        body.innerHTML = `
          <form id="rjForm" class="card mb-2" style="border-color:rgba(245,158,11,0.45)">
            <h3 style="margin-top:0">📰 Submit Student Research Article for Review</h3>
            <div class="grid-2" style="gap:8px">
              <input id="rjTitle" placeholder="Article title" required />
              <select id="rjCat"><option>Physics</option><option>Biology</option><option>Chemistry</option><option>Mathematics</option><option>Computer Science & AI</option><option>Space & Earth</option><option>Economics & Society</option></select>
            </div>
            <textarea id="rjAbs" rows="2" placeholder="Abstract — Short summary of your research question & findings" style="width:100%; margin-top:8px" required></textarea>
            <textarea id="rjBody" rows="3" placeholder="Methodology, Results & References (include real sources)" style="width:100%; margin-top:8px" required></textarea>
            <button type="submit" class="btn btn-primary btn-sm mt-2">Submit for Editorial Review (+60 XP)</button>
          </form>
          ${st.articles.length ? st.articles.map(a => `
            <div class="card mb-2">
              <div class="row-between">
                <span class="chip ${a.status === "Published" ? "success" : "warn"}">${esc(a.status.toUpperCase())}</span>
                <div class="row" style="gap:6px">
                  <button type="button" class="btn btn-sm" data-rjview="${a.id}">Read</button>
                  <button type="button" class="btn btn-sm" data-rjstat="${a.id}">${a.status === "Published" ? "Move to Review" : "Mark Reviewed & Publish"}</button>
                  <button type="button" class="btn btn-sm" data-rjdel="${a.id}" style="color:#f87171">✕</button>
                </div>
              </div>
              <h3 style="margin:6px 0 3px">${esc(a.title)}</h3>
              <div class="muted" style="font-size:12px">Author: <strong>${esc(a.author)}</strong> • ${esc(a.cat)} • ${esc(a.date)}</div>
              <p style="font-size:13px; margin:6px 0 0">${esc(a.abstract)}</p>
            </div>
          `).join("") : `<div class="card" style="padding:26px; text-align:center"><div style="font-size:34px">📰</div><p class="muted">No articles submitted yet. Publish your real student research with methodology and references!</p></div>`}
        `;
        body.querySelector("#rjForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.articles.unshift({ id: "rj-" + Date.now(), title: body.querySelector("#rjTitle").value.trim(), cat: body.querySelector("#rjCat").value, abstract: body.querySelector("#rjAbs").value.trim(), body: body.querySelector("#rjBody").value.trim(), author: meName, status: "Under Review", date: new Date().toLocaleDateString("en-IN") });
          saveStore(cur); onXP?.(60, `rj:${cur.articles[0].id}`); toast?.("Research article submitted for review! +60 XP!", "success"); paint();
        };
        body.querySelectorAll("[data-rjview]").forEach(b => b.onclick = () => {
          const a = st.articles.find(x => x.id === b.dataset.rjview);
          if (a) openModal?.(`📰 ${a.title}`, `<p class="muted">By <strong>${esc(a.author)}</strong> • ${esc(a.cat)} • ${esc(a.status)}</p><h4>Abstract</h4><p>${esc(a.abstract)}</p><h4>Body & References</h4><p style="white-space:pre-wrap">${esc(a.body)}</p>`);
        });
        body.querySelectorAll("[data-rjstat]").forEach(b => b.onclick = () => {
          const cur = loadStore(); const a = cur.articles.find(x => x.id === b.dataset.rjstat);
          if (a) { a.status = a.status === "Published" ? "Under Review" : "Published"; saveStore(cur); paint(); }
        });
        body.querySelectorAll("[data-rjdel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.articles = cur.articles.filter(x => x.id !== b.dataset.rjdel); saveStore(cur); paint();
        });
      }

      /* ========== 42. ATLAS ACADEMIC CONFERENCES ========== */
      if (tab === "conferences") {
        body.innerHTML = `
          <form id="cfForm" class="card mb-2" style="border-color:rgba(168,85,247,0.45)">
            <h3 style="margin-top:0">🎤 Propose a Student Presentation or Virtual Event</h3>
            <div class="grid-3" style="gap:8px">
              <input id="cfTitle" placeholder="Talk / Event title" required />
              <input id="cfDate" type="date" required />
              <select id="cfFmt"><option>10-Min Lightning Talk</option><option>Research Paper Presentation</option><option>Live Demo & Q&A</option><option>Panel Discussion</option></select>
            </div>
            <textarea id="cfDesc" rows="2" placeholder="Short abstract or agenda for attendees" style="width:100%; margin-top:8px" required></textarea>
            <button type="submit" class="btn btn-primary btn-sm mt-2">Submit Presentation (+35 XP)</button>
          </form>
          ${st.conferences.length ? `
            <div class="grid-2" style="gap:12px">
              ${st.conferences.map(c => `
                <div class="card">
                  <div class="row-between"><span class="chip accent">${esc(c.fmt)}</span><button type="button" class="btn btn-sm" data-cfdel="${c.id}" style="color:#f87171">✕</button></div>
                  <h3 style="margin:6px 0 3px">${esc(c.title)}</h3>
                  <div class="muted" style="font-size:12px">Speaker: <strong>${esc(c.speaker)}</strong> • ${esc(c.date)}</div>
                  <p style="font-size:13px; margin:6px 0 10px">${esc(c.desc)}</p>
                  <button type="button" class="btn btn-sm ${c.rsvp ? "" : "btn-primary"}" data-cfrsvp="${c.id}">${c.rsvp ? "✓ RSVP Confirmed" : "RSVP to Attend"}</button>
                </div>
              `).join("")}
            </div>
          ` : `<div class="card" style="padding:26px; text-align:center"><div style="font-size:34px">🎤</div><p class="muted">No student conferences scheduled yet. Submit a lightning talk or demo proposal above!</p></div>`}
        `;
        body.querySelector("#cfForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.conferences.unshift({ id: "cf-" + Date.now(), title: body.querySelector("#cfTitle").value.trim(), date: body.querySelector("#cfDate").value, fmt: body.querySelector("#cfFmt").value, desc: body.querySelector("#cfDesc").value.trim(), speaker: meName, rsvp: true });
          saveStore(cur); onXP?.(35, `cf:${cur.conferences[0].id}`); toast?.("Conference presentation submitted! +35 XP!", "success"); paint();
        };
        body.querySelectorAll("[data-cfrsvp]").forEach(b => b.onclick = () => {
          const cur = loadStore(); const c = cur.conferences.find(x => x.id === b.dataset.cfrsvp);
          if (c) { c.rsvp = !c.rsvp; saveStore(cur); paint(); }
        });
        body.querySelectorAll("[data-cfdel]").forEach(b => b.onclick = () => {
          const cur = loadStore(); cur.conferences = cur.conferences.filter(x => x.id !== b.dataset.cfdel); saveStore(cur); paint();
        });
      }

      /* ========== 43. INTERNATIONAL QUIZ LEAGUE ========== */
      if (tab === "league") {
        const sorted = [...st.quizRecords].sort((a, b) => b.score - a.score);
        body.innerHTML = `
          <div class="card mb-2" style="background:linear-gradient(125deg,rgba(99,102,241,0.18),rgba(6,182,212,0.12)); border-color:rgba(99,102,241,0.42)">
            <div class="row-between" style="flex-wrap:wrap; gap:10px">
              <div>
                <h3 style="margin:0">🌐 International Quiz League</h3>
                <div class="muted" style="font-size:12.5px">Represent your country in live 5-question cross-country academic rounds! Only real completed rounds appear below.</div>
              </div>
              <div class="row" style="gap:8px; flex-wrap:wrap">
                <input id="iqCountry" value="${esc(st.country)}" placeholder="Country" style="padding:6px 10px; width:140px" />
                <button type="button" class="btn btn-primary btn-sm" id="iqStart">⚡ Start 5-Q Round</button>
              </div>
            </div>
          </div>

          ${quizRun ? `
            <div class="card mb-2" style="border-color:rgba(16,185,129,0.55)">
              ${quizRun.done ? `
                <h3>🏁 Round Complete! Score: ${quizRun.score} / 5</h3>
                <p>Recorded for <strong>${esc(meName)}</strong> (${esc(quizRun.country)}) — earned <strong>+${quizRun.score * 20} XP</strong>!</p>
                <button type="button" class="btn btn-primary btn-sm" id="iqDone">View League Board</button>
              ` : `
                <div class="row-between mb-1"><span class="chip primary">Q${quizRun.idx + 1} / 5</span><span class="chip success">Score: ${quizRun.score}</span></div>
                <h3 style="margin:8px 0 12px">${esc(quizRun.qs[quizRun.idx].q)}</h3>
                <div style="display:flex; flex-direction:column; gap:7px">
                  ${quizRun.qs[quizRun.idx].opts.map((o, i) => `<button type="button" class="quiz-opt" data-iqopt="${i}"><span class="opt-letter">${String.fromCharCode(65 + i)}</span><span>${esc(o)}</span></button>`).join("")}
                </div>
              `}
            </div>
          ` : ""}

          <div class="card">
            <h3 style="margin-top:0">🏆 Real Match History (${sorted.length})</h3>
            ${sorted.length ? sorted.slice(0, 10).map((r, i) => `
              <div class="row-between" style="padding:9px 12px; border:1px solid var(--border); border-radius:8px; margin-bottom:6px">
                <div><strong>#${i + 1} ${esc(r.name)}</strong> <span class="chip">${esc(r.country)}</span><div class="muted" style="font-size:11px">${esc(r.date)}</div></div>
                <strong style="color:#fde047">${r.score} / 5</strong>
              </div>
            `).join("") : `<div class="muted" style="font-size:13px">No league rounds played yet. Click <strong>Start 5-Q Round</strong> above!</div>`}
          </div>
        `;
        body.querySelector("#iqStart").onclick = () => {
          const country = body.querySelector("#iqCountry").value.trim() || "India";
          const cur = loadStore(); cur.country = country; saveStore(cur);
          quizRun = { qs: [...INTL_QUIZ_QS].sort(() => Math.random() - 0.5).slice(0, 5), idx: 0, score: 0, country, done: false };
          paint();
        };
        body.querySelector("#iqDone")?.addEventListener("click", () => { quizRun = null; paint(); });
        body.querySelectorAll("[data-iqopt]").forEach(b => b.onclick = () => {
          if (Number(b.dataset.iqopt) === quizRun.qs[quizRun.idx].ans) quizRun.score += 1;
          if (quizRun.idx < 4) quizRun.idx += 1;
          else {
            quizRun.done = true;
            const cur = loadStore();
            cur.quizRecords.unshift({ name: meName, country: quizRun.country, score: quizRun.score, date: new Date().toLocaleDateString("en-IN") });
            saveStore(cur);
            if (quizRun.score > 0) onXP?.(quizRun.score * 20, `iql:${Date.now()}`, false);
          }
          paint();
        });
      }

      /* ========== 44. ATLAS MENTOR NETWORK (Verified Only!) ========== */
      if (tab === "mentors") {
        body.innerHTML = `
          <div class="card mb-2" style="border-color:rgba(16,185,129,0.45)">
            <h3 style="margin-top:0">🧑‍🏫 Atlas Verified Mentor Network</h3>
            <p class="muted" style="font-size:13px; margin:0">No fabricated mentor profiles. Educators and verified mentors apply below and appear after administrator verification.</p>
          </div>
          <div class="grid-2" style="gap:14px; align-items:start">
            <form id="mnApplyForm" class="card" style="display:flex; flex-direction:column; gap:8px">
              <h4 style="margin:0">Apply as Educator / Mentor</h4>
              <input id="mnName" value="${esc(meName)}" placeholder="Full name" required />
              <input id="mnSpec" placeholder="Expertise (e.g., Physics, JEE, Abacus)" required />
              <input id="mnOrg" placeholder="School / Institution / Qualification" required />
              <button type="submit" class="btn btn-primary btn-sm">Submit Application (Pending Verification)</button>
            </form>
            <div class="card">
              <h4 style="margin-top:0">Mentor Applications &amp; Directory (${st.mentors.length})</h4>
              ${st.mentors.length ? st.mentors.map(m => `
                <div style="padding:10px; border:1px solid var(--border); border-radius:8px; margin-bottom:8px">
                  <div class="row-between"><strong>${esc(m.name)}</strong><span class="chip ${m.verified ? "success" : "warn"}">${m.verified ? "✓ VERIFIED" : "PENDING"}</span></div>
                  <div class="muted" style="font-size:12px">${esc(m.spec)} • ${esc(m.org)}</div>
                </div>
              `).join("") : `<div class="muted" style="font-size:13px">No verified mentors listed yet. Use the application form on the left, or open <strong>Teachers' Course Run</strong> to connect via our Cloudflare D1 educator platform.</div>`}
              <button type="button" class="btn btn-sm mt-2" id="mnGoTeachers">Open Teachers' Course Run →</button>
            </div>
          </div>
        `;
        body.querySelector("#mnGoTeachers").onclick = () => onNavigate?.("teachers");
        body.querySelector("#mnApplyForm").onsubmit = e => {
          e.preventDefault();
          const cur = loadStore();
          cur.mentors.unshift({ id: "mn-" + Date.now(), name: body.querySelector("#mnName").value.trim(), spec: body.querySelector("#mnSpec").value.trim(), org: body.querySelector("#mnOrg").value.trim(), verified: false });
          saveStore(cur);
          toast?.("Mentor application submitted for verification!", "success");
          paint();
        };
      }
    };

    paint();
  }

  return { render };
})();
