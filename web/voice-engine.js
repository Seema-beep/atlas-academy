/* =====================================================================
   ATLAS ACADEMY — Shared Studio AI + Human-Friendly Voice Engine
   Priority:
   1. Studio AI Voice (FREE-tier gemini-3.8-flash-tts via Cloudflare
      atlas-gemini-proxy/tts — REAL studio-grade, zero-hoarseness voice
      that sounds IDENTICAL in Chrome, Edge, Safari & Mobile!)
      • Cached in memory + Cache API for instant replay & zero wasted calls
      • Style matched to Manvik's bright, cheerful, youthful presenter tone
   2. Fixed Browser TTS fallback (CRITICAL Chromium fix: matches u.lang
      to voice.lang so Chrome never overrides back to hoarse OS voice;
      prioritizes Microsoft Neerja, Ana, Google UK/US Female!)
   ===================================================================== */

window.AtlasVoice = (() => {
  const TTS_ENDPOINT = "https://atlas-gemini-proxy.atlas-academy-manvik.workers.dev/tts";
  const PREF_KEY = "atlas_kaaji_voice_uri_v2"; // e.g. "studio:Leda" or browser voiceURI
  const TONE_KEY = "atlas_kaaji_tone_v1";
  const CACHE_NAME = "atlas-studio-tts-v1";

  let seq = 0;
  let activeAudio = null;
  let activeObjURL = null;
  const memCache = new Map(); // cacheKey -> Blob
  const inFlight = new Map(); // cacheKey -> Promise<Blob|null> (prevents duplicate TTS fetches!)

  const STUDIO_VOICES = [
    { id: "Leda", label: "★ Studio Leda (Bright Youthful)" },
    { id: "Puck", label: "★ Studio Puck (Upbeat Friendly)" },
    { id: "Zephyr", label: "★ Studio Zephyr (Crisp Bright)" },
    { id: "Aoede", label: "★ Studio Aoede (Warm Breezy)" },
    { id: "Kore", label: "★ Studio Kore (Clear Teacher)" }
  ];
  const STUDIO_VOICE_SET = new Set(STUDIO_VOICES.map(v => v.id));

  const TONE_PRESETS = {
    "bright-presenter": {
      id: "bright-presenter",
      label: "✨ Bright Tone",
      style: "bright, cheerful, youthful, enthusiastic, clear and friendly presenter tone with crisp pronunciation, zero hoarseness",
      neuralRate: 0.99,
      localRate: 0.96,
      neuralPitch: 1.05,
      localPitch: 1.12,
      pauseMs: 220,
      exclaimPauseMs: 280
    },
    "energetic-young": {
      id: "energetic-young",
      label: "⚡ Youthful Tone",
      style: "super upbeat, lively, energetic, joyful and bright young teacher speaking with excitement and crystal-clear diction",
      neuralRate: 1.03,
      localRate: 1.0,
      neuralPitch: 1.1,
      localPitch: 1.18,
      pauseMs: 190,
      exclaimPauseMs: 240
    },
    "warm-teacher": {
      id: "warm-teacher",
      label: "😊 Warm Calm",
      style: "warm, gentle, encouraging, calm and crystal-clear teacher explaining patiently and naturally",
      neuralRate: 0.93,
      localRate: 0.9,
      neuralPitch: 1.0,
      localPitch: 1.02,
      pauseMs: 260,
      exclaimPauseMs: 300
    }
  };

  function getSavedURI() {
    try { return localStorage.getItem(PREF_KEY) || "studio:Leda"; } catch (_) { return "studio:Leda"; }
  }
  function setSavedURI(uri) {
    try {
      if (uri) localStorage.setItem(PREF_KEY, uri);
      else localStorage.setItem(PREF_KEY, "studio:Leda");
    } catch (_) {}
  }

  function getToneId() {
    try {
      const id = localStorage.getItem(TONE_KEY) || "bright-presenter";
      return TONE_PRESETS[id] ? id : "bright-presenter";
    } catch (_) { return "bright-presenter"; }
  }
  function setToneId(id) {
    const clean = TONE_PRESETS[id] ? id : "bright-presenter";
    try { localStorage.setItem(TONE_KEY, clean); } catch (_) {}
    return TONE_PRESETS[clean];
  }
  function getTonePreset(overrideId = "") {
    return TONE_PRESETS[overrideId] || TONE_PRESETS[getToneId()];
  }
  function listTonePresets() {
    return Object.values(TONE_PRESETS);
  }
  function listStudioVoices() {
    return [...STUDIO_VOICES];
  }

  function resolveStudioVoice(uri) {
    const raw = uri || getSavedURI();
    if (!raw || raw === "studio" || raw === "auto") return "Leda";
    if (raw.startsWith("studio:")) {
      const v = raw.slice(7);
      return STUDIO_VOICE_SET.has(v) ? v : "Leda";
    }
    return null; // user explicitly selected a browser voice
  }

  function isHighQualityVoice(v) {
    if (!v || !v.name) return false;
    return /Natural|Neural|Online|Enhanced|Premium|Wavenet|Studio|Google/i.test(v.name);
  }

  function scoreVoice(v, preferredLang = "en") {
    if (!v || !v.name) return -999;
    const name = v.name;
    const lang = String(v.lang || "").toLowerCase();
    const want = String(preferredLang || "en").slice(0, 2).toLowerCase();
    let score = 0;
    if (lang.startsWith(want)) score += 60;
    else if (/^en/.test(lang)) score += 45;
    else if (/^hi/.test(lang)) score += 25;
    else score -= 80;

    if (/^en-in/.test(lang)) score += 28;
    else if (/^en-gb/.test(lang)) score += 20;
    else if (/^en-us/.test(lang)) score += 18;
    else if (/^en-au/.test(lang)) score += 14;

    if (/Online\s*\(Natural\)/i.test(name)) score += 125;
    else if (/Neural|Wavenet|Studio|Premium|Enhanced/i.test(name)) score += 105;
    else if (/Natural/i.test(name)) score += 95;

    if (/Neerja/i.test(name)) score += 95;
    if (/\bAna\b/i.test(name)) score += 75;
    if (/Swara|Aria|Jenny|Ava|Emma|Sonia|Libby|Natasha|Michelle/i.test(name)) score += 52;
    else if (/Prabhat|Ryan|Andrew|Steffan/i.test(name)) score += 26;
    else if (/Google UK English Female/i.test(name)) score += 88;
    else if (/Google US English/i.test(name)) score += 74;
    else if (/Google हिन्दी|Google Hindi/i.test(name)) score += 62;
    else if (/Samantha|Karen|Moira|Tessa|Serena|Veena|Rishi/i.test(name)) score += 55;

    if (/espeak|festival|mbrola|compact|novelty|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|pipe organ|trinoids|whisper|zarvox/i.test(name)) score -= 260;
    if (/\b(David|Mark|George|Richard|Paul|Ravi|Heera)\b/i.test(name) && !/Online|Natural|Neural/i.test(name)) score -= 55;
    if (/\bDesktop\b/i.test(name) && !/Natural|Neural/i.test(name)) score -= 30;
    return score;
  }

  function listFriendlyVoices(preferredLang = "en") {
    const synth = window.speechSynthesis;
    if (!synth) return [];
    const all = synth.getVoices() || [];
    const filtered = all.filter(v => /^(en|hi)/i.test(v.lang || ""));
    const pool = filtered.length ? filtered : all;
    return [...pool].sort((a, b) => scoreVoice(b, preferredLang) - scoreVoice(a, preferredLang));
  }

  function pickVoice(preferredLang = "en", overrideURI = "") {
    const synth = window.speechSynthesis;
    if (!synth) return null;
    const all = synth.getVoices() || [];
    if (!all.length) return null;
    const uri = overrideURI || getSavedURI();
    if (uri && !uri.startsWith("studio:")) {
      const exact = all.find(v => v.voiceURI === uri);
      if (exact) return exact;
    }
    return listFriendlyVoices(preferredLang)[0] || all[0];
  }

  function prettyName(v) {
    if (!v) return "Studio Leda ★";
    return String(v.name || "Voice")
      .replace(/^Microsoft\s+/i, "")
      .replace(/\s*-\s*English.*$/i, "")
      .replace(/\s*\(Natural\)/i, " ★")
      .trim()
      .slice(0, 28);
  }

  function humanize(text) {
    return String(text || "")
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ")
      .replace(/[*_`#]+/g, "")
      .replace(/•/g, ", ")
      .replace(/\s*\|\s*/g, ". ")
      .replace(/\s*—\s*/g, ", ")
      .replace(/→/g, " leads to ")
      .replace(/↔/g, " pairs with ")
      .replace(/≈/g, " is about ")
      .replace(/≠/g, " is not equal to ")
      .replace(/≤/g, " is less than or equal to ")
      .replace(/≥/g, " is greater than or equal to ")
      .replace(/Δ/g, " delta ")
      .replace(/θ/g, " theta ")
      .replace(/λ/g, " lambda ")
      .replace(/π/g, " pi ")
      .replace(/√/g, " square root of ")
      .replace(/×/g, " times ")
      .replace(/∞/g, " infinity ")
      .replace(/₹\s*([\d,]+(?:\.\d+)?)/g, "$1 rupees ")
      .replace(/°C/g, " degrees Celsius")
      .replace(/°F/g, " degrees Fahrenheit")
      .replace(/\bkm\/h\b/gi, "kilometers per hour")
      .replace(/\bm\/s\b/gi, "meters per second")
      .replace(/\be\.g\.,?/gi, "for example,")
      .replace(/\bi\.e\.,?/gi, "that is,")
      .replace(/\bvs\.?/gi, "versus")
      .replace(/\betc\./gi, "and so on.")
      .replace(/\bapprox\./gi, "approximately")
      .replace(/\bNCERT\b/g, "N C E R T")
      .replace(/\bUPI\b/g, "U P I")
      .replace(/\bDNA\b/g, "D N A")
      .replace(/\bRNA\b/g, "R N A")
      .replace(/\bKAI-9\b/gi, "Kai Nine")
      .replace(/\.{2,}/g, ".")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function splitSentences(text) {
    const clean = humanize(text);
    if (!clean) return [];
    const chunks = clean.match(/[^.!?]+[.!?]*/g)?.map(s => s.trim()).filter(Boolean) || [clean];
    const out = [];
    for (const c of chunks) {
      if (c.length <= 145) {
        out.push(c);
      } else {
        const sub = c.split(/,\s+/).map(s => s.trim()).filter(Boolean);
        let buf = "";
        for (const s of sub) {
          if (buf && (buf.length + s.length) > 125) {
            out.push(buf + ",");
            buf = s;
          } else {
            buf = buf ? `${buf}, ${s}` : s;
          }
        }
        if (buf) out.push(buf);
      }
    }
    return out;
  }

  function stopAudioEl() {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.src = ""; } catch (_) {}
      activeAudio = null;
    }
    if (activeObjURL) {
      try { URL.revokeObjectURL(activeObjURL); } catch (_) {}
      activeObjURL = null;
    }
  }

  function cancel() {
    seq += 1;
    stopAudioEl();
    try { window.speechSynthesis?.cancel(); } catch (_) {}
  }

  async function hashKey(str) {
    if (window.crypto?.subtle && window.TextEncoder) {
      const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).slice(0, 10).map(b => b.toString(16).padStart(2, "0")).join("");
    }
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return (h >>> 0).toString(16);
  }

  async function fetchStudioBlob(text, voice, style) {
    const clean = humanize(text).slice(0, 620);
    if (!clean) return null;
    const rawKey = `${voice}|${style}|${clean}`;
    if (memCache.has(rawKey)) return memCache.get(rawKey);
    if (inFlight.has(rawKey)) return inFlight.get(rawKey);

    const job = (async () => {
      const cacheUrl = `https://atlas-tts-cache.local/${await hashKey(rawKey)}.wav`;
      try {
        if ("caches" in window) {
          const c = await caches.open(CACHE_NAME);
          const hit = await c.match(cacheUrl);
          if (hit) {
            const b = await hit.blob();
            if (b.size > 1000) { memCache.set(rawKey, b); return b; }
          }
        }
      } catch (_) {}

      const res = await fetch(TTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: clean, voice, style })
      });
      if (!res.ok) return null;
      const blob = await res.blob();
      if (!blob || blob.size < 1000) return null;

      memCache.set(rawKey, blob);
      if (memCache.size > 36) {
        const firstKey = memCache.keys().next().value;
        memCache.delete(firstKey);
      }
      try {
        if ("caches" in window) {
          const c = await caches.open(CACHE_NAME);
          await c.put(cacheUrl, new Response(blob, { headers: { "Content-Type": blob.type || "audio/wav" } }));
        }
      } catch (_) {}
      return blob;
    })().finally(() => {
      inFlight.delete(rawKey);
    });

    inFlight.set(rawKey, job);
    return job;
  }

  function preloadScene(rawText, opts = {}) {
    const studioVoice = resolveStudioVoice(opts.voiceURI);
    if (!studioVoice) return;
    const preset = getTonePreset(opts.toneId || "");
    const parts = splitSentences(rawText);
    const limit = Math.max(1, Math.min(opts.count || 2, parts.length));
    for (let i = 0; i < limit; i++) {
      fetchStudioBlob(parts[i], studioVoice, preset.style).catch(() => {});
    }
  }

  function waitForVoices(timeoutMs = 700) {
    const synth = window.speechSynthesis;
    if (!synth) return Promise.resolve([]);
    const now = synth.getVoices() || [];
    if (now.length) return Promise.resolve(now);
    return new Promise((resolve) => {
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(synth.getVoices() || []); } };
      const t = setTimeout(finish, timeoutMs);
      try { synth.addEventListener("voiceschanged", () => { clearTimeout(t); finish(); }, { once: true }); } catch (_) {}
    });
  }

  function applyBrowserTone(utterance, voice, userSpeed = 1.0, toneId = "") {
    const preset = getTonePreset(toneId);
    const highQ = isHighQualityVoice(voice);
    // CRITICAL CHROMIUM FIX: always match u.lang to voice.lang so Chrome never resets to the hoarse OS voice!
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || "en-US";
    }
    utterance.rate = Math.max(0.75, Math.min(1.38, Number(userSpeed || 1.0) * (highQ ? preset.neuralRate : preset.localRate)));
    utterance.pitch = highQ ? preset.neuralPitch : preset.localPitch;
    utterance.volume = 1.0;
    return preset;
  }

  function speakBrowserFallback(cleanText, opts, mySeq) {
    const synth = window.speechSynthesis;
    if (!synth) { opts.onEnd?.(); return; }
    waitForVoices(650).then(() => {
      if (mySeq !== seq) return;
      try {
        const voice = pickVoice(opts.lang || "en", opts.voiceURI || "");
        const u = new SpeechSynthesisUtterance(cleanText);
        if (!voice) u.lang = opts.lang || "en-IN";
        applyBrowserTone(u, voice, opts.rate || 1.0, opts.toneId || "");
        u.onboundary = (e) => { if (mySeq === seq) opts.onBoundary?.(e); };
        u.onend = () => { if (mySeq === seq) opts.onEnd?.(); };
        u.onerror = () => { if (mySeq === seq) opts.onEnd?.(); };
        synth.speak(u);
      } catch (_) {
        opts.onEnd?.();
      }
    });
  }

  async function speakText(text, opts = {}) {
    cancel();
    const mySeq = seq;
    const clean = humanize(text).slice(0, 620);
    if (!clean) { opts.onEnd?.(); return; }

    const studioVoice = resolveStudioVoice(opts.voiceURI);
    if (studioVoice) {
      try {
        const preset = getTonePreset(opts.toneId || "");
        const blob = await fetchStudioBlob(clean, studioVoice, preset.style);
        if (mySeq !== seq) return;
        if (blob) {
          stopAudioEl();
          const url = URL.createObjectURL(blob);
          activeObjURL = url;
          const a = new Audio(url);
          activeAudio = a;
          a.playbackRate = Math.max(0.7, Math.min(1.5, Number(opts.rate || 1.0)));
          a.onended = () => { if (mySeq === seq) { stopAudioEl(); opts.onEnd?.(); } };
          a.onerror = () => { if (mySeq === seq) { stopAudioEl(); speakBrowserFallback(clean, opts, mySeq); } };
          await a.play();
          return;
        }
      } catch (_) {}
    }

    if (mySeq === seq) speakBrowserFallback(clean, opts, mySeq);
  }

  function speakSequence(rawText, opts = {}) {
    const parts = splitSentences(rawText);
    if (!parts.length) {
      opts.onDone?.();
      return { parts, stop: () => {} };
    }
    cancel();
    const mySeq = seq;
    const preset = getTonePreset(opts.toneId || "");
    const studioVoice = resolveStudioVoice(opts.voiceURI);

    const runPart = async (i) => {
      if (mySeq !== seq) return;
      if (opts.shouldContinue && !opts.shouldContinue()) return;
      if (i >= parts.length) { opts.onBuffering?.(false, i); opts.onDone?.(); return; }

      const sentence = parts[i];
      // Lookahead prefetch of next 2 sentences in parallel (deduped via inFlight map!)
      if (studioVoice) {
        for (let k = 1; k <= 2; k++) {
          if (i + k < parts.length) fetchStudioBlob(parts[i + k], studioVoice, preset.style).catch(() => {});
        }
      }

      if (studioVoice) {
        const cacheCheckKey = `${studioVoice}|${preset.style}|${humanize(sentence).slice(0, 620)}`;
        const cachedNow = memCache.has(cacheCheckKey);
        if (!cachedNow) opts.onBuffering?.(true, i);
        try {
          const blob = await fetchStudioBlob(sentence, studioVoice, preset.style);
          if (mySeq !== seq) return;
          if (blob) {
            stopAudioEl();
            const url = URL.createObjectURL(blob);
            activeObjURL = url;
            const a = new Audio(url);
            activeAudio = a;
            a.playbackRate = Math.max(0.7, Math.min(1.5, Number(opts.rate || 1.0)));
            let started = false;
            const markStarted = () => {
              if (started || mySeq !== seq || activeAudio !== a) return;
              started = true;
              opts.onBuffering?.(false, i);
              // Fire visual transition at the EXACT millisecond audio plays!
              opts.onPartStart?.(i, sentence, parts.length, { name: `Studio ${studioVoice} ★` });
            };
            a.addEventListener("playing", markStarted, { once: true });
            a.addEventListener("timeupdate", () => {
              if (mySeq !== seq || activeAudio !== a) return;
              if (!started) markStarted();
              const frac = a.duration > 0 ? a.currentTime / a.duration : 0;
              opts.onBoundary?.(i, sentence, Math.floor(frac * sentence.length));
            });
            a.addEventListener("ended", () => {
              if (mySeq !== seq || activeAudio !== a) return;
              stopAudioEl();
              opts.onPartEnd?.(i, sentence);
              const gap = opts.pauseMs ?? (/[!?]$/.test(sentence.trim()) ? preset.exclaimPauseMs : preset.pauseMs);
              setTimeout(() => runPart(i + 1), gap);
            });
            a.addEventListener("error", () => {
              if (mySeq !== seq || activeAudio !== a) return;
              stopAudioEl();
              opts.onBuffering?.(false, i);
              runBrowserPart(i);
            });
            await a.play();
            markStarted();
            return;
          }
        } catch (_) {}
        opts.onBuffering?.(false, i);
      }

      if (mySeq === seq) runBrowserPart(i);
    };

    const runBrowserPart = (i) => {
      if (mySeq !== seq) return;
      if (opts.shouldContinue && !opts.shouldContinue()) return;
      const synth = window.speechSynthesis;
      if (!synth) { opts.onBuffering?.(false, i); opts.onDone?.(); return; }
      const sentence = parts[i];
      waitForVoices(500).then(() => {
        if (mySeq !== seq) return;
        try {
          const voice = pickVoice(opts.lang || "en", opts.voiceURI || "");
          const u = new SpeechSynthesisUtterance(sentence);
          if (!voice) u.lang = opts.lang || "en-IN";
          applyBrowserTone(u, voice, opts.rate || 1.0, opts.toneId || "");
          let started = false;
          const markStarted = () => {
            if (started || mySeq !== seq) return;
            started = true;
            opts.onBuffering?.(false, i);
            opts.onPartStart?.(i, sentence, parts.length, voice);
          };
          u.onstart = markStarted;
          u.onboundary = (e) => {
            if (mySeq !== seq) return;
            if (!started) markStarted();
            opts.onBoundary?.(i, sentence, e.charIndex || 0);
          };
          const gap = opts.pauseMs ?? (/[!?]$/.test(sentence.trim()) ? preset.exclaimPauseMs : preset.pauseMs);
          u.onend = () => {
            if (mySeq !== seq) return;
            opts.onPartEnd?.(i, sentence);
            setTimeout(() => runPart(i + 1), gap);
          };
          u.onerror = () => {
            if (mySeq !== seq) return;
            opts.onBuffering?.(false, i);
            setTimeout(() => runPart(i + 1), 130);
          };
          synth.speak(u);
        } catch (_) {
          opts.onBuffering?.(false, i);
          setTimeout(() => runPart(i + 1), 130);
        }
      });
    };

    runPart(0);
    return { parts, stop: cancel, tone: preset, studioVoice };
  }

  function setSpeed(speed) {
    if (activeAudio) {
      try { activeAudio.playbackRate = Math.max(0.7, Math.min(1.5, Number(speed || 1.0))); } catch (_) {}
    }
  }

  return {
    STUDIO_VOICES,
    TONE_PRESETS,
    getSavedURI,
    setSavedURI,
    getToneId,
    setToneId,
    getTonePreset,
    listTonePresets,
    listStudioVoices,
    resolveStudioVoice,
    isHighQualityVoice,
    scoreVoice,
    listFriendlyVoices,
    pickVoice,
    prettyName,
    humanize,
    splitSentences,
    cancel,
    setSpeed,
    preloadScene,
    speakText,
    speakSequence
  };
})();
