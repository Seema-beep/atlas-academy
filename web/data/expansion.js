/* Atlas Academy Expansion Pack:
   +3 Full Subjects (Economics, Music Theory, World Languages — 15 new lessons)
   +30 Quiz Questions (110 total)
   +18 Flashcards (76 total)
   +6 Formulas & +12 Glossary Terms */

window.ATLAS_SUBJECTS.push(
  {
    id: "economics",
    name: "Economics & Markets",
    icon: "📈",
    color: "#14b8a6",
    soft: "rgba(20, 184, 166, 0.16)",
    desc: "Supply & demand, inflation, GDP, game theory, global trade, and behavioral economics.",
    lessons: [
      {
        id: "econ-supply",
        title: "Supply, Demand & Market Equilibrium",
        readTime: "4 min",
        level: "Foundations",
        intro: "Prices aren't arbitrary numbers — they act as real-time information signals balancing scarcity against human wants.",
        sections: [
          {
            heading: "The Crossing Curves",
            text: "The Law of Demand says buyers purchase more when prices drop (downward slope). The Law of Supply says sellers produce more when prices rise (upward slope). Where they intersect is market equilibrium — the price where quantity supplied equals quantity demanded with no shortage or surplus."
          }
        ],
        diagram: `<svg viewBox="0 0 320 180" width="320" height="180" xmlns="http://www.w3.org/2000/svg">
          <line x1="42" y1="20" x2="42" y2="152" stroke="#64748b" stroke-width="2"/>
          <line x1="42" y1="152" x2="292" y2="152" stroke="#64748b" stroke-width="2"/>
          <line x1="64" y1="34" x2="268" y2="140" stroke="#f43f5e" stroke-width="2.6"/>
          <line x1="64" y1="140" x2="268" y2="34" stroke="#10b981" stroke-width="2.6"/>
          <circle cx="166" cy="87" r="6" fill="#fde047"/>
          <line x1="42" y1="87" x2="166" y2="87" stroke="#94a3b8" stroke-dasharray="4 3"/>
          <line x1="166" y1="87" x2="166" y2="152" stroke="#94a3b8" stroke-dasharray="4 3"/>
          <text x="16" y="91" fill="#fde047" font-size="11">P*</text>
          <text x="159" y="168" fill="#fde047" font-size="11">Q*</text>
          <text x="272" y="38" fill="#10b981" font-size="11" font-weight="700">Supply</text>
          <text x="255" y="150" fill="#f43f5e" font-size="11" font-weight="700">Demand</text>
          <text x="176" y="83" fill="#e2e8f0" font-size="10">Equilibrium</text>
        </svg>`,
        takeaways: [
          "Price below equilibrium causes shortages; price above equilibrium causes surpluses.",
          "Elasticity measures how strongly buyers react to price changes (medicine is inelastic; movie tickets are elastic).",
          "Opportunity cost is the next-best alternative you give up when making a choice."
        ],
        check: { q: "If a popular concert sets ticket prices FAR below equilibrium, what happens?", opts: ["Huge surplus of unsold seats", "Shortage & fast sell-out", "Demand drops to zero", "Supply instantly doubles"], ans: 1, exp: "Low prices boost quantity demanded past fixed stadium capacity, creating a shortage." }
      },
      {
        id: "econ-macro",
        title: "GDP, Inflation & Central Banks",
        readTime: "5 min",
        level: "Core",
        intro: "Macroeconomics zooms out to measure entire nations — growth, unemployment, prices, and interest rates.",
        sections: [
          {
            heading: "Measuring an Economy",
            text: "GDP (Gross Domestic Product) totals the market value of all final goods and services produced inside a country in a year. Inflation tracks how fast the average basket of prices rises (eroding purchasing power). Central banks raise interest rates to cool inflation and lower them to stimulate borrowing during recessions."
          }
        ],
        formula: "GDP = C + I + G + (X − M)\n  C = Consumer Spending   I = Investment\n  G = Government Spend    X−M = Net Exports\n\nReal Return ≈ Nominal Return − Inflation Rate",
        takeaways: [
          "Always adjust wages and investments for inflation ('real' vs 'nominal').",
          "Most central banks target gentle, predictable ~2% annual inflation.",
          "Two consecutive quarters of shrinking GDP is a common rule-of-thumb recession sign."
        ],
        check: { q: "You earn 5% interest in a year when inflation is 3%. What is your approximate real return?", opts: ["8%", "5%", "2%", "−2%"], ans: 2, exp: "Real return ≈ nominal (5%) − inflation (3%) = +2% purchasing power gain." }
      },
      {
        id: "econ-gametheory",
        title: "Game Theory & Strategic Incentives",
        readTime: "5 min",
        level: "Applied",
        intro: "Whenever your best outcome depends on what others choose — business pricing, climate treaties, sports, auctions — you are playing a game.",
        sections: [
          {
            heading: "The Prisoner's Dilemma & Nash Equilibrium",
            text: "In the classic Prisoner's Dilemma, two suspects both do better if they stay silent — yet each has an individual incentive to betray the other. A Nash Equilibrium occurs when no player can improve their payoff by changing strategy alone."
          }
        ],
        takeaways: [
          "Repeated games reward cooperation and reputation ('Tit-for-Tat' strategy).",
          "Designing better incentives often solves problems rules alone cannot.",
          "Auction theory helps governments allocate radio spectrum and companies price ads."
        ],
        check: { q: "In a Nash Equilibrium, what happens if one player switches strategy unilaterally?", opts: ["They always double their payoff", "They cannot do better by switching alone", "The game immediately ends", "Both players win"], ans: 1, exp: "Every player is already playing a best response to the others' choices." }
      },
      {
        id: "econ-trade",
        title: "Global Trade & Comparative Advantage",
        readTime: "4 min",
        level: "Core",
        intro: "Why do nations trade even when one country can make almost everything faster than another?",
        sections: [
          {
            heading: "Specialization Multiplies Output",
            text: "David Ricardo showed that trade benefits both sides through comparative advantage — focusing on what you produce at the LOWEST opportunity cost, even if a partner holds an absolute advantage in both goods."
          }
        ],
        takeaways: [
          "A brilliant surgeon still hires an assistant to schedule appointments because her opportunity cost is huge!",
          "Trade expands consumer variety and lowers prices — though transitions can displace specific local industries.",
          "Exchange rates fluctuate with interest rates, inflation, and capital flows."
        ],
        check: { q: "Comparative advantage is determined by who has the lowest:", opts: ["Population", "Opportunity cost", "Tariff rate", "Currency value"], ans: 1, exp: "Specializing where you sacrifice the least of other goods raises total output." }
      },
      {
        id: "econ-behavioral",
        title: "Behavioral Economics & Nudges",
        readTime: "4 min",
        level: "Applied",
        intro: "Real humans aren't emotionless spreadsheets — we feel losses twice as sharply as gains and lean heavily on defaults.",
        sections: [
          {
            heading: "Loss Aversion & Anchoring",
            text: "Psychologists Kahneman and Tversky found that losing $100 hurts roughly 2× as much as finding $100 feels good (loss aversion). Anchoring lets the first price you see skew your sense of fairness. Smart 'nudges' (like auto-enrolling employees in savings) boost good habits without restricting freedom."
          }
        ],
        takeaways: [
          "Sunk Cost Fallacy: ignore past unrecoverable costs when deciding your next move.",
          "Defaults powerfully shape organ donation, retirement savings, and privacy settings.",
          "Present bias makes future rewards feel smaller than instant gratification."
        ],
        check: { q: "Continuing to watch a terrible movie strictly because you already paid for the ticket illustrates:", opts: ["Comparative advantage", "Sunk Cost Fallacy", "Inflation", "Elasticity"], ans: 1, exp: "The ticket money is gone either way; the rational choice compares remaining enjoyment vs. time." }
      }
    ]
  },
  {
    id: "music",
    name: "Music Theory & Audio",
    icon: "🎵",
    color: "#f43f5e",
    soft: "rgba(244, 63, 94, 0.16)",
    desc: "Notes, scales, chords, rhythm, harmonics, and sound synthesis with a live piano studio.",
    labLink: "piano",
    labLabel: "Open Piano Studio",
    lessons: [
      {
        id: "mus-pitch",
        title: "Pitch, Notes & Octaves",
        readTime: "4 min",
        level: "Foundations",
        intro: "Musical notes are simply sound waves vibrating at mathematically harmonious frequencies.",
        sections: [
          {
            heading: "The 12-Tone Chromatic Scale",
            text: "Western music repeats 12 pitches each octave: C, C#, D, D#, E, F, F#, G, G#, A, A#, B. Doubling any frequency raises it exactly ONE octave (A4 = 440 Hz, A5 = 880 Hz, A3 = 220 Hz). Each semitone multiplies frequency by the 12th root of 2 (≈ 1.0595)."
          }
        ],
        formula: "A4 (concert pitch) = 440 Hz\nf(n) = 440 × 2^(n / 12)   (n = semitones from A4)\nMiddle C (C4) ≈ 261.63 Hz   |   C5 ≈ 523.25 Hz",
        takeaways: [
          "Black keys represent sharps (#) and flats (b) — there is NO black key between E–F or B–C.",
          "Play live notes and inspect exact Hz frequencies inside the Piano Studio lab!",
          "Human hearing spans roughly 20 Hz to 20,000 Hz."
        ],
        check: { q: "If A4 vibrates at 440 Hz, what is the frequency of A5 (one octave higher)?", opts: ["452 Hz", "660 Hz", "880 Hz", "1,320 Hz"], ans: 2, exp: "Going up one octave always doubles frequency: 440 × 2 = 880 Hz." }
      },
      {
        id: "mus-scales",
        title: "Major, Minor & Pentatonic Scales",
        readTime: "4 min",
        level: "Core",
        intro: "A scale is a curated palette of notes defined by spacing — whole steps (W = 2 semitones) and half steps (H = 1 semitone).",
        sections: [
          {
            heading: "Mood From Intervals",
            text: "The bright Major scale follows the pattern W–W–H–W–W–W–H (C major uses all white keys: C D E F G A B). The reflective Natural Minor scale shifts to W–H–W–W–H–W–W. Remove the two half-step tension notes and you get the universally pleasing 5-note Pentatonic scale!"
          }
        ],
        formula: "Major:       W – W – H – W – W – W – H   (e.g. C D E F G A B)\nMinor:       W – H – W – W – H – W – W   (e.g. A B C D E F G)\nPentatonic:  C D E G A   (5 notes — nearly impossible to hit a bad note!)",
        takeaways: [
          "C Major and A Minor share the exact same white keys ('relative major/minor').",
          "Try highlighting Major, Minor, and Blues scales in the Piano Studio lab.",
          "Intervals give melodies tension and release."
        ],
        check: { q: "Which step pattern builds every Major scale?", opts: ["W-H-W-W-H-W-W", "W-W-H-W-W-W-H", "H-H-H-H-W-W", "W-W-W-W-W-W"], ans: 1, exp: "Two wholes, a half, three wholes, a half: W–W–H–W–W–W–H." }
      },
      {
        id: "mus-chords",
        title: "Chords & Pop Progressions",
        readTime: "5 min",
        level: "Core",
        intro: "Stack three notes spaced by thirds and you build a triad — the harmonic backbone of almost every song ever written.",
        sections: [
          {
            heading: "Major vs. Minor vs. 7th Chords",
            text: "A Major triad stacks intervals of +4 then +3 semitones (bright, happy — e.g. C–E–G). Flip to +3 then +4 for a Minor triad (warm, somber — e.g. C–Eb–G). Adding a fourth note creates lush Jazz/Lo-fi 7th chords like Cmaj7 (C–E–G–B)."
          }
        ],
        formula: "I – V – vi – IV  in C Major:   C  →  G  →  Am  →  F\n(Powering hundreds of classic rock, pop, and film songs!)",
        takeaways: [
          "Major = Root + 4 + 7 semitones. Minor = Root + 3 + 7 semitones.",
          "Moving between V (tension) and I (home) creates the classic satisfying cadence.",
          "Test chords instantly using the Piano Studio's Chord Buttons!"
        ],
        check: { q: "How many semitones sit between the root and third of a MINOR triad?", opts: ["2", "3", "4", "5"], ans: 1, exp: "Minor thirds span 3 semitones (major thirds span 4)." }
      },
      {
        id: "mus-rhythm",
        title: "Rhythm, Tempo & Time Signatures",
        readTime: "3 min",
        level: "Foundations",
        intro: "Melody gives music height; harmony gives it color; rhythm gives it pulse and movement.",
        sections: [
          {
            heading: "Reading Time Signatures",
            text: "BPM (beats per minute) controls tempo (60 BPM = 1 beat/sec; 120 BPM = 2 beats/sec). A 4/4 time signature means 4 quarter-note beats per measure — used in ~90% of modern music. Waltz music dances in 3/4 (ONE-two-three)."
          }
        ],
        takeaways: [
          "Subdivisions split beats into halves (eighth notes) or quarters (sixteenth notes).",
          "Syncopation accents unexpected off-beats, creating groove in funk and jazz.",
          "Silence (rests) shapes rhythm just as powerfully as sound."
        ],
        check: { q: "At 120 BPM, how long does a single beat last?", opts: ["0.25 s", "0.5 s", "1.0 s", "2.0 s"], ans: 1, exp: "120 beats per 60 seconds = 2 beats per second → 0.5 s per beat." }
      },
      {
        id: "mus-waves",
        title: "Sound Waves, Timbre & Harmonics",
        readTime: "4 min",
        level: "Applied",
        intro: "Why does middle C on a flute sound completely different from middle C on a guitar or trumpet?",
        sections: [
          {
            heading: "Overtones Paint Timbre",
            text: "A pure sine wave contains only its fundamental frequency. Real instruments vibrate simultaneously at integer multiples (2f, 3f, 4f…) called harmonics. The unique volume blend of those overtones — plus how fast the note attacks and decays — creates an instrument's unmistakable timbre!"
          }
        ],
        takeaways: [
          "Sine = smooth pure tone. Triangle = warm woody. Sawtooth = bright buzzy (all harmonics).",
          "Higher sound pressure amplitude makes audio louder (measured in decibels, dB).",
          "Fourier analysis breaks ANY complex sound into simple sine waves!"
        ],
        check: { q: "What lets your ear distinguish a violin from a trumpet playing the exact same pitch?", opts: ["Frequency", "Timbre (harmonic spectrum & envelope)", "Tempo", "Octave"], ans: 1, exp: "Different overtone balances and attack shapes create unique timbre." }
      }
    ]
  },
  {
    id: "languages",
    name: "World Languages",
    icon: "🌐",
    color: "#a855f7",
    soft: "rgba(168, 85, 247, 0.16)",
    desc: "Writing systems, language families, essential global phrases, syntax, and polyglot study hacks.",
    lessons: [
      {
        id: "lang-scripts",
        title: "Writing Systems of the World",
        readTime: "4 min",
        level: "Foundations",
        intro: "Humanity speaks over 7,000 languages — and records them using five ingenious styles of writing.",
        sections: [
          {
            heading: "Five Script Families",
            text: "Alphabets write consonants and vowels equally (Latin, Cyrillic, Greek, Hangul). Abjads write mainly consonants with optional vowel marks (Arabic, Hebrew). Abugidas attach vowel marks to consonant bases (Devanagari/Hindi, Thai). Syllabaries map one symbol per syllable (Japanese Hiragana/Katakana). Logographies encode meaning directly (Chinese Hanzi)."
          }
        ],
        takeaways: [
          "Korean Hangul (1443) was scientifically designed to mirror mouth and tongue shapes!",
          "Abjads and Abugidas pack compact text efficiently.",
          "Learning a new script often takes only a weekend of spaced repetition."
        ],
        check: { q: "Which Korean writing system was intentionally designed around vocal-tract shapes?", opts: ["Kanji", "Hangul", "Cyrillic", "Arabic"], ans: 1, exp: "King Sejong commissioned Hangul in the 15th century so anyone could read rapidly." }
      },
      {
        id: "lang-families",
        title: "How Languages Evolve & Relate",
        readTime: "4 min",
        level: "Core",
        intro: "Spanish, Hindi, English, Persian, and Russian all descend from a single ancient language spoken ~6,000 years ago: Proto-Indo-European!",
        sections: [
          {
            heading: "Cognates Reveal Family Trees",
            text: "Compare 'brother' (English), 'Bruder' (German), 'frère' (French), 'bhrātā' (Sanskrit), and 'brat' (Russian). As populations migrate, pronunciations shift systematically over centuries — spawning distinct dialects and eventually new languages."
          }
        ],
        takeaways: [
          "Major families: Indo-European, Sino-Tibetan, Afro-Asiatic, Niger-Congo, Austronesian.",
          "Loanwords preserve history (e.g., English borrowed 'algebra' from Arabic, 'sushi' from Japanese).",
          "Cognates give learners hundreds of free vocabulary words immediately."
        ],
        check: { q: "Words in related languages that share a common ancestor (like 'night', 'Nacht', 'noche') are called:", opts: ["Synonyms", "Cognates", "Acronyms", "Homophones"], ans: 1, exp: "Cognates reflect shared evolutionary origin." }
      },
      {
        id: "lang-phrases",
        title: "Essential Global Phrases Starter",
        readTime: "5 min",
        level: "Applied",
        intro: "Learning even a handful of polite phrases opens doors, warmth, and cultural respect anywhere on Earth.",
        sections: [
          {
            heading: "Hello • Thank You • Please Across 5 Languages",
            text: "Practicing aloud trains both ear and mouth muscles. Notice how pronunciation rhythm and politeness markers vary widely between Romance, East Asian, South Asian, and Semitic languages."
          }
        ],
        formula: "Spanish:   Hola  |  Gracias         |  Por favor\nFrench:    Bonjour  |  Merci        |  S'il vous plaît\nJapanese:  Konnichiwa (こんにちは)  |  Arigatou  |  Onegaishimasu\nHindi:     Namaste (नमस्ते)         |  Dhanyavaad |  Kripya\nArabic:    Marhaba (مرحبا)          |  Shukran   |  Min fadlik",
        takeaways: [
          "Greeting someone in their local language immediately lowers barriers.",
          "Pair phrases with gestures and tone — communication is >50% context!",
          "Try making custom flashcards for phrases you want to master."
        ],
        check: { q: "Which phrase means 'Thank you' in Japanese?", opts: ["Konnichiwa", "Arigatou", "Shukran", "Merci"], ans: 1, exp: "Arigatou (ありがとう) means thank you; Arigatou gozaimasu is polite." }
      },
      {
        id: "lang-syntax",
        title: "Grammar & Word Order Patterns",
        readTime: "4 min",
        level: "Core",
        intro: "Not every language puts Subject–Verb–Object in English order — roughly half the world puts the verb at the very END!",
        sections: [
          {
            heading: "SVO vs. SOV",
            text: "English, Spanish, and Mandarin use SVO ('The cat eats fish'). Japanese, Hindi, Korean, and Turkish use SOV ('The cat fish eats'). Some languages like Arabic and Irish use VSO ('Eats the cat fish')."
          }
        ],
        takeaways: [
          "Case-marked languages (Russian, German, Latin) allow flexible word order.",
          "Tone changes word meaning in tonal languages like Mandarin (4 tones) and Vietnamese (6 tones).",
          "Syntax rules feel natural faster through real sentences than abstract charts."
        ],
        check: { q: "Which word order do Japanese and Hindi primarily use?", opts: ["SVO (Subject-Verb-Object)", "SOV (Subject-Object-Verb)", "VSO (Verb-Subject-Object)", "OVS"], ans: 1, exp: "Both place the main verb at the end of clauses (SOV)." }
      },
      {
        id: "lang-learning",
        title: "The Science of Polyglot Learning",
        readTime: "4 min",
        level: "Applied",
        intro: "You don't need to live abroad or spend hours memorizing grammar tables to become conversational fast.",
        sections: [
          {
            heading: "Comprehensible Input + Output",
            text: "Start with the highest-frequency 1,000 words — they cover ~80% of everyday conversation! Listen and read material you understand ~75–85% of (comprehensible input), speak early even with tiny mistakes, and review vocabulary via spaced repetition."
          }
        ],
        takeaways: [
          "15 focused minutes EVERY day beats a 2-hour weekend cram every time.",
          "Shadowing (repeating native audio out loud) dramatically improves accent and rhythm.",
          "Mistakes aren't failures — they are live calibration signals for your brain."
        ],
        check: { q: "Roughly what share of everyday conversation is covered by the top ~1,000 words?", opts: ["15%", "35%", "80%", "100%"], ans: 2, exp: "Language follows a steep Zipf distribution — core vocabulary does massive heavy lifting." }
      }
    ]
  }
);

