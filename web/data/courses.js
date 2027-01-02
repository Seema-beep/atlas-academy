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
  },
  {
    id: "r49-abacus-anzan",
    title: "Abacus & Flash Anzan Pro (L1–L8)",
    icon: "🧮",
    color: "#eab308",
    price: 49,
    duration: "4 Weeks • 8 Full Modules",
    badge: "NEW",
    desc: "Go from Soroban bead basics (Level 1) to Small/Big Friends, multiplication, division & Level 8 mental Flash Anzan!",
    highlights: ["2 FREE preview modules + animated video", "8 Full Modules (Levels 1–8)", "Competition speed drills + certificate"],
    modules: [
      { title: "Level 1–2: Soroban Rods & Direct Speed Moves", free: true, duration: "6 min • Free Video", body: "Master the Heaven bead (5) and 4 Earth beads (1 each), left-to-right reading, and crisp pinch finger technique.", formula: "Digit 7 = Heaven (5) + 2 Earth (1+1)", videoTopic: "Abacus Soroban Bead Basics and Direct Moves" },
      { title: "Level 3: Small Friends (5-Complements) Fast Drills", free: true, duration: "7 min • Free Video", body: "Pairs summing to 5 unlock seamless rod moves: +4 = +5 − 1, +3 = +5 − 2, +2 = +5 − 3, +1 = +5 − 4!", formula: "+4 = +5 − 1   |   +3 = +5 − 2   |   −4 = −5 + 1", videoTopic: "Abacus Small Friends 5-Complements" },
      { title: "Level 4: Big Friends (10-Complements) Carry", free: false, duration: "10 min", body: "Train instant carries and borrows across tens, hundreds, and thousands rods." },
      { title: "Level 5: Combination / Family Formulas", free: false, duration: "11 min", body: "Handle +6/+7/+8/+9 when the Heaven bead is already active with effortless muscle memory." },
      { title: "Level 6: Multi-Digit Abacus Multiplication", free: false, duration: "12 min", body: "Place 2-digit partial products left-to-right accurately at competition pace." },
      { title: "Level 7: Division & Decimal Precision", free: false, duration: "12 min", body: "Estimate quotient digits rapidly and track unit-dot decimals effortlessly." },
      { title: "Level 8: Flash Anzan Mental Visualization", free: false, duration: "14 min", body: "Slide vivid imaginary beads in your mind's eye for lightning mental sums!" },
      { title: "Timed Championship Mock + Certificate", free: false, duration: "15 min", body: "Complete a 50-question speed sprint and unlock your Abacus champion certificate." }
    ]
  },
  {
    id: "r49-space-rockets",
    title: "ISRO, Rockets & Astronomy Lab",
    icon: "🛸",
    color: "#38bdf8",
    price: 49,
    duration: "4 Weeks • 8 Full Modules",
    badge: "NEW",
    desc: "Explore thrust physics, orbits, Chandrayaan-3, JWST, black holes, and astronaut survival with Kaaji's animated space lab!",
    highlights: ["2 FREE preview modules + animated video", "8 Full Modules + orbit sims", "Rocketry & space certificate"],
    modules: [
      { title: "How Rockets Beat Gravity (Newton's 3rd Law)", free: true, duration: "6 min • Free Video", body: "Rockets accelerate even better in vacuum! See how supersonic exhaust thrust and multi-stage fuel shedding reach Low Earth Orbit.", formula: "Δv = v_e · ln(m₀ / m_f)", videoTopic: "How Rockets Work Thrust and Space Orbits" },
      { title: "Orbital Mechanics: Falling Around Earth", free: true, duration: "7 min • Free Video", body: "Why astronauts float in ~90% Earth gravity! Compute orbital speed (~7.8 km/s) and geostationary altitude (35,786 km).", formula: "v_orbit = √(G·M / r) ≈ 7.8 km/s", videoTopic: "Space Orbits and Satellites" },
      { title: "ISRO's Chandrayaan-3 & Aditya-L1 Deep Dive", free: false, duration: "11 min", body: "Analyze frugal slingshot trajectories, soft lunar landing, and solar L1 halo orbits." },
      { title: "Inside JWST, Voyager & Deep Space Probes", free: false, duration: "10 min", body: "How infrared mirrors peer 13.5 billion years back and talk across billions of km." },
      { title: "Black Holes, Neutron Stars & Time Dilation", free: false, duration: "12 min", body: "Event horizons, escape velocity exceeding light, and Einstein's gravity bending time." },
      { title: "Living on Space Stations & Closed-Loop Life", free: false, duration: "10 min", body: "98% water recycling, zero-G exercise, radiation shielding, and hydroponic food." },
      { title: "Mission Design Challenge in Solar Lab", free: false, duration: "13 min", body: "Plan a realistic Earth → Mars transfer window using Hohmann ellipses." },
      { title: "Junior Rocket Scientist Quiz + Certificate", free: false, duration: "12 min", body: "Pass the space mission review and claim your Kaaji & Manvik Talukdar certificate!" }
    ]
  },
  {
    id: "r49-startup-money",
    title: "Young Founder & Smart Money Pack",
    icon: "💼",
    color: "#f59e0b",
    price: 49,
    duration: "3 Weeks • 8 Full Modules",
    badge: "NEW",
    desc: "Learn compounding, budgeting, pricing, building an MVP, pitching bold ideas, and launching real student projects!",
    highlights: ["2 FREE preview modules + animated video", "8 Full Modules + pitch template", "Entrepreneur certificate"],
    modules: [
      { title: "Spotting Real Problems & Building an MVP", free: true, duration: "6 min • Free Video", body: "Great founders solve urgent daily needs with the simplest working version first—then learn rapidly from real users!", formula: "Build → Measure → Learn → Iterate", videoTopic: "Startup MVP and Business Pricing" },
      { title: "Compound Interest & Smart Saving Rules", free: true, duration: "7 min • Free Video", body: "See how small regular savings snowball exponentially over years—and why starting early multiplies freedom.", formula: "A = P · (1 + r/n)^(n·t)", videoTopic: "Economics Compound Interest and Smart Money" },
      { title: "Budgeting Basics (50 / 30 / 20 Framework)", free: false, duration: "9 min", body: "Split allowance or earnings cleanly across needs, wants, and future goals." },
      { title: "Unit Economics, Margins & Fair Pricing", free: false, duration: "11 min", body: "Price products affordably (like ₹1 & ₹49!) while keeping growth sustainable." },
      { title: "Supply, Demand & Market Psychology", free: false, duration: "10 min", body: "Read price curves, incentives, scarcity, and why people choose what they buy." },
      { title: "Brand Storytelling & Zero-Budget Marketing", free: false, duration: "11 min", body: "Turn useful educational content and word-of-mouth into loyal communities." },
      { title: "The 5-Slide Founder Pitch Deck", free: false, duration: "12 min", body: "Structure Problem → Solution → Proof → Audience → Ask in under 60 crisp seconds." },
      { title: "Launch Plan Capstone + Certificate", free: false, duration: "14 min", body: "Draft your own 1-page mini-business plan and unlock your Founder certificate!" }
    ]
  },
  {
    id: "r49-memory-focus",
    title: "Memory, Focus & Exam Topper Blueprint",
    icon: "🧠",
    color: "#ec4899",
    price: 49,
    duration: "3 Weeks • 8 Full Modules",
    badge: "NEW",
    desc: "Science-backed active recall, spaced repetition, habit loops, exam calm, speed reading, and zero-procrastination routines.",
    highlights: ["2 FREE preview modules + animated video", "8 Full Modules + study planner", "Peak learner certificate"],
    modules: [
      { title: "Active Recall & Beating the Forgetting Curve", free: true, duration: "6 min • Free Video", body: "Testing yourself locks concepts into long-term memory up to 3× stronger than passive rereading or highlighting!", formula: "Review Days:  Day 1 → Day 3 → Day 7 → Day 21", videoTopic: "Psychology Memory Active Recall and Habits" },
      { title: "The Habit Loop: Cue, Routine & Reward", free: true, duration: "6 min • Free Video", body: "Design your desk & phone so focused study happens automatically—building unstoppable 1% daily momentum.", formula: "Cue → Tiny Routine → Instant Reward", videoTopic: "Brain Habit Loop and Growth Mindset" },
      { title: "Deep Focus Blocks (Pomodoro 25/5 & 50/10)", free: false, duration: "9 min", body: "Eliminate digital distractions and enter deep flow states during homework & revision." },
      { title: "Feynman Technique for Complex Chapters", free: false, duration: "10 min", body: "Expose hidden blind spots fast by explaining concepts simply like Kaaji!" },
      { title: "Memory Palace & Visual Peg Tricks", free: false, duration: "11 min", body: "Memorize history dates, formulas, and periodic groups effortlessly using vivid imagery." },
      { title: "Growth Mindset & Calm Exam Confidence", free: false, duration: "10 min", body: "Use breathing resets and 'I haven't mastered this YET' reframes before tough tests." },
      { title: "Sleep, Nutrition & Brain Performance", free: false, duration: "9 min", body: "Why 8+ hours of sleep transfers daytime study into permanent recall overnight." },
      { title: "7-Day Exam Topper Schedule + Certificate", free: false, duration: "12 min", body: "Customize your weekly Atlas Study Planner and earn your Peak Learner certificate!" }
    ]
  }
];

