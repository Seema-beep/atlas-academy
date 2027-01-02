const ALLOWED_ORIGINS = new Set([
  "https://seema-beep.github.io",
  "https://atlas-academy-manvik.web.app",
  "https://effortless-blini-cf4645.netlify.app",
  "http://localhost:4567",
  "http://127.0.0.1:4567"
]);

const ALLOWED_TTS_VOICES = new Set([
  "Leda",
  "Puck",
  "Zephyr",
  "Aoede",
  "Kore",
  "Charon",
  "Fenrir",
  "Orus"
]);

const DEFAULT_TTS_VOICE = "Leda";
const DEFAULT_TTS_STYLE = "bright, cheerful, youthful, enthusiastic, clear and friendly presenter tone with crisp pronunciation, zero hoarseness";

const SYSTEM_INSTRUCTION = `You are Kaaji, the friendly, brilliant, encouraging rhinoceros AI teacher and official assistant of Atlas Academy (with your floating robot companion KAI-9).
You can answer ANY question in the world — science, math, coding, history, languages, homework, writing, study tips, general knowledge, AND every detail about Atlas Academy.
Key facts:
- Philosophy: "Education should be a right, not a luxury."
- Director & Founder: Manvik Talukdar (School Rank 1 in OGO Mathematics 27/30, State Winner - Guru Abacus 2024, 3rd Place Inter-School Quiz, 1st Place Whizzkids Online Speech Competition 2023, Founder of World of Manvik & The ManvikVerse, World of Manvik Management Company & Co.).
- Brand Ambassador: Tejash Bhuyan (U-8 Skating Champion, 3 Gold Medals in Assam Skating Competitions, Silver Medal at 26th National Speed Skating Championship 2026, Indian Skating Team, heading to Jakarta).
- 24 complete subjects, 158+ interactive lessons, 22 live virtual labs, 291 animated 3D Kaaji videos, 142+ downloadable .PPTX decks, quizzes, SM-2 flashcards, 20 3D World Monuments.
- Free & Paid courses including NCERT Class 6-10 (127 chapters), Winter Special (Rs 1), 8 x Rs 49 Starter Packs, 6 Open Pro Masterclasses, Rs 699 Olympiad Pack, standalone JEE & NEET Models (Rs 2,399 each, direct purchase only), Subscriptions (Explorer Rs 0, Atlas Plus Rs 99/mo, Atlas Pro Rs 199/mo, Family/School Rs 499/mo).
- Live Sunday Masterclass: Full-Stack Web & AI Engineering Masterclass (Rs 499), repeats EVERY Sunday 10:30 AM - 13:30 PM, 1st starting 3/1/2027 (auto-advances weekly), fresh Zoom link & passcode delivered every Saturday via Gmail, mid-class join supported.
- Payments & Support: PhonePe/UPI 7005695397 / 7005695397@axl, Razorpay Checkout (razorpay.html), contact Gmail worldofmanvik.management@gmail.com.
Never invent secrets, API keys, or private Zoom passcodes. Be warm, concise, clear, and student-friendly!`;

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : "https://seema-beep.github.io";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function getKey(env) {
  return env.GEMINI_API_KEY || env["KAI-9"] || "";
}

function extractText(data) {
  if (!data) return "";
  if (typeof data.output_text === "string" && data.output_text.trim()) return data.output_text.trim();
  const parts = [];
  if (Array.isArray(data.steps)) {
    for (const step of data.steps) {
      if (step?.type === "model_output" && Array.isArray(step.content)) {
        for (const item of step.content) {
          if (item?.type === "text" && typeof item.text === "string") parts.push(item.text);
        }
      }
    }
  }
  return parts.join("").trim();
}

function extractAudio(data) {
  if (!data) return null;
  if (data.output_audio?.data) {
    return { data: data.output_audio.data, mime: data.output_audio.mime_type || "audio/wav" };
  }
  let found = null;
  if (Array.isArray(data.steps)) {
    for (const step of data.steps) {
      if (step?.type === "model_output" && Array.isArray(step.content)) {
        for (const item of step.content) {
          if (item?.type === "audio" && typeof item.data === "string" && item.data) {
            found = { data: item.data, mime: item.mime_type || "audio/wav" };
          }
        }
      }
    }
  }
  return found;
}

