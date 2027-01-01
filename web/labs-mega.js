/* =====================================================================
   ATLAS ACADEMY — Mega Interactive Labs Pack (Labs 15–18!)
   Adds 4 hands-on offline simulations:
   15. Sound & Wave Interference Lab (live superposition + Web Audio beats)
   16. Ray Optics & Lenses Simulator (Convex, Concave Lens & Concave Mirror)
   17. Algorithm Sorting Visualizer (Bubble, Selection, Insertion, Quick Sort)
   18. Human Body & Organs Explorer (8 clickable organs + pulse + quick quiz)
   ===================================================================== */

(() => {
  if (!window.AtlasLabs || !Array.isArray(window.AtlasLabs.LAB_CATALOG)) return;

  const NEW_LABS = [
    {
      id: "waves",
      icon: "〰️",
      name: "Sound & Wave Interference",
      tag: "Physics • Audio",
      color: "#38bdf8",
      desc: "Combine two waves live, observe constructive & destructive beats, and hear real tones via Web Audio!"
    },
    {
      id: "optics",
      icon: "🔦",
      name: "Ray Optics & Lenses Lab",
      tag: "Physics • Light",
      color: "#facc15",
      desc: "Slide objects across convex lenses, concave lenses & mirrors to trace live rays, magnification, and real/virtual images."
    },
    {
      id: "sorting",
      icon: "📊",
      name: "Algorithm Sorting Visualizer",
      tag: "CS • Algorithms",
      color: "#a855f7",
      desc: "Watch Bubble, Selection, Insertion & Quick Sort race live with comparisons, swaps & sound blips!"
    },
    {
      id: "anatomy",
      icon: "🫀",
      name: "Human Body & Organs Lab",
      tag: "Biology • Health",
      color: "#ef4444",
      desc: "Explore 8 vital organs interactively with live heartbeat BPM animation and an instant mini-quiz!"
    }
  ];

  NEW_LABS.forEach(l => {
    if (!window.AtlasLabs.LAB_CATALOG.some(x => x.id === l.id)) {
      window.AtlasLabs.LAB_CATALOG.push(l);
    }
  });

  function esc(s) {
    return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------------- LAB 15: SOUND & WAVE INTERFERENCE ---------------- */
  function renderWavesLab(container, opts) {
    let f1 = 220, f2 = 224, amp = 0.7, phase = 0;
    let audioCtx = null, osc1 = null, osc2 = null, gain = null, audioOn = false;
    let rafId = null;

    container.innerHTML = `
      <div class="row-between mb-2">
        <div class="row" style="gap:10px">
          <button class="btn btn-sm" id="labBackBtn">&larr; All Labs</button>
          <div>
            <h2 style="margin:0">〰️ Sound &amp; Wave Interference Lab</h2>
            <div class="muted" style="font-size:12.5px">Explore superposition, beats (f₂ − f₁), and constructive vs. destructive interference.</div>
          </div>
        </div>
        <button class="btn btn-primary btn-sm" id="wvAudioBtn">🔊 Play Real Sound</button>
      </div>
      <div class="grid-2" style="grid-template-columns:minmax(0,1.65fr) minmax(250px,0.85fr); gap:16px">
        <div class="card" style="padding:12px">
          <canvas id="wvCanvas" width="760" height="390" style="width:100%;height:auto;border-radius:12px;background:#070c1b;display:block"></canvas>
          <div class="row mt-2" style="gap:14px;font-size:12px">
            <span style="color:#38bdf8;font-weight:800">● Wave 1</span>
            <span style="color:#f472b6;font-weight:800">● Wave 2</span>
            <span style="color:#fde047;font-weight:800">● Combined Superposition</span>
            <span class="chip primary" id="wvBeatChip" style="margin-left:auto">Beat Freq: 4 Hz</span>
          </div>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Wave Controls</h3>
          <div class="control-row"><label>Wave 1 Frequency: <strong id="wvF1Val">220 Hz</strong></label><input type="range" id="wvF1" min="110" max="440" value="220" /></div>
          <div class="control-row mt-2"><label>Wave 2 Frequency: <strong id="wvF2Val">224 Hz</strong></label><input type="range" id="wvF2" min="110" max="440" value="224" /></div>
          <div class="control-row mt-2"><label>Amplitude: <strong id="wvAmpVal">70%</strong></label><input type="range" id="wvAmp" min="20" max="100" value="70" /></div>
          <div class="control-row mt-2"><label>Phase Shift: <strong id="wvPhVal">0°</strong></label><input type="range" id="wvPh" min="0" max="360" value="0" /></div>
          <div class="quiz-explain mt-2" style="font-size:12.5px">
            <strong>Beat formula:</strong> <code>f_beat = |f₂ − f₁|</code><br/>
            Set both frequencies equal and slide Phase Shift to <strong>180°</strong> to witness pure <strong>destructive cancellation</strong>!
          </div>
          <div class="row mt-2" style="gap:6px;flex-wrap:wrap">
            <button class="btn btn-sm" id="wvPreBeat">Beats (4 Hz)</button>
            <button class="btn btn-sm" id="wvPreCancel">Cancel (180°)</button>
            <button class="btn btn-sm" id="wvPreOctave">Octave</button>
          </div>
        </div>
      </div>
    `;

    const cv = container.querySelector("#wvCanvas");
    const ctx = cv.getContext("2d");
    const stopAudio = () => {
      audioOn = false;
      try { osc1?.stop(); osc2?.stop(); audioCtx?.close(); } catch (_) {}
      osc1 = osc2 = gain = audioCtx = null;
      const b = container.querySelector("#wvAudioBtn");
      if (b) b.textContent = "🔊 Play Real Sound";
    };

    const syncLabels = () => {
      container.querySelector("#wvF1Val").textContent = `${f1} Hz`;
      container.querySelector("#wvF2Val").textContent = `${f2} Hz`;
      container.querySelector("#wvAmpVal").textContent = `${Math.round(amp * 100)}%`;
      container.querySelector("#wvPhVal").textContent = `${phase}°`;
      container.querySelector("#wvBeatChip").textContent = `Beat Freq: ${Math.abs(f2 - f1)} Hz`;
      if (osc1 && osc2) {
        osc1.frequency.setValueAtTime(f1, audioCtx.currentTime);
        osc2.frequency.setValueAtTime(f2, audioCtx.currentTime);
      }
      if (gain) gain.gain.setValueAtTime(0.06 * amp, audioCtx.currentTime);
    };

    container.querySelector("#wvF1").addEventListener("input", e => { f1 = +e.target.value; syncLabels(); });
    container.querySelector("#wvF2").addEventListener("input", e => { f2 = +e.target.value; syncLabels(); });
    container.querySelector("#wvAmp").addEventListener("input", e => { amp = +e.target.value / 100; syncLabels(); });
    container.querySelector("#wvPh").addEventListener("input", e => { phase = +e.target.value; syncLabels(); });

    container.querySelector("#wvPreBeat").addEventListener("click", () => { f1 = 220; f2 = 224; phase = 0; container.querySelector("#wvF1").value = 220; container.querySelector("#wvF2").value = 224; container.querySelector("#wvPh").value = 0; syncLabels(); });
    container.querySelector("#wvPreCancel").addEventListener("click", () => { f1 = 260; f2 = 260; phase = 180; container.querySelector("#wvF1").value = 260; container.querySelector("#wvF2").value = 260; container.querySelector("#wvPh").value = 180; syncLabels(); });
    container.querySelector("#wvPreOctave").addEventListener("click", () => { f1 = 220; f2 = 440; phase = 0; container.querySelector("#wvF1").value = 220; container.querySelector("#wvF2").value = 440; container.querySelector("#wvPh").value = 0; syncLabels(); });

    container.querySelector("#wvAudioBtn").addEventListener("click", () => {
      if (audioOn) return stopAudio();
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AC();
        gain = audioCtx.createGain();
        gain.gain.value = 0.06 * amp;
        gain.connect(audioCtx.destination);
        osc1 = audioCtx.createOscillator(); osc1.type = "sine"; osc1.frequency.value = f1; osc1.connect(gain); osc1.start();
        osc2 = audioCtx.createOscillator(); osc2.type = "sine"; osc2.frequency.value = f2; osc2.connect(gain); osc2.start();
        audioOn = true;
        container.querySelector("#wvAudioBtn").textContent = "🔇 Stop Sound";
      } catch (_) {}
    });

    container.querySelector("#labBackBtn").addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });

    const draw = (now) => {
      const t = now * 0.001;
      const W = cv.width, H = cv.height;
      ctx.clearRect(0, 0, W, H);
      // Grid
      ctx.strokeStyle = "rgba(148,163,184,0.12)"; ctx.lineWidth = 1;
      for (let y = 65; y < H; y += 65) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      const phRad = (phase * Math.PI) / 180;
      const k1 = (f1 / 55) * 0.028, k2 = (f2 / 55) * 0.028;

      const drawCurve = (yMid, fn, color, width) => {
        ctx.strokeStyle = color; ctx.lineWidth = width;
        ctx.beginPath();
        for (let x = 0; x < W; x += 2) {
          const y = yMid - fn(x);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      };
      drawCurve(90, x => Math.sin(x * k1 - t * 3.5) * 42 * amp, "#38bdf8", 2.2);
      drawCurve(190, x => Math.sin(x * k2 - t * 3.5 + phRad) * 42 * amp, "#f472b6", 2.2);
      drawCurve(305, x => (Math.sin(x * k1 - t * 3.5) + Math.sin(x * k2 - t * 3.5 + phRad)) * 34 * amp, "#fde047", 3.2);

      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);
    return () => { if (rafId) cancelAnimationFrame(rafId); stopAudio(); };
  }

  /* ---------------- LAB 16: RAY OPTICS & LENSES ---------------- */
  function renderOpticsLab(container, opts) {
    let mode = "convex", objDist = 180, focal = 90;
    container.innerHTML = `
      <div class="row-between mb-2">
        <div class="row" style="gap:10px">
          <button class="btn btn-sm" id="labBackBtn">&larr; All Labs</button>
          <div>
            <h2 style="margin:0">🔦 Ray Optics &amp; Lenses Simulator</h2>
            <div class="muted" style="font-size:12.5px">Live thin-lens ray tracing: 1/f = 1/v − 1/u</div>
          </div>
        </div>
        <div class="row" style="gap:6px">
          <button class="btn btn-sm btn-primary" data-opt="convex">Convex Lens</button>
          <button class="btn btn-sm" data-opt="concave">Concave Lens</button>
          <button class="btn btn-sm" data-opt="mirror">Concave Mirror</button>
        </div>
      </div>
      <div class="grid-2" style="grid-template-columns:minmax(0,1.65fr) minmax(240px,0.85fr); gap:16px">
        <div class="card" style="padding:12px">
          <canvas id="optCanvas" width="760" height="390" style="width:100%;height:auto;border-radius:12px;background:#070c1b;display:block"></canvas>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Optics Controls</h3>
          <div class="control-row"><label>Object Distance (u): <strong id="optUVal">180 px</strong></label><input type="range" id="optU" min="40" max="320" value="180" /></div>
          <div class="control-row mt-2"><label>Focal Length (f): <strong id="optFVal">90 px</strong></label><input type="range" id="optF" min="45" max="150" value="90" /></div>
          <div class="card mt-2" id="optReadout" style="background:var(--bg-input);padding:12px;font-size:12.8px"></div>
        </div>
      </div>
    `;

    const cv = container.querySelector("#optCanvas");
    const ctx = cv.getContext("2d");

    const drawArrow = (x, y1, y2, color, lbl) => {
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y2); ctx.stroke();
      const dir = y2 < y1 ? -1 : 1;
      ctx.beginPath(); ctx.moveTo(x, y2); ctx.lineTo(x - 7, y2 - dir * 12); ctx.lineTo(x + 7, y2 - dir * 12); ctx.closePath(); ctx.fill();
      ctx.font = "700 12px 'Segoe UI', sans-serif";
      ctx.fillText(lbl, x - 14, y2 + dir * 18);
    };

    const render = () => {
      const W = cv.width, H = cv.height, cx = W / 2, cy = H / 2, oh = 68;
      ctx.clearRect(0, 0, W, H);
      // Principal axis
      ctx.strokeStyle = "rgba(148,163,184,0.45)"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(W - 20, cy); ctx.stroke();

      // Focal markers
      [focal, focal * 2].forEach((d, idx) => {
        const tag = idx === 0 ? "F" : "2F";
        [-1, 1].forEach(side => {
          const px = cx + side * d;
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(px, cy, 4, 0, Math.PI * 2); ctx.fill();
          ctx.font = "700 11px monospace"; ctx.fillText(tag, px - 6, cy + 18);
        });
      });

      // Draw optic element
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
      if (mode === "convex") {
        ctx.beginPath(); ctx.moveTo(cx, 55); ctx.quadraticCurveTo(cx + 26, cy, cx, H - 55); ctx.quadraticCurveTo(cx - 26, cy, cx, 55); ctx.fillStyle = "rgba(56,189,248,0.16)"; ctx.fill(); ctx.stroke();
      } else if (mode === "concave") {
        ctx.beginPath(); ctx.moveTo(cx - 18, 55); ctx.quadraticCurveTo(cx + 6, cy, cx - 18, H - 55); ctx.lineTo(cx + 18, H - 55); ctx.quadraticCurveTo(cx - 6, cy, cx + 18, 55); ctx.closePath(); ctx.fillStyle = "rgba(56,189,248,0.16)"; ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.moveTo(cx + 10, 55); ctx.quadraticCurveTo(cx + 38, cy, cx + 10, H - 55); ctx.stroke();
      }

      const ox = cx - objDist, oy = cy - oh;
      drawArrow(ox, cy, oy, "#34d399", "Object");

      // Image calculation
      let fSigned = mode === "concave" ? -focal : focal;
      let v, imgX, m;
      if (Math.abs(objDist - Math.abs(fSigned)) < 2 && mode !== "concave") {
        v = Infinity; m = Infinity;
      } else if (mode === "mirror") {
        // Mirror equation: 1/f = 1/v + 1/u (u > 0)
        v = 1 / (1 / focal - 1 / objDist);
        m = -v / objDist;
        imgX = cx - v;
      } else {
        // Thin lens: 1/v = 1/f + 1/u (u negative)
        v = 1 / (1 / fSigned - 1 / objDist);
        m = v / (-objDist);
        imgX = cx + v;
      }

      // Principal rays
      ctx.lineWidth = 2;
      if (Number.isFinite(v)) {
        const ih = oh * m;
        const iy = cy - ih;
        // Ray 1: parallel -> focus
        ctx.strokeStyle = "#facc15";
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(cx, oy); ctx.lineTo(imgX, iy); ctx.stroke();
        // Ray 2: through optical center / pole
        ctx.strokeStyle = "#f472b6";
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(cx, cy); ctx.lineTo(imgX, iy); ctx.stroke();
        if (Math.abs(imgX - cx) < W) {
          drawArrow(imgX, cy, iy, v > 0 ? "#67e8f9" : "#fb923c", v > 0 ? "Real Image" : "Virtual");
        }
      }

      const nature = !Number.isFinite(v) ? "At Infinity (parallel rays)" : (v > 0 ? "Real & Inverted" : "Virtual & Upright");
      const sizeTxt = !Number.isFinite(m) ? "Enormous" : (Math.abs(m) > 1.05 ? "Magnified" : (Math.abs(m) < 0.95 ? "Diminished" : "Same Size"));
      container.querySelector("#optReadout").innerHTML = `
        <div><strong>Mode:</strong> ${mode === "convex" ? "Convex Lens" : mode === "concave" ? "Concave Lens" : "Concave Mirror"}</div>
        <div class="mt-1"><strong>Image Distance (v):</strong> ${Number.isFinite(v) ? v.toFixed(1) + " px" : "∞"}</div>
        <div><strong>Magnification (m):</strong> ${Number.isFinite(m) ? m.toFixed(2) + "×" : "∞"}</div>
        <div><strong>Nature:</strong> <span style="color:#fde047;font-weight:800">${nature}</span></div>
        <div><strong>Size:</strong> ${sizeTxt}</div>
      `;
    };

    container.querySelectorAll("[data-opt]").forEach(btn => btn.addEventListener("click", () => {
      container.querySelectorAll("[data-opt]").forEach(b => b.classList.remove("btn-primary"));
      btn.classList.add("btn-primary");
      mode = btn.dataset.opt;
      render();
    }));
    container.querySelector("#optU").addEventListener("input", e => { objDist = +e.target.value; container.querySelector("#optUVal").textContent = objDist + " px"; render(); });
    container.querySelector("#optF").addEventListener("input", e => { focal = +e.target.value; container.querySelector("#optFVal").textContent = focal + " px"; render(); });
    container.querySelector("#labBackBtn").addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });
    render();
    return () => {};
  }

  /* ---------------- LAB 17: ALGORITHM SORTING VISUALIZER ---------------- */
  function renderSortingLab(container, opts) {
    let arr = [], running = false, cancelled = false, cmp = 0, swp = 0, speed = 28;
    container.innerHTML = `
      <div class="row-between mb-2">
        <div class="row" style="gap:10px">
          <button class="btn btn-sm" id="labBackBtn">&larr; All Labs</button>
          <div>
            <h2 style="margin:0">📊 Algorithm Sorting Visualizer</h2>
            <div class="muted" style="font-size:12.5px">Watch classic CS algorithms race step-by-step!</div>
          </div>
        </div>
        <div class="row" style="gap:8px">
          <span class="chip primary" id="srtCmp">Comparisons: 0</span>
          <span class="chip warn" id="srtSwp">Swaps: 0</span>
        </div>
      </div>
      <div class="card">
        <div class="row mb-2" style="gap:8px;flex-wrap:wrap">
          <select id="srtAlgo" style="padding:7px 10px;border-radius:9px">
            <option value="bubble">Bubble Sort — O(n²)</option>
            <option value="selection">Selection Sort — O(n²)</option>
            <option value="insertion">Insertion Sort — O(n²)</option>
            <option value="quick">Quick Sort — O(n log n)</option>
          </select>
          <label class="muted" style="font-size:12px">Bars <input type="range" id="srtSize" min="12" max="44" value="28" style="width:90px;vertical-align:middle"/></label>
          <label class="muted" style="font-size:12px">Delay <input type="range" id="srtSpeed" min="5" max="90" value="28" style="width:90px;vertical-align:middle"/></label>
          <button class="btn btn-sm" id="srtShuffle">🔀 Shuffle</button>
          <button class="btn btn-sm btn-primary" id="srtStart">▶ Sort Now</button>
        </div>
        <div id="srtBars" style="height:310px;display:flex;align-items:flex-end;gap:3px;background:#070c1b;padding:12px;border-radius:12px"></div>
      </div>
    `;

    const barsEl = container.querySelector("#srtBars");
    const makeArr = (n) => {
      arr = Array.from({ length: n }, () => 12 + Math.floor(Math.random() * 88));
      cmp = 0; swp = 0; paint();
    };
    const paint = (hi = [], done = false) => {
      container.querySelector("#srtCmp").textContent = `Comparisons: ${cmp}`;
      container.querySelector("#srtSwp").textContent = `Swaps: ${swp}`;
      barsEl.innerHTML = arr.map((v, i) => {
        const bg = done ? "#10b981" : (hi.includes(i) ? "#fde047" : "linear-gradient(180deg,#38bdf8,#6366f1)");
        return `<div style="flex:1;height:${v}%;background:${bg};border-radius:4px 4px 0 0;transition:height 0.05s"></div>`;
      }).join("");
    };
    const sleep = () => new Promise(r => setTimeout(r, speed));

    async function bubble() {
      for (let i = 0; i < arr.length && !cancelled; i++) {
        for (let j = 0; j < arr.length - i - 1 && !cancelled; j++) {
          cmp++; paint([j, j + 1]); await sleep();
          if (arr[j] > arr[j + 1]) { [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]; swp++; }
        }
      }
    }
    async function selection() {
      for (let i = 0; i < arr.length && !cancelled; i++) {
        let min = i;
        for (let j = i + 1; j < arr.length && !cancelled; j++) {
          cmp++; paint([min, j]); await sleep();
          if (arr[j] < arr[min]) min = j;
        }
        if (min !== i) { [arr[i], arr[min]] = [arr[min], arr[i]]; swp++; }
      }
    }
    async function insertion() {
      for (let i = 1; i < arr.length && !cancelled; i++) {
        let key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key && !cancelled) {
          cmp++; arr[j + 1] = arr[j]; swp++; paint([j, j + 1]); await sleep(); j--;
        }
        arr[j + 1] = key;
      }
    }
    async function quick(lo = 0, hi = arr.length - 1) {
      if (lo >= hi || cancelled) return;
      let p = arr[hi], i = lo;
      for (let j = lo; j < hi && !cancelled; j++) {
        cmp++; paint([j, hi, i]); await sleep();
        if (arr[j] < p) { [arr[i], arr[j]] = [arr[j], arr[i]]; swp++; i++; }
      }
      [arr[i], arr[hi]] = [arr[hi], arr[i]]; swp++;
      await quick(lo, i - 1);
      await quick(i + 1, hi);
    }

    container.querySelector("#srtSize").addEventListener("input", e => { if (!running) makeArr(+e.target.value); });
    container.querySelector("#srtSpeed").addEventListener("input", e => { speed = +e.target.value; });
    container.querySelector("#srtShuffle").addEventListener("click", () => { cancelled = true; running = false; makeArr(+container.querySelector("#srtSize").value); });
    container.querySelector("#srtStart").addEventListener("click", async () => {
      if (running) return;
      running = true; cancelled = false; cmp = 0; swp = 0;
      const algo = container.querySelector("#srtAlgo").value;
      if (algo === "bubble") await bubble();
      else if (algo === "selection") await selection();
      else if (algo === "insertion") await insertion();
      else await quick();
      running = false;
      if (!cancelled) paint([], true);
    });
    container.querySelector("#labBackBtn").addEventListener("click", () => { cancelled = true; window.AtlasLabs.stopActive(); opts.onBack(); });
    makeArr(28);
    return () => { cancelled = true; };
  }

  /* ---------------- LAB 18: HUMAN BODY & ORGANS EXPLORER ---------------- */
  const ORGANS = [
    { id: "brain", name: "Brain", icon: "🧠", x: 150, y: 54, r: 22, color: "#a855f7", system: "Nervous System", fact: "Uses ~20% of your body's energy while weighing only ~1.4 kg! Houses ~86 billion neurons.", care: "Sleep 8+ hours, hydrate, read daily, and challenge it with puzzles." },
    { id: "heart", name: "Heart", icon: "❤️", x: 162, y: 146, r: 19, color: "#ef4444", system: "Circulatory System", fact: "Beats ~100,000 times a day, pumping ~7,200 liters of oxygen-rich blood around your body!", care: "Daily outdoor exercise, balanced meals & low stress." },
    { id: "lungs", name: "Lungs", icon: "🫁", x: 130, y: 140, r: 20, color: "#38bdf8", system: "Respiratory System", fact: "Contains ~300 million tiny alveoli sacs; laid flat, they would cover a tennis court!", care: "Deep breathing, clean air, and aerobic sports." },
    { id: "liver", name: "Liver", icon: "🟤", x: 134, y: 186, r: 17, color: "#f59e0b", system: "Digestive / Detox", fact: "The only human organ that can regenerate itself! Performs over 500 vital chemical tasks.", care: "Stay hydrated and limit excess sugary/processed foods." },
    { id: "stomach", name: "Stomach", icon: "🥗", x: 166, y: 194, r: 17, color: "#fb923c", system: "Digestive System", fact: "Uses hydrochloric acid (pH ~1.5–2) strong enough to break down proteins while a mucus shield protects its walls.", care: "Eat slowly, include fiber & regular meal times." },
    { id: "kidneys", name: "Kidneys", icon: "🫘", x: 150, y: 230, r: 15, color: "#14b8a6", system: "Renal / Filtration", fact: "Filter ~180 liters of blood plasma every single day to keep water & salts perfectly balanced!", care: "Drink plenty of clean water throughout the day." },
    { id: "spine", name: "Spinal Cord", icon: "🦴", x: 150, y: 274, r: 14, color: "#e2e8f0", system: "Central Nervous", fact: "High-speed data cable linking the brain to every reflex, muscle, and sensation across the body.", care: "Good sitting posture, stretching & strong core muscles." },
    { id: "muscles", name: "Skeletal Muscles", icon: "💪", x: 96, y: 168, r: 16, color: "#f43f5e", system: "Muscular System", fact: "Over 600 muscles let you run, write, smile, and even generate body heat when shivering!", care: "Protein-rich nutrition, strength play & rest." }
  ];

  function renderAnatomyLab(container, opts) {
    let cur = ORGANS[1], bpm = 72;
    container.innerHTML = `
      <div class="row-between mb-2">
        <div class="row" style="gap:10px">
          <button class="btn btn-sm" id="labBackBtn">&larr; All Labs</button>
          <div>
            <h2 style="margin:0">🫀 Human Body &amp; Organs Explorer</h2>
            <div class="muted" style="font-size:12.5px">Click any organ on the diagram to inspect its science &amp; care tips!</div>
          </div>
        </div>
        <span class="chip danger" id="anaBpmChip">💓 ${bpm} BPM</span>
      </div>
      <div class="grid-2" style="grid-template-columns:minmax(260px,0.9fr) minmax(0,1.25fr); gap:18px">
        <div class="card" style="text-align:center;background:#0b1024">
          <svg viewBox="0 0 300 380" width="280" height="354" style="max-width:100%;height:auto">
            <!-- Body Silhouette -->
            <circle cx="150" cy="56" r="34" fill="#1e293b" stroke="#334155" stroke-width="2"/>
            <rect x="112" y="102" width="76" height="190" rx="34" fill="#1e293b" stroke="#334155" stroke-width="2"/>
            <rect x="74" y="110" width="32" height="130" rx="16" fill="#1e293b" stroke="#334155" stroke-width="2"/>
            <rect x="194" y="110" width="32" height="130" rx="16" fill="#1e293b" stroke="#334155" stroke-width="2"/>
            <rect x="118" y="286" width="26" height="82" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2"/>
            <rect x="156" y="286" width="26" height="82" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2"/>
            ${ORGANS.map(o => `
              <g data-organ="${o.id}" style="cursor:pointer">
                <circle cx="${o.x}" cy="${o.y}" r="${o.r}" fill="${o.color}33" stroke="${o.color}" stroke-width="2.5" ${o.id === "heart" ? `id="anaHeartPulse"` : ""}/>
                <text x="${o.x}" y="${o.y + 6}" text-anchor="middle" font-size="18">${o.icon}</text>
              </g>
            `).join("")}
          </svg>
          <div class="control-row mt-1"><label>Live Heart Rate: <strong id="anaBpmVal">${bpm} BPM</strong></label><input type="range" id="anaBpm" min="50" max="150" value="72" /></div>
        </div>
        <div class="card">
          <div id="anaDetail"></div>
          <div class="row mt-3" style="gap:6px;flex-wrap:wrap">
            ${ORGANS.map(o => `<button class="btn btn-sm" data-organ="${o.id}">${o.icon} ${o.name}</button>`).join("")}
          </div>
        </div>
      </div>
    `;

    const paintDetail = () => {
      container.querySelector("#anaDetail").innerHTML = `
        <div class="row" style="gap:10px;margin-bottom:8px">
          <span style="font-size:38px">${cur.icon}</span>
          <div>
            <span class="chip primary">${esc(cur.system)}</span>
            <h2 style="margin:2px 0 0">${esc(cur.name)}</h2>
          </div>
        </div>
        <div class="card mb-2" style="background:var(--bg-input);padding:14px">
          <div class="muted" style="font-size:11px;font-weight:800;letter-spacing:0.08em">AMAZING SCIENCE FACT</div>
          <p style="margin:4px 0 0;font-size:14.5px;line-height:1.6">${esc(cur.fact)}</p>
        </div>
        <div class="card" style="background:rgba(16,185,129,0.08);border-color:rgba(16,185,129,0.4);padding:14px">
          <div style="font-size:11px;font-weight:800;color:#34d399;letter-spacing:0.08em">HOW TO KEEP IT HEALTHY</div>
          <p style="margin:4px 0 0;font-size:13.8px">${esc(cur.care)}</p>
        </div>
      `;
    };
    paintDetail();

    container.querySelectorAll("[data-organ]").forEach(el => el.addEventListener("click", () => {
      cur = ORGANS.find(o => o.id === el.dataset.organ) || ORGANS[0];
      paintDetail();
    }));
    const timer = setInterval(() => {
      const h = container.querySelector("#anaHeartPulse");
      if (!h) return;
      h.setAttribute("r", h.getAttribute("r") === "19" ? "23" : "19");
    }, Math.max(180, Math.round(30000 / bpm)));
    container.querySelector("#anaBpm").addEventListener("input", e => {
      bpm = +e.target.value;
      container.querySelector("#anaBpmVal").textContent = `${bpm} BPM`;
      container.querySelector("#anaBpmChip").textContent = `💓 ${bpm} BPM`;
    });
    container.querySelector("#labBackBtn").addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });
    return () => clearInterval(timer);
  }

  /* ---------------- WRAP ATLAS LABS MOUNT / STOP ---------------- */
  const prevMount = window.AtlasLabs.mount;
  const prevStop = window.AtlasLabs.stopActive;
  let megaClean = null;
  window.AtlasLabs.stopActive = function () {
    if (typeof megaClean === "function") { try { megaClean(); } catch (_) {} megaClean = null; }
    prevStop();
  };
  window.AtlasLabs.mount = function (labId, container, opts) {
    if (["waves", "optics", "sorting", "anatomy"].includes(labId)) {
      window.AtlasLabs.stopActive();
      if (opts?.onXP) opts.onXP(10, `lab:${labId}`, true);
      if (labId === "waves") megaClean = renderWavesLab(container, opts);
      else if (labId === "optics") megaClean = renderOpticsLab(container, opts);
      else if (labId === "sorting") megaClean = renderSortingLab(container, opts);
      else if (labId === "anatomy") megaClean = renderAnatomyLab(container, opts);
      return;
    }
    return prevMount(labId, container, opts);
  };
})();
