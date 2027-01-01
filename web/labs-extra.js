/* =====================================================================
   ATLAS ACADEMY — Extra Interactive Labs (Piano Studio & Code Playground)
   ===================================================================== */

(() => {
  if (!window.AtlasLabs) return;

  const extraLabs = [
    {
      id: "piano",
      icon: "🎹",
      name: "Piano & Music Studio",
      tag: "Music",
      color: "#f43f5e",
      desc: "Play a 2-octave Web Audio synth, highlight scales, trigger chords, and view live sound waves."
    },
    {
      id: "playground",
      icon: "💻",
      name: "Visual Code Playground",
      tag: "Coding",
      color: "#14b8a6",
      desc: "Write and run HTML, CSS, and JavaScript live with starter templates and console capture."
    }
  ];

  // Add to LAB_CATALOG cleanly
  extraLabs.forEach(l => {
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
      </div>
      ${bodyHtml}
    `;
  }

  /* -------------------------------------------------------------------
     LAB 7: WEB AUDIO PIANO & CHORD STUDIO
     ------------------------------------------------------------------- */
  function renderPiano(container) {
    const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const WHITE_SEMITONES = [0, 2, 4, 5, 7, 9, 11];
    // 2 full octaves: C4 (midi 60) -> B5 (midi 83) + C6 (midi 84)
    const keys = [];
    for (let m = 60; m <= 84; m++) {
      const semi = m % 12;
      keys.push({
        midi: m,
        name: NOTE_NAMES[semi] + (Math.floor(m / 12) - 1),
        note: NOTE_NAMES[semi],
        semi,
        black: !WHITE_SEMITONES.includes(semi),
        freq: 440 * Math.pow(2, (m - 69) / 12)
      });
    }

    const SCALES = {
      none: [],
      major: [0, 2, 4, 5, 7, 9, 11],
      minor: [0, 2, 3, 5, 7, 8, 10],
      pentatonic: [0, 2, 4, 7, 9],
      blues: [0, 3, 5, 6, 7, 10]
    };

    const CHORDS = [
      { label: "C Maj", notes: [60, 64, 67] },
      { label: "D Min", notes: [62, 65, 69] },
      { label: "E Min", notes: [64, 67, 71] },
      { label: "F Maj", notes: [65, 69, 72] },
      { label: "G Maj", notes: [67, 71, 74] },
      { label: "A Min", notes: [69, 72, 76] },
      { label: "C Maj7", notes: [60, 64, 67, 71] },
      { label: "G7", notes: [67, 71, 74, 77] }
    ];

    const KB_MAP = {
      a: 60, w: 61, s: 62, e: 63, d: 64, f: 65, t: 66, g: 67, y: 68, h: 69, u: 70, j: 71,
      k: 72, o: 73, l: 74, p: 75, ";": 76
    };

    let audioCtx = null;
    let analyser = null;
    let wave = "triangle";
    let scaleType = "major";
    let scaleRoot = 0; // C
    let rafId = null;

    function ensureAudio() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 1024;
        analyser.connect(audioCtx.destination);
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    }

    function playNote(midi, dur = 0.65, gainPeak = 0.22) {
      const ctx = ensureAudio();
      const k = keys.find(x => x.midi === midi);
      const freq = k ? k.freq : 440 * Math.pow(2, (midi - 69) / 12);
      const readout = container.querySelector("#pianoReadout");
      if (readout && k) readout.textContent = `${k.name}  •  ${freq.toFixed(2)} Hz  •  ${wave}`;

      const btn = container.querySelector(`[data-midi="${midi}"]`);
      if (btn) {
        btn.classList.add("pressed");
        setTimeout(() => btn.classList.remove("pressed"), Math.min(350, dur * 600));
      }

      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(analyser);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    }

    function playChord(notes, dur = 1.0) {
      notes.forEach((m, i) => setTimeout(() => playNote(m, dur, 0.14), i * 18));
    }

    container.innerHTML = labShell(
      "🎹 Piano & Music Theory Studio",
      "Click keys or play with your computer keyboard (A–L white keys, W/E/T/Y/U black keys). Watch the live waveform!",
      `
      <div class="card mb-2">
        <div class="row-between mb-2">
          <div class="row">
            <label class="muted" style="font-size:12px">Timbre</label>
            <select id="piWave">
              <option value="triangle" selected>Triangle (Warm)</option>
              <option value="sine">Sine (Pure Tone)</option>
              <option value="sawtooth">Sawtooth (Bright)</option>
              <option value="square">Square (Retro Synth)</option>
            </select>
            <label class="muted" style="font-size:12px; margin-left:6px">Scale Highlight</label>
            <select id="piScale">
              <option value="major" selected>Major</option>
              <option value="minor">Natural Minor</option>
              <option value="pentatonic">Pentatonic</option>
              <option value="blues">Blues</option>
              <option value="none">None</option>
            </select>
            <select id="piRoot">
              ${NOTE_NAMES.map((n, i) => `<option value="${i}">${n}</option>`).join("")}
            </select>
          </div>
          <span class="chip accent mono" id="pianoReadout">Ready — press any key!</span>
        </div>

        <div class="lab-canvas-wrap mb-2">
          <canvas id="pianoScope" width="960" height="120"></canvas>
        </div>

        <div class="piano-scroll">
          <div class="piano-keys" id="pianoKeys"></div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3>One-Click Chords (Key of C)</h3>
          <div class="row mt-2" style="gap:8px">
            ${CHORDS.map((ch, idx) => `<button class="btn btn-sm" data-chord="${idx}">${ch.label}</button>`).join("")}
          </div>
          <div class="mt-2">
            <button class="btn btn-primary btn-sm" id="playPopProg">&#9654; Play Pop Progression (I – V – vi – IV)</button>
            <button class="btn btn-sm" id="playScaleBtn">&#9654; Play Highlighted Scale</button>
          </div>
        </div>
        <div class="card">
          <h3>Ear Training Mini-Challenge</h3>
          <p class="muted" style="font-size:13px">Hear two notes and guess whether the interval is a <strong>Minor 3rd</strong>, <strong>Major 3rd</strong>, <strong>Perfect 5th</strong>, or <strong>Octave</strong>.</p>
          <div class="row mt-2">
            <button class="btn btn-sm btn-primary" id="earPlayBtn">&#128266; Play Interval</button>
            <span class="chip" id="earResult">Press Play to start</span>
          </div>
          <div class="row mt-2" style="gap:6px">
            <button class="btn btn-sm" data-ear="3">Minor 3rd</button>
            <button class="btn btn-sm" data-ear="4">Major 3rd</button>
            <button class="btn btn-sm" data-ear="7">Perfect 5th</button>
            <button class="btn btn-sm" data-ear="12">Octave</button>
          </div>
        </div>
      </div>`
    );

    const $ = id => container.querySelector(id);

    function drawKeyboard() {
      const whiteKeys = keys.filter(k => !k.black);
      const scaleSet = new Set((SCALES[scaleType] || []).map(x => (x + scaleRoot) % 12));
      const host = $("#pianoKeys");
      const whiteW = 54;
      host.style.width = `${whiteKeys.length * whiteW}px`;

      let html = "";
      let wIdx = 0;
      const whiteX = {};
      whiteKeys.forEach(k => {
        const inScale = scaleSet.has(k.semi);
        const isRoot = scaleType !== "none" && k.semi === scaleRoot;
        whiteX[k.midi] = wIdx * whiteW;
        html += `<button class="pkey-white ${inScale ? "in-scale" : ""} ${isRoot ? "is-root" : ""}" data-midi="${k.midi}" style="left:${wIdx * whiteW}px; width:${whiteW}px">
          <span>${k.name}</span>
        </button>`;
        wIdx++;
      });
      keys.filter(k => k.black).forEach(k => {
        const prevWhite = whiteX[k.midi - 1] ?? 0;
        const inScale = scaleSet.has(k.semi);
        const isRoot = scaleType !== "none" && k.semi === scaleRoot;
        html += `<button class="pkey-black ${inScale ? "in-scale" : ""} ${isRoot ? "is-root" : ""}" data-midi="${k.midi}" style="left:${prevWhite + whiteW - 17}px">
          <span>${k.note}</span>
        </button>`;
      });
      host.innerHTML = html;
      host.querySelectorAll("[data-midi]").forEach(btn => {
        btn.addEventListener("pointerdown", () => playNote(parseInt(btn.dataset.midi, 10)));
      });
    }

    // Live oscilloscope canvas
    const scope = $("#pianoScope");
    const sctx = scope.getContext("2d");
    function drawScope() {
      const W = scope.width, H = scope.height;
      sctx.fillStyle = "#060a14";
      sctx.fillRect(0, 0, W, H);
      sctx.strokeStyle = "rgba(148,163,184,0.16)";
      sctx.lineWidth = 1;
      sctx.beginPath(); sctx.moveTo(0, H / 2); sctx.lineTo(W, H / 2); sctx.stroke();

      sctx.strokeStyle = "#f43f5e";
      sctx.lineWidth = 2.4;
      sctx.beginPath();
      if (analyser) {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteTimeDomainData(data);
        const step = W / data.length;
        for (let i = 0; i < data.length; i++) {
          const v = data[i] / 128.0;
          const y = (v * H) / 2;
          if (i === 0) sctx.moveTo(0, y); else sctx.lineTo(i * step, y);
        }
      } else {
        sctx.moveTo(0, H / 2); sctx.lineTo(W, H / 2);
      }
      sctx.stroke();
      rafId = requestAnimationFrame(drawScope);
    }

    let earAnswer = null;
    $("#earPlayBtn").addEventListener("click", () => {
      const choices = [3, 4, 7, 12];
      earAnswer = choices[Math.floor(Math.random() * choices.length)];
      const base = 60 + Math.floor(Math.random() * 7);
      playNote(base, 0.55);
      setTimeout(() => playNote(base + earAnswer, 0.65), 480);
      $("#earResult").textContent = "Listen & pick the interval!";
      $("#earResult").className = "chip accent";
    });
    container.querySelectorAll("[data-ear]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (earAnswer === null) { $("#earResult").textContent = "Click Play Interval first!"; return; }
        const guess = parseInt(btn.dataset.ear, 10);
        if (guess === earAnswer) {
          $("#earResult").textContent = "Correct! Great ear!";
          $("#earResult").className = "chip success";
          earAnswer = null;
        } else {
          $("#earResult").textContent = "Try listening again!";
          $("#earResult").className = "chip danger";
        }
      });
    });

    $("#piWave").addEventListener("change", e => { wave = e.target.value; });
    $("#piScale").addEventListener("change", e => { scaleType = e.target.value; drawKeyboard(); });
    $("#piRoot").addEventListener("change", e => { scaleRoot = parseInt(e.target.value, 10); drawKeyboard(); });

    container.querySelectorAll("[data-chord]").forEach(btn => {
      btn.addEventListener("click", () => playChord(CHORDS[parseInt(btn.dataset.chord, 10)].notes));
    });
    $("#playPopProg").addEventListener("click", () => {
      const prog = [CHORDS[0], CHORDS[4], CHORDS[5], CHORDS[3]]; // C -> G -> Am -> F
      prog.forEach((ch, idx) => setTimeout(() => playChord(ch.notes, 0.78), idx * 780));
    });
    $("#playScaleBtn").addEventListener("click", () => {
      const steps = SCALES[scaleType]?.length ? SCALES[scaleType] : [0,2,4,5,7,9,11];
      const seq = [...steps.map(s => 60 + scaleRoot + s), 72 + scaleRoot];
      seq.forEach((m, i) => setTimeout(() => playNote(m, 0.36), i * 240));
    });

    const onKeyDown = (e) => {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || e.repeat) return;
      const m = KB_MAP[e.key.toLowerCase()];
      if (m) playNote(m);
    };
    window.addEventListener("keydown", onKeyDown);

    drawKeyboard();
    rafId = requestAnimationFrame(drawScope);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      if (audioCtx) { try { audioCtx.close(); } catch (_) {} audioCtx = null; }
    };
  }

  /* -------------------------------------------------------------------
     LAB 8: VISUAL CODE PLAYGROUND (HTML / CSS / JS + CONSOLE)
     ------------------------------------------------------------------- */
  const TEMPLATES = {
    bouncing: {
      name: "Bouncing Balls Canvas",
      code: `<style>
  body { margin: 0; background: #0b1020; display: grid; place-items: center; height: 100vh; font-family: system-ui; color: #fff; }
  canvas { border-radius: 12px; border: 1px solid #334155; background: #060914; }
</style>
<canvas id="c" width="460" height="290"></canvas>
<script>
  const ctx = c.getContext('2d');
  const balls = Array.from({length: 12}, (_, i) => ({
    x: 60 + i * 30, y: 80 + (i % 3) * 40,
    vx: (Math.random() - 0.5) * 5, vy: Math.random() * 2,
    r: 9 + (i % 4) * 3,
    col: \`hsl(\${i * 30}, 85%, 62%)\`
  }));
  function loop() {
    ctx.fillStyle = 'rgba(6, 9, 20, 0.25)';
    ctx.fillRect(0, 0, c.width, c.height);
    for (const b of balls) {
      b.vy += 0.16; b.x += b.vx; b.y += b.vy;
      if (b.y + b.r > c.height) { b.y = c.height - b.r; b.vy *= -0.88; }
      if (b.x - b.r < 0 || b.x + b.r > c.width) b.vx *= -1;
      ctx.fillStyle = b.col;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
    }
    requestAnimationFrame(loop);
  }
  console.log("Simulating", balls.length, "bouncing balls with gravity!");
  loop();
<\/script>`
    },
    fib: {
      name: "Fibonacci & Console",
      code: `<style>
  body { font-family: system-ui; background: #0f172a; color: #e2e8f0; padding: 20px; }
  .bars { display: flex; align-items: flex-end; gap: 6px; height: 180px; margin-top: 16px; }
  .bar { flex: 1; background: linear-gradient(#6366f1, #06b6d4); border-radius: 6px 6px 0 0; text-align: center; font-size: 11px; padding-top: 4px; }
</style>
<h3>Fibonacci Sequence Visualizer</h3>
<div class="bars" id="bars"></div>
<script>
  const fib = [1, 1];
  for (let i = 2; i < 10; i++) fib.push(fib[i-1] + fib[i-2]);
  console.log("Fibonacci(10):", fib);
  const max = fib[fib.length - 1];
  fib.forEach(n => {
    const d = document.createElement('div');
    d.className = 'bar';
    d.style.height = Math.max(22, (n / max) * 170) + 'px';
    d.textContent = n;
    bars.appendChild(d);
  });
  console.log("Golden ratio approx:", (fib[9] / fib[8]).toFixed(6));
<\/script>`
    },
    card: {
      name: "Interactive Card UI",
      code: `<style>
  body { margin:0; height:100vh; display:grid; place-items:center; background:linear-gradient(135deg,#1e1b4b,#0f172a); font-family:system-ui; color:#fff; }
  .box { padding:26px 32px; border-radius:18px; background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.18); text-align:center; backdrop-filter:blur(10px); }
  button { margin-top:14px; padding:10px 22px; border:0; border-radius:10px; background:#06b6d4; color:#04121d; font-weight:800; cursor:pointer; }
</style>
<div class="box">
  <h2 id="count" style="font-size:42px;margin:0">0</h2>
  <p style="opacity:0.8">Click Counter Demo</p>
  <button onclick="inc()">+1 Click</button>
</div>
<script>
  let n = 0;
  function inc() {
    n++;
    count.textContent = n;
    console.log("Counter updated to:", n);
  }
<\/script>`
    },
    stars: {
      name: "Starfield Warp",
      code: `<style>
  body { margin:0; background:#02040a; overflow:hidden; display:grid; place-items:center; height:100vh; }
  canvas { border-radius:12px; border:1px solid #1e293b; }
</style>
<canvas id="cv" width="460" height="290"></canvas>
<script>
  const g = cv.getContext('2d'), W = cv.width, H = cv.height;
  const stars = Array.from({length: 160}, () => ({ x:(Math.random()-0.5)*W, y:(Math.random()-0.5)*H, z:Math.random()*W }));
  console.log("Warp drive engaged with", stars.length, "stars.");
  function tick() {
    g.fillStyle = 'rgba(2,4,10,0.35)'; g.fillRect(0,0,W,H);
    for (const s of stars) {
      s.z -= 4;
      if (s.z <= 1) { s.x=(Math.random()-0.5)*W; s.y=(Math.random()-0.5)*H; s.z=W; }
      const px = W/2 + (s.x/s.z)*260, py = H/2 + (s.y/s.z)*260;
      const r = Math.max(0.6, (1 - s.z/W) * 3.2);
      g.fillStyle = '#e0f2fe';
      g.beginPath(); g.arc(px, py, r, 0, Math.PI*2); g.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
<\/script>`
    }
  };

  function renderPlayground(container) {
    container.innerHTML = labShell(
      "💻 Visual Code Playground",
      "Edit HTML, CSS, and JavaScript live in an isolated sandbox preview — experiment freely with instant feedback!",
      `
      <div class="row-between mb-2">
        <div class="row">
          <span class="muted" style="font-size:12.5px">Template:</span>
          ${Object.entries(TEMPLATES).map(([k, t], i) => `<button class="tab-pill ${i === 0 ? "active" : ""}" data-tpl="${k}">${t.name}</button>`).join("")}
        </div>
        <div class="row">
          <button class="btn btn-sm btn-primary" id="pgRun">&#9654; Run Code</button>
          <button class="btn btn-sm" id="pgClearLog">Clear Console</button>
        </div>
      </div>

      <div class="grid-2" style="align-items:stretch">
        <div class="card" style="padding:12px; display:flex; flex-direction:column; gap:8px">
          <div class="row-between"><strong style="font-size:12.5px">Editor (HTML / CSS / JS)</strong><span class="chip">Ctrl+Enter to run</span></div>
          <textarea id="pgCode" class="mono" spellcheck="false" style="flex:1; min-height:380px; font-size:12.5px; line-height:1.5; tab-size:2"></textarea>
        </div>
        <div style="display:flex; flex-direction:column; gap:12px">
          <div class="card" style="padding:8px; flex:1">
            <iframe id="pgFrame" sandbox="allow-scripts" style="width:100%; height:315px; border:none; border-radius:10px; background:#0b1020"></iframe>
          </div>
          <div class="card" style="padding:10px 14px">
            <div class="muted" style="font-size:11px; text-transform:uppercase; letter-spacing:0.08em; font-weight:700; margin-bottom:4px">Console Output</div>
            <div id="pgConsole" class="mono" style="font-size:12px; max-height:90px; overflow-y:auto; color:#67e8f9"></div>
          </div>
        </div>
      </div>`
    );

    const $ = id => container.querySelector(id);
    const editor = $("#pgCode");
    const frame = $("#pgFrame");
    const cons = $("#pgConsole");

    const onMsg = (ev) => {
      if (ev.data && ev.data.__atlasConsole) {
        const line = document.createElement("div");
        line.style.color = ev.data.level === "error" ? "#f87171" : "#67e8f9";
        line.textContent = "> " + ev.data.text;
        cons.appendChild(line);
        cons.scrollTop = cons.scrollHeight;
      }
    };
    window.addEventListener("message", onMsg);

    function runCode() {
      cons.innerHTML = "";
      const bridge = `<script>
        const _send = (level, args) => parent.postMessage({ __atlasConsole: true, level, text: args.map(a => { try { return typeof a === 'object' ? JSON.stringify(a) : String(a); } catch(_) { return String(a); } }).join(' ') }, '*');
        console.log = (...a) => _send('log', a);
        console.error = (...a) => _send('error', a);
        window.addEventListener('error', e => _send('error', [e.message]));
      <\/script>`;
      frame.srcdoc = bridge + editor.value;
    }

    editor.value = TEMPLATES.bouncing.code;
    runCode();

    $("#pgRun").addEventListener("click", runCode);
    $("#pgClearLog").addEventListener("click", () => { cons.innerHTML = ""; });
    editor.addEventListener("keydown", e => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); runCode(); }
    });
    container.querySelectorAll("[data-tpl]").forEach(btn => {
      btn.addEventListener("click", () => {
        container.querySelectorAll("[data-tpl]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        editor.value = TEMPLATES[btn.dataset.tpl].code;
        runCode();
      });
    });

    return () => { window.removeEventListener("message", onMsg); };
  }

  /* Wrap AtlasLabs.mount to dispatch piano & playground seamlessly */
  const origMount = window.AtlasLabs.mount;
  let extraCleanup = null;

  const origStop = window.AtlasLabs.stopActive;
  window.AtlasLabs.stopActive = function () {
    if (typeof extraCleanup === "function") {
      try { extraCleanup(); } catch (_) {}
      extraCleanup = null;
    }
    origStop();
  };

  window.AtlasLabs.mount = function (labId, container, opts) {
    window.AtlasLabs.stopActive();
    if (labId === "piano" || labId === "playground") {
      if (opts && opts.onXP) opts.onXP(10, `lab:${labId}`, true);
      extraCleanup = labId === "piano" ? renderPiano(container) : renderPlayground(container);
      const back = container.querySelector("#labBackBtn");
      if (back) back.addEventListener("click", () => { window.AtlasLabs.stopActive(); opts.onBack(); });
      return;
    }
    return origMount(labId, container, opts);
  };
})();
