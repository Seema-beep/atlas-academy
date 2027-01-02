/* =====================================================================
   ATLAS ACADEMY — App Config, Free Courses, ₹49 Courses & Subscriptions
   ===================================================================== */

window.ATLAS_CONFIG = {
  appName: "Atlas Academy",
  teacherName: "Kaaji",
  teacherRole: "Your Rhinoceros AI Teacher",
  contactEmail: "worldofmanvik.management@gmail.com",
  phonepeNumber: "7005695397",
  // Official PhonePe UPI ID used by all payment buttons:
  upiId: "7005695397@axl",
  starterPriceINR: 49,
  winterPriceINR: 1
};

/* LIMITED WINTER SPECIAL — ₹1 COURSE (ONLY FOR WINTER!) */
window.ATLAS_WINTER_COURSE = {
  id: "winter-rs1-special",
  title: "Winter Special Mega Starter Course",
  icon: "❄️",
  color: "#38bdf8",
  price: 1,
  badge: "ONLY FOR WINTER • ₹1",
  duration: "Limited Season • 9 Modules",
  desc: "Exclusive winter-only ₹1 bundle! Explore the science of snow & solstices, mental math sprints, snowfall coding art, creative writing, goal tracking, and Kaaji's winter study boot camp.",
  highlights: [
    "Special seasonal price: ₹1 only (Limited Winter Offer!)",
    "2 FREE Preview Modules + 3D Kaaji Videos",
    "9 Full Modules + Razorpay (Cards / Debit Card / All UPI) + Certificate!"
  ],
  modules: [
    { title: "The Science of Snowflakes & Winter Solstice", free: true, duration: "5 min • Free Video", body: "No two snowflakes share the exact same crystal history! Learn how temperature & humidity sculpt hexagonal ice crystals and why Earth's 23.5° tilt brings winter.", formula: "Hydrogen bond angle in ice ≈ 109.5° → Hexagonal symmetry!", videoTopic: "Science of Snowflakes and Winter Solstice" },
    { title: "Code a Live Snowfall Animation (HTML/JS)", free: true, duration: "7 min • Free Video", body: "Use our Visual Code Playground to animate 80 drifting snowflakes with gravity, gentle wind sway, and glowing winter skies!", formula: "x += Math.sin(t) * wind;   y += speed;", videoTopic: "Coding a Snowfall Animation" },
    { title: "Winter Speed Math & Abacus Warm-Up", free: false, duration: "10 min", body: "Crisp 15-minute mental math drills to sharpen exam speed over winter break." },
    { title: "Cozy Study Systems & Zero-Stress Habits", free: false, duration: "9 min", body: "Plan your entire year ahead with the Weekly Study Planner & Feynman Technique." },
    { title: "Winter Night Sky & Constellation Tour", free: false, duration: "10 min", body: "Spot Orion, Sirius, and Jupiter cleanly during crisp winter nights." },
    { title: "Winter Creative Writing & Storytelling", free: false, duration: "11 min", body: "Craft vivid winter short stories using sensory imagery, dialogue, and crisp plot arcs." },
    { title: "Build a New Year Goal Tracker Mini-App", free: false, duration: "12 min", body: "Design your own habit & streak dashboard using HTML/CSS/JS inside the Code Playground." },
    { title: "Winter Olympiad Bonus Logic Sprint", free: false, duration: "14 min", body: "Tackle 10 high-speed math & reasoning puzzles inspired by national Olympiad rounds." },
    { title: "Winter Scholar Certificate Challenge", free: false, duration: "10 min", body: "Pass the winter quiz and unlock your Kaaji & Manvik Talukdar signed certificate!" }
  ]
};

