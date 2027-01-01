/* Atlas Academy — 8 Complete Subjects, 40 Rich Lessons with Diagrams, Formulas & Mini-Quizzes */

window.ATLAS_SUBJECTS = [
  {
    id: "math",
    name: "Mathematics",
    icon: "∑",
    color: "#6366f1",
    soft: "rgba(99, 102, 241, 0.16)",
    desc: "From prime numbers and quadratics to trigonometry, probability, and calculus.",
    labLink: "grapher",
    labLabel: "Open Function Grapher",
    lessons: [
      {
        id: "math-primes",
        title: "Number Theory & Prime Numbers",
        readTime: "4 min",
        level: "Foundations",
        intro: "Prime numbers are the atoms of arithmetic. Every whole number greater than 1 can be built uniquely by multiplying primes together.",
        sections: [
          {
            heading: "Why Primes Matter",
            text: "A prime number has exactly two positive divisors: 1 and itself (2, 3, 5, 7, 11, 13…). Notice that 1 is NOT prime, and 2 is the only even prime. Euclid proved over 2,300 years ago that there are infinitely many primes."
          },
          {
            heading: "Fundamental Theorem of Arithmetic",
            text: "Any integer n > 1 factors into primes in one unique way (ignoring order). For example, 60 = 2² × 3 × 5. Today, multiplying two gigantic primes is fast, while factoring the product back into primes is extraordinarily slow — the backbone of RSA internet encryption!"
          }
        ],
        formula: "60 = 2 × 2 × 3 × 5 = 2² · 3 · 5\n\nEuclid's Proof Idea:\nAssume finite primes p₁, p₂, …, pₖ\nLet N = (p₁ · p₂ · … · pₖ) + 1\nN leaves remainder 1 when divided by every pᵢ → new prime exists!",
        diagram: `<svg viewBox="0 0 420 120" width="420" height="120" xmlns="http://www.w3.org/2000/svg">
          <rect x="175" y="8" width="70" height="28" rx="8" fill="#6366f1"/><text x="210" y="27" text-anchor="middle" fill="#fff" font-weight="700" font-size="14">60</text>
          <path d="M195 36 L130 56 M225 36 L290 56" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="120" cy="68" r="16" fill="#06b6d4"/><text x="120" y="73" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">6</text>
          <circle cx="300" cy="68" r="16" fill="#06b6d4"/><text x="300" y="73" text-anchor="middle" fill="#fff" font-weight="700" font-size="13">10</text>
          <path d="M109 80 L76 96 M131 80 L164 96 M289 80 L256 96 M311 80 L344 96" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="70" cy="104" r="13" fill="#10b981"/><text x="70" y="109" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">2</text>
          <circle cx="170" cy="104" r="13" fill="#10b981"/><text x="170" y="109" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">3</text>
          <circle cx="250" cy="104" r="13" fill="#10b981"/><text x="250" y="109" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">2</text>
          <circle cx="350" cy="104" r="13" fill="#10b981"/><text x="350" y="109" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">5</text>
          <text x="210" y="110" text-anchor="middle" fill="#94a3b8" font-size="11">primes in green</text>
        </svg>`,
        takeaways: [
          "1 is neither prime nor composite; 2 is the only even prime.",
          "Every integer > 1 has a unique prime factorization.",
          "Prime factoring difficulty secures modern HTTPS banking & messaging."
        ],
        check: { q: "What is the unique prime factorization of 36?", opts: ["4 × 9", "2² × 3²", "2 × 3³", "6²"], ans: 1, exp: "36 = 4 × 9 = (2 × 2) × (3 × 3) = 2² × 3²." }
      },
      {
        id: "math-quadratics",
        title: "Algebra & Quadratic Equations",
        readTime: "5 min",
        level: "Core",
        intro: "Quadratic equations describe parabolas — the path of a thrown ball, the curve of a satellite dish, and countless optimization problems.",
        sections: [
          {
            heading: "Standard Form & Vertex",
            text: "A quadratic has the form f(x) = ax² + bx + c (with a ≠ 0). If a > 0 the parabola opens upward (minimum at the vertex); if a < 0 it opens downward (maximum). The axis of symmetry sits at x = −b / (2a)."
          },
          {
            heading: "Three Ways to Solve",
            text: "You can solve ax² + bx + c = 0 by factoring (when roots are neat), completing the square, or applying the universal Quadratic Formula. The discriminant Δ = b² − 4ac instantly tells you how many real solutions exist."
          }
        ],
        formula: "x = (−b ± √(b² − 4ac)) / (2a)\n\nDiscriminant Δ = b² − 4ac:\n  Δ > 0  →  2 distinct real roots\n  Δ = 0  →  1 repeated real root (touches x-axis)\n  Δ < 0  →  2 complex roots (no x-intercept)",
        takeaways: [
          "The sign of 'a' flips the parabola up (U) or down (∩).",
          "Try plotting a*x*x + b*x + c inside the Function Grapher lab!",
          "Always check Δ = b² − 4ac before computing square roots."
        ],
        check: { q: "How many real roots does x² + 4x + 5 = 0 have?", opts: ["Two real roots", "One real root", "Zero real roots (complex)", "Infinite"], ans: 2, exp: "Δ = 4² − 4(1)(5) = 16 − 20 = −4 < 0, so there are no real x-intercepts." }
      },
      {
        id: "math-trig",
        title: "Trigonometry & The Unit Circle",
        readTime: "5 min",
        level: "Core",
        intro: "Trigonometry connects triangles, circles, and repeating waves — powering music synthesis, GPS, architecture, and physics.",
        sections: [
          {
            heading: "SOH-CAH-TOA",
            text: "In a right triangle relative to angle θ: Sine = Opposite / Hypotenuse, Cosine = Adjacent / Hypotenuse, and Tangent = Opposite / Adjacent."
          },
          {
            heading: "Extending to Any Angle",
            text: "Place a point (x, y) on a circle of radius 1 centered at (0, 0). For any angle θ measured counterclockwise from the positive x-axis, x = cos(θ) and y = sin(θ). By the Pythagorean theorem, cos²(θ) + sin²(θ) = 1 always holds!"
          }
        ],
        formula: "sin(θ) = opp/hyp   cos(θ) = adj/hyp   tan(θ) = sin(θ)/cos(θ)\n\nPythagorean Identity:  sin²(θ) + cos²(θ) = 1\nRadians:  180° = π rad   |   90° = π/2 rad   |   360° = 2π rad",
        diagram: `<svg viewBox="0 0 260 190" width="260" height="190" xmlns="http://www.w3.org/2000/svg">
          <line x1="20" y1="100" x2="240" y2="100" stroke="#475569" stroke-width="1.5"/>
          <line x1="130" y1="12" x2="130" y2="180" stroke="#475569" stroke-width="1.5"/>
          <circle cx="130" cy="100" r="68" fill="none" stroke="#6366f1" stroke-width="2.2"/>
          <line x1="130" y1="100" x2="189" y2="66" stroke="#06b6d4" stroke-width="2.5"/>
          <line x1="189" y1="66" x2="189" y2="100" stroke="#10b981" stroke-width="2.5" stroke-dasharray="4 3"/>
          <circle cx="189" cy="66" r="5" fill="#fde047"/>
          <text x="196" y="62" fill="#e2e8f0" font-size="11">(cos θ, sin θ)</text>
          <text x="195" y="87" fill="#10b981" font-size="11">sin θ</text>
          <text x="150" y="114" fill="#93c5fd" font-size="11">cos θ</text>
          <text x="148" y="95" fill="#fbbf24" font-size="11">θ</text>
          <text x="152" y="79" fill="#06b6d4" font-size="10">r = 1</text>
        </svg>`,
        takeaways: [
          "On the unit circle, cos(θ) is the x-coordinate and sin(θ) is the y-coordinate.",
          "Radians simplify calculus and wave equations: π radians = 180°.",
          "Key values: sin(30°)=0.5, sin(45°)=√2/2, sin(90°)=1."
        ],
        check: { q: "Which identity is ALWAYS true for every real angle θ?", opts: ["sin(θ) + cos(θ) = 1", "sin²(θ) + cos²(θ) = 1", "tan(θ) = cos(θ)/sin(θ)", "sin(θ) = cos(θ)"], ans: 1, exp: "Because (cos θ, sin θ) lies on the unit circle x² + y² = 1." }
      },
      {
        id: "math-probability",
        title: "Probability & Statistics",
        readTime: "4 min",
        level: "Applied",
        intro: "Probability quantifies uncertainty, while statistics turns noisy data into reliable insight.",
        sections: [
          {
            heading: "Counting & Independence",
            text: "The probability of an event is favorable outcomes divided by total equally likely outcomes. For independent events A and B, P(A and B) = P(A) × P(B). For mutually exclusive events, P(A or B) = P(A) + P(B)."
          },
          {
            heading: "Mean, Median & Spread",
            text: "The mean is sensitive to extreme outliers (like one billionaire in a room). The median marks the exact middle value. Standard deviation measures how tightly data clusters around the mean."
          }
        ],
        formula: "P(A) = favorable / total\nBayes' Rule:  P(A|B) = P(B|A) · P(A) / P(B)\nMean μ = (Σ xᵢ) / n",
        takeaways: [
          "Always ask whether mean or median better represents skewed data.",
          "Independent events multiply — streaks of 5 heads have chance (1/2)⁵ = 1/32.",
          "The Gambler's Fallacy wrongly assumes a fair coin 'owes' you tails after heads."
        ],
        check: { q: "For data [2, 3, 4, 5, 100], which center measure best represents a typical value?", opts: ["Mean (22.8)", "Median (4)", "Range (98)", "Sum (114)"], ans: 1, exp: "The outlier 100 skews the mean upward; the median (4) resists outliers." }
      },
      {
        id: "math-calculus",
        title: "Calculus: Derivatives & Integrals",
        readTime: "6 min",
        level: "Advanced",
        intro: "Calculus is the mathematics of continuous change — invented independently by Newton and Leibniz to understand motion, gravity, and area.",
        sections: [
          {
            heading: "Derivatives (Instantaneous Slope)",
            text: "Average speed is distance ÷ time. A derivative shrinks the time interval toward zero to find your exact instantaneous speed — the slope of the tangent line touching a curve at a single point."
          },
          {
            heading: "Integrals (Accumulated Area)",
            text: "An integral adds up infinitely many razor-thin rectangles under a curve to compute total accumulated change — like turning a velocity graph into total distance traveled. The Fundamental Theorem reveals derivatives and integrals are inverses!"
          }
        ],
        formula: "Derivative:  f′(x) = lim(h→0) [f(x+h) − f(x)] / h\nPower Rule:  d/dx (xⁿ) = n·xⁿ⁻¹\nIntegral:    ∫ xⁿ dx = xⁿ⁺¹ / (n+1) + C   (n ≠ −1)",
        takeaways: [
          "Velocity is the derivative of position; acceleration is the derivative of velocity.",
          "Use the Function Grapher lab's tangent line toggle to visualize derivatives live.",
          "Every indefinite integral carries '+ C' because constants vanish when differentiated."
        ],
        check: { q: "What is the derivative of f(x) = x⁴?", opts: ["x³", "4x³", "4x⁴", "x⁵/5"], ans: 1, exp: "Applying the power rule: bring 4 down and subtract 1 from the exponent → 4x³." }
      }
    ]
  },
  {
    id: "physics",
    name: "Physics",
    icon: "⚛",
    color: "#06b6d4",
    soft: "rgba(6, 182, 212, 0.16)",
    desc: "Motion, forces, energy, electricity, waves, optics, and Einstein's relativity.",
    labLink: "projectile",
    labLabel: "Open Projectile Lab",
    lessons: [
      {
        id: "phys-kinematics",
        title: "Kinematics & Projectile Motion",
        readTime: "4 min",
        level: "Foundations",
        intro: "Kinematics describes how objects move using position, velocity, and acceleration — without yet worrying about what caused the motion.",
        sections: [
          {
            heading: "Scalars vs. Vectors",
            text: "Speed is a scalar (just magnitude, e.g., 20 m/s). Velocity is a vector (magnitude + direction, e.g., 20 m/s north). Turning a corner at constant speed still counts as acceleration because direction changes!"
          },
          {
            heading: "2D Projectiles",
            text: "A thrown ball follows a parabolic arc because horizontal velocity stays constant (ignoring air drag) while vertical velocity accelerates downward at g = 9.81 m/s². Horizontal and vertical motions act independently."
          }
        ],
        formula: "v = v₀ + a·t\nx = x₀ + v₀·t + ½a·t²\nProjectile Range (flat):  R = v₀² · sin(2θ) / g",
        takeaways: [
          "At peak height, vertical velocity vy = 0, while gravity g still pulls downward.",
          "Ignoring drag, 45° gives maximum horizontal range.",
          "Test Earth vs Moon vs Mars gravity in the Projectile Lab!"
        ],
        check: { q: "At the very top of a thrown ball's arc, what is its acceleration?", opts: ["0 m/s²", "9.81 m/s² downward", "9.81 m/s² upward", "Infinite"], ans: 1, exp: "Gravity never turns off — only vertical velocity momentarily hits zero at the apex." }
      },
      {
        id: "phys-newton",
        title: "Newton's Three Laws of Motion",
        readTime: "4 min",
        level: "Foundations",
        intro: "Published in 1687, Newton's three laws explain everything from a rolling soccer ball to launching rockets into orbit.",
        sections: [
          {
            heading: "1. Inertia • 2. F = ma • 3. Action–Reaction",
            text: "First Law: Objects keep their velocity unless acted on by a net external force. Second Law: Acceleration is proportional to net force and inversely proportional to mass (F = ma). Third Law: Forces always come in equal, opposite pairs acting on different objects."
          }
        ],
        formula: "ΣF = m · a      (1 Newton = 1 kg·m/s²)\nAction–Reaction:  F(A on B) = −F(B on A)",
        takeaways: [
          "Mass measures inertia (kg); weight measures gravitational force (N = mg).",
          "Action and reaction forces never cancel each other because they act on DIFFERENT bodies.",
          "Rockets accelerate in vacuum by pushing exhaust backward."
        ],
        check: { q: "If you double the net force on a mass, its acceleration:", opts: ["Halves", "Stays the same", "Doubles", "Quadruples"], ans: 2, exp: "Since a = F/m, doubling F doubles a linearly." }
      },
      {
        id: "phys-energy",
        title: "Work, Energy & Conservation",
        readTime: "4 min",
        level: "Core",
        intro: "Energy is nature's bookkeeping currency — it transforms smoothly between motion, height, heat, light, and chemical bonds.",
        sections: [
          {
            heading: "Kinetic & Potential Energy",
            text: "Work W = F·d transfers energy. Moving objects hold kinetic energy KE = ½mv². Raised objects store gravitational potential energy PE = mgh. On a frictionless roller coaster, KE + PE stays constant."
          }
        ],
        formula: "KE = ½ m v²    |    PE = m g h    |    Power P = Energy / time (Watts)",
        takeaways: [
          "Doubling speed quadruples kinetic energy (important for car braking distance!).",
          "Energy is never lost; friction converts mechanical energy into thermal heat.",
          "1 Watt = 1 Joule per second."
        ],
        check: { q: "A 2 kg book sits on a 3 m shelf (g ≈ 10 m/s²). What is its PE?", opts: ["6 J", "15 J", "30 J", "60 J"], ans: 3, exp: "PE = mgh = 2 × 10 × 3 = 60 Joules." }
      },
      {
        id: "phys-electricity",
        title: "Electricity & Ohm's Law",
        readTime: "5 min",
        level: "Core",
        intro: "Understanding voltage, current, and resistance unlocks every circuit inside phones, computers, and power grids.",
        sections: [
          {
            heading: "The Water Pipe Analogy",
            text: "Voltage (V) is electrical pressure pushing charges. Current (I) is the flow rate of charge measured in Amperes. Resistance (R) is friction narrowing the pipe, measured in Ohms (Ω). Power P = V × I measures energy used per second."
          },
          {
            heading: "Series vs. Parallel",
            text: "In a series circuit, components share one loop — total resistance adds up (R₁ + R₂). In parallel, components share the same voltage and each gets its own branch, reducing total resistance."
          }
        ],
        formula: "V = I · R      |      P = V · I = I²R = V²/R\nSeries: R = R₁ + R₂     |     Parallel: 1/R = 1/R₁ + 1/R₂",
        takeaways: [
          "High-voltage transmission lines lower current I, drastically reducing I²R heat loss.",
          "Household outlets wire appliances in parallel so unplugging one doesn't turn off others.",
          "Power rating in Watts = Volts × Amps."
        ],
        check: { q: "A 12 V battery drives a 4 Ω bulb. How much current flows?", opts: ["0.33 A", "3 A", "8 A", "48 A"], ans: 1, exp: "I = V / R = 12 V / 4 Ω = 3 Amperes." }
      },
      {
        id: "phys-relativity",
        title: "Waves, Optics & Relativity Basics",
        readTime: "5 min",
        level: "Advanced",
        intro: "Light behaves like both an electromagnetic wave and a stream of photons — and its invariant speed reshaped our understanding of space and time.",
        sections: [
          {
            heading: "Wave Behavior",
            text: "Every wave obeys v = f·λ. Visible light spans ~400 nm (violet) to ~700 nm (red). When light bends across glass or water, that's refraction; bending around slits causes diffraction and interference patterns."
          },
          {
            heading: "Special Relativity (1905)",
            text: "Einstein showed that c (speed of light in vacuum) is the same for all observers. To preserve this, moving clocks tick slower (time dilation), moving lengths contract along travel, and mass holds energy via E = mc²."
          }
        ],
        formula: "v = f · λ\nc = 299,792,458 m/s\nE = m · c²      |      γ = 1 / √(1 − v²/c²)",
        takeaways: [
          "GPS satellites must correct for BOTH special and general relativistic clock shifts daily.",
          "Higher frequency light (UV, X-rays) carries more photon energy: E = h·f.",
          "No object with mass can accelerate to or past the speed of light c."
        ],
        check: { q: "Which part of the electromagnetic spectrum has higher frequency than visible light?", opts: ["Infrared", "Radio waves", "Ultraviolet", "Microwaves"], ans: 2, exp: "UV light has shorter wavelength and higher frequency (more energy per photon) than visible light." }
      }
    ]
  },
  {
    id: "chemistry",
    name: "Chemistry",
    icon: "⚗",
    color: "#10b981",
    soft: "rgba(16, 185, 129, 0.16)",
    desc: "Atoms, all 118 elements, bonding, stoichiometry, acids & bases, and carbon chemistry.",
    labLink: "periodic",
    labLabel: "Open Periodic Table (118)",
    lessons: [
      {
        id: "chem-atoms",
        title: "Atomic Structure & Electron Shells",
        readTime: "4 min",
        level: "Foundations",
        intro: "Everything you touch is built from atoms — tiny dense nuclei surrounded by quantized clouds of electrons.",
        sections: [
          {
            heading: "Protons, Neutrons & Electrons",
            text: "Protons (+) and neutrons (0) cluster in the nucleus, holding >99.9% of the atom's mass. Electrons (−) orbit in energy shells. Changing protons changes the element; changing neutrons makes isotopes; changing electrons makes charged ions."
          }
        ],
        formula: "Atomic Number (Z) = # of Protons\nMass Number (A)   = Protons + Neutrons\nNet Charge        = Protons − Electrons",
        takeaways: [
          "Atoms are mostly empty space — if a nucleus were a marble, the atom would be a stadium.",
          "Outermost 'valence' electrons dictate almost all chemical reactions.",
          "Click any element in the Periodic Table lab to view its Bohr electron shells!"
        ],
        check: { q: "Carbon-14 has 6 protons. How many neutrons does it contain?", opts: ["6", "8", "14", "20"], ans: 1, exp: "Neutrons = Mass Number − Protons = 14 − 6 = 8." }
      },
      {
        id: "chem-trends",
        title: "Periodic Table Trends",
        readTime: "4 min",
        level: "Foundations",
        intro: "Dmitri Mendeleev organized elements by recurring properties — so accurately he predicted undiscovered elements and their densities!",
        sections: [
          {
            heading: "Groups & Periods",
            text: "Vertical columns (groups) share the same valence electron count and behave similarly (e.g., Group 1 Alkali Metals react explosively with water; Group 18 Noble Gases have full outer shells and are inert)."
          },
          {
            heading: "Trends Across & Down",
            text: "Moving LEFT → RIGHT across a period: atomic radius shrinks, electronegativity rises. Moving TOP → BOTTOM down a group: new shells make atoms larger and lower electronegativity."
          }
        ],
        formula: "Atomic Radius:      ← Larger down & left\nElectronegativity:  → Higher up & right (Fluorine peaks at 3.98)",
        takeaways: [
          "Metals sit on the left/center; nonmetals sit on the upper right.",
          "Metalloids (like Silicon) straddle the stair-step border and power microchips.",
          "Noble gases are stable because their outer electron shells are full."
        ],
        check: { q: "Which group of elements is famously unreactive due to full valence shells?", opts: ["Alkali Metals", "Halogens", "Noble Gases", "Transition Metals"], ans: 2, exp: "Group 18 Noble Gases (He, Ne, Ar, Kr, Xe, Rn) rarely form bonds." }
      },
      {
        id: "chem-bonding",
        title: "Chemical Bonding: Ionic, Covalent & Metallic",
        readTime: "5 min",
        level: "Core",
        intro: "Chemical bonds form because atoms achieve lower, more stable energy by completing their outer electron shells.",
        sections: [
          {
            heading: "Three Major Bond Types",
            text: "Ionic bonds form when a metal transfers electrons to a nonmetal (e.g., NaCl table salt). Covalent bonds share electrons between nonmetals (e.g., H₂O, CO₂, DNA). Metallic bonds pool electrons into a 'sea' that conducts heat and electricity effortlessly."
          }
        ],
        formula: "Ionic:    Na + Cl  →  Na⁺ Cl⁻  (electrostatic attraction)\nCovalent: H• + •H  →  H—H      (shared electron pair)",
        takeaways: [
          "Polar covalent bonds create partial charges — why water dissolves salt and forms droplets.",
          "Ionic solids have high melting points and conduct electricity when dissolved in water.",
          "Carbon forms 4 strong covalent bonds, enabling chains, rings, and life."
        ],
        check: { q: "Which type of bond forms inside table salt (NaCl)?", opts: ["Covalent", "Ionic", "Metallic", "Nuclear"], ans: 1, exp: "Sodium (metal) transfers 1 electron to Chlorine (nonmetal), creating Na⁺ and Cl⁻." }
      },
      {
        id: "chem-stoich",
        title: "Moles, Balancing & Stoichiometry",
        readTime: "5 min",
        level: "Core",
        intro: "Chemists count atoms by weighing them using the mole — a colossal dozen equal to 6.022 × 10²³ particles.",
        sections: [
          {
            heading: "Conservation of Mass",
            text: "Chemical equations must be balanced so the exact same number of each atom appears on both sides. Coefficients let you convert grams → moles → product moles → product grams cleanly."
          }
        ],
        formula: "1 mole = 6.022 × 10²³ particles (Avogadro's Number)\nBalanced Combustion:  CH₄ + 2 O₂  →  CO₂ + 2 H₂O",
        takeaways: [
          "Never change subscripts (H₂O → H₂O₂) when balancing; only adjust leading coefficients.",
          "The limiting reactant runs out first and caps how much product can form.",
          "Molar mass (g/mol) equals the element's atomic weight on the periodic table."
        ],
        check: { q: "In 2 H₂ + O₂ → 2 H₂O, how many moles of water form from 1 mole of O₂?", opts: ["1 mol", "2 mol", "3 mol", "4 mol"], ans: 1, exp: "The stoichiometric ratio of O₂ to H₂O is 1 : 2." }
      },
      {
        id: "chem-ph",
        title: "Acids, Bases & The pH Scale",
        readTime: "4 min",
        level: "Applied",
        intro: "Acids taste sour and donate protons (H⁺); bases feel slippery and accept protons (OH⁻ donors). Their balance sustains blood, oceans, and soil.",
        sections: [
          {
            heading: "Logarithmic pH",
            text: "pH runs roughly 0 to 14 on a base-10 logarithmic scale. Each 1-unit drop means 10× MORE hydrogen ions! Lemon juice (pH 2) is 100,000 times more acidic than pure water (pH 7)."
          }
        ],
        formula: "pH = −log₁₀[H⁺]      |      Neutralization: Acid + Base → Salt + H₂O",
        takeaways: [
          "pH < 7 acidic, pH = 7 neutral, pH > 7 basic (alkaline).",
          "Human blood tightly buffers pH between 7.35 and 7.45.",
          "Every pH step equals a 10× change in acidity."
        ],
        check: { q: "How many times more acidic is pH 4 than pH 6?", opts: ["2×", "10×", "100×", "1,000×"], ans: 2, exp: "Two pH units apart = 10² = 100× higher H⁺ concentration." }
      }
    ]
  },
  {
    id: "biology",
    name: "Biology",
    icon: "🧬",
    color: "#22c55e",
    soft: "rgba(34, 197, 94, 0.16)",
    desc: "Cells, DNA, photosynthesis, human physiology, genetics, and evolution.",
    labLink: "punnett",
    labLabel: "Open Punnett Square Lab",
    lessons: [
      {
        id: "bio-cells",
        title: "Cell Structure & Organelles",
        readTime: "4 min",
        level: "Foundations",
        intro: "All living organisms are built from cells — microscopic factories enclosed by phospholipid membranes.",
        sections: [
          {
            heading: "Prokaryotes vs. Eukaryotes",
            text: "Bacteria (prokaryotes) are compact and lack a membrane-bound nucleus. Plant, animal, and fungal cells (eukaryotes) contain specialized organelles: nucleus (DNA library), mitochondria (ATP power), ribosomes (protein builders), ER & Golgi (packaging), and lysosomes (recycling)."
          }
        ],
        takeaways: [
          "Plant cells add three extras: rigid cell wall, chloroplasts, and a large central vacuole.",
          "Mitochondria and chloroplasts even carry their own circular DNA — clues to ancient symbiosis!",
          "The cell membrane is selectively permeable, regulating traffic in and out."
        ],
        check: { q: "Which organelle is present in plant cells but absent in animal cells?", opts: ["Mitochondria", "Ribosome", "Chloroplast", "Nucleus"], ans: 2, exp: "Chloroplasts carry out photosynthesis in plants and algae." }
      },
      {
        id: "bio-dna",
        title: "DNA & Protein Synthesis",
        readTime: "5 min",
        level: "Core",
        intro: "DNA is life's four-letter digital code (A, T, C, G). Reading that code builds every enzyme, muscle fiber, and antibody in your body.",
        sections: [
          {
            heading: "The Central Dogma",
            text: "DNA stays protected inside the nucleus. During Transcription, RNA polymerase copies a gene into messenger RNA (mRNA, using U instead of T). During Translation, ribosomes read mRNA in 3-letter codons — each specifying one amino acid."
          }
        ],
        formula: "Base Pairing (DNA):  A ↔ T   |   C ↔ G\nCentral Dogma:       DNA  →  mRNA  →  Protein",
        takeaways: [
          "Human cells store ~3.2 billion base pairs across 23 pairs of chromosomes.",
          "3 RNA bases = 1 codon = 1 amino acid (or Stop signal).",
          "Mutations change DNA letters; most are neutral, some harmful, rare ones beneficial."
        ],
        check: { q: "What is the complementary DNA strand to ATGC?", opts: ["ATGC", "TACG", "UACG", "GCTA"], ans: 1, exp: "A pairs with T, T with A, G with C, C with G → TACG." }
      },
      {
        id: "bio-energy",
        title: "Photosynthesis & Cellular Respiration",
        readTime: "4 min",
        level: "Core",
        intro: "Together, photosynthesis and respiration form a planetary energy loop linking sunlight, plants, oxygen, and animals.",
        sections: [
          {
            heading: "Opposite Equations",
            text: "Chloroplasts capture light to assemble CO₂ and water into glucose + oxygen. Mitochondria reverse the reaction, breaking glucose with oxygen to recharge ATP energy molecules and release CO₂ and water."
          }
        ],
        formula: "Photosynthesis:  6 CO₂ + 6 H₂O + Light  →  C₆H₁₂O₆ + 6 O₂\nRespiration:     C₆H₁₂O₆ + 6 O₂         →  6 CO₂ + 6 H₂O + ~36 ATP",
        takeaways: [
          "Plants perform BOTH photosynthesis (for food) AND respiration (for ATP)!",
          "Oxygen we breathe originates from splitting water molecules in chloroplasts.",
          "ATP releases usable energy when its third phosphate group detaches (→ ADP)."
        ],
        check: { q: "Which gas is released as a byproduct of photosynthesis?", opts: ["Carbon dioxide", "Nitrogen", "Oxygen", "Methane"], ans: 2, exp: "Splitting water molecules during the light reactions produces O₂." }
      },
      {
        id: "bio-genetics",
        title: "Mendelian Genetics & Punnett Squares",
        readTime: "5 min",
        level: "Core",
        intro: "Gregor Mendel discovered how traits inherit predictably through discrete gene variants called alleles.",
        sections: [
          {
            heading: "Dominant & Recessive Alleles",
            text: "Diploid organisms carry two alleles per gene — one from each parent. A dominant allele (A) masks a recessive allele (a) in a heterozygote (Aa). Recessive traits appear only when an offspring inherits two copies (aa)."
          }
        ],
        formula: "Classic Aa × Aa cross:\n  Genotypes:   1 AA  :  2 Aa  :  1 aa   (25% : 50% : 25%)\n  Phenotypes:  3 Dominant : 1 Recessive (75% : 25%)",
        takeaways: [
          "Genotype = genetic code (Aa). Phenotype = physical trait expressed.",
          "Explore live allele crosses inside the Punnett Square Lab!",
          "Many real traits (height, eye shade) are polygenic, involving multiple genes."
        ],
        check: { q: "If brown eyes (B) are dominant over blue (b), what phenotype does Bb show?", opts: ["Blue", "Brown", "Green", "50/50 split"], ans: 1, exp: "One dominant allele (B) expresses the brown phenotype." }
      },
      {
        id: "bio-evolution",
        title: "Evolution, Natural Selection & Ecology",
        readTime: "5 min",
        level: "Applied",
        intro: "Natural selection explains both the staggering diversity of species and how antibiotics lose effectiveness against evolving bacteria.",
        sections: [
          {
            heading: "Four Conditions for Selection",
            text: "1. Variation exists among individuals. 2. Traits are heritable. 3. More offspring are born than can survive. 4. Individuals with traits suited to their environment reproduce more — gradually shifting population genetics over generations."
          }
        ],
        takeaways: [
          "Individual organisms don't evolve; populations evolve across generations.",
          "Energy flows one way through food webs (~10% passes up each trophic level).",
          "Biodiversity stabilizes ecosystems against disease and climate shocks."
        ],
        check: { q: "Roughly what fraction of energy passes from one trophic level to the next?", opts: ["1%", "10%", "50%", "90%"], ans: 1, exp: "About 90% is lost as metabolic heat; ~10% transfers upward." }
      }
    ]
  },
  {
    id: "cs",
    name: "Computer Science",
    icon: "💻",
    color: "#8b5cf6",
    soft: "rgba(139, 92, 246, 0.16)",
    desc: "Binary, logic gates, algorithms, data structures, the Internet, Python, and AI.",
    labLink: "logic",
    labLabel: "Open Logic & Binary Lab",
    lessons: [
      {
        id: "cs-binary",
        title: "Binary Numbers & Logic Gates",
        readTime: "4 min",
        level: "Foundations",
        intro: "Every photo, song, game, and AI model inside a computer reduces to billions of tiny transistor switches flipping between 0 (off) and 1 (on).",
        sections: [
          {
            heading: "Base-2 Counting",
            text: "Each binary digit (bit) represents a power of 2: 128, 64, 32, 16, 8, 4, 2, 1. Eight bits make a byte (0–255). Combining simple logic gates (AND, OR, NOT, XOR) lets silicon add numbers, compare values, and execute code!"
          }
        ],
        formula: "10110₂ = 16 + 0 + 4 + 2 + 0 = 22₁₀\nHex: 0xFF = 255   |   RGB White = #FFFFFF (255, 255, 255)",
        takeaways: [
          "ASCII encodes characters as numbers (e.g., 'A' = 65 = 01000001).",
          "Play with live bits and truth tables in the Logic & Binary Lab!",
          "NAND gates are universal: you can build ANY computer circuit using only NANDs."
        ],
        check: { q: "What is binary 1101 in decimal?", opts: ["11", "12", "13", "15"], ans: 2, exp: "8 + 4 + 0 + 1 = 13." }
      },
      {
        id: "cs-bigo",
        title: "Algorithms & Big-O Complexity",
        readTime: "5 min",
        level: "Core",
        intro: "Two programs can both get the right answer — yet one finishes in 1 millisecond while the other takes a thousand years. Big-O measures how work scales!",
        sections: [
          {
            heading: "Comparing Growth Rates",
            text: "O(1) constant time never slows down. O(log n) binary search handles 1 billion items in just 30 guesses! O(n) scans every item once. O(n log n) is optimal comparison sorting (Merge Sort). O(n²) nested loops become slow rapidly."
          }
        ],
        formula: "Fastest → Slowest:\nO(1)  <  O(log n)  <  O(n)  <  O(n log n)  <  O(n²)  <  O(2ⁿ)",
        takeaways: [
          "Always test how algorithms scale for huge inputs, not just n = 10.",
          "Binary search requires sorted data, halving search space each step.",
          "Drop constant factors in Big-O: O(2n + 5) simplifies to O(n)."
        ],
        check: { q: "At most how many comparisons does binary search need on 1,024 sorted items?", opts: ["10", "32", "512", "1,024"], ans: 0, exp: "log₂(1024) = 10 steps — cutting in half each time!" }
      },
      {
        id: "cs-ds",
        title: "Core Data Structures",
        readTime: "5 min",
        level: "Core",
        intro: "Choosing the right data structure turns messy, slow software into clean, instantaneous systems.",
        sections: [
          {
            heading: "Essential Toolkit",
            text: "Arrays offer instant O(1) index lookup. Stacks (LIFO) power Undo buttons and function calls. Queues (FIFO) manage print jobs and network buffers. Hash Tables store key→value pairs in O(1) average time. Trees & Graphs represent hierarchies, file systems, and maps."
          }
        ],
        takeaways: [
          "Need fast lookup by key? Use a Hash Table (Python dict / JS Map).",
          "Need Undo/Back history? Use a Stack.",
          "Need shortest path on a road map? Model as a weighted Graph and run Dijkstra!"
        ],
        check: { q: "Which data structure best models a customer ticket line (first served first)?", opts: ["Stack", "Queue", "Binary Tree", "Set"], ans: 1, exp: "Queues obey First-In, First-Out (FIFO)." }
      },
      {
        id: "cs-internet",
        title: "How the Internet Works",
        readTime: "4 min",
        level: "Applied",
        intro: "When you click a link, your request zips through undersea fiber cables as packets of light and returns in under 100 milliseconds.",
        sections: [
          {
            heading: "DNS → TCP/IP → TLS → HTTP",
            text: "First, DNS translates a domain name into an IP address. Your message splits into tiny numbered packets routed independently via IP. TCP guarantees reliable, in-order delivery. TLS encrypts everything, and HTTP delivers HTML/CSS/JS."
          }
        ],
        takeaways: [
          "Packet switching survives damaged cables by routing around failures.",
          "HTTPS protects privacy, integrity, and server identity via certificates.",
          "IPv6 expands addresses to 128 bits (~3.4 × 10³⁸ unique addresses)."
        ],
        check: { q: "Which system acts as the Internet's phonebook, turning names into IP addresses?", opts: ["HTTP", "DNS", "CSS", "USB"], ans: 1, exp: "Domain Name System (DNS) resolves domains to numeric IP addresses." }
      },
      {
        id: "cs-ai",
        title: "Python & AI Fundamentals",
        readTime: "5 min",
        level: "Advanced",
        intro: "Instead of hard-coding every rule by hand, machine learning lets software discover patterns directly from examples.",
        sections: [
          {
            heading: "How Models Learn",
            text: "Supervised learning trains on labeled examples (input → known answer). Neural networks stack weighted math layers and adjust weights using gradient descent to minimize prediction error (loss). Always validate on unseen test data to prevent overfitting!"
          }
        ],
        formula: "def greet(name):\n    return f\"Welcome to Atlas, {name}!\"\n\n# Training loop intuition:\nprediction = model(x)\nloss = error(prediction, truth)\nweights -= learning_rate * gradient(loss)",
        takeaways: [
          "Clean, representative data matters more than fancy model tweaks.",
          "Overfitting = memorizing training examples instead of generalizing.",
          "LLMs predict likely next tokens using Transformer self-attention."
        ],
        check: { q: "Why do ML engineers hold out a separate 'test set' during training?", opts: ["To train faster", "To measure real generalization on unseen data", "To use more memory", "To replace labels"], ans: 1, exp: "A model can memorize training data; unseen test data exposes overfitting." }
      }
    ]
  },
  {
    id: "history",
    name: "World History",
    icon: "🏛",
    color: "#f59e0b",
    soft: "rgba(245, 158, 11, 0.16)",
    desc: "From ancient river civilizations and the Silk Road to the Renaissance and Space Age.",
    lessons: [
      {
        id: "hist-ancient",
        title: "Ancient River Civilizations",
        readTime: "4 min",
        level: "Foundations",
        intro: "Around 5,000 years ago, fertile river valleys enabled agriculture, permanent cities, writing, laws, and monumental architecture.",
        sections: [
          {
            heading: "Four Great Cradles",
            text: "Mesopotamia (Tigris–Euphrates) created cuneiform writing and Hammurabi's Code. Egypt (Nile) built pyramids and papyrus scrolls. The Indus Valley planned grid cities with drainage. Shang/Zhou China (Yellow River) advanced bronze, silk, and writing."
          }
        ],
        takeaways: [
          "Farming surpluses freed people to become builders, astronomers, and scribes.",
          "Writing began mainly to track grain, trade, and taxes — then became literature!",
          "Seasonal river flooding replenished fertile soil naturally."
        ],
        check: { q: "Which ancient civilization developed cuneiform writing on clay tablets?", opts: ["Sumer (Mesopotamia)", "Rome", "Maya", "Vikings"], ans: 0, exp: "Sumerian scribes pressed wedge-shaped reed marks into wet clay." }
      },
      {
        id: "hist-silk",
        title: "The Silk Road & Golden Ages",
        readTime: "4 min",
        level: "Core",
        intro: "Trade routes didn't just move silk and spices — they moved paper, algebra, astronomy, compasses, and religions across continents.",
        sections: [
          {
            heading: "Ideas Travel With Caravans",
            text: "Caravans connected Han/Tang China, India, Persia, and the Mediterranean. During the Islamic Golden Age (8th–13th c.), Baghdad's House of Wisdom translated classical texts and advanced algebra (from 'al-jabr'), optics, and medicine."
          }
        ],
        takeaways: [
          "The word 'algorithm' derives from Persian mathematician al-Khwarizmi!",
          "Global connection accelerated innovation — and also spread diseases like the Black Death.",
          "Paper-making traveled from China → Central Asia → Middle East → Europe."
        ],
        check: { q: "Which mathematical field takes its name from 'al-jabr'?", opts: ["Geometry", "Algebra", "Calculus", "Topology"], ans: 1, exp: "From al-Khwarizmi's foundational treatise on solving equations." }
      },
      {
        id: "hist-renaissance",
        title: "Renaissance & Scientific Revolution",
        readTime: "5 min",
        level: "Core",
        intro: "Between 1400 and 1700, printing presses, telescopes, and experimental methods transformed human knowledge forever.",
        sections: [
          {
            heading: "Testing Nature Directly",
            text: "Gutenberg's printing press (~1440) exploded literacy. Thinkers like Copernicus, Kepler, Galileo, and Newton replaced pure authority with observation, math, and repeatable experiments."
          }
        ],
        takeaways: [
          "In 1543, Copernicus shifted Earth out of the center of the universe.",
          "Galileo's telescope revealed Jupiter's moons orbiting something other than Earth.",
          "Printing lowered book costs by over 80%, multiplying the speed of science."
        ],
        check: { q: "What invention dramatically accelerated the spread of Renaissance ideas?", opts: ["Steam engine", "Movable-type printing press", "Telegraph", "Airplane"], ans: 1, exp: "Gutenberg's press made books affordable and widely reproducible." }
      },
      {
        id: "hist-industrial",
        title: "The Industrial Revolution",
        readTime: "4 min",
        level: "Applied",
        intro: "For millennia, human work relied on muscles, wind, and water. Steam engines, coal, and factories rewrote daily life within a century.",
        sections: [
          {
            heading: "Engines, Factories & Cities",
            text: "Starting in 18th-century Britain, mechanized looms, James Watt's improved steam engine, railways, and steel drove mass production and rapid urbanization — bringing higher productivity alongside harsh labor conditions that sparked reform movements."
          }
        ],
        takeaways: [
          "Railways and telegraphs compressed travel and communication times dramatically.",
          "Factory challenges inspired public schooling, labor laws, and modern economics.",
          "Burning fossil fuels also began the steep rise in atmospheric CO₂."
        ],
        check: { q: "Which energy source powered the first wave of steam engines?", opts: ["Solar", "Coal", "Nuclear", "Natural gas"], ans: 1, exp: "Coal provided abundant, high-energy fuel in Britain." }
      },
      {
        id: "hist-modern",
        title: "Modern Era & The Space Age",
        readTime: "4 min",
        level: "Applied",
        intro: "The 20th and 21st centuries saw antibiotics, airplanes, computing, DNA discovery, and humans walking on another world.",
        sections: [
          {
            heading: "From Kitty Hawk to Mars Rovers",
            text: "Just 66 years separated the Wright brothers' 12-second flight (1903) from Apollo 11 landing on the Moon (1969). Meanwhile, transistors (1947), the Internet, and CRISPR gene editing reshaped medicine and communication globally."
          }
        ],
        takeaways: [
          "Modern science compounds rapidly by building on shared global knowledge.",
          "Penicillin and vaccines doubled global average life expectancy over a century.",
          "Every smartphone today holds millions of times more memory than Apollo 11's computer."
        ],
        check: { q: "About how many years separated the first powered flight (1903) and the Moon landing (1969)?", opts: ["20 years", "45 years", "66 years", "110 years"], ans: 2, exp: "1969 − 1903 = 66 years of breathtaking technological acceleration." }
      }
    ]
  },
  {
    id: "geography",
    name: "Geography & Space",
    icon: "🌍",
    color: "#38bdf8",
    soft: "rgba(56, 189, 248, 0.16)",
    desc: "Plate tectonics, atmosphere, climate, biomes, continents, and our Solar System.",
    labLink: "solar",
    labLabel: "Open Solar System Sim",
    lessons: [
      {
        id: "geo-plates",
        title: "Plate Tectonics & Earthquakes",
        readTime: "4 min",
        level: "Foundations",
        intro: "Earth's crust isn't a solid eggshell — it's a jigsaw puzzle of massive plates drifting atop slowly churning mantle rock.",
        sections: [
          {
            heading: "Three Boundary Types",
            text: "Divergent boundaries pull apart (Mid-Atlantic Ridge). Convergent boundaries collide, building mountains (Himalayas) or deep trenches and volcanoes (Andes). Transform boundaries slide sideways, storing earthquake stress (San Andreas Fault)."
          }
        ],
        takeaways: [
          "Plates move about as fast as your fingernails grow (2–10 cm per year).",
          "About 250 million years ago, continents joined in the supercontinent Pangaea.",
          "The Pacific 'Ring of Fire' hosts ~75% of Earth's volcanoes."
        ],
        check: { q: "Which boundary builds gigantic mountain ranges like the Himalayas?", opts: ["Divergent", "Transform", "Convergent", "Passive"], ans: 2, exp: "Colliding continental plates crumple upward into towering mountains." }
      },
      {
        id: "geo-climate",
        title: "Atmosphere, Seasons & Weather",
        readTime: "4 min",
        level: "Core",
        intro: "A razor-thin blanket of gas shields life from radiation, burns up meteors, circulates rain, and keeps Earth warm enough for liquid oceans.",
        sections: [
          {
            heading: "Tilt Causes Seasons",
            text: "Earth tilts 23.5° on its axis. In June, the Northern Hemisphere leans toward the Sun (longer days, direct rays = summer). Six months later, the Southern Hemisphere gets its turn! Weather happens inside the bottom troposphere layer."
          }
        ],
        takeaways: [
          "Earth's air is ~78% Nitrogen, ~21% Oxygen, ~0.9% Argon, ~0.04% CO₂.",
          "Ozone in the stratosphere absorbs harmful ultraviolet sunlight.",
          "Without any greenhouse effect, Earth would average a frozen −18 °C instead of +15 °C."
        ],
        check: { q: "Earth is actually slightly CLOSEST to the Sun in early January. Why is it winter in the north then?", opts: ["Sun dims in January", "The Northern Hemisphere is tilted away from the Sun", "Ocean currents freeze", "Moon blocks sunlight"], ans: 1, exp: "Axial tilt controls daylight angle & duration far more than slight orbital distance." }
      },
      {
        id: "geo-biomes",
        title: "World Biomes & Oceans",
        readTime: "4 min",
        level: "Core",
        intro: "Temperature and rainfall sculpt Earth's major ecosystems — from frozen polar deserts to vibrant coral reefs and rainforests.",
        sections: [
          {
            heading: "From Tundra to Tropical Rainforest",
            text: "Tropical rainforests cover <7% of land yet house over half of all land species. Deserts are defined by scarce rainfall (<25 cm/yr), meaning icy Antarctica is Earth's largest desert! Oceans regulate global climate by absorbing vast heat and CO₂."
          }
        ],
        takeaways: [
          "Five oceans: Pacific, Atlantic, Indian, Southern, Arctic.",
          "Phytoplankton in oceans produce roughly half of Earth's oxygen!",
          "Ocean currents like the Gulf Stream warm western Europe considerably."
        ],
        check: { q: "Which continent technically qualifies as Earth's largest desert by precipitation?", opts: ["Africa (Sahara)", "Australia", "Antarctica", "Asia (Gobi)"], ans: 2, exp: "Antarctica receives very little precipitation annually, making it a polar desert." }
      },
      {
        id: "geo-solar",
        title: "Our Solar System & Beyond",
        readTime: "5 min",
        level: "Applied",
        intro: "Orbiting an ordinary yellow star are 4 rocky inner worlds, 2 gas giants, 2 ice giants, hundreds of moons, and billions of comets.",
        sections: [
          {
            heading: "Inner vs. Outer Worlds",
            text: "Close to the Sun's heat, rocky terrestrial planets formed (Mercury, Venus, Earth, Mars). Beyond the frost line, giant worlds gathered hydrogen, helium, and ices (Jupiter, Saturn, Uranus, Neptune). Kepler's laws show inner planets whip around far faster."
          }
        ],
        takeaways: [
          "The Sun holds 99.86% of the entire Solar System's mass.",
          "Launch the Solar System Simulator lab to watch real relative speeds live!",
          "Light takes ~8 minutes 20 seconds to travel 1 AU (Sun → Earth)."
        ],
        check: { q: "Why is Neptune's year (165 Earth years) so much longer than Mercury's (88 days)?", opts: ["Neptune spins slower", "Wider orbit and weaker gravity mean slower orbital speed", "Neptune is made of ice", "It lacks a moon"], ans: 1, exp: "Kepler's 3rd law: orbital period squared is proportional to distance cubed." }
      },
      {
        id: "geo-earth-deep",
        title: "Earth's Layers & Magnetic Shield",
        readTime: "3 min",
        level: "Foundations",
        intro: "Beneath your feet lie crust, mantle, liquid outer core, and solid inner iron-nickel core — powering volcanoes and compass needles.",
        sections: [
          {
            heading: "Seismic Waves Tell the Story",
            text: "Nobody has drilled past the crust, yet earthquake waves bend and bounce differently through liquid vs. solid rock — letting geologists map Earth's interior like an ultrasound. Swirling liquid iron generates our magnetic shield against solar wind."
          }
        ],
        takeaways: [
          "Inner core stays solid despite ~5,400 °C heat because of immense pressure.",
          "Auroras glow when solar particles spiral along magnetic field lines into polar air.",
          "Mantle convection slowly drives plate tectonics above."
        ],
        check: { q: "Which layer is responsible for generating Earth's magnetic field?", opts: ["Solid crust", "Liquid metallic outer core", "Troposphere", "Ozone layer"], ans: 1, exp: "Convection currents in the molten iron-nickel outer core power the geodynamo." }
      }
    ]
  },
  {
    id: "thinking",
    name: "Critical Thinking & Life",
    icon: "🧠",
    color: "#ec4899",
    soft: "rgba(236, 72, 153, 0.16)",
    desc: "Logic, fallacies, scientific method, memory science, rhetoric, and financial literacy.",
    lessons: [
      {
        id: "think-fallacies",
        title: "Logical Fallacies & Cognitive Biases",
        readTime: "5 min",
        level: "Foundations",
        intro: "Our brains use fast mental shortcuts that work well in daily life — yet often trap us in flawed arguments and misleading conclusions.",
        sections: [
          {
            heading: "Spot Them Instantly",
            text: "Ad Hominem attacks the speaker instead of the claim. Straw Man distorts an opponent's position to knock it down easily. Confirmation Bias seeks proof confirming what we already believe. Survivorship Bias ignores hidden failures."
          }
        ],
        takeaways: [
          "Ask: 'What evidence would change my mind?' to counter Confirmation Bias.",
          "Steel-man opposing views (state their strongest version) before critiquing.",
          "Correlation moving together does NOT prove causation."
        ],
        check: { q: "Someone says, 'You're wrong about taxes because you're rude.' Which fallacy is this?", opts: ["Straw Man", "Ad Hominem", "False Dilemma", "Sunk Cost"], ans: 1, exp: "It dismisses an argument by attacking the person instead of the reasoning." }
      },
      {
        id: "think-science",
        title: "The Scientific Method",
        readTime: "4 min",
        level: "Core",
        intro: "Science isn't a pile of memorized facts — it's a self-correcting process designed to stop us from fooling ourselves.",
        sections: [
          {
            heading: "Observe → Hypothesize → Test → Refine",
            text: "Great experiments isolate ONE independent variable, keep everything else constant, include a control group, measure objectively, and invite replication by independent teams. Falsifiability separates science from guesswork."
          }
        ],
        takeaways: [
          "Double-blind trials eliminate bias from both participants and researchers.",
          "A scientific 'theory' (gravity, evolution) means a deeply tested explanation — NOT a hunch.",
          "An experiment that disproves your hypothesis is still a valuable discovery!"
        ],
        check: { q: "In an experiment testing fertilizer growth, what is the control group?", opts: ["Plants getting double fertilizer", "Plants getting no fertilizer under identical light/water", "Plants in the dark", "The tallest plant"], ans: 1, exp: "The control group gives a clean baseline to compare against." }
      },
      {
        id: "think-memory",
        title: "Study Science & Memory Mastery",
        readTime: "4 min",
        level: "Applied",
        intro: "Cognitive science proved that highlighting and rereading feel productive yet fade fast — while active recall and spacing lock knowledge in.",
        sections: [
          {
            heading: "Three High-Leverage Habits",
            text: "1. Active Recall: close the book and pull answers from memory (quizzes & flashcards!). 2. Spaced Repetition: review right before forgetting at expanding intervals. 3. Feynman Technique: explain the idea in simple words to expose hidden gaps."
          }
        ],
        takeaways: [
          "Sleep consolidates memories — all-nighters sharply reduce retention and focus.",
          "Interleaving (mixing subjects) builds stronger problem-solving transfer than blocking.",
          "Use Atlas Academy's Flashcards + Pomodoro timer together for peak results!"
        ],
        check: { q: "Which study habit yields the strongest long-term memory?", opts: ["Rereading highlighted pages 5×", "Active recall with spaced repetition", "Listening at 3× speed while scrolling", "Cramming 2 hours before"], ans: 1, exp: "Retrieving information across spaced sessions dramatically boosts retention." }
      },
      {
        id: "think-finance",
        title: "Financial Literacy & Compounding",
        readTime: "5 min",
        level: "Applied",
        intro: "Understanding budgeting, inflation, diversification, and compound interest is one of the highest-return skills you can ever learn.",
        sections: [
          {
            heading: "Time Is Your Multiplier",
            text: "Compound interest earns returns on your past returns, turning steady patience into exponential growth. Starting 10 years earlier often beats contributing twice as much later. The Rule of 72 estimates doubling time: 72 ÷ annual return %."
          }
        ],
        formula: "Compound Growth:  A = P · (1 + r/n)^(n·t)\nRule of 72:       Years to Double ≈ 72 / (annual % rate)\nExample: $1,000 at 7% for 30 years → $7,612 (over 7.6×!)",
        takeaways: [
          "Inflation slowly erodes idle cash's purchasing power each year.",
          "High-interest debt (e.g., 20%+ credit cards) compounds powerfully AGAINST you.",
          "Diversification spreads risk across many companies/assets instead of one bet."
        ],
        check: { q: "Using the Rule of 72, roughly how long does money take to double at 9% annual return?", opts: ["4 years", "8 years", "12 years", "18 years"], ans: 1, exp: "72 ÷ 9 = 8 years approximately." }
      },
      {
        id: "think-rhetoric",
        title: "Clear Writing & Rhetoric",
        readTime: "4 min",
        level: "Applied",
        intro: "Whether pitching an idea, writing an essay, or collaborating with a team, crisp communication multiplies everything else you know.",
        sections: [
          {
            heading: "Ethos, Pathos & Logos",
            text: "Aristotle noticed persuasive arguments balance three pillars: Ethos (trust & fairness), Pathos (human connection & vivid examples), and Logos (solid evidence & clear structure). Cut filler words and lead with your main point!"
          }
        ],
        takeaways: [
          "Prefer strong verbs and concrete examples over vague buzzwords.",
          "Structure cleanly: Claim → Evidence → Counterpoint → Takeaway.",
          "Read your draft aloud — awkward sentences jump out immediately."
        ],
        check: { q: "A speaker cites peer-reviewed statistics to support a proposal. Which appeal is that?", opts: ["Pathos", "Logos", "Hyperbole", "Irony"], ans: 1, exp: "Logos appeals directly to logic, reasoning, and objective data." }
      }
    ]
  }
];
