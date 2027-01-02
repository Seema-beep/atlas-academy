// Creates a real Razorpay Order server-side using Netlify Environment Variables:
//   RAZORPAY_KEY_ID     (public key, e.g. rzp_live_... or rzp_test_...)
//   RAZORPAY_KEY_SECRET (private secret — NEVER put in web/ HTML/JS!)

const CATALOG_PRICES_INR: Record<string, number> = {
  "winter-rs1-special": 1,
  "r49-ai-coding": 49,
  "r49-math-sprint": 49,
  "r49-science-lab": 49,
  "r49-english-comm": 49,
  "r49-abacus-anzan": 49,
  "r49-space-rockets": 49,
  "r49-startup-money": 49,
  "r49-memory-focus": 49,
  "sub-plus": 99,
  "sub-pro": 199,
  "sub-school": 499,
  "pro-fullstack-ai": 499,
  "pro-calc-ml": 399,
  "pro-physics-robotics": 599,
  "pro-quantum-ai": 299,
  "pro-data-python": 199,
  "pro-creator-brand": 149,
  "olympiad-pack-699": 699,
  "jee-models-2399": 2399,
  "neet-models-2399": 2399,
};

export default async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const keyId = Netlify.env.get("RAZORPAY_KEY_ID");
  const keySecret = Netlify.env.get("RAZORPAY_KEY_SECRET");
  if (!keyId || !keySecret) {
    return Response.json(
      { configured: false, error: "Razorpay env vars not configured yet." },
      { status: 503 }
    );
  }

  let body: { itemId?: string; course?: string; customerName?: string; customerEmail?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const itemId = String(body.itemId || "").trim();
  const serverAmountINR = CATALOG_PRICES_INR[itemId];
  if (!serverAmountINR) {
    return Response.json({ error: "Unknown course or subscription id." }, { status: 400 });
  }

  const authHeader = "Basic " + btoa(`${keyId}:${keySecret}`);
  const receipt = `aa_${itemId.slice(0, 12)}_${Date.now()}`;

  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: authHeader,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: serverAmountINR * 100, // paise
      currency: "INR",
      receipt,
      notes: {
        itemId,
        course: String(body.course || itemId).slice(0, 120),
        customerName: String(body.customerName || "").slice(0, 80),
        customerEmail: String(body.customerEmail || "").slice(0, 120),
      },
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    return Response.json({ error: data?.error?.description || "Order creation failed" }, { status: 502 });
  }

  return Response.json({
    configured: true,
    keyId,
    orderId: data.id,
    amount: data.amount,
    currency: data.currency,
    itemId,
  });
};
