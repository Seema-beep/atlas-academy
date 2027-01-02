/* =====================================================================
   ATLAS ACADEMY Expansion Pack 6 — 24-Subject World-Class Edition!
   +4 New Subjects (+16 Lessons -> 24 Subjects, 158 Lessons, 164 3D Videos!)
   +16 Quiz Questions (231 total) & +16 Flashcards (172 total)
   ===================================================================== */

window.ATLAS_SUBJECTS.push(
  {
    id: "spaceexp",
    name: "Space Exploration & Rocketry",
    icon: "🛸",
    color: "#38bdf8",
    soft: "rgba(56, 189, 248, 0.16)",
    desc: "Rocket equations, orbital mechanics, ISRO & NASA missions, satellites, and deep-space survival.",
    labLink: "solar",
    labLabel: "Open Solar System Lab",
    lessons: [
      { id: "sp-rockets", title: "How Rockets Work: Thrust & Action-Reaction", readTime: "4 min", level: "Foundations", intro: "Rockets don't push against air — they work even better in the vacuum of space by throwing hot exhaust backward at supersonic speed!", sections: [{ heading: "Newton's Third Law in Space", text: "Every action has an equal and opposite reaction. The Tsiolkovsky rocket equation shows why multi-stage rockets drop empty fuel tanks to reach orbit efficiently." }], formula: "Δv = v_e · ln(m₀ / m_f)", takeaways: ["Empty stages are shed mid-flight so the engine stops hauling dead weight."], check: { q: "Which law of motion explains why a rocket accelerates forward in a vacuum?", opts: ["Newton's 3rd Law", "Ohm's Law", "Boyle's Law", "Hooke's Law"], ans: 0, exp: "Exhaust pushed backward pushes the rocket equally forward." } },
      { id: "sp-orbits", title: "Orbits: Falling Forever Around Earth", readTime: "4 min", level: "Core", intro: "Astronauts float not because gravity disappeared — they are falling sideways so fast that Earth curves away beneath them!", sections: [{ heading: "Orbital Velocity", text: "Low Earth Orbit satellites travel at ~7.8 km/s (~28,000 km/h), circling the entire planet in ~90 minutes. Geostationary satellites match Earth's 24-hour spin high at 35,786 km." }], formula: "v_orbit = √(G·M / r)", takeaways: ["Gravity in Low Earth Orbit is still ~90% as strong as on the ground!"], check: { q: "Roughly how fast must a satellite travel to stay in Low Earth Orbit?", opts: ["100 km/h", "7.8 km/s", "500 m/s", "Speed of light"], ans: 1, exp: "~28,000 km/h keeps it falling cleanly around Earth." } },
      { id: "sp-missions", title: "ISRO, NASA & Historic Space Missions", readTime: "5 min", level: "Applied", intro: "From Apollo 11 and Voyager to ISRO's Chandrayaan-3 South Pole landing and Aditya-L1 solar observatory, humanity keeps pushing farther!", sections: [{ heading: "Frugal & Bold Engineering", text: "Chandrayaan-3 achieved the world's first soft landing near the Moon's south pole in 2023. James Webb Space Telescope (JWST) peers 13.5+ billion years back in infrared light." }], takeaways: ["Modern space science blends international teamwork, robotics, and clever orbital slingshots."], check: { q: "Which mission achieved the first soft landing near the Moon's south pole in 2023?", opts: ["Apollo 11", "Chandrayaan-3", "Sputnik 1", "Cassini"], ans: 1, exp: "ISRO's Chandrayaan-3 Vikram lander touched down on August 23, 2023." } },
      { id: "sp-living", title: "Living in Space: Microgravity & Life Support", readTime: "4 min", level: "Applied", intro: "In orbit, crews recycle ~98% of their water, exercise 2 hours daily to protect bones, and grow fresh lettuce under LED lights!", sections: [{ heading: "Closed-Loop Survival", text: "Without Earth's atmosphere, spacecraft shield against radiation, balance oxygen/CO₂, and regulate extreme swings from +120°C in sunlight to −150°C in shadow." }], takeaways: ["Space habitats inspire ultra-efficient water recycling and clean farming on Earth."], check: { q: "Why do astronauts on space stations exercise ~2 hours every day?", opts: ["Boredom only", "To prevent muscle and bone loss in microgravity", "To speed up orbit", "To charge batteries"], ans: 1, exp: "Without constant weight bearing, bones & muscles weaken quickly." } }
    ]
  },
  {
    id: "business",
    name: "Entrepreneurship & Startups",
    icon: "💼",
    color: "#f59e0b",
    soft: "rgba(245, 158, 11, 0.16)",
    desc: "Spot real problems, build MVPs, understand pricing & unit economics, and pitch bold ideas.",
    lessons: [
      { id: "biz-problem", title: "Finding Problems Worth Solving", readTime: "4 min", level: "Foundations", intro: "Every great company — from Google to Atlas Academy — starts by solving a real pain point simply and affordably.", sections: [{ heading: "Listen Before Building", text: "Talk to real users! Ask what frustrates them today instead of guessing. A vitamin is nice-to-have; a painkiller solves an urgent daily need." }], takeaways: ["Love the problem more than your first prototype."], check: { q: "What is the best first step before building a brand-new product?", opts: ["Spend all savings on ads", "Talk to real users to validate the problem", "Ignore feedback", "Copy randomly"], ans: 1, exp: "Validated user needs save months of wasted effort." } },
      { id: "biz-mvp", title: "MVP: Launch Small, Learn Fast", readTime: "4 min", level: "Core", intro: "A Minimum Viable Product (MVP) is the simplest working version you can put in real people's hands to learn quickly.", sections: [{ heading: "Build → Measure → Learn", text: "Launch core value first, watch what users actually click and love, fix friction fast, and iterate weekly!" }], takeaways: ["Real feedback from 10 honest users beats 100 days of guessing."], check: { q: "What does MVP stand for in startups?", opts: ["Most Valuable Player", "Minimum Viable Product", "Maximum Video Price", "Manual Version Plan"], ans: 1, exp: "Ship the smallest useful version to test assumptions quickly." } },
      { id: "biz-pricing", title: "Unit Economics, Margin & Fair Pricing", readTime: "4 min", level: "Applied", intro: "Revenue is vanity, profit is sanity! Knowing what each customer costs to serve keeps a mission sustainable forever.", sections: [{ heading: "Healthy Margins", text: "Gross Margin = (Price − Direct Cost) / Price. High-value digital education lets founders price access affordably (like ₹1 & ₹49!) while still funding growth." }], formula: "Profit = Revenue − Total Costs", takeaways: ["Always track both Customer Acquisition Cost (CAC) and Lifetime Value (LTV)."], check: { q: "A startup stays financially healthy over time when:", opts: ["Costs always exceed revenue", "Revenue exceeds total costs sustainably", "It never sets prices", "It avoids tracking numbers"], ans: 1, exp: "Positive unit economics fund continuous improvement." } },
      { id: "biz-pitch", title: "Storytelling, Pitching & Leadership", readTime: "4 min", level: "Applied", intro: "Great founders explain a bold vision in 30 crisp seconds that anyone — student, parent, or investor — instantly grasps!", sections: [{ heading: "The 5-Slide Pitch", text: "1) Problem, 2) Your Solution, 3) Why Now / Proof, 4) Who It Helps, 5) Clear Next Step. Speak with honesty, energy, and evidence." }], takeaways: ["Teams win through trust, clarity, and relentless curiosity."], check: { q: "What should open a sharp 1-minute startup pitch?", opts: ["A 10-minute history lecture", "The clear, relatable problem you solve", "Fine print terms", "Font names"], ans: 1, exp: "Hooks listeners immediately on why your solution matters." } }
    ]
  },
  {
    id: "psychology",
    name: "Psychology & Human Behavior",
    icon: "🧠",
    color: "#ec4899",
    soft: "rgba(236, 72, 153, 0.16)",
    desc: "How memory works, habit loops, growth mindset, focus psychology, and emotional intelligence.",
    lessons: [
      { id: "psy-memory", title: "Active Recall & Spaced Repetition", readTime: "4 min", level: "Foundations", intro: "Re-reading notes feels smooth yet fades fast; testing yourself strengthens neural pathways up to 3× longer!", sections: [{ heading: "Beat the Forgetting Curve", text: "Review new ideas right before you'd forget them (Day 1 → Day 3 → Day 7 → Day 21). That's exactly how Atlas Academy's SM-2 Flashcards work!" }], takeaways: ["Closing the book and explaining it aloud beats highlighting ten pages."], check: { q: "Which study method builds the strongest long-term memory?", opts: ["Passive re-reading", "Active recall + spaced repetition", "Cramming at 3 AM", "Highlighting everything"], ans: 1, exp: "Retrieving information strengthens durable memory traces." } },
      { id: "psy-habits", title: "The Habit Loop: Cue, Routine, Reward", readTime: "4 min", level: "Core", intro: "Nearly 40% of daily actions run on autopilot habits. Design your environment so good choices are the easiest choices!", sections: [{ heading: "Make Good Habits Obvious", text: "Put your study notebook on your desk tonight (Cue), study 15 focused minutes (Routine), and celebrate your Atlas XP streak (Reward)!" }], takeaways: ["Tiny 1% daily habits compound into massive yearly transformation."], check: { q: "What are the three classic parts of a Habit Loop?", opts: ["Cue → Routine → Reward", "Sleep → Run → Eat", "Cost → Price → Tax", "Input → Error → Crash"], ans: 0, exp: "Cues trigger routines; rewards wire them into memory." } },
      { id: "psy-mindset", title: "Growth Mindset & Overcoming Self-Doubt", readTime: "4 min", level: "Applied", intro: "Saying 'I can't do this YET' literally keeps your brain's problem-solving networks switched ON!", sections: [{ heading: "Effort Builds Ability", text: "Carol Dweck's research shows students praised for strategy and persistence tackle harder puzzles and bounce back faster than those told they are simply 'naturally smart'." }], takeaways: ["Mistakes are GPS recalculations — never permanent labels."], check: { q: "Which word transforms a fixed-mindset thought into a growth-mindset thought?", opts: ["Never", "Yet", "Impossible", "Always bad"], ans: 1, exp: "'I haven't mastered this yet' invites practice and improvement." } },
      { id: "psy-eq", title: "Emotional Intelligence & Empathy", readTime: "4 min", level: "Applied", intro: "Recognizing your own emotions and tuning into others' feelings builds stronger friendships, leadership, and teamwork.", sections: [{ heading: "Name It to Tame It", text: "Labeling stress ('I feel nervous before this test') calms the amygdala and activates calm rational planning in the prefrontal cortex." }], takeaways: ["Listening to understand beats waiting for your turn to talk."], check: { q: "What is a core skill of emotional intelligence?", opts: ["Ignoring feelings completely", "Recognizing and managing emotions with empathy", "Winning every argument", "Interrupting speakers"], ans: 1, exp: "Self-awareness + empathy elevate every relationship." } }
    ]
  },
  {
    id: "quantum",
    name: "Quantum & Modern Physics",
    icon: "⚛️",
    color: "#818cf8",
    soft: "rgba(129, 140, 248, 0.16)",
    desc: "Wave-particle duality, Einstein's relativity, microchips & semiconductors, and quantum computing.",
    lessons: [
      { id: "qm-duality", title: "Wave-Particle Duality & Photons", readTime: "4 min", level: "Foundations", intro: "At tiny atomic scales, light and electrons act like BOTH waves and particles depending on how we observe them!", sections: [{ heading: "The Double-Slit Mystery", text: "Single electrons fired through two slits still build wave interference stripes over time! Einstein explained the photoelectric effect showing light arrives in energy packets called photons." }], formula: "E = h · f   (Planck-Einstein Relation)", takeaways: ["Higher-frequency light (UV/X-ray) packs more energy per photon than red light."], check: { q: "What are discrete packets of light energy called?", opts: ["Protons", "Photons", "Neurons", "Quarks"], ans: 1, exp: "Photons carry energy E = h·f." } },
      { id: "qm-relativity", title: "Einstein's Relativity & Time Dilation", readTime: "5 min", level: "Core", intro: "Time isn't rigid across the universe — moving clocks tick slightly slower, and GPS satellites must correct for it every single day!", sections: [{ heading: "E = mc²", text: "Matter and energy are two sides of one coin. Tiny mass converted in the Sun's fusion core powers sunlight across 150 million km!" }], formula: "E = m · c²   (c ≈ 3 × 10⁸ m/s)", takeaways: ["Without relativity corrections, GPS maps would drift ~10 km every single day!"], check: { q: "Which everyday technology relies on Einstein's relativity corrections to stay accurate?", opts: ["Pencil", "GPS satellite navigation", "Chalkboard", "Candle"], ans: 1, exp: "Atomic clocks in orbit run slightly differently than ground clocks." } },
      { id: "qm-chips", title: "Semiconductors & Billions of Transistors", readTime: "4 min", level: "Applied", intro: "Quantum band-gap rules in silicon make every smartphone, laptop, solar panel, and AI chip possible!", sections: [{ heading: "Microscopic Switches", text: "Modern processors pack tens of billions of nanometer-scale transistors on a single chip smaller than your thumbnail — flipping billions of times per second." }], takeaways: ["Doping silicon with tiny impurities tunes how smoothly electrons flow."], check: { q: "Which element forms the backbone of modern computer microchips?", opts: ["Silicon (Si)", "Helium (He)", "Sodium (Na)", "Mercury (Hg)"], ans: 0, exp: "Silicon is the classic semiconductor powering CPUs and GPUs." } },
      { id: "qm-compute", title: "Quantum Computing: Qubits Explained", readTime: "4 min", level: "Advanced", intro: "Classical bits are strictly 0 OR 1. Qubits harness superposition and entanglement to explore vast problem spaces simultaneously!", sections: [{ heading: "Future Breakthroughs", text: "Quantum computers won't replace laptops for video streaming — they excel at simulating molecules for new medicines, clean batteries, and complex optimization." }], takeaways: ["Qubits must be kept colder than deep space (~15 millikelvin) to stay coherent."], check: { q: "What property allows a qubit to represent a combination of 0 and 1 before measurement?", opts: ["Superposition", "Friction", "Osmosis", "Inflation"], ans: 0, exp: "Superposition combines quantum basis states until measured." } }
    ]
  }
);

