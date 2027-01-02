/* =====================================================================
   ATLAS ACADEMY — Shared Human-Friendly Voice Engine (window.AtlasVoice)
   Includes Kaaji's Extracted Tone Profile ("bright-presenter"), tuned
   from Manvik's uploaded speaking sample (5.7s OGG, ~115-125 WPM,
   bright/cheerful/youthful/clear presenter cadence — zero hoarseness!):
   1. Ranks & picks bright, clear Natural / Neural / Google voices
      (heavily penalizing deep, flat, or hoarse legacy voices)
   2. Uses clean steady pitch per tone preset (zero sentence-by-sentence
      pitch-warping artifacts!)
   3. Humanizes text (expands math symbols, units, ₹49 & strips emojis)
   4. Saves both chosen voice AND tone preset globally across the app
   5. Fires real-time sentence/word boundary callbacks to drive 3D video
      demonstration changes in sync with Kaaji's voice!
   ===================================================================== */

window.AtlasVoice = (() => {
  const PREF_KEY = "atlas_kaaji_voice_uri_v1";
  const TONE_KEY = "atlas_kaaji_tone_v1";
  let seq = 0;

  // Extracted from user's uploaded speaking sample:
  // ~5.70s clip, crisp articulation, cheerful rising greeting, clear confident energy
  const TONE_PRESETS = {
    "bright-presenter": {
      id: "bright-presenter",
      label: "✨ Bright Presenter (Kaaji Default)",
      desc: "Cheerful, energetic, clear & youthful — modeled on Manvik's presenter tone.",
      neuralRate: 0.99,
      localRate: 0.96,
      neuralPitch: 1.05,
      localPitch: 1.12,
      pauseMs: 220,
      exclaimPauseMs: 280
    },
    "warm-teacher": {
      id: "warm-teacher",
      label: "😊 Warm & Calm Teacher",
      desc: "Gentle, steady, relaxed pace ideal for deep study & revision.",
      neuralRate: 0.93,
      localRate: 0.90,
      neuralPitch: 1.0,
      localPitch: 1.02,
      pauseMs: 260,
      exclaimPauseMs: 300
    },
    "energetic-young": {
      id: "energetic-young",
      label: "⚡ High-Energy Youthful",
      desc: "Extra bright, lively & upbeat for fun intros and quick recaps.",
      neuralRate: 1.03,
      localRate: 1.00,
      neuralPitch: 1.10,
      localPitch: 1.18,
      pauseMs: 190,
      exclaimPauseMs: 240
    }
  };

  function getSavedURI() {
    try { return localStorage.getItem(PREF_KEY) || ""; } catch (_) { return ""; }
  }
  function setSavedURI(uri) {
    try {
      if (uri) localStorage.setItem(PREF_KEY, uri);
      else localStorage.removeItem(PREF_KEY);
    } catch (_) {}
  }

  function getToneId() {
    try {
      const id = localStorage.getItem(TONE_KEY) || "bright-presenter";
      return TONE_PRESETS[id] ? id : "bright-presenter";
    } catch (_) {
      return "bright-presenter";
    }
  }
  function setToneId(id) {
    const clean = TONE_PRESETS[id] ? id : "bright-presenter";
    try { localStorage.setItem(TONE_KEY, clean); } catch (_) {}
    return TONE_PRESETS[clean];
  }
  function getTonePreset(overrideId = "") {
    const id = overrideId && TONE_PRESETS[overrideId] ? overrideId : getToneId();
    return TONE_PRESETS[id];
  }
  function listTonePresets() {
    return Object.values(TONE_PRESETS);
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

    // Language match
    if (lang.startsWith(want)) score += 60;
    else if (/^en/.test(lang)) score += 45;
    else if (/^hi/.test(lang)) score += 25;
    else score -= 80;

    // Indian English first (matches natural Atlas Academy cadence), then clear UK/US/AU
    if (/^en-in/.test(lang)) score += 28;
    else if (/^en-gb/.test(lang)) score += 20;
    else if (/^en-us/.test(lang)) score += 18;
    else if (/^en-au/.test(lang)) score += 14;

    // Huge boost for modern Neural / Natural / Online / Studio voices
    if (/Online\s*\(Natural\)/i.test(name)) score += 125;
    else if (/Neural|Wavenet|Studio|Premium|Enhanced/i.test(name)) score += 105;
    else if (/Natural/i.test(name)) score += 95;

    // Tone-matched boost: bright, cheerful, youthful, clear (NOT deep/hoarse!)
    if (/\bAna\b/i.test(name)) score += 55; // Microsoft Ana — bright youthful presenter!
    if (/Neerja|Swara|Aria|Jenny|Ava|Emma|Sonia|Libby|Natasha|Michelle/i.test(name)) score += 48;
    else if (/Prabhat|Ryan|Andrew|Steffan/i.test(name)) score += 26;
    else if (/Google UK English Female/i.test(name)) score += 82;
    else if (/Google US English/i.test(name)) score += 74;
    else if (/Google हिन्दी|Google Hindi/i.test(name)) score += 55;
    else if (/Google UK English Male/i.test(name)) score += 44;
    else if (/Samantha|Karen|Moira|Tessa|Serena|Veena|Rishi/i.test(name)) score += 50;

    // Penalize deep / heavy / hoarse / legacy robotic voices so they're last resort
    if (/espeak|festival|mbrola|compact|novelty|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|pipe organ|trinoids|whisper|zarvox/i.test(name)) score -= 260;
    if (/\b(David|Mark|George|Richard|Paul|Ravi|Heera|Guy|Brian|Christopher)\b/i.test(name) && !/Online|Natural|Neural/i.test(name)) score -= 55;
    if (/\b(Guy|Brian|Christopher)\b/i.test(name)) score -= 18; // slightly deeper narrator tone
    if (/\bDesktop\b/i.test(name) && !/Natural|Neural/i.test(name)) score -= 30;
    if (/Zira/i.test(name) && !/Online|Natural|Neural/i.test(name)) score -= 16;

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
    if (uri) {
      const exact = all.find(v => v.voiceURI === uri);
      if (exact) return exact;
    }
    const ranked = listFriendlyVoices(preferredLang);
    return ranked[0] || all[0];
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

  function cancel() {
    seq += 1;
    try { window.speechSynthesis?.cancel(); } catch (_) {}
  }

  function applyToneParams(utterance, voice, userSpeed = 1.0, toneId = "") {
    const preset = getTonePreset(toneId);
    const highQ = isHighQualityVoice(voice);
    const baseRate = highQ ? preset.neuralRate : preset.localRate;
    utterance.rate = Math.max(0.75, Math.min(1.38, Number(userSpeed || 1.0) * baseRate));
    utterance.pitch = highQ ? preset.neuralPitch : preset.localPitch;
    utterance.volume = 1.0;
    return preset;
  }

  function speakText(text, opts = {}) {
    const synth = window.speechSynthesis;
    if (!synth) { opts.onEnd?.(); return; }
    cancel();
    const mySeq = seq;
    const clean = humanize(text).slice(0, 750);
    if (!clean) { opts.onEnd?.(); return; }
    try {
      const voice = pickVoice(opts.lang || "en", opts.voiceURI || "");
      const u = new SpeechSynthesisUtterance(clean);
      if (voice) u.voice = voice;
      u.lang = opts.lang || voice?.lang || "en-IN";
      applyToneParams(u, voice, opts.rate || 1.0, opts.toneId || "");
      u.onboundary = (e) => {
        if (mySeq !== seq) return;
        opts.onBoundary?.(e);
      };
      u.onend = () => {
        if (mySeq !== seq) return;
        opts.onEnd?.();
      };
      u.onerror = () => {
        if (mySeq !== seq) return;
        opts.onEnd?.();
      };
      synth.speak(u);
    } catch (_) {
      opts.onEnd?.();
    }
  }

  function speakSequence(rawText, opts = {}) {
    const synth = window.speechSynthesis;
    const parts = splitSentences(rawText);
    if (!synth || !parts.length) {
      opts.onDone?.();
      return { parts, stop: () => {} };
    }
    cancel();
    const mySeq = seq;
    const voice = pickVoice(opts.lang || "en", opts.voiceURI || "");
    const preset = getTonePreset(opts.toneId || "");

    const runPart = (i) => {
      if (mySeq !== seq) return;
      if (opts.shouldContinue && !opts.shouldContinue()) return;
      if (i >= parts.length) {
        opts.onDone?.();
        return;
      }
      const sentence = parts[i];
      opts.onPartStart?.(i, sentence, parts.length, voice);
      try {
        const u = new SpeechSynthesisUtterance(sentence);
        if (voice) u.voice = voice;
        u.lang = opts.lang || voice?.lang || "en-IN";
        applyToneParams(u, voice, opts.rate || 1.0, opts.toneId || "");
        u.onboundary = (e) => {
          if (mySeq !== seq) return;
          opts.onBoundary?.(i, sentence, e.charIndex || 0);
        };
        const isExclaim = /[!?]$/.test(sentence.trim());
        const gap = opts.pauseMs ?? (isExclaim ? preset.exclaimPauseMs : preset.pauseMs);
        u.onend = () => {
          if (mySeq !== seq) return;
          opts.onPartEnd?.(i, sentence);
          setTimeout(() => runPart(i + 1), gap);
        };
        u.onerror = () => {
          if (mySeq !== seq) return;
          setTimeout(() => runPart(i + 1), 130);
        };
        synth.speak(u);
      } catch (_) {
        setTimeout(() => runPart(i + 1), 130);
      }
    };

    runPart(0);
    return { parts, stop: cancel, voice, tone: preset };
  }

  function prettyName(v) {
    if (!v) return "Bright Auto Voice";
    return String(v.name || "Voice")
      .replace(/^Microsoft\s+/i, "")
      .replace(/\s*-\s*English.*$/i, "")
      .replace(/\s*\(Natural\)/i, " ★")
      .trim()
      .slice(0, 28);
  }

  return {
    TONE_PRESETS,
    getSavedURI,
    setSavedURI,
    getToneId,
    setToneId,
    getTonePreset,
    listTonePresets,
    isHighQualityVoice,
    scoreVoice,
    listFriendlyVoices,
    pickVoice,
    prettyName,
    humanize,
    splitSentences,
    cancel,
    speakText,
    speakSequence
  };
})();
