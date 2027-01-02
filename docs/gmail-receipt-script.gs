/**
 * Atlas Academy — Automatic E-Receipt Mailer (Google Apps Script)
 * Deploy this under worldofmanvik.management@gmail.com so EVERY E-Receipt
 * is sent authentically FROM worldofmanvik.management@gmail.com (100% free,
 * up to 100 emails/day on personal Gmail, passes SPF/DKIM cleanly!).
 *
 * 60-Second Setup:
 * 1. Sign into Google as worldofmanvik.management@gmail.com
 * 2. Open https://script.google.com/ -> New Project
 * 3. Paste this entire file and click Save
 * 4. Click Deploy -> New deployment -> Web app
 *    - Execute as: Me (worldofmanvik.management@gmail.com)
 *    - Who has access: Anyone
 * 5. Copy the Web App URL (ends with /exec)
 * 6. Add it as a Secret named GMAIL_SCRIPT_URL inside your Cloudflare Worker:
 *    https://dash.cloudflare.com/a0c0fcaf0c4038a40bc3b6bafb826138/workers/services/view/atlas-receipt-mailer/production/settings
 */

// Optional shared secret (must match WORKER_MAIL_SECRET in Cloudflare if set)
const SHARED_SECRET = "";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    if (SHARED_SECRET && data.secret !== SHARED_SECRET) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "Unauthorized" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const to = String(data.to || "").trim();
    if (!to || to.indexOf("@") === -1) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "Valid recipient email required" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const subject = String(data.subject || "Official E-Receipt — Atlas Academy");
    const htmlBody = String(data.html || "<p>Thank you for your payment to Atlas Academy!</p>");
    const plainBody = String(data.text || "Thank you for your payment to Atlas Academy!");
    const adminCopy = "worldofmanvik.management@gmail.com";

    MailApp.sendEmail({
      to: to,
      bcc: to.toLowerCase() === adminCopy ? undefined : adminCopy,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
      name: "Atlas Academy — World of Manvik"
    });

    return ContentService.createTextOutput(JSON.stringify({ ok: true, sentTo: to, from: adminCopy }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