window.ATLAS_QUIZZES.push(
  { id: "q6sp1", subject: "spaceexp", diff: "easy", q: "Which law of motion powers rocket propulsion in vacuum?", opts: ["Newton's 3rd Law", "Ohm's Law", "Archimedes' Principle", "Hooke's Law"], ans: 0, exp: "Equal and opposite reaction." },
  { id: "q6sp2", subject: "spaceexp", diff: "medium", q: "Approximate speed needed for Low Earth Orbit?", opts: ["7.8 km/s", "78 m/s", "780 km/s", "1 km/s"], ans: 0, exp: "~28,000 km/h." },
  { id: "q6sp3", subject: "spaceexp", diff: "easy", q: "Which mission soft-landed near the Moon's south pole in 2023?", opts: ["Chandrayaan-3", "Apollo 8", "Voyager 1", "Skylab"], ans: 0, exp: "ISRO's historic landing." },
  { id: "q6sp4", subject: "spaceexp", diff: "medium", q: "Why do astronauts exercise ~2 hours daily?", opts: ["Prevent bone & muscle loss", "Make fuel", "Charge radios", "Cool engines"], ans: 0, exp: "Counteracts microgravity weakening." },

  { id: "q6bz1", subject: "business", diff: "easy", q: "What does MVP mean in startups?", opts: ["Minimum Viable Product", "Max Video Plan", "Main Value Price", "Multi Venture Pitch"], ans: 0, exp: "Simplest usable version to learn fast." },
  { id: "q6bz2", subject: "business", diff: "easy", q: "Profit equals:", opts: ["Revenue − Costs", "Revenue + Costs", "Costs ÷ Price", "Views × Likes"], ans: 0, exp: "Core business equation." },
  { id: "q6bz3", subject: "business", diff: "medium", q: "Best way to validate a new idea before building heavily?", opts: ["Talk to real users", "Hide the idea forever", "Buy billboards", "Ignore complaints"], ans: 0, exp: "Customer feedback lowers risk." },
  { id: "q6bz4", subject: "business", diff: "medium", q: "What opens a great 1-minute pitch?", opts: ["A clear relatable problem", "Random trivia", "Long footnotes", "Colors"], ans: 0, exp: "Makes listeners care immediately." },

  { id: "q6ps1", subject: "psychology", diff: "easy", q: "Most durable memory study method:", opts: ["Active recall + spaced repetition", "Passive highlighting", "Rereading once", "Skipping sleep"], ans: 0, exp: "Strengthens retrieval pathways." },
  { id: "q6ps2", subject: "psychology", diff: "easy", q: "The three stages of a Habit Loop are:", opts: ["Cue → Routine → Reward", "Start → Stop → Forget", "Buy → Sell → Save", "Read → Close → Sleep"], ans: 0, exp: "Charles Duhigg's framework." },
  { id: "q6ps3", subject: "psychology", diff: "medium", q: "Growth mindset reframes 'I can't do this' into:", opts: ["I can't do this YET", "I give up forever", "Too hard", "Not fair"], ans: 0, exp: "'Yet' keeps effort open." },
  { id: "q6ps4", subject: "psychology", diff: "medium", q: "Labeling an emotion calmly helps:", opts: ["Reduce amygdala stress response", "Increase panic", "Erase memories", "Stop sleep"], ans: 0, exp: "'Name it to tame it'." },

  { id: "q6qm1", subject: "quantum", diff: "easy", q: "Discrete packets of light energy are called:", opts: ["Photons", "Electrons", "Neurons", "Atoms"], ans: 0, exp: "E = h·f." },
  { id: "q6qm2", subject: "quantum", diff: "easy", q: "Which formula links mass and energy?", opts: ["E = mc²", "F = ma", "V = IR", "a² + b² = c²"], ans: 0, exp: "Einstein's mass-energy equivalence." },
  { id: "q6qm3", subject: "quantum", diff: "medium", q: "Main semiconductor element in modern CPUs:", opts: ["Silicon", "Argon", "Lead", "Calcium"], ans: 0, exp: "Silicon (Si) powers transistors." },
  { id: "q6qm4", subject: "quantum", diff: "hard", q: "Qubits combine 0 and 1 using:", opts: ["Superposition", "Corrosion", "Refraction", "Diffusion"], ans: 0, exp: "Core quantum computing feature." }
);

