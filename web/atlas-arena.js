/* =====================================================================
   ATLAS ACADEMY — Atlas Arena (6 New Community & Gamified Pillars)
   1. Atlas Global Leaderboard (rankings based on learning achievements)
   2. Daily Brain Challenge (a new puzzle every day + streak + archive)
   3. Atlas Science Fair (student project showcase, submit & upvote)
   4. Inter-School Championship (school rankings, fixtures & live quiz match)
   5. Atlas Hall of Fame (honors + dynamic milestone induction)
   6. Mission-Based Learning (tiered missions unlocking Levels 1–6)
   ===================================================================== */

window.AtlasArena = (() => {
  const STORE_KEY = "atlas_arena_state_v1";

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function loadStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
      return {
        dailySolved: s.dailySolved && typeof s.dailySolved === "object" ? s.dailySolved : {},
        dailyStreak: Number(s.dailyStreak || 0),
        lastDailyDate: s.lastDailyDate || "",
        userProjects: Array.isArray(s.userProjects) ? s.userProjects : [],
        likedProjects: s.likedProjects && typeof s.likedProjects === "object" ? s.likedProjects : {},
        mySchool: s.mySchool || "Atlas Academy Scholars",
        schoolPoints: s.schoolPoints && typeof s.schoolPoints === "object" ? s.schoolPoints : {},
        customSchools: Array.isArray(s.customSchools) ? s.customSchools : [],
        registeredEvents: s.registeredEvents && typeof s.registeredEvents === "object" ? s.registeredEvents : {},
        matchesPlayed: Number(s.matchesPlayed || 0),
        claimedMissions: s.claimedMissions && typeof s.claimedMissions === "object" ? s.claimedMissions : {}
      };
    } catch (_) {
      return {
        dailySolved: {}, dailyStreak: 0, lastDailyDate: "",
        userProjects: [], likedProjects: {},
        mySchool: "Atlas Academy Scholars", schoolPoints: {}, customSchools: [],
        registeredEvents: {}, matchesPlayed: 0, claimedMissions: {}
      };
    }
  }

  function saveStore(st) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  /* -------------------------------------------------------------------
     SEED DATA
     ------------------------------------------------------------------- */
  const GLOBAL_LEADERS = [
    { name: "Manvik Talukdar", school: "Atlas Academy • Assam", region: "Assam & NE", xp: 4820, lessons: 86, streak: 42, badge: "👑 Founder", avatar: "MT" },
    { name: "Ananya Sharma", school: "DPS Guwahati", region: "Assam & NE", xp: 4390, lessons: 74, streak: 31, badge: "⚡ Olympiad Star", avatar: "AS" },
    { name: "Rohan Verma", school: "KV IIT Bombay", region: "All India", xp: 4120, lessons: 69, streak: 28, badge: "🔬 Lab Master", avatar: "RV" },
    { name: "Tejash Bhuyan", school: "Atlas Academy • Assam", region: "Assam & NE", xp: 3890, lessons: 61, streak: 26, badge: "🏅 Ambassador", avatar: "TB" },
    { name: "Priya Nair", school: "National Public School, Bengaluru", region: "All India", xp: 3640, lessons: 58, streak: 22, badge: "🧮 Abacus Pro", avatar: "PN" },
    { name: "Aarav Das", school: "Cotton Collegiate, Guwahati", region: "Assam & NE", xp: 3280, lessons: 52, streak: 19, badge: "💻 Coder", avatar: "AD" },
    { name: "Ishita Banerjee", school: "La Martiniere, Kolkata", region: "All India", xp: 2940, lessons: 49, streak: 17, badge: "🚀 Space Buff", avatar: "IB" },
    { name: "Kabir Singh", school: "Modern School, New Delhi", region: "All India", xp: 2610, lessons: 44, streak: 14, badge: "🎯 Quiz Ace", avatar: "KS" },
    { name: "Meera Joshi", school: "Fergusson Junior, Pune", region: "All India", xp: 2150, lessons: 38, streak: 11, badge: "📚 Scholar", avatar: "MJ" },
    { name: "Devansh Kalita", school: "Maria's Public School, Guwahati", region: "Assam & NE", xp: 1740, lessons: 31, streak: 9, badge: "✨ Rising Star", avatar: "DK" },
    { name: "Sneha Iyer", school: "PSBB, Chennai", region: "All India", xp: 1320, lessons: 24, streak: 7, badge: "🧪 Curious Mind", avatar: "SI" },
    { name: "Arjun Rao", school: "Sainik School, Hyderabad", region: "All India", xp: 880, lessons: 16, streak: 5, badge: "🌱 Explorer", avatar: "AR" }
  ];

  const DAILY_PUZZLES = [
    { cat: "Math Logic", title: "The Missing Step", q: "Find the next number in the sequence: 2, 6, 12, 20, 30, ?", opts: ["36", "40", "42", "44"], ans: 2, hint: "Look at the differences: +4, +6, +8, +10...", exp: "The formula is n(n+1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, so 6×7 = 42!" },
    { cat: "Physics", title: "Feather vs. Coin", q: "In a perfect vacuum chamber on Earth, if you drop a feather and a heavy iron ball from the same height at the same time, what happens?", opts: ["Iron ball hits first", "Feather hits first", "Both hit at the exact same time", "Neither falls"], ans: 2, hint: "Think about what normally slows down a feather in air.", exp: "With zero air resistance, gravitational acceleration (g ≈ 9.8 m/s²) acts equally on all masses — both land together!" },
    { cat: "Coding Logic", title: "Loop Count", q: "How many times does this loop print 'Atlas'? for i in range(2, 10, 2): print('Atlas')", opts: ["3", "4", "5", "8"], ans: 1, hint: "List the values of i starting at 2, stepping by 2, stopping before 10.", exp: "i takes values 2, 4, 6, 8 — that is exactly 4 iterations!" },
    { cat: "Chemistry", title: "The Lightest Element", q: "Which element has atomic number 1 and powers the nuclear fusion inside our Sun?", opts: ["Helium", "Oxygen", "Hydrogen", "Carbon"], ans: 2, hint: "It has just 1 proton in its nucleus.", exp: "Hydrogen (H, Z=1) fuses into Helium inside stars, releasing enormous energy!" },
    { cat: "Brain Teaser", title: "Clock Hands", q: "How many times in a single 12-hour period do the hour and minute hands of a clock overlap?", opts: ["10", "11", "12", "13"], ans: 1, hint: "They meet once every ~65.45 minutes, not every 60.", exp: "The hands overlap exactly 11 times in 12 hours (the 11:55–12:05 overlap counts as 12:00 once)." },
    { cat: "Space", title: "Fastest Planet", q: "Which planet completes one full orbit around the Sun in just 88 Earth days?", opts: ["Venus", "Mercury", "Mars", "Earth"], ans: 1, hint: "Closest to the Sun means shortest path and fastest speed.", exp: "Mercury zips around the Sun at ~47.4 km/s, taking only 88 Earth days!" },
    { cat: "Abacus Mental Math", title: "Quick Complement", q: "Using the 10-complement trick, what is 87 + 98 + 15?", opts: ["190", "195", "200", "205"], ans: 2, hint: "Round 98 to 100 − 2, and pair 87 + 13 = 100!", exp: "87 + (100 − 2) + 15 = 185 + 15 = 200!" },
    { cat: "Biology", title: "Powerhouse Organelle", q: "Which organelle inside eukaryotic cells generates most of the cell's ATP energy?", opts: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Body"], ans: 2, hint: "It has a double membrane with folded inner cristae.", exp: "Mitochondria carry out cellular respiration to produce ATP!" },
    { cat: "Olympiad Number", title: "Last Digit Power", q: "What is the units (last) digit of 7⁴?", opts: ["1", "3", "7", "9"], ans: 0, hint: "7² = 49, now square the last digit 9.", exp: "7⁴ = 49² → ends in 9×9 = 81 → units digit is 1!" },
    { cat: "Word Logic", title: "Odd One Out", q: "Which of these does NOT belong with the others?", opts: ["Triangle", "Hexagon", "Sphere", "Pentagon"], ans: 2, hint: "Count dimensions: 2D vs 3D.", exp: "Triangle, Hexagon, and Pentagon are flat 2D polygons, while a Sphere is a 3D solid!" },
    { cat: "Geography", title: "Zero Latitude", q: "Which imaginary line divides the Earth into the Northern and Southern Hemispheres?", opts: ["Prime Meridian", "Tropic of Cancer", "Equator", "Arctic Circle"], ans: 2, hint: "Its latitude is exactly 0°.", exp: "The Equator (0° latitude) separates North from South!" },
    { cat: "Probability", title: "Two Fair Coins", q: "If you toss two fair coins together, what is the probability of getting at least ONE head?", opts: ["1/4", "1/2", "3/4", "2/3"], ans: 2, hint: "List all 4 outcomes: HH, HT, TH, TT.", exp: "3 of 4 outcomes (HH, HT, TH) have at least one head → probability = 3/4!" }
  ];

  const SEED_PROJECTS = [
    { id: "sf-1", title: "Solar-Powered Smart Irrigation Sensor", author: "Aarav Das", grade: "Class 9", school: "Cotton Collegiate, Guwahati", cat: "Environment", icon: "🌱", likes: 48, hypothesis: "Soil moisture feedback with a solar pump can cut garden water waste by over 40%.", method: "Paired a capacitive moisture sensor with a relay-driven mini pump powered by a 6V solar panel.", result: "Saved 46% water across a 14-day school garden trial while keeping soil evenly hydrated." },
    { id: "sf-2", title: "Homemade Spectrophotometer Using a CD", author: "Ananya Sharma", grade: "Class 10", school: "DPS Guwahati", cat: "Physics", icon: "🌈", likes: 62, hypothesis: "A discarded CD acts as a diffraction grating to compare absorption spectra of colored liquids.", method: "Built a dark cardboard slit box with a CD angled at 45° and photographed spectra with a smartphone camera.", result: "Clearly separated chlorophyll red/blue bands and distinguished turmeric vs saffron dyes." },
    { id: "sf-3", title: "Natural pH Indicator Strips from Hibiscus", author: "Meera Joshi", grade: "Class 7", school: "Fergusson Junior, Pune", cat: "Chemistry", icon: "🧪", likes: 39, hypothesis: "Anthocyanin pigment in hibiscus petals works as a reliable acid-base test paper.", method: "Extracted petal juice in warm water, soaked filter paper strips, dried them, and tested lemon, soap, vinegar & water.", result: "Bright pink in acids (pH < 4), purple in neutral water, and green in strong bases (pH > 9)!" },
    { id: "sf-4", title: "AI Sign-Language Alphabet Flash Recognizer", author: "Rohan Verma", grade: "Class 11", school: "KV IIT Bombay", cat: "Coding & AI", icon: "🤖", likes: 74, hypothesis: "Hand-landmark coordinates can classify basic fingerspelling gestures in real time on a laptop.", method: "Mapped finger angle ratios across 10 letters and tested lighting robustness with classmates.", result: "Achieved 91% accuracy on 200 test signs and runs smoothly in a standard web browser." },
    { id: "sf-5", title: "Moon Crater Depth Model with Oblique Light", author: "Ishita Banerjee", grade: "Class 8", school: "La Martiniere, Kolkata", cat: "Space", icon: "🌙", likes: 44, hypothesis: "Shadow lengths inside flour craters reveal exact crater depth using simple trigonometry.", method: "Dropped marbles from 3 heights into cocoa-dusted flour, shone a torch at 20°, and applied depth = shadow × tan(20°).", result: "Matched ruler-measured depths within ±1.2 mm across 12 crater trials!" },
    { id: "sf-6", title: "Micro-Plastic Filter from Banana Peel Carbon", author: "Priya Nair", grade: "Class 9", school: "NPS Bengaluru", cat: "Biology", icon: "♻️", likes: 56, hypothesis: "Dried carbonized banana peel layered with sand traps fine suspended fibers from greywater.", method: "Constructed a 3-layer bottle filter (pebble, sand, peel bio-char) and compared turbidity before/after.", result: "Removed 78% of visible suspended particles and improved water clarity dramatically." }
  ];

  const SEED_SCHOOLS = [
    { name: "Atlas Academy Scholars", city: "Assam • Global", pts: 1420, members: 48, wins: 5, badge: "👑 Host" },
    { name: "DPS Guwahati", city: "Guwahati, Assam", pts: 1310, members: 36, wins: 4, badge: "🥈 Finalist" },
    { name: "KV IIT Bombay", city: "Mumbai, Maharashtra", pts: 1245, members: 32, wins: 3, badge: "🥉 Contender" },
    { name: "NPS Bengaluru", city: "Bengaluru, Karnataka", pts: 1120, members: 29, wins: 3, badge: "⚡ Rising" },
    { name: "Cotton Collegiate", city: "Guwahati, Assam", pts: 985, members: 24, wins: 2, badge: "🔬 STEM" },
    { name: "La Martiniere", city: "Kolkata, West Bengal", pts: 910, members: 21, wins: 2, badge: "📚 Quiz" }
  ];

  const CHAMPIONSHIP_EVENTS = [
    { id: "ev-stem", title: "Assam Inter-School STEM Cup 2027", date: "Jan 18, 2027", mode: "Online Live", prize: "Gold Trophy + Certificates", rounds: "Physics, Chemistry & Logic" },
    { id: "ev-abacus", title: "Speed Abacus & Mental Math Showdown", date: "Feb 2, 2027", mode: "Online Timed", prize: "Champion Medals + ₹500 Voucher", rounds: "3 Flash Anzan Rounds" },
    { id: "ev-code", title: "National Student AI & Coding Bowl", date: "Feb 21, 2027", mode: "Online Team", prize: "Featured on Hall of Fame", rounds: "Python, HTML & AI Pitch" },
    { id: "ev-olymp", title: "Atlas Grand Olympiad Championship", date: "Mar 14, 2027", mode: "All India Online", prize: "Grand Shield + Scholarships", rounds: "Maths, Science & GK" }
  ];

  const SCHOOL_MATCH_QS = [
    { q: "What is the SI unit of electric current?", opts: ["Volt", "Ampere", "Ohm", "Watt"], ans: 1 },
    { q: "Which Indian mathematician famously discovered the Hardy-Ramanujan number 1729?", opts: ["Aryabhata", "Bhaskara II", "Srinivasa Ramanujan", "C.V. Raman"], ans: 2 },
    { q: "Which gas makes up approximately 78% of Earth's atmosphere?", opts: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"], ans: 2 },
    { q: "What is the value of √225 + 15?", opts: ["25", "30", "35", "40"], ans: 1 },
    { q: "Which planet has the Great Red Spot storm?", opts: ["Mars", "Saturn", "Jupiter", "Neptune"], ans: 2 },
    { q: "In HTML, which tag creates a clickable hyperlink?", opts: ["<link>", "<a>", "<href>", "<url>"], ans: 1 }
  ];

  const HALL_HONOREES = [
    {
      tier: "gold", icon: "👑", name: "Manvik Talukdar", role: "Founder & Academic Trailblazer",
      org: "World of Manvik Management Company & Co.",
      honors: [
        "School Rank 1 in OGO Mathematics (27/30)",
        "State Winner – Guru Abacus 2024",
        "First Place – Whizzkids Online Speech Competition 2023",
        "Third Place – Inter-School Quiz Competition",
        "Creator of World of Manvik & The ManvikVerse"
      ],
      nav: "director"
    },
    {
      tier: "gold", icon: "🏅", name: "Tejash Bhuyan", role: "Brand Ambassador & U-8 Skating Champion",
      org: "Indian Skating Team • Jakarta Bound",
      honors: [
        "3 Gold Medals in Assam Skating Competitions",
        "Silver Medal – 26th National Speed Skating Championship 2026",
        "Selected for the Indian Skating Team",
        "Representing India at his first international challenge in Jakarta"
      ],
      nav: "ambassador"
    },
    {
      tier: "silver", icon: "🔬", name: "Ananya Sharma", role: "Top Science Fair Innovator",
      org: "DPS Guwahati",
      honors: ["Winner – DIY CD Spectrophotometer Showcase", "31-Day Learning Streak", "Top 2 Global Leaderboard"],
      nav: null
    },
    {
      tier: "bronze", icon: "🤖", name: "Rohan Verma", role: "AI Coding Champion",
      org: "KV IIT Bombay",
      honors: ["Built Real-Time Sign Language Recognizer", "18+ Interactive Labs Completed", "Top 3 Global Leaderboard"],
      nav: null
    }
  ];

  /* -------------------------------------------------------------------
     MISSION-BASED LEARNING LEVELS (Auto-tracked from real app state!)
     ------------------------------------------------------------------- */
  function buildMissions(appState, arena) {
    const lessons = (appState?.completedLessons || []).length;
    const labs = (appState?.labsTried || []).length;
    const qs = Number(appState?.questionsAnswered || 0);
    const xp = Number(appState?.xp || 0);
    const streak = Number(appState?.streak || 1);
    const dailyCount = Object.keys(arena.dailySolved || {}).length;
    const projCount = (arena.userProjects || []).length;
    const matches = Number(arena.matchesPlayed || 0);

    return [
      {
        level: 1, title: "Level 1 • Atlas Cadet", badge: "🌱", color: "#10b981",
        missions: [
          { id: "m1-l1", label: "Complete your first lesson", cur: lessons, target: 1, xp: 40, go: "library" },
          { id: "m1-d1", label: "Solve 1 Daily Brain Challenge", cur: dailyCount, target: 1, xp: 50, tab: "daily" },
          { id: "m1-q3", label: "Answer 3 quiz questions", cur: qs, target: 3, xp: 35, go: "quiz" }
        ]
      },
      {
        level: 2, title: "Level 2 • Lab Explorer", badge: "🧪", color: "#06b6d4",
        missions: [
          { id: "m2-l3", label: "Complete 3 lessons", cur: lessons, target: 3, xp: 60, go: "library" },
          { id: "m2-lab1", label: "Explore 1 Interactive Lab", cur: labs, target: 1, xp: 55, go: "labs" },
          { id: "m2-xp200", label: "Earn 200 total XP", cur: xp, target: 200, xp: 45, go: "dashboard" }
        ]
      },
      {
        level: 3, title: "Level 3 • Quiz Strategist", badge: "⚡", color: "#6366f1",
        missions: [
          { id: "m3-q15", label: "Answer 15 quiz questions", cur: qs, target: 15, xp: 80, go: "quiz" },
          { id: "m3-match", label: "Play 1 Inter-School Quiz Match", cur: matches, target: 1, xp: 75, tab: "schools" },
          { id: "m3-str3", label: "Reach a 3-day study streak", cur: streak, target: 3, xp: 65, go: "dashboard" }
        ]
      },
      {
        level: 4, title: "Level 4 • Science Innovator", badge: "🔬", color: "#f59e0b",
        missions: [
          { id: "m4-sf", label: "Submit a Science Fair project", cur: projCount, target: 1, xp: 100, tab: "fair" },
          { id: "m4-l10", label: "Complete 10 lessons", cur: lessons, target: 10, xp: 120, go: "library" },
          { id: "m4-d3", label: "Solve 3 Daily Brain Challenges", cur: dailyCount, target: 3, xp: 90, tab: "daily" }
        ]
      },
      {
        level: 5, title: "Level 5 • Olympiad Contender", badge: "🚀", color: "#ec4899",
        missions: [
          { id: "m5-xp1000", label: "Reach 1,000 total XP", cur: xp, target: 1000, xp: 150, go: "ultimate" },
          { id: "m5-l20", label: "Complete 20 lessons", cur: lessons, target: 20, xp: 160, go: "ncert" },
          { id: "m5-match3", label: "Play 3 School Matches", cur: matches, target: 3, xp: 120, tab: "schools" }
        ]
      },
      {
        level: 6, title: "Level 6 • Atlas Grandmaster", badge: "👑", color: "#eab308",
        missions: [
          { id: "m6-xp2500", label: "Reach 2,500 total XP", cur: xp, target: 2500, xp: 300, go: "dashboard" },
          { id: "m6-l40", label: "Complete 40 lessons", cur: lessons, target: 40, xp: 250, go: "library" },
          { id: "m6-str7", label: "Reach a 7-day study streak", cur: streak, target: 7, xp: 200, go: "dashboard" }
        ]
      }
    ];
  }

  /* -------------------------------------------------------------------
     MAIN VIEW RENDERER
     ------------------------------------------------------------------- */
  function render(container, { state, onSave, onNavigate, onXP, openModal, toast, initialTab = "leaderboard" }) {
    let tab = initialTab;
    let lbScope = "All India";
    let lbQuery = "";
    let fairCat = "All";
    let showSubmitForm = false;
    let activeDailyIdx = null;
    let dailyHintShown = false;
    let matchSession = null;

    const getArena = () => loadStore();

    const dayIndex = () => {
      const now = new Date();
      const days = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
      return days % DAILY_PUZZLES.length;
    };

    const paint = () => {
      const arena = getArena();
      const meName = (state?.studentName || "You (Atlas Scholar)").trim();
      const meXP = Number(state?.xp || 0);
      const meLessons = (state?.completedLessons || []).length;
      const meStreak = Number(state?.streak || 1);

      const TABS = [
        { id: "leaderboard", label: "🏆 Global Leaderboard" },
        { id: "daily", label: "🧩 Daily Brain Challenge" },
        { id: "fair", label: "🔬 Atlas Science Fair" },
        { id: "schools", label: "🏫 Inter-School Championship" },
        { id: "hall", label: "🏛️ Hall of Fame" },
        { id: "missions", label: "🎯 Mission-Based Learning" }
      ];

      container.innerHTML = `
        <div class="view-header">
          <div>
            <h1 class="view-title">🏆 Atlas Arena &amp; Community Hub</h1>
            <p class="view-sub">Compete globally, solve daily puzzles, showcase science projects, represent your school, celebrate top achievers &amp; unlock mission levels!</p>
          </div>
          <div class="row" style="gap:8px; flex-wrap:wrap">
            <span class="chip accent">⚡ ${meXP.toLocaleString()} XP</span>
            <span class="chip warn">🔥 ${arena.dailyStreak} Brain Streak</span>
          </div>
        </div>

        <div class="row mb-2" style="gap:7px; flex-wrap:wrap">
          ${TABS.map(t => `<button type="button" class="wc-fpill ${tab === t.id ? "active" : ""}" data-atab="${t.id}">${t.label}</button>`).join("")}
        </div>

        <div id="arenaBody"></div>
      `;

      container.querySelectorAll("[data-atab]").forEach(b => {
        b.addEventListener("click", () => { tab = b.dataset.atab; matchSession = null; dailyHintShown = false; paint(); });
      });

      const body = container.querySelector("#arenaBody");

      /* ========== 1. ATLAS GLOBAL LEADERBOARD ========== */
      if (tab === "leaderboard") {
        const initials = meName.split(/\s+/).map(w => w[0] || "").join("").slice(0, 2).toUpperCase() || "ME";
        let rows = [
          ...GLOBAL_LEADERS,
          { name: meName, school: arena.mySchool, region: "Assam & NE", xp: meXP, lessons: meLessons, streak: meStreak, badge: "⭐ You", avatar: initials, isMe: true }
        ];
        if (lbScope === "Assam & NE") rows = rows.filter(r => r.region === "Assam & NE" || r.isMe);
        if (lbScope === "My School") rows = rows.filter(r => r.school.toLowerCase().includes(arena.mySchool.toLowerCase().split(" ")[0]) || r.isMe);
        if (lbQuery.trim()) rows = rows.filter(r => r.name.toLowerCase().includes(lbQuery.toLowerCase()) || r.school.toLowerCase().includes(lbQuery.toLowerCase()));
        rows.sort((a, b) => b.xp - a.xp);
        const myRank = rows.findIndex(r => r.isMe) + 1;
        const above = myRank > 1 ? rows[myRank - 2] : null;
        const top3 = rows.slice(0, 3);

        body.innerHTML = `
          <div class="grid-3 mb-2" style="gap:12px">
            ${top3.map((r, i) => `
              <div class="card" style="text-align:center; border-color:${i === 0 ? "rgba(250,204,21,0.65)" : i === 1 ? "rgba(203,213,225,0.5)" : "rgba(217,119,6,0.55)"}; background:${i === 0 ? "linear-gradient(135deg,rgba(250,204,21,0.14),rgba(99,102,241,0.10))" : ""}">
                <div style="font-size:32px">${i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}</div>
                <div style="font-weight:850; font-size:16px; margin-top:4px">${esc(r.name)}${r.isMe ? " (You)" : ""}</div>
                <div class="muted" style="font-size:12px">${esc(r.school)}</div>
                <div style="font-size:20px; font-weight:850; color:#fde047; margin:6px 0">${r.xp.toLocaleString()} XP</div>
                <span class="chip ${i === 0 ? "warn" : "primary"}">${esc(r.badge)}</span>
              </div>
            `).join("")}
          </div>

          <div class="card mb-2" style="background:linear-gradient(125deg,rgba(16,185,129,0.14),rgba(6,182,212,0.10)); border-color:rgba(16,185,129,0.38)">
            <div class="row-between" style="flex-wrap:wrap; gap:10px">
              <div>
                <strong>Your Live Rank: #${myRank || "—"}</strong> • ${meXP.toLocaleString()} XP • ${meLessons} lessons • ${meStreak}-day streak
                <div class="muted" style="font-size:12.5px">${above ? `Earn ${(above.xp - meXP + 1).toLocaleString()} more XP to pass ${esc(above.name)}!` : "You're at the #1 spot in this view! Keep shining! 👑"}</div>
              </div>
              <div class="row" style="gap:6px; flex-wrap:wrap">
                <button class="btn btn-sm btn-primary" id="lbGoMissions">Earn XP via Missions →</button>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="row-between mb-2" style="flex-wrap:wrap; gap:8px">
              <div class="row" style="gap:6px; flex-wrap:wrap">
                ${["All India", "Assam & NE", "My School"].map(s => `<button type="button" class="wc-fpill ${lbScope === s ? "active" : ""}" data-lbs="${s}">${s}</button>`).join("")}
              </div>
              <input id="lbSearch" type="search" value="${esc(lbQuery)}" placeholder="Search scholar or school..." style="padding:6px 10px; font-size:12.5px; min-width:210px" />
            </div>
            <div style="overflow-x:auto">
              <table style="width:100%; border-collapse:collapse; font-size:13.5px">
                <thead>
                  <tr style="text-align:left; border-bottom:1px solid var(--border); color:var(--muted)">
                    <th style="padding:8px">Rank</th><th style="padding:8px">Scholar</th><th style="padding:8px">School</th><th style="padding:8px">Lessons</th><th style="padding:8px">Streak</th><th style="padding:8px; text-align:right">XP</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows.map((r, i) => `
                    <tr style="border-bottom:1px solid rgba(255,255,255,0.06); background:${r.isMe ? "rgba(99,102,241,0.2)" : ""}">
                      <td style="padding:10px 8px; font-weight:800">${i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : "#" + (i + 1)}</td>
                      <td style="padding:10px 8px"><strong>${esc(r.name)}</strong> ${r.isMe ? `<span class="chip success" style="font-size:10px">YOU</span>` : ""}</td>
                      <td style="padding:10px 8px" class="muted">${esc(r.school)}</td>
                      <td style="padding:10px 8px">${r.lessons}</td>
                      <td style="padding:10px 8px">🔥 ${r.streak}d</td>
                      <td style="padding:10px 8px; text-align:right; font-weight:800; color:#fde047">${r.xp.toLocaleString()}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `;
        body.querySelector("#lbGoMissions").onclick = () => { tab = "missions"; paint(); };
        body.querySelectorAll("[data-lbs]").forEach(b => b.onclick = () => { lbScope = b.dataset.lbs; paint(); });
        body.querySelector("#lbSearch").oninput = e => { lbQuery = e.target.value; paint(); body.querySelector("#lbSearch")?.focus(); };
      }

      /* ========== 2. DAILY BRAIN CHALLENGE ========== */
      if (tab === "daily") {
        const today = todayKey();
        const tIdx = dayIndex();
        const pIdx = activeDailyIdx !== null ? activeDailyIdx : tIdx;
        const p = DAILY_PUZZLES[pIdx];
        const isToday = pIdx === tIdx;
        const solvedToday = Boolean(arena.dailySolved[today]);
        const answeredRecord = isToday ? arena.dailySolved[today] : null;

        body.innerHTML = `
          <div class="grid-2" style="gap:14px; align-items:start">
            <div class="card" style="border-color:rgba(99,102,241,0.48)">
              <div class="row-between mb-1" style="flex-wrap:wrap; gap:6px">
                <span class="chip primary">${isToday ? `TODAY • ${today}` : `ARCHIVE PUZZLE #${pIdx + 1}`}</span>
                <span class="chip accent">${esc(p.cat)}</span>
              </div>
              <h2 style="margin:6px 0 10px">${esc(p.title)}</h2>
              <p style="font-size:16px; line-height:1.55; margin-bottom:14px">${esc(p.q)}</p>
              <div id="dailyOpts" style="display:flex; flex-direction:column; gap:8px">
                ${p.opts.map((o, i) => `
                  <button type="button" class="quiz-opt ${answeredRecord ? (i === p.ans ? "correct" : (answeredRecord.picked === i ? "wrong" : "")) : ""}" data-dopt="${i}" ${answeredRecord ? "disabled" : ""}>
                    <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
                    <span>${esc(o)}</span>
                  </button>
                `).join("")}
              </div>
              <div class="row mt-2" style="gap:8px; flex-wrap:wrap">
                <button type="button" class="btn btn-sm" id="dailyHintBtn">💡 ${dailyHintShown ? "Hide Hint" : "Show Hint"}</button>
                ${!isToday ? `<button type="button" class="btn btn-sm btn-primary" id="dailyTodayBtn">Back to Today's Puzzle</button>` : ""}
              </div>
              ${dailyHintShown ? `<div class="quiz-explain mt-1"><strong>Hint:</strong> ${esc(p.hint)}</div>` : ""}
              <div id="dailyFeedback">${answeredRecord ? `<div class="quiz-explain mt-2"><strong>${answeredRecord.correct ? "Solved! +50 XP Earned 🎉" : "Great effort! Check the solution:"}</strong> ${esc(p.exp)}</div>` : ""}</div>
            </div>

            <div class="card">
              <h3 style="margin-top:0">🔥 Your Daily Brain Stats</h3>
              <div class="grid-2 mb-2" style="gap:10px">
                <div class="card" style="padding:12px; text-align:center">
                  <div style="font-size:26px; font-weight:850; color:#fde047">${arena.dailyStreak}</div>
                  <div class="muted" style="font-size:11.5px">Daily Streak</div>
                </div>
                <div class="card" style="padding:12px; text-align:center">
                  <div style="font-size:26px; font-weight:850; color:#38bdf8">${Object.keys(arena.dailySolved).length}</div>
                  <div class="muted" style="font-size:11.5px">Days Solved</div>
                </div>
              </div>
              <h4 style="margin:8px 0">Practice Puzzle Archive</h4>
              <div style="display:flex; flex-direction:column; gap:6px; max-height:280px; overflow-y:auto">
                ${DAILY_PUZZLES.map((dp, i) => `
                  <button type="button" class="lesson-list-item ${i === pIdx ? "active" : ""}" data-dpick="${i}">
                    <span style="font-size:16px">${i === tIdx ? (solvedToday ? "✅" : "⭐") : "🧩"}</span>
                    <span style="flex:1; text-align:left">
                      <div style="font-weight:700; font-size:12.5px">${esc(dp.title)} ${i === tIdx ? "(Today)" : ""}</div>
                      <div class="muted" style="font-size:11px">${esc(dp.cat)}</div>
                    </span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        `;

        body.querySelector("#dailyHintBtn").onclick = () => { dailyHintShown = !dailyHintShown; paint(); };
        body.querySelector("#dailyTodayBtn")?.addEventListener("click", () => { activeDailyIdx = null; dailyHintShown = false; paint(); });
        body.querySelectorAll("[data-dpick]").forEach(b => b.onclick = () => { activeDailyIdx = Number(b.dataset.dpick); dailyHintShown = false; paint(); });
        body.querySelectorAll("[data-dopt]").forEach(btn => {
          btn.onclick = () => {
            const picked = Number(btn.dataset.dopt);
            const ok = picked === p.ans;
            body.querySelectorAll("[data-dopt]").forEach((b, i) => {
              b.disabled = true;
              if (i === p.ans) b.classList.add("correct");
              else if (i === picked) b.classList.add("wrong");
            });
            body.querySelector("#dailyFeedback").innerHTML = `<div class="quiz-explain mt-2"><strong>${ok ? (isToday ? "Brilliant! +50 XP Earned 🎉" : "Spot on! 🎉") : "Nice try! Here's why:"}</strong> ${esc(p.exp)}</div>`;
            if (isToday && !arena.dailySolved[today]) {
              const st = getArena();
              const yest = new Date(Date.now() - 86400000);
              const yKey = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, "0")}-${String(yest.getDate()).padStart(2, "0")}`;
              st.dailySolved[today] = { picked, correct: ok, at: Date.now() };
              st.dailyStreak = st.lastDailyDate === yKey ? st.dailyStreak + 1 : 1;
              st.lastDailyDate = today;
              saveStore(st);
              if (ok) onXP?.(50, `daily:${today}`);
              else onXP?.(15, `daily:${today}`);
              toast?.(ok ? "Daily Brain Challenge solved! +50 XP!" : "Daily Brain Challenge attempted! +15 XP!", ok ? "success" : "info");
            }
          };
        });
      }

      /* ========== 3. ATLAS SCIENCE FAIR ========== */
      if (tab === "fair") {
        const allProjects = [...arena.userProjects, ...SEED_PROJECTS];
        const cats = ["All", "Physics", "Chemistry", "Biology", "Space", "Coding & AI", "Environment"];
        const list = fairCat === "All" ? allProjects : allProjects.filter(p => p.cat === fairCat);

        body.innerHTML = `
          <div class="card mb-2" style="background:linear-gradient(125deg,rgba(6,182,212,0.14),rgba(16,185,129,0.10)); border-color:rgba(6,182,212,0.4)">
            <div class="row-between" style="flex-wrap:wrap; gap:10px">
              <div>
                <h3 style="margin:0">🔬 Student Science Fair Showcase</h3>
                <p class="muted" style="margin:4px 0 0; font-size:13px">${allProjects.length} innovative projects submitted by young scientists. Share your hypothesis, method &amp; results!</p>
              </div>
              <button type="button" class="btn btn-primary" id="sfToggleForm">${showSubmitForm ? "Close Form" : "➕ Submit Your Project"}</button>
            </div>
          </div>

          ${showSubmitForm ? `
            <form id="sfForm" class="card mb-2" style="border-color:rgba(250,204,21,0.5)">
              <h3 style="margin-top:0">🚀 Showcase Your Science Project (+75 XP)</h3>
              <div class="grid-2" style="gap:10px">
                <input id="sfTitle" placeholder="Project title (e.g., Wind Turbine Blade Angle Test)" required />
                <select id="sfCat">
                  ${cats.slice(1).map(c => `<option value="${c}">${c}</option>`).join("")}
                </select>
                <input id="sfAuthor" value="${esc(state?.studentName || "")}" placeholder="Your name" required />
                <input id="sfGrade" placeholder="Class & School (e.g., Class 8, Atlas Academy)" required />
              </div>
              <textarea id="sfHyp" rows="2" placeholder="Hypothesis — What did you want to test or prove?" style="width:100%; margin-top:10px" required></textarea>
              <textarea id="sfMeth" rows="2" placeholder="Method — How did you build or test it?" style="width:100%; margin-top:8px" required></textarea>
              <textarea id="sfRes" rows="2" placeholder="Result — What did you discover?" style="width:100%; margin-top:8px" required></textarea>
              <div class="row mt-2" style="gap:8px">
                <button type="submit" class="btn btn-primary">Publish to Science Fair →</button>
                <button type="button" class="btn" id="sfCancel">Cancel</button>
              </div>
            </form>
          ` : ""}

          <div class="row mb-2" style="gap:6px; flex-wrap:wrap">
            ${cats.map(c => `<button type="button" class="wc-fpill ${fairCat === c ? "active" : ""}" data-sfc="${c}">${c}</button>`).join("")}
          </div>

          <div class="grid-2" style="gap:14px">
            ${list.map(p => {
              const liked = Boolean(arena.likedProjects[p.id]);
              const count = Number(p.likes || 0) + (liked ? 1 : 0);
              return `
                <div class="card" style="display:flex; flex-direction:column; gap:8px">
                  <div class="row-between">
                    <span class="chip accent">${esc(p.icon || "🔬")} ${esc(p.cat)}</span>
                    <button type="button" class="btn btn-sm ${liked ? "btn-primary" : ""}" data-sflike="${esc(p.id)}">${liked ? "❤️" : "🤍"} ${count}</button>
                  </div>
                  <h3 style="margin:2px 0; font-size:16.5px">${esc(p.title)}</h3>
                  <div class="muted" style="font-size:12px">👩‍🔬 <strong>${esc(p.author)}</strong> • ${esc(p.grade)} • ${esc(p.school)}</div>
                  <div style="font-size:12.8px; line-height:1.45"><strong>Hypothesis:</strong> ${esc(p.hypothesis)}</div>
                  <div style="font-size:12.8px; line-height:1.45"><strong>Result:</strong> ${esc(p.result)}</div>
                  <button type="button" class="btn btn-sm mt-1" data-sfopen="${esc(p.id)}">View Full Project Board →</button>
                </div>
              `;
            }).join("")}
          </div>
        `;

        body.querySelector("#sfToggleForm").onclick = () => { showSubmitForm = !showSubmitForm; paint(); };
        body.querySelector("#sfCancel")?.addEventListener("click", () => { showSubmitForm = false; paint(); });
        body.querySelectorAll("[data-sfc]").forEach(b => b.onclick = () => { fairCat = b.dataset.sfc; paint(); });
        body.querySelectorAll("[data-sflike]").forEach(b => b.onclick = () => {
          const st = getArena();
          const id = b.dataset.sflike;
          st.likedProjects[id] = !st.likedProjects[id];
          saveStore(st);
          paint();
        });
        body.querySelectorAll("[data-sfopen]").forEach(b => b.onclick = () => {
          const proj = allProjects.find(x => x.id === b.dataset.sfopen);
          if (!proj) return;
          openModal?.(`${proj.icon || "🔬"} ${proj.title}`, `
            <p class="muted"><strong>${esc(proj.author)}</strong> • ${esc(proj.grade)} • ${esc(proj.school)} • <span class="chip accent">${esc(proj.cat)}</span></p>
            <h4>Hypothesis</h4><p>${esc(proj.hypothesis)}</p>
            <h4>Experiment Method</h4><p>${esc(proj.method)}</p>
            <h4>Measured Result</h4><p>${esc(proj.result)}</p>
          `);
        });
        body.querySelector("#sfForm")?.addEventListener("submit", e => {
          e.preventDefault();
          const cat = body.querySelector("#sfCat").value;
          const icons = { Physics: "⚡", Chemistry: "🧪", Biology: "🧬", Space: "🌙", "Coding & AI": "🤖", Environment: "🌱" };
          const st = getArena();
          st.userProjects.unshift({
            id: "sf-u-" + Date.now(),
            title: body.querySelector("#sfTitle").value.trim(),
            author: body.querySelector("#sfAuthor").value.trim() || "Atlas Scholar",
            grade: body.querySelector("#sfGrade").value.trim(),
            school: st.mySchool,
            cat,
            icon: icons[cat] || "🔬",
            likes: 1,
            hypothesis: body.querySelector("#sfHyp").value.trim(),
            method: body.querySelector("#sfMeth").value.trim(),
            result: body.querySelector("#sfRes").value.trim()
          });
          saveStore(st);
          showSubmitForm = false;
          onXP?.(75, `sf:${st.userProjects[0].id}`);
          toast?.("Your Science Fair project is live! +75 XP! 🔬", "success");
          paint();
        });
      }

      /* ========== 4. INTER-SCHOOL CHAMPIONSHIP ========== */
      if (tab === "schools") {
        const schoolsMap = new Map();
        [...SEED_SCHOOLS, ...arena.customSchools].forEach(s => {
          const bonus = Number(arena.schoolPoints[s.name] || 0);
          schoolsMap.set(s.name, { ...s, pts: Number(s.pts || 0) + bonus });
        });
        if (!schoolsMap.has(arena.mySchool)) {
          schoolsMap.set(arena.mySchool, {
            name: arena.mySchool, city: "Registered School",
            pts: 500 + Number(arena.schoolPoints[arena.mySchool] || 0),
            members: 1, wins: 0, badge: "🆕 New"
          });
        }
        const schools = Array.from(schoolsMap.values()).sort((a, b) => b.pts - a.pts);

        body.innerHTML = `
          <div class="card mb-2" style="background:linear-gradient(125deg,rgba(99,102,241,0.18),rgba(245,158,11,0.12)); border-color:rgba(99,102,241,0.42)">
            <div class="row-between" style="flex-wrap:wrap; gap:10px">
              <div>
                <h3 style="margin:0">🏫 Representing: <span style="color:#fde047">${esc(arena.mySchool)}</span></h3>
                <p class="muted" style="margin:4px 0 0; font-size:13px">Play live quiz matches to score championship points directly for your school!</p>
              </div>
              <div class="row" style="gap:8px; flex-wrap:wrap">
                <button type="button" class="btn btn-primary" id="scPlayMatch">⚡ Play 3-Q School Match</button>
                <button type="button" class="btn" id="scSetSchool">Change / Add School</button>
              </div>
            </div>
          </div>

          ${matchSession ? `
            <div class="card mb-2" style="border-color:rgba(16,185,129,0.55)">
              ${matchSession.done ? `
                <h3 style="margin-top:0">🎉 Match Complete! Scored ${matchSession.score} / ${matchSession.qs.length}</h3>
                <p>Added <strong>+${matchSession.score * 25} Championship Points</strong> to <strong>${esc(arena.mySchool)}</strong> and <strong>+${matchSession.score * 15} XP</strong> to your profile!</p>
                <button type="button" class="btn btn-primary btn-sm" id="scFinishMatch">Back to Standings</button>
              ` : `
                <div class="row-between mb-1">
                  <span class="chip primary">LIVE MATCH • Q${matchSession.idx + 1} / ${matchSession.qs.length}</span>
                  <span class="chip success">Score: ${matchSession.score}</span>
                </div>
                <h3 style="margin:8px 0 12px">${esc(matchSession.qs[matchSession.idx].q)}</h3>
                <div style="display:flex; flex-direction:column; gap:8px">
                  ${matchSession.qs[matchSession.idx].opts.map((o, i) => `
                    <button type="button" class="quiz-opt" data-mopt="${i}">
                      <span class="opt-letter">${String.fromCharCode(65 + i)}</span>
                      <span>${esc(o)}</span>
                    </button>
                  `).join("")}
                </div>
              `}
            </div>
          ` : ""}

          <div class="grid-2" style="gap:14px; align-items:start">
            <div class="card">
              <h3 style="margin-top:0">📊 School Championship Standings</h3>
              <div style="display:flex; flex-direction:column; gap:8px">
                ${schools.map((s, i) => `
                  <div class="row-between" style="padding:10px 12px; border-radius:10px; border:1px solid ${s.name === arena.mySchool ? "rgba(250,204,21,0.55)" : "var(--border)"}; background:${s.name === arena.mySchool ? "rgba(250,204,21,0.08)" : ""}">
                    <div>
                      <strong>${i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`} ${esc(s.name)}</strong>
                      <div class="muted" style="font-size:11.5px">${esc(s.city)} • ${s.members} scholars • ${s.wins} wins</div>
                    </div>
                    <div style="text-align:right">
                      <div style="font-weight:850; color:#fde047">${s.pts.toLocaleString()} pts</div>
                      <span class="chip" style="font-size:10px">${esc(s.badge)}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="card">
              <h3 style="margin-top:0">📅 Upcoming Online Competitions</h3>
              <div style="display:flex; flex-direction:column; gap:10px">
                ${CHAMPIONSHIP_EVENTS.map(ev => {
                  const reg = Boolean(arena.registeredEvents[ev.id]);
                  return `
                    <div style="padding:12px; border-radius:10px; border:1px solid var(--border)">
                      <div class="row-between">
                        <strong>${esc(ev.title)}</strong>
                        <span class="chip ${reg ? "success" : "primary"}">${reg ? "REGISTERED" : esc(ev.date)}</span>
                      </div>
                      <div class="muted" style="font-size:12px; margin:4px 0">${esc(ev.mode)} • ${esc(ev.rounds)}</div>
                      <div class="row-between mt-1">
                        <span style="font-size:12px; color:#fde047">🎁 ${esc(ev.prize)}</span>
                        <button type="button" class="btn btn-sm ${reg ? "" : "btn-primary"}" data-evreg="${ev.id}">${reg ? "✓ Joined" : "Join Cup"}</button>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          </div>
        `;

        body.querySelector("#scPlayMatch").onclick = () => {
          const picked = [...SCHOOL_MATCH_QS].sort(() => Math.random() - 0.5).slice(0, 3);
          matchSession = { qs: picked, idx: 0, score: 0, done: false };
          paint();
        };
        body.querySelector("#scFinishMatch")?.addEventListener("click", () => { matchSession = null; paint(); });
        body.querySelector("#scSetSchool").onclick = () => {
          const nm = prompt("Enter your school name to represent in the Inter-School Championship:", arena.mySchool);
          if (!nm || !nm.trim()) return;
          const st = getArena();
          st.mySchool = nm.trim();
          if (!SEED_SCHOOLS.some(s => s.name === st.mySchool) && !st.customSchools.some(s => s.name === st.mySchool)) {
            st.customSchools.push({ name: st.mySchool, city: "Community School", pts: 500, members: 1, wins: 0, badge: "🆕 Team" });
          }
          saveStore(st);
          toast?.(`Now representing ${st.mySchool}!`, "success");
          paint();
        };
        body.querySelectorAll("[data-mopt]").forEach(btn => {
          btn.onclick = () => {
            const ans = Number(btn.dataset.mopt);
            if (ans === matchSession.qs[matchSession.idx].ans) matchSession.score += 1;
            if (matchSession.idx < matchSession.qs.length - 1) {
              matchSession.idx += 1;
            } else {
              matchSession.done = true;
              const st = getArena();
              st.matchesPlayed += 1;
              st.schoolPoints[st.mySchool] = Number(st.schoolPoints[st.mySchool] || 0) + matchSession.score * 25;
              saveStore(st);
              if (matchSession.score > 0) onXP?.(matchSession.score * 15, `scmatch:${Date.now()}`, false);
            }
            paint();
          };
        });
        body.querySelectorAll("[data-evreg]").forEach(b => b.onclick = () => {
          const st = getArena();
          st.registeredEvents[b.dataset.evreg] = !st.registeredEvents[b.dataset.evreg];
          saveStore(st);
          toast?.(st.registeredEvents[b.dataset.evreg] ? "Registered for championship! 🏆" : "Registration updated.", "info");
          paint();
        });
      }

      /* ========== 5. ATLAS HALL OF FAME ========== */
      if (tab === "hall") {
        const dynamicHonors = [];
        if ((state?.completedLessons || []).length >= 5) dynamicHonors.push("5+ Lessons Mastered");
        if ((state?.xp || 0) >= 300) dynamicHonors.push("300+ XP Earned");
        if ((arena.dailyStreak || 0) >= 1) dynamicHonors.push("Daily Brain Solver");
        if ((arena.userProjects || []).length >= 1) dynamicHonors.push("Science Fair Exhibitor");
        if (arena.matchesPlayed >= 1) dynamicHonors.push("Inter-School Competitor");

        body.innerHTML = `
          <div class="card mb-2" style="background:linear-gradient(125deg,rgba(250,204,21,0.16),rgba(99,102,241,0.12)); border-color:rgba(250,204,21,0.5); text-align:center; padding:22px">
            <div style="font-size:40px">🏛️</div>
            <h2 style="margin:6px 0">Atlas Academy Hall of Fame</h2>
            <p class="muted" style="max-width:640px; margin:0 auto">Celebrating extraordinary young scholars, innovators, athletes, and leaders shaping the future of learning.</p>
          </div>

          <div class="grid-2 mb-2" style="gap:14px">
            ${HALL_HONOREES.map(h => `
              <div class="card" style="border-color:${h.tier === "gold" ? "rgba(250,204,21,0.6)" : h.tier === "silver" ? "rgba(203,213,225,0.5)" : "rgba(217,119,6,0.55)"}">
                <div class="row-between mb-1">
                  <span style="font-size:32px">${h.icon}</span>
                  <span class="chip ${h.tier === "gold" ? "warn" : "primary"}">${h.tier.toUpperCase()} INDUCTEE</span>
                </div>
                <h3 style="margin:4px 0 2px">${esc(h.name)}</h3>
                <div class="muted" style="font-size:12.5px; margin-bottom:10px">${esc(h.role)} • ${esc(h.org)}</div>
                <ul style="margin:0; padding-left:18px; font-size:13px; line-height:1.65">
                  ${h.honors.map(x => `<li>${esc(x)}</li>`).join("")}
                </ul>
                ${h.nav ? `<button type="button" class="btn btn-sm btn-primary mt-2" data-hallnav="${h.nav}">Open Spotlight Page →</button>` : ""}
              </div>
            `).join("")}
          </div>

          <div class="card" style="border-color:rgba(16,185,129,0.5)">
            <div class="row-between" style="flex-wrap:wrap; gap:10px">
              <div>
                <h3 style="margin:0">⭐ Your Hall of Fame Wall — ${esc(state?.studentName || "Atlas Scholar")}</h3>
                <p class="muted" style="margin:4px 0 8px; font-size:12.5px">${dynamicHonors.length ? "Achievements unlocked so far:" : "Complete lessons, daily puzzles, or Science Fair projects to earn your plaque here!"}</p>
                <div class="row" style="gap:6px; flex-wrap:wrap">
                  ${dynamicHonors.length
                    ? dynamicHonors.map(d => `<span class="chip success">✓ ${esc(d)}</span>`).join("")
                    : `<span class="chip">Rising Scholar — Plaque Pending</span>`}
                </div>
              </div>
              <button type="button" class="btn btn-sm btn-primary" id="hallGoMissions">Unlock More Honors →</button>
            </div>
          </div>
        `;
        body.querySelectorAll("[data-hallnav]").forEach(b => b.onclick = () => onNavigate?.(b.dataset.hallnav));
        body.querySelector("#hallGoMissions").onclick = () => { tab = "missions"; paint(); };
      }

      /* ========== 6. MISSION-BASED LEARNING ========== */
      if (tab === "missions") {
        const levels = buildMissions(state, arena);
        let unlockedUpTo = 1;
        for (let i = 0; i < levels.length; i++) {
          const allClaimed = levels[i].missions.every(m => arena.claimedMissions[m.id]);
          if (allClaimed && i + 2 > unlockedUpTo) unlockedUpTo = Math.min(levels.length, i + 2);
        }

        body.innerHTML = `
          <div class="card mb-2" style="background:linear-gradient(125deg,rgba(16,185,129,0.14),rgba(99,102,241,0.14)); border-color:rgba(16,185,129,0.4)">
            <div class="row-between" style="flex-wrap:wrap; gap:10px">
              <div>
                <h3 style="margin:0">🎯 Mission Progress — Level ${unlockedUpTo} Unlocked</h3>
                <p class="muted" style="margin:4px 0 0; font-size:13px">Complete all 3 missions in a level and claim rewards to unlock the next learning tier!</p>
              </div>
              <span class="chip success">${Object.keys(arena.claimedMissions).length} / ${levels.length * 3} Claimed</span>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:14px">
            ${levels.map(lv => {
              const unlocked = lv.level <= unlockedUpTo;
              const doneCnt = lv.missions.filter(m => arena.claimedMissions[m.id]).length;
              return `
                <div class="card" style="border-color:${unlocked ? lv.color + "88" : "var(--border)"}; opacity:${unlocked ? 1 : 0.65}">
                  <div class="row-between mb-2" style="flex-wrap:wrap; gap:8px">
                    <div class="row" style="gap:8px">
                      <span style="font-size:26px">${lv.badge}</span>
                      <div>
                        <h3 style="margin:0">${esc(lv.title)}</h3>
                        <div class="muted" style="font-size:12px">${unlocked ? `${doneCnt} / 3 missions claimed` : "🔒 Claim all missions in the previous level to unlock"}</div>
                      </div>
                    </div>
                    <span class="chip ${doneCnt === 3 ? "success" : unlocked ? "primary" : ""}">${doneCnt === 3 ? "MASTERED" : unlocked ? "ACTIVE" : "LOCKED"}</span>
                  </div>
                  <div class="grid-3" style="gap:10px">
                    ${lv.missions.map(m => {
                      const claimed = Boolean(arena.claimedMissions[m.id]);
                      const ready = m.cur >= m.target;
                      const pct = Math.min(100, Math.round((m.cur / m.target) * 100));
                      return `
                        <div style="padding:12px; border-radius:10px; border:1px solid var(--border); background:rgba(15,23,42,0.45); display:flex; flex-direction:column; gap:8px">
                          <div style="font-weight:700; font-size:13px">${esc(m.label)}</div>
                          <div class="row-between muted" style="font-size:11.5px">
                            <span>${Math.min(m.cur, m.target)} / ${m.target}</span>
                            <span style="color:#fde047">+${m.xp} XP</span>
                          </div>
                          <div style="height:6px; background:rgba(255,255,255,0.1); border-radius:99px; overflow:hidden">
                            <div style="height:100%; width:${pct}%; background:${claimed ? "#10b981" : lv.color}"></div>
                          </div>
                          ${claimed
                            ? `<button type="button" class="btn btn-sm" disabled style="color:#34d399">✓ Claimed</button>`
                            : (ready && unlocked
                                ? `<button type="button" class="btn btn-sm btn-primary" data-mclaim="${m.id}" data-mxp="${m.xp}">🎁 Claim +${m.xp} XP</button>`
                                : (m.tab
                                    ? `<button type="button" class="btn btn-sm" data-mtab="${m.tab}" ${unlocked ? "" : "disabled"}>Go →</button>`
                                    : `<button type="button" class="btn btn-sm" data-mgo="${m.go}" ${unlocked ? "" : "disabled"}>Go →</button>`))}
                        </div>
                      `;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `;

        body.querySelectorAll("[data-mclaim]").forEach(b => b.onclick = () => {
          const st = getArena();
          const id = b.dataset.mclaim;
          const xp = Number(b.dataset.mxp || 50);
          if (st.claimedMissions[id]) return;
          st.claimedMissions[id] = true;
          saveStore(st);
          onXP?.(xp, `mission:${id}`);
          toast?.(`Mission complete! Claimed +${xp} XP! 🎯`, "success");
          paint();
        });
        body.querySelectorAll("[data-mtab]").forEach(b => b.onclick = () => { tab = b.dataset.mtab; paint(); });
        body.querySelectorAll("[data-mgo]").forEach(b => b.onclick = () => onNavigate?.(b.dataset.mgo));
      }
    };

    paint();
  }

  return { render };
})();
