/* Atlas Academy Expansion Pack 2:
   +3 Full Subjects (Astronomy, Health & Psychology, Robotics & Engineering — 15 new lessons)
   +30 Quiz Questions (140 total)
   +18 Flashcards (94 total)
   +12 Glossary Terms (70 total) */

window.ATLAS_SUBJECTS.push(
  {
    id: "astronomy",
    name: "Astronomy & Cosmos",
    icon: "🌌",
    color: "#38bdf8",
    soft: "rgba(56, 189, 248, 0.16)",
    desc: "Stars, black holes, galaxies, the Big Bang, exoplanets, and deep-space exploration.",
    labLink: "solar",
    labLabel: "Open Solar System Sim",
    lessons: [
      {
        id: "astro-stars",
        title: "Stars, Fusion & Stellar Life Cycles",
        readTime: "4 min",
        level: "Foundations",
        intro: "Every atom of carbon in your DNA and iron in your blood was forged inside the fiery heart of an ancient star.",
        sections: [
          {
            heading: "How Stars Shine",
            text: "Stars fuse hydrogen nuclei into helium deep in their cores, converting a tiny slice of mass into colossal light and heat (E = mc²). Small red dwarfs burn slowly for trillions of years; massive blue giants race through fuel in millions of years and end in blazing supernova explosions."
          }
        ],
        formula: "4 ¹H  →  ⁴He + 2 e⁺ + 2 ν + Energy (Gamma Photons)\n\nSun's Mass ≈ 1.99 × 10³⁰ kg  |  Core Temp ≈ 15,000,000 °C",
        takeaways: [
          "Blue stars are hottest; red stars are coolest.",
          "Low/medium stars (like our Sun) become white dwarfs; massive stars become neutron stars or black holes.",
          "Supernovae scatter heavy elements (gold, iron, oxygen) across galaxies to seed new planets."
        ],
        check: { q: "Which process powers the Sun and other main-sequence stars?", opts: ["Chemical burning", "Nuclear fusion (H → He)", "Nuclear fission", "Frictional heat"], ans: 1, exp: "Immense core gravity squeezes hydrogen protons together to fuse into helium." }
      },
      {
        id: "astro-blackholes",
        title: "Black Holes & Event Horizons",
        readTime: "5 min",
        level: "Core",
        intro: "When a supermassive star collapses past a critical density, spacetime bends so sharply that not even light can climb out.",
        sections: [
          {
            heading: "No-Return Boundary",
            text: "The event horizon marks the distance where escape velocity equals the speed of light c. Its radius is the Schwarzschild radius: rs = 2GM/c². Swirling gas falling inward forms a glowing accretion disk hotter than millions of degrees!"
          }
        ],
        formula: "Schwarzschild Radius:   rₛ = 2 G M / c²\n(Earth squeezed to a black hole would be ~9 mm wide — a marble!)",
        takeaways: [
          "Black holes don't act like cosmic vacuum cleaners — far away, their gravity feels identical to any star of equal mass.",
          "Extreme gravity slows time down near the event horizon (gravitational time dilation).",
          "Supermassive black holes sit at the center of almost every large galaxy, including the Milky Way."
        ],
        check: { q: "What is the boundary around a black hole beyond which light cannot escape?", opts: ["Asteroid belt", "Event horizon", "Heliosphere", "Photosphere"], ans: 1, exp: "At the event horizon, the escape velocity exceeds the speed of light." }
      },
      {
        id: "astro-galaxies",
        title: "Galaxies, Dark Matter & Expanding Space",
        readTime: "5 min",
        level: "Core",
        intro: "Our Solar System lives inside a spiral galaxy holding 200+ billion stars — one of roughly 2 trillion galaxies in the observable universe.",
        sections: [
          {
            heading: "Hubble's Discovery",
            text: "Almost every distant galaxy shows redshifted light, proving space itself has been expanding since the Big Bang (~13.8 billion years ago). Even wilder: ordinary atoms make up only ~5% of the cosmos; ~27% is invisible dark matter and ~68% is dark energy!"
          }
        ],
        takeaways: [
          "Galaxies come in spiral, elliptical, and irregular shapes.",
          "Dark matter holds fast-spinning galaxies together gravitationally without emitting light.",
          "Light-year measures DISTANCE (~9.46 trillion km), not time!"
        ],
        check: { q: "What does a 'light-year' actually measure?", opts: ["Time", "Distance light travels in one year", "Brightness", "Temperature"], ans: 1, exp: "One light-year is about 9.46 trillion kilometers." }
      },
      {
        id: "astro-exoplanets",
        title: "Exoplanets & The Search for Life",
        readTime: "4 min",
        level: "Applied",
        intro: "Astronomers have now confirmed over 5,500 worlds orbiting other stars — from blazing lava planets to watery candidates.",
        sections: [
          {
            heading: "How Do We Spot Distant Worlds?",
            text: "The Transit Method watches for tiny, periodic dips in starlight when a planet crosses in front of its star. The Radial Velocity method measures the star's subtle gravitational wobble. Astronomers focus on the 'habitable zone' where liquid water could exist."
          }
        ],
        takeaways: [
          "James Webb Space Telescope reads starlight passing through exoplanet atmospheres to spot CO₂, water, and methane.",
          "Nearest known exoplanet: Proxima Centauri b, ~4.24 light-years away.",
          "Liquid water, energy, and organic molecules are key markers for life."
        ],
        check: { q: "Which exoplanet detection method looks for tiny periodic dips in a star's brightness?", opts: ["Transit method", "Sonar", "Parallax only", "Carbon dating"], ans: 0, exp: "As an orbiting planet passes across the star's face, it blocks a small fraction of light." }
      },
      {
        id: "astro-missions",
        title: "Space Telescopes & Deep-Space Missions",
        readTime: "4 min",
        level: "Applied",
        intro: "From Voyager 1 leaving the Solar System to Mars rovers and Webb peering 13+ billion years into the past, engineering extends human eyes.",
        sections: [
          {
            heading: "Seeing Invisible Light",
            text: "Earth's atmosphere blurs starlight and blocks infrared/X-rays. Placing telescopes in orbit lets Hubble see crisp ultraviolet/visible galaxies while Webb sees dusty infant stars in deep infrared."
          }
        ],
        takeaways: [
          "Looking far into space means looking far back in time!",
          "Voyager 1 is humanity's farthest object (~24+ billion km away).",
          "Gravity assists sling spacecraft past planets to save massive fuel."
        ],
        check: { q: "Why does the James Webb Space Telescope operate in infrared light?", opts: ["Infrared is slower", "To see through cosmic dust and detect stretched light from distant galaxies", "Because mirrors absorb visible light", "To hear radio music"], ans: 1, exp: "Cosmic expansion stretches ancient UV/visible light into infrared wavelengths." }
      }
    ]
  },
  {
    id: "health",
    name: "Health & Brain Science",
    icon: "🫀",
    color: "#fb7185",
    soft: "rgba(251, 113, 133, 0.16)",
    desc: "Neuroscience, nutrition, immunity, sleep rhythms, and psychology of lasting habits.",
    lessons: [
      {
        id: "hlth-brain",
        title: "The Human Brain & Neurons",
        readTime: "4 min",
        level: "Foundations",
        intro: "Inside your skull sit roughly 86 billion neurons wired across trillions of synapses — consuming ~20% of your body's energy.",
        sections: [
          {
            heading: "Electric + Chemical Signals",
            text: "A neuron fires an electrical pulse down its axon, then releases chemical neurotransmitters (like dopamine, serotonin, or acetylcholine) across the tiny synaptic gap to signal the next neuron. Neuroplasticity lets repeated practice literally strengthen those pathways!"
          }
        ],
        takeaways: [
          "Prefrontal cortex handles planning & focus; hippocampus builds long-term memories.",
          "Skills feel hard at first because neural insulation (myelin) hasn't thickened yet.",
          "Exercise boosts blood flow and BDNF growth factors that support learning."
        ],
        check: { q: "What is the brain's lifelong ability to rewire and strengthen connections called?", opts: ["Osmosis", "Neuroplasticity", "Photosynthesis", "Entropy"], ans: 1, exp: "Learning literally reshapes synaptic strength and neural circuits." }
      },
      {
        id: "hlth-nutrition",
        title: "Nutrition, Macros & Metabolism",
        readTime: "4 min",
        level: "Core",
        intro: "Food supplies both raw building blocks for tissues and chemical energy measured in kilocalories (kcal).",
        sections: [
          {
            heading: "The Three Macronutrients",
            text: "Carbohydrates (4 kcal/g) fuel quick energy and brain glucose. Proteins (4 kcal/g) provide amino acids for muscles, enzymes, and immunity. Healthy Fats (9 kcal/g) build cell membranes, hormones, and absorb vitamins A, D, E, and K."
          }
        ],
        formula: "Carbs: 4 kcal/g   |   Protein: 4 kcal/g   |   Fat: 9 kcal/g",
        takeaways: [
          "Fiber feeds beneficial gut bacteria and steadies blood sugar spikes.",
          "Hydration supports blood pressure, temperature control, and crisp focus.",
          "Whole minimally processed foods deliver micronutrients alongside macros."
        ],
        check: { q: "Which macronutrient provides the most energy per gram (9 kcal/g)?", opts: ["Protein", "Carbohydrates", "Fats", "Water"], ans: 2, exp: "Dietary fats store over twice the energy per gram compared to carbs or protein." }
      },
      {
        id: "hlth-immune",
        title: "The Immune System & Vaccines",
        readTime: "5 min",
        level: "Core",
        intro: "Your body patrols tirelessly with two coordinated defense armies — fast innate responders and precision adaptive memory cells.",
        sections: [
          {
            heading: "Antibodies & Memory",
            text: "Innate defenses (skin, stomach acid, fever, macrophages) attack invaders immediately. Adaptive immunity trains B-cells to craft tailored antibodies and T-cells to target infected cells — leaving memory cells behind. Vaccines safely teach your immune system the blueprint BEFORE a dangerous germ arrives!"
          }
        ],
        takeaways: [
          "Antibiotics kill bacteria — they do NOT work against viruses like the flu or cold.",
          "Memory B- and T-cells slash reaction time during future exposures.",
          "Sleep and nutrition directly strengthen immune cell production."
        ],
        check: { q: "Why are antibiotics ineffective against common cold viruses?", opts: ["Viruses are too hot", "Antibiotics target bacterial structures that viruses lack", "Viruses live in bones", "Antibiotics only work on plants"], ans: 1, exp: "Viruses hijack host cells and lack bacterial cell walls/machinery." }
      },
      {
        id: "hlth-sleep",
        title: "Sleep Science & Circadian Rhythm",
        readTime: "4 min",
        level: "Applied",
        intro: "Sleep isn't wasted downtime — it's when your brain files memories, clears metabolic waste, and repairs muscle tissue.",
        sections: [
          {
            heading: "90-Minute Sleep Cycles",
            text: "Each night rotates through light sleep, deep slow-wave sleep (physical repair + waste clearance), and REM sleep (dreaming, emotional balance, creative synthesis). Bright morning sunlight anchors your internal circadian clock; dim screens before bed let melatonin rise naturally."
          }
        ],
        takeaways: [
          "Most teens need 8–10 hrs; most adults need 7–9 hrs for peak cognition.",
          "Caffeine's half-life is ~5–6 hours, quietly degrading deep sleep if taken late.",
          "Pulling an all-nighter cuts memory consolidation dramatically."
        ],
        check: { q: "Which sleep stage is most strongly linked to vivid dreaming and emotional processing?", opts: ["Stage 1", "Deep slow-wave", "REM sleep", "Napping"], ans: 2, exp: "Rapid Eye Movement (REM) features high brain activity and vivid dreams." }
      },
      {
        id: "hlth-habits",
        title: "Psychology of Habits & Motivation",
        readTime: "4 min",
        level: "Applied",
        intro: "Willpower fluctuates every day — smart systems and small habits carry you effortlessly even on tired days.",
        sections: [
          {
            heading: "Cue → Routine → Reward",
            text: "Habits automate repeated behaviors to conserve brain energy. Anchor a new tiny habit onto an existing cue ('After breakfast, review 5 flashcards'), lower friction so starting takes <2 minutes, and celebrate small wins!"
          }
        ],
        takeaways: [
          "Environment beats willpower: keep study tools visible and distractions out of reach.",
          "Consistency compounds: 1% better daily beats sporadic giant pushes.",
          "Missing one day is normal — just never miss twice in a row."
        ],
        check: { q: "In the classic habit loop, what triggers the routine to begin?", opts: ["Punishment", "Cue", "Spreadsheet", "Forgetfulness"], ans: 1, exp: "Cue → Routine → Reward powers automatic habits." }
      }
    ]
  },
  {
    id: "engineering",
    name: "Engineering & Robotics",
    icon: "⚙️",
    color: "#f59e0b",
    soft: "rgba(245, 158, 11, 0.16)",
    desc: "Simple machines, renewable energy, robotics sensors, PID control, flight, and materials.",
    labLink: "circuits",
    labLabel: "Open Circuit & Ohm's Lab",
    lessons: [
      {
        id: "eng-machines",
        title: "Simple Machines & Mechanical Advantage",
        readTime: "4 min",
        level: "Foundations",
        intro: "Every crane, bicycle, elevator, and robot arm combines six timeless simple machines that multiply force or speed.",
        sections: [
          {
            heading: "Trading Distance for Force",
            text: "Levers, pulleys, inclined planes, wedges, screws, and wheels/axles obey energy conservation: you can lift a heavy boulder with half the force — as long as you push twice the distance!"
          }
        ],
        formula: "Mechanical Advantage (MA) = Output Force / Input Force\nWork In = Work Out  (ideal):   F₁ · d₁ = F₂ · d₂",
        takeaways: [
          "Moving a lever's fulcrum closer to the load boosts mechanical advantage.",
          "Gears exchange torque (strength) for RPM (speed).",
          "No passive machine can create free energy above 100% efficiency."
        ],
        check: { q: "If a ramp cuts the needed lifting force in half (ideal), what happens to the push distance?", opts: ["Halves", "Stays the same", "Doubles", "Quadruples"], ans: 2, exp: "Work = Force × Distance stays conserved." }
      },
      {
        id: "eng-energy",
        title: "Renewable Energy & Grid Systems",
        readTime: "4 min",
        level: "Core",
        intro: "Solar panels, wind turbines, hydro dams, and grid-scale batteries are transforming how humanity powers cities cleanly.",
        sections: [
          {
            heading: "Photons to Electrons",
            text: "Solar photovoltaic cells knock electrons loose inside silicon semiconductors (direct current, DC). Inverters convert DC into AC for home outlets. Because sunlight and wind fluctuate, pumped hydro and lithium/iron batteries balance supply and demand."
          }
        ],
        takeaways: [
          "Power = Energy ÷ Time (1 kWh runs a 100 W lamp for 10 hours).",
          "Wind power scales with the CUBE of wind speed (P ∝ v³)!",
          "Smart grids route clean electricity dynamically across regions."
        ],
        check: { q: "Which device converts DC electricity from solar panels into AC electricity for homes?", opts: ["Resistor", "Inverter", "Turbine", "Compass"], ans: 1, exp: "Inverters transform direct current into alternating current." }
      },
      {
        id: "eng-robotics",
        title: "Sensors, Actuators & PID Control",
        readTime: "5 min",
        level: "Applied",
        intro: "Robots sense the world, compute decisions, and act smoothly in milliseconds using closed-loop feedback control.",
        sections: [
          {
            heading: "Sense → Think → Act",
            text: "Sensors (cameras, LIDAR, ultrasonic, IMUs) measure state. Controllers compare actual vs. target error. Actuators (DC motors, servos, steppers) apply force. PID controllers blend Proportional (present error), Integral (past drift), and Derivative (future damping) terms to glide smoothly without wobbling!"
          }
        ],
        takeaways: [
          "Open-loop guesses blindly (old toaster); closed-loop corrects using feedback (thermostat, drones).",
          "Derivative (D) term damps overshoot and oscillation.",
          "Try Ohm's Law & Circuit Lab to see how voltage drives actuators!"
        ],
        check: { q: "What does the 'P' in a PID feedback controller stand for?", opts: ["Power", "Proportional", "Parallel", "Phase"], ans: 1, exp: "Proportional response pushes back in proportion to the current error." }
      },
      {
        id: "eng-flight",
        title: "Aerodynamics & How Airplanes Fly",
        readTime: "4 min",
        level: "Core",
        intro: "Four forces choreograph every flight: Lift upward, Weight downward, Thrust forward, and Drag backward.",
        sections: [
          {
            heading: "Curved Wings & Angle of Attack",
            text: "Airplane wings deflect incoming air downward (Newton's 3rd Law → upward reaction lift) while accelerating airflow over the curved top surface (lower pressure, Bernoulli principle). Cruise flight balances Lift = Weight and Thrust = Drag."
          }
        ],
        takeaways: [
          "Tilting a wing too steeply disrupts smooth airflow and triggers an aerodynamic stall.",
          "Streamlined teardrop shapes drastically reduce drag.",
          "Ailerons control roll, elevators control pitch, rudder controls yaw."
        ],
        check: { q: "During steady level flight at constant speed, Thrust equals:", opts: ["Lift", "Weight", "Drag", "Zero"], ans: 2, exp: "Balanced horizontal forces (Thrust = Drag) keep speed constant." }
      },
      {
        id: "eng-materials",
        title: "Materials Science & Smart Structures",
        readTime: "4 min",
        level: "Applied",
        intro: "Triangles don't bend — which is why truss bridges, cranes, and the Eiffel Tower shrug off staggering loads lightly.",
        sections: [
          {
            heading: "Tension vs. Compression",
            text: "Concrete excels under compression (squeezing) yet cracks under tension (pulling). Steel dominates tension. Reinforced concrete pairs BOTH into skyscrapers and dams! Carbon fiber combines immense strength with featherweight mass."
          }
        ],
        takeaways: [
          "Triangles distribute force evenly without changing shape.",
          "Arches convert heavy vertical weight into sideways compression.",
          "Composites blend strengths of two materials to beat either alone."
        ],
        check: { q: "Why do engineers pack steel rods inside concrete (reinforced concrete)?", opts: ["To add color", "Steel handles pulling tension while concrete handles compression", "To melt snow", "To lower mass"], ans: 1, exp: "Together they resist both squeezing and stretching forces." }
      }
    ]
  }
);