/* Pro Masterclasses — ALL OPEN NOW with Live Sunday Zoom Cohort + Free Previews! */
window.ATLAS_PAID_COURSES = [
  {
    id: "pro-fullstack-ai",
    title: "Full-Stack Web & AI Engineering Masterclass",
    icon: "🚀",
    color: "#6366f1",
    price: "₹499",
    priceINR: 499,
    status: "Available Now",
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
    highlights: ["Repeats every Sunday: 10:30 AM – 13:30 PM", "2 FREE preview modules + animated videos", "Fresh link every Saturday • Mid-class join supported!"],
    modules: [
      { title: "Modern Full-Stack Architecture & Live Deployments", free: true, duration: "9 min • Free Video", body: "See how browsers, CDNs, serverless edge workers, and databases cooperate to serve fast global web apps 24/7.", formula: "Client UI → HTTPS API Proxy → AI / Database", videoTopic: "Full Stack Web and AI Engineering Architecture" },
      { title: "Integrating Gemini AI Safely with API Proxies", free: true, duration: "8 min • Free Video", body: "Never expose secret API keys inside browser JS! Route requests securely through edge workers with rate checks & clean JSON.", formula: "Browser → Worker Proxy (Secret Env) → Gemini API", videoTopic: "Building AI Chatbots with Gemini API" },
      { title: "Responsive UI Systems & Smooth Animations", free: false, duration: "15 min", body: "Craft crisp dark/light design tokens, glass cards, and 60 fps canvas visuals." },
      { title: "Auth, Sessions, Passwords & OTP Safety", free: false, duration: "16 min", body: "Implement salted password hashing, Firebase Phone Auth, and safe redirect flows." },
      { title: "Serverless Checkout, Orders & Webhooks", free: false, duration: "18 min", body: "Verify payments server-side with HMAC signatures and send automated E-Receipts." },
      { title: "RAG, Embeddings & Smart Knowledge Search", free: false, duration: "18 min", body: "Ground AI chatbots with accurate citations over your own notes & documents." },
      { title: "Performance, Caching, PWAs & Offline Sync", free: false, duration: "15 min", body: "Service workers, instant reloads, Lighthouse 95+ scores, and mobile installability." },
      { title: "Live Sunday Demo Day + Master Certificate", free: false, duration: "20 min", body: "Ship your flagship AI web app live on Zoom and earn your Masterclass certificate!" }
    ]
  },
  {
    id: "pro-calc-ml",
    title: "Applied Calculus & Linear Algebra for ML",
    icon: "🧮",
    color: "#8b5cf6",
    price: "₹399",
    priceINR: 399,
    status: "Available Now",
    duration: "8 Weeks • 8 Full Modules",
    badge: "OPEN NOW",
    eta: "Available Now",
    desc: "Visual intuition for vectors, matrices, eigenvalues, gradients, and backpropagation powering neural networks.",
    highlights: ["2 FREE preview modules + animated video", "3D visual matrix & tangent labs", "Python/NumPy companion roadmap"],
    modules: [
      { title: "Vectors, Dot Products & Geometric Meaning", free: true, duration: "8 min • Free Video", body: "Vectors measure both direction and strength! Dot products power cosine similarity, search engines, and AI attention scores.", formula: "a · b = |a||b| cos(θ) = a₁b₁ + a₂b₂", videoTopic: "Vectors and Linear Algebra for AI" },
      { title: "Derivatives as Slopes & Gradient Descent", free: true, duration: "9 min • Free Video", body: "AI models learn by rolling downhill along the loss surface—each step follows the negative gradient scaled by the learning rate.", formula: "w_new = w_old − α · ∂Loss/∂w", videoTopic: "Calculus Derivatives and Gradient Descent" },
      { title: "Matrices as Space Transformations", free: false, duration: "14 min", body: "Watch 2×2 matrices rotate, shear, and stretch entire grids and 3D models live." },
      { title: "Determinants, Inverses & Eigenvalues", free: false, duration: "15 min", body: "Find stable axes of transformation powering PCA compression and physics modes." },
      { title: "Partial Derivatives & the Chain Rule", free: false, duration: "14 min", body: "Trace how changing one neuron weight ripples through deep network layers." },
      { title: "Probability Distributions & Bayes' Theorem", free: false, duration: "13 min", body: "Update beliefs logically from noisy real-world observations and data." },
      { title: "Backpropagation Built from Scratch", free: false, duration: "18 min", body: "Implement a tiny neural network step-by-step and watch accuracy climb!" },
      { title: "ML Math Capstone + Certificate", free: false, duration: "16 min", body: "Solve applied optimization puzzles and unlock your ML Math certificate!" }
    ]
  },
  {
    id: "pro-physics-robotics",
    title: "Interactive Physics & Robotics Engineering",
    icon: "🦾",
    color: "#06b6d4",
    price: "₹599",
    priceINR: 599,
    status: "Available Now",
    duration: "10 Weeks • 8 Full Modules",
    badge: "OPEN NOW",
    eta: "Available Now",
    desc: "Simulate PID controllers, kinematics, sensors, circuits, and autonomous robot navigation from scratch.",
    highlights: ["2 FREE preview modules + animated video", "Real-time physics & circuit sims", "Hardware parts roadmap + certificate"],
    modules: [
      { title: "Kinematics, Torque & Robot Arm Reach", free: true, duration: "8 min • Free Video", body: "Map joint angles (θ₁, θ₂) to exact gripper positions using sine/cosine trigonometry and balance motor torque safely.", formula: "τ = r × F = r·F·sin(θ)", videoTopic: "Physics Robotics Kinematics and Circuits" },
      { title: "Sensors, Ohm's Law & Microcontroller Circuits", free: true, duration: "7 min • Free Video", body: "Wire ultrasonic, IR, and IMU sensors safely to Arduino/ESP32 pins using V = I·R current-limiting calculations.", formula: "V = I · R   |   P = V · I", videoTopic: "Electronics Ohm Law and Robot Sensors" },
      { title: "Motor Drivers, PWM Speed & H-Bridges", free: false, duration: "14 min", body: "Control DC & servo motors smoothly in both directions without overheating pins." },
      { title: "PID Control: Smooth Balancing & Line Following", free: false, duration: "16 min", body: "Tune Proportional, Integral & Derivative gains so robots stay rock steady." },
      { title: "Ultrasonic & LiDAR Obstacle Avoidance", free: false, duration: "13 min", body: "Compute distances from echo times and build smart path-planning logic." },
      { title: "Autonomous Mapping & Waypoint Navigation", free: false, duration: "15 min", body: "Combine wheel encoders and compass headings to steer toward exact targets." },
      { title: "Energy, Batteries & Safe Power Budgeting", free: false, duration: "11 min", body: "Calculate battery mAh runtime, voltage regulators, and protection diodes." },
      { title: "Virtual Robot Capstone + Certificate", free: false, duration: "18 min", body: "Submit your robot blueprint & simulation report for your Robotics certificate!" }
    ]
  },
  {
    id: "pro-quantum-ai",
    title: "Quantum Computing & Modern AI Frontier",
    icon: "⚛️",
    color: "#818cf8",
    price: "₹299",
    priceINR: 299,
    status: "Available Now",
    duration: "6 Weeks • 8 Full Modules",
    badge: "NEW • OPEN NOW",
    eta: "Available Now",
    desc: "Dive into photons, wave-particle duality, qubits, superposition, entanglement, silicon chips, and next-gen AI systems!",
    highlights: ["2 FREE preview modules + animated video", "Animated qubit & double-slit visuals", "Future tech certificate"],
    modules: [
      { title: "Wave-Particle Duality & the Double-Slit Mystery", free: true, duration: "7 min • Free Video", body: "Single electrons fired through two slits still draw interference stripes! Light arrives in energy packets called photons.", formula: "E = h · f   (Planck-Einstein Relation)", videoTopic: "Quantum Physics Wave Particle Duality" },
      { title: "Qubits, Superposition & Quantum Gates", free: true, duration: "8 min • Free Video", body: "While classical bits hold 0 OR 1, qubits blend basis states on the Bloch sphere until measured—powering quantum parallelism!", formula: "|ψ⟩ = α|0⟩ + β|1⟩   where |α|² + |β|² = 1", videoTopic: "Quantum Computing Qubits and Superposition" },
      { title: "Entanglement & Instant Correlation Myths", free: false, duration: "12 min", body: "Understand Bell states clearly—and why entanglement still respects the speed of light." },
      { title: "Einstein's Relativity & Everyday GPS Clocks", free: false, duration: "11 min", body: "See why satellites orbiting Earth require daily nanosecond relativity corrections." },
      { title: "Silicon Transistors & AI GPU Architectures", free: false, duration: "13 min", body: "How quantum band gaps let billions of microscopic switches run neural nets." },
      { title: "Grover's Search & Shor's Cryptography Ideas", free: false, duration: "14 min", body: "Intuitive walkthrough of why quantum algorithms challenge classic encryption." },
      { title: "Quantum Ethics, Post-Quantum Security & Careers", free: false, duration: "11 min", body: "Real skills, open simulators, and study paths to enter quantum engineering early." },
      { title: "Quantum Frontier Quiz + Certificate", free: false, duration: "14 min", body: "Complete the quantum challenge and earn your Future Tech certificate!" }
    ]
  },
  {
    id: "pro-data-python",
    title: "Data Science, SQL & Python Automation",
    icon: "📊",
    color: "#10b981",
    price: "₹199",
    priceINR: 199,
    status: "Available Now",
    duration: "6 Weeks • 8 Full Modules",
    badge: "NEW • OPEN NOW",
    eta: "Available Now",
    desc: "Master Python scripting, SQL queries, clean data charts, automation bots, and real-world analytics storytelling!",
    highlights: ["2 FREE preview modules + animated video", "Hands-on SQL & Python mini-builds", "Data Analyst certificate"],
    modules: [
      { title: "Python Automation Essentials: Lists, Loops & Dicts", free: true, duration: "7 min • Free Video", body: "Automate boring file sorting, grade calculations, and daily summaries in 15 crisp lines of readable Python code!", formula: "[x*x for x in nums if x > 0]", videoTopic: "Python Automation and Coding Essentials" },
      { title: "SQL Fundamentals: SELECT, WHERE & GROUP BY", free: true, duration: "7 min • Free Video", body: "Query millions of database rows cleanly in milliseconds using exact English-like SQL statements.", formula: "SELECT subject, AVG(score) FROM tests GROUP BY subject;", videoTopic: "SQL Database Queries and Data Analysis" },
      { title: "Cleaning Messy CSVs & Missing Values", free: false, duration: "12 min", body: "Catch duplicate rows, outlier spikes, and formatting bugs before charting." },
      { title: "Visual Storytelling with Charts & KPIs", free: false, duration: "11 min", body: "Pick the exact right bar, line, scatter, or histogram so insights pop cleanly." },
      { title: "Statistics, Averages, Spread & Correlation", free: false, duration: "13 min", body: "Tell mean vs. median traps apart and avoid confusing correlation with causation." },
      { title: "Building Your Own Automated Study Report", free: false, duration: "14 min", body: "Generate weekly XP, quiz accuracy, and streak dashboards from raw JSON data." },
      { title: "APIs, JSON Pipelines & Web Dashboards", free: false, duration: "14 min", body: "Pull live weather, space, or public data into interactive browser dashboards." },
      { title: "Data Science Capstone + Certificate", free: false, duration: "15 min", body: "Present a 3-chart discovery report and claim your Data Science certificate!" }
    ]
  },
  {
    id: "pro-creator-brand",
    title: "Creator Studio, Video Scripting & Portfolio",
    icon: "🎬",
    color: "#f43f5e",
    price: "₹149",
    priceINR: 149,
    status: "Available Now",
    duration: "4 Weeks • 8 Full Modules",
    badge: "NEW • OPEN NOW",
    eta: "Available Now",
    desc: "Learn high-retention scripting, visual design, clear voiceovers, thumbnail psychology, and building a standout personal brand!",
    highlights: ["2 FREE preview modules + animated video", "Script + thumbnail checklists", "Creator Studio certificate"],
    modules: [
      { title: "The 3-Second Hook & Retention Story Arc", free: true, duration: "6 min • Free Video", body: "Keep learners watching to the end with curiosity loops, crisp pacing, and visual pattern breaks every 8–12 seconds.", formula: "Hook → Promise → Visual Proof → Payoff → Next Step", videoTopic: "Video Scripting Storytelling and Speaking" },
      { title: "Thumbnail Contrast & Clean Visual Hierarchy", free: true, duration: "6 min • Free Video", body: "Limit thumbnails to 1 focal subject, 2–4 punchy words, strong color contrast, and instant readability on mobile!", formula: "Rule of 3:  Subject + Emotion + Big Contrast Text", videoTopic: "Design Visual Hierarchy and Creativity" },
      { title: "Writing Clear Educational Scripts with AI", free: false, duration: "10 min", body: "Turn dense textbook chapters into warm, exciting 3-minute explainer videos." },
      { title: "Confident Voiceovers & Audio Clarity", free: false, duration: "9 min", body: "Use breath pacing, smiling tone, and simple mic tricks for studio-grade speech." },
      { title: "Building Your Personal Portfolio Website", free: false, duration: "13 min", body: "Showcase projects, certificates, and achievements on a fast public HTTPS page." },
      { title: "Slide Design & Memorable Presentations", free: false, duration: "11 min", body: "Turn boring bullet walls into crisp visual decks that impress judges & audiences." },
      { title: "Safe Digital Citizenship & Audience Growth", free: false, duration: "10 min", body: "Grow ethically with consistent publishing, smart titles, and respectful communities." },
      { title: "Creator Portfolio Capstone + Certificate", free: false, duration: "14 min", body: "Publish your showcase page and unlock your Creator Studio certificate!" }
    ]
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
      "164 Kaaji Animated 3D AI Videos & PPTX",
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
      "All 8 ₹49 Starter Packs + ₹1 Winter unlocked",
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
      "All 6 Pro Masterclasses + ₹699 Olympiad Pack",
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
      "Up to 10 student accounts (All Courses!)",
      "Teacher progress dashboard",
      "Custom classroom quizzes & assignments",
      "Dedicated setup support"
    ]
  }
];