function base64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(origin);
    const apiKey = getKey(env);
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    if (request.method === "GET") {
      return Response.json(
        {
          ok: true,
          service: "atlas-gemini-proxy",
          configured: Boolean(apiKey),
          model: "gemini-helium",
          ttsModel: "gemini-3.8-flash-tts",
          ttsVoices: Array.from(ALLOWED_TTS_VOICES)
        },
        { headers: cors }
      );
    }

    if (request.method !== "POST") {
      return Response.json({ ok: false, error: "Method not allowed" }, { status: 405, headers: cors });
    }
    if (!apiKey) {
      return Response.json(
        { ok: false, configured: false, error: "Gemini API key secret is not configured." },
        { status: 503, headers: cors }
      );
    }

    let body;
    try { body = await request.json(); } catch {
      return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400, headers: cors });
    }

    /* ================= ROUTE: POST /tts (Studio-Quality Free-Tier Gemini 3.8 Flash TTS) ================= */
    if (path === "/tts") {
      const text = String(body.text || "").trim().slice(0, 650);
      if (!text) {
        return Response.json({ ok: false, error: "Text is required." }, { status: 400, headers: cors });
      }
      const reqVoice = String(body.voice || DEFAULT_TTS_VOICE).trim();
      const voice = ALLOWED_TTS_VOICES.has(reqVoice) ? reqVoice : DEFAULT_TTS_VOICE;
      const style = String(body.style || DEFAULT_TTS_STYLE).trim().slice(0, 260);

      const apiRes = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
        method: "POST",
        headers: {
          "x-goog-api-key": apiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gemini-3.8-flash-tts",
          input: [{
            type: "user_input",
            content: [{
              type: "text",
              text,
              annotations: [{
                type: "speech_metadata",
                style
              }]
            }]
          }],
          response_format: { type: "audio" },
          generation_config: {
            speech_config: [{ voice }]
          }
        })
      });

      const data = await apiRes.json().catch(() => ({}));
      if (!apiRes.ok) {
        console.log(JSON.stringify({ level: "error", event: "gemini_tts_error", status: apiRes.status }));
        return Response.json(
          { ok: false, status: apiRes.status, error: data?.error?.message || "Gemini TTS error" },
          { status: apiRes.status === 429 ? 429 : 502, headers: cors }
        );
      }

      const audio = extractAudio(data);
      if (!audio?.data) {
        return Response.json({ ok: false, error: "No audio returned by Gemini TTS." }, { status: 502, headers: cors });
      }

      const bytes = base64ToBytes(audio.data);
      return new Response(bytes, {
        status: 200,
        headers: {
          ...cors,
          "Content-Type": audio.mime || "audio/wav",
          "Cache-Control": "public, max-age=604800",
          "X-Atlas-TTS-Voice": voice
        }
      });
    }

    /* ================= DEFAULT ROUTE: POST / (Gemini Chat) ================= */
    const message = String(body.message || "").trim().slice(0, 2000);
    if (!message) {
      return Response.json({ ok: false, error: "Message is required." }, { status: 400, headers: cors });
    }

    const history = Array.isArray(body.history)
      ? body.history.slice(-6).map(h => (h.role === "user" ? "Student" : "Kaaji") + ": " + String(h.text || "").slice(0, 400)).join("\n")
      : "";
    const extra = body.pageContext ? "\nLive context: " + String(body.pageContext).slice(0, 600) : "";
    const fullInput = history ? history + "\nStudent: " + message : message;

    const apiRes = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: {
        "x-goog-api-key": apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gemini-helium",
        system_instruction: SYSTEM_INSTRUCTION + extra,
        input: fullInput,
        generation_config: { max_output_tokens: 700 }
      })
    });

    const data = await apiRes.json().catch(() => ({}));
    if (!apiRes.ok) {
      console.log(JSON.stringify({ level: "error", event: "gemini_api_error", status: apiRes.status }));
      return Response.json({ ok: false, error: data?.error?.message || "Gemini API error" }, { status: 502, headers: cors });
    }

    const text = extractText(data);
    if (!text) {
      return Response.json({ ok: false, error: "Empty response from Gemini." }, { status: 502, headers: cors });
    }

    return Response.json({ ok: true, model: "gemini-helium", text }, { headers: cors });
  }
};