window.ATLAS_QUIZZES.push(
  // Astronomy (10)
  { id: "qa1", subject: "astronomy", diff: "easy", q: "Which color star has the HOTTEST surface temperature?", opts: ["Red", "Yellow", "Orange", "Blue"], ans: 3, exp: "Blue stars burn hottest (>10,000–30,000 °C); red stars are cooler (~3,000 °C)." },
  { id: "qa2", subject: "astronomy", diff: "easy", q: "What does a light-year measure?", opts: ["Time", "Distance", "Brightness", "Mass"], ans: 1, exp: "It is the distance light travels in one Earth year (~9.46 trillion km)." },
  { id: "qa3", subject: "astronomy", diff: "easy", q: "About how old is our observable universe?", opts: ["4.5 million years", "6,000 years", "13.8 billion years", "100 billion years"], ans: 2, exp: "Cosmic microwave background measurements date the Big Bang to ~13.8 billion years ago." },
  { id: "qa4", subject: "astronomy", diff: "medium", q: "What powers main-sequence stars like our Sun?", opts: ["Hydrogen fusing into helium", "Uranium fission", "Burning coal", "Lightning"], ans: 0, exp: "Nuclear fusion converts a tiny mass fraction into immense photon energy." },
  { id: "qa5", subject: "astronomy", diff: "medium", q: "Which planet-finding method watches for periodic dips in starlight?", opts: ["Transit method", "Doppler sonar", "Radar echo", "Tidal drift"], ans: 0, exp: "Transiting exoplanets momentarily block a tiny percentage of starlight." },
  { id: "qa6", subject: "astronomy", diff: "medium", q: "Which galaxy holds our Solar System?", opts: ["Andromeda", "Triangulum", "Milky Way", "Whirlpool"], ans: 2, exp: "We reside about 26,000 light-years from the center of the Milky Way." },
  { id: "qa7", subject: "astronomy", diff: "medium", q: "What percentage of the universe's energy/mass is ordinary atomic matter?", opts: ["~5%", "~27%", "~50%", "~95%"], ans: 0, exp: "About 5% ordinary matter, ~27% dark matter, ~68% dark energy." },
  { id: "qa8", subject: "astronomy", diff: "hard", q: "The boundary of a black hole where escape velocity equals c is the:", opts: ["Corona", "Event horizon", "Roche limit", "Oort cloud"], ans: 1, exp: "Defined by the Schwarzschild radius rₛ = 2GM / c²." },
  { id: "qa9", subject: "astronomy", diff: "hard", q: "Why do distant galaxies appear redshifted?", opts: ["They are cooler", "Expanding space stretches light wavelengths", "Dust makes them glow red", "Gravity attracts blue light"], ans: 1, exp: "Cosmological redshift reflects the metric expansion of space." },
  { id: "qa10", subject: "astronomy", diff: "hard", q: "What sits inside the center of the Milky Way galaxy?", opts: ["A giant comet", "Supermassive black hole Sagittarius A*", "A ring of diamonds", "Another Sun"], ans: 1, exp: "Sagittarius A* holds roughly 4 million solar masses." },

  // Health & Brain (10)
  { id: "qhl1", subject: "health", diff: "easy", q: "Roughly how many neurons are in the human brain?", opts: ["86 thousand", "86 million", "86 billion", "86 trillion"], ans: 2, exp: "An adult brain houses around 86 billion interconnected neurons." },
  { id: "qhl2", subject: "health", diff: "easy", q: "Which macronutrient provides 9 kcal per gram?", opts: ["Carbs", "Protein", "Fat", "Fiber"], ans: 2, exp: "Fats carry over double the energy density of carbs or protein (4 kcal/g)." },
  { id: "qhl3", subject: "health", diff: "easy", q: "Which medicine kills bacteria but NOT viruses?", opts: ["Vaccines", "Antibiotics", "Vitamins", "Antihistamines"], ans: 1, exp: "Antibiotics disrupt bacterial cell walls/machinery absent in viruses." },
  { id: "qhl4", subject: "health", diff: "medium", q: "What brain property allows practice to strengthen neural connections?", opts: ["Neuroplasticity", "Photosynthesis", "Inertia", "Refraction"], ans: 0, exp: "Repeated firing strengthens synapses and builds myelin insulation." },
  { id: "qhl5", subject: "health", diff: "medium", q: "Which sleep phase features vivid dreams and rapid eye movement?", opts: ["Stage 1", "Deep NREM", "REM sleep", "Drowsiness"], ans: 2, exp: "REM aids emotional regulation and creative memory integration." },
  { id: "qhl6", subject: "health", diff: "medium", q: "How do vaccines train your immune system?", opts: ["By replacing blood cells", "By presenting harmless antigens so memory cells form", "By heating organs", "By killing neurons"], ans: 1, exp: "Adaptive memory B- and T-cells respond rapidly on future exposure." },
  { id: "qhl7", subject: "health", diff: "medium", q: "What are the three components of the classic habit loop?", opts: ["Plan → Wait → Forget", "Cue → Routine → Reward", "Goal → Stress → Stop", "Read → Highlight → Sleep"], ans: 1, exp: "Cues spark routines reinforced by rewarding feedback." },
  { id: "qhl8", subject: "health", diff: "hard", q: "Which brain structure is crucial for converting short-term experience into long-term memory?", opts: ["Hippocampus", "Medulla", "Retina", "Cochlea"], ans: 0, exp: "The hippocampus consolidates new declarative memories." },
  { id: "qhl9", subject: "health", diff: "hard", q: "About what share of resting body energy does the human brain consume?", opts: ["2%", "5%", "20%", "60%"], ans: 2, exp: "Despite weighing only ~2% of body mass, the brain uses ~20% of daily energy!" },
  { id: "qhl10", subject: "health", diff: "hard", q: "Which hormone rises naturally in dim evening light to signal sleep?", opts: ["Adrenaline", "Melatonin", "Insulin", "Dopamine"], ans: 1, exp: "Melatonin helps synchronize the circadian sleep-wake cycle." },

  // Engineering & Robotics (10)
  { id: "qen1", subject: "engineering", diff: "easy", q: "Which geometric shape is naturally rigid and used heavily in bridge trusses?", opts: ["Square", "Pentagon", "Triangle", "Circle"], ans: 2, exp: "A triangle cannot deform without changing a side length." },
  { id: "qen2", subject: "engineering", diff: "easy", q: "During steady level flight, Lift balances:", opts: ["Drag", "Thrust", "Weight", "Friction"], ans: 2, exp: "Vertical equilibrium requires Lift = Weight." },
  { id: "qen3", subject: "engineering", diff: "easy", q: "Which device converts solar DC power into AC for homes?", opts: ["Inverter", "Resistor", "Valve", "Gearbox"], ans: 0, exp: "Solar inverters convert direct current into alternating current." },
  { id: "qen4", subject: "engineering", diff: "medium", q: "What do robotic 'actuators' (motors, servos) do?", opts: ["Read temperature", "Convert control signals into physical motion", "Store Wi-Fi passwords", "Measure distance"], ans: 1, exp: "Sensors measure; actuators execute mechanical movement." },
  { id: "qen5", subject: "engineering", diff: "medium", q: "In reinforced concrete, what force does steel mainly resist?", opts: ["Tension (pulling)", "Color fade", "Magnetism", "Radiation"], ans: 0, exp: "Concrete handles compression; rebar handles tension." },
  { id: "qen6", subject: "engineering", diff: "medium", q: "If a simple machine gives MA = 4 (ideal), pulling 1 m moves the load:", opts: ["4 m", "1 m", "0.25 m", "8 m"], ans: 2, exp: "Work is conserved: 4× force means 1/4 the output distance." },
  { id: "qen7", subject: "engineering", diff: "medium", q: "Which control system uses sensor feedback to correct errors continuously?", opts: ["Open-loop", "Closed-loop", "Static", "Random"], ans: 1, exp: "Closed-loop systems (like cruise control and drones) continuously adjust." },
  { id: "qen8", subject: "engineering", diff: "hard", q: "In a PID controller, which term helps dampen overshoot and oscillation?", opts: ["Proportional (P)", "Integral (I)", "Derivative (D)", "Delay"], ans: 2, exp: "The Derivative term reacts to how fast the error is changing, acting like a brake." },
  { id: "qen9", subject: "engineering", diff: "hard", q: "If wind speed doubles, theoretical wind turbine power rises by roughly:", opts: ["2×", "4×", "8× (2³)", "16×"], ans: 2, exp: "Wind power scales with the cube of velocity (P ∝ v³)." },
  { id: "qen10", subject: "engineering", diff: "hard", q: "Which airplane control surface governs ROLL (tilting wings left/right)?", opts: ["Rudder", "Elevator", "Ailerons", "Flaps only"], ans: 2, exp: "Ailerons deflect differentially on wingtips to roll the aircraft." }
);

