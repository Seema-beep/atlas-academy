/* =====================================================================
   ATLAS ACADEMY — Kaaji Personal Voiceover Studio (window.AtlasVoiceover)
   Lets you record or upload YOUR real voice as Kaaji's voiceover
   for ANY video & ANY scene!
   - Persistent IndexedDB storage (survives reloads, works offline, huge capacity)
   - Live microphone recording (MediaRecorder + real-time audio level meter)
   - Upload existing audio files (.mp3 / .wav / .m4a / .webm / .ogg)
   - Export / Import portable Voiceover Pack (.json) to share or back up
   - Optional public voiceover map (window.ATLAS_PUBLIC_VOICEOVERS) so
     recordings uploaded to web/voiceovers/ play for ALL visitors worldwide!
   ===================================================================== */

window.AtlasVoiceover = (() => {
  const DB_NAME = "atlas_voiceovers_v1";
  const STORE = "clips";
  const META_KEY = "atlas_voiceover_meta_v1"; // { speakerName, enabled }

  let dbPromise = null;
  let activeAudio = null;
  let activeURL = null;
  let cacheSet = new Set(); // fast sync lookup of "videoId:sceneIdx"

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function keyOf(videoId, sceneIdx) {
    return `${videoId}::${sceneIdx}`;
  }

  function getMeta() {
    try {
      const m = JSON.parse(localStorage.getItem(META_KEY) || "{}");
      return {
        speakerName: String(m.speakerName || "").trim() || "My Voice",
        enabled: m.enabled !== false
      };
    } catch (_) {
      return { speakerName: "My Voice", enabled: true };
    }
  }

  function setMeta(patch) {
    const next = { ...getMeta(), ...patch };
    try { localStorage.setItem(META_KEY, JSON.stringify(next)); } catch (_) {}
    return next;
  }

  function openDB() {
    if (!window.indexedDB) return Promise.resolve(null);
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE)) {
            db.createObjectStore(STORE, { keyPath: "id" });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function refreshIndex() {
    const db = await openDB();
    if (!db) return cacheSet;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).getAllKeys();
        req.onsuccess = () => {
          cacheSet = new Set(req.result || []);
          resolve(cacheSet);
        };
        req.onerror = () => resolve(cacheSet);
      } catch (_) {
        resolve(cacheSet);
      }
    });
  }

  function getPublicUrl(videoId, sceneIdx) {
    const map = window.ATLAS_PUBLIC_VOICEOVERS;
    if (!map || typeof map !== "object") return "";
    return map[keyOf(videoId, sceneIdx)] || map[`${videoId}:${sceneIdx}`] || "";
  }

  function hasClipSync(videoId, sceneIdx) {
    if (!getMeta().enabled) return false;
    return cacheSet.has(keyOf(videoId, sceneIdx)) || Boolean(getPublicUrl(videoId, sceneIdx));
  }

  async function getClip(videoId, sceneIdx) {
    const db = await openDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).get(keyOf(videoId, sceneIdx));
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  async function saveClip(videoId, sceneIdx, blob, label = "") {
    const db = await openDB();
    if (!db) throw new Error("Browser storage (IndexedDB) unavailable.");
    const rec = {
      id: keyOf(videoId, sceneIdx),
      videoId,
      sceneIdx,
      blob,
      mime: blob.type || "audio/webm",
      size: blob.size || 0,
      label: label || getMeta().speakerName,
      savedAt: Date.now()
    };
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(rec);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error || new Error("Failed to save recording."));
    });
    cacheSet.add(rec.id);
    return rec;
  }

  async function deleteClip(videoId, sceneIdx) {
    const db = await openDB();
    if (!db) return;
    const id = keyOf(videoId, sceneIdx);
    await new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).delete(id);
        tx.oncomplete = resolve;
        tx.onerror = resolve;
      } catch (_) {
        resolve();
      }
    });
    cacheSet.delete(id);
  }

  async function listVideoClips(videoId) {
    const db = await openDB();
    if (!db) return [];
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).getAll();
        req.onsuccess = () => resolve((req.result || []).filter(r => r.videoId === videoId));
        req.onerror = () => resolve([]);
      } catch (_) {
        resolve([]);
      }
    });
  }

  async function listAllClips() {
    const db = await openDB();
    if (!db) return [];
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      } catch (_) {
        resolve([]);
      }
    });
  }

  function stopPlayback() {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.src = ""; } catch (_) {}
      activeAudio = null;
    }
    if (activeURL) {
      try { URL.revokeObjectURL(activeURL); } catch (_) {}
      activeURL = null;
    }
  }

  async function playForScene(videoId, sceneIdx, opts = {}) {
    if (!getMeta().enabled) return { used: false };
    stopPlayback();

    let url = "";
    let revokeAfter = false;
    let label = getMeta().speakerName;

    const clip = await getClip(videoId, sceneIdx);
    if (clip && clip.blob) {
      url = URL.createObjectURL(clip.blob);
      revokeAfter = true;
      label = clip.label || label;
    } else {
      const pub = getPublicUrl(videoId, sceneIdx);
      if (pub) { url = pub; label = "Kaaji (Studio Voiceover)"; }
    }

    if (!url) return { used: false };

    const audio = new Audio(url);
    activeAudio = audio;
    if (revokeAfter) activeURL = url;
    audio.playbackRate = Math.max(0.6, Math.min(1.8, Number(opts.speed || 1.0)));

    audio.addEventListener("timeupdate", () => {
      if (activeAudio !== audio) return;
      opts.onProgress?.(audio.currentTime || 0, audio.duration || 1);
    });
    audio.addEventListener("ended", () => {
      if (activeAudio !== audio) return;
      stopPlayback();
      opts.onEnd?.();
    });
    audio.addEventListener("error", () => {
      if (activeAudio !== audio) return;
      stopPlayback();
      opts.onError?.();
    });

    try {
      await audio.play();
      opts.onStart?.(label);
      return { used: true, label, audio };
    } catch (err) {
      stopPlayback();
      return { used: false, error: err };
    }
  }

  function setPlaybackSpeed(speed) {
    if (activeAudio) {
      try { activeAudio.playbackRate = Math.max(0.6, Math.min(1.8, Number(speed || 1.0))); } catch (_) {}
    }
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || ""));
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  }

  async function dataUrlToBlob(dataUrl, fallbackMime = "audio/webm") {
    const res = await fetch(dataUrl);
    const b = await res.blob();
    return b.type ? b : new Blob([b], { type: fallbackMime });
  }

  function fmtSize(bytes) {
    if (!bytes) return "0 KB";
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  /* -------------------------------------------------------------------
     INTERACTIVE VOICEOVER STUDIO MODAL
     ------------------------------------------------------------------- */
  async function openStudio({ video, sceneIdx = 0, onChanged, toast }) {
    document.getElementById("atlasVoModal")?.remove();
    stopPlayback();

    const wrap = document.createElement("div");
    wrap.id = "atlasVoModal";
    wrap.className = "modal-backdrop";
    document.body.appendChild(wrap);

    let selIdx = Math.max(0, Math.min((video.scenes?.length || 1) - 1, sceneIdx));
    let recorder = null;
    let stream = null;
    let chunks = [];
    let recTimer = null;
    let recStart = 0;
    let meterRaf = null;
    let audioCtx = null;
    let previewAudio = null;
    let previewURL = null;

    const cleanupMedia = () => {
      if (recTimer) { clearInterval(recTimer); recTimer = null; }
      if (meterRaf) { cancelAnimationFrame(meterRaf); meterRaf = null; }
      if (recorder && recorder.state !== "inactive") {
        try { recorder.stop(); } catch (_) {}
      }
      recorder = null;
      if (stream) {
        try { stream.getTracks().forEach(t => t.stop()); } catch (_) {}
        stream = null;
      }
      if (audioCtx) {
        try { audioCtx.close(); } catch (_) {}
        audioCtx = null;
      }
      if (previewAudio) {
        try { previewAudio.pause(); previewAudio.src = ""; } catch (_) {}
        previewAudio = null;
      }
      if (previewURL) {
        try { URL.revokeObjectURL(previewURL); } catch (_) {}
        previewURL = null;
      }
    };

    const close = () => {
      cleanupMedia();
      wrap.remove();
    };

    const paint = async () => {
      await refreshIndex();
      const meta = getMeta();
      const clips = await listVideoClips(video.id);
      const clipMap = new Map(clips.map(c => [c.sceneIdx, c]));
      const curSc = video.scenes[selIdx] || { badge: "SCENE", title: "", narration: "" };
      const curClip = clipMap.get(selIdx);

      wrap.innerHTML = `
        <div class="info-modal" style="max-width:740px; width:96%">
          <div class="info-modal-head">
            <div>
              <h3 style="margin:0">🎙️ Kaaji Personal Voiceover Studio</h3>
              <div class="muted" style="font-size:12px">${esc(video.title)} • Make Kaaji speak in <strong>YOUR real voice!</strong></div>
            </div>
            <button class="icon-btn" id="voClose" aria-label="Close">✕</button>
          </div>
          <div class="info-modal-body" style="display:flex; flex-direction:column; gap:14px">
            <div class="row-between" style="gap:10px; flex-wrap:wrap; background:rgba(99,102,241,0.12); border:1px solid rgba(99,102,241,0.32); border-radius:12px; padding:10px 12px">
              <label class="row" style="gap:8px; font-size:13px; cursor:pointer">
                <input type="checkbox" id="voEnabled" ${meta.enabled ? "checked" : ""} />
                <span>Use my voiceover automatically in videos</span>
              </label>
              <div class="row" style="gap:6px">
                <span class="muted" style="font-size:12px">Speaker Label:</span>
                <input id="voSpeaker" type="text" value="${esc(meta.speakerName)}" placeholder="e.g. Manvik's Voice" style="padding:5px 9px; font-size:12.5px; width:165px" />
              </div>
            </div>

            <!-- SCENE SELECTOR CHIPS -->
            <div>
              <div class="muted mb-1" style="font-size:12px; font-weight:700">SELECT SCENE TO RECORD (${clipMap.size}/${video.scenes.length} recorded)</div>
              <div class="row" style="gap:6px; flex-wrap:wrap">
                ${video.scenes.map((s, i) => `
                  <button type="button" class="wc-fpill ${i === selIdx ? "active" : ""}" data-vo-sc="${i}">
                    ${clipMap.has(i) ? "🎙️" : "🤖"} ${i + 1}. ${esc(String(s.badge || "Scene").slice(0, 14))}
                  </button>
                `).join("")}
              </div>
            </div>

            <!-- TELEPROMPTER SCRIPT -->
            <div style="background:rgba(15,23,42,0.72); border:1px solid rgba(56,189,248,0.35); border-radius:12px; padding:14px 16px">
              <div class="row-between mb-1">
                <span class="chip primary">SCENE ${selIdx + 1} SCRIPT TELEPROMPTER</span>
                <span class="chip ${curClip ? "success" : ""}">${curClip ? `Recorded • ${fmtSize(curClip.size)}` : "Using AI Voice Fallback"}</span>
              </div>
              <div style="font-weight:800; font-size:14.5px; color:#fde047; margin-bottom:6px">${esc(curSc.title)}</div>
              <p style="font-size:15.5px; line-height:1.58; color:#f1f5f9; margin:0">${esc(curSc.narration)}</p>
            </div>

            <!-- MIC RECORDER CONTROLS -->
            <div style="border:1px solid var(--border); border-radius:12px; padding:14px; display:flex; flex-direction:column; gap:10px">
              <div class="row" style="gap:8px; flex-wrap:wrap; align-items:center">
                <button type="button" class="btn btn-primary" id="voRecBtn">● Record My Voice</button>
                <button type="button" class="btn hidden" id="voStopBtn" style="background:#ef4444; color:#fff">■ Stop &amp; Save</button>
                <button type="button" class="btn" id="voPlayBtn" ${curClip ? "" : "disabled"}>▶ Preview Clip</button>
                <button type="button" class="btn" id="voDelBtn" ${curClip ? "" : "disabled"} style="color:#f87171">🗑 Delete</button>
                <label class="btn" style="cursor:pointer; margin:0">
                  📁 Upload Audio
                  <input type="file" id="voFileInp" accept="audio/*" style="display:none" />
                </label>
                <span id="voTimer" class="muted" style="font-family:Consolas,monospace; font-size:13px; margin-left:auto">00:00</span>
              </div>
              <div style="height:8px; background:rgba(255,255,255,0.08); border-radius:99px; overflow:hidden">
                <div id="voMeterBar" style="height:100%; width:0%; background:linear-gradient(90deg,#22d3ee,#10b981,#fde047); transition:width 60ms linear"></div>
              </div>
              <div id="voStatus" class="muted" style="font-size:12px">Click <strong>Record My Voice</strong>, read the script naturally, then click <strong>Stop &amp; Save</strong>. Saved permanently on this device!</div>
            </div>

            <!-- EXPORT / IMPORT VOICEOVER PACK -->
            <div class="row-between" style="gap:8px; flex-wrap:wrap; border-top:1px solid var(--border); padding-top:12px">
              <div class="muted" style="font-size:11.8px">Tip: Export your Voiceover Pack to back it up or share with another device.</div>
              <div class="row" style="gap:6px">
                <button type="button" class="btn btn-sm" id="voExportBtn">⬇ Export Pack</button>
                <label class="btn btn-sm" style="cursor:pointer; margin:0">
                  ⬆ Import Pack
                  <input type="file" id="voImportInp" accept=".json,application/json" style="display:none" />
                </label>
              </div>
            </div>
          </div>
        </div>
      `;

      const setStatus = (msg) => { const el = wrap.querySelector("#voStatus"); if (el) el.innerHTML = msg; };

      wrap.querySelector("#voClose").onclick = close;
      wrap.querySelector("#voEnabled").onchange = (e) => {
        setMeta({ enabled: e.target.checked });
        onChanged?.();
      };
      wrap.querySelector("#voSpeaker").onchange = (e) => {
        setMeta({ speakerName: e.target.value.trim() || "My Voice" });
        onChanged?.();
      };
      wrap.querySelectorAll("[data-vo-sc]").forEach(btn => {
        btn.onclick = () => {
          cleanupMedia();
          selIdx = parseInt(btn.dataset.voSc, 10);
          paint();
        };
      });

      wrap.querySelector("#voRecBtn").onclick = async () => {
        if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
          return setStatus("⚠ Your browser does not support microphone recording here — try Chrome/Edge over HTTPS, or click <strong>Upload Audio</strong> instead.");
        }
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
          });
        } catch (err) {
          return setStatus("⚠ Microphone access was blocked. Allow microphone permission in your browser bar, or click <strong>Upload Audio</strong>.");
        }

        // Real-time mic level meter
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          audioCtx = new AC();
          const src = audioCtx.createMediaStreamSource(stream);
          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 256;
          src.connect(analyser);
          const buf = new Uint8Array(analyser.frequencyBinCount);
          const bar = wrap.querySelector("#voMeterBar");
          const tick = () => {
            if (!audioCtx || !bar) return;
            analyser.getByteFrequencyData(buf);
            let sum = 0;
            for (let i = 0; i < buf.length; i++) sum += buf[i];
            const pct = Math.min(100, Math.round((sum / buf.length) * 1.4));
            bar.style.width = pct + "%";
            meterRaf = requestAnimationFrame(tick);
          };
          tick();
        } catch (_) {}

        chunks = [];
        const mime = ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/mp4"].find(m => {
          try { return MediaRecorder.isTypeSupported(m); } catch (_) { return false; }
        }) || "";
        recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
        recorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
        recorder.onstop = async () => {
          const blob = new Blob(chunks, { type: recorder?.mimeType || mime || "audio/webm" });
          const label = getMeta().speakerName;
          cleanupMedia();
          if (blob.size < 400) {
            toast?.("Recording was too short — please try again.", "warn");
            paint();
            return;
          }
          await saveClip(video.id, selIdx, blob, label);
          toast?.(`Saved your voiceover for Scene ${selIdx + 1}! 🎙️`, "success");
          onChanged?.();
          paint();
        };

        recorder.start();
        recStart = Date.now();
        wrap.querySelector("#voRecBtn").classList.add("hidden");
        wrap.querySelector("#voStopBtn").classList.remove("hidden");
        setStatus("🔴 <strong>Recording live!</strong> Read the teleprompter script above in your natural voice, then press <strong>Stop &amp; Save</strong>.");
        recTimer = setInterval(() => {
          const el = wrap.querySelector("#voTimer");
          if (el) el.textContent = fmtTime((Date.now() - recStart) / 1000);
        }, 250);
      };

      wrap.querySelector("#voStopBtn").onclick = () => {
        if (recorder && recorder.state !== "inactive") {
          recorder.stop();
        }
      };

      wrap.querySelector("#voPlayBtn").onclick = async () => {
        if (previewAudio) {
          previewAudio.pause(); previewAudio = null;
          if (previewURL) { URL.revokeObjectURL(previewURL); previewURL = null; }
          wrap.querySelector("#voPlayBtn").textContent = "▶ Preview Clip";
          return;
        }
        const clip = await getClip(video.id, selIdx);
        if (!clip?.blob) return;
        previewURL = URL.createObjectURL(clip.blob);
        previewAudio = new Audio(previewURL);
        wrap.querySelector("#voPlayBtn").textContent = "■ Stop Preview";
        previewAudio.onended = () => {
          if (previewURL) { URL.revokeObjectURL(previewURL); previewURL = null; }
          previewAudio = null;
          const b = wrap.querySelector("#voPlayBtn");
          if (b) b.textContent = "▶ Preview Clip";
        };
        previewAudio.play().catch(() => {});
      };

      wrap.querySelector("#voDelBtn").onclick = async () => {
        await deleteClip(video.id, selIdx);
        toast?.(`Removed custom voiceover for Scene ${selIdx + 1}.`, "info");
        onChanged?.();
        paint();
      };

      wrap.querySelector("#voFileInp").onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 15 * 1024 * 1024) {
          toast?.("Audio file must be under 15 MB.", "warn");
          return;
        }
        await saveClip(video.id, selIdx, file, getMeta().speakerName);
        toast?.(`Uploaded "${file.name}" as Scene ${selIdx + 1} voiceover!`, "success");
        onChanged?.();
        paint();
      };

      wrap.querySelector("#voExportBtn").onclick = async () => {
        const all = await listAllClips();
        if (!all.length) return toast?.("Record or upload at least one voiceover first!", "info");
        setStatus("⏳ Packaging your voiceovers...");
        const items = [];
        for (const c of all) {
          const dataUrl = await blobToBase64(c.blob);
          items.push({ videoId: c.videoId, sceneIdx: c.sceneIdx, mime: c.mime, label: c.label, dataUrl });
        }
        const pack = {
          app: "Atlas Academy",
          speakerName: getMeta().speakerName,
          exportedAt: new Date().toISOString(),
          clips: items
        };
        const outBlob = new Blob([JSON.stringify(pack)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(outBlob);
        a.download = `kaaji-voiceover-pack-${items.length}clips.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
        setStatus(`✅ Exported <strong>${items.length}</strong> voiceover clip(s)!`);
        toast?.(`Exported ${items.length} voiceover clip(s)!`, "success");
      };

      wrap.querySelector("#voImportInp").onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const text = await file.text();
          const pack = JSON.parse(text);
          if (!Array.isArray(pack.clips) || !pack.clips.length) throw new Error("No clips found in file.");
          for (const item of pack.clips) {
            const blob = await dataUrlToBlob(item.dataUrl, item.mime || "audio/webm");
            await saveClip(item.videoId, Number(item.sceneIdx), blob, item.label || pack.speakerName || "Imported Voice");
          }
          if (pack.speakerName) setMeta({ speakerName: pack.speakerName });
          toast?.(`Imported ${pack.clips.length} voiceover clip(s)! 🎙️`, "success");
          onChanged?.();
          paint();
        } catch (err) {
          toast?.("Could not import pack: " + (err?.message || "Invalid file."), "warn");
        }
      };
    };

    wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
    await paint();
  }

  // Warm up index cache on boot
  refreshIndex();

  return {
    getMeta,
    setMeta,
    refreshIndex,
    hasClipSync,
    getClip,
    saveClip,
    deleteClip,
    listVideoClips,
    playForScene,
    setPlaybackSpeed,
    stopPlayback,
    openStudio
  };
})();