window.ATLAS_COURSES = [
  {
    id: "course-stem-core",
    title: "Foundations of Modern Science",
    icon: "🚀",
    color: "#06b6d4",
    level: "Beginner → Intermediate",
    duration: "6 Modules • ~30 min",
    desc: "Build a rock-solid grasp of motion, atoms, reactions, DNA, and our Solar System with Kaaji.",
    modules: [
      { type: "lesson", subjectId: "physics", lessonId: "phys-kinematics", label: "Kinematics & Projectile Motion" },
      { type: "lab", labId: "projectile", label: "Lab: Projectile & Gravity Simulator" },
      { type: "lesson", subjectId: "chemistry", lessonId: "chem-atoms", label: "Atomic Structure & Electron Shells" },
      { type: "lab", labId: "reactions", label: "Lab: Chemical Reaction Sandbox" },
      { type: "lesson", subjectId: "biology", lessonId: "bio-dna", label: "DNA & Protein Synthesis" },
      { type: "lesson", subjectId: "geography", lessonId: "geo-solar", label: "Our Solar System & Beyond" }
    ]
  },
  {
    id: "course-math-boot",
    title: "Math Mastery Bootcamp",
    icon: "∑",
    color: "#6366f1",
    level: "Core → Advanced",
    duration: "6 Modules • ~35 min",
    desc: "Journey from prime numbers and parabolas through the unit circle, probability, and calculus.",
    modules: [
      { type: "lesson", subjectId: "math", lessonId: "math-primes", label: "Number Theory & Prime Numbers" },
      { type: "lesson", subjectId: "math", lessonId: "math-quadratics", label: "Algebra & Quadratic Equations" },
      { type: "lesson", subjectId: "math", lessonId: "math-trig", label: "Trigonometry & The Unit Circle" },
      { type: "lesson", subjectId: "math", lessonId: "math-probability", label: "Probability & Statistics" },
      { type: "lesson", subjectId: "math", lessonId: "math-calculus", label: "Calculus: Derivatives & Integrals" },
      { type: "lab", labId: "grapher", label: "Lab: Function Grapher & Tangents" }
    ]
  },
  {
    id: "course-cs-ai",
    title: "Computer Science & AI Launchpad",
    icon: "💻",
    color: "#8b5cf6",
    level: "Beginner → Intermediate",
    duration: "7 Modules • ~40 min",
    desc: "Understand how computers actually think — from raw binary bits and Big-O to circuits, code, and AI.",
    modules: [
      { type: "lesson", subjectId: "cs", lessonId: "cs-binary", label: "Binary Numbers & Logic Gates" },
      { type: "lab", labId: "logic", label: "Lab: Logic Gates & 8-Bit Binary" },
      { type: "lab", labId: "circuits", label: "Lab: Ohm's Law & Circuit Builder" },
      { type: "lesson", subjectId: "cs", lessonId: "cs-bigo", label: "Algorithms & Big-O Complexity" },
      { type: "lesson", subjectId: "cs", lessonId: "cs-internet", label: "How the Internet Works" },
      { type: "lesson", subjectId: "cs", lessonId: "cs-ai", label: "Python & AI Fundamentals" },
      { type: "lab", labId: "playground", label: "Lab: Visual Code Playground" }
    ]
  },
  {
    id: "course-world-earth",
    title: "Global History & Earth Systems",
    icon: "🌍",
    color: "#f59e0b",
    level: "All Levels",
    duration: "6 Modules • ~30 min",
    desc: "Connect ancient civilizations, trade networks, scientific revolutions, and our dynamic planet.",
    modules: [
      { type: "lesson", subjectId: "history", lessonId: "hist-ancient", label: "Ancient River Civilizations" },
      { type: "lesson", subjectId: "history", lessonId: "hist-silk", label: "The Silk Road & Golden Ages" },
      { type: "lesson", subjectId: "history", lessonId: "hist-renaissance", label: "Renaissance & Scientific Revolution" },
      { type: "lesson", subjectId: "geography", lessonId: "geo-plates", label: "Plate Tectonics & Earthquakes" },
      { type: "lesson", subjectId: "geography", lessonId: "geo-climate", label: "Atmosphere, Seasons & Weather" },
      { type: "lab", labId: "solar", label: "Lab: Solar System Orbit Simulator" }
    ]
  },
  {
    id: "course-money-mind",
    title: "Smart Money & Strategic Thinking",
    icon: "📈",
    color: "#14b8a6",
    level: "Practical Life Skills",
    duration: "6 Modules • ~32 min",
    desc: "Sharpen reasoning, spot biases, understand markets, play smarter games, and master compounding.",
    modules: [
      { type: "lesson", subjectId: "thinking", lessonId: "think-fallacies", label: "Logical Fallacies & Cognitive Biases" },
      { type: "lesson", subjectId: "thinking", lessonId: "think-science", label: "The Scientific Method" },
      { type: "lesson", subjectId: "thinking", lessonId: "think-finance", label: "Financial Literacy & Compounding" },
      { type: "lesson", subjectId: "economics", lessonId: "econ-supply", label: "Supply, Demand & Equilibrium" },
      { type: "lesson", subjectId: "economics", lessonId: "econ-gametheory", label: "Game Theory & Nash Equilibrium" },
      { type: "lesson", subjectId: "economics", lessonId: "econ-behavioral", label: "Behavioral Economics & Nudges" }
    ]
  },
  {
    id: "course-music-lang",
    title: "Music, Audio & World Languages",
    icon: "🎵",
    color: "#f43f5e",
    level: "Creative Foundations",
    duration: "6 Modules • ~30 min",
    desc: "Train your ear on a live synthesizer while unlocking global scripts, phrases, and polyglot science.",
    modules: [
      { type: "lesson", subjectId: "music", lessonId: "mus-pitch", label: "Pitch, Notes & Octaves" },
      { type: "lesson", subjectId: "music", lessonId: "mus-chords", label: "Chords & Pop Progressions" },
      { type: "lab", labId: "piano", label: "Lab: Piano & Music Theory Studio" },
      { type: "lesson", subjectId: "languages", lessonId: "lang-scripts", label: "Writing Systems of the World" },
      { type: "lesson", subjectId: "languages", lessonId: "lang-phrases", label: "Essential Global Phrases Starter" },
      { type: "lesson", subjectId: "languages", lessonId: "lang-learning", label: "The Science of Polyglot Learning" }
    ]
  },
  {
    id: "course-abacus-master",
    title: "Abacus & Mental Math Champion",
    icon: "🧮",
    color: "#eab308",
    level: "Levels 1 → 8",
    duration: "6 Modules • ~35 min",
    desc: "Train lightning-fast mental calculation from Soroban bead basics through Big/Small Friends and Flash Anzan.",
    modules: [
      { type: "lab", labId: "abacus", label: "Lab: Interactive 7-Rod Soroban Abacus" },
      { type: "lesson", subjectId: "math", lessonId: "math-primes", label: "Number Sense & Prime Patterns" },
      { type: "lesson", subjectId: "math", lessonId: "math-quadratics", label: "Fast Algebraic Shortcuts" },
      { type: "lesson", subjectId: "thinking", lessonId: "think-fallacies", label: "Focus & Avoiding Careless Errors" },
      { type: "lesson", subjectId: "math", lessonId: "math-probability", label: "Speed Estimation & Checking" },
      { type: "lab", labId: "abacus", label: "Challenge: Level 8 Speed Drill" }
    ]
  },
  {
    id: "course-climate-future",
    title: "Climate, Engineering & Earth Future",
    icon: "🌱",
    color: "#22c55e",
    level: "All Levels",
    duration: "6 Modules • ~34 min",
    desc: "Explore clean energy, sustainable engineering, global weather systems, and solving real-world environmental challenges.",
    modules: [
      { type: "lesson", subjectId: "geography", lessonId: "geo-climate", label: "Atmosphere, Seasons & Weather" },
      { type: "lesson", subjectId: "geography", lessonId: "geo-plates", label: "Earth Systems & Plate Tectonics" },
      { type: "lab", labId: "circuits", label: "Lab: Clean Energy Circuit Builder" },
      { type: "lab", labId: "reactions", label: "Lab: Chemical Reaction Sandbox" },
      { type: "lesson", subjectId: "thinking", lessonId: "think-science", label: "Evidence-Based Climate Inquiry" },
      { type: "lab", labId: "monuments", label: "Lab: 3D World Heritage Monuments" }
    ]
  },
  {
    id: "course-creative-genius",
    title: "Design, Art, Literature & World Scripts",
    icon: "🎨",
    color: "#ec4899",
    level: "Creative Studio",
    duration: "6 Modules • ~30 min",
    desc: "Blend storytelling, visual design, architecture, musical harmony, and global writing systems into creative mastery.",
    modules: [
      { type: "lesson", subjectId: "history", lessonId: "hist-renaissance", label: "Renaissance Art & Innovation" },
      { type: "lesson", subjectId: "languages", lessonId: "lang-scripts", label: "Scripts & Typography Around the World" },
      { type: "lesson", subjectId: "music", lessonId: "mus-chords", label: "Harmony & Emotional Chords" },
      { type: "lab", labId: "piano", label: "Lab: Piano & Music Theory Studio" },
      { type: "lab", labId: "playground", label: "Lab: Creative HTML/CSS Design Studio" },
      { type: "lab", labId: "worldatlas", label: "Lab: World Atlas & Cultures" }
    ]
  },
  {
    id: "course-space-rocket",
    title: "Space Exploration & Rocket Science",
    icon: "🛸",
    color: "#38bdf8",
    level: "Beginner → Advanced",
    duration: "6 Modules • ~32 min",
    desc: "From Newton's 3rd Law rocket thrust and orbital velocity to ISRO's Chandrayaan-3 and living in microgravity.",
    modules: [
      { type: "lesson", subjectId: "spaceexp", lessonId: "sp-rockets", label: "How Rockets Work: Action-Reaction" },
      { type: "lesson", subjectId: "spaceexp", lessonId: "sp-orbits", label: "Orbits: Falling Forever Around Earth" },
      { type: "lab", labId: "solar", label: "Lab: Solar System Orbit Simulator" },
      { type: "lab", labId: "projectile", label: "Lab: Moon & Mars Gravity Simulator" },
      { type: "lesson", subjectId: "spaceexp", lessonId: "sp-missions", label: "ISRO, NASA & Historic Missions" },
      { type: "lesson", subjectId: "spaceexp", lessonId: "sp-living", label: "Living in Space & Life Support" }
    ]
  },
  {
    id: "course-startup-builder",
    title: "Young Entrepreneur & Startup Builder",
    icon: "💼",
    color: "#f59e0b",
    level: "Practical Builder",
    duration: "6 Modules • ~30 min",
    desc: "Learn to spot real problems, launch an MVP, master fair pricing, and pitch bold projects like a founder.",
    modules: [
      { type: "lesson", subjectId: "business", lessonId: "biz-problem", label: "Finding Problems Worth Solving" },
      { type: "lesson", subjectId: "business", lessonId: "biz-mvp", label: "MVP: Launch Small, Learn Fast" },
      { type: "lesson", subjectId: "business", lessonId: "biz-pricing", label: "Unit Economics & Fair Pricing" },
      { type: "lesson", subjectId: "economics", lessonId: "econ-supply", label: "Supply, Demand & Equilibrium" },
      { type: "lesson", subjectId: "business", lessonId: "biz-pitch", label: "Storytelling, Pitching & Leadership" },
      { type: "lab", labId: "playground", label: "Lab: Build Your First Landing Page" }
    ]
  },
  {
    id: "course-mind-quantum",
    title: "Peak Memory, Habits & Quantum Thinking",
    icon: "⚛️",
    color: "#a855f7",
    level: "Core → Advanced",
    duration: "6 Modules • ~34 min",
    desc: "Combine science-backed memory & habit mastery with relativity, silicon microchips, and quantum computing.",
    modules: [
      { type: "lesson", subjectId: "psychology", lessonId: "psy-memory", label: "Active Recall & Spaced Repetition" },
      { type: "lesson", subjectId: "psychology", lessonId: "psy-habits", label: "The Habit Loop: Cue, Routine, Reward" },
      { type: "lesson", subjectId: "psychology", lessonId: "psy-mindset", label: "Growth Mindset & Resilience" },
      { type: "lesson", subjectId: "quantum", lessonId: "qm-duality", label: "Wave-Particle Duality & Photons" },
      { type: "lesson", subjectId: "quantum", lessonId: "qm-relativity", label: "Einstein's Relativity & GPS" },
      { type: "lesson", subjectId: "quantum", lessonId: "qm-compute", label: "Quantum Computing: Qubits Explained" }
    ]
  }
];

