/* Flashcards, Formula Vault, Glossary Terms, and Quotes */

window.ATLAS_FLASHCARDS = [
  // Mathematics
  { id: "m1", subject: "math", q: "What is the Quadratic Formula?", a: "x = (−b ± √(b² − 4ac)) / (2a), used to solve ax² + bx + c = 0." },
  { id: "m2", subject: "math", q: "What does the discriminant b² − 4ac tell you?", a: "> 0: two real roots. = 0: one repeated real root. < 0: two complex conjugate roots." },
  { id: "m3", subject: "math", q: "State the Pythagorean Theorem.", a: "In a right triangle, a² + b² = c², where c is the hypotenuse opposite the 90° angle." },
  { id: "m4", subject: "math", q: "What is the derivative of sin(x)?", a: "cos(x). And the derivative of cos(x) is −sin(x)." },
  { id: "m5", subject: "math", q: "State the Fundamental Theorem of Calculus (concept).", a: "Differentiation and integration are inverse operations: ∫ₐᵇ f(x)dx = F(b) − F(a), where F′ = f." },
  { id: "m6", subject: "math", q: "What is Euler's Identity?", a: "e^(iπ) + 1 = 0, linking five fundamental constants: e, i, π, 1, and 0." },
  { id: "m7", subject: "math", q: "What is the Power Rule for derivatives?", a: "d/dx (xⁿ) = n · xⁿ⁻¹ for any real exponent n." },
  { id: "m8", subject: "math", q: "What is a prime number?", a: "An integer greater than 1 whose only positive divisors are 1 and itself (e.g., 2, 3, 5, 7, 11)." },

  // Physics
  { id: "p1", subject: "physics", q: "State Newton's Second Law of Motion.", a: "F = m · a — net force equals mass times acceleration (in the same direction)." },
  { id: "p2", subject: "physics", q: "What is the formula for Kinetic Energy?", a: "KE = ½ m v², where m is mass (kg) and v is velocity (m/s)." },
  { id: "p3", subject: "physics", q: "State Ohm's Law.", a: "V = I · R — voltage (volts) equals current (amps) multiplied by resistance (ohms)." },
  { id: "p4", subject: "physics", q: "What is the relationship between wave speed, frequency, and wavelength?", a: "v = f · λ (speed = frequency × wavelength)." },
  { id: "p5", subject: "physics", q: "What is the speed of light in vacuum (c)?", a: "Approximately 299,792,458 m/s (≈ 3.0 × 10⁸ m/s)." },
  { id: "p6", subject: "physics", q: "What is the acceleration due to gravity on Earth's surface (g)?", a: "Approximately 9.81 m/s² downward." },
  { id: "p7", subject: "physics", q: "State the Law of Conservation of Energy.", a: "Energy cannot be created or destroyed in an isolated system — only transformed between forms." },
  { id: "p8", subject: "physics", q: "What does E = mc² express?", a: "Mass–energy equivalence: a small mass m contains immense energy equal to m times c²." },

  // Chemistry
  { id: "c1", subject: "chemistry", q: "What is Avogadro's Number?", a: "6.022 × 10²³ particles per mole — the bridge between atomic mass and grams." },
  { id: "c2", subject: "chemistry", q: "Compare ionic and covalent bonds.", a: "Ionic bonds transfer electrons (metal + nonmetal). Covalent bonds share electrons (nonmetals)." },
  { id: "c3", subject: "chemistry", q: "What does pH measure?", a: "Acidity/basicity: pH = −log₁₀[H⁺]. pH 7 is neutral, < 7 acidic, > 7 basic." },
  { id: "c4", subject: "chemistry", q: "What is an isotope?", a: "Atoms of the same element (same protons) with different numbers of neutrons (e.g., C-12 and C-14)." },
  { id: "c5", subject: "chemistry", q: "State the Ideal Gas Law.", a: "PV = nRT (pressure × volume = moles × gas constant × temperature in Kelvin)." },
  { id: "c6", subject: "chemistry", q: "Which direction does electronegativity increase on the periodic table?", a: "Left to right across a period and bottom to top up a group (peaking at Fluorine)." },
  { id: "c7", subject: "chemistry", q: "What is a catalyst?", a: "A substance that speeds up a reaction by lowering activation energy without being consumed." },
  { id: "c8", subject: "chemistry", q: "What is oxidation vs. reduction? (OIL RIG)", a: "Oxidation Is Loss of electrons; Reduction Is Gain of electrons." },

  // Biology
  { id: "b1", subject: "biology", q: "What is the role of mitochondria?", a: "Sites of cellular respiration that generate ATP, the cell's usable energy currency." },
  { id: "b2", subject: "biology", q: "What are the base-pairing rules in DNA?", a: "Adenine pairs with Thymine (A–T); Cytosine pairs with Guanine (C–G)." },
  { id: "b3", subject: "biology", q: "Summarize the overall equation for photosynthesis.", a: "6 CO₂ + 6 H₂O + light energy → C₆H₁₂O₆ (glucose) + 6 O₂." },
  { id: "b4", subject: "biology", q: "Compare mitosis and meiosis.", a: "Mitosis produces 2 identical diploid cells for growth. Meiosis produces 4 unique haploid gametes." },
  { id: "b5", subject: "biology", q: "What is the Central Dogma of molecular biology?", a: "Information flows: DNA → (transcription) → mRNA → (translation) → Protein." },
  { id: "b6", subject: "biology", q: "What is homeostasis?", a: "An organism's ability to maintain stable internal conditions (temperature, pH, glucose) despite external change." },
  { id: "b7", subject: "biology", q: "What is natural selection?", a: "Organisms with heritable traits better suited to their environment tend to survive and reproduce more." },
  { id: "b8", subject: "biology", q: "Difference between genotype and phenotype?", a: "Genotype is the genetic allele makeup (e.g., Aa); phenotype is the observable trait (e.g., tall)." },

  // Computer Science
  { id: "cs1", subject: "cs", q: "What is the time complexity of binary search?", a: "O(log n) — it cuts the remaining search space in half each step." },
  { id: "cs2", subject: "cs", q: "Compare Stack vs. Queue.", a: "Stack is LIFO (Last-In, First-Out). Queue is FIFO (First-In, First-Out)." },
  { id: "cs3", subject: "cs", q: "What is the decimal value of binary 101101?", a: "32 + 8 + 4 + 1 = 45." },
  { id: "cs4", subject: "cs", q: "What does DNS do on the Internet?", a: "Domain Name System translates human-friendly domains (example.com) into IP addresses." },
  { id: "cs5", subject: "cs", q: "What is recursion?", a: "A function that solves a problem by calling itself on smaller subproblems until hitting a base case." },
  { id: "cs6", subject: "cs", q: "What is a Hash Table's average lookup time?", a: "O(1) constant time using a hash function to map keys directly to buckets." },
  { id: "cs7", subject: "cs", q: "What does XOR return?", a: "1 (true) only when the two inputs are DIFFERENT; 0 when they are the same." },
  { id: "cs8", subject: "cs", q: "Difference between RAM and SSD?", a: "RAM is ultra-fast volatile working memory. SSD is slower, non-volatile long-term storage." },

  // World History
  { id: "h1", subject: "history", q: "Why is Mesopotamia called the 'Cradle of Civilization'?", a: "Located between the Tigris and Euphrates, it saw the rise of cities, cuneiform writing, and Hammurabi's Code." },
  { id: "h2", subject: "history", q: "What did the Silk Road connect and spread?", a: "Overland & sea routes linking East Asia to the Mediterranean, spreading silk, spices, paper, gunpowder, and ideas." },
  { id: "h3", subject: "history", q: "What invention accelerated the Renaissance and Reformation (~1440)?", a: "Johannes Gutenberg's movable-type printing press, dramatically lowering the cost of books." },
  { id: "h4", subject: "history", q: "What triggered the Industrial Revolution in 18th-century Britain?", a: "Steam power, mechanized textile mills, accessible coal & iron, canals, and capital investment." },
  { id: "h5", subject: "history", q: "What was the Magna Carta (1215)?", a: "An English charter establishing that even the king is subject to the law." },
  { id: "h6", subject: "history", q: "In what year did humans first land on the Moon?", a: "July 20, 1969 — Apollo 11 (Neil Armstrong and Buzz Aldrin)." },

  // Geography & Earth Science
  { id: "g1", subject: "geography", q: "What are the three main types of tectonic plate boundaries?", a: "Divergent (pull apart), Convergent (collide), and Transform (slide past each other)." },
  { id: "g2", subject: "geography", q: "What drives Earth's seasons?", a: "Earth's 23.5° axial tilt as it orbits the Sun — NOT its changing distance from the Sun." },
  { id: "g3", subject: "geography", q: "List Earth's major atmospheric layers from lowest to highest.", a: "Troposphere → Stratosphere (ozone) → Mesosphere → Thermosphere → Exosphere." },
  { id: "g4", subject: "geography", q: "What is the Ring of Fire?", a: "A horseshoe-shaped Pacific basin rim containing ~75% of the world's volcanoes and most major earthquakes." },
  { id: "g5", subject: "geography", q: "What causes ocean tides?", a: "Mainly the Moon's gravitational pull (plus the Sun's), creating tidal bulges as Earth rotates." },
  { id: "g6", subject: "geography", q: "Name Earth's five oceans.", a: "Pacific, Atlantic, Indian, Southern (Antarctic), and Arctic." },

  // Critical Thinking & Life Skills
  { id: "l1", subject: "thinking", q: "What is the Straw Man fallacy?", a: "Misrepresenting or exaggerating someone's argument to make it easier to attack." },
  { id: "l2", subject: "thinking", q: "What is Confirmation Bias?", a: "The tendency to favor information that confirms existing beliefs while dismissing contradicting evidence." },
  { id: "l3", subject: "thinking", q: "What is the Feynman Technique?", a: "Learn deeply by explaining a concept in plain, simple language as if teaching a beginner — exposing gaps." },
  { id: "l4", subject: "thinking", q: "What is Compound Interest?", a: "Interest calculated on both the initial principal and previously accumulated interest: A = P(1 + r/n)^(nt)." },
  { id: "l5", subject: "thinking", q: "What does 'correlation does not imply causation' mean?", a: "Two variables moving together does not prove one causes the other — a third factor or chance may explain it." },
  { id: "l6", subject: "thinking", q: "What is Spaced Repetition?", a: "Reviewing material at expanding intervals just before forgetting, dramatically boosting long-term memory." }
];

