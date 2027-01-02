/* =====================================================================
   ATLAS ACADEMY — Director's Page (Manvik Talukdar)
   Official Founder & Vision Page — World of Manvik Management Company & Co.
   ===================================================================== */

(() => {
  const ACHIEVEMENTS = [
    {
      icon: "🥇",
      badge: "RANK 1",
      accent: "#facc15",
      title: "School Rank 1 in OGO Mathematics",
      detail: "Scored 27/30 — demonstrating strong academic excellence, analytical rigor, and mastery in mathematics."
    },
    {
      icon: "🧮",
      badge: "STATE WINNER",
      accent: "#38bdf8",
      title: "State Winner – Guru Abacus 2024",
      detail: "Recognized at the state level for speed, precision, and mental arithmetic excellence."
    },
    {
      icon: "🥉",
      badge: "3RD PLACE",
      accent: "#fb923c",
      title: "Third Place – Inter-School Quiz Competition",
      detail: "Proven broad general knowledge, quick thinking, and competitive teamwork."
    },
    {
      icon: "🎙️",
      badge: "1ST PLACE",
      accent: "#34d399",
      title: "First Place – Whizzkids Online Speech Competition 2023",
      detail: "Awarded top honors for confident public speaking, clarity, and persuasive communication."
    },
    {
      icon: "🌐",
      badge: "CREATOR",
      accent: "#a78bfa",
      title: "Creator of World of Manvik and The ManvikVerse",
      detail: "Founder and driving force behind creative educational brands, digital platforms, and learning ecosystems."
    },
    {
      icon: "🚀",
      badge: "INNOVATOR",
      accent: "#f472b6",
      title: "Educational & Technology Content Creator",
      detail: "Creator and developer of educational and technology-focused content inspiring curiosity and innovation."
    }
  ];

  const PILLARS = [
    {
      num: "01",
      icon: "💰",
      title: "Affordable Fees",
      desc: "Quality education at economical and budget-friendly rates, making learning accessible to more families."
    },
    {
      num: "02",
      icon: "📘",
      title: "Quality Learning",
      desc: "Educational content designed to make concepts easier to understand."
    },
    {
      num: "03",
      icon: "🌱",
      title: "Student Development",
      desc: "Encouraging confidence, creativity and independent thinking."
    },
    {
      num: "04",
      icon: "🌍",
      title: "Accessible Education",
      desc: "Making valuable learning opportunities available to students from different backgrounds."
    },
    {
      num: "05",
      icon: "🤖",
      title: "Future-Oriented Learning",
      desc: "Encouraging students to explore technology, science and emerging fields."
    },
    {
      num: "06",
      icon: "⭐",
      title: "Value for Money",
      desc: "Providing meaningful educational opportunities without placing unnecessary financial pressure on families."
    }
  ];

  let animId = null;
  function stopBackdrop() {
    if (animId) { cancelAnimationFrame(animId); animId = null; }
  }

  function startHeroParticles(canvas) {
    stopBackdrop();
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(300, Math.floor(r.width));
      canvas.height = Math.max(220, Math.floor(r.height));
    };
    resize();
    const pts = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.2 + Math.random() * 2.2,
      c: i % 3 === 0 ? "rgba(253,224,71,0.55)" : i % 3 === 1 ? "rgba(103,232,249,0.5)" : "rgba(165,180,252,0.5)"
    }));
    const tick = () => {
      if (!canvas.isConnected) { stopBackdrop(); return; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 105) {
            ctx.strokeStyle = `rgba(148,163,184,${(1 - d / 105) * 0.14})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(tick);
    };
    tick();
  }

  function render(el, { onNavigate, toast } = {}) {
    stopBackdrop();
    const subjectCount = (window.ATLAS_SUBJECTS || []).length || 20;
    const lessonCount = (window.ATLAS_SUBJECTS || []).reduce((acc, s) => acc + (s.lessons?.length || 0), 0) || 142;
    const labCount = window.AtlasLabs?.LAB_CATALOG?.length || 14;
    const email = window.ATLAS_CONFIG?.contactEmail || "worldofmanvik.management@gmail.com";

    el.innerHTML = `
      <div class="dir-page">
        <!-- HERO BANNER -->
        <section class="dir-hero">
          <canvas id="dirHeroCanvas" class="dir-hero-canvas"></canvas>
          <div class="dir-hero-inner">
            <div class="dir-kicker-row">
              <span class="dir-kicker">👑 Director's Official Page</span>
              <span class="dir-kicker soft">World of Manvik Management Company &amp; Co.</span>
            </div>
            <h1 class="dir-hero-title">ATLAS ACADEMY – QUALITY EDUCATION, AFFORDABLE FOR EVERYONE</h1>
            <p class="dir-hero-sub">
              Led by <strong>Manvik Talukdar</strong> — building a future where knowledge has no boundaries and financial limitations never become a barrier to learning.
            </p>
            <div class="dir-pill-row">
              <span class="dir-tag">📚 World of Manvik</span>
              <span class="dir-tag">✨ The ManvikVerse</span>
              <span class="dir-tag">🥇 OGO Math Rank 1</span>
              <span class="dir-tag">🧮 Guru Abacus State Winner 2024</span>
            </div>
            <div class="dir-hero-actions">
              <button class="btn btn-primary" id="dirExploreCourses">🎓 Explore Courses</button>
              <button class="btn btn-light" id="dirScrollLetter">💌 Read Message of Gratitude</button>
              <button class="btn btn-light" id="dirPrintBtn">🖨 Print Profile</button>
            </div>
          </div>
          <div class="dir-crest-card">
            <div style="width:136px;height:136px;margin:0 auto 14px;border-radius:50%;padding:4px;background:linear-gradient(135deg,#fde047 0%,#f59e0b 52%,#38bdf8 100%);box-shadow:0 0 0 5px rgba(253,224,71,0.18),0 14px 30px rgba(0,0,0,0.42)">
              <div style="width:100%;height:100%;border-radius:50%;overflow:hidden;background:#e0f7fa">
                <img src="./assets/manvik-talukdar.jpg?v=74" alt="Manvik Talukdar — Director &amp; Founder of Atlas Academy" style="width:100%;height:100%;object-fit:cover;object-position:center 28%;transform:scale(1.12);display:block" />
              </div>
            </div>
            <div class="dir-crest-name">Manvik Talukdar</div>
            <div class="dir-crest-role">Director &amp; Founder</div>
            <div class="dir-crest-org">World of Manvik • The ManvikVerse</div>
            <div class="dir-crest-divider"></div>
            <div class="dir-crest-quote">"Education should be a right, not a luxury."</div>
          </div>
        </section>

        <!-- LIVE PLATFORM IMPACT STRIP -->
        <section class="dir-stats">
          <div class="card dir-stat"><div class="dir-stat-val">${subjectCount}+</div><div class="dir-stat-lbl">Complete Subjects</div></div>
          <div class="card dir-stat"><div class="dir-stat-val">${lessonCount}+</div><div class="dir-stat-lbl">Interactive Lessons</div></div>
          <div class="card dir-stat"><div class="dir-stat-val">${labCount}</div><div class="dir-stat-lbl">Live Virtual Labs</div></div>
          <div class="card dir-stat"><div class="dir-stat-val">₹1</div><div class="dir-stat-lbl">Winter Special Course</div></div>
        </section>

        <!-- ABOUT ATLAS ACADEMY -->
        <section class="card dir-section">
          <div class="dir-section-head">
            <span class="dir-sec-icon" style="background:rgba(99,102,241,0.18); color:#818cf8">🏛️</span>
            <div>
              <div class="dir-sec-kicker">OUR MISSION &amp; VISION</div>
              <h2>About Atlas Academy</h2>
            </div>
          </div>
          <div class="dir-about-grid">
            <div>
              <p class="dir-prose">
                Atlas Academy is an educational initiative dedicated to making quality learning accessible, engaging and affordable for students. Its vision is to create an environment where students can explore knowledge, develop essential skills, discover their potential and prepare themselves for a successful future.
              </p>
              <p class="dir-prose" style="margin-bottom:0">
                With a focus on quality education, student development and practical learning, Atlas Academy aims to make education beneficial for learners from different backgrounds.
              </p>
            </div>
            <div class="dir-vision-box">
              <div class="dir-vb-label">Core Philosophy</div>
              <div class="dir-vb-quote">“Education should be a right, not a luxury.”</div>
              <div class="dir-vb-chips">
                <span>Accessible</span><span>Engaging</span><span>Affordable</span><span>Practical</span>
              </div>
            </div>
          </div>
        </section>

        <!-- INTRODUCING MANVIK TALUKDAR -->
        <section class="card dir-section">
          <div class="dir-section-head">
            <span class="dir-sec-icon" style="background:rgba(250,204,21,0.18); color:#facc15">🌟</span>
            <div>
              <div class="dir-sec-kicker">FOUNDER &amp; YOUNG INNOVATOR</div>
              <h2>Introducing Manvik Talukdar</h2>
            </div>
          </div>

          <div class="dir-bio-wrap">
            <div class="dir-bio-main">
              <p class="dir-prose">
                Manvik Talukdar is a young student, educational content creator and aspiring innovator with a strong passion for academics, technology, science, artificial intelligence and entrepreneurship.
              </p>
              <p class="dir-prose">
                With <strong>School Rank 1 in OGO Mathematics (27/30)</strong> and several extracurricular achievements, Manvik has demonstrated a commitment to academic excellence and continuous learning.
              </p>
              <p class="dir-prose" style="margin-bottom:0">
                Manvik believes that education should go beyond textbooks and encourage curiosity, creativity, critical thinking and innovation.
              </p>
            </div>
            <div class="dir-score-highlight">
              <div class="dir-sh-icon">🏆</div>
              <div class="dir-sh-rank">RANK #1</div>
              <div class="dir-sh-title">OGO Mathematics</div>
              <div class="dir-sh-score">27 / 30</div>
              <div class="dir-sh-sub">School Topper</div>
            </div>
          </div>

          <h3 class="dir-subhead">Achievements &amp; Honors</h3>
          <div class="dir-ach-grid">
            ${ACHIEVEMENTS.map(a => `
              <div class="dir-ach-card" style="--ach-c:${a.accent}">
                <div class="dir-ach-top">
                  <span class="dir-ach-icon">${a.icon}</span>
                  <span class="dir-ach-badge">${a.badge}</span>
                </div>
                <div class="dir-ach-title">${a.title}</div>
                <div class="dir-ach-detail">${a.detail}</div>
              </div>
            `).join("")}
          </div>
        </section>

        <!-- WHY CHOOSE ATLAS ACADEMY? -->
        <section class="card dir-section">
          <div class="dir-section-head">
            <span class="dir-sec-icon" style="background:rgba(16,185,129,0.18); color:#34d399">💎</span>
            <div>
              <div class="dir-sec-kicker">THE ATLAS ADVANTAGE</div>
              <h2>Why Choose Atlas Academy?</h2>
            </div>
          </div>
          <p class="dir-prose">Atlas Academy aims to provide students with several important advantages:</p>
          <div class="dir-pillar-grid">
            ${PILLARS.map(p => `
              <div class="dir-pillar-card">
                <div class="dir-pillar-top">
                  <span class="dir-pillar-num">${p.num}</span>
                  <span class="dir-pillar-icon">${p.icon}</span>
                </div>
                <div class="dir-pillar-title">${p.title}</div>
                <div class="dir-pillar-desc">${p.desc}</div>
              </div>
            `).join("")}
          </div>
          <div class="dir-philosophy-banner">
            <div class="dir-pb-kicker">OUR PHILOSOPHY</div>
            <div class="dir-pb-text">Our philosophy is simple: <strong>Education should be a right, not a luxury.</strong></div>
          </div>
        </section>

        <!-- MESSAGE OF GRATITUDE + OFFICIAL E-SIGNATURE -->
        <section class="dir-letter-card" id="dirLetterSection">
          <div class="dir-letter-badge">OFFICIAL MESSAGE • DIRECTOR'S DESK</div>
          <h2 class="dir-letter-title">A Message of Gratitude</h2>

          <div class="dir-letter-body">
            <p>I sincerely thank Atlas Academy for its educational vision and its commitment to making learning more accessible and affordable.</p>
            <p>I believe that initiatives like Atlas Academy can contribute meaningfully to the future of education and empower the next generation of learners.</p>
            <p>Let us work towards a future where knowledge has no boundaries and financial limitations never become a barrier to learning.</p>
            <p class="dir-letter-thanks"><strong>Thank you!</strong></p>
          </div>

          <div class="dir-sig-row">
            <div class="dir-sig-block">
              <svg class="dir-sig-svg" viewBox="0 0 340 88" width="280" height="72" aria-label="Manvik Talukdar E-Signature">
                <defs>
                  <linearGradient id="dirSigGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#fde047"/>
                    <stop offset="55%" stop-color="#67e8f9"/>
                    <stop offset="100%" stop-color="#a5b4fc"/>
                  </linearGradient>
                </defs>
                <path class="dir-sig-path" d="M 18 68 C 25 14, 45 10, 53 64 C 61 20, 79 12, 85 62 C 97 46, 109 44, 121 60 M 141 28 C 163 20, 201 18, 227 22 M 173 22 C 167 50, 161 68, 175 66 C 193 64, 207 40, 219 62 C 233 68, 251 42, 267 60 C 281 68, 298 58, 311 48"
                  fill="none" stroke="url(#dirSigGrad)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M 12 79 Q 165 70, 318 76" fill="none" stroke="rgba(103,232,249,0.6)" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <div class="dir-sig-name">Manvik Talukdar</div>
              <div class="dir-sig-roles">
                Educational Content Creator | Founder &amp; Creator of World of Manvik | Creator of The ManvikVerse | Young Academic Achiever | Aspiring Innovator &amp; Entrepreneur
              </div>
              <div class="dir-sig-company">World of Manvik Management Company &amp; Co.</div>
            </div>

            <div class="dir-seal-block">
              <div class="dir-gold-seal">
                <span>OFFICIAL</span>
                <strong>DIRECTOR</strong>
                <span>ATLAS ACADEMY</span>
              </div>
            </div>
          </div>

          <div class="dir-letter-actions">
            <button class="btn btn-primary" id="dirWinterBtn">❄️ Winter Special Course (₹1)</button>
            <button class="btn btn-light" id="dirContactBtn">📧 Contact (${email})</button>
            <button class="btn btn-light" id="dirCopyBtn">📋 Copy Director's Bio</button>
            <button class="btn btn-light" id="dirVideosBtn">🎬 Watch Kaaji 3D Videos</button>
          </div>
        </section>
      </div>
    `;

    startHeroParticles(el.querySelector("#dirHeroCanvas"));

    el.querySelector("#dirExploreCourses")?.addEventListener("click", () => onNavigate?.("courses"));
    el.querySelector("#dirWinterBtn")?.addEventListener("click", () => onNavigate?.("courses"));
    el.querySelector("#dirContactBtn")?.addEventListener("click", () => onNavigate?.("contact"));
    el.querySelector("#dirVideosBtn")?.addEventListener("click", () => onNavigate?.("videos"));
    el.querySelector("#dirScrollLetter")?.addEventListener("click", () => {
      el.querySelector("#dirLetterSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    el.querySelector("#dirPrintBtn")?.addEventListener("click", () => window.print());
    el.querySelector("#dirCopyBtn")?.addEventListener("click", async () => {
      const bio = [
        "ATLAS ACADEMY – QUALITY EDUCATION, AFFORDABLE FOR EVERYONE",
        "",
        "Manvik Talukdar — Educational Content Creator | Founder & Creator of World of Manvik | Creator of The ManvikVerse | Young Academic Achiever | Aspiring Innovator & Entrepreneur",
        "World of Manvik Management Company & Co.",
        "",
        "Achievements:",
        "- School Rank 1 in OGO Mathematics (27/30)",
        "- State Winner – Guru Abacus 2024",
        "- Third Place – Inter-School Quiz Competition",
        "- First Place – Whizzkids Online Speech Competition 2023",
        "- Creator of World of Manvik and The ManvikVerse",
        "- Creator and developer of educational and technology-focused content",
        "",
        "Our philosophy is simple: Education should be a right, not a luxury.",
        `Contact: ${email}`
      ].join("\n");
      try {
        await navigator.clipboard.writeText(bio);
        toast?.("Director's bio copied to clipboard!", "success");
      } catch (_) {
        toast?.("Could not copy automatically — please copy from the page.", "warn");
      }
    });
  }

  window.AtlasDirector = { render, stop: stopBackdrop };
})();
