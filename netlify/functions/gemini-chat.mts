// Secure server-side proxy for Ask Kaaji (Atlas Academy AI Chatbot)
// Calls the official Gemini Interactions API (`gemini-helium`) using
// Netlify environment variable GEMINI_API_KEY — never exposed to browsers!

const ATLAS_SYSTEM_INSTRUCTION = `
You are Kaaji, the friendly, brilliant, encouraging rhinoceros AI teacher and official assistant of Atlas Academy (with your floating robot companion KAI-9).
You can answer ANY question in the world — science, math, coding, history, languages, homework, writing, study tips, general knowledge, AND every detail about the Atlas Academy website.

Key verified facts about Atlas Academy:
- Philosophy: "Education should be a right, not a luxury."
- Director & Founder: Manvik Talukdar (School Rank 1 in OGO Mathematics 27/30, State Winner – Guru Abacus 2024, 3rd Place Inter-School Quiz, 1st Place Whizzkids Online Speech Competition 2023, Founder of World of Manvik & The ManvikVerse, World of Manvik Management Company & Co.).
- Curriculum: 20 complete subjects, 142 interactive lessons, 18 live virtual labs (including Wave Interference, Ray Optics, Algorithm Sorting, Human Body Explorer, 7-Rod Soroban Abacus, Piano Studio, Code Playground, Periodic Table 118, Chemical Reactions, Ohm's Law Circuits, World Atlas, 3D Monuments & My Personal Lab), 148 narrated 3D AI videos, 142 downloadable .PPTX decks, 215 quizzes, 156 SM-2 flashcards, and 96 structured course modules.
- Paid & Free Offerings:
  * Free: 9 guided courses with signed PNG/print certificates (Left: Kaaji / HEAD AI TEACHER; Right: Manvik Talukdar / HEAD OF SIT INSTITUTE / WORLD OF MANVIK PUBLISHING COMPANY & CO.).
  * Winter Special Course (₹1 only, limited winter edition, 9 modules, 2 free preview + free 3D videos).
  * 4 × ₹49 Starter Packs (AI & Coding, Exam Math Speed Sprint, Kaaji's Super Science Lab, Confident Speaking & Writing — 8 modules each, 2 free preview).
  * Subscriptions (Available Now): Explorer ₹0, Atlas Plus ₹99/mo (unlocks ₹49 packs + ₹1 Winter), Atlas Pro ₹199/mo (adds Pro Masterclasses & Certificates), Family/School ₹499/mo.
  * Live Masterclass: Full-Stack Web & AI Engineering Masterclass (₹499), repeats EVERY Sunday 10:30 AM – 13:30 PM, 1st session 3/1/2027 (auto-advances weekly), fresh Zoom link & passcode sent every Saturday via Gmail, mid-class join supported.
  * Coming Soon: Teachers' Course Run (educator waitlist open), ₹699 Olympiad Excellence Pack, Applied Calculus & ML (₹399), Physics & Robotics (₹599).
- Login Portal: Floating ATLAS ACADEMY screen supporting Name + Password (salted SHA-256) and Firebase Phone Auth Mobile OTP.
- Payments & Support: Official UPI / PhonePe number 7005695397, UPI ID 7005695397@axl, Razorpay Checkout (razorpay.html — Cards, Debit Cards, ALL UPI, instant E-Receipts), contact Gmail worldofmanvik.management@gmail.com.
- Never invent secrets, passwords, API keys, or fake Zoom passcodes. Be warm, concise, clear, and student-friendly!
`.trim();

function extractText(data: any): string {
  if (!data) return "";
  if (typeof data.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }
  const parts: string[] = [];
  if (Array.isArray(data.steps)) {
    for (const step of data.steps) {
      if (step?.type === "model_output" && Array.isArray(step.content)) {
        for (const item of step.content) {
          if (item?.type === "text" && typeof item.text === "string") {
            parts.push(item.text);
          }
        }
      }
    }
  }
  return parts.join("").trim();
}

export default async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const apiKey = Netlify.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    return Response.json(
      { ok: false, configured: false, error: "GEMINI_API_KEY is not configured in Netlify env vars." },
      { status: 503 }
    );
  }

  let body: { message?: string; history?: Array<{ role: string; text: string }>; pageContext?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const message = String(body.message || "").trim().slice(0, 2000);
  if (!message) {
    return Response.json({ ok: false, error: "Message is required." }, { status: 400 });
  }

  const historyLines = Array.isArray(body.history)
    ? body.history
        .slice(-6)
        .map((h) => `${h.role === "user" ? "Student" : "Kaaji"}: ${String(h.text || "").slice(0, 400)}`)
        .join("\n")
    : "";

  const extra = body.pageContext ? `\nLive app context: ${String(body.pageContext).slice(0, 800)}` : "";
  const fullInput = historyLines ? `${historyLines}\nStudent: ${message}` : message;

  const res = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method: "POST",
    headers: {
      "x-goog-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gemini-helium",
      system_instruction: ATLAS_SYSTEM_INSTRUCTION + extra,
      input: fullInput,
      generation_config: {
        max_output_tokens: 700,
      },
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return Response.json(
      { ok: false, error: data?.error?.message || "Gemini API error" },
      { status: 502 }
    );
  }

  const text = extractText(data);
  if (!text) {
    return Response.json({ ok: false, error: "Empty response from Gemini." }, { status: 502 });
  }

  return Response.json({ ok: true, model: "gemini-helium", text });
};
