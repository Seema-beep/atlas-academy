/* =====================================================================
   ATLAS ACADEMY — Shared Human-Friendly Voice Engine (window.AtlasVoice)
   Fixes harsh/hoarse TTS by:
   1. Scoring & selecting warm Natural / Neural / Online / Google voices
      (filtering out robotic legacy desktop voices whenever better exist)
   2. Using steady, natural pitch (1.00 for Neural/Google, 1.01 fallback)
      — zero sentence-by-sentence pitch warping artifacts!
   3. Humanizing text (expands math symbols, abbreviations & strips emojis)
   4. Saving user's favorite voice globally across videos, AI Hub & KAI-9
   5. Firing real-time sentence/word boundary callbacks to drive 3D video
      demonstration changes in sync with Kaaji's voice!
   ===================================================================== */

window.AtlasVoice = (() => {
  const PREF_KEY = "atlas_kaaji_voice_uri_v1";
  let seq = 0;

  function getSavedURI() {
    try { return localStorage.getItem(PREF_KEY) || ""; } catch (_) { return ""; }
  }
  function setSavedURI(uri) {
    try {
      if (uri) localStorage.setItem(PREF_KEY, uri);
      else localStorage.removeItem(PREF_KEY);
    } catch (_) {}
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

    // Prefer warm, clear Indian / British / US English accents for Atlas Academy
    if (/^en-in/.test(lang)) score += 24;
    else if (/^en-gb/.test(lang)) score += 20;
    else if (/^en-us/.test(lang)) score += 18;
    else if (/^en-au/.test(lang)) score += 14;

    // HUGE boost for modern Neural / Natural / Online / Studio voices
    if (/Online\s*\(Natural\)/i.test(name)) score += 120;
    else if (/Neural|Wavenet|Studio|Premium|Enhanced/i.test(name)) score += 100;
    else if (/Natural/i.test(name)) score += 90;

    // Specific famously warm, friendly human-sounding voices across Edge, Chrome, Safari/macOS & Windows
    if (/Neerja|Aria|Jenny|Ava|Emma|Sonia|Libby|Natasha|Swara|Michelle|Ana/i.test(name)) score += 45;
    else if (/Andrew|Brian|Prabhat|Ryan|Guy|Madhur|Steffan|Christopher/i.test(name)) score += 32;
    else if (/Google UK English Female/i.test(name)) score += 78;
    else if (/Google US English/i.test(name)) score += 70;
    else if (/Google UK English Male/i.test(name)) score += 55;
    else if (/Google हिन्दी|Google Hindi/i.test(name)) score += 55;
    else if (/Samantha|Karen|Moira|Tessa|Serena|Veena|Rishi|Daniel/i.test(name)) score += 48;

    // Penalize hoarse / harsh / robotic legacy desktop voices so they are only last-resort fallbacks
    if (/espeak|festival|mbrola|compact|novelty|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|pipe organ|trinoids|whisper|zarvox/i.test(name)) score -= 250;
    if (/\b(David|Mark|George|Richard|Paul|Ravi|Heera)\b/i.test(name) && !/Online|Natural|Neural/i.test(name)) score -= 45;
    if (/\bDesktop\b/i.test(name) && !/Natural|Neural/i.test(name)) score -= 28;
    if (/Zira/i.test(name) && !/Online|Natural|Neural/i.test(name)) score -= 18;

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
      // Strip markdown & decorative emojis that confuse TTS
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ")
      .replace(/[*_`#]+/g, "")
      // Friendly math & punctuation phrasing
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
    // Break overly long sentences (> 145 chars) at commas so visual beats stay lively!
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
      const speed = Number(opts.rate || 1.0);
      // Warm, relaxed human rate — zero pitch warping!
      u.rate = Math.max(0.75, Math.min(1.35, speed * (isHighQualityVoice(voice) ? 0.96 : 0.93)));
      u.pitch = isHighQualityVoice(voice) ? 1.0 : 1.01;
      u.volume = 1.0;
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
    const speed = Number(opts.rate || 1.0);
    const highQ = isHighQualityVoice(voice);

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
        // Steady crystal-clear human pitch (no robotic pitch-shifting!)
        u.rate = Math.max(0.76, Math.min(1.36, speed * (highQ ? 0.96 : 0.93)));
        u.pitch = highQ ? 1.0 : 1.01;
        u.volume = 1.0;
        u.onboundary = (e) => {
          if (mySeq !== seq) return;
          opts.onBoundary?.(i, sentence, e.charIndex || 0);
        };
        u.onend = () => {
          if (mySeq !== seq) return;
          opts.onPartEnd?.(i, sentence);
          setTimeout(() => runPart(i + 1), opts.pauseMs ?? 210);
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
    return { parts, stop: cancel, voice };
  }

  function prettyName(v) {
    if (!v) return "Warm Auto Voice";
    return String(v.name || "Voice")
      .replace(/^Microsoft\s+/i, "")
      .replace(/\s*-\s*English.*$/i, "")
      .replace(/\s*\(Natural\)/i, " ★")
      .trim()
      .slice(0, 28);
  }

  return {
    getSavedURI,
    setSavedURI,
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
