/* =====================================================================
   ATLAS ACADEMY Expansion Pack 4:
   +30 Brand-New Deep Subtopic Lessons (2 per subject across ALL 15 subjects -> 122 total!)
   +30 Quiz Questions (190 total)
   +30 Flashcards (136 total)
   +15 Glossary Terms (85 total)
   ===================================================================== */

(() => {
  function pushLesson(subjectId, lesson) {
    const s = window.ATLAS_SUBJECTS.find(x => x.id === subjectId);
    if (s && !s.lessons.some(l => l.id === lesson.id)) s.lessons.push(lesson);
  }

  // MATHEMATICS (+2 -> 9)
  pushLesson("math", {
    id: "math-complex",
    title: "Complex Numbers & Imaginary Unit i",
    readTime: "4 min",
    level: "Advanced",
    intro: "What is √−1? Defining i = √−1 unlocks solutions to EVERY polynomial and powers alternating-current engineering and quantum mechanics!",
    sections: [{ heading: "Numbers on a 2D Plane", text: "A complex number z = a + bi combines a real part (a) and an imaginary part (b). Multiplying by i rotates any vector 90° counterclockwise on the complex plane! Euler's formula e^(iθ) = cos θ + i sin θ bridges exponentials and waves." }],
    formula: "i² = −1   |   z = a + bi   |   |z| = √(a² + b²)\n(3 + 2i) + (1 + 4i) = 4 + 6i\nEuler:  e^(iπ) + 1 = 0",
    takeaways: ["Every degree-n polynomial has exactly n roots in the complex numbers.", "Multiplying by i rotates a point 90° around the origin.", "Electrical engineers use j (same as i) to analyze AC circuits."],
    check: { q: "What is i³ equal to (given i² = −1)?", opts: ["1", "−1", "i", "−i"], ans: 3, exp: "i³ = i² × i = (−1) × i = −i." }
  });
  pushLesson("math", {
    id: "math-sequences",
    title: "Sequences, Series & Fibonacci",
    readTime: "4 min",
    level: "Core",
    intro: "From saving money every month to spiral sunflower seeds, ordered number patterns govern growth across math and nature.",
    sections: [{ heading: "Arithmetic vs. Geometric vs. Fibonacci", text: "Arithmetic sequences add a constant step d (2, 5, 8, 11…). Geometric sequences multiply by a constant ratio r (3, 6, 12, 24…). Fibonacci adds the previous two terms (1, 1, 2, 3, 5, 8, 13…), whose ratio approaches the Golden Ratio φ ≈ 1.618!" }],
    formula: "Arithmetic nth:  aₙ = a₁ + (n−1)d   |   Sum 1..n = n(n+1)/2\nGeometric nth:   aₙ = a₁ · r^(n−1)",
    takeaways: ["Young Gauss famously summed 1 + 2 + … + 100 = 50 × 101 = 5,050 in seconds!", "Geometric growth explodes much faster than arithmetic growth.", "φ = (1 + √5) / 2 ≈ 1.61803."],
    check: { q: "What is the sum of the first 20 positive integers (1 + 2 + … + 20)?", opts: ["190", "200", "210", "220"], ans: 2, exp: "Using n(n+1)/2: 20 × 21 / 2 = 210." }
  });

  // PHYSICS (+2 -> 9)
  pushLesson("physics", {
    id: "phys-magnetism",
    title: "Magnetism & Electromagnetism",
    readTime: "4 min",
    level: "Core",
    intro: "Electricity and magnetism are two faces of ONE force — moving charges create magnetic fields, and changing magnets induce electric currents!",
    sections: [{ heading: "Faraday's Breakthrough", text: "Pass current through a coiled wire and you build an electromagnet. Move a magnet through a coil and you generate electricity (Faraday's Law) — powering virtually every hydroelectric dam, wind turbine, and generator on Earth!" }],
    formula: "Lorentz Force:  F = q · v · B · sin(θ)\nRight-Hand Rule: thumb = current, curled fingers = magnetic field",
    takeaways: ["Every magnet has BOTH a North and South pole — slicing one in half creates two smaller magnets.", "Speakers use electromagnets vibrating against permanent magnets to push air waves.", "Electric motors convert electricity → motion; generators do the reverse."],
    check: { q: "Which discovery explains how spinning turbines generate electricity inside a wire coil?", opts: ["Ohm's Law", "Faraday's Electromagnetic Induction", "Snell's Law", "Boyle's Law"], ans: 1, exp: "A changing magnetic flux through a coil induces an electric voltage." }
  });
  pushLesson("physics", {
    id: "phys-nuclear",
    title: "Nuclear Physics: Fission, Fusion & Half-Life",
    readTime: "5 min",
    level: "Advanced",
    intro: "Holding protons together inside an atomic nucleus requires the universe's strongest force — unlocking energies millions of times higher than chemical burning.",
    sections: [{ heading: "Splitting vs. Joining Nuclei", text: "Fission splits heavy nuclei like Uranium-235 into lighter fragments plus neutrons (powering nuclear reactors). Fusion squeezes light hydrogen nuclei into helium (powering stars!). Unstable isotopes decay predictably by half-life." }],
    formula: "Remaining Mass:  N(t) = N₀ · (½)^(t / T½)\nMass–Energy:     E = Δm · c²",
    takeaways: ["After 3 half-lives, (1/2)³ = 1/8 (12.5%) of the original radioactive sample remains.", "Carbon-14 dating (T½ ≈ 5,730 yrs) reveals the age of ancient wood and bones.", "Fusion produces far less long-lived radioactive waste than fission."],
    check: { q: "If a sample has a half-life of 10 days, how much remains after 30 days?", opts: ["50%", "25%", "12.5%", "0%"], ans: 2, exp: "30 days = 3 half-lives → (½)³ = 1/8 = 12.5%." }
  });

  // CHEMISTRY (+2 -> 8)
  pushLesson("chemistry", {
    id: "chem-rates",
    title: "Reaction Rates & Equilibrium",
    readTime: "4 min",
    level: "Core",
    intro: "Some reactions explode in microseconds; rust creeps over decades. Collision theory explains why — and how chemists control speed!",
    sections: [{ heading: "Four Speed Levers + Le Chatelier", text: "Reactions speed up when molecules collide harder and more often: raise temperature, boost concentration, increase surface area (powder vs. chunk), or add a catalyst. Reversible reactions reach dynamic equilibrium where forward and reverse speeds match." }],
    formula: "N₂ + 3 H₂  ⇌  2 NH₃   (Haber process for fertilizers)\nLe Chatelier: disturb a system → it shifts to partially counteract the change.",
    takeaways: ["Temperature works by giving more particles energy above the activation barrier.", "Equilibrium means equal RATES — NOT equal amounts of reactants and products.", "Refrigerators slow food spoilage by reducing collision energy."],
    check: { q: "Why does crushed sugar dissolve faster in tea than a solid sugar cube?", opts: ["It weighs less", "Greater exposed surface area increases collisions", "It has lower pH", "It is colder"], ans: 1, exp: "Breaking a solid exposes far more surface particles to water molecules." }
  });
  pushLesson("chemistry", {
    id: "chem-redox",
    title: "Electrochemistry & Batteries",
    readTime: "4 min",
    level: "Applied",
    intro: "Every phone, laptop, and EV runs on controlled redox chemistry — shuttling electrons out through your circuit while ions balance inside.",
    sections: [{ heading: "OIL RIG & Anode vs. Cathode", text: "Oxidation Is Loss of electrons (occurs at the Anode). Reduction Is Gain of electrons (occurs at the Cathode). Separating the two half-reactions forces electrons through a wire, doing useful electrical work!" }],
    formula: "OIL RIG:  Oxidation = Loss of e⁻  |  Reduction = Gain of e⁻\nZn → Zn²⁺ + 2e⁻ (anode)    |    Cu²⁺ + 2e⁻ → Cu (cathode)",
    takeaways: ["Rechargeable lithium-ion batteries reverse the redox reaction when plugged in.", "Electroplating coats jewelry and car parts with protective gold, silver, or chrome.", "Rusting is slow oxidation of iron exposed to oxygen and moisture."],
    check: { q: "Remembering OIL RIG, what happens to an atom that gets OXIDIZED?", opts: ["Gains protons", "Loses electrons", "Gains electrons", "Splits its nucleus"], ans: 1, exp: "Oxidation Is Loss (of electrons); Reduction Is Gain." }
  });

  // BIOLOGY (+2 -> 8)
  pushLesson("biology", {
    id: "bio-microbes",
    title: "Microbiology: Bacteria, Fungi & Viruses",
    readTime: "4 min",
    level: "Foundations",
    intro: "Invisible ecosystems outnumber your own human cells inside your gut — baking bread, recycling forests, and shaping global oxygen.",
    sections: [{ heading: "Tiny Giants of Earth", text: "Bacteria are single-celled prokaryotes (some helpful, some pathogenic). Fungi decompose dead matter with threadlike hyphae and yield penicillin. Viruses are non-cellular genetic packets that hijack living host cells to replicate." }],
    takeaways: ["Your gut microbiome helps digest fiber and synthesize vitamins like K and B12.", "Yeast (a fungus) ferments sugar into CO₂ bubbles that make bread rise!", "Bacteriophages are viruses that hunt bacteria — promising tools against superbugs."],
    check: { q: "Which group is NOT composed of living cells and needs a host cell to reproduce?", opts: ["Bacteria", "Fungi", "Viruses", "Algae"], ans: 2, exp: "Viruses consist of DNA/RNA inside a protein coat and lack cellular machinery." }
  });
  pushLesson("biology", {
    id: "bio-biotech",
    title: "Biotechnology, CRISPR & Gene Editing",
    readTime: "5 min",
    level: "Advanced",
    intro: "Scientists can now read entire genomes in hours and edit single DNA letters with molecular scissors borrowed from bacteria!",
    sections: [{ heading: "Editing Life's Code", text: "CRISPR-Cas9 uses a programmable RNA guide to steer the Cas9 enzyme to an exact DNA sequence and snip it. Combined with PCR (copying DNA millions of times), biotech enables mRNA vaccines, insulin brewed by bacteria, and drought-resistant crops." }],
    takeaways: ["Bacterial insulin replaced animal-derived insulin safely in the 1980s.", "PCR amplifies tiny DNA traces for medical diagnostics and forensics.", "Gene editing raises vital ethical questions about safety and fairness."],
    check: { q: "In CRISPR-Cas9 gene editing, what directs the Cas9 protein to the exact target DNA sequence?", opts: ["A magnet", "A guide RNA strand", "Sunlight", "A ribosome"], ans: 1, exp: "The programmable guide RNA pairs with the matching DNA target letters." }
  });

  // COMPUTER SCIENCE (+2 -> 9)
  pushLesson("cs", {
    id: "cs-oop",
    title: "Object-Oriented Programming (OOP)",
    readTime: "4 min",
    level: "Core",
    intro: "Large software systems stay manageable by modeling real-world concepts as clean reusable objects bundling data + behavior together.",
    sections: [{ heading: "Four Pillars of OOP", text: "Encapsulation hides messy internal details behind simple methods. Inheritance reuses shared code across parent/child classes. Polymorphism lets different objects respond to the same method name uniquely. Abstraction focuses on WHAT something does, not HOW." }],
    formula: "class Robot:\n    def __init__(self, name):\n        self.name = name\n    def greet(self):\n        return f\"Beep! I am {self.name}\"",
    takeaways: ["A Class is the blueprint; an Object (instance) is a concrete copy built from it.", "Game engines use OOP for players, enemies, weapons, and physics bodies.", "Favor simple composition whenever deep inheritance gets tangled."],
    check: { q: "Bundling data and methods together while hiding internal complexity is called:", opts: ["Recursion", "Encapsulation", "Sorting", "Compilation"], ans: 1, exp: "Encapsulation exposes a clean interface and protects internal state." }
  });
  pushLesson("cs", {
    id: "cs-git",
    title: "Git, Version Control & Software Engineering",
    readTime: "4 min",
    level: "Applied",
    intro: "How do 1,000 developers edit the same app simultaneously without overwriting each other's work? Version control time-machines!",
    sections: [{ heading: "Commits, Branches & Pull Requests", text: "Git saves lightweight snapshots (commits) of your entire project history. Branches let you experiment safely in parallel without breaking the main code. Pull requests invite teammates to review diffs before merging into main." }],
    formula: "git init\ngit add .\ngit commit -m \"Add new feature\"\ngit checkout -b experiment",
    takeaways: ["Write clear, concise commit messages describing WHY a change happened.", "Never commit passwords or API keys into a Git repository!", "Small, tested commits make hunting down bugs effortless."],
    check: { q: "Why do developers create a separate Git branch before building a big feature?", opts: ["To slow down the PC", "To develop safely without breaking the stable main code", "To delete history", "To compress images"], ans: 1, exp: "Branches isolate work-in-progress until reviewed and tested." }
  });

  // WORLD HISTORY (+2 -> 8)
  pushLesson("history", {
    id: "hist-greece-rome",
    title: "Classical Greece & The Roman Empire",
    readTime: "4 min",
    level: "Foundations",
    intro: "Democracy, philosophy, concrete domes, aqueducts, and legal codes forged over 2,000 years ago still shape modern cities and governments.",
    sections: [{ heading: "Ideas & Infrastructure", text: "Classical Athens pioneered direct citizen democracy alongside thinkers Socrates, Plato, and Aristotle. Rome scaled engineering across three continents with paved roads, running-water aqueducts, the arch, and representative republic institutions." }],
    takeaways: ["Roman concrete actually grows STRONGER when exposed to seawater!", "Greek geometry (Euclid, Archimedes) laid the foundations of modern physics.", "The phrase 'All roads lead to Rome' reflects its 80,000+ km paved network."],
    check: { q: "Which ancient city-state pioneered early citizen democracy around 508 BCE?", opts: ["Sparta", "Athens", "Carthage", "Babylon"], ans: 1, exp: "Athenian democracy introduced citizen assemblies and voting." }
  });
  pushLesson("history", {
    id: "hist-rights",
    title: "Age of Revolutions & Human Rights",
    readTime: "4 min",
    level: "Applied",
    intro: "Between 1776 and 1948, bold ideas about equality, liberty, and self-governance replaced absolute monarchies worldwide.",
    sections: [{ heading: "From Magna Carta to Global Charters", text: "Enlightenment thinkers like Locke, Voltaire, and Rousseau argued governments derive legitimacy from citizens' consent. This fueled democratic revolutions, constitutional checks and balances, anti-colonial movements, and the 1948 Universal Declaration of Human Rights." }],
    takeaways: ["Separation of powers divides rule into Legislative, Executive, and Judicial branches.", "Peaceful civil rights movements expanded voting and education globally.", "Reading primary historical documents builds critical perspective."],
    check: { q: "Which 1948 UN document affirmed fundamental rights for all people globally?", opts: ["Magna Carta", "Universal Declaration of Human Rights", "Treaty of Rome", "Silk Accord"], ans: 1, exp: "Adopted by the UN General Assembly in December 1948." }
  });

  // GEOGRAPHY & SPACE (+2 -> 8)
  pushLesson("geography", {
    id: "geo-water",
    title: "The Water Cycle & Great Rivers",
    readTime: "4 min",
    level: "Foundations",
    intro: "Every sip of water you drink today may have once rained on a dinosaur forest or drifted inside a glacier millennia ago!",
    sections: [{ heading: "Solar-Powered Recycling", text: "Sun heat drives Evaporation from oceans and Transpiration from plants. Cooling vapor condenses into clouds, falls as Precipitation, collects in aquifers and mighty rivers (Amazon, Nile, Ganges, Yangtze), and flows back to the sea." }],
    takeaways: ["Only ~2.5% of Earth's water is freshwater — and most is locked in glaciers/ice caps.", "Watersheds funnel all local rainfall toward a shared river or basin.", "Conserving wetlands prevents flooding and filters drinking water naturally."],
    check: { q: "Which energy source ultimately drives evaporation in Earth's water cycle?", opts: ["The Moon", "The Sun", "Windmills", "Volcanoes"], ans: 1, exp: "Solar radiation warms surface water into rising vapor." }
  });
  pushLesson("geography", {
    id: "geo-wonders",
    title: "World Continents, Extremes & Landmarks",
    readTime: "4 min",
    level: "Core",
    intro: "Earth spans from 8,849 m above sea level atop Mount Everest down nearly 11,000 m into the pitch-black Mariana Trench!",
    sections: [{ heading: "Earth's Record Holders", text: "Asia is the largest & most populous continent; Africa holds the longest river (Nile) and hottest desert (Sahara); South America houses the Amazon rainforest and Andes; Antarctica holds ~90% of the planet's ice." }],
    takeaways: ["7 continents: Asia, Africa, North America, South America, Antarctica, Europe, Australia/Oceania.", "Dead Sea sits ~430 m below sea level — Earth's lowest land elevation.", "Challenger Deep in the Pacific is deeper than Everest is tall!"],
    check: { q: "Where is the deepest known point in Earth's oceans?", opts: ["Atlantic Ridge", "Challenger Deep (Mariana Trench)", "Red Sea", "Hudson Bay"], ans: 1, exp: "Nearly 10,994 meters beneath the western Pacific surface." }
  });

  // CRITICAL THINKING (+2 -> 8)
  pushLesson("thinking", {
    id: "think-decisions",
    title: "Decision Frameworks & First Principles",
    readTime: "4 min",
    level: "Applied",
    intro: "Smart thinkers don't just copy habits by analogy — they break tricky problems down to bedrock truths and weigh odds clearly.",
    sections: [{ heading: "Two-Way Doors & Expected Value", text: "Move fast on reversible decisions ('two-way doors') and slow down on irreversible ones ('one-way doors'). First-principles thinking asks: what is strictly true physically or mathematically? Combine with Expected Value: Probability × Payoff." }],
    formula: "Expected Value (EV) = Σ [ P(outcome) × Value(outcome) ]\nRegret Minimization: What will future-me thank me for trying?",
    takeaways: ["Inversion works wonders: instead of asking how to succeed, list how to fail and avoid those traps!", "Pre-mortems uncover hidden risks before launching a project.", "Separate decision quality from lucky or unlucky outcomes."],
    check: { q: "Breaking a complex problem down into fundamental truths instead of copying convention is:", opts: ["Groupthink", "First-principles thinking", "Ad hominem", "Anchoring"], ans: 1, exp: "First-principles reasoning rebuilds solutions from proven facts upward." }
  });
  pushLesson("thinking", {
    id: "think-media",
    title: "Digital Literacy & Spotting Misinformation",
    readTime: "4 min",
    level: "Applied",
    intro: "In an age of viral feeds and AI-generated media, checking sources calmly before sharing is a modern superpower.",
    sections: [{ heading: "The SIFT Method", text: "S — Stop before reacting emotionally. I — Investigate the source's track record. F — Find better independent coverage. T — Trace quotes, charts, and photos back to their original context!" }],
    takeaways: ["Outrage headlines are often engineered for clicks, not accuracy.", "Check truncated graph axes that make tiny differences look huge.", "Two independent primary sources beat ten reposts of one rumor."],
    check: { q: "What does the 'T' stand for in the SIFT fact-checking method?", opts: ["Tweet it fast", "Trace claims/quotes to their original source", "Trust viral counts", "Turn off reading"], ans: 1, exp: "Tracing to the original context exposes manipulated stats or cropped quotes." }
  });

  // ECONOMICS (+2 -> 8)
  pushLesson("economics", {
    id: "econ-money",
    title: "History of Money, Banks & Digital Payments",
    readTime: "4 min",
    level: "Foundations",
    intro: "Before currency, trading required a 'double coincidence of wants' — gold, paper bills, and instant UPI transfers solved that friction!",
    sections: [{ heading: "Three Functions of Money", text: "Good money acts as a Medium of Exchange, a Store of Value, and a Unit of Account. Modern digital rails like India's UPI settle peer-to-peer transfers in seconds around the clock using encrypted bank messaging." }],
    takeaways: ["Banks connect savers earning interest with borrowers funding homes and businesses.", "Fiat currency holds value through public trust and stable central-bank policy.", "Hyperinflation erupts when money supply grows far faster than real goods."],
    check: { q: "Which of the following is NOT one of the three core functions of money?", opts: ["Medium of exchange", "Store of value", "Unit of account", "Source of gravity"], ans: 3, exp: "Money serves for trade, saving value, and measuring prices." }
  });
  pushLesson("economics", {
    id: "econ-startup",
    title: "Entrepreneurship & Business Models",
    readTime: "4 min",
    level: "Applied",
    intro: "Every thriving business solves a painful problem for real people while earning more revenue than its costs sustainably.",
    sections: [{ heading: "Value, Margins & Iteration", text: "Revenue − Costs = Profit. Gross margin measures efficiency before overhead. Start small with an MVP (Minimum Viable Product), listen closely to early customers, and improve rapidly instead of guessing for a year in secret!" }],
    formula: "Profit = Revenue − Total Costs\nUnit Economics:  LTV (Lifetime Value) > CAC (Customer Acquisition Cost)",
    takeaways: ["Subscriptions build predictable recurring revenue (like Atlas Plus!).", "Customer trust and word-of-mouth are the lowest-cost growth engines.", "Solve one specific problem wonderfully before expanding."],
    check: { q: "What does MVP stand for when launching a new product or app?", opts: ["Maximum Video Price", "Minimum Viable Product", "Most Viral Post", "Monthly Value Plan"], ans: 1, exp: "An MVP tests your core idea with real users quickly and cheaply." }
  });

  // MUSIC THEORY (+2 -> 8)
  pushLesson("music", {
    id: "mus-circle",
    title: "The Circle of Fifths Unlocked",
    readTime: "4 min",
    level: "Core",
    intro: "The Circle of Fifths is music's master compass — revealing every key signature, relative minor, and smooth chord change at a glance!",
    sections: [{ heading: "Steps of Seven Semitones", text: "Move clockwise adding a Perfect 5th (+7 semitones): C → G → D → A → E → B → F# — each step adds ONE sharp (#)! Move counterclockwise by 4ths (C → F → Bb → Eb…) adding one flat (b) per step. Neighboring keys sound effortless together!" }],
    takeaways: ["C Major / A Minor sit at 12 o'clock with 0 sharps and 0 flats.", "Chords sitting next to each other on the circle share nearly all their notes.", "Memorizing the circle unlocks instant transposing for any singer."],
    check: { q: "Moving one step clockwise from C on the Circle of Fifths lands on which key (1 sharp)?", opts: ["F Major", "G Major", "D Major", "A Major"], ans: 1, exp: "C + 7 semitones = G Major (which contains F#)." }
  });
  pushLesson("music", {
    id: "mus-songwriting",
    title: "Melody Writing & Song Structure",
    readTime: "4 min",
    level: "Applied",
    intro: "Memorable songs weave repetition with surprise — usually structured as Verse → Chorus → Verse → Chorus → Bridge → Chorus!",
    sections: [{ heading: "Call, Response & Hooks", text: "Great melodies mix smooth stepwise motion with an occasional expressive leap. The Chorus delivers the emotional core and catchy hook. A Bridge introduces a fresh chord or perspective right before the final uplifting Chorus!" }],
    takeaways: ["Contrast keeps ears engaged: quiet verse vs. wide soaring chorus.", "Leaving short rhythmic pauses ('breathing room') makes hooks stickier.", "Test your melodies live inside the Piano & Music Studio lab!"],
    check: { q: "Which song section usually introduces fresh contrast right before the final chorus?", opts: ["Intro", "Bridge", "Outro", "Title"], ans: 1, exp: "The Bridge breaks repetition to refresh energy for the finale." }
  });

  // WORLD LANGUAGES (+2 -> 8)
  pushLesson("languages", {
    id: "lang-phonetics",
    title: "Phonetics & The Secret of Accents",
    readTime: "4 min",
    level: "Core",
    intro: "Accents aren't magic talent — they are simply muscle placement of your lips, tongue, jaw, and breath!",
    sections: [{ heading: "Vowels, Consonants & IPA", text: "The International Phonetic Alphabet (IPA) assigns one exact symbol to every human speech sound across ALL languages. Listening carefully to vowel length, rolled 'r's, and aspirated consonants transforms pronunciation fast." }],
    takeaways: ["Every language uses only a subset of the ~100 sounds humans can produce.", "Recording yourself and comparing to native audio speeds accent tuning dramatically.", "Relaxed mouth posture prevents strained textbook pronunciation."],
    check: { q: "What standardized chart maps one unique symbol to every human speech sound?", opts: ["ASCII", "International Phonetic Alphabet (IPA)", "Periodic Table", "Morse Code"], ans: 1, exp: "IPA accurately encodes exact pronunciation across all world languages." }
  });
  pushLesson("languages", {
    id: "lang-roots",
    title: "Latin, Greek & Sanskrit Word Roots",
    readTime: "4 min",
    level: "Applied",
    intro: "Unlock 50 prefixes and roots and you can suddenly guess the meaning of THOUSANDS of science, law, and literature words!",
    sections: [{ heading: "Word Building Blocks", text: "'tele-' (far) + 'scope' (see) = telescope! 'bio-' (life) + 'logy' (study) = biology! 'geo-' (earth) + 'metry' (measure) = geometry! Sanskrit roots also anchor countless words across Hindi, Bengali, Marathi, and even English ('yoga', 'avatar', 'guru', 'mantra')." }],
    formula: "tele (far) + phone (sound) = telephone\ntherm (heat) + meter (measure) = thermometer\npoly (many) + glot (tongue) = polyglot",
    takeaways: ["Breaking unfamiliar exam vocabulary into prefix + root + suffix saves huge effort.", "Cross-language roots make reading scientific textbooks twice as fast."],
    check: { q: "What does the Greek root 'poly-' mean in words like 'polyglot' and 'polygon'?", opts: ["One", "Many", "Small", "Hidden"], ans: 1, exp: "'Poly' = many (polyglot = speaks many tongues; polygon = many angles)." }
  });

  // ASTRONOMY (+2 -> 7)
  pushLesson("astronomy", {
    id: "astro-relativity-grav",
    title: "General Relativity & Gravitational Waves",
    readTime: "5 min",
    level: "Advanced",
    intro: "Einstein realized gravity isn't an invisible tether — mass curves the very fabric of spacetime, and colliding black holes send ripples across the cosmos!",
    sections: [{ heading: "Spacetime Curvature", text: "Imagine a bowling ball resting on a trampoline: marbles curve around the dip. That's how planets orbit the Sun! In 2015, LIGO lasers detected tiny gravitational waves stretching space by less than 1/1,000th the width of a proton!" }],
    takeaways: ["Light bends around massive galaxy clusters ('gravitational lensing').", "Clocks run slightly faster high on a mountain than at sea level.", "Merging neutron stars forged much of Earth's gold and platinum!"],
    check: { q: "What observatory famously made the first direct detection of gravitational waves in 2015?", opts: ["Apollo", "LIGO", "Voyager", "Sputnik"], ans: 1, exp: "Laser Interferometer Gravitational-Wave Observatory (LIGO)." }
  });
  pushLesson("astronomy", {
    id: "astro-rockets",
    title: "Rocket Science & Orbital Mechanics",
    readTime: "4 min",
    level: "Applied",
    intro: "Reaching orbit isn't mainly about going HIGH — it's about going sideways at a blistering 28,000 km/h!",
    sections: [{ heading: "Falling Around Earth", text: "The Tsiolkovsky Rocket Equation explains why ~90% of a rocket's launch mass is fuel! Multi-stage rockets drop empty tanks along the way to stay light. Once moving sideways fast enough, Earth curves away beneath you as fast as you fall." }],
    formula: "Tsiolkovsky:  Δv = vₑ · ln(m₀ / m_f)\nLow Earth Orbit speed ≈ 7.8 km/s  |  Escape speed ≈ 11.2 km/s",
    takeaways: ["Reusable boosters slash launch costs by landing back on Earth vertically.", "Geostationary satellites orbit once per 24 hrs so they hover over one spot.", "Hohmann transfer orbits move efficiently between Earth and Mars."],
    check: { q: "Roughly what sideways speed keeps a spacecraft in Low Earth Orbit?", opts: ["100 km/h", "1,000 km/h", "28,000 km/h (~7.8 km/s)", "300,000 km/s"], ans: 2, exp: "Around 7.8 km/s balances gravity with Earth's curvature." }
  });

  // HEALTH & BRAIN (+2 -> 7)
  pushLesson("health", {
    id: "hlth-stress",
    title: "Stress, Breathing & Nervous System Balance",
    readTime: "4 min",
    level: "Applied",
    intro: "Short stress sharpens focus; chronic stress drains memory and energy. Simple breathing resets your physiology in under 60 seconds!",
    sections: [{ heading: "Fight-or-Flight vs. Rest-and-Digest", text: "Your sympathetic system raises heart rate during exams or danger. Your parasympathetic system slows pulse and restores calm. Slow exhales (e.g., Physiological Sigh: double inhale nose → long exhale mouth, or 4-4-4-4 box breathing) signal safety directly to the vagus nerve." }],
    takeaways: ["Making your exhale longer than your inhale actively slows heart rate.", "Short walks outside reset attention far better than endless scrolling.", "Social connection buffers stress hormones powerfully."],
    check: { q: "Which part of the autonomic nervous system calms heart rate ('rest and digest')?", opts: ["Sympathetic", "Parasympathetic", "Skeletal", "Optic"], ans: 1, exp: "Parasympathetic activation restores calm baseline physiology." }
  });
  pushLesson("health", {
    id: "hlth-fitness",
    title: "Exercise Physiology & Longevity",
    readTime: "4 min",
    level: "Applied",
    intro: "Movement is the closest thing medicine has to a universal superpower — upgrading heart, bones, mood, and sharper thinking simultaneously.",
    sections: [{ heading: "Cardio + Strength + Mobility", text: "Aerobic exercise (brisk walk, cycling, swimming) grows mitochondrial density and heart efficiency. Resistance training maintains strong bones and metabolic health. Stretching preserves joint range and reduces injury risk." }],
    takeaways: ["Even 20–30 minutes of daily brisk movement significantly boosts mood and sleep.", "Muscles adapt and grow during REST and sleep after training, not during lifting.", "Tiny consistent movement breaks beat sitting motionless for 8 hours."],
    check: { q: "When do trained muscles actually repair and grow stronger?", opts: ["During rest and sleep", "Only while stretching", "Never", "During dehydration"], ans: 0, exp: "Recovery + protein + sleep rebuilds muscle fibers stronger." }
  });

  // ENGINEERING & ROBOTICS (+2 -> 7)
  pushLesson("engineering", {
    id: "eng-3dprint",
    title: "CAD, 3D Printing & Rapid Prototyping",
    readTime: "4 min",
    level: "Applied",
    intro: "Design a gear, enclosure, or prosthetic on a laptop and print it physically layer by layer on your desk!",
    sections: [{ heading: "Digital Model → Physical Object", text: "Engineers model parts in CAD (Computer-Aided Design), export an STL mesh, slice it into thin horizontal layers, and print via FDM melted filament (PLA, PETG) or laser-cured resin. Fail fast in plastic before machining steel!" }],
    takeaways: ["Additive manufacturing (3D printing) builds up; subtractive (CNC) carves away.", "Infill patterns like gyroid/honeycomb balance strength with low weight.", "Iterative prototyping lets small teams innovate dramatically faster."],
    check: { q: "What is the standard software step that converts a 3D CAD model into printer layer paths?", opts: ["Compiling", "Slicing", "Defragmenting", "Zipping"], ans: 1, exp: "A slicer generates G-code paths layer by layer." }
  });
  pushLesson("engineering", {
    id: "eng-semiconductors",
    title: "How Microchips & Transistors Are Made",
    readTime: "5 min",
    level: "Advanced",
    intro: "Billions of microscopic switches thinner than a virus are etched onto ultra-pure sand wafers using ultraviolet light!",
    sections: [{ heading: "Photolithography at Nanometer Scale", text: "Purified silicon crystals are sliced into mirror-smooth wafers. EUV lithography projects intricate circuit patterns through lenses onto light-sensitive coatings, etching billions of transistors that compute every click, frame, and AI token!" }],
    takeaways: ["Moore's Law observed transistor density roughly doubling every ~2 years for decades.", "A single modern smartphone chip holds tens of billions of transistors.", "Cleanrooms are thousands of times cleaner than hospital operating rooms."],
    check: { q: "Which abundant natural element forms the base wafer of almost all modern computer chips?", opts: ["Gold", "Silicon", "Iron", "Carbon only"], ans: 1, exp: "Ultra-pure crystalline silicon acts as a controllable semiconductor." }
  });

  // ABACUS (+2 -> 10!)
  pushLesson("abacus", {
    id: "aba-speed",
    title: "Bonus Level: Flash Anzan & Speed Drills",
    readTime: "4 min",
    level: "Mastery",
    intro: "Ready to compete? Flash Anzan displays rapid bursts of numbers (0.3–1.0 seconds each) while you sum them purely in your mind!",
    sections: [{ heading: "Progressive Speed Ladder", text: "Start with 5 single-digit numbers at 1.2s pace. Drop to 0.8s once you hit 90% accuracy. Then move to 2-digit numbers! Keep your fingers tapping lightly on the desk ('air abacus') during early stages before shifting to pure visual focus." }],
    takeaways: ["Calm peripheral vision takes in 2–3 digit columns instantly without whispering.", "Accuracy always beats reckless speed — train cleanly first!", "Practice inside the Soroban Abacus Lab Level 8 mode!"],
    check: { q: "What is the best accuracy benchmark before speeding up Flash Anzan drills?", opts: ["30%", "50%", "90%+", "Never check accuracy"], ans: 2, exp: "Building clean visual accuracy first prevents ingrained error habits." }
  });
  pushLesson("abacus", {
    id: "aba-roots",
    title: "Bonus Level: Squares & Decimal Tricks",
    readTime: "4 min",
    level: "Mastery",
    intro: "Mental shortcuts pair brilliantly with Soroban visualization — letting you square 2-digit numbers ending in 5 in a single heartbeat!",
    sections: [{ heading: "Lightning Squaring & Splitting", text: "To square any number ending in 5 (like 35²): multiply the tens digit by (tens + 1) → 3 × 4 = 12, then append 25 → 1,225! For 75²: 7 × 8 = 56 → 5,625! Split tricky products like 48 × 25 = (48 ÷ 4) × 100 = 1,200." }],
    formula: "n5² = [n · (n + 1)] appended with 25\n  25² = 625   |   45² = 2,025   |   85² = 7,225",
    takeaways: ["Multiplying by 25 = divide by 4, then multiply by 100!", "Multiplying by 9 = multiply by 10, then subtract the original number."],
    check: { q: "Using the ending-in-5 shortcut, what is 65²?", opts: ["3,625", "4,225", "4,525", "4,825"], ans: 1, exp: "6 × 7 = 42, append 25 → 4,225!" }
  });

  // +30 NEW QUIZ QUESTIONS (2 per subject -> 190 total!)
  window.ATLAS_QUIZZES.push(
    { id: "q4m1", subject: "math", diff: "hard", q: "What is i⁴ (where i = √−1)?", opts: ["−1", "1", "i", "−i"], ans: 1, exp: "i⁴ = (i²)² = (−1)² = 1." },
    { id: "q4m2", subject: "math", diff: "easy", q: "What is the 7th Fibonacci number (starting 1, 1, 2, 3, 5, 8…)?", opts: ["11", "12", "13", "15"], ans: 2, exp: "5 + 8 = 13." },
    { id: "q4p1", subject: "physics", diff: "medium", q: "Moving a magnet back and forth inside a wire coil produces:", opts: ["Gravity", "Induced electric current", "Heat only", "Sound only"], ans: 1, exp: "Faraday's Law of Electromagnetic Induction." },
    { id: "q4p2", subject: "physics", diff: "hard", q: "After 2 half-lives, what percentage of a radioactive sample remains?", opts: ["50%", "25%", "12.5%", "0%"], ans: 1, exp: "(½)² = 1/4 = 25%." },
    { id: "q4c1", subject: "chemistry", diff: "medium", q: "Which change speeds up a chemical reaction?", opts: ["Lowering temperature", "Crushing solids into powder", "Removing catalyst", "Freezing"], ans: 1, exp: "Greater surface area raises collision frequency." },
    { id: "q4c2", subject: "chemistry", diff: "medium", q: "In a battery, oxidation occurs at the:", opts: ["Anode", "Cathode", "Wire insulation", "Switch"], ans: 0, exp: "An Ox (Anode = Oxidation), Red Cat (Reduction = Cathode)." },
    { id: "q4b1", subject: "biology", diff: "easy", q: "Which microorganism makes bread dough rise via CO₂?", opts: ["Yeast (fungus)", "Virus", "Algae", "Protozoa"], ans: 0, exp: "Yeast ferments sugars into CO₂ and ethanol." },
    { id: "q4b2", subject: "biology", diff: "hard", q: "What does PCR do in biotechnology labs?", opts: ["Edits proteins directly", "Makes millions of copies of a DNA segment", "Destroys cells", "Measures pH"], ans: 1, exp: "Polymerase Chain Reaction rapidly amplifies specific DNA." },
    { id: "q4cs1", subject: "cs", diff: "medium", q: "In OOP, creating a specialized Dog class from a general Animal class uses:", opts: ["Inheritance", "Hashing", "Recursion", "Caching"], ans: 0, exp: "Inheritance shares attributes/methods from parent to child." },
    { id: "q4cs2", subject: "cs", diff: "easy", q: "Which Git command saves a snapshot of staged changes to history?", opts: ["git delete", "git commit", "git erase", "git hide"], ans: 1, exp: "git commit records a versioned snapshot with a message." },
    { id: "q4h1", subject: "history", diff: "easy", q: "Which empire engineered massive stone aqueducts to carry water into cities?", opts: ["Roman Empire", "Vikings", "Aztec", "Mongols"], ans: 0, exp: "Roman aqueducts delivered fresh water across valleys for centuries." },
    { id: "q4h2", subject: "history", diff: "medium", q: "Separating government into Legislative, Executive, and Judicial branches prevents:", opts: ["Elections", "Concentration of absolute power", "Trade", "Taxes"], ans: 1, exp: "Checks and balances restrain any single branch." },
    { id: "q4g1", subject: "geography", diff: "easy", q: "What fraction of Earth's total water is freshwater?", opts: ["~2.5%", "~25%", "~50%", "~85%"], ans: 0, exp: "97.5% of Earth's water is salty ocean water." },
    { id: "q4g2", subject: "geography", diff: "medium", q: "Which continent holds roughly 90% of Earth's total ice?", opts: ["Europe", "North America", "Antarctica", "Asia"], ans: 2, exp: "Antarctica's ice sheets average over 2 km thick." },
    { id: "q4t1", subject: "thinking", diff: "medium", q: "Asking 'How could this plan fail?' before starting is called a:", opts: ["Pre-mortem", "Postcard", "Sunk cost", "Straw man"], ans: 0, exp: "Pre-mortems expose blind spots early." },
    { id: "q4t2", subject: "thinking", diff: "easy", q: "In the SIFT fact-checking method, 'S' stands for:", opts: ["Share immediately", "Stop before reacting/sharing", "Skip sources", "Shout loudly"], ans: 1, exp: "Pausing breaks viral misinformation impulses." },
    { id: "q4ec1", subject: "economics", diff: "easy", q: "What friction did inventing money eliminate compared to bartering?", opts: ["Double coincidence of wants", "Taxes", "Supply", "Shipping"], ans: 0, exp: "Money lets you sell to anyone and buy from anyone." },
    { id: "q4ec2", subject: "economics", diff: "medium", q: "What is Profit equal to?", opts: ["Revenue + Costs", "Revenue − Total Costs", "Price × 2", "Cash − Debt only"], ans: 1, exp: "Profit is what remains after subtracting all costs from revenue." },
    { id: "q4mu1", subject: "music", diff: "medium", q: "How many sharps does C Major have?", opts: ["0", "1", "2", "3"], ans: 0, exp: "C Major uses exclusively white keys (0 sharps, 0 flats)." },
    { id: "q4mu2", subject: "music", diff: "easy", q: "Which section of a pop song carries the main catchy hook?", opts: ["Chorus", "Silence", "Intro count", "Fade only"], ans: 0, exp: "The Chorus returns with the central melody and theme." },
    { id: "q4lg1", subject: "languages", diff: "medium", q: "Which Greek prefix means 'far away' (as in telescope, telephone)?", opts: ["bio-", "tele-", "micro-", "geo-"], ans: 1, exp: "'Tele' means distant/far." },
    { id: "q4lg2", subject: "languages", diff: "easy", q: "What does the root 'bio-' mean?", opts: ["Rock", "Life", "Star", "Sound"], ans: 1, exp: "Biology = study of life." },
    { id: "q4as1", subject: "astronomy", diff: "hard", q: "About 90% of a typical orbital rocket's launch mass is:", opts: ["Astronauts", "Paint", "Fuel/propellant", "Batteries"], ans: 2, exp: "Dictated by the exponential Tsiolkovsky rocket equation." },
    { id: "q4as2", subject: "astronomy", diff: "medium", q: "What bends distant starlight around massive galaxy clusters?", opts: ["Mirrors", "Gravitational lensing (curved spacetime)", "Clouds", "Tides"], ans: 1, exp: "General Relativity predicts mass bends light paths." },
    { id: "q4hl1", subject: "health", diff: "easy", q: "Which breathing pattern most strongly signals calm to your heart?", opts: ["Rapid shallow gasps", "Making the exhale longer than the inhale", "Holding breath tightly", "Mouth panting"], ans: 1, exp: "Long exhales engage the parasympathetic vagus nerve." },
    { id: "q4hl2", subject: "health", diff: "medium", q: "Which exercise type best builds bone density and muscular strength?", opts: ["Resistance/strength training", "Only napping", "Scrolling", "Sitting straight"], ans: 0, exp: "Mechanical loading signals bones and muscles to fortify." },
    { id: "q4en1", subject: "engineering", diff: "easy", q: "3D printing is also known as:", opts: ["Subtractive carving", "Additive manufacturing", "Welding only", "Casting"], ans: 1, exp: "It adds material one thin layer at a time." },
    { id: "q4en2", subject: "engineering", diff: "medium", q: "Which semiconductor element makes modern processor wafers?", opts: ["Silicon", "Sodium", "Lead", "Helium"], ans: 0, exp: "Pure crystalline silicon wafers host billions of transistors." },
    { id: "q4ab1", subject: "abacus", diff: "medium", q: "Using the ending-in-5 mental shortcut, what is 75²?", opts: ["5,225", "5,625", "6,025", "4,925"], ans: 1, exp: "7 × 8 = 56 → append 25 → 5,625!" },
    { id: "q4ab2", subject: "abacus", diff: "easy", q: "Fast shortcut to multiply any number by 25:", opts: ["Divide by 4, then × 100", "Multiply by 2", "Add 25", "Subtract 4"], ans: 0, exp: "Because 25 = 100 / 4." }
  );

  // +30 NEW FLASHCARDS (2 per subject -> 136 total!)
  window.ATLAS_FLASHCARDS.push(
    { id: "f4m1", subject: "math", q: "What is i² and what does multiplying by i do geometrically?", a: "i² = −1. Geometrically, multiplying by i rotates any complex number 90° counterclockwise." },
    { id: "f4m2", subject: "math", q: "Write Gauss's formula for 1 + 2 + … + n.", a: "n(n + 1) / 2. Example: sum 1..100 = 5,050." },
    { id: "f4p1", subject: "physics", q: "State Faraday's Law conceptually.", a: "Changing magnetic flux through a wire coil induces an electric voltage/current." },
    { id: "f4p2", subject: "physics", q: "What fraction remains after n half-lives?", a: "(1/2)ⁿ. After 3 half-lives → 1/8 (12.5%)." },
    { id: "f4c1", subject: "chemistry", q: "4 ways to speed up a chemical reaction?", a: "Higher temperature, higher concentration, larger surface area, or adding a catalyst." },
    { id: "f4c2", subject: "chemistry", q: "Mnemonic: An Ox, Red Cat?", a: "Anode = Oxidation (loses e⁻); Cathode = Reduction (gains e⁻)." },
    { id: "f4b1", subject: "biology", q: "What does CRISPR-Cas9 do?", a: "Uses a guide RNA to steer Cas9 molecular scissors to edit a specific DNA sequence." },
    { id: "f4b2", subject: "biology", q: "Role of your gut microbiome?", a: "Beneficial bacteria aid digestion, train immunity, and synthesize vitamins like K and B12." },
    { id: "f4cs1", subject: "cs", q: "Name the 4 pillars of OOP.", a: "Encapsulation, Inheritance, Polymorphism, and Abstraction." },
    { id: "f4cs2", subject: "cs", q: "Purpose of a Git branch?", a: "Safely build and test features in parallel without breaking the main branch." },
    { id: "f4h1", subject: "history", q: "Why did Roman aqueducts matter?", a: "Gravity-fed stone channels brought clean running water across miles into cities." },
    { id: "f4h2", subject: "history", q: "What are the 3 branches of constitutional government?", a: "Legislative (makes laws), Executive (enforces), Judicial (interprets)." },
    { id: "f4g1", subject: "geography", q: "List the 4 main stages of the water cycle.", a: "Evaporation/Transpiration → Condensation → Precipitation → Collection/Runoff." },
    { id: "f4g2", subject: "geography", q: "Highest land peak vs. deepest ocean trench?", a: "Mount Everest (8,849 m) vs. Challenger Deep in the Mariana Trench (~10,994 m)." },
    { id: "f4t1", subject: "thinking", q: "Formula for Expected Value (EV)?", a: "Sum of (Probability × Outcome Value) across all possible scenarios." },
    { id: "f4t2", subject: "thinking", q: "What does SIFT stand for?", a: "Stop • Investigate source • Find better coverage • Trace claims to original context." },
    { id: "f4ec1", subject: "economics", q: "Name the 3 functions of money.", a: "Medium of exchange, Store of value, and Unit of account." },
    { id: "f4ec2", subject: "economics", q: "What is LTV > CAC?", a: "A healthy business earns more lifetime value per customer than it spends acquiring them." },
    { id: "f4mu1", subject: "music", q: "Moving clockwise on the Circle of Fifths adds what?", a: "One sharp (#) per Perfect 5th (+7 semitones): C → G → D → A → E…" },
    { id: "f4mu2", subject: "music", q: "Standard modern pop song structure?", a: "Intro → Verse → Chorus → Verse → Chorus → Bridge → Chorus → Outro." },
    { id: "f4lg1", subject: "languages", q: "What does the International Phonetic Alphabet (IPA) do?", a: "Maps one exact symbol to every human speech sound across all languages." },
    { id: "f4lg2", subject: "languages", q: "Meanings of Greek roots: tele, therm, bio, geo?", a: "tele = far • therm = heat • bio = life • geo = earth." },
    { id: "f4as1", subject: "astronomy", q: "What is gravitational lensing?", a: "Massive galaxy clusters curve spacetime enough to bend and magnify background starlight." },
    { id: "f4as2", subject: "astronomy", q: "Low Earth Orbit speed vs. Escape speed?", a: "LEO ≈ 7.8 km/s (~28,000 km/h) • Escape ≈ 11.2 km/s." },
    { id: "f4hl1", subject: "health", q: "Fastest breathing cue to calm nervousness?", a: "Double inhale through nose + long slow exhale through mouth." },
    { id: "f4hl2", subject: "health", q: "3 pillars of balanced physical fitness?", a: "Aerobic cardio, resistance/strength training, and mobility/flexibility." },
    { id: "f4en1", subject: "engineering", q: "Additive vs. Subtractive manufacturing?", a: "Additive builds layers up (3D printing); subtractive carves material away (CNC milling)." },
    { id: "f4en2", subject: "engineering", q: "What process etches billions of transistors onto silicon?", a: "EUV Photolithography inside ultra-clean fabrication facilities." },
    { id: "f4ab1", subject: "abacus", q: "Shortcut for squaring numbers ending in 5?", a: "Multiply tens digit n by (n+1), then append 25 (e.g., 45² → 4×5=20 → 2,025)." },
    { id: "f4ab2", subject: "abacus", q: "Best accuracy target before speeding up Flash Anzan?", a: "90%+ accuracy cleanly before lowering flash duration." }
  );

  // +15 GLOSSARY TERMS (85 total)
  window.ATLAS_GLOSSARY.push(
    { term: "Anzan", cat: "Abacus", def: "Mental arithmetic performed by visualizing sliding Soroban beads in your mind's eye." },
    { term: "Complex Number", cat: "Math", def: "A number of the form a + bi combining real (a) and imaginary (bi, where i = √−1) parts." },
    { term: "CRISPR-Cas9", cat: "Biology", def: "Precision gene-editing tool guided by RNA to target and modify exact DNA sequences." },
    { term: "Encapsulation", cat: "CS", def: "OOP principle bundling data and methods together while hiding internal implementation details." },
    { term: "Faraday's Law", cat: "Physics", def: "States that changing magnetic flux through a circuit induces electromotive force (voltage)." },
    { term: "Fibonacci Sequence", cat: "Math", def: "Sequence where each term is the sum of the two before it (1, 1, 2, 3, 5, 8, 13…)." },
    { term: "Golden Ratio", cat: "Math", def: "Irrational constant φ ≈ 1.618 emerging from consecutive Fibonacci ratios and natural spirals." },
    { term: "Gravitational Wave", cat: "Astronomy", def: "Ripple in spacetime propagating at light speed from accelerating massive objects like black holes." },
    { term: "Half-Life", cat: "Physics", def: "Time required for half the unstable nuclei in a radioactive sample to decay." },
    { term: "IPA", cat: "Languages", def: "International Phonetic Alphabet — standardized notation for every sound in spoken languages." },
    { term: "MVP", cat: "Economics", def: "Minimum Viable Product — simplest working version built to test real customer value quickly." },
    { term: "Microbiome", cat: "Biology", def: "Community of trillions of beneficial microorganisms living inside and on a host organism." },
    { term: "Photolithography", cat: "Engineering", def: "Light-based micro-patterning technique used to etch billions of transistors onto silicon wafers." },
    { term: "Soroban", cat: "Abacus", def: "Japanese decimal abacus featuring 1 Heaven bead (5) and 4 Earth beads (1) per rod." },
    { term: "Unit Economics", cat: "Economics", def: "Per-customer profitability comparison, typically checking lifetime value (LTV) vs. acquisition cost (CAC)." }
  );
})();
