/* =====================================================================
   ATLAS ACADEMY Expansion Pack 3:
   - NEW SUBJECT: Abacus & Mental Math (Level 1 → Level 8!)
   - +14 Extra Subtopic Lessons across existing subjects (92 lessons total!)
   - +20 Quiz Questions (160 total) & +12 Flashcards (106 total)
   ===================================================================== */

window.ATLAS_SUBJECTS.push({
  id: "abacus",
  name: "Abacus & Mental Math",
  icon: "🧮",
  color: "#eab308",
  soft: "rgba(234, 179, 8, 0.16)",
  desc: "Master the Soroban abacus from Level 1 bead basics all the way to Level 8 Anzan speed calculation.",
  labLink: "abacus",
  labLabel: "Open Abacus Practice Lab",
  lessons: [
    {
      id: "aba-l1",
      title: "Level 1: Parts of Abacus & Numbers 0–9",
      readTime: "4 min",
      level: "Level 1",
      intro: "The Japanese Soroban abacus turns abstract numbers into physical beads you can see, touch, and slide effortlessly.",
      sections: [
        {
          heading: "Heaven Bead (5) & Earth Beads (1)",
          text: "Each vertical rod represents a place value (Ones, Tens, Hundreds…). A horizontal reckoning bar separates ONE upper Heaven bead (worth 5) from FOUR lower Earth beads (worth 1 each). Only beads touching the bar are counted! Zero means all beads rest away from the bar."
        }
      ],
      formula: "Ones Rod Values:\n  0 = none touching bar     5 = Heaven bead down\n  1–4 = 1–4 Earth beads up  6–9 = Heaven (5) + 1–4 Earth",
      takeaways: [
        "Use your thumb to push Earth beads UP and index finger to push Earth/Heaven beads DOWN.",
        "Always clear the abacus to 0 before starting a new sum.",
        "Practice building numbers 0–999 inside the Interactive Abacus Lab!"
      ],
      check: { q: "On a Soroban abacus, how is the digit 7 represented on a single rod?", opts: ["7 Earth beads up", "1 Heaven bead down + 2 Earth beads up", "2 Heaven beads down", "1 Heaven bead down + 3 Earth beads up"], ans: 1, exp: "5 (Heaven bead) + 2 (Earth beads) = 7." }
    },
    {
      id: "aba-l2",
      title: "Level 2: Direct Addition & Subtraction",
      readTime: "4 min",
      level: "Level 2",
      intro: "Before learning carry tricks, train crisp finger fluency with direct sums where enough beads are already free to move.",
      sections: [
        {
          heading: "Reading & Moving Left to Right",
          text: "Unlike paper arithmetic (right to left), abacus calculation works naturally from LEFT to RIGHT — starting at the largest place value! For 23 + 11: add 1 to Tens (=3), add 1 to Ones (=4) → 34."
        }
      ],
      formula: "Example: 12 + 21 + 55 − 32\n  Start 12 → +21 = 33 → +55 = 88 → −32 = 56",
      takeaways: [
        "Moving 5, 6, 7, 8, or 9 uses a gentle 'pinch' bringing Heaven & Earth beads to the bar simultaneously.",
        "Speed grows from accuracy first — never rush finger posture."
      ],
      check: { q: "In what direction are abacus additions typically entered?", opts: ["Right to left only", "Left to right (largest place first)", "Random order", "Bottom to top"], ans: 1, exp: "Left-to-right matches how numbers are spoken and enables fast mental Anzan." }
    },
    {
      id: "aba-l3",
      title: "Level 3: Small Friends (5-Complements)",
      readTime: "5 min",
      level: "Level 3",
      intro: "What if you have 3 on the Ones rod and need to add 4 — but only 1 Earth bead is left? Call a 'Small Friend'!",
      sections: [
        {
          heading: "Complements That Sum to 5",
          text: "Pairs summing to 5 are Small Friends: (1,4) and (2,3). To ADD +4 when Earth beads run out: bring down +5 and remove −1! To ADD +3: +5 − 2. Subtraction reverses it: −4 = −5 + 1!"
        }
      ],
      formula: "Addition Small Friends:     Subtraction Small Friends:\n  +4 = +5 − 1                 −4 = −5 + 1\n  +3 = +5 − 2                 −3 = −5 + 2\n  +2 = +5 − 3                 −2 = −5 + 3\n  +1 = +5 − 4                 −1 = −5 + 4",
      takeaways: [
        "Small Friends ONLY use the Heaven bead (5) on the SAME rod — no carrying yet!",
        "Practice 3+4, 4+2, 6−3, and 7−4 until the motion becomes automatic."
      ],
      check: { q: "Using Small Friends, how do you compute +3 when only 2 Earth beads remain?", opts: ["+10 − 7", "+5 − 2", "+5 + 2", "−5 + 3"], ans: 1, exp: "+3 = +5 − 2 brings down the Heaven bead and returns 2 Earth beads." }
    },
    {
      id: "aba-l4",
      title: "Level 4: Big Friends (10-Complements)",
      readTime: "5 min",
      level: "Level 4",
      intro: "When a rod fills up past 9, borrow power from the next rod left using Big Friends — pairs that make 10!",
      sections: [
        {
          heading: "Carrying & Borrowing Across Rods",
          text: "Big Friend pairs are (9,1), (8,2), (7,3), (6,4), and (5,5). To add +8 on a rod without space: subtract its friend (−2) and carry +10 to the left rod! For subtraction, −8 becomes −10 + 2."
        }
      ],
      formula: "+9 = −1 +10   |   +8 = −2 +10   |   +7 = −3 +10\n+6 = −4 +10   |   +5 = −5 +10   |   −9 = −10 +1",
      takeaways: [
        "Subtract the friend first, or pinch both rods smoothly in one rhythm.",
        "Chaining Big Friends across 999 + 1 resets all three rods to 0 and puts 1 on Thousands."
      ],
      check: { q: "What is the Big Friend formula to add +7 when a rod lacks room?", opts: ["+5 − 2", "−3 + 10", "−7 + 10", "+3 − 10"], ans: 1, exp: "Since 7 + 3 = 10, +7 equals subtracting 3 and carrying +10 left." }
    },
    {
      id: "aba-l5",
      title: "Level 5: Family / Combination Formulas",
      readTime: "5 min",
      level: "Level 5",
      intro: "Level 5 unlocks tricky moves like 7 + 6 or 12 − 8, where neither direct moves nor a single friend works alone!",
      sections: [
        {
          heading: "Combining +10, −5 & Earth Beads",
          text: "For 6 + 6: you can't add +6 directly, and you don't have 4 Earth beads to take away for −4+10! So split −4 using Small Friends (−4 = −5 + 1): result is +10 − 5 + 1 = 12!"
        }
      ],
      formula: "Combination Addition:          Combination Subtraction:\n  +6 = +1 − 5 + 10               −6 = −10 + 5 − 1\n  +7 = +2 − 5 + 10               −7 = −10 + 5 − 2\n  +8 = +3 − 5 + 10               −8 = −10 + 5 − 3\n  +9 = +4 − 5 + 10               −9 = −10 + 5 − 4",
      takeaways: [
        "Combination rules only occur with +6/+7/+8/+9 (and their subtractions) when the Heaven bead is active.",
        "Once Level 5 clicks, you can add & subtract ANY multi-digit numbers effortlessly!"
      ],
      check: { q: "What is the combination rule for adding +8 on 7 (when Heaven bead is down)?", opts: ["+3 − 5 + 10", "+2 − 5 + 10", "−2 + 10", "+5 − 3"], ans: 0, exp: "7 + 8 = 7 + 3 − 5 + 10 = 15." }
    },
    {
      id: "aba-l6",
      title: "Level 6: Multiplication on the Soroban",
      readTime: "5 min",
      level: "Level 6",
      intro: "Multi-digit multiplication becomes a crisp rhythm of shifting place values and adding partial products!",
      sections: [
        {
          heading: "Counting Rods & Partial Products",
          text: "Place-value alignment is effortless: a 2-digit × 1-digit product reserves 3 rods; m-digits × n-digits starts at rod (m + n). Multiply each digit left-to-right and add the 2-digit product right onto the running answer!"
        }
      ],
      formula: "Example: 43 × 6\n  4 × 6 = 24  (placed at Hundreds–Tens → 240)\n  3 × 6 = 18  (placed at Tens–Ones      → +18 = 258)",
      takeaways: [
        "Always record single-digit products as two digits (e.g., 2 × 3 = '06') so rod alignment never slips!",
        "Knowing times tables 1–9 instantaneously makes Level 6 fly."
      ],
      check: { q: "When multiplying 3 × 2 on the abacus, how should you speak/place it for rod alignment?", opts: ["6", "06", "60", "006"], ans: 1, exp: "Always treat each single-digit product as two digits ('06') to keep place values aligned." }
    },
    {
      id: "aba-l7",
      title: "Level 7: Division & Decimal Precision",
      readTime: "5 min",
      level: "Level 7",
      intro: "Division on the abacus works as clean repeated subtraction, with fixed unit dots marking decimal places automatically.",
      sections: [
        {
          heading: "Estimating Quotient Digits",
          text: "Compare the divisor with the leading digits of the dividend, place each quotient digit to the LEFT, then subtract (quotient × divisor) from the dividend. Continue past the unit-dot marker to obtain accurate decimals to any place!"
        }
      ],
      formula: "Example: 256 ÷ 4\n  25 ÷ 4 → 6  (256 − 240 = 16)\n  16 ÷ 4 → 4  (16 − 16 = 0)  ⇒  Quotient = 64",
      takeaways: [
        "Soroban dots mark every 3rd rod (ones, thousands, millions) for effortless decimal tracking.",
        "If you overestimate a quotient digit, simply lower it by 1 and add back one divisor."
      ],
      check: { q: "On a standard Soroban, what do the small raised dots along the reckoning bar help mark?", opts: ["Decoration only", "Ones/thousands/decimal place-value landmarks", "Maximum bead speed", "Broken rods"], ans: 1, exp: "Unit dots let you instantly read ones, thousands, millions, and decimals." }
    },
    {
      id: "aba-l8",
      title: "Level 8: Anzan (Mental Visualization Mastery)",
      readTime: "5 min",
      level: "Level 8",
      intro: "Grandmasters eventually set the physical abacus aside and slide vivid mental beads inside their mind's eye at lightning speed!",
      sections: [
        {
          heading: "Building Your Mental Soroban",
          text: "Anzan uses the visual right-brain hemisphere instead of verbal counting. Start by picturing 1 rod for flash sums (e.g., 3 + 5 − 2 + 4), then widen your mental frame to 2, 3, and 4 rods. Five minutes of daily flash Anzan builds astonishing concentration, working memory, and number sense!"
        }
      ],
      takeaways: [
        "Close your eyes and picture the actual colors of your beads sliding against the bar.",
        "Keep breathing calmly — calm focus doubles flash-Anzan speed.",
        "Combine Level 8 Anzan with timed quizzes for competition readiness!"
      ],
      check: { q: "What is 'Anzan' in advanced abacus training?", opts: ["Using two physical abacuses", "Mental calculation by visualizing the abacus in your mind", "Writing multiplication tables", "Counting on fingers"], ans: 1, exp: "Anzan translates to mental soroban — manipulating imagined beads visually." }
    }
  ]
});