window.ATLAS_QUIZZES.push(
  // Economics (10)
  { id: "qe1", subject: "economics", diff: "easy", q: "When quantity demanded exceeds quantity supplied at a given price, there is a:", opts: ["Surplus", "Shortage", "Monopoly", "Tariff"], ans: 1, exp: "Too many buyers chase too few goods, creating a shortage." },
  { id: "qe2", subject: "economics", diff: "easy", q: "What does GDP measure?", opts: ["Total national debt", "Total value of final goods & services produced in a year", "Average stock price", "Total cash printed"], ans: 1, exp: "GDP = C + I + G + (X − M) measures total domestic economic output." },
  { id: "qe3", subject: "economics", diff: "easy", q: "The value of the next-best alternative you give up when choosing is called:", opts: ["Inflation", "Opportunity cost", "Interest", "Elasticity"], ans: 1, exp: "Every choice carries a hidden trade-off: the best forgone option." },
  { id: "qe4", subject: "economics", diff: "medium", q: "Central banks typically fight high inflation by:", opts: ["Lowering interest rates", "Raising interest rates", "Printing extra cash", "Eliminating banks"], ans: 1, exp: "Higher rates make borrowing pricier, cooling spending and price growth." },
  { id: "qe5", subject: "economics", diff: "medium", q: "In behavioral economics, 'loss aversion' means losing $50 feels:", opts: ["Half as strong as gaining $50", "Roughly twice as painful as gaining $50 feels good", "Identical to gaining $50", "Good for long-term wealth"], ans: 1, exp: "Kahneman & Tversky showed human psychology weights losses ~2× more than gains." },
  { id: "qe6", subject: "economics", diff: "medium", q: "If demand for insulin barely changes even when its price rises, demand is:", opts: ["Elastic", "Inelastic", "Negative", "Surplus"], ans: 1, exp: "Life-saving essentials have highly inelastic demand." },
  { id: "qe7", subject: "economics", diff: "medium", q: "What causes nominal wages to buy less food next year than this year?", opts: ["Deflation", "Inflation", "Specialization", "Surplus"], ans: 1, exp: "Inflation reduces the purchasing power of each currency unit." },
  { id: "qe8", subject: "economics", diff: "hard", q: "Who pioneered the theory of Comparative Advantage in international trade?", opts: ["Adam Smith", "David Ricardo", "John Maynard Keynes", "Milton Friedman"], ans: 1, exp: "Ricardo showed trade benefits both nations even if one is more productive in everything." },
  { id: "qe9", subject: "economics", diff: "hard", q: "In a Prisoner's Dilemma, mutual betrayal is usually a:", opts: ["Pareto optimum", "Nash equilibrium", "Monopoly", "Free lunch"], ans: 1, exp: "Neither prisoner improves their outcome by switching alone, even though mutual cooperation beats it." },
  { id: "qe10", subject: "economics", diff: "hard", q: "Paying to finish a broken project solely because you already invested heavily in it is:", opts: ["Marginal utility", "Sunk Cost Fallacy", "Moral hazard", "Arbitrage"], ans: 1, exp: "Past unrecoverable costs should not drive future decisions." },

  // Music Theory (10)
  { id: "qmu1", subject: "music", diff: "easy", q: "How many distinct pitch classes exist in one Western chromatic octave?", opts: ["7", "8", "12", "16"], ans: 2, exp: "Seven natural notes plus five sharps/flats = 12 semitones." },
  { id: "qmu2", subject: "music", diff: "easy", q: "What is the frequency of A5 if A4 is 440 Hz?", opts: ["480 Hz", "660 Hz", "880 Hz", "1,760 Hz"], ans: 2, exp: "Every octave doubles frequency: 440 × 2 = 880 Hz." },
  { id: "qmu3", subject: "music", diff: "easy", q: "Which three notes form a C Major triad?", opts: ["C – Eb – G", "C – E – G", "C – F – A", "C – D – G"], ans: 1, exp: "Root (C), major 3rd (E, +4 semitones), perfect 5th (G, +7 semitones)." },
  { id: "qmu4", subject: "music", diff: "medium", q: "Which step pattern creates a Major scale?", opts: ["W-H-W-W-H-W-W", "W-W-H-W-W-W-H", "W-W-W-H-W-H", "H-W-H-W-H-W"], ans: 1, exp: "C major white keys follow Whole–Whole–Half–Whole–Whole–Whole–Half." },
  { id: "qmu5", subject: "music", diff: "medium", q: "Which two pairs of white keys on a piano have NO black key between them?", opts: ["C–D and G–A", "E–F and B–C", "D–E and A–B", "F–G and C–D"], ans: 1, exp: "E–F and B–C are already natural half-steps." },
  { id: "qmu6", subject: "music", diff: "medium", q: "What is the famous four-chord pop progression in C Major (I–V–vi–IV)?", opts: ["C – F – G – Am", "C – G – Am – F", "C – Dm – Em – G", "Am – G – F – C"], ans: 1, exp: "I=C, V=G, vi=Am, IV=F." },
  { id: "qmu7", subject: "music", diff: "medium", q: "At 60 BPM, how many seconds separate consecutive beats?", opts: ["0.5 s", "1.0 s", "1.5 s", "2.0 s"], ans: 1, exp: "60 beats per 60 seconds = 1 beat every second." },
  { id: "qmu8", subject: "music", diff: "hard", q: "Which waveform contains ONLY the fundamental frequency with zero overtones?", opts: ["Sawtooth", "Square", "Sine wave", "Triangle"], ans: 2, exp: "A pure sine wave is mathematically a single frequency component." },
  { id: "qmu9", subject: "music", diff: "hard", q: "Which Minor scale is the 'relative minor' of C Major (same white keys)?", opts: ["C Minor", "D Minor", "A Minor", "E Minor"], ans: 2, exp: "Starting on the 6th degree of C Major gives A natural minor." },
  { id: "qmu10", subject: "music", diff: "hard", q: "Adding a major 7th (B) on top of a C Major triad builds:", opts: ["C7", "Cmaj7", "Cdim", "Csus4"], ans: 1, exp: "C–E–G–B is a lush C major seventh (Cmaj7) chord." },

  // World Languages (10)
  { id: "ql1", subject: "languages", diff: "easy", q: "What is 'Thank you' in Spanish?", opts: ["Hola", "Merci", "Gracias", "Shukran"], ans: 2, exp: "'Gracias' means thank you in Spanish." },
  { id: "ql2", subject: "languages", diff: "easy", q: "Roughly how many living languages are spoken worldwide?", opts: ["~120", "~800", "~7,000", "~100,000"], ans: 2, exp: "Linguists catalog over 7,100 living human languages." },
  { id: "ql3", subject: "languages", diff: "easy", q: "What does 'Namaste' commonly express in Hindi?", opts: ["Goodbye only", "Respectful greeting / hello", "Excuse me", "How much?"], ans: 1, exp: "Namaste is a warm, respectful greeting meaning 'I bow to you'." },
  { id: "ql4", subject: "languages", diff: "medium", q: "Which writing system category is Arabic (primarily consonants with optional vowels)?", opts: ["Alphabet", "Abjad", "Logography", "Syllabary"], ans: 1, exp: "Arabic and Hebrew are classic abjads." },
  { id: "ql5", subject: "languages", diff: "medium", q: "English, Hindi, Spanish, and Russian all belong to which giant family?", opts: ["Sino-Tibetan", "Indo-European", "Afro-Asiatic", "Uralic"], ans: 1, exp: "They share ancient Proto-Indo-European ancestry." },
  { id: "ql6", subject: "languages", diff: "medium", q: "What is the dominant word order in Japanese, Korean, and Hindi?", opts: ["SVO", "SOV", "VSO", "OSV"], ans: 1, exp: "Subject–Object–Verb puts the verb at the end of sentences." },
  { id: "ql7", subject: "languages", diff: "medium", q: "Words like 'mother' (EN), 'Mutter' (DE), and 'mère' (FR) are called:", opts: ["Palindromes", "Cognates", "Loanwords", "Prefixes"], ans: 1, exp: "Cognates share a common historical root word." },
  { id: "ql8", subject: "languages", diff: "hard", q: "In tonal languages like Mandarin, changing pitch contour changes a word's:", opts: ["Tense", "Core lexical meaning", "Politeness only", "Part of speech"], ans: 1, exp: "For example, 'ma' means mother, hemp, horse, or scold depending on tone!" },
  { id: "ql9", subject: "languages", diff: "hard", q: "Which technique builds natural speaking accent by echoing native audio in real time?", opts: ["Shadowing", "Skimming", "Diagramming", "Translation drill"], ans: 0, exp: "Shadowing trains muscle memory, rhythm, and intonation simultaneously." },
  { id: "ql10", subject: "languages", diff: "hard", q: "Which script style assigns one character per consonant-plus-inherent-vowel (like Devanagari)?", opts: ["Abjad", "Abugida", "Alphabet", "Ideogram"], ans: 1, exp: "Devanagari, Thai, and Ethiopic are abugidas." }
);