/* Special ₹49 Starter Paid Courses — With Full Modules & Free Preview Lessons/Videos! */
window.ATLAS_RUPEE49_COURSES = [
  {
    id: "r49-ai-coding",
    title: "AI & Coding Kickstart Pack",
    icon: "🤖",
    color: "#6366f1",
    price: 49,
    duration: "4 Weeks • 8 Full Modules",
    badge: "Best Value",
    desc: "Step-by-step Python, HTML/JS mini-projects, GitHub, chatbots, and AI prompting guided by Kaaji.",
    highlights: ["2 FREE preview modules + video", "8 Full Modules + 5 mini apps", "Verified certificate"],
    modules: [
      { title: "How Computers Think: Binary & Logic", free: true, duration: "6 min • Free Video", body: "Every app, game, and AI runs on billions of 0/1 switches. Master bits, bytes, AND/OR/XOR gates, and build intuition for silicon logic.", formula: "1 Byte = 8 bits   |   2⁸ = 256 possible values", videoTopic: "How Computers Think in Binary" },
      { title: "Your First Interactive Web App (HTML/CSS/JS)", free: true, duration: "8 min • Free Video", body: "HTML structures content, CSS styles layouts & colors, and JavaScript brings clicks, animations, and live data to life inside our Visual Code Playground!", formula: "<button onclick=\"alert('Hello Kaaji!')\">Run</button>", videoTopic: "Building Your First Web App" },
      { title: "Python Functions, Loops & Data", free: false, duration: "12 min", body: "Build reusable functions, dictionaries, and clean loops powering real automation scripts." },
      { title: "Prompt Engineering & AI Workflows", free: false, duration: "10 min", body: "Write clear structured prompts, evaluate outputs critically, and build smart study assistants." },
      { title: "Build a Quiz & Calculator Mini-Project", free: false, duration: "15 min", body: "Combine state, DOM events, and scoring logic into a shareable portfolio project." },
      { title: "Git, GitHub & Open-Source Collaboration", free: false, duration: "11 min", body: "Save project history with commits, branches, pull requests, and publish your portfolio cleanly." },
      { title: "Designing Your Own AI Chatbot Interface", free: false, duration: "14 min", body: "Build a responsive chat UI with smart quick-reply chips, markdown cards, and voice readout." },
      { title: "Deploy Live + Final Certificate Challenge", free: false, duration: "10 min", body: "Ship your app live to a public HTTPS URL and claim your Manvik Talukdar & Kaaji signed certificate!" }
    ]
  },
  {
    id: "r49-math-sprint",
    title: "Exam Math Speed Sprint",
    icon: "📐",
    color: "#06b6d4",
    price: 49,
    duration: "3 Weeks • 8 Full Modules",
    badge: "Popular",
    desc: "Master algebra, quadratics, trig identities, geometry, data reading, and fast mental math tricks for exams.",
    highlights: ["2 FREE preview modules + video", "8 Full Modules + shortcut sheet", "Timed exam drills"],
    modules: [
      { title: "Lightning Mental Math & Squares Ending in 5", free: true, duration: "5 min • Free Video", body: "Multiply 2-digit numbers fast! To square n5, compute n × (n + 1) and attach 25. Example: 65² → 6 × 7 = 42 → 4,225!", formula: "n5² = [n · (n + 1)] | 25    •    x × 25 = (x ÷ 4) × 100", videoTopic: "Lightning Mental Math Tricks" },
      { title: "Quadratic Shortcuts & Discriminant Mastery", free: true, duration: "7 min • Free Video", body: "Read roots instantly using Δ = b² − 4ac and factor monic quadratics in seconds without grinding through long division.", formula: "Sum of roots = −b/a   |   Product of roots = c/a", videoTopic: "Quadratic Shortcuts for Exams" },
      { title: "Trigonometry Unit Circle Speed Map", free: false, duration: "10 min", body: "Remember every sin/cos/tan angle from 0° to 360° using the simple finger-count rule." },
      { title: "Probability & Permutations Traps", free: false, duration: "11 min", body: "Avoid the 5 classic counting mistakes students make on competitive exams." },
      { title: "Geometry Theorems & Rapid Angle Chasing", free: false, duration: "12 min", body: "Solve triangles, circles, and parallel-line puzzles effortlessly with visual diagram patterns." },
      { title: "Graph Reading & Data Interpretation Sprint", free: false, duration: "10 min", body: "Extract ratios, growth rates, and hidden traps from bar, pie, and line charts rapidly." },
      { title: "Calculus Rate-of-Change Sprint", free: false, duration: "12 min", body: "Instant power, chain, and area rules with visual tangent intuition." },
      { title: "Full Timed Mock Test + PPT Revision Deck", free: false, duration: "20 min", body: "Test your speed under exam timing with full worked solutions!" }
    ]
  },
  {
    id: "r49-science-lab",
    title: "Kaaji's Super Science Lab Pack",
    icon: "🔬",
    color: "#10b981",
    price: 49,
    duration: "4 Weeks • 8 Full Modules",
    badge: "Hands-On",
    desc: "Exclusive experiment guides for Physics, Chemistry reactions, Circuits, Sound, Optics, and Biology Genetics.",
    highlights: ["2 FREE preview modules + video", "8 Full Modules + lab sheets", "Bonus quiz challenges"],
    modules: [
      { title: "Projectile arcs Across Earth, Moon & Mars", free: true, duration: "6 min • Free Video", body: "Discover why 45° gives maximum flat range and why identical balls fly 6× farther on the Moon (g = 1.62 m/s²).", formula: "R = v₀² · sin(2θ) / g", videoTopic: "Projectile Motion on Moon and Mars" },
      { title: "Exothermic vs. Endothermic Beaker Reactions", free: true, duration: "7 min • Free Video", body: "Compare neutralization heat release against cooling baking soda fizzing inside our live Chemical Reaction Sandbox!", formula: "HCl + NaOH → NaCl + H₂O + Heat", videoTopic: "Exothermic and Endothermic Reactions" },
      { title: "Series vs. Parallel Circuit Engineering", free: false, duration: "10 min", body: "Measure bulb brightness, electron speed, and power dissipation live." },
      { title: "Punnett Square Genetic Mystery Cases", free: false, duration: "9 min", body: "Solve real inheritance puzzles predicting dominant and recessive ratios." },
      { title: "Sound Waves, Resonance & Acoustics Lab", free: false, duration: "11 min", body: "Explore frequency, amplitude, harmonics, and echo physics visually with Web Audio." },
      { title: "Optics, Lenses & Light Bending", free: false, duration: "12 min", body: "Trace convex/concave lens rays, total internal reflection, and how cameras & eyes focus." },
      { title: "Periodic Table Trends Detective Lab", free: false, duration: "10 min", body: "Predict reactivity, shell size, and bonding types across all 118 elements." },
      { title: "Capstone Lab Report & Certificate", free: false, duration: "15 min", body: "Document your own hypothesis inside My Personal Lab and earn your certificate!" }
    ]
  },
  {
    id: "r49-english-comm",
    title: "Confident Speaking & Writing",
    icon: "🗣️",
    color: "#a855f7",
    price: 49,
    duration: "3 Weeks • 8 Full Modules",
    badge: "New",
    desc: "Build crisp grammar, persuasive essays, debate strategy, public speaking confidence, and everyday English fluency.",
    highlights: ["2 FREE preview modules + video", "8 Full Modules + daily prompts", "Vocabulary SRS deck"],
    modules: [
      { title: "Hook Any Listener in the First 10 Seconds", free: true, duration: "5 min • Free Video", body: "Start speeches with a vivid question, surprising number, or crisp story instead of 'Today I am going to talk about…'!", formula: "Hook → Core Idea → 2 Concrete Examples → Action Takeaway", videoTopic: "How to Speak Confidently" },
      { title: "Aristotle's Ethos, Pathos & Logos", free: true, duration: "6 min • Free Video", body: "Balance credibility (Ethos), human connection (Pathos), and strong evidence (Logos) to persuade fairly and clearly.", formula: "Persuasion = Trust + Story + Evidence", videoTopic: "Ethos Pathos Logos Persuasion" },
      { title: "High-Impact Essay Structure Blueprint", free: false, duration: "10 min", body: "Write tight introductions, crisp topic sentences, and memorable conclusions." },
      { title: "Eliminating Filler Words & Nervous Pacing", free: false, duration: "8 min", body: "Replace 'um/like' with confident 1-second pauses that command attention." },
      { title: "Debate Strategy & Respectful Rebuttals", free: false, duration: "11 min", body: "Spot logical gaps fast, build strong counter-claims, and stay calm on stage." },
      { title: "Storytelling for Stage & Video Creators", free: false, duration: "10 min", body: "Script memorable educational videos, hooks, and pacing for YouTube and Reels." },
      { title: "Email, Pitch & Interview Mastery", free: false, duration: "11 min", body: "Real templates for writing crisp professional messages that get replies." },
      { title: "Final Presentation Challenge + Certificate", free: false, duration: "12 min", body: "Deliver a 2-minute summary using our PPT decks and unlock your certificate!" }
    ]
  }
];