/* Add extra deep subtopics directly into existing subjects! */
function addLesson(subjectId, lesson) {
  const s = window.ATLAS_SUBJECTS.find(x => x.id === subjectId);
  if (s && !s.lessons.some(l => l.id === lesson.id)) s.lessons.push(lesson);
}

addLesson("math", {
  id: "math-matrices",
  title: "Matrices & Linear Algebra Intro",
  readTime: "4 min",
  level: "Applied",
  intro: "Matrices transform 2D/3D video-game graphics, compress images, and run the core math inside modern AI models.",
  sections: [{ heading: "Grids That Transform Space", text: "A matrix multiplies vectors by taking dot products of rows with columns. Identity matrix I leaves vectors unchanged; determinants measure how much area scales." }],
  formula: "[[a, b], [c, d]] · [x, y] = [a·x + b·y,  c·x + d·y]",
  takeaways: ["Every neural network layer performs matrix multiplication + bias.", "Order matters: A × B ≠ B × A in general."],
  check: { q: "Which matrix leaves any vector unchanged when multiplied?", opts: ["Zero matrix", "Identity matrix (I)", "Random matrix", "Diagonal 2 matrix"], ans: 1, exp: "The identity matrix has 1s on the diagonal and 0s elsewhere." }
});
addLesson("math", {
  id: "math-logs",
  title: "Logarithms & Exponential Growth",
  readTime: "4 min",
  level: "Core",
  intro: "Logarithms answer one simple question: 'What exponent turns this base into that number?' — taming earthquakes, sound dB, and pH!",
  sections: [{ heading: "Inverse of Exponents", text: "Because 10³ = 1,000, we write log₁₀(1,000) = 3. Logarithms turn giant multiplication into neat addition: log(a·b) = log(a) + log(b)." }],
  formula: "log_b(x) = y   ⟺   b^y = x\nExamples:  log₁₀(100) = 2   |   log₂(32) = 5",
  takeaways: ["Richter scale, decibels, and pH are all logarithmic!", "Binary search runs in O(log₂ n) time."],
  check: { q: "What is log₂(64)?", opts: ["4", "5", "6", "8"], ans: 2, exp: "2⁶ = 64, so log₂(64) = 6." }
});
addLesson("physics", {
  id: "phys-thermo",
  title: "Thermodynamics & Entropy",
  readTime: "4 min",
  level: "Core",
  intro: "Why does coffee cool down on its own but never boil spontaneously? Entropy writes the arrow of time!",
  sections: [{ heading: "The Four Laws Simplified", text: "Heat flows spontaneously from hot to cold. First Law: energy is conserved (ΔU = Q − W). Second Law: total entropy (disorder) of an isolated system never decreases." }],
  formula: "ΔU = Q − W    |    Heat Capacity:  Q = m · c · ΔT",
  takeaways: ["No engine can convert 100% of heat into work.", "Ice melting increases entropy because liquid molecules move freely."],
  check: { q: "Which law states that heat flows naturally from hot objects to cooler ones?", opts: ["Newton's 1st", "2nd Law of Thermodynamics", "Ohm's Law", "Hooke's Law"], ans: 1, exp: "Dispersing thermal energy raises total entropy." }
});
addLesson("physics", {
  id: "phys-quantum",
  title: "Quantum Physics Basics",
  readTime: "5 min",
  level: "Advanced",
  intro: "At atomic scales, light and electrons act like BOTH waves and discrete probability packets!",
  sections: [{ heading: "Photons, Superposition & Uncertainty", text: "Energy arrives in quantized packets E = h·f. Heisenberg's uncertainty principle limits knowing exact position AND momentum simultaneously. Quantum computers harness superposition & entanglement." }],
  formula: "Photon Energy:  E = h · f\n(h = 6.626 × 10⁻³⁴ J·s, Planck's constant)",
  takeaways: ["Higher frequency light (UV/X-ray) packs more energy per photon.", "Superposition collapses to one outcome when measured."],
  check: { q: "What determines the energy of a single photon of light?", opts: ["Brightness only", "Frequency (E = hf)", "Travel time", "Direction"], ans: 1, exp: "Planck's relation ties each photon's energy directly to its frequency." }
});
addLesson("chemistry", {
  id: "chem-organic",
  title: "Organic Chemistry & Carbon Chains",
  readTime: "4 min",
  level: "Applied",
  intro: "Carbon's 4 covalent bonds create millions of molecules — fuels, plastics, perfumes, vitamins, and medicines.",
  sections: [{ heading: "Hydrocarbons & Functional Groups", text: "Alkanes (single bonds, e.g. CH₄ methane), alkenes (double bonds), and alcohols (−OH group) follow clean naming prefixes: meth- (1), eth- (2), prop- (3), but- (4)." }],
  takeaways: ["Isomers share identical formulas yet different 3D shapes and properties.", "Carbon skeletons form the backbone of all life."],
  check: { q: "How many carbon atoms does 'propane' contain?", opts: ["1", "2", "3", "4"], ans: 2, exp: "meth=1, eth=2, prop=3, but=4." }
});
addLesson("biology", {
  id: "bio-systems",
  title: "Human Body Organ Systems",
  readTime: "4 min",
  level: "Core",
  intro: "Eleven specialized organ systems cooperate silently every second to pump oxygen, digest fuel, and defend your body.",
  sections: [{ heading: "Teamwork at Scale", text: "Circulatory moves blood & O₂, Respiratory swaps CO₂ for O₂ in alveoli, Digestive breaks food into molecules, Nervous sends rapid electric signals, and Endocrine broadcasts slower hormone messages." }],
  takeaways: ["Homeostasis balances temperature, blood sugar, and fluid levels.", "Red blood cells contain iron-rich hemoglobin to carry oxygen."],
  check: { q: "Which organ system transports hormones slowly through the bloodstream?", opts: ["Skeletal", "Endocrine", "Integumentary", "Muscular"], ans: 1, exp: "Glands release hormones into the blood to regulate growth and metabolism." }
});
addLesson("cs", {
  id: "cs-cyber",
  title: "Cybersecurity & Cryptography Basics",
  readTime: "4 min",
  level: "Applied",
  intro: "Protecting accounts, passwords, and networks relies on clever math: hashing, encryption, and two-factor authentication.",
  sections: [{ heading: "Hashing vs. Encryption", text: "Hashing is one-way (great for storing passwords safely!). Encryption is two-way using secret keys (great for HTTPS messages). Never reuse passwords — passphrases + MFA stop 99% of attacks!" }],
  takeaways: ["Public-key cryptography uses a public lock and private key.", "Phishing tricks humans, not encryption — always check sender domains!"],
  check: { q: "Why should servers HASH passwords instead of storing them in plain text?", opts: ["Hashing is shorter", "Hashes are one-way so leaked databases don't expose raw passwords", "It speeds up Wi-Fi", "To delete accounts"], ans: 1, exp: "Modern salted hashes protect user credentials even after a breach." }
});
addLesson("cs", {
  id: "cs-databases",
  title: "Databases & SQL Essentials",
  readTime: "4 min",
  level: "Applied",
  intro: "Almost every modern app stores structured records in relational tables queried cleanly with SQL.",
  sections: [{ heading: "Tables, Primary Keys & Queries", text: "Rows are individual records; columns are attributes. SQL lets you SELECT, filter (WHERE), sort (ORDER BY), and JOIN tables across millions of rows in milliseconds using indexes!" }],
  formula: "SELECT name, score FROM students\nWHERE score >= 90\nORDER BY score DESC;",
  takeaways: ["Indexes speed up searches dramatically like a book's index.", "Foreign keys link related tables safely."],
  check: { q: "Which SQL clause filters rows matching a condition?", opts: ["SELECT", "WHERE", "DROP", "JOIN ONLY"], ans: 1, exp: "WHERE filters records before returning query output." }
});
addLesson("history", {
  id: "hist-india",
  title: "Ancient Indian Science & Mathematics",
  readTime: "4 min",
  level: "Core",
  intro: "Ancient Indian scholars revolutionized global math, medicine, and astronomy — gifting humanity zero, the decimal place system, and trigonometry!",
  sections: [{ heading: "From Zero to Aryabhata", text: "Aryabhata (499 CE) calculated π closely and proposed Earth rotates on its axis. Brahmagupta wrote formal rules for zero and negative numbers. Sushruta pioneered detailed surgical texts." }],
  takeaways: ["The base-10 positional number system we use worldwide originated in India.", "Nalanda University drew scholars from across Asia."],
  check: { q: "Which ancient Indian mathematician formalized arithmetic rules for zero and negative numbers?", opts: ["Brahmagupta", "Euclid", "Newton", "Galileo"], ans: 0, exp: "Brahmagupta's Brahmasphutasiddhanta (628 CE) laid out zero's operations." }
});
addLesson("geography", {
  id: "geo-maps",
  title: "Maps, Projections & GPS",
  readTime: "4 min",
  level: "Applied",
  intro: "Flattening a round Earth onto a flat phone screen always stretches something — shape, distance, or land area!",
  sections: [{ heading: "Why Greenland Looks Huge", text: "Mercator maps preserve angles for sailors yet enlarge polar lands dramatically (Africa is actually ~14× larger than Greenland!). GPS trilaterates your position using atomic clocks on 4+ orbiting satellites." }],
  takeaways: ["Globes show true relative sizes; every flat map makes a trade-off.", "GPS depends on Einstein's relativity to stay accurate within meters."],
  check: { q: "How many satellites does a GPS receiver generally need to pinpoint a 3D position + clock?", opts: ["1", "2", "4 or more", "100"], ans: 2, exp: "Three satellites locate 3D position; a fourth resolves receiver clock offset." }
});
addLesson("economics", {
  id: "econ-investing",
  title: "Stocks, Bonds & Diversification",
  readTime: "4 min",
  level: "Applied",
  intro: "Understand how businesses raise capital and how everyday savers build resilient long-term wealth.",
  sections: [{ heading: "Ownership vs. Lending", text: "A stock gives partial ownership in a company (higher growth potential + higher swings). A bond is a loan paying fixed interest (lower risk). Index funds buy hundreds of companies at once to diversify automatically!" }],
  takeaways: ["Never risk money you need short-term on volatile assets.", "Low fees + broad diversification + time beat chasing hot tips."],
  check: { q: "What is the main benefit of holding an index fund instead of a single stock?", opts: ["Guaranteed zero loss", "Instant diversification across many companies", "Higher fees", "Doubles daily"], ans: 1, exp: "Spreading ownership lowers single-company failure risk." }
});
addLesson("music", {
  id: "mus-modes",
  title: "Musical Modes & Emotion",
  readTime: "4 min",
  level: "Advanced",
  intro: "Start the exact same white keys of C Major on different notes and unlock 7 colorful cinematic moods!",
  sections: [{ heading: "From Bright Lydian to Dark Phrygian", text: "Ionian = classic Major. Dorian (D→D) sounds cool/jazzy. Lydian (F→F) floats like sci-fi movie scores! Aeolian (A→A) is natural minor. Try them in our Piano Studio!" }],
  takeaways: ["Film composers switch modes instantaneously to evoke wonder, mystery, or tension."],
  check: { q: "Which mode built on the white keys D to D has a smooth, jazzy minor feel?", opts: ["Lydian", "Dorian", "Ionian", "Locrian"], ans: 1, exp: "Dorian is a minor mode with a signature bright raised 6th." }
});
addLesson("languages", {
  id: "lang-idioms",
  title: "Idioms, Metaphors & Culture",
  readTime: "4 min",
  level: "Applied",
  intro: "Languages capture how cultures view time, nature, and humor through vivid idioms that don't translate word-for-word.",
  sections: [{ heading: "Beyond Literal Translation", text: "English says 'break a leg' for good luck; Spanish says 'no hay mal que por bien no venga' (every cloud has a silver lining); Japanese says 'neko no te mo karitai' (so busy I'd borrow a cat's paw!)." }],
  takeaways: ["Learning idioms turns robotic textbook speech into warm, natural conversation."],
  check: { q: "What is an idiom?", opts: ["A grammatical typo", "A phrase whose figurative meaning differs from its literal words", "A silent letter", "A number system"], ans: 1, exp: "Idioms carry cultural figurative meaning beyond individual word definitions." }
});
addLesson("thinking", {
  id: "think-systems",
  title: "Systems Thinking & Feedback Loops",
  readTime: "4 min",
  level: "Advanced",
  intro: "Instead of blaming single events, systems thinkers map reinforcing and balancing loops connecting whole ecosystems, cities, and habits.",
  sections: [{ heading: "Two Core Loops", text: "Reinforcing loops amplify change (compound interest, viral trends). Balancing loops stabilize systems (thermostats, hunger/fullness, predator–prey balance). Small delays can trigger big oscillations!" }],
  takeaways: ["Ask: 'And then what?' to spot second-order consequences."],
  check: { q: "Compound interest growing faster each year is an example of which loop?", opts: ["Balancing loop", "Reinforcing (positive feedback) loop", "Dead loop", "Open loop"], ans: 1, exp: "Output feeds back to amplify further growth." }
});