window.ATLAS_FLASHCARDS.push(
  { id: "fc6sp1", subject: "spaceexp", q: "What is the Tsiolkovsky rocket equation?", a: "Δv = v_e · ln(m₀ / m_f)" },
  { id: "fc6sp2", subject: "spaceexp", q: "Low Earth Orbit speed?", a: "~7.8 km/s (~28,000 km/h)." },
  { id: "fc6sp3", subject: "spaceexp", q: "Chandrayaan-3 milestone?", a: "First soft landing near the Moon's south pole (2023)." },
  { id: "fc6sp4", subject: "spaceexp", q: "Geostationary orbit altitude?", a: "35,786 km above the equator (24-hr period)." },
  { id: "fc6bz1", subject: "business", q: "MVP meaning?", a: "Minimum Viable Product — simplest version to test with users." },
  { id: "fc6bz2", subject: "business", q: "Profit formula?", a: "Profit = Revenue − Total Costs." },
  { id: "fc6bz3", subject: "business", q: "Gross margin formula?", a: "(Price − Direct Cost) ÷ Price." },
  { id: "fc6bz4", subject: "business", q: "Best opening of a startup pitch?", a: "The clear, urgent problem your audience feels." },
  { id: "fc6ps1", subject: "psychology", q: "Habit Loop 3 steps?", a: "Cue → Routine → Reward." },
  { id: "fc6ps2", subject: "psychology", q: "Why active recall beats rereading?", a: "Retrieving information strengthens durable neural connections." },
  { id: "fc6ps3", subject: "psychology", q: "Magic growth-mindset word?", a: "'Yet' (I haven't mastered this yet)." },
  { id: "fc6ps4", subject: "psychology", q: "'Name it to tame it' means?", a: "Labeling an emotion calms stress and engages rational planning." },
  { id: "fc6qm1", subject: "quantum", q: "Photon energy formula?", a: "E = h · f (Planck constant × frequency)." },
  { id: "fc6qm2", subject: "quantum", q: "Einstein's mass-energy formula?", a: "E = m · c²." },
  { id: "fc6qm3", subject: "quantum", q: "Why GPS needs relativity?", a: "Orbital atomic clocks drift ~10 km/day without correction." },
  { id: "fc6qm4", subject: "quantum", q: "What is superposition in a qubit?", a: "Holding a quantum combination of 0 and 1 until measured." }
);