window.ATLAS_FLASHCARDS.push(
  // Economics
  { id: "ec1", subject: "economics", q: "What defines market equilibrium?", a: "The price where quantity supplied equals quantity demanded (no shortage or surplus)." },
  { id: "ec2", subject: "economics", q: "Write the expenditure formula for GDP.", a: "GDP = C + I + G + (X − M) (Consumption + Investment + Gov + Net Exports)." },
  { id: "ec3", subject: "economics", q: "What is Opportunity Cost?", a: "The value of the next-best alternative forgone whenever you make a choice." },
  { id: "ec4", subject: "economics", q: "What is a Nash Equilibrium?", a: "A strategy profile where no player can improve their payoff by changing strategy unilaterally." },
  { id: "ec5", subject: "economics", q: "What is Loss Aversion?", a: "Psychological bias where losses hurt roughly 2× as intensely as equivalent gains feel good." },
  { id: "ec6", subject: "economics", q: "Compare absolute vs. comparative advantage.", a: "Absolute = producing more with fewer inputs. Comparative = producing at lower opportunity cost." },

  // Music Theory
  { id: "mu1", subject: "music", q: "How does frequency change across one octave?", a: "It doubles (up) or halves (down). Example: A4 = 440 Hz → A5 = 880 Hz." },
  { id: "mu2", subject: "music", q: "What is the Major scale step pattern?", a: "W – W – H – W – W – W – H (Whole, Whole, Half, Whole, Whole, Whole, Half)." },
  { id: "mu3", subject: "music", q: "How do you construct a Major vs. Minor triad?", a: "Major = root + 4 + 7 semitones. Minor = root + 3 + 7 semitones." },
  { id: "mu4", subject: "music", q: "Name the notes in the classic I–V–vi–IV progression in C.", a: "C Major → G Major → A Minor → F Major." },
  { id: "mu5", subject: "music", q: "What creates an instrument's unique timbre?", a: "The relative strengths of its harmonic overtones plus its attack/decay envelope." },
  { id: "mu6", subject: "music", q: "Which 5 notes make the C Major Pentatonic scale?", a: "C – D – E – G – A (drops the 4th and 7th tension tones)." },

  // World Languages
  { id: "lg1", subject: "languages", q: "Compare Alphabet, Abjad, and Abugida.", a: "Alphabet: equal vowels & consonants. Abjad: mainly consonants (Arabic). Abugida: vowel diacritics on consonants (Devanagari)." },
  { id: "lg2", subject: "languages", q: "What are cognates?", a: "Words in different languages descended from a shared ancestor (e.g., brother / Bruder / bhrātā)." },
  { id: "lg3", subject: "languages", q: "Say 'Thank you' in Spanish, French, Japanese, Hindi & Arabic.", a: "Gracias (ES) • Merci (FR) • Arigatou (JP) • Dhanyavaad (HI) • Shukran (AR)." },
  { id: "lg4", subject: "languages", q: "Difference between SVO and SOV word order?", a: "SVO puts the verb middle (English: I eat rice). SOV puts the verb last (Japanese/Hindi: I rice eat)." },
  { id: "lg5", subject: "languages", q: "What is the Pareto rule for early vocabulary?", a: "The top ~1,000 high-frequency words unlock roughly 80% of everyday conversation." },
  { id: "lg6", subject: "languages", q: "What is Korean Hangul famous for?", a: "Its consonant letters scientifically mirror the mouth and tongue shapes used to pronounce them." }
);

