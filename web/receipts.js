/* =====================================================================
   ATLAS ACADEMY — Entitlements (Auto-Access) & Official E-Receipt Engine
   Shared cleanly between index.html and razorpay.html via localStorage!
   ===================================================================== */

(() => {
  const ENT_PREFIX = "atlas_academy_entitlements_v2__";
  const REC_PREFIX = "atlas_academy_receipts_v2__";
  const SESSION_KEY = "atlas_academy_session_v1";
  const REV_KEY = "atlas_academy_reviews_v1";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // Strictly scope entitlements & receipts to the CURRENT logged-in account!
  // Signed-out / guest gets "guest" scope — NEVER sees another account's purchases!
  function currentScopeKey() {
    try {
      const sess = window.AtlasAuth?.getSession?.()
        || JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      const rawId = sess && (sess.id || sess.name);
      if (rawId) {
        const clean = String(rawId).trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "_").slice(0, 64);
        if (clean) return `user_${clean}`;
      }
    } catch (_) {}
    return "guest";
  }

  function entKey() { return ENT_PREFIX + currentScopeKey(); }
  function recKey() { return REC_PREFIX + currentScopeKey(); }

  function loadEnt() {
    try {
      const r = JSON.parse(localStorage.getItem(entKey()) || "null");
      if (r && typeof r === "object") {
        return {
          courses: Array.isArray(r.courses) ? r.courses : [],
          activeSub: r.activeSub || "sub-free",
          subHistory: Array.isArray(r.subHistory) ? r.subHistory : []
        };
      }
    } catch (_) {}
    return { courses: [], activeSub: "sub-free", subHistory: [] };
  }
  function saveEnt(e) {
    try { localStorage.setItem(entKey(), JSON.stringify(e)); } catch (_) {}
  }

  function loadReceipts() {
    try {
      const list = JSON.parse(localStorage.getItem(recKey()) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (_) { return []; }
  }
  function saveReceipts(list) {
    try { localStorage.setItem(recKey(), JSON.stringify(list)); } catch (_) {}
  }

  function loadReviews() {
    try { return JSON.parse(localStorage.getItem(REV_KEY) || "[]"); } catch (_) { return []; }
  }
  function saveReviews(list) {
    try { localStorage.setItem(REV_KEY, JSON.stringify(list)); } catch (_) {}
  }

  function makeReceiptNo() {
    const d = new Date();
    const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    return `AA-REC-${ymd}-${rand}`;
  }

  const STARTER_COURSE_IDS = [
    "winter-rs1-special",
    "r49-ai-coding",
    "r49-math-sprint",
    "r49-science-lab",
    "r49-english-comm",
    "r49-abacus-anzan",
    "r49-space-rockets",
    "r49-startup-money",
    "r49-memory-focus"
  ];
  const PRO_COURSE_IDS = [
    "pro-fullstack-ai",
    "pro-calc-ml",
    "pro-physics-robotics",
    "pro-quantum-ai",
    "pro-data-python",
    "pro-creator-brand",
    "olympiad-pack-699"
  ];

  function grantAccess({ itemId, itemTitle, itemType = "course", amountINR = 0, paymentId = "", method = "Razorpay", customerName = "", customerEmail = "", status = "PAID & GRANTED" }) {
    const ent = loadEnt();
    if (itemType === "sub") {
      ent.activeSub = itemId;
      if (!ent.subHistory.includes(itemId)) ent.subHistory.push(itemId);
      // Higher tiers unlock all ₹49 + Winter courses automatically!
      if (["sub-plus", "sub-pro", "sub-school"].includes(itemId)) {
        STARTER_COURSE_IDS.forEach(cid => {
          if (!ent.courses.includes(cid)) ent.courses.push(cid);
        });
      }
      if (["sub-pro", "sub-school"].includes(itemId)) {
        PRO_COURSE_IDS.forEach(cid => {
          if (!ent.courses.includes(cid)) ent.courses.push(cid);
        });
      }
    } else if (itemId && !ent.courses.includes(itemId)) {
      ent.courses.push(itemId);
    }
    saveEnt(ent);

    const receipt = {
      receiptNo: makeReceiptNo(),
      date: new Date().toLocaleString(),
      timestamp: Date.now(),
      customerName: customerName || "Atlas Academy Student",
      customerEmail: customerEmail || "",
      itemId,
      itemTitle,
      itemType,
      amountINR: Number(amountINR) || 0,
      paymentId: paymentId || "VERIFIED-LOCAL",
      method,
      status,
      org: "World of Manvik Management Company & Co.",
      supportEmail: window.ATLAS_CONFIG?.contactEmail || "worldofmanvik.management@gmail.com"
    };
    const recs = loadReceipts();
    recs.unshift(receipt);
    saveReceipts(recs);
    return receipt;
  }

  function savePendingReceipt({ itemId, itemTitle, itemType = "course", amountINR = 0, paymentId = "", method = "UPI (7005695397@axl)", customerName = "", customerEmail = "" }) {
    const receipt = {
      receiptNo: makeReceiptNo(),
      date: new Date().toLocaleString(),
      timestamp: Date.now(),
      customerName: customerName || "Atlas Academy Student",
      customerEmail: customerEmail || "",
      itemId,
      itemTitle,
      itemType,
      amountINR: Number(amountINR) || 0,
      paymentId: paymentId || "PENDING-UTR",
      method,
      status: "PENDING VERIFICATION",
      org: "World of Manvik Management Company & Co.",
      supportEmail: window.ATLAS_CONFIG?.contactEmail || "worldofmanvik.management@gmail.com"
    };
    const recs = loadReceipts();
    recs.unshift(receipt);
    saveReceipts(recs);
    return receipt;
  }

  const DIRECT_ONLY_IDS = ["jee-models-2399", "neet-models-2399"];

  function hasDirectPurchase(itemId) {
    if (!itemId) return false;
    const ent = loadEnt();
    return ent.courses.includes(itemId);
  }

  function hasAccess(itemId) {
    if (!itemId) return false;
    // Direct-only standalone paid apps (e.g. JEE Models ₹2,399) cannot be unlocked via subscriptions or external bypass!
    if (DIRECT_ONLY_IDS.includes(itemId)) return hasDirectPurchase(itemId);
    const ent = loadEnt();
    if (itemId === "sub-free") return true;
    if (ent.activeSub === itemId) return true;
    if (ent.courses.includes(itemId)) return true;
    // Active paid subscriptions automatically unlock all starter packs!
    if (["sub-plus", "sub-pro", "sub-school"].includes(ent.activeSub) && STARTER_COURSE_IDS.includes(itemId)) {
      return true;
    }
    if (["sub-pro", "sub-school"].includes(ent.activeSub) && PRO_COURSE_IDS.includes(itemId)) {
      return true;
    }
    return false;
  }

  function drawReceiptCanvas(rec) {
    const c = document.createElement("canvas");
    c.width = 1100; c.height = 720;
    const ctx = c.getContext("2d");

    // Clean executive dark-navy header + crisp white receipt sheet
    ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, 0, 1100, 720);
    const hdr = ctx.createLinearGradient(0, 0, 1100, 165);
    hdr.addColorStop(0, "#0b1020"); hdr.addColorStop(0.6, "#1e1b4b"); hdr.addColorStop(1, "#0c4a6e");
    ctx.fillStyle = hdr; ctx.fillRect(0, 0, 1100, 165);

    ctx.fillStyle = "#fde047"; ctx.font = "900 18px 'Segoe UI', sans-serif";
    ctx.fillText("OFFICIAL E-RECEIPT  •  ATLAS ACADEMY", 60, 62);
    ctx.fillStyle = "#ffffff"; ctx.font = "900 40px 'Segoe UI', sans-serif";
    ctx.fillText(rec.status || "PAID & GRANTED", 60, 118);

    ctx.textAlign = "right";
    ctx.fillStyle = "#67e8f9"; ctx.font = "700 18px monospace";
    ctx.fillText(rec.receiptNo, 1040, 66);
    ctx.fillStyle = "#cbd5e1"; ctx.font = "600 16px 'Segoe UI', sans-serif";
    ctx.fillText(rec.date, 1040, 98);
    ctx.fillStyle = "#fde047"; ctx.font = "800 32px 'Segoe UI', sans-serif";
    ctx.fillText(`₹${rec.amountINR}`, 1040, 140);
    ctx.textAlign = "left";

    // Body lines
    const rows = [
      ["Customer Name", rec.customerName],
      ["Course / Plan", rec.itemTitle],
      ["Access Type", rec.itemType === "sub" ? "Subscription Plan (Active)" : "Course Unlock (Lifetime)"],
      ["Amount Paid", `₹${rec.amountINR} INR`],
      ["Payment Method", rec.method],
      ["Payment / UTR Ref", rec.paymentId],
      ["Issued By", "Atlas Academy — World of Manvik Management Company & Co."],
      ["Support Email", rec.supportEmail || "worldofmanvik.management@gmail.com"]
    ];
    rows.forEach(([k, v], i) => {
      const y = 228 + i * 52;
      ctx.fillStyle = "#64748b"; ctx.font = "700 18px 'Segoe UI', sans-serif";
      ctx.fillText(k, 64, y);
      ctx.fillStyle = "#0f172a"; ctx.font = "800 19px 'Segoe UI', sans-serif";
      ctx.fillText(String(v || "-").slice(0, 62), 300, y);
      ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(60, y + 16); ctx.lineTo(1040, y + 16); ctx.stroke();
    });

    // Footer bar
    ctx.fillStyle = "#ecfdf5"; ctx.fillRect(60, 636, 980, 52);
    ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2; ctx.strokeRect(60, 636, 980, 52);
    ctx.fillStyle = "#065f46"; ctx.font = "800 18px 'Segoe UI', sans-serif";
    ctx.fillText("✓ Thank you for learning with Atlas Academy!  •  “Education should be a right, not a luxury.”", 88, 668);

    return c;
  }

  function receiptGmailUrl(rec) {
    const to = rec.customerEmail || rec.supportEmail || "worldofmanvik.management@gmail.com";
    const su = encodeURIComponent(`Atlas Academy E-Receipt — ${rec.receiptNo} (${rec.itemTitle})`);
    const body = encodeURIComponent(
      `OFFICIAL E-RECEIPT — ATLAS ACADEMY\n` +
      `-----------------------------------\n` +
      `Receipt No: ${rec.receiptNo}\n` +
      `Date: ${rec.date}\n` +
      `Customer: ${rec.customerName}\n` +
      `Course / Plan: ${rec.itemTitle}\n` +
      `Amount Paid: ₹${rec.amountINR} INR\n` +
      `Payment Method: ${rec.method}\n` +
      `Payment / UTR ID: ${rec.paymentId}\n` +
      `Status: ${rec.status}\n\n` +
      `Access is active inside Atlas Academy!\n` +
      `World of Manvik Management Company & Co.\n` +
      `Support: ${rec.supportEmail}`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${su}&body=${body}`;
  }

  function openReceiptModal(rec, openModal) {
    if (!rec || !openModal) return;
    const modalBox = document.getElementById("infoModalBox");
    if (modalBox) modalBox.style.maxWidth = "740px";
    openModal(`🧾 Official E-Receipt — ${rec.receiptNo}`, `
      <div id="rcpCanvasHost" style="border-radius:12px;overflow:hidden;border:1px solid var(--border-strong);margin-bottom:14px"></div>
      <div class="row" style="gap:8px;flex-wrap:wrap">
        <button class="btn btn-primary btn-sm" id="rcpDlBtn">⬇ Download E-Receipt (PNG)</button>
        <button class="btn btn-sm" id="rcpPrintBtn">🖨 Print / Save PDF</button>
        <a class="btn btn-sm btn-success" target="_blank" rel="noopener" href="${receiptGmailUrl(rec)}" style="text-decoration:none">📧 Send E-Receipt via Gmail</a>
      </div>
    `);
    const canvas = drawReceiptCanvas(rec);
    canvas.style.cssText = "width:100%;height:auto;display:block;";
    document.getElementById("rcpCanvasHost")?.appendChild(canvas);

    document.getElementById("rcpDlBtn")?.addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = `${rec.receiptNo}.png`;
      a.click();
    });
    document.getElementById("rcpPrintBtn")?.addEventListener("click", () => {
      const w = window.open("", "_blank");
      if (!w) return;
      w.document.write(`<title>${rec.receiptNo}</title><style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#f8fafc}img{max-width:100%;height:auto}</style><img src="${canvas.toDataURL("image/png")}" onload="window.print()"/>`);
      w.document.close();
    });
  }

  function openMyReceipts(openModal) {
    const recs = loadReceipts();
    const ent = loadEnt();
    const modalBox = document.getElementById("infoModalBox");
    if (modalBox) modalBox.style.maxWidth = "720px";
    openModal("🧾 My E-Receipts & Active Plans", `
      <div class="card mb-2" style="background:var(--bg-input);border-color:rgba(16,185,129,0.4)">
        <div class="row-between">
          <div>
            <div class="muted" style="font-size:11px;font-weight:800">ACTIVE SUBSCRIPTION</div>
            <strong style="font-size:16px;color:#34d399">${esc((window.ATLAS_SUBSCRIPTIONS || []).find(s => s.id === ent.activeSub)?.name || "Explorer")}</strong>
          </div>
          <span class="chip success">${ent.courses.length} Unlocked Course${ent.courses.length === 1 ? "" : "s"}</span>
        </div>
      </div>
      ${recs.length ? recs.map((r, i) => `
        <div class="card mb-1" style="padding:12px 14px">
          <div class="row-between">
            <div>
              <strong>${esc(r.itemTitle)}</strong>
              <div class="muted" style="font-size:11.5px">${esc(r.receiptNo)} • ${esc(r.date)} • ${esc(r.method)}</div>
            </div>
            <div class="row" style="gap:8px">
              <strong style="color:#fde047">₹${r.amountINR}</strong>
              <button class="btn btn-sm btn-primary" data-view-rec="${i}">View Receipt</button>
            </div>
          </div>
        </div>
      `).join("") : `<div class="empty-state">No paid receipts yet. Purchase a course or subscription via Razorpay/UPI and your E-Receipt will appear here automatically!</div>`}
    `);
    document.querySelectorAll("[data-view-rec]").forEach(btn => {
      btn.addEventListener("click", () => openReceiptModal(recs[parseInt(btn.dataset.viewRec, 10)], openModal));
    });
  }

  function openFreeReviewModal(openModal, toast, state) {
    const reviews = loadReviews();
    const modalBox = document.getElementById("infoModalBox");
    if (modalBox) modalBox.style.maxWidth = "720px";
    const subs = window.ATLAS_SUBSCRIPTIONS || [];
    openModal("⭐ Free Plan Review & Ratings", `
      <p class="muted" style="margin-top:0;font-size:13.5px">Take a <strong>FREE guided review</strong> of all Atlas Academy subscriptions below — zero payment required — and share your rating!</p>
      <div class="grid-2 mb-2" style="gap:10px">
        ${subs.map(s => `
          <div class="card" style="padding:12px;border-color:${s.highlight ? "#6366f1" : "var(--border)"}">
            <div class="row-between"><strong>${esc(s.name)}</strong><strong style="color:${s.color}">${esc(s.price)}</strong></div>
            <div class="muted" style="font-size:11px;margin-bottom:6px">${esc(s.period)}</div>
            <div style="font-size:12px;color:var(--text-muted)">${(s.features || []).slice(0, 2).map(f => `• ${esc(f)}`).join("<br/>")}</div>
          </div>
        `).join("")}
      </div>
      <form id="atlasReviewForm" class="card" style="background:var(--bg-input);padding:14px">
        <div style="font-weight:800;margin-bottom:8px">Leave Your Free Review</div>
        <div class="row mb-1" style="gap:6px" id="revStars">
          ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="btn btn-sm" data-star="${n}" style="font-size:15px">★</button>`).join("")}
          <span class="muted" id="revStarLabel" style="font-size:12px;margin-left:6px">5 / 5 Stars</span>
        </div>
        <input type="text" id="revName" value="${esc(state?.studentName || "")}" placeholder="Your name" style="margin-bottom:8px" required />
        <textarea id="revText" rows="2" placeholder="What do you love about Atlas Academy? What should we add next?" style="width:100%;margin-bottom:8px" required></textarea>
        <button type="submit" class="btn btn-primary btn-sm">⭐ Submit Free Review</button>
      </form>
      ${reviews.length ? `
        <div class="mt-2">
          <div class="muted" style="font-size:11.5px;font-weight:800;margin-bottom:6px">RECENT REVIEWS (${reviews.length})</div>
          ${reviews.slice(0, 6).map(rv => `
            <div class="card mb-1" style="padding:10px 12px">
              <div class="row-between"><strong>${esc(rv.name)}</strong><span style="color:#fde047">${"★".repeat(rv.stars)}${"☆".repeat(5 - rv.stars)}</span></div>
              <div style="font-size:12.8px;color:var(--text-muted);margin-top:3px">${esc(rv.text)}</div>
            </div>
          `).join("")}
        </div>
      ` : ""}
    `);

    let stars = 5;
    const paintStars = () => {
      document.querySelectorAll("[data-star]").forEach(b => {
        const n = parseInt(b.dataset.star, 10);
        b.style.background = n <= stars ? "#f59e0b" : "var(--bg-card)";
        b.style.color = n <= stars ? "#0f172a" : "var(--text-muted)";
      });
      const lbl = document.getElementById("revStarLabel");
      if (lbl) lbl.textContent = `${stars} / 5 Stars`;
    };
    paintStars();
    document.querySelectorAll("[data-star]").forEach(b => b.addEventListener("click", () => { stars = parseInt(b.dataset.star, 10); paintStars(); }));

    document.getElementById("atlasReviewForm")?.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("revName").value.trim();
      const text = document.getElementById("revText").value.trim();
      if (!name || !text) return;
      const list = loadReviews();
      list.unshift({ name, stars, text, ts: Date.now() });
      saveReviews(list);
      window.AtlasFamous?.celebrate?.(50);
      toast?.("Thank you for your review! ⭐", "success");
      openFreeReviewModal(openModal, toast, state);
    });
  }

  window.AtlasReceipts = {
    loadEnt,
    loadReceipts,
    loadReviews,
    grantAccess,
    savePendingReceipt,
    hasDirectPurchase,
    hasAccess,
    getAccountScope: currentScopeKey,
    drawReceiptCanvas,
    receiptGmailUrl,
    openReceiptModal,
    openMyReceipts,
    openFreeReviewModal
  };
})();