window.ATLAS_FORMULAS = [
  { cat: "Mathematics", title: "Quadratic Formula", expr: "x = (−b ± √(b² − 4ac)) / (2a)", note: "Solves ax² + bx + c = 0" },
  { cat: "Mathematics", title: "Pythagorean Theorem", expr: "a² + b² = c²", note: "Right triangle sides" },
  { cat: "Mathematics", title: "Circle Area & Circumference", expr: "A = πr²   |   C = 2πr", note: "r = radius" },
  { cat: "Mathematics", title: "Distance Formula", expr: "d = √((x₂−x₁)² + (y₂−y₁)²)", note: "2D Euclidean distance" },
  { cat: "Mathematics", title: "Derivative Power Rule", expr: "d/dx (xⁿ) = n·xⁿ⁻¹", note: "Slope of tangent line" },
  { cat: "Mathematics", title: "Euler's Identity", expr: "e^(iπ) + 1 = 0", note: "Links e, i, π, 1, and 0" },
  { cat: "Mathematics", title: "Compound Interest", expr: "A = P(1 + r/n)^(nt)", note: "P=principal, r=rate, t=years" },

  { cat: "Physics", title: "Newton's Second Law", expr: "F = m·a", note: "Force (N) = mass (kg) × accel (m/s²)" },
  { cat: "Physics", title: "Kinematics (Position)", expr: "x = x₀ + v₀t + ½at²", note: "Constant acceleration" },
  { cat: "Physics", title: "Kinetic Energy", expr: "KE = ½mv²", note: "Energy of motion (Joules)" },
  { cat: "Physics", title: "Gravitational Potential", expr: "PE = m·g·h", note: "g ≈ 9.81 m/s² on Earth" },
  { cat: "Physics", title: "Universal Gravitation", expr: "F = G·(m₁m₂) / r²", note: "G = 6.674 × 10⁻¹¹ N·m²/kg²" },
  { cat: "Physics", title: "Ohm's Law & Power", expr: "V = I·R   |   P = V·I", note: "Volts, Amps, Ohms, Watts" },
  { cat: "Physics", title: "Wave Equation", expr: "v = f·λ", note: "Speed = frequency × wavelength" },
  { cat: "Physics", title: "Mass–Energy Equivalence", expr: "E = m·c²", note: "c ≈ 3 × 10⁸ m/s" },

  { cat: "Chemistry", title: "Ideal Gas Law", expr: "P·V = n·R·T", note: "R = 0.0821 L·atm/(mol·K)" },
  { cat: "Chemistry", title: "Molarity", expr: "M = moles solute / liters solution", note: "Solution concentration" },
  { cat: "Chemistry", title: "pH Definition", expr: "pH = −log₁₀[H⁺]", note: "pH + pOH = 14 at 25 °C" },
  { cat: "Chemistry", title: "Density", expr: "ρ = m / V", note: "Mass per unit volume" },
  { cat: "Chemistry", title: "Avogadro's Constant", expr: "Nₐ = 6.022 × 10²³ mol⁻¹", note: "Particles in 1 mole" },
  { cat: "Chemistry", title: "Heat Transfer", expr: "q = m·c·ΔT", note: "c = specific heat capacity" },

  { cat: "Computer Science", title: "Binary Search", expr: "Time: O(log n)  |  Space: O(1)", note: "Sorted arrays only" },
  { cat: "Computer Science", title: "Merge Sort / Quick Sort", expr: "Avg: O(n log n)", note: "Fast comparison sorting" },
  { cat: "Computer Science", title: "Hash Table Lookup", expr: "Avg: O(1)  |  Worst: O(n)", note: "Key → bucket mapping" },
  { cat: "Computer Science", title: "De Morgan's Laws", expr: "¬(A∧B) = ¬A∨¬B  |  ¬(A∨B) = ¬A∧¬B", note: "Boolean algebra duality" },
  { cat: "Computer Science", title: "Bits & Bytes", expr: "1 Byte = 8 bits  |  1 KiB = 1024 B", note: "2⁸ = 256 possible byte values" }
];