/* Upcoming Pro Masterclasses — With Live Sunday Zoom Cohort! */
window.ATLAS_PAID_COURSES = [
  {
    id: "pro-fullstack-ai",
    title: "Full-Stack Web & AI Engineering Masterclass",
    icon: "🚀",
    color: "#6366f1",
    price: "₹499",
    priceINR: 499,
    duration: "12 Weeks • Live Sunday Cohort",
    badge: "LIVE COHORT",
    eta: "Every Sunday • 10:30 AM – 13:30 PM",
    isLiveMasterclass: true,
    zoomUrl: "https://us05web.zoom.us/j/88289119638",
    meetingId: "882 8911 9638",
    firstDateISO: "2027-01-03",
    startTime: "10:30",
    endTime: "13:30",
    scheduleLabel: "Repeats Every Sunday • 10:30 AM – 13:30 PM",
    linkNote: "Fresh Zoom link & passcode provided every Saturday via Gmail",
    midClassJoin: true,
    desc: "Build and deploy real-world full-stack apps powered by LLMs, vector search, streaming UIs, and production auth — LIVE on Zoom every Sunday!",
    highlights: ["Repeats every Sunday: 10:30 AM – 13:30 PM", "First session: 3/1/2027 (auto-updates weekly)", "Fresh link provided every Saturday • Mid-class join supported!"]
  },
  {
    id: "pro-calc-ml",
    title: "Applied Calculus & Linear Algebra for ML",
    icon: "🧮",
    color: "#8b5cf6",
    price: "₹399",
    duration: "8 Weeks • 32 Interactive Videos",
    badge: "Popular",
    eta: "Coming Soon",
    desc: "Visual intuition for vectors, matrices, eigenvalues, gradients, and backpropagation powering neural networks.",
    highlights: ["3D visual matrix labs", "Step-by-step problem sets", "Python/NumPy companion notebooks"]
  },
  {
    id: "pro-physics-robotics",
    title: "Interactive Physics & Robotics Engineering",
    icon: "🦾",
    color: "#06b6d4",
    price: "₹599",
    duration: "10 Weeks • 36 Lab Builds",
    badge: "Hands-On",
    eta: "Coming Soon",
    desc: "Simulate PID controllers, kinematics, sensors, circuits, and autonomous robot navigation from scratch.",
    highlights: ["Real-time 2D physics sandboxes", "Sensor fusion mini-projects", "Hardware parts roadmap"]
  }
];