window.ATLAS_FORMULAS.push(
  { cat: "Economics", title: "Gross Domestic Product", expr: "GDP = C + I + G + (X − M)", note: "Expenditure approach" },
  { cat: "Economics", title: "Real Interest Rate", expr: "r_real ≈ r_nominal − inflation", note: "Fisher approximation" },
  { cat: "Economics", title: "Price Elasticity of Demand", expr: "E = (%ΔQ) / (%ΔP)", note: "|E| > 1 elastic, < 1 inelastic" },
  { cat: "Music Theory", title: "Equal Temperament Pitch", expr: "f(n) = 440 × 2^(n/12) Hz", note: "n semitones relative to A4" },
  { cat: "Music Theory", title: "Octave Ratio", expr: "Octave = 2:1  |  Fifth ≈ 3:2", note: "Pure acoustic harmony ratios" },
  { cat: "Music Theory", title: "Beat Duration", expr: "seconds/beat = 60 / BPM", note: "120 BPM → 0.5 s per beat" }
);

window.ATLAS_GLOSSARY.push(
  { term: "Abjad", cat: "Languages", def: "A writing system that primarily records consonants while vowels are omitted or optional (e.g., Arabic, Hebrew)." },
  { term: "Abugida", cat: "Languages", def: "A script where each consonant carries an inherent vowel modified by attached marks (e.g., Devanagari, Thai)." },
  { term: "Cadence", cat: "Music", def: "A sequence of chords that brings a musical phrase to a sense of tension or resolution (e.g., V → I)." },
  { term: "Cognate", cat: "Languages", def: "Words in related languages sharing a common historical ancestor word." },
  { term: "Comparative Advantage", cat: "Economics", def: "Ability to produce a good at a lower opportunity cost than another party, driving mutually beneficial trade." },
  { term: "Elasticity", cat: "Economics", def: "Responsiveness of quantity demanded or supplied to a change in price." },
  { term: "GDP", cat: "Economics", def: "Total market value of all final goods and services produced within a country during a year." },
  { term: "Harmonics", cat: "Music", def: "Integer-multiple overtone frequencies vibrating above a note's fundamental pitch." },
  { term: "Loss Aversion", cat: "Economics", def: "Behavioral tendency to feel the pain of a loss roughly twice as strongly as the joy of an equal gain." },
  { term: "Nash Equilibrium", cat: "Economics", def: "A stable strategic state where no player can gain by changing their own move alone." },
  { term: "Pentatonic Scale", cat: "Music", def: "A five-note musical scale widely used across world folk, rock, pop, and blues traditions." },
  { term: "Timbre", cat: "Music", def: "The distinctive 'tone color' of a voice or instrument shaped by its overtones and envelope." }
);
