/* =====================================================================
   ATLAS ACADEMY — Login & Sign-Up Portal (Name + Password & Mobile OTP)
   Features:
   - Floating "ATLAS ACADEMY" glowing crest & title above the sign-in card
   - Returning-user Name + Password sign-in (Web Crypto SHA-256 + salt)
   - New student Create Account (Name, Mobile No. for OTP, Password)
   - Mobile OTP sign-in (auto-fills remembered account mobile number;
     uses window.ATLAS_AUTH_SMS_ENDPOINT for live carrier SMS when set,
     otherwise shows a clearly labeled Local Demo SMS Inbox preview)
   - Remember Me session persistence + Sign Out / Switch Account button
   ===================================================================== */

(() => {
  const ACCOUNTS_KEY = "atlas_academy_accounts_v1";
  const ACCOUNTS_BACKUP_KEY = "atlas_academy_accounts_bak_v1";
  const SESSION_KEY = "atlas_academy_session_v1";
  const LAST_USER_KEY = "atlas_academy_last_user_v1";

  // Optional real SMS API endpoint (e.g., Netlify Function calling Twilio/MSG91)
  // POST { phone, code, name } -> { ok: true }
  const SMS_ENDPOINT = () => window.ATLAS_AUTH_SMS_ENDPOINT || "";

  // Firebase Phone Auth (Real SMS OTP via official Firebase JS SDK)
  let fbReadyPromise = null;
  let fbConfirmation = null;
  let fbRecaptcha = null;

  function hasFirebaseConfig() {
    const cfg = window.ATLAS_FIREBASE_CONFIG;
    return !!(cfg && cfg.apiKey && cfg.authDomain && cfg.projectId && cfg.appId);
  }

  function toE164(raw) {
    const cleaned = normPhone(raw);
    if (cleaned.startsWith("+")) return "+" + cleaned.replace(/\D/g, "");
    let digits = cleaned.replace(/\D/g, "");
    if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
    if (digits.length === 12 && digits.startsWith("91")) return "+" + digits;
    const cc = window.ATLAS_DEFAULT_COUNTRY_CODE || "+91";
    if (digits.length === 10) return cc + digits;
    return "+" + digits;
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector(`script[src="${src}"]`);
      if (existing) {
        if (existing.dataset.loaded === "1") return resolve();
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", () => reject(new Error("Failed to load " + src)), { once: true });
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => { s.dataset.loaded = "1"; resolve(); };
      s.onerror = () => reject(new Error("Failed to load " + src));
      document.head.appendChild(s);
    });
  }

  function ensureFirebaseAuth() {
    if (!hasFirebaseConfig()) return Promise.resolve(null);
    if (fbReadyPromise) return fbReadyPromise;
    fbReadyPromise = (async () => {
      await loadScriptOnce("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
      await loadScriptOnce("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js");
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(window.ATLAS_FIREBASE_CONFIG);
      }
      return window.firebase.auth();
    })().catch(err => {
      fbReadyPromise = null;
      throw err;
    });
    return fbReadyPromise;
  }

  let otpState = null; // { phone, code, expiresAt, resendAt, name, viaFirebase }
  let resendTimer = null;
  let hostOpts = null;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function normName(n) { return String(n || "").trim().toLowerCase().replace(/\s+/g, " "); }
  function normPhone(p) { return String(p || "").replace(/[^\d+]/g, "").trim(); }
  function last10(p) {
    const d = String(p || "").replace(/\D/g, "");
    return d.length >= 10 ? d.slice(-10) : d;
  }
  function phonesMatch(a, b) {
    const da = last10(a), db = last10(b);
    if (!da || !db) return false;
    return da === db && da.length >= 10;
  }

  function safeParseArray(raw) {
    try {
      const val = JSON.parse(raw || "[]");
      return Array.isArray(val) ? val.filter(x => x && typeof x === "object" && (x.name || x.phone)) : [];
    } catch (_) { return []; }
  }

  function loadAccounts() {
    try {
      let list = safeParseArray(localStorage.getItem(ACCOUNTS_KEY));
      if (!list.length) {
        const bak = safeParseArray(localStorage.getItem(ACCOUNTS_BACKUP_KEY));
        if (bak.length) {
          list = bak;
          try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(bak)); } catch (_) {}
        }
      }
      return list;
    } catch (_) { return []; }
  }
  function saveAccounts(list) {
    const clean = Array.isArray(list) ? list : [];
    const raw = JSON.stringify(clean);
    try { localStorage.setItem(ACCOUNTS_KEY, raw); } catch (_) {}
    try { localStorage.setItem(ACCOUNTS_BACKUP_KEY, raw); } catch (_) {}
  }

  function findAccount(list, identifier) {
    const raw = String(identifier || "").trim();
    const target = normName(raw);
    if (!target) return null;
    // 1. Exact normalized full name match
    let acc = list.find(a => normName(a.name) === target);
    if (acc) return acc;
    // 2. Mobile number match (handles +91, spaces, leading 0, or 10 digits)
    const idDigits = raw.replace(/\D/g, "");
    if (idDigits.length >= 10) {
      acc = list.find(a => phonesMatch(a.phone, raw));
      if (acc) return acc;
    }
    // 3. Unique first-name match (only when unambiguous & >= 3 chars)
    if (target.length >= 3 && !target.includes(" ")) {
      const matches = list.filter(a => normName(a.name).split(" ")[0] === target);
      if (matches.length === 1) return matches[0];
    }
    return null;
  }

  function upsertAccount({ id, name, phone, method }) {
    const cleanName = String(name || "").trim() || "Atlas Scholar";
    const cleanPhone = normPhone(phone || "");
    const list = loadAccounts();
    let acc = (cleanPhone.replace(/\D/g, "").length >= 10 ? list.find(a => phonesMatch(a.phone, cleanPhone)) : null)
           || list.find(a => normName(a.name) === normName(cleanName));
    if (acc) {
      if (cleanPhone && !acc.phone) acc.phone = cleanPhone;
      if (cleanName && (!acc.name || acc.name === "Atlas Scholar")) acc.name = cleanName;
      if (method) acc.lastMethod = method;
      acc.lastLoginAt = Date.now();
      saveAccounts(list);
      return acc;
    }
    acc = {
      id: id || randomHex(8),
      name: cleanName,
      phone: cleanPhone,
      salt: "",
      hash: "",
      createdAt: Date.now(),
      lastLoginAt: Date.now(),
      createdVia: method || "otp",
      lastMethod: method || "otp"
    };
    list.push(acc);
    saveAccounts(list);
    return acc;
  }

  function pickPostSignOutMode(info) {
    const list = loadAccounts();
    const acc = findAccount(list, info?.name || info?.phone || "");
    if (acc && acc.hash) return "signin";
    if (info?.method === "otp" && (!acc || !acc.hash)) return "otp";
    if (list.some(a => !!a.hash)) return "signin";
    return list.length ? "otp" : "signup";
  }
  function loadSession() {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) || "null"); } catch (_) { return null; }
  }
  function saveSession(sess) {
    try {
      if (sess) localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
      else localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  }
  function loadLastUser() {
    try { return JSON.parse(localStorage.getItem(LAST_USER_KEY) || "null"); } catch (_) { return null; }
  }
  function saveLastUser(info) {
    try { localStorage.setItem(LAST_USER_KEY, JSON.stringify(info)); } catch (_) {}
  }

  function randomHex(bytes = 12) {
    const arr = new Uint8Array(bytes);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(arr);
    else for (let i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256);
    return Array.from(arr, b => b.toString(16).padStart(2, "0")).join("");
  }

  function randomOTP() {
    const arr = new Uint32Array(1);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(arr);
    else arr[0] = Math.floor(Math.random() * 1000000);
    return String(100000 + (arr[0] % 900000));
  }

  async function hashPassword(password, salt) {
    const raw = `${salt}:${password}`;
    if (window.crypto?.subtle && window.TextEncoder) {
      const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw));
      return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, "0")).join("");
    }
    // Fallback digest only for non-secure file:// origins without Web Crypto
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < raw.length; i++) {
      const c = raw.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 2654435761);
      h2 = Math.imul(h2 ^ c, 1597334677);
    }
    return ((h1 >>> 0).toString(16).padStart(8, "0")) + ((h2 >>> 0).toString(16).padStart(8, "0"));
  }

  function showDemoSmsToast(phone, code) {
    document.getElementById("atlasDemoSms")?.remove();
    const box = document.createElement("div");
    box.id = "atlasDemoSms";
    box.className = "demo-sms-toast";
    box.innerHTML = `
      <div class="ds-head">
        <span>💬 DEMO SMS INBOX • Local Preview</span>
        <button type="button" class="ds-close" aria-label="Close">✕</button>
      </div>
      <div class="ds-body">
        <div class="ds-to">To: <strong>${esc(phone)}</strong></div>
        <div class="ds-msg">Your Atlas Academy OTP is <strong class="ds-code">${esc(code)}</strong>. Valid for 5 minutes.</div>
        <div class="ds-note">Simulated locally — connect Twilio/MSG91/Firebase to deliver real carrier SMS.</div>
      </div>
      <button type="button" class="btn btn-sm btn-primary ds-copy">📋 Copy &amp; Auto-Fill OTP</button>
    `;
    document.body.appendChild(box);
    box.querySelector(".ds-close")?.addEventListener("click", () => box.remove());
    box.querySelector(".ds-copy")?.addEventListener("click", () => {
      const inp = document.getElementById("authOtpCode");
      if (inp) { inp.value = code; inp.focus(); }
      try { navigator.clipboard?.writeText(code); } catch (_) {}
      hostOpts?.toast?.("OTP filled from Demo SMS Inbox!", "success");
    });
    setTimeout(() => { if (box.isConnected) box.remove(); }, 45000);
  }

  function updateAccountUI() {
    const sess = loadSession();
    let btn = document.getElementById("topAuthBtn");
    if (!btn) {
      const bar = document.querySelector(".topbar-right");
      if (!bar) return;
      btn = document.createElement("button");
      btn.id = "topAuthBtn";
      btn.className = "pill-btn auth-top-btn";
      bar.appendChild(btn);
      btn.addEventListener("click", () => {
        if (loadSession()) {
          // Offer quick menu / sign out directly
          const s = loadSession();
          openPortal({ mode: "signin", prefillName: s.name, prefillPhone: s.phone || "" });
        } else {
          openPortal({ mode: "signin" });
        }
      });
    }
    if (sess && sess.name) {
      btn.innerHTML = `<span>🔐</span> <span class="auth-top-label">${esc(sess.name.split(" ")[0])} • Account</span>`;
      btn.title = `Signed in as ${sess.name} — Click to switch account or sign out`;
    } else {
      btn.innerHTML = `<span>🔐</span> <span class="auth-top-label">Sign In</span>`;
      btn.title = "Open Atlas Academy Login Portal";
    }
  }

  function completeLogin(user, remember = true) {
    // Always ensure the account exists in ACCOUNTS_KEY so Sign Out → Sign In always finds it!
    const stored = upsertAccount({
      id: user.id,
      name: user.name,
      phone: user.phone || "",
      method: user.method || "password"
    });
    const sess = {
      id: stored.id || user.id || randomHex(8),
      name: stored.name || user.name,
      phone: stored.phone || user.phone || "",
      method: user.method || "password",
      loggedInAt: Date.now()
    };
    if (remember) saveSession(sess);
    else saveSession(sess); // active session for current browser
    saveLastUser({ name: sess.name, phone: sess.phone || "", method: sess.method });

    if (hostOpts?.state) {
      hostOpts.state.studentName = sess.name;
      if (sess.phone) hostOpts.state.studentPhone = sess.phone;
      hostOpts.state.askedName = true;
      hostOpts.onSave?.();
    }
    document.getElementById("atlasDemoSms")?.remove();
    closePortal();
    updateAccountUI();
    try { window.dispatchEvent(new CustomEvent("atlas-auth-changed", { detail: { session: sess } })); } catch (_) {}
    hostOpts?.refreshUI?.();
    hostOpts?.toast?.(`Welcome back, ${sess.name}! 🎉`, "success");
  }

  function closePortal() {
    if (resendTimer) { clearInterval(resendTimer); resendTimer = null; }
    const el = document.getElementById("atlasAuthPortal");
    if (el) el.classList.add("hidden");
  }

  function openPortal(opts = {}) {
    let portal = document.getElementById("atlasAuthPortal");
    if (!portal) {
      portal = document.createElement("div");
      portal.id = "atlasAuthPortal";
      portal.className = "auth-portal";
      document.body.appendChild(portal);
    }

    const last = loadLastUser() || {};
    const curSess = loadSession();
    // Auto-migrate any active legacy session (e.g. from earlier OTP login) into ACCOUNTS_KEY
    if (curSess && (curSess.name || curSess.phone)) {
      upsertAccount({ id: curSess.id, name: curSess.name, phone: curSess.phone, method: curSess.method });
    }
    const accounts = loadAccounts();
    const startTab = opts.mode || (accounts.length ? pickPostSignOutMode(curSess || last) : "signup");
    const preName = opts.prefillName ?? curSess?.name ?? last.name ?? hostOpts?.state?.studentName ?? "";
    const prePhone = opts.prefillPhone ?? curSess?.phone ?? last.phone ?? hostOpts?.state?.studentPhone ?? "";

    portal.classList.remove("hidden");
    portal.innerHTML = `
      <div class="auth-backdrop-glow"></div>
      <div class="auth-stage">
        <!-- FLOATING BRAND ON TOP -->
        <div class="auth-floating-brand">
          <div class="auth-float-badge">
            <img src="icon.svg" alt="Atlas Academy" class="auth-float-logo" />
          </div>
          <h1 class="auth-float-title">ATLAS ACADEMY</h1>
          <div class="auth-float-sub">QUALITY EDUCATION, AFFORDABLE FOR EVERYONE</div>
        </div>

        <!-- GLASS SIGN-IN CARD -->
        <div class="auth-card">
          ${curSess ? `
            <div class="auth-active-banner">
              <div>
                <strong>Signed in as ${esc(curSess.name)}</strong>
                <div class="auth-ab-sub">${curSess.phone ? `Mobile: ${esc(curSess.phone)} • ` : ""}via ${curSess.method === "otp" ? "Mobile OTP" : "Password"}</div>
              </div>
              <div class="row" style="gap:6px">
                <button type="button" class="btn btn-sm" id="authContinueCurBtn">Resume</button>
                <button type="button" class="btn btn-sm btn-ghost" id="authSignOutBtn" style="color:#fca5a5">Sign Out</button>
              </div>
            </div>
          ` : ""}

          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab ${startTab === "signin" ? "active" : ""}" data-tab="signin">🔑 Password Login</button>
            <button type="button" class="auth-tab ${startTab === "otp" ? "active" : ""}" data-tab="otp">📱 Mobile OTP</button>
            <button type="button" class="auth-tab ${startTab === "signup" ? "active" : ""}" data-tab="signup">✨ Create Account</button>
          </div>

          <div class="auth-error hidden" id="authError"></div>

          <!-- TAB 1: PASSWORD LOGIN (Name + Password) -->
          <form class="auth-pane ${startTab === "signin" ? "" : "hidden"}" id="paneSignin" autocomplete="on">
            <p class="auth-pane-lead">Welcome back! Enter your name and password to continue learning.</p>
            <div class="auth-field">
              <label for="authLoginName">Enter Your Name</label>
              <input id="authLoginName" type="text" value="${esc(preName)}" placeholder="Your full name" autocomplete="username" required />
            </div>
            <div class="auth-field">
              <label for="authLoginPass">Enter Your Password</label>
              <div class="auth-pw-wrap">
                <input id="authLoginPass" type="password" placeholder="Your password" autocomplete="current-password" required />
                <button type="button" class="auth-eye" data-toggle-pw="authLoginPass" title="Show/hide password">👁</button>
              </div>
            </div>
            <div class="auth-row-meta">
              <label class="auth-check"><input type="checkbox" id="authRemember" checked /> Stay signed in</label>
              <button type="button" class="auth-link" id="authSwitchOtpLink">Use OTP instead?</button>
            </div>
            <button type="submit" class="btn btn-primary auth-submit">Sign In to Atlas Academy &rarr;</button>
            ${accounts.length ? `<div class="auth-hint">Saved accounts on this device: ${accounts.slice(0, 5).map(a => `<button type="button" class="auth-link" data-pick-acc="${esc(a.name)}" data-pick-phone="${esc(a.phone || "")}" style="margin:0 4px;font-weight:700">${esc(a.name)}${a.hash ? "" : " (OTP)"}</button>`).join("•")}</div>` : `<div class="auth-hint">New here? Switch to <strong>Create Account</strong> or <strong>Mobile OTP</strong>.</div>`}
          </form>

          <!-- TAB 2: MOBILE OTP LOGIN -->
          <div class="auth-pane ${startTab === "otp" ? "" : "hidden"}" id="paneOtp">
            <p class="auth-pane-lead">Receive a 6-digit OTP message on your mobile number to sign in securely.</p>
            <div class="auth-field">
              <label for="authOtpName">Your Name</label>
              <input id="authOtpName" type="text" value="${esc(preName)}" placeholder="Your name (shown on dashboard)" />
            </div>
            <div class="auth-field">
              <label for="authOtpPhone">
                Mobile Number
                <span class="auth-detected-pill">${prePhone ? "Remembered from account" : "Enter manually"}</span>
              </label>
              <input id="authOtpPhone" type="tel" value="${esc(prePhone)}" placeholder="+91 98765 43210" autocomplete="tel" />
              <div class="auth-field-note">Note: For privacy, browsers cannot read your SIM number directly. Your saved account number is auto-filled whenever available.</div>
            </div>
            <button type="button" class="btn btn-primary auth-submit" id="authSendOtpBtn">📨 Send OTP Message</button>

            <div class="auth-otp-verify hidden" id="authOtpVerifyBox">
              <div class="auth-field mt-2">
                <label for="authOtpCode">Enter 6-Digit OTP</label>
                <input id="authOtpCode" type="text" inputmode="numeric" maxlength="6" placeholder="• • • • • •" class="auth-otp-input" />
              </div>
              <div class="auth-row-meta">
                <span id="authOtpTimer" class="muted" style="font-size:12px"></span>
                <button type="button" class="auth-link" id="authResendOtpBtn" disabled>Resend OTP</button>
              </div>
              <button type="button" class="btn btn-primary auth-submit" id="authVerifyOtpBtn">✅ Verify OTP &amp; Sign In</button>
            </div>

            <div class="auth-sms-status" id="authSmsStatus">
              ${hasFirebaseConfig()
                ? "🟢 <strong>Firebase Phone Auth</strong> connected — real SMS OTPs will be sent to your mobile number."
                : (SMS_ENDPOINT()
                    ? "🟢 Live SMS gateway connected."
                    : "🟡 Firebase OTP Ready (Preview Mode): Add your Firebase keys in <code>firebase-config.js</code> to send real carrier SMS OTPs. Until then, OTPs appear in the <strong>Demo SMS Inbox</strong>.")}
            </div>
            <div id="atlasRecaptchaWrap" style="margin-top:8px; display:flex; justify-content:center"></div>
          </div>

          <!-- TAB 3: CREATE ACCOUNT -->
          <form class="auth-pane ${startTab === "signup" ? "" : "hidden"}" id="paneSignup" autocomplete="on">
            <p class="auth-pane-lead">Create your Atlas Academy profile so you can sign back in anytime with your Name &amp; Password or OTP.</p>
            <div class="auth-field">
              <label for="authRegName">Full Name</label>
              <input id="authRegName" type="text" value="${esc(preName)}" placeholder="Enter your full name" required />
            </div>
            <div class="auth-field">
              <label for="authRegPhone">Mobile Number (for OTP sign-in)</label>
              <input id="authRegPhone" type="tel" value="${esc(prePhone)}" placeholder="+91 98765 43210" autocomplete="tel" />
            </div>
            <div class="auth-field">
              <label for="authRegPass">Create Password (min. 4 characters)</label>
              <div class="auth-pw-wrap">
                <input id="authRegPass" type="password" placeholder="Choose a password" autocomplete="new-password" minlength="4" required />
                <button type="button" class="auth-eye" data-toggle-pw="authRegPass" title="Show/hide password">👁</button>
              </div>
            </div>
            <div class="auth-field">
              <label for="authRegConfirm">Confirm Password</label>
              <input id="authRegConfirm" type="password" placeholder="Re-enter password" autocomplete="new-password" required />
            </div>
            <button type="submit" class="btn btn-primary auth-submit">Create Account &amp; Enter &rarr;</button>
            <div class="auth-hint">Passwords are salted &amp; hashed with SHA-256 locally on your device.</div>
          </form>

          <div class="auth-footer-bar">
            <button type="button" class="auth-link muted" id="authGuestBtn">Continue as Guest &rarr;</button>
            <span class="auth-foot-org">World of Manvik Management Company &amp; Co.</span>
          </div>
        </div>
      </div>
    `;

    const errBox = portal.querySelector("#authError");
    const setErr = (msg) => {
      if (!msg) { errBox.classList.add("hidden"); errBox.textContent = ""; return; }
      errBox.textContent = msg;
      errBox.classList.remove("hidden");
    };

    // Tab switching
    const switchTab = (tab) => {
      setErr("");
      portal.querySelectorAll(".auth-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
      portal.querySelector("#paneSignin").classList.toggle("hidden", tab !== "signin");
      portal.querySelector("#paneOtp").classList.toggle("hidden", tab !== "otp");
      portal.querySelector("#paneSignup").classList.toggle("hidden", tab !== "signup");
    };
    portal.querySelectorAll(".auth-tab").forEach(b => b.addEventListener("click", () => switchTab(b.dataset.tab)));
    portal.querySelector("#authSwitchOtpLink")?.addEventListener("click", () => switchTab("otp"));

    // Password eye toggles
    portal.querySelectorAll("[data-toggle-pw]").forEach(btn => {
      btn.addEventListener("click", () => {
        const inp = portal.querySelector("#" + btn.dataset.togglePw);
        if (!inp) return;
        inp.type = inp.type === "password" ? "text" : "password";
        btn.textContent = inp.type === "password" ? "👁" : "🙈";
      });
    });

    // Saved account quick-pick chips
    portal.querySelectorAll("[data-pick-acc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pickedName = btn.dataset.pickAcc || "";
        const pickedPhone = btn.dataset.pickPhone || "";
        const acc = findAccount(loadAccounts(), pickedName || pickedPhone);
        if (acc && !acc.hash) {
          const on = portal.querySelector("#authOtpName");
          const op = portal.querySelector("#authOtpPhone");
          if (on) on.value = acc.name;
          if (op) op.value = acc.phone || pickedPhone;
          switchTab("otp");
          setErr(`"${acc.name}" uses Mobile OTP. Click "Send OTP Message" to sign in, or switch to Create Account to set a password.`);
          return;
        }
        const ln = portal.querySelector("#authLoginName");
        const lp = portal.querySelector("#authLoginPass");
        if (ln) ln.value = pickedName;
        if (lp) lp.focus();
      });
    });

    // Resume / Sign out / Guest
    portal.querySelector("#authContinueCurBtn")?.addEventListener("click", () => closePortal());
    portal.querySelector("#authSignOutBtn")?.addEventListener("click", () => {
      const cur = loadSession() || loadLastUser() || {};
      if (cur && (cur.name || cur.phone)) {
        upsertAccount({ id: cur.id, name: cur.name, phone: cur.phone, method: cur.method });
        saveLastUser({ name: cur.name || "", phone: cur.phone || "", method: cur.method || "password" });
      }
      try { if (window.firebase?.auth && window.firebase.apps?.length) window.firebase.auth().signOut(); } catch (_) {}
      saveSession(null);
      updateAccountUI();
      try { window.dispatchEvent(new CustomEvent("atlas-auth-changed", { detail: { session: null } })); } catch (_) {}
      hostOpts?.refreshUI?.();
      const nextMode = pickPostSignOutMode(cur);
      hostOpts?.toast?.("Signed out. Sign back in anytime with your Name & Password or OTP.", "info");
      openPortal({ mode: nextMode, prefillName: cur.name || "", prefillPhone: cur.phone || "" });
    });
    portal.querySelector("#authGuestBtn")?.addEventListener("click", () => {
      if (hostOpts?.state && !hostOpts.state.askedName) {
        hostOpts.state.askedName = true;
        hostOpts.onSave?.();
      }
      closePortal();
      updateAccountUI();
    });

    // Sign In (Name + Password)
    portal.querySelector("#paneSignin")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      setErr("");
      const name = portal.querySelector("#authLoginName").value.trim();
      const pass = portal.querySelector("#authLoginPass").value;
      const remember = portal.querySelector("#authRemember").checked;
      if (!name || !pass) return setErr("Please enter both your name and password.");

      const list = loadAccounts();
      const acc = findAccount(list, name);
      if (!acc) {
        return setErr(`No account found for "${name}". Please click "Create Account" or sign in with Mobile OTP.`);
      }

      if (!acc.hash) {
        setErr(`"${acc.name}" was created with Mobile OTP and has no password yet.`);
        const actRow = document.createElement("div");
        actRow.style.cssText = "display:flex;gap:8px;margin-top:8px;flex-wrap:wrap";
        const otpBtn = document.createElement("button");
        otpBtn.type = "button";
        otpBtn.className = "btn btn-sm btn-primary";
        otpBtn.textContent = "📱 Sign in with Mobile OTP";
        otpBtn.onclick = () => {
          const on = portal.querySelector("#authOtpName");
          const op = portal.querySelector("#authOtpPhone");
          if (on) on.value = acc.name;
          if (op) op.value = acc.phone || "";
          switchTab("otp");
        };
        const setPwBtn = document.createElement("button");
        setPwBtn.type = "button";
        setPwBtn.className = "btn btn-sm";
        setPwBtn.textContent = "🔑 Set a Password";
        setPwBtn.onclick = () => {
          const rn = portal.querySelector("#authRegName");
          const rp = portal.querySelector("#authRegPhone");
          if (rn) rn.value = acc.name;
          if (rp) rp.value = acc.phone || "";
          switchTab("signup");
          portal.querySelector("#authRegPass")?.focus();
        };
        actRow.appendChild(otpBtn);
        actRow.appendChild(setPwBtn);
        errBox.appendChild(actRow);
        return;
      }

      const computed = await hashPassword(pass, acc.salt);
      if (computed !== acc.hash) return setErr("Incorrect password. Please try again or use Mobile OTP.");

      completeLogin({ id: acc.id, name: acc.name, phone: acc.phone, method: "password" }, remember);
    });

    // Sign Up (Create Account / Add Password to OTP-only account)
    portal.querySelector("#paneSignup")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      setErr("");
      const name = portal.querySelector("#authRegName").value.trim();
      const phone = normPhone(portal.querySelector("#authRegPhone").value);
      const pass = portal.querySelector("#authRegPass").value;
      const conf = portal.querySelector("#authRegConfirm").value;

      if (name.length < 2) return setErr("Please enter your full name.");
      if (pass.length < 4) return setErr("Password must be at least 4 characters long.");
      if (pass !== conf) return setErr("Passwords do not match.");

      const list = loadAccounts();
      const existing = list.find(a => normName(a.name) === normName(name))
                    || (phone.replace(/\D/g, "").length >= 10 ? list.find(a => phonesMatch(a.phone, phone)) : null);
      if (existing && existing.hash) {
        return setErr(`An account named "${existing.name}" already exists. Switch to Password Login to sign in.`);
      }

      const salt = randomHex(12);
      const hash = await hashPassword(pass, salt);
      if (existing && !existing.hash) {
        existing.salt = salt;
        existing.hash = hash;
        if (phone && !existing.phone) existing.phone = phone;
        existing.lastMethod = "password";
        saveAccounts(list);
        completeLogin({ id: existing.id, name: existing.name, phone: existing.phone, method: "password" }, true);
        return;
      }

      const acc = { id: randomHex(8), name, phone, salt, hash, createdAt: Date.now(), lastMethod: "password" };
      list.push(acc);
      saveAccounts(list);
      completeLogin({ id: acc.id, name: acc.name, phone: acc.phone, method: "password" }, true);
    });

    // OTP Send / Resend / Verify
    const startResendCountdown = () => {
      if (resendTimer) clearInterval(resendTimer);
      const timerEl = portal.querySelector("#authOtpTimer");
      const resendBtn = portal.querySelector("#authResendOtpBtn");
      const tick = () => {
        if (!otpState || !portal.isConnected) { clearInterval(resendTimer); return; }
        const left = Math.max(0, Math.ceil((otpState.resendAt - Date.now()) / 1000));
        if (left > 0) {
          timerEl.textContent = `Resend available in ${left}s`;
          resendBtn.disabled = true;
        } else {
          timerEl.textContent = "Code valid for 5 minutes";
          resendBtn.disabled = false;
          clearInterval(resendTimer);
        }
      };
      tick();
      resendTimer = setInterval(tick, 1000);
    };

    const sendOtp = async () => {
      setErr("");
      const rawPhone = portal.querySelector("#authOtpPhone").value;
      const phone = hasFirebaseConfig() ? toE164(rawPhone) : normPhone(rawPhone);
      const name = portal.querySelector("#authOtpName").value.trim() || preName || "Atlas Scholar";
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 10) return setErr("Please enter a valid mobile number (at least 10 digits).");

      const sendBtn = portal.querySelector("#authSendOtpBtn");
      if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = "⏳ Sending OTP..."; }

      // Path A: Official Firebase Phone Auth (Real SMS OTP!)
      if (hasFirebaseConfig()) {
        try {
          const auth = await ensureFirebaseAuth();
          if (typeof auth.useDeviceLanguage === "function") auth.useDeviceLanguage();
          if (fbRecaptcha) { try { fbRecaptcha.clear(); } catch (_) {} fbRecaptcha = null; }
          const recHost = portal.querySelector("#atlasRecaptchaWrap");
          recHost.innerHTML = `<div id="atlasRecaptchaBox"></div>`;
          // Compat SDK signature: new RecaptchaVerifier(containerId, parameters) — never pass `auth` as 3rd arg!
          fbRecaptcha = new window.firebase.auth.RecaptchaVerifier("atlasRecaptchaBox", { size: "invisible" });
          await fbRecaptcha.render();
          fbConfirmation = await auth.signInWithPhoneNumber(phone, fbRecaptcha);
          otpState = {
            phone,
            code: null,
            name,
            viaFirebase: true,
            expiresAt: Date.now() + 5 * 60 * 1000,
            resendAt: Date.now() + 30 * 1000
          };
          hostOpts?.toast?.(`Real SMS OTP sent to ${phone} via Firebase!`, "success");
          portal.querySelector("#authOtpVerifyBox").classList.remove("hidden");
          portal.querySelector("#authOtpCode").value = "";
          portal.querySelector("#authOtpCode").focus();
          startResendCountdown();
        } catch (err) {
          if (fbRecaptcha) { try { fbRecaptcha.clear(); } catch (_) {} fbRecaptcha = null; }
          const code = err?.code || "";
          if (code === "auth/unauthorized-domain") {
            setErr("Add this domain (" + location.hostname + ") to Firebase Console → Authentication → Settings → Authorized domains.");
          } else if (code === "auth/operation-not-allowed") {
            setErr("Enable Phone sign-in (and India +91 in SMS region policy) in Firebase Console → Authentication.");
          } else if (code === "auth/invalid-phone-number") {
            setErr("Invalid mobile number format. Try +91 followed by your 10-digit number (e.g. +917005695397).");
          } else if (code === "auth/captcha-check-failed") {
            setErr("reCAPTCHA verification failed — disable strict ad-blockers for this page or try again.");
          } else if (code === "auth/billing-not-enabled") {
            setErr("Firebase requires the Blaze plan (pay-as-you-go; first 10 SMS/day free) OR configured Test Phone Numbers in Firebase Console to send carrier SMS OTPs.");
          } else if (code === "auth/quota-exceeded") {
            setErr("Daily SMS quota reached (new Firebase projects allow 10 SMS/day on Spark until billing is linked).");
          } else if (code === "auth/too-many-requests") {
            setErr("Too many OTP attempts from this device/number. Please wait a bit and try again.");
          } else {
            setErr("Firebase OTP error (" + (code || "unknown") + "): " + (err?.message || "Could not send SMS."));
          }
          // Offer an explicit, clearly-labeled Demo SMS preview button if carrier SMS is blocked/capped
          const demoBtn = document.createElement("button");
          demoBtn.type = "button";
          demoBtn.className = "btn btn-sm mt-1";
          demoBtn.style.cssText = "display:block;margin-top:8px;width:100%";
          demoBtn.textContent = "💬 Try Local Demo OTP Preview Instead";
          demoBtn.addEventListener("click", () => {
            setErr("");
            const demoCode = randomOTP();
            otpState = {
              phone,
              code: demoCode,
              name,
              viaFirebase: false,
              expiresAt: Date.now() + 5 * 60 * 1000,
              resendAt: Date.now() + 30 * 1000
            };
            showDemoSmsToast(phone, demoCode);
            portal.querySelector("#authOtpVerifyBox").classList.remove("hidden");
            portal.querySelector("#authOtpCode").value = "";
            portal.querySelector("#authOtpCode").focus();
            startResendCountdown();
          });
          errBox.appendChild(demoBtn);
        } finally {
          if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "📨 Send OTP Message"; }
        }
        return;
      }

      // Path B: Custom SMS endpoint (optional Twilio/MSG91) or Demo SMS Inbox preview
      const code = randomOTP();
      otpState = {
        phone,
        code,
        name,
        viaFirebase: false,
        expiresAt: Date.now() + 5 * 60 * 1000,
        resendAt: Date.now() + 30 * 1000
      };

      const endpoint = SMS_ENDPOINT();
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phone, code, name })
          });
          if (!res.ok) throw new Error("SMS gateway returned " + res.status);
          hostOpts?.toast?.(`OTP SMS sent to ${phone}!`, "success");
        } catch (err) {
          showDemoSmsToast(phone, code);
          hostOpts?.toast?.("SMS gateway unreachable — shown in local Demo SMS Inbox.", "warn");
        }
      } else {
        showDemoSmsToast(phone, code);
        hostOpts?.toast?.(`OTP generated for ${phone} (check Demo SMS Inbox).`, "success");
      }

      if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "📨 Send OTP Message"; }
      portal.querySelector("#authOtpVerifyBox").classList.remove("hidden");
      portal.querySelector("#authOtpCode").value = "";
      portal.querySelector("#authOtpCode").focus();
      startResendCountdown();
    };

    portal.querySelector("#authSendOtpBtn")?.addEventListener("click", sendOtp);
    portal.querySelector("#authResendOtpBtn")?.addEventListener("click", sendOtp);

    portal.querySelector("#authVerifyOtpBtn")?.addEventListener("click", async () => {
      setErr("");
      if (!otpState) return setErr("Please send an OTP first.");
      if (Date.now() > otpState.expiresAt) return setErr("OTP expired. Please click Resend OTP.");
      const entered = portal.querySelector("#authOtpCode").value.replace(/\D/g, "");
      if (entered.length < 6) return setErr("Please enter the full 6-digit OTP code.");

      if (otpState.viaFirebase) {
        if (!fbConfirmation) return setErr("Session expired. Please resend the OTP.");
        const vBtn = portal.querySelector("#authVerifyOtpBtn");
        if (vBtn) { vBtn.disabled = true; vBtn.textContent = "⏳ Verifying..."; }
        try {
          const cred = await fbConfirmation.confirm(entered);
          const uid = cred?.user?.uid || randomHex(8);
          const verifiedPhone = cred?.user?.phoneNumber || otpState.phone;
          const finalName = otpState.name;
          otpState = null; fbConfirmation = null;
          if (fbRecaptcha) { try { fbRecaptcha.clear(); } catch (_) {} fbRecaptcha = null; }
          const saved = upsertAccount({ id: uid, name: finalName, phone: verifiedPhone, method: "otp" });
          completeLogin({ id: saved.id, name: saved.name, phone: saved.phone || verifiedPhone, method: "otp" }, true);
        } catch (err) {
          setErr("Invalid or expired Firebase OTP code. Please check your SMS and try again.");
        } finally {
          if (vBtn) { vBtn.disabled = false; vBtn.textContent = "✅ Verify OTP & Sign In"; }
        }
        return;
      }

      if (entered !== otpState.code) return setErr("Invalid OTP code. Please check your SMS message and try again.");

      const enteredPhone = normPhone(portal.querySelector("#authOtpPhone").value) || otpState.phone;
      const saved = upsertAccount({ id: randomHex(8), name: otpState.name, phone: enteredPhone, method: "otp" });
      otpState = null;
      completeLogin({ id: saved.id, name: saved.name, phone: saved.phone || enteredPhone, method: "otp" }, true);
    });
  }

  function init(opts = {}) {
    hostOpts = opts;
    // Ensure any existing signed-in session (including pre-fix OTP sessions) is saved in ACCOUNTS_KEY
    const curSess = loadSession();
    if (curSess && (curSess.name || curSess.phone)) {
      upsertAccount({ id: curSess.id, name: curSess.name, phone: curSess.phone, method: curSess.method });
    }
    updateAccountUI();
    // Returning users who aren't signed in see the floating ATLAS ACADEMY Login Portal!
    if (!curSess) {
      const last = loadLastUser() || {};
      const accounts = loadAccounts();
      setTimeout(() => openPortal({ mode: accounts.length ? pickPostSignOutMode(last) : "signup" }), 180);
    }
  }

  window.AtlasAuth = {
    init,
    openPortal,
    closePortal,
    getSession: loadSession,
    signOut: () => {
      const cur = loadSession() || loadLastUser() || {};
      if (cur && (cur.name || cur.phone)) {
        upsertAccount({ id: cur.id, name: cur.name, phone: cur.phone, method: cur.method });
        saveLastUser({ name: cur.name || "", phone: cur.phone || "", method: cur.method || "password" });
      }
      try { if (window.firebase?.auth && window.firebase.apps?.length) window.firebase.auth().signOut(); } catch (_) {}
      saveSession(null);
      updateAccountUI();
      try { window.dispatchEvent(new CustomEvent("atlas-auth-changed", { detail: { session: null } })); } catch (_) {}
      hostOpts?.refreshUI?.();
      openPortal({ mode: pickPostSignOutMode(cur), prefillName: cur.name || "", prefillPhone: cur.phone || "" });
    },
    updateAccountUI
  };
})();