/* Add 20 new quizzes (Abacus + new subtopics) */
window.ATLAS_QUIZZES.push(
  { id: "qab1", subject: "abacus", diff: "easy", q: "On a Soroban abacus, how much is ONE upper Heaven bead worth?", opts: ["1", "2", "5", "10"], ans: 2, exp: "Each Heaven bead above the reckoning bar equals 5." },
  { id: "qab2", subject: "abacus", diff: "easy", q: "Which digit is shown by 1 Heaven bead down + 3 Earth beads up?", opts: ["4", "7", "8", "9"], ans: 2, exp: "5 + 3 = 8." },
  { id: "qab3", subject: "abacus", diff: "easy", q: "In Level 3 Small Friends, what is the complement formula for +4?", opts: ["+5 − 1", "+5 − 2", "+10 − 6", "+4 − 5"], ans: 0, exp: "Small Friends sum to 5: +4 = +5 − 1." },
  { id: "qab4", subject: "abacus", diff: "medium", q: "In Level 4 Big Friends, what is the formula for +9?", opts: ["+5 − 1", "−1 + 10", "+1 − 10", "−9 + 10"], ans: 1, exp: "Since 9 + 1 = 10, +9 = −1 + 10." },
  { id: "qab5", subject: "abacus", diff: "medium", q: "Which finger moves Earth beads UP on the Soroban?", opts: ["Pinky", "Thumb", "Ring finger", "Palm"], ans: 1, exp: "Thumb pushes Earth beads up; index finger pushes beads down." },
  { id: "qab6", subject: "abacus", diff: "medium", q: "In Level 5 Combination formulas, +6 equals:", opts: ["+1 − 5 + 10", "+2 − 5 + 10", "−4 + 5", "+5 + 1"], ans: 0, exp: "Replace −4 with −5 + 1: +6 = +1 − 5 + 10." },
  { id: "qab7", subject: "abacus", diff: "hard", q: "In Level 6 Multiplication, how should 2 × 4 be placed for clean rod alignment?", opts: ["8", "08", "80", "800"], ans: 1, exp: "Speak every single-digit product as two digits ('08')." },
  { id: "qab8", subject: "abacus", diff: "hard", q: "What is Level 8 Anzan?", opts: ["Drawing grids", "Visualizing and calculating on an imaginary mental abacus", "Using two rulers", "Adding right to left"], ans: 1, exp: "Anzan uses vivid mental visualization for super-fast math." },
  { id: "qab9", subject: "abacus", diff: "easy", q: "How many Earth beads sit below the bar on each standard Soroban rod?", opts: ["2", "4", "5", "10"], ans: 1, exp: "4 Earth beads (4×1) + 1 Heaven bead (5) represent digits 0–9." },
  { id: "qab10", subject: "abacus", diff: "medium", q: "Which direction do you compute addition on a Soroban?", opts: ["Left to right", "Right to left only", "Bottom to top", "Diagonal"], ans: 0, exp: "Left-to-right supports natural spoken order and mental Anzan." },

  { id: "qex1", subject: "math", diff: "medium", q: "What is log₂(32)?", opts: ["3", "4", "5", "6"], ans: 2, exp: "2⁵ = 32." },
  { id: "qex2", subject: "math", diff: "hard", q: "Multiplying a vector by the Identity Matrix I yields:", opts: ["Zero vector", "The exact same vector", "Negative vector", "Double length"], ans: 1, exp: "I acts like multiplying by 1." },
  { id: "qex3", subject: "physics", diff: "medium", q: "Which law governs the inevitable rise of entropy in isolated systems?", opts: ["Ohm's Law", "2nd Law of Thermodynamics", "Snell's Law", "Hooke's Law"], ans: 1, exp: "Total entropy never decreases spontaneously." },
  { id: "qex4", subject: "chemistry", diff: "easy", q: "How many carbons does 'ethane' have?", opts: ["1", "2", "3", "4"], ans: 1, exp: "Prefix 'eth-' means 2 carbons." },
  { id: "qex5", subject: "cs", diff: "medium", q: "Which technique stores passwords safely as irreversible fingerprints?", opts: ["Plain text", "One-way Hashing", "Compression", "Sorting"], ans: 1, exp: "Passwords should always be hashed (with salt)." },
  { id: "qex6", subject: "cs", diff: "easy", q: "Which SQL keyword specifies which rows to filter?", opts: ["WHERE", "INTO", "SUM", "DROP"], ans: 0, exp: "WHERE applies filter conditions." },
  { id: "qex7", subject: "history", diff: "medium", q: "Which ancient Indian mathematician wrote systematic rules for zero?", opts: ["Brahmagupta", "Pythagoras", "Copernicus", "Euler"], ans: 0, exp: "Published in 628 CE." },
  { id: "qex8", subject: "geography", diff: "medium", q: "Minimum satellites typically needed by GPS for 3D location + time sync?", opts: ["1", "2", "4", "12"], ans: 2, exp: "3 for x/y/z + 1 for receiver clock offset." },
  { id: "qex9", subject: "economics", diff: "easy", q: "Spreading investments across many companies to lower risk is called:", opts: ["Inflation", "Diversification", "Leverage", "Default"], ans: 1, exp: "Diversification cushions single-company drops." },
  { id: "qex10", subject: "thinking", diff: "medium", q: "Compound growth that accelerates itself is which type of loop?", opts: ["Balancing", "Reinforcing", "Linear", "Static"], ans: 1, exp: "Reinforcing loops amplify change over time." }
);

