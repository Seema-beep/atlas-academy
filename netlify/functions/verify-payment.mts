// Verifies Razorpay Checkout's cryptographic HMAC-SHA256 signature server-side
// so access & E-Receipts are ONLY granted after real verified payment!
import { createHmac, timingSafeEqual } from "node:crypto";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const keySecret = Netlify.env.get("RAZORPAY_KEY_SECRET");
  if (!keySecret) {
    return Response.json({ verified: false, error: "Server key not configured." }, { status: 503 });
  }

  let body: {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
    itemId?: string;
    itemTitle?: string;
    itemType?: string;
    amountINR?: number;
  };
  try {
    body = await req.json();
  } catch {
    return Response.json({ verified: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const orderId = String(body.razorpay_order_id || "");
  const paymentId = String(body.razorpay_payment_id || "");
  const signature = String(body.razorpay_signature || "");
  if (!orderId || !paymentId || !signature) {
    return Response.json({ verified: false, error: "Missing Razorpay payment fields." }, { status: 400 });
  }

  const expectedHex = createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  const expectedBuf = Buffer.from(expectedHex, "utf8");
  const actualBuf = Buffer.from(signature, "utf8");
  const valid =
    expectedBuf.length === actualBuf.length &&
    timingSafeEqual(expectedBuf, actualBuf);

  if (!valid) {
    return Response.json({ verified: false, error: "Signature mismatch — payment rejected." }, { status: 403 });
  }

  const d = new Date();
  const ymd = `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}`;
  const receiptNo = `AA-VER-${ymd}-${paymentId.slice(-6).toUpperCase()}`;

  return Response.json({
    verified: true,
    orderId,
    paymentId,
    receiptNo,
    verifiedAt: d.toISOString(),
    itemId: body.itemId || "",
    itemTitle: body.itemTitle || "",
    itemType: body.itemType === "sub" ? "sub" : "course",
    status: "VERIFIED & GRANTED",
  });
};