window.ATLAS_GLOSSARY = [
  { term: "Algorithm", cat: "CS", def: "A finite, step-by-step procedure for solving a problem or computing a result." },
  { term: "Allele", cat: "Biology", def: "One of two or more alternative forms of a gene located at the same position on a chromosome." },
  { term: "Amplitude", cat: "Physics", def: "Maximum displacement of a wave from its rest position; relates to wave energy and loudness." },
  { term: "Atom", cat: "Chemistry", def: "Smallest unit of an element retaining its chemical properties, composed of protons, neutrons, and electrons." },
  { term: "ATP", cat: "Biology", def: "Adenosine triphosphate — the primary energy-carrying molecule inside all living cells." },
  { term: "Big-O Notation", cat: "CS", def: "Describes how an algorithm's runtime or memory scales as input size (n) grows large." },
  { term: "Biome", cat: "Geography", def: "A large ecological region characterized by its climate, soil, and adapted flora/fauna (e.g., tundra, rainforest)." },
  { term: "Catalyst", cat: "Chemistry", def: "A substance that increases reaction speed by lowering activation energy without being used up." },
  { term: "Chloroplast", cat: "Biology", def: "Plant organelle containing chlorophyll where sunlight converts CO₂ and water into glucose." },
  { term: "Cognitive Bias", cat: "Thinking", def: "A systematic shortcut or error in thinking that skews judgment and decision-making." },
  { term: "Compiler", cat: "CS", def: "Translates source code written in a high-level language into machine code before execution." },
  { term: "Derivative", cat: "Math", def: "The instantaneous rate of change of a function, equal to the slope of its tangent line." },
  { term: "Ecosystem", cat: "Biology", def: "A community of living organisms interacting together with their non-living environment." },
  { term: "Electronegativity", cat: "Chemistry", def: "Measure of an atom's tendency to attract shared bonding electrons toward itself." },
  { term: "Encryption", cat: "CS", def: "Encoding plaintext into ciphertext so only authorized parties with a key can decode it." },
  { term: "Entropy", cat: "Physics", def: "A measure of disorder or the number of microscopic states in a thermodynamic system." },
  { term: "Enlightenment", cat: "History", def: "17th–18th century intellectual movement emphasizing reason, science, and individual rights." },
  { term: "Enzyme", cat: "Biology", def: "A biological protein catalyst that speeds up specific chemical reactions in cells." },
  { term: "Equilibrium", cat: "Chemistry", def: "State where forward and reverse reaction rates are equal and concentrations remain constant." },
  { term: "Fallacy", cat: "Thinking", def: "A flaw in logical reasoning that weakens or invalidates an argument." },
  { term: "Fission", cat: "Physics", def: "Splitting a heavy atomic nucleus (like U-235) into lighter nuclei, releasing immense energy." },
  { term: "Fusion", cat: "Physics", def: "Combining light atomic nuclei (like hydrogen) into heavier ones (helium), powering stars." },
  { term: "Genome", cat: "Biology", def: "The complete set of genetic material (DNA) present in an organism." },
  { term: "Greenhouse Effect", cat: "Geography", def: "Atmospheric gases trapping outgoing infrared heat, warming Earth's surface." },
  { term: "Hypothesis", cat: "Thinking", def: "A testable, falsifiable explanation proposed as a starting point for scientific investigation." },
  { term: "Inertia", cat: "Physics", def: "An object's tendency to resist changes to its state of motion (proportional to mass)." },
  { term: "Inflation", cat: "Economics", def: "A general increase in prices and corresponding fall in the purchasing power of money." },
  { term: "Integral", cat: "Math", def: "Accumulates quantities over an interval; geometrically represents signed area under a curve." },
  { term: "Isotope", cat: "Chemistry", def: "Atoms of the same element with equal protons but different numbers of neutrons." },
  { term: "Latitude", cat: "Geography", def: "Angular distance north or south of the equator (0° to 90°)." },
  { term: "Longitude", cat: "Geography", def: "Angular distance east or west of the Prime Meridian in Greenwich (0° to 180°)." },
  { term: "Magma", cat: "Geography", def: "Molten rock beneath Earth's surface (called lava once it erupts above ground)." },
  { term: "Matrix", cat: "Math", def: "A rectangular array of numbers arranged in rows and columns, central to linear algebra and AI." },
  { term: "Mitochondria", cat: "Biology", def: "Organelles that perform aerobic cellular respiration to synthesize ATP." },
  { term: "Momentum", cat: "Physics", def: "Product of mass and velocity (p = m·v); conserved in isolated collisions." },
  { term: "Neural Network", cat: "CS", def: "A machine-learning model of interconnected weighted layers inspired loosely by biological neurons." },
  { term: "Osmosis", cat: "Biology", def: "Diffusion of water across a semipermeable membrane from low solute to high solute concentration." },
  { term: "Plate Tectonics", cat: "Geography", def: "Theory explaining how Earth's lithosphere moves in giant plates, shaping continents and quakes." },
  { term: "Prime Number", cat: "Math", def: "An integer > 1 divisible only by 1 and itself; building block of arithmetic and cryptography." },
  { term: "Refraction", cat: "Physics", def: "Bending of a wave (such as light) when passing between materials of different speeds." },
  { term: "Renaissance", cat: "History", def: "European cultural rebirth (14th–17th c.) reviving art, science, humanism, and exploration." },
  { term: "Rhetoric", cat: "Thinking", def: "The art of effective persuasion using ethos (credibility), pathos (emotion), and logos (logic)." },
  { term: "Stoichiometry", cat: "Chemistry", def: "Using balanced chemical equations to calculate quantitative reactant and product amounts." },
  { term: "Supply & Demand", cat: "Economics", def: "Market forces determining prices based on how much is available versus how much buyers want." },
  { term: "Vector", cat: "Math", def: "A quantity possessing both magnitude (size) and direction, such as velocity or force." },
  { term: "Wavelength", cat: "Physics", def: "Distance between two consecutive crests (or identical points) of a repeating wave." }
];

window.ATLAS_QUOTES = [
  { text: "Education is not the filling of a pail, but the lighting of a fire.", author: "W. B. Yeats" },
  { text: "Somewhere, something incredible is waiting to be known.", author: "Carl Sagan" },
  { text: "The beautiful thing about learning is that no one can take it away from you.", author: "B. B. King" },
  { text: "Nothing in life is to be feared, it is only to be understood.", author: "Marie Curie" },
  { text: "Study hard what interests you the most in the most undisciplined, irreverent and original manner possible.", author: "Richard Feynman" },
  { text: "Live as if you were to die tomorrow. Learn as if you were to live forever.", author: "Mahatma Gandhi" }
];
