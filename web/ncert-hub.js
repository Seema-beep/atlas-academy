/* =====================================================================
   ATLAS ACADEMY — Official NCERT Class 6–10 Hub (ncert.nic.in Syllabus)
   10 Courses • 127 Exact Chapters • Animated 3D Kaaji Videos • Progress & Certs
   ===================================================================== */

window.AtlasNCERT = (() => {
  const DONE_KEY = "atlas_ncert_done_v1";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(DONE_KEY) || "[]"); } catch (_) { return []; }
  }
  function saveDone(list) {
    try { localStorage.setItem(DONE_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function buildNCERTVideo(course, ch) {
    const fn = (() => {
      try {
        const n = (window.__ATLAS_GET_STATE?.()?.studentName || "").trim();
        return n ? n.split(/\s+/)[0] : "";
      } catch (_) { return ""; }
    })();
    const color = course.color || "#6366f1";
    const fullTitle = `Class ${course.cls} ${course.subject} • Ch ${ch.n}: ${ch.title}`;
    return {
      id: `ncert-vid-${course.id}-${ch.n}`,
      title: `Ch ${ch.n}: ${ch.title}`,
      subjectId: ch.key || (course.subject === "Mathematics" ? "math" : "physics"),
      subjectName: `NCERT Class ${course.cls} • ${course.book}`,
      subjectIcon: course.icon,
      color,
      scenes: [
        {
          badge: `NCERT CLASS ${course.cls} • CH ${ch.n}`,
          title: ch.title,
          narration: `Hi${fn ? " " + fn : ""}! I'm Kaaji, your rhinoceros teacher. Today we cover exact NCERT Class ${course.cls} ${course.subject} from ${course.book}, Chapter ${ch.n}: ${ch.title}.`,
          bullets: [`Official ncert.nic.in Syllabus`, `Class ${course.cls} • ${course.subject}`, `Book: ${course.book}`],
          visual: "orbit",
          art: ch.key === "spaceexp" ? "space" : course.subject === "Science" ? "lab" : "teacher",
          color
        },
        {
          badge: "CORE CONCEPT",
          title: `Understanding ${ch.title}`,
          narration: ch.summary,
          bullets: [ch.summary.slice(0, 62) + (ch.summary.length > 62 ? "…" : ""), "Visual intuition + exam clarity"],
          visual: "waves",
          art: course.subject === "Science" ? "lab" : "space",
          color
        },
        {
          badge: "KEY RULE / FORMULA",
          title: "Board & Exam Anchor",
          narration: `Lock this key relationship from Chapter ${ch.n} into memory: ${ch.formula}.`,
          formula: ch.formula,
          bullets: ["Write once in Study Notes", "Recall it without peeking!"],
          visual: "grid",
          art: "teacher",
          color
        },
        {
          badge: "INTERACTIVE CHECKPOINT",
          title: "Quick NCERT Check!",
          narration: `Quick check with Kaaji on Class ${course.cls} Chapter ${ch.n}: ${ch.title}. Which study habit secures full marks?`,
          checkpoint: {
            q: `Which approach best masters NCERT Class ${course.cls} Ch ${ch.n}: "${ch.title}"?`,
            opts: [
              "Memorize headings without examples",
              "Learn the concept + formula + solve NCERT back exercises",
              "Skip diagrams and graphs",
              "Read once the night before"
            ],
            ans: 1,
            exp: "Understanding the core idea, recalling the formula, and practicing official NCERT exercises consistently wins top scores!"
          },
          visual: "pulse",
          art: "teacher",
          color
        },
        {
          badge: "CHAPTER RECAP",
          title: "Chapter Complete!",
          narration: `Awesome job completing ${fullTitle} with Kaaji! Mark this chapter done inside the NCERT Hub to earn XP and build your certificate.`,
          bullets: [`Formula: ${ch.formula.slice(0, 42)}`, "Mark done in NCERT Hub (+15 XP)", "Download official PDF from ncert.nic.in"],
          visual: "stars",
          art: "space",
          color
        }
      ],
      lessonRef: null,
      labRef: null
    };
  }

  function matchLab(ch) {
    const t = String(ch.title || "").toLowerCase();
    if (/acid|base|salt|ph /.test(t)) return "ncert-ph";
    if (/magnet|solenoid/.test(t)) return "ncert-magnet";
    if (/states of water|particulate|matter in our surroundings/.test(t)) return "ncert-states";
    if (/heron|quadratic|baudhāyana|pythagoras|applications of trigonometry/.test(t)) return "ncert-coord";
    if (/light|mirror|lens/.test(t)) return "optics";
    if (/sound/.test(t)) return "waves";
    if (/electric|circuit/.test(t)) return "circuits";
    if (/earth, moon|beyond earth|keeping time with the skies/.test(t)) return "solar";
    if (/life processes in animals|human eye|control and coordination/.test(t)) return "anatomy";
    return null;
  }

  function render(container, { onNavigate, onXP, openModal, toast, state, onSave }) {
    const courses = window.ATLAS_NCERT || [];
    const totalChapters = courses.reduce((a, c) => a + c.chapters.length, 0);
    let selectedCls = "all";
    let selectedSub = "all";
    let query = "";

    function paint() {
      const done = loadDone();
      const doneCount = courses.reduce((a, c) => a + c.chapters.filter(ch => done.includes(`${c.id}-${ch.n}`)).length, 0);
      const q = query.trim().toLowerCase();
      const filtered = courses.filter(c => {
        const mc = selectedCls === "all" || c.cls === Number(selectedCls);
        const ms = selectedSub === "all" || c.subject === selectedSub;
        const mq = !q || c.book.toLowerCase().includes(q) || c.chapters.some(ch => ch.title.toLowerCase().includes(q) || ch.summary.toLowerCase().includes(q));
        return mc && ms && mq;
      });

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">📗 NCERT Class 6–10 Courses &amp; Animated Videos</h1>
            <p class="view-sub">Exact official chapter syllabus from <strong>ncert.nic.in</strong> — <strong>${courses.length} courses • ${totalChapters} chapters</strong> with <strong>127 chapter-exact animated 3D Kaaji videos!</strong></p>
          </div>
          <a href="https://ncert.nic.in/textbook.php" target="_blank" rel="noopener" class="btn btn-primary btn-sm" style="text-decoration:none">📥 Official ncert.nic.in PDFs &rarr;</a>
        </div>

        <div class="card mb-2" style="background:linear-gradient(125deg,rgba(16,185,129,0.16),rgba(99,102,241,0.14));border-color:rgba(16,185,129,0.4)">
          <div class="row-between" style="flex-wrap:wrap;gap:12px">
            <div class="row" style="gap:8px;flex-wrap:wrap">
              <button class="wc-fpill ${selectedCls === "all" ? "active" : ""}" data-ncls="all">All Classes (6–10)</button>
              ${[6, 7, 8, 9, 10].map(cl => `<button class="wc-fpill ${String(selectedCls) === String(cl) ? "active" : ""}" data-ncls="${cl}">Class ${cl}</button>`).join("")}
            </div>
            <div class="row" style="gap:8px;flex-wrap:wrap">
              <select id="ncertSubSel" style="padding:7px 10px;font-size:12.5px">
                <option value="all" ${selectedSub === "all" ? "selected" : ""}>Maths &amp; Science</option>
                <option value="Mathematics" ${selectedSub === "Mathematics" ? "selected" : ""}>Mathematics Only</option>
                <option value="Science" ${selectedSub === "Science" ? "selected" : ""}>Science Only</option>
              </select>
              <input type="search" id="ncertSearch" value="${esc(query)}" placeholder="Search chapter..." style="padding:7px 10px;font-size:12.5px;min-width:190px" />
              <span class="chip success">Progress: ${doneCount} / ${totalChapters}</span>
            </div>
          </div>
        </div>

        <div class="grid-2" style="gap:16px">
          ${filtered.map(course => {
            const cDone = course.chapters.filter(ch => done.includes(`${course.id}-${ch.n}`)).length;
            const pct = Math.round((cDone / course.chapters.length) * 100);
            const visChapters = q
              ? course.chapters.filter(ch => ch.title.toLowerCase().includes(q) || ch.summary.toLowerCase().includes(q) || course.book.toLowerCase().includes(q))
              : course.chapters;
            return `
              <div class="card" style="border-color:${course.color}55;display:flex;flex-direction:column;gap:10px">
                <div class="row-between">
                  <div class="row" style="gap:10px;flex-wrap:nowrap">
                    <div class="subject-icon" style="background:${course.color}26;color:${course.color};font-size:21px;flex-shrink:0">${course.icon}</div>
                    <div>
                      <span class="chip primary" style="font-size:10px">CLASS ${course.cls} • ${esc(course.subject.toUpperCase())}</span>
                      <h3 style="margin:3px 0 0">NCERT ${esc(course.book)}</h3>
                      <div class="muted" style="font-size:11.5px">${course.chapters.length} Official Chapters • Animated Videos Included</div>
                    </div>
                  </div>
                  <span class="chip ${pct === 100 ? "success" : "primary"}">${cDone}/${course.chapters.length}</span>
                </div>
                <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${course.color}"></div></div>
                <div style="display:flex;flex-direction:column;gap:6px;max-height:390px;overflow-y:auto;padding-right:4px">
                  ${visChapters.map(ch => {
                    const key = `${course.id}-${ch.n}`;
                    const isD = done.includes(key);
                    return `
                      <div class="lesson-list-item ${isD ? "done" : ""}" style="padding:8px 10px;font-size:12.4px;cursor:default;align-items:flex-start;gap:8px">
                        <button class="check" data-ntog="${key}" title="Mark chapter done (+15 XP)" style="cursor:pointer;margin-top:2px;background:${isD ? "var(--success)" : "transparent"}">&#10003;</button>
                        <div style="flex:1;min-width:0">
                          <div style="font-weight:750;color:var(--text)">Ch ${ch.n}: ${esc(ch.title)}</div>
                          <div class="muted" style="font-size:11px;line-height:1.4;margin-top:2px">${esc(ch.summary)}</div>
                          <div class="mono" style="font-size:10.5px;color:#67e8f9;margin-top:3px">${esc(ch.formula)}</div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:4px;flex-shrink:0">
                          <button class="btn btn-sm btn-primary" data-nvid="${course.id}:${ch.n}" style="padding:5px 8px;font-size:11px" title="Watch Animated Kaaji Video">&#127916; Video</button>
                          ${matchLab(ch) ? `<button class="btn btn-sm" data-nlab="${matchLab(ch)}" style="padding:4px 8px;font-size:10.5px" title="Open Matching Interactive Lab">🧪 Lab</button>` : ""}
                        </div>
                      </div>
                    `;
                  }).join("")}
                </div>
                <div class="row-between mt-1">
                  <button class="btn btn-sm btn-primary" data-nplay-first="${course.id}">&#9654; Play Ch 1 Video</button>
                  <button class="btn btn-sm" data-ncert-cert="${course.id}">🏆 ${pct === 100 ? "Get Certificate" : "Preview Certificate"}</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;

      container.querySelectorAll("[data-ncls]").forEach(b => b.addEventListener("click", () => {
        selectedCls = b.dataset.ncls; paint();
      }));
      container.querySelector("#ncertSubSel")?.addEventListener("change", e => {
        selectedSub = e.target.value; paint();
      });
      container.querySelector("#ncertSearch")?.addEventListener("input", e => {
        query = e.target.value;
        const pos = e.target.selectionStart || query.length;
        paint();
        const inp = container.querySelector("#ncertSearch");
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      });

      container.querySelectorAll("[data-ntog]").forEach(btn => btn.addEventListener("click", () => {
        const key = btn.dataset.ntog;
        let list = loadDone();
        if (list.includes(key)) list = list.filter(x => x !== key);
        else {
          list.push(key);
          if (onXP) onXP(15, `ncert:${key}`, false);
        }
        saveDone(list);
        paint();
      }));

      container.querySelectorAll("[data-nvid]").forEach(btn => btn.addEventListener("click", () => {
        const [cid, chNum] = btn.dataset.nvid.split(":");
        const course = courses.find(c => c.id === cid);
        const ch = course?.chapters.find(x => x.n === Number(chNum));
        if (course && ch) onNavigate("videos", { videoObj: buildNCERTVideo(course, ch) });
      }));
      container.querySelectorAll("[data-nlab]").forEach(btn => btn.addEventListener("click", () => {
        onNavigate("labs", { labId: btn.dataset.nlab });
      }));

      container.querySelectorAll("[data-nplay-first]").forEach(btn => btn.addEventListener("click", () => {
        const course = courses.find(c => c.id === btn.dataset.nplayFirst);
        if (course?.chapters[0]) onNavigate("videos", { videoObj: buildNCERTVideo(course, course.chapters[0]) });
      }));

      container.querySelectorAll("[data-ncert-cert]").forEach(btn => btn.addEventListener("click", () => {
        const course = courses.find(c => c.id === btn.dataset.ncertCert);
        if (course && window.AtlasCert) {
          window.AtlasCert.openBuilder(
            { id: course.id, title: `NCERT Class ${course.cls} ${course.subject} (${course.book})` },
            { state, onSave, openModal, toast }
          );
        }
      }));
    }

    paint();
  }

  return { render, buildNCERTVideo, loadDone };
})();