window.ATLAS_FLASHCARDS.push(
  { id: "ab1", subject: "abacus", q: "What are the bead values on a Soroban rod?", a: "1 Heaven bead = 5; 4 Earth beads = 1 each (total 0–9 per rod)." },
  { id: "ab2", subject: "abacus", q: "Small Friends (5-complement) for +4, +3, +2, +1?", a: "+4=+5−1, +3=+5−2, +2=+5−3, +1=+5−4." },
  { id: "ab3", subject: "abacus", q: "Big Friends (10-complement) for +9, +8, +7, +6?", a: "+9=−1+10, +8=−2+10, +7=−3+10, +6=−4+10." },
  { id: "ab4", subject: "abacus", q: "What is Level 5 Combination +8?", a: "+8 = +3 − 5 + 10 (when Heaven bead is already down)." },
  { id: "ab5", subject: "abacus", q: "Why speak 2 × 4 as '08' in abacus multiplication?", a: "To keep exact 2-digit rod alignment for partial products." },
  { id: "ab6", subject: "abacus", q: "Define Anzan (Level 8).", a: "Performing lightning-fast arithmetic by visualizing sliding Soroban beads mentally." },
  { id: "ex1", subject: "math", q: "What does log_b(x) ask?", a: "What exponent raises base b to equal x? (e.g., log₁₀(1000) = 3)." },
  { id: "ex2", subject: "cs", q: "Hashing vs. Encryption?", a: "Hashing is one-way (passwords); encryption is two-way with keys (HTTPS)." },
  { id: "ex3", subject: "cs", q: "Write a basic SQL filter query.", a: "SELECT * FROM users WHERE score >= 90 ORDER BY score DESC;" },
  { id: "ex4", subject: "history", q: "What global math gift came from Brahmagupta (628 CE)?", a: "Formal arithmetic rules for zero and negative numbers." },
  { id: "ex5", subject: "geography", q: "Why does Greenland look huge on Mercator maps?", a: "Mercator preserves angles for navigation but stretches area near the poles." },
  { id: "ex6", subject: "thinking", q: "Reinforcing vs. Balancing feedback loop?", a: "Reinforcing amplifies change (compounding); balancing stabilizes it (thermostat)." }
);

