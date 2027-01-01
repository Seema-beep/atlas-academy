// Razorpay Webhook endpoint — catches payment.captured / order.paid events
// even if the student closes the browser tab right after paying!
// Set RAZORPAY_WEBHOOK_SECRET in Netlify Environment Variables.
import { createHmac, timingSafeEqual } from "node:crypto";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const webhookSecret = Netlify.env.get("RAZORPAY_WEBHOOK_SECRET");
  if (!webhookSecret) {
    return Response.json({ ok: false, error: "Webhook secret not configured." }, { status: 503 });
  }

  const rawBody = await req.text();
  const sigHeader = req.headers.get("x-razorpay-signature") || "";
  if (!sigHeader) {
    return Response.json({ ok: false, error: "Missing x-razorpay-signature" }, { status: 400 });
  }

  const expected = createHmac("sha256", webhookSecret).update(rawBody).digest("hex");
  const expectedBuf = Buffer.from(expected, "utf8");
  const actualBuf = Buffer.from(sigHeader, "utf8");
  if (expectedBuf.length !== actualBuf.length || !timingSafeEqual(expectedBuf, actualBuf)) {
    return Response.json({ ok: false, error: "Invalid webhook signature" }, { status: 403 });
  }

  const event = JSON.parse(rawBody);
  const evType = String(event?.event || "");
  if (evType === "payment.captured" || evType === "order.paid") {
    const payment = event?.payload?.payment?.entity;
    console.log("Razorpay verified webhook:", {
      event: evType,
      paymentId: payment?.id,
      orderId: payment?.order_id,
      amountPaise: payment?.amount,
      email: payment?.email,
      notes: payment?.notes,
    });
  }

  return Response.json({ ok: true, received: evType });
};