window.ATLAS_FLASHCARDS.push(
  // Astronomy
  { id: "as1", subject: "astronomy", q: "What is the Schwarzschild radius?", a: "The event horizon radius of a black hole: rₛ = 2GM / c²." },
  { id: "as2", subject: "astronomy", q: "What is a light-year?", a: "Distance light travels in one year ≈ 9.46 trillion km (NOT a unit of time)." },
  { id: "as3", subject: "astronomy", q: "Approximate cosmic composition pie?", a: "~68% Dark Energy • ~27% Dark Matter • ~5% Ordinary Atomic Matter." },
  { id: "as4", subject: "astronomy", q: "How does the Transit Method detect exoplanets?", a: "Measures tiny periodic dips in starlight when a planet crosses in front of its star." },
  { id: "as5", subject: "astronomy", q: "Why are blue stars hotter than red stars?", a: "Shorter wavelength peak emission corresponds to higher surface temperature (Wien's Law)." },
  { id: "as6", subject: "astronomy", q: "What fuels main-sequence stars?", a: "Nuclear fusion converting hydrogen into helium inside the core." },

  // Health & Brain
  { id: "hl1", subject: "health", q: "Define neuroplasticity.", a: "The brain's ability to reorganize and strengthen synaptic pathways through learning and practice." },
  { id: "hl2", subject: "health", q: "Caloric energy per gram of Carbs, Protein, and Fat?", a: "Carbs: 4 kcal/g • Protein: 4 kcal/g • Fat: 9 kcal/g." },
  { id: "hl3", subject: "health", q: "Do antibiotics work on viruses?", a: "No! Antibiotics only target bacteria; vaccines train immune memory against viruses." },
  { id: "hl4", subject: "health", q: "What happens during REM sleep?", a: "Vivid dreaming, emotional calibration, and creative memory integration." },
  { id: "hl5", subject: "health", q: "What is the 3-step Habit Loop?", a: "Cue → Routine → Reward." },
  { id: "hl6", subject: "health", q: "Which brain region consolidates new long-term memories?", a: "The hippocampus." },

  // Engineering & Robotics
  { id: "en1", subject: "engineering", q: "Name the 3 components of a PID controller.", a: "Proportional (present error), Integral (accumulated error), Derivative (rate of change / damping)." },
  { id: "en2", subject: "engineering", q: "List the 4 forces of flight.", a: "Lift (up), Weight (down), Thrust (forward), Drag (backward)." },
  { id: "en3", subject: "engineering", q: "Why are triangles ubiquitous in bridges?", a: "Triangles resist deformation without bending, distributing loads efficiently." },
  { id: "en4", subject: "engineering", q: "How does wind turbine power scale with wind speed?", a: "With the CUBE of speed (P ∝ v³): doubling wind multiplies power by 8×!" },
  { id: "en5", subject: "engineering", q: "What is Mechanical Advantage (MA)?", a: "Ratio of output force to input force; trading distance for force while conserving work." },
  { id: "en6", subject: "engineering", q: "Sensors vs. Actuators?", a: "Sensors measure the environment; actuators convert signals into physical motion." }
);