/* Olympiad Excellence Pack (₹699 — NOW OPEN WITH 2 FREE PREVIEW MODULES & VIDEOS!) */
window.ATLAS_OLYMPIAD_PACK = {
  id: "olympiad-pack-699",
  title: "Olympiad Excellence Pack (All-in-One)",
  price: "₹699",
  priceINR: 699,
  status: "Available Now",
  badge: "OPEN NOW • FREE PREVIEW",
  desc: "Targeted training pack for IMO (Math), NSO (Science), IEO (English), NCO (Cyber/CS), and Abacus/Astronomy Olympiads — with 2 FREE preview modules, mock tests, Kaaji 3D video solutions, and printable PPT revision decks.",
  exams: ["IMO — Math Olympiad", "NSO — Science Olympiad", "IEO — English Olympiad", "NCO — Cyber & CS Olympiad", "Astronomy & Abacus Speed Finals"],
  highlights: [
    "2 FREE Preview Modules + 3D Kaaji Videos",
    "250+ Olympiad-level challenge problems with hints",
    "Timed mock tests with rank-style analytics",
    "Printable notes-ready PPT revision decks + Certificate"
  ],
  modules: [
    { title: "IMO Number Theory & Pigeonhole Principle Tricks", free: true, duration: "8 min • Free Video", body: "If 13 socks sit in 12 drawers, at least one drawer holds 2! Master parity, remainder cycles (mod 10 last digits), and clever Pigeonhole shortcuts used in IMO & OGO rounds.", formula: "⌈N / k⌉ items guaranteed in at least one box!", videoTopic: "Pigeonhole Principle and Olympiad Math Tricks" },
    { title: "NSO Experimental Reasoning & Variable Control", free: true, duration: "7 min • Free Video", body: "Crack tricky Science Olympiad graphs by separating Independent Variable (what you change), Dependent Variable (what you measure), and Controls (what stays fixed).", formula: "Fair Test = Change ONLY 1 variable at a time", videoTopic: "Science Olympiad Experimental Reasoning" },
    { title: "IMO Geometry Chasing & Olympiad Inequalities", free: false, duration: "14 min", body: "Cyclic quadrilaterals, angle chasing, AM-GM inequality, and visual area splitting strategies." },
    { title: "NSO Physics, Chemistry & Bio HOTS Drills", free: false, duration: "15 min", body: "High-Order Thinking Questions across circuits, ray optics, balancing reactions, and genetics." },
    { title: "IEO Vocabulary, Analogies & Speed Reading", free: false, duration: "12 min", body: "Greek/Latin roots, tone detection, error spotting, and rapid comprehension tactics." },
    { title: "NCO Algorithms, Flowcharts & Logic Puzzles", free: false, duration: "13 min", body: "Binary puzzles, loop dry-runs, sorting complexity, and cybersecurity scenarios." },
    { title: "Astronomy & Abacus Level 8 Speed Finals", free: false, duration: "14 min", body: "Orbital questions, star magnitudes, and Flash Anzan lightning calculation drills." },
    { title: "3 Full Timed Mock Tests + Verified Olympiad Certificate", free: false, duration: "30 min", body: "Simulate real exam timing with worked solutions and unlock your signed Olympiad certificate!" }
  ]
};
