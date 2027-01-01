/* =====================================================================
   ATLAS ACADEMY — Interactive 7-Rod Soroban Abacus Lab (Lab 11)
   + High-Res Downloadable Course Completion Certificate Generator (PNG)
   ===================================================================== */

(() => {
  /* ---------------- LAB 11: INTERACTIVE SOROBAN ABACUS ---------------- */
  if (window.AtlasLabs) {
    if (!window.AtlasLabs.LAB_CATALOG.some(l => l.id === "abacus")) {
      window.AtlasLabs.LAB_CATALOG.push({
        id: "abacus",
        icon: "🧮",
        name: "Soroban Abacus Lab",
        tag: "Abacus",
        color: "#eab308",
        desc: "Slide real Heaven & Earth beads across 7 rods and practice Level 1–8 speed challenges!"
      });
    }

    function renderAbacusLab(container, opts) {
      const RODS = 7; // Millions -> Ones
      const LABELS = ["M", "100k", "10k", "1k", "100", "10", "1"];
      const rods = Array.from({ length: RODS }, () => ({ heaven: 0, earth: 0 })); // heaven: 0|1, earth: 0..4
      let target = null;
      let challengeLvl = 1;
      let solved = 0;

      function getValue() {
        let total = 0;
        for (let i = 0; i < RODS; i++) {
          const digit = rods[i].heaven * 5 + rods[i].earth;
          total = total * 10 + digit;
        }
        return total;
      }

      container.innerHTML = `
        <div class="view-header">
          <div>
            <button class="btn btn-sm btn-ghost mb-1" id="labBackBtn">&larr; All Labs</button>
            <h1 class="view-title">🧮 Interactive Soroban Abacus (Levels 1–8)</h1>
            <p class="view-sub">Click the top <strong>Heaven bead (5)</strong> or bottom <strong>Earth beads (1)</strong> to slide them toward the bar!</p>
          </div>
          <div class="kaaji-chip">
            <img src="assets/kaaji-teacher.jpg" alt="Kaaji" />
            <span>Abacus Coach: Kaaji</span>
          </div>
        </div>

        <div class="card mb-2">
          <div class="row-between mb-2">
            <div>
              <span class="muted" style="font-size:12px">Current Abacus Value</span>
              <div class="mono" id="abaReadout" style="font-size:36px; font-weight:800; color:#fde047; line-height:1.1">0</div>
            </div>
            <div class="row">
              <button class="btn btn-sm" id="abaClearBtn">Clear to 0</button>
              <button class="btn btn-sm" id="abaSetDemo">Show 12,345</button>
            </div>
          </div>

          <div class="soroban-frame" id="sorobanFrame"></div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3>Level 1–8 Practice Challenge</h3>
            <div class="row mt-1">
              <select id="abaLvl">
                <option value="1">Level 1 — Digits (1–9)</option>
                <option value="2">Level 2 — Double Digits (10–99)</option>
                <option value="3">Level 3 — Small Friends Sums</option>
                <option value="4">Level 4 — Hundreds (100–999)</option>
                <option value="5">Level 5 — Big Numbers (1k–9k)</option>
                <option value="6">Level 6 — Multiplication Target</option>
                <option value="7">Level 7 — Division Target</option>
                <option value="8">Level 8 — Speed Anzan Target</option>
              </select>
              <button class="btn btn-primary btn-sm" id="abaNewChall">New Challenge</button>
            </div>
            <div class="card mt-2" style="background:var(--bg-input); text-align:center">
              <div class="muted" style="font-size:12px" id="abaPromptLabel">Click "New Challenge" to begin!</div>
              <div class="mono" style="font-size:28px; font-weight:800; color:#67e8f9; margin:6px 0" id="abaPromptText">—</div>
              <button class="btn btn-success btn-sm" id="abaCheckBtn" disabled>✓ Check My Beads</button>
              <div id="abaFeedback" class="mt-1" style="font-size:13px"></div>
            </div>
          </div>
          <div class="card">
            <h3>Quick Finger &amp; Bead Rules</h3>
            <ul style="font-size:13.2px; color:var(--text-muted); padding-left:18px; margin:8px 0">
              <li>Only beads touching the center <strong>reckoning bar</strong> are counted.</li>
              <li><strong>Heaven bead</strong> = 5 &bull; Each <strong>Earth bead</strong> = 1.</li>
              <li><strong>Thumb</strong> pushes Earth beads UP; <strong>index finger</strong> moves Heaven &amp; Earth beads DOWN.</li>
              <li>Solved in this session: <strong id="abaSolved" style="color:var(--success)">0</strong></li>
            </ul>
            <button class="btn btn-sm mt-1" id="abaJumpLessons">Open Abacus Levels 1–8 Lessons &rarr;</button>
          </div>
        </div>
      `;

      const $ = id => container.querySelector(id);

      function renderFrame() {
        const frame = $("#sorobanFrame");
        frame.innerHTML = rods.map((r, i) => `
          <div class="sor-rod">
            <div class="sor-digit">${r.heaven * 5 + r.earth}</div>
            <div class="sor-heaven">
              <button class="sor-bead heaven ${r.heaven ? "active" : ""}" data-rh="${i}" title="Heaven bead (5)"></button>
            </div>
            <div class="sor-bar">${i === 6 || i === 3 || i === 0 ? '<span class="sor-dot"></span>' : ""}</div>
            <div class="sor-earth">
              ${[1, 2, 3, 4].map(n => `
                <button class="sor-bead earth ${n <= r.earth ? "active" : ""}" data-re="${i}:${n}" title="Earth bead"></button>
              `).join("")}
            </div>
            <div class="sor-label">${LABELS[i]}</div>
          </div>
        `).join("");

        $("#abaReadout").textContent = getValue().toLocaleString();

        frame.querySelectorAll("[data-rh]").forEach(btn => {
          btn.addEventListener("click", () => {
            const idx = parseInt(btn.dataset.rh, 10);
            rods[idx].heaven ^= 1;
            renderFrame();
          });
        });
        frame.querySelectorAll("[data-re]").forEach(btn => {
          btn.addEventListener("click", () => {
            const [idx, n] = btn.dataset.re.split(":").map(Number);
            rods[idx].earth = rods[idx].earth === n ? n - 1 : n;
            renderFrame();
          });
        });
      }

      function setValue(num) {
        const s = String(Math.max(0, Math.min(9999999, Math.floor(num)))).padStart(RODS, "0");
        for (let i = 0; i < RODS; i++) {
          const d = parseInt(s[i], 10);
          rods[i].heaven = d >= 5 ? 1 : 0;
          rods[i].earth = d % 5;
        }
        renderFrame();
      }

      function newChallenge() {
        challengeLvl = parseInt($("#abaLvl").value, 10);
        setValue(0);
        let label = "Build this number on the abacus:", text = "", ans = 0;
        if (challengeLvl === 1) { ans = 1 + Math.floor(Math.random() * 9); text = String(ans); }
        else if (challengeLvl === 2) { ans = 11 + Math.floor(Math.random() * 88); text = String(ans); }
        else if (challengeLvl === 3) { const a = 2 + Math.floor(Math.random() * 5), b = 2 + Math.floor(Math.random() * 5); ans = a + b; label = "Solve using Small Friends:"; text = `${a} + ${b}`; }
        else if (challengeLvl === 4) { ans = 100 + Math.floor(Math.random() * 899); text = String(ans); }
        else if (challengeLvl === 5) { ans = 1000 + Math.floor(Math.random() * 8999); text = ans.toLocaleString(); }
        else if (challengeLvl === 6) { const a = 12 + Math.floor(Math.random() * 25), b = 3 + Math.floor(Math.random() * 7); ans = a * b; label = "Multiply & show product:"; text = `${a} × ${b}`; }
        else if (challengeLvl === 7) { const b = 3 + Math.floor(Math.random() * 7), q = 11 + Math.floor(Math.random() * 24); ans = q; label = "Divide & show quotient:"; text = `${b * q} ÷ ${b}`; }
        else { const a = 24 + Math.floor(Math.random() * 70), b = 15 + Math.floor(Math.random() * 60), c = 10 + Math.floor(Math.random() * 40); ans = a + b + c; label = "Anzan Mental Sum:"; text = `${a} + ${b} + ${c}`; }
        target = ans;
        $("#abaPromptLabel").textContent = label;
        $("#abaPromptText").textContent = text;
        $("#abaCheckBtn").disabled = false;
        $("#abaFeedback").innerHTML = "";
      }

      $("#abaClearBtn").addEventListener("click", () => setValue(0));
      $("#abaSetDemo").addEventListener("click", () => setValue(12345));
      $("#abaNewChall").addEventListener("click", newChallenge);
      $("#abaCheckBtn").addEventListener("click", () => {
        if (target === null) return;
        if (getValue() === target) {
          solved++;
          $("#abaSolved").textContent = String(solved);
          $("#abaFeedback").innerHTML = `<span style="color:var(--success);font-weight:700">🎉 Correct! ${target.toLocaleString()} (+15 XP)</span>`;
          if (opts && opts.onXP) opts.onXP(15, null, false);
          $("#abaCheckBtn").disabled = true;
        } else {
          $("#abaFeedback").innerHTML = `<span style="color:var(--warn)">You have <strong>${getValue().toLocaleString()}</strong> — adjust the beads and try again!</span>`;
        }
      });

      const back = $("#labBackBtn");
      if (back) back.addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });
      $("#abaJumpLessons").addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("atlas-navigate", { detail: { view: "library", subjectId: "abacus" } }));
      });
      renderFrame();
    }

    const prevMount = window.AtlasLabs.mount;
    window.AtlasLabs.mount = function (labId, container, opts) {
      if (labId === "abacus") {
        window.AtlasLabs.stopActive();
        if (opts && opts.onXP) opts.onXP(10, "lab:abacus", true);
        renderAbacusLab(container, opts);
        return;
      }
      return prevMount(labId, container, opts);
    };
  }

  /* ---------------- HIGH-RES CERTIFICATE GENERATOR (PNG + PRINT) ---------------- */
  window.AtlasCert = {
    makeCertId(courseId) {
      const yr = new Date().getFullYear();
      let hash = 0;
      for (const ch of String(courseId)) hash = (hash * 31 + ch.charCodeAt(0)) & 0xFFFF;
      return `ATLAS-${yr}-${String(hash).padStart(4, "0")}`;
    },

    drawToCanvas(canvas, { studentName, courseTitle, certId, dateStr }) {
      const W = 1600, H = 1130;
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext("2d");

      // Royal dark indigo gradient background
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#0b1024");
      bg.addColorStop(0.5, "#191c4a");
      bg.addColorStop(1, "#0a2033");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      // Decorative double gold frame
      ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 10;
      ctx.strokeRect(42, 42, W - 84, H - 84);
      ctx.strokeStyle = "rgba(253,224,71,0.55)"; ctx.lineWidth = 3;
      ctx.strokeRect(64, 64, W - 128, H - 128);

      // Subtle glowing seal orb behind title
      const g = ctx.createRadialGradient(W / 2, 240, 20, W / 2, 240, 320);
      g.addColorStop(0, "rgba(253,224,71,0.22)"); g.addColorStop(1, "rgba(253,224,71,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

      // Header
      ctx.textAlign = "center";
      ctx.fillStyle = "#fde047"; ctx.font = "800 22px 'Segoe UI', sans-serif";
      ctx.fillText("★   ATLAS ACADEMY   ★", W / 2, 165);

      ctx.fillStyle = "#ffffff"; ctx.font = "800 66px Georgia, serif";
      ctx.fillText("Certificate of Completion", W / 2, 265);

      ctx.fillStyle = "#94a3b8"; ctx.font = "500 26px 'Segoe UI', sans-serif";
      ctx.fillText("THIS CERTIFIES THAT", W / 2, 355);

      // Student name
      ctx.fillStyle = "#67e8f9"; ctx.font = "800 72px Georgia, serif";
      ctx.fillText(studentName || "Atlas Academy Scholar", W / 2, 455);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(W / 2 - 340, 480); ctx.lineTo(W / 2 + 340, 480); ctx.stroke();

      ctx.fillStyle = "#cbd5e1"; ctx.font = "500 26px 'Segoe UI', sans-serif";
      ctx.fillText("has successfully completed all lessons, labs, and assessments in", W / 2, 555);

      // Course title
      ctx.fillStyle = "#ffffff"; ctx.font = "800 46px 'Segoe UI', sans-serif";
      ctx.fillText(courseTitle, W / 2, 640);

      // Gold badge seal center bottom
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.arc(W / 2, 790, 62, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(W / 2, 790, 50, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#0b1024"; ctx.font = "800 17px 'Segoe UI', sans-serif";
      ctx.fillText("VERIFIED", W / 2, 785);
      ctx.fillText("MASTER", W / 2, 809);

      // Date issued neatly centered beneath the seal
      ctx.fillStyle = "#cbd5e1"; ctx.font = "600 19px 'Segoe UI', sans-serif";
      ctx.fillText(`Issued: ${dateStr}`, W / 2, 895);

      // Signature divider lines (Left: Kaaji | Right: Manvik Talukdar E-Signature)
      ctx.strokeStyle = "rgba(226,232,240,0.48)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(155, 868); ctx.lineTo(525, 868); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W - 565, 868); ctx.lineTo(W - 135, 868); ctx.stroke();

      // LEFT: ONLY "Kaaji" + "HEAD AI TEACHER"
      ctx.fillStyle = "#fde047"; ctx.font = "italic 700 42px Georgia, serif";
      ctx.fillText("Kaaji", 340, 846);
      ctx.fillStyle = "#e2e8f0"; ctx.font = "700 17px 'Segoe UI', sans-serif";
      ctx.fillText("HEAD AI TEACHER", 340, 902);

      // RIGHT: Stylized Handwritten E-Signature for Manvik Talukdar
      const sx = W - 350;
      ctx.save();
      ctx.strokeStyle = "#67e8f9";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      // Calligraphic signature strokes ("M. Talukdar" flourish)
      ctx.beginPath();
      ctx.moveTo(sx - 135, 844);
      ctx.bezierCurveTo(sx - 128, 790, sx - 108, 786, sx - 100, 840);
      ctx.bezierCurveTo(sx - 92, 796, sx - 74, 788, sx - 68, 838);
      ctx.bezierCurveTo(sx - 56, 822, sx - 44, 820, sx - 32, 836);
      ctx.moveTo(sx - 12, 804);
      ctx.bezierCurveTo(sx + 10, 796, sx + 48, 794, sx + 74, 798);
      ctx.moveTo(sx + 20, 798);
      ctx.bezierCurveTo(sx + 14, 826, sx + 8, 844, sx + 22, 842);
      ctx.bezierCurveTo(sx + 40, 840, sx + 54, 816, sx + 66, 838);
      ctx.bezierCurveTo(sx + 80, 844, sx + 98, 818, sx + 114, 836);
      ctx.bezierCurveTo(sx + 128, 844, sx + 145, 834, sx + 158, 824);
      ctx.stroke();
      // Elegant underline swoosh
      ctx.strokeStyle = "rgba(103,232,249,0.65)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx - 140, 855);
      ctx.quadraticCurveTo(sx + 12, 846, sx + 160, 852);
      ctx.stroke();
      ctx.restore();

      // Printed Name, Title & Company directly below the e-signature
      ctx.fillStyle = "#ffffff"; ctx.font = "800 22px 'Segoe UI', sans-serif";
      ctx.fillText("MANVIK TALUKDAR", sx, 902);
      ctx.fillStyle = "#fde047"; ctx.font = "700 16px 'Segoe UI', sans-serif";
      ctx.fillText("HEAD OF SIT INSTITUTE", sx, 929);
      ctx.fillStyle = "#cbd5e1"; ctx.font = "600 14.5px 'Segoe UI', sans-serif";
      ctx.fillText("WORLD OF MANVIK PUBLISHING COMPANY & CO.", sx, 954);

      // Footer ID
      ctx.fillStyle = "#64748b"; ctx.font = "600 17px monospace";
      ctx.fillText(`Credential ID: ${certId}   •   worldofmanvik.management@gmail.com`, W / 2, 1025);
      ctx.textAlign = "left";
    },

    openBuilder(course, { state, onSave, openModal, toast }) {
      const certId = this.makeCertId(course.id);
      const dateStr = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
      openModal(`🏆 Create Your Certificate — ${course.title}`, `
        <div class="control-row mb-2">
          <label>Student Full Name (appears on your certificate)</label>
          <input type="text" id="certNameInput" value="${String(state.studentName || "").replace(/"/g, "&quot;")}" placeholder="Enter your full name..." />
        </div>
        <div style="border-radius:12px; overflow:hidden; border:1px solid var(--border)">
          <canvas id="certPreview" style="width:100%; height:auto; display:block"></canvas>
        </div>
        <div class="row-between mt-2">
          <span class="muted mono" style="font-size:11.5px">${certId}</span>
          <div class="row">
            <button class="btn btn-sm" id="certPrintBtn">🖨 Print</button>
            <button class="btn btn-sm btn-primary" id="certDlBtn">⬇ Download Certificate (PNG)</button>
          </div>
        </div>
      `);

      const canvas = document.getElementById("certPreview");
      const input = document.getElementById("certNameInput");
      const redraw = () => this.drawToCanvas(canvas, {
        studentName: input.value.trim() || "Atlas Academy Scholar",
        courseTitle: course.title,
        certId,
        dateStr
      });
      input.addEventListener("input", () => {
        state.studentName = input.value;
        onSave();
        redraw();
      });
      document.getElementById("certDlBtn").addEventListener("click", () => {
        redraw();
        const a = document.createElement("a");
        a.href = canvas.toDataURL("image/png");
        a.download = `${course.title.replace(/[^a-z0-9\-_]+/gi, "_")}_Certificate.png`;
        a.click();
        if (toast) toast("Certificate PNG downloaded!", "success");
      });
      document.getElementById("certPrintBtn").addEventListener("click", () => {
        const w = window.open("", "_blank");
        if (!w) return;
        w.document.write(`<title>Certificate — ${course.title}</title><style>body{margin:0;background:#0b1024;display:grid;place-items:center;min-height:100vh}img{max-width:100%;height:auto}</style><img src="${canvas.toDataURL("image/png")}" onload="window.print()"/>`);
        w.document.close();
      });
      redraw();
    }
  };
})();