window.ATLAS_GLOSSARY.push(
  { term: "Actuator", cat: "Engineering", def: "A component (motor, servo, piston) that converts energy or signals into physical movement." },
  { term: "Antibody", cat: "Health", def: "A Y-shaped immune protein crafted to recognize and neutralize a specific foreign pathogen." },
  { term: "Dark Matter", cat: "Astronomy", def: "Invisible mass inferred from galaxy rotation curves; ~27% of the universe's energy-mass budget." },
  { term: "Event Horizon", cat: "Astronomy", def: "The boundary surrounding a black hole beyond which escape velocity exceeds light speed." },
  { term: "Exoplanet", cat: "Astronomy", def: "Any planet orbiting a star outside our own Solar System." },
  { term: "Hippocampus", cat: "Health", def: "Seahorse-shaped brain structure essential for forming long-term declarative memories." },
  { term: "Inverter", cat: "Engineering", def: "Electronic device that converts direct current (DC) power into alternating current (AC)." },
  { term: "Melatonin", cat: "Health", def: "Hormone regulating the circadian sleep-wake cycle, rising in darkness." },
  { term: "Neuroplasticity", cat: "Health", def: "The brain's lifelong capacity to adapt and rewire neural pathways with experience." },
  { term: "PID Controller", cat: "Engineering", def: "Closed-loop feedback algorithm blending Proportional, Integral, and Derivative error corrections." },
  { term: "Redshift", cat: "Astronomy", def: "Stretching of light toward longer red wavelengths due to motion away or cosmic expansion." },
  { term: "Truss", cat: "Engineering", def: "A rigid framework of triangular beams used to span long distances lightly." }
);