/* Monthly / Annual Subscriptions — AVAILABLE NOW! */
window.ATLAS_SUBSCRIPTIONS = [
  {
    id: "sub-free",
    name: "Explorer",
    price: "₹0",
    amountINR: 0,
    period: "forever",
    color: "#10b981",
    status: "Active Now",
    features: [
      "All 24 subjects & 158 lessons",
      "All 18 interactive science & code labs",
      "164 Kaaji 3D AI Videos & PPTX Studio",
      "231 quizzes, 172 flashcards & Study Notes"
    ]
  },
  {
    id: "sub-plus",
    name: "Atlas Plus",
    price: "₹99",
    amountINR: 99,
    period: "/ month • Available Now",
    color: "#6366f1",
    status: "Available Now",
    highlight: true,
    features: [
      "Everything in Explorer",
      "All ₹49 Starter Packs + ₹1 Winter unlocked",
      "Instant E-Receipt & Auto-Access",
      "Extra Kaaji AI Video voices & downloads"
    ]
  },
  {
    id: "sub-pro",
    name: "Atlas Pro",
    price: "₹199",
    amountINR: 199,
    period: "/ month • Available Now",
    color: "#f59e0b",
    status: "Available Now",
    features: [
      "Everything in Atlas Plus",
      "All Pro Masterclasses included",
      "Priority Gmail mentor support",
      "Verified Certificates for every course"
    ]
  },
  {
    id: "sub-school",
    name: "Family / School",
    price: "₹499",
    amountINR: 499,
    period: "/ month • Available Now",
    color: "#ec4899",
    status: "Available Now",
    features: [
      "Up to 10 student accounts",
      "Teacher progress dashboard",
      "Custom classroom quizzes & assignments",
      "Dedicated setup support"
    ]
  }
];
