/* ==========================================================================
   Granthika — Hybrid Real-Time PostgreSQL (Supabase) + Offline Fallback Store
   Preserves synchronous read API (getState, subscribe, getSession, etc.)
   while syncing live via Supabase Auth, RPCs, and postgres_changes.
   ========================================================================== */
(function (global) {
  "use strict";

  const STORE_KEY = "granthika_store_v1";
  const SESSION_KEY = "granthika_session_v1";
  const THEME_KEY = "granthika_theme_v1";
  const STORE_VERSION = 1;

  function daysAgoISO(days) {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d.toISOString().slice(0, 10);
  }

  function createSeedBooks() {
    const raw = [
      // ---------------- CSE (16 books) ----------------
      {
        id: "bk-001",
        title: "Database System Concepts",
        author: "Abraham Silberschatz, Henry F. Korth, S. Sudarshan",
        department: "CSE",
        subject: "DBMS",
        level: "Core",
        tags: ["dbms", "sql", "normalization", "transactions", "exam prep", "jntuk", "relational"],
        description: "Standard textbook covering ER modeling, relational algebra, SQL, normalization, indexing, concurrency control, and recovery.",
        rack: "3",
        shelf: "S2",
        totalCopies: 12,
        availableCopies: 5,
        dateAdded: daysAgoISO(90),
        borrowCount: 84
      },
      {
        id: "bk-002",
        title: "Fundamentals of Database Systems",
        author: "Ramez Elmasri, Shamkant B. Navathe",
        department: "CSE",
        subject: "DBMS",
        level: "Reference",
        tags: ["dbms", "sql", "er diagram", "b+ tree", "exam prep", "jntuk"],
        description: "Comprehensive reference for relational database design, functional dependencies, query optimization, and transaction processing.",
        rack: "3",
        shelf: "S2",
        totalCopies: 8,
        availableCopies: 3,
        dateAdded: daysAgoISO(110),
        borrowCount: 62
      },
      {
        id: "bk-003",
        title: "Database Management Systems (Exam Focus)",
        author: "Raghu Ramakrishnan, Johannes Gehrke",
        department: "CSE",
        subject: "DBMS",
        level: "Intermediate",
        tags: ["dbms", "exam prep", "indexing", "acid", "sql"],
        description: "Clear worked examples of SQL queries, B+ trees, hashing, and serializability suited for rapid semester exam revision.",
        rack: "3",
        shelf: "S3",
        totalCopies: 6,
        availableCopies: 0,
        dateAdded: daysAgoISO(75),
        borrowCount: 79
      },
      {
        id: "bk-004",
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest",
        department: "CSE",
        subject: "Algorithms",
        level: "Reference",
        tags: ["algorithms", "dsa", "dynamic programming", "graphs", "clrs", "gate"],
        description: "Rigorous coverage of sorting, amortized analysis, graph algorithms, greedy methods, and NP-completeness.",
        rack: "4-A",
        shelf: "S1",
        totalCopies: 10,
        availableCopies: 4,
        dateAdded: daysAgoISO(120),
        borrowCount: 91
      },
      {
        id: "bk-005",
        title: "Data Structures and Algorithm Analysis in C",
        author: "Mark Allen Weiss",
        department: "CSE",
        subject: "Data Structures",
        level: "Core",
        tags: ["dsa", "trees", "graphs", "c", "jntuk", "beginners"],
        description: "Practical introduction to linked lists, stacks, queues, AVL trees, heaps, and graph traversal in C.",
        rack: "4-A",
        shelf: "S2",
        totalCopies: 14,
        availableCopies: 6,
        dateAdded: daysAgoISO(95),
        borrowCount: 73
      },
      {
        id: "bk-006",
        title: "Operating System Concepts",
        author: "Abraham Silberschatz, Peter B. Galvin, Greg Gagne",
        department: "CSE",
        subject: "Operating Systems",
        level: "Core",
        tags: ["os", "scheduling", "deadlocks", "virtual memory", "jntuk", "gate"],
        description: "Core operating systems guide covering process synchronization, CPU scheduling, paging, and file systems.",
        rack: "4-A",
        shelf: "S3",
        totalCopies: 11,
        availableCopies: 2,
        dateAdded: daysAgoISO(100),
        borrowCount: 88
      },
      {
        id: "bk-007",
        title: "Computer Networks",
        author: "Andrew S. Tanenbaum, David J. Wetherall",
        department: "CSE",
        subject: "Computer Networks",
        level: "Core",
        tags: ["cn", "tcp ip", "routing", "osi", "jntuk"],
        description: "Layer-by-layer treatment of physical, data link, network, transport, and application protocols.",
        rack: "4-B",
        shelf: "S1",
        totalCopies: 9,
        availableCopies: 4,
        dateAdded: daysAgoISO(85),
        borrowCount: 64
      },
      {
        id: "bk-008",
        title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow",
        author: "Aurelien Geron",
        department: "CSE",
        subject: "Machine Learning",
        level: "Intermediate",
        tags: ["machine learning", "ml", "ai", "python", "neural networks", "deep learning"],
        description: "End-to-end applied machine learning and deep neural networks using scikit-learn and TensorFlow.",
        rack: "3",
        shelf: "S1",
        totalCopies: 6,
        availableCopies: 0,
        dateAdded: daysAgoISO(6),
        borrowCount: 95
      },
      {
        id: "bk-009",
        title: "Pattern Recognition and Machine Learning",
        author: "Christopher M. Bishop",
        department: "CSE",
        subject: "Machine Learning",
        level: "Advanced",
        tags: ["machine learning", "ml", "ai", "bayesian", "probability"],
        description: "Foundational statistical and probabilistic view of classification, regression, graphical models, and EM.",
        rack: "3",
        shelf: "S1",
        totalCopies: 5,
        availableCopies: 2,
        dateAdded: daysAgoISO(60),
        borrowCount: 41
      },
      {
        id: "bk-010",
        title: "Artificial Intelligence: A Modern Approach",
        author: "Stuart Russell, Peter Norvig",
        department: "CSE",
        subject: "Artificial Intelligence",
        level: "Core",
        tags: ["ai", "search", "logic", "planning", "jntuk", "cse ai ml"],
        description: "Definitive AI textbook on informed search, constraint satisfaction, knowledge representation, and reinforcement learning.",
        rack: "3",
        shelf: "S1",
        totalCopies: 9,
        availableCopies: 3,
        dateAdded: daysAgoISO(70),
        borrowCount: 67
      },
      {
        id: "bk-011",
        title: "Python Crash Course",
        author: "Eric Matthes",
        department: "CSE",
        subject: "Python Programming",
        level: "Beginner",
        tags: ["python", "beginners", "coding", "intro", "projects"],
        description: "Fast-paced hands-on guide to Python fundamentals, functions, classes, and practical starter projects.",
        rack: "4-B",
        shelf: "S2",
        totalCopies: 10,
        availableCopies: 7,
        dateAdded: daysAgoISO(4),
        borrowCount: 53
      },
      {
        id: "bk-012",
        title: "Automate the Boring Stuff with Python",
        author: "Al Sweigart",
        department: "CSE",
        subject: "Python Programming",
        level: "Beginner",
        tags: ["python", "beginners", "scripting", "automation"],
        description: "Beginner-friendly Python programming focusing on files, regex, spreadsheets, and everyday automation tasks.",
        rack: "4-B",
        shelf: "S2",
        totalCopies: 7,
        availableCopies: 4,
        dateAdded: daysAgoISO(40),
        borrowCount: 47
      },
      {
        id: "bk-013",
        title: "Compilers: Principles, Techniques, and Tools",
        author: "Alfred V. Aho, Monica S. Lam, Ravi Sethi, Jeffrey D. Ullman",
        department: "CSE",
        subject: "Compiler Design",
        level: "Core",
        tags: ["compilers", "parsing", "ll lr", "lexical analysis", "jntuk"],
        description: "The classic Dragon Book covering lexical analysis, syntax-directed translation, type checking, and code generation.",
        rack: "4-A",
        shelf: "S4",
        totalCopies: 8,
        availableCopies: 5,
        dateAdded: daysAgoISO(130),
        borrowCount: 38
      },
      {
        id: "bk-014",
        title: "Software Engineering: A Practitioner's Approach",
        author: "Roger S. Pressman, Bruce R. Maxim",
        department: "CSE",
        subject: "Software Engineering",
        level: "Core",
        tags: ["software engineering", "sdlc", "agile", "testing", "jntuk"],
        description: "Agile process models, requirements engineering, architectural design, and software testing strategies.",
        rack: "4-B",
        shelf: "S3",
        totalCopies: 10,
        availableCopies: 6,
        dateAdded: daysAgoISO(90),
        borrowCount: 49
      },
      {
        id: "bk-015",
        title: "Computer Organization and Architecture",
        author: "William Stallings",
        department: "CSE",
        subject: "Computer Architecture",
        level: "Core",
        tags: ["coa", "pipelining", "cache", "assembly", "jntuk"],
        description: "Detailed coverage of processor organization, instruction pipelining, cache memory, and I/O architecture.",
        rack: "4-A",
        shelf: "S4",
        totalCopies: 9,
        availableCopies: 3,
        dateAdded: daysAgoISO(80),
        borrowCount: 44
      },
      {
        id: "bk-016",
        title: "Deep Learning Illustrated",
        author: "Jon Krohn, Grant Beyleveld, Aglae Bassens",
        department: "CSE",
        subject: "Deep Learning",
        level: "Intermediate",
        tags: ["deep learning", "cnn", "rnn", "transformers", "ai", "ml"],
        description: "Visual intuition and PyTorch/Keras walkthroughs of convolutional nets, sequence models, and generative architectures.",
        rack: "3",
        shelf: "S4",
        totalCopies: 4,
        availableCopies: 4,
        dateAdded: daysAgoISO(2),
        borrowCount: 19
      },

      // ---------------- ECE (11 books) ----------------
      {
        id: "bk-017",
        title: "Microelectronic Circuits",
        author: "Adel S. Sedra, Kenneth C. Smith",
        department: "ECE",
        subject: "Analog Circuits",
        level: "Core",
        tags: ["analog", "mosfet", "bjt", "opamp", "ece", "jntuk"],
        description: "Industry-standard text on diode circuits, MOSFETs, BJTs, differential amplifiers, and frequency response.",
        rack: "2",
        shelf: "S1",
        totalCopies: 12,
        availableCopies: 5,
        dateAdded: daysAgoISO(100),
        borrowCount: 71
      },
      {
        id: "bk-018",
        title: "Signals and Systems",
        author: "Alan V. Oppenheim, Alan S. Willsky",
        department: "ECE",
        subject: "Signals and Systems",
        level: "Core",
        tags: ["signals", "fourier", "laplace", "z transform", "ece", "jntuk", "gate"],
        description: "Continuous and discrete-time LTI systems, Fourier analysis, Laplace transforms, and sampling theory.",
        rack: "2",
        shelf: "S2",
        totalCopies: 10,
        availableCopies: 0,
        dateAdded: daysAgoISO(95),
        borrowCount: 76
      },
      {
        id: "bk-019",
        title: "Digital Design",
        author: "M. Morris Mano, Michael D. Ciletti",
        department: "ECE",
        subject: "Digital Logic",
        level: "Core",
        tags: ["digital", "verilog", "kmap", "flip flops", "ece", "cse", "jntuk"],
        description: "Boolean algebra, combinational and sequential logic design, FSMs, and introductory Verilog HDL.",
        rack: "2",
        shelf: "S1",
        totalCopies: 15,
        availableCopies: 8,
        dateAdded: daysAgoISO(115),
        borrowCount: 68
      },
      {
        id: "bk-020",
        title: "Modern Digital and Analog Communication Systems",
        author: "B. P. Lathi, Zhi Ding",
        department: "ECE",
        subject: "Communication Systems",
        level: "Core",
        tags: ["communication", "am fm", "pcm", "modulation", "ece", "jntuk"],
        description: "Clear engineering treatment of amplitude/angle modulation, random processes, PCM, and digital modulation.",
        rack: "2",
        shelf: "S3",
        totalCopies: 8,
        availableCopies: 3,
        dateAdded: daysAgoISO(88),
        borrowCount: 51
      },
      {
        id: "bk-021",
        title: "CMOS VLSI Design: A Circuits and Systems Perspective",
        author: "Neil H. E. Weste, David Money Harris",
        department: "ECE",
        subject: "VLSI Design",
        level: "Advanced",
        tags: ["vlsi", "cmos", "rtl", "timing", "ece", "jntuk"],
        description: "Transistor sizing, logical effort, datapath subsystems, memory arrays, and physical verification.",
        rack: "2",
        shelf: "S4",
        totalCopies: 7,
        availableCopies: 2,
        dateAdded: daysAgoISO(62),
        borrowCount: 43
      },
      {
        id: "bk-022",
        title: "Digital Signal Processing: Principles, Algorithms, and Applications",
        author: "John G. Proakis, Dimitris G. Manolakis",
        department: "ECE",
        subject: "DSP",
        level: "Core",
        tags: ["dsp", "fft", "fir", "iir", "filters", "ece", "jntuk"],
        description: "DFT, FFT algorithms, IIR/FIR digital filter design, and multirate signal processing.",
        rack: "2",
        shelf: "S2",
        totalCopies: 9,
        availableCopies: 4,
        dateAdded: daysAgoISO(78),
        borrowCount: 54
      },
      {
        id: "bk-023",
        title: "The 8051 Microcontroller and Embedded Systems",
        author: "Muhammad Ali Mazidi, Janice Gillispie Mazidi",
        department: "ECE",
        subject: "Embedded Systems",
        level: "Core",
        tags: ["8051", "microcontroller", "embedded", "assembly", "ece", "jntuk"],
        description: "Step-by-step architecture, assembly/C programming, timers, interrupts, and hardware interfacing.",
        rack: "2",
        shelf: "S3",
        totalCopies: 10,
        availableCopies: 5,
        dateAdded: daysAgoISO(90),
        borrowCount: 59
      },
      {
        id: "bk-024",
        title: "Principles of Electromagnetics",
        author: "Matthew N. O. Sadiku",
        department: "ECE",
        subject: "Electromagnetics",
        level: "Core",
        tags: ["emf", "maxwell", "waveguides", "transmission lines", "ece", "jntuk"],
        description: "Vector calculus, electrostatics, magnetostatics, Maxwell equations, and transmission line theory.",
        rack: "2",
        shelf: "S4",
        totalCopies: 8,
        availableCopies: 4,
        dateAdded: daysAgoISO(105),
        borrowCount: 36
      },
      {
        id: "bk-025",
        title: "Integrated Electronics",
        author: "Jacob Millman, Christos C. Halkias",
        department: "ECE",
        subject: "Electronic Devices",
        level: "Reference",
        tags: ["edc", "semiconductors", "bjt", "amplifiers", "ece", "jntuk"],
        description: "Classic foundational treatment of semiconductor physics, junction diodes, amplifiers, and feedback.",
        rack: "2",
        shelf: "S1",
        totalCopies: 9,
        availableCopies: 6,
        dateAdded: daysAgoISO(140),
        borrowCount: 42
      },
      {
        id: "bk-026",
        title: "Embedded Systems Architecture with ARM Cortex-M",
        author: "Daniele Lacamera",
        department: "ECE",
        subject: "Embedded Systems",
        level: "Intermediate",
        tags: ["arm", "rtos", "firmware", "embedded", "iot"],
        description: "Modern bare-metal and RTOS firmware design for ARM Cortex-M microcontrollers.",
        rack: "2",
        shelf: "S4",
        totalCopies: 4,
        availableCopies: 4,
        dateAdded: daysAgoISO(3),
        borrowCount: 14
      },
      {
        id: "bk-027",
        title: "Antennas and Wave Propagation",
        author: "K. D. Prasad",
        department: "ECE",
        subject: "Antennas",
        level: "Core",
        tags: ["antennas", "radiation", "uhf", "wave propagation", "ece", "jntuk"],
        description: "Antenna arrays, radiation patterns, dipole design, and ground/ionospheric propagation.",
        rack: "2",
        shelf: "S4",
        totalCopies: 6,
        availableCopies: 3,
        dateAdded: daysAgoISO(82),
        borrowCount: 28
      },

      // ---------------- EEE (10 books) ----------------
      {
        id: "bk-028",
        title: "Power System Analysis",
        author: "Hadi Saadat",
        department: "EEE",
        subject: "Power Systems",
        level: "Core",
        tags: ["power systems", "load flow", "fault analysis", "stability", "eee", "jntuk"],
        description: "Load flow studies, symmetrical components, fault analysis, economic dispatch, and transient stability.",
        rack: "1",
        shelf: "S1",
        totalCopies: 10,
        availableCopies: 4,
        dateAdded: daysAgoISO(98),
        borrowCount: 61
      },
      {
        id: "bk-029",
        title: "Control Systems Engineering",
        author: "I. J. Nagrath, M. Gopal",
        department: "EEE",
        subject: "Control Systems",
        level: "Core",
        tags: ["control systems", "bode", "nyquist", "root locus", "eee", "ece", "jntuk"],
        description: "Transfer functions, time-domain response, Routh stability, root locus, Bode/Nyquist plots, and state space.",
        rack: "1",
        shelf: "S2",
        totalCopies: 12,
        availableCopies: 5,
        dateAdded: daysAgoISO(112),
        borrowCount: 74
      },
      {
        id: "bk-030",
        title: "Electric Machinery",
        author: "A. E. Fitzgerald, Charles Kingsley, Stephen D. Umans",
        department: "EEE",
        subject: "Electrical Machines",
        level: "Core",
        tags: ["transformers", "induction motor", "synchronous", "dc machines", "eee", "jntuk"],
        description: "Magnetic circuits, transformers, synchronous generators, and polyphase induction machine dynamics.",
        rack: "1",
        shelf: "S1",
        totalCopies: 9,
        availableCopies: 3,
        dateAdded: daysAgoISO(104),
        borrowCount: 55
      },
      {
        id: "bk-031",
        title: "Power Electronics: Circuits, Devices and Applications",
        author: "Muhammad H. Rashid",
        department: "EEE",
        subject: "Power Electronics",
        level: "Core",
        tags: ["power electronics", "inverters", "choppers", "thyristors", "eee", "jntuk"],
        description: "Controlled rectifiers, DC-DC converters, PWM inverters, and resonant switching circuits.",
        rack: "1",
        shelf: "S3",
        totalCopies: 8,
        availableCopies: 0,
        dateAdded: daysAgoISO(76),
        borrowCount: 69
      },
      {
        id: "bk-032",
        title: "Engineering Circuit Analysis",
        author: "William H. Hayt, Jack E. Kemmerly, Steven M. Durbin",
        department: "EEE",
        subject: "Network Theory",
        level: "Beginner",
        tags: ["circuits", "kvl", "kcl", "thevenin", "ac analysis", "eee", "ece"],
        description: "Foundational DC and AC circuit theorems, nodal/mesh analysis, resonance, and two-port networks.",
        rack: "1",
        shelf: "S2",
        totalCopies: 14,
        availableCopies: 7,
        dateAdded: daysAgoISO(130),
        borrowCount: 58
      },
      {
        id: "bk-033",
        title: "Electrical Power Systems",
        author: "C. L. Wadhwa",
        department: "EEE",
        subject: "Power Systems",
        level: "Reference",
        tags: ["transmission", "distribution", "cables", "substations", "eee", "jntuk"],
        description: "Transmission line parameters, corona, sag-tension calculations, and underground distribution.",
        rack: "1",
        shelf: "S1",
        totalCopies: 7,
        availableCopies: 4,
        dateAdded: daysAgoISO(90),
        borrowCount: 37
      },
      {
        id: "bk-034",
        title: "Electrical and Electronic Measurements and Instrumentation",
        author: "A. K. Sawhney",
        department: "EEE",
        subject: "Measurements",
        level: "Core",
        tags: ["bridges", "wattmeter", "transducers", "cro", "eee", "jntuk"],
        description: "AC/DC bridges, instrument transformers, energy meters, oscilloscopes, and electronic transducers.",
        rack: "1",
        shelf: "S3",
        totalCopies: 9,
        availableCopies: 6,
        dateAdded: daysAgoISO(84),
        borrowCount: 41
      },
      {
        id: "bk-035",
        title: "Switchgear and Protection",
        author: "Sunil S. Rao",
        department: "EEE",
        subject: "Protection",
        level: "Core",
        tags: ["relays", "circuit breakers", "protection", "eee", "jntuk"],
        description: "Protective relaying schemes, distance relays, SF6/vacuum circuit breakers, and busbar protection.",
        rack: "1",
        shelf: "S4",
        totalCopies: 6,
        availableCopies: 3,
        dateAdded: daysAgoISO(68),
        borrowCount: 33
      },
      {
        id: "bk-036",
        title: "Modern Control Engineering",
        author: "Katsuhiko Ogata",
        department: "EEE",
        subject: "Control Systems",
        level: "Reference",
        tags: ["pid", "state space", "control", "eee", "gate"],
        description: "Deep reference on PID tuning, state-space controllability, observability, and optimal control.",
        rack: "1",
        shelf: "S2",
        totalCopies: 5,
        availableCopies: 2,
        dateAdded: daysAgoISO(125),
        borrowCount: 46
      },
      {
        id: "bk-037",
        title: "Smart Grid Fundamentals and Microgrids",
        author: "James Momoh",
        department: "EEE",
        subject: "Smart Grids",
        level: "Intermediate",
        tags: ["smart grid", "microgrid", "renewable", "pmu", "eee"],
        description: "Grid automation, renewable integration, wide-area monitoring, and distributed storage systems.",
        rack: "1",
        shelf: "S4",
        totalCopies: 4,
        availableCopies: 4,
        dateAdded: daysAgoISO(5),
        borrowCount: 16
      },

      // ---------------- MECH (10 books) ----------------
      {
        id: "bk-038",
        title: "Engineering Thermodynamics",
        author: "P. K. Nag",
        department: "MECH",
        subject: "Thermodynamics",
        level: "Core",
        tags: ["thermodynamics", "entropy", "rankine", "otto", "mech", "jntuk", "gate"],
        description: "First and second laws, entropy, availability, pure substances, and vapor/gas power cycles.",
        rack: "5-A",
        shelf: "S1",
        totalCopies: 14,
        availableCopies: 6,
        dateAdded: daysAgoISO(110),
        borrowCount: 78
      },
      {
        id: "bk-039",
        title: "A Textbook of Fluid Mechanics and Hydraulic Machines",
        author: "R. K. Bansal",
        department: "MECH",
        subject: "Fluid Mechanics",
        level: "Core",
        tags: ["fluid mechanics", "bernoulli", "turbines", "pumps", "mech", "civil", "jntuk"],
        description: "Fluid statics, kinematics, boundary layers, pipe flow, centrifugal pumps, and hydraulic turbines.",
        rack: "5-A",
        shelf: "S2",
        totalCopies: 15,
        availableCopies: 5,
        dateAdded: daysAgoISO(118),
        borrowCount: 72
      },
      {
        id: "bk-040",
        title: "Strength of Materials",
        author: "S. S. Rattan",
        department: "MECH",
        subject: "Strength of Materials",
        level: "Core",
        tags: ["som", "bending moment", "torsion", "mohr circle", "mech", "jntuk"],
        description: "Stress-strain relations, shear force and bending moment diagrams, torsion, and columns.",
        rack: "5-A",
        shelf: "S1",
        totalCopies: 11,
        availableCopies: 4,
        dateAdded: daysAgoISO(95),
        borrowCount: 63
      },
      {
        id: "bk-041",
        title: "Theory of Machines",
        author: "S. S. Rattan",
        department: "MECH",
        subject: "Kinematics & Dynamics",
        level: "Core",
        tags: ["tom", "gears", "cams", "flywheel", "governors", "mech", "jntuk"],
        description: "Planar mechanisms, velocity/acceleration diagrams, cams, gear trains, balancing, and vibrations.",
        rack: "5-A",
        shelf: "S3",
        totalCopies: 10,
        availableCopies: 5,
        dateAdded: daysAgoISO(87),
        borrowCount: 52
      },
      {
        id: "bk-042",
        title: "Design of Machine Elements",
        author: "V. B. Bhandari",
        department: "MECH",
        subject: "Machine Design",
        level: "Core",
        tags: ["machine design", "shafts", "bearings", "springs", "fatigue", "mech", "jntuk"],
        description: "Failure theories, fatigue design, bolted/welded joints, shafts, gears, and rolling bearings.",
        rack: "5-A",
        shelf: "S3",
        totalCopies: 9,
        availableCopies: 0,
        dateAdded: daysAgoISO(72),
        borrowCount: 66
      },
      {
        id: "bk-043",
        title: "Heat and Mass Transfer",
        author: "J. P. Holman",
        department: "MECH",
        subject: "Heat Transfer",
        level: "Core",
        tags: ["conduction", "convection", "radiation", "heat exchangers", "mech", "jntuk"],
        description: "Steady and transient conduction, forced/free convection correlations, radiation, and LMTD/NTU design.",
        rack: "5-A",
        shelf: "S2",
        totalCopies: 8,
        availableCopies: 3,
        dateAdded: daysAgoISO(92),
        borrowCount: 48
      },
      {
        id: "bk-044",
        title: "Manufacturing Engineering and Technology",
        author: "Serope Kalpakjian, Steven R. Schmid",
        department: "MECH",
        subject: "Manufacturing",
        level: "Reference",
        tags: ["casting", "welding", "machining", "cnc", "mech", "jntuk"],
        description: "Comprehensive reference on metal casting, forming, machining processes, and additive manufacturing.",
        rack: "5-A",
        shelf: "S4",
        totalCopies: 7,
        availableCopies: 4,
        dateAdded: daysAgoISO(102),
        borrowCount: 39
      },
      {
        id: "bk-045",
        title: "Mastering CAD/CAM",
        author: "Ibrahim Zeid",
        department: "MECH",
        subject: "CAD/CAM",
        level: "Intermediate",
        tags: ["cad", "cam", "bezier", "cnc", "solid modeling", "mech", "jntuk"],
        description: "Geometric curves, B-rep solid modeling, finite element pre-processing, and NC part programming.",
        rack: "5-A",
        shelf: "S4",
        totalCopies: 6,
        availableCopies: 3,
        dateAdded: daysAgoISO(64),
        borrowCount: 31
      },
      {
        id: "bk-046",
        title: "Internal Combustion Engines",
        author: "V. Ganesan",
        department: "MECH",
        subject: "Thermal Engineering",
        level: "Core",
        tags: ["ic engines", "combustion", "si ci", "emissions", "mech", "jntuk"],
        description: "Air-standard cycles, carburetion, fuel injection, knocking, turbocharging, and engine testing.",
        rack: "5-A",
        shelf: "S2",
        totalCopies: 8,
        availableCopies: 5,
        dateAdded: daysAgoISO(81),
        borrowCount: 35
      },
      {
        id: "bk-047",
        title: "Additive Manufacturing and 3D Printing for Engineers",
        author: "Ian Gibson, David Rosen, Brent Stucker",
        department: "MECH",
        subject: "Additive Manufacturing",
        level: "Intermediate",
        tags: ["3d printing", "additive", "fdm", "sls", "rapid prototyping", "mech"],
        description: "Vat photopolymerization, powder bed fusion, extrusion AM, and design for additive manufacturing.",
        rack: "5-A",
        shelf: "S4",
        totalCopies: 4,
        availableCopies: 4,
        dateAdded: daysAgoISO(1),
        borrowCount: 11
      },

      // ---------------- CIVIL (9 books) ----------------
      {
        id: "bk-048",
        title: "Basic Structural Analysis",
        author: "C. S. Reddy",
        department: "CIVIL",
        subject: "Structural Analysis",
        level: "Core",
        tags: ["structures", "trusses", "slope deflection", "moment distribution", "civil", "jntuk"],
        description: "Determinate and indeterminate trusses, arches, influence lines, and matrix stiffness analysis.",
        rack: "5-B",
        shelf: "S1",
        totalCopies: 10,
        availableCopies: 4,
        dateAdded: daysAgoISO(99),
        borrowCount: 57
      },
      {
        id: "bk-049",
        title: "Limit State Design of Reinforced Concrete",
        author: "P. C. Varghese",
        department: "CIVIL",
        subject: "Concrete Design",
        level: "Core",
        tags: ["rcc", "is 456", "beams", "slabs", "columns", "civil", "jntuk"],
        description: "IS 456 limit state methodology for beams, one-way/two-way slabs, columns, and isolated footings.",
        rack: "5-B",
        shelf: "S1",
        totalCopies: 11,
        availableCopies: 5,
        dateAdded: daysAgoISO(108),
        borrowCount: 60
      },
      {
        id: "bk-050",
        title: "Soil Mechanics and Foundations",
        author: "B. C. Punmia, Ashok Kumar Jain",
        department: "CIVIL",
        subject: "Geotechnical Engineering",
        level: "Core",
        tags: ["geotech", "soil", "consolidation", "bearing capacity", "civil", "jntuk"],
        description: "Index properties, permeability, seepage, consolidation, shear strength, and shallow/deep foundations.",
        rack: "5-B",
        shelf: "S2",
        totalCopies: 12,
        availableCopies: 6,
        dateAdded: daysAgoISO(114),
        borrowCount: 64
      },
      {
        id: "bk-051",
        title: "Surveying Vol. 1 & 2",
        author: "B. C. Punmia, Ashok Kumar Jain",
        department: "CIVIL",
        subject: "Surveying",
        level: "Core",
        tags: ["surveying", "theodolite", "total station", "leveling", "civil", "jntuk"],
        description: "Chain/compass surveying, leveling, contouring, tachometer, curves, and EDM/Total Station methods.",
        rack: "5-B",
        shelf: "S3",
        totalCopies: 10,
        availableCopies: 7,
        dateAdded: daysAgoISO(122),
        borrowCount: 45
      },
      {
        id: "bk-052",
        title: "Water Supply and Sanitary Engineering",
        author: "S. K. Garg",
        department: "CIVIL",
        subject: "Environmental Engineering",
        level: "Core",
        tags: ["environmental", "water treatment", "sewage", "bod", "civil", "jntuk"],
        description: "Water demand forecasting, coagulation, filtration, distribution networks, and wastewater treatment.",
        rack: "5-B",
        shelf: "S3",
        totalCopies: 8,
        availableCopies: 3,
        dateAdded: daysAgoISO(89),
        borrowCount: 38
      },
      {
        id: "bk-053",
        title: "Highway Engineering",
        author: "S. K. Khanna, C. E. G. Justo",
        department: "CIVIL",
        subject: "Transportation Engineering",
        level: "Core",
        tags: ["highway", "pavements", "traffic", "irc", "civil", "jntuk"],
        description: "Geometric design of highways, traffic studies, bitumen/concrete pavement design, and maintenance.",
        rack: "5-B",
        shelf: "S4",
        totalCopies: 9,
        availableCopies: 0,
        dateAdded: daysAgoISO(74),
        borrowCount: 51
      },
      {
        id: "bk-054",
        title: "Design of Steel Structures",
        author: "N. Subramanian",
        department: "CIVIL",
        subject: "Steel Structures",
        level: "Core",
        tags: ["steel", "is 800", "connections", "girders", "civil", "jntuk"],
        description: "IS 800 limit state design of tension/compression members, bolted/welded connections, and plate girders.",
        rack: "5-B",
        shelf: "S2",
        totalCopies: 7,
        availableCopies: 4,
        dateAdded: daysAgoISO(70),
        borrowCount: 34
      },
      {
        id: "bk-055",
        title: "Concrete Technology: Theory and Practice",
        author: "M. S. Shetty",
        department: "CIVIL",
        subject: "Concrete Technology",
        level: "Reference",
        tags: ["concrete", "mix design", "admixtures", "aggregates", "civil", "jntuk"],
        description: "Cement hydration, aggregate grading, fresh/hardened concrete testing, and IS 10262 mix proportioning.",
        rack: "5-B",
        shelf: "S4",
        totalCopies: 9,
        availableCopies: 5,
        dateAdded: daysAgoISO(128),
        borrowCount: 40
      },
      {
        id: "bk-056",
        title: "BIM and Digital Construction Workflows",
        author: "Rafael Sacks, Chuck Eastman",
        department: "CIVIL",
        subject: "Construction Management",
        level: "Intermediate",
        tags: ["bim", "revit", "construction", "scheduling", "civil"],
        description: "Building Information Modeling coordination, clash detection, 4D scheduling, and quantity takeoffs.",
        rack: "5-B",
        shelf: "S4",
        totalCopies: 4,
        availableCopies: 4,
        dateAdded: daysAgoISO(4),
        borrowCount: 15
      },

      // ---------------- GENERAL / COMPETITIVE / MATH (8 books) ----------------
      {
        id: "bk-057",
        title: "Higher Engineering Mathematics",
        author: "B. S. Grewal",
        department: "General",
        subject: "Engineering Mathematics",
        level: "Core",
        tags: ["math", "calculus", "linear algebra", "differential equations", "jntuk", "gate"],
        description: "Essential engineering mathematics across calculus, matrices, differential equations, transforms, and probability.",
        rack: "REF-1",
        shelf: "S1",
        totalCopies: 18,
        availableCopies: 9,
        dateAdded: daysAgoISO(150),
        borrowCount: 96
      },
      {
        id: "bk-058",
        title: "Quantitative Aptitude for Competitive Examinations",
        author: "R. S. Aggarwal",
        department: "General",
        subject: "Aptitude & Placements",
        level: "Beginner",
        tags: ["aptitude", "placements", "reasoning", "campus", "gate"],
        description: "Practice problems and shortcuts for arithmetic, algebra, permutations, probability, and data interpretation.",
        rack: "REF-1",
        shelf: "S2",
        totalCopies: 15,
        availableCopies: 6,
        dateAdded: daysAgoISO(95),
        borrowCount: 82
      },
      {
        id: "bk-059",
        title: "GATE Computer Science & IT: Topic-Wise Solved Papers",
        author: "Made Easy Editorial",
        department: "General",
        subject: "GATE Preparation",
        level: "Exam Prep",
        tags: ["gate", "cse", "it", "previous papers", "exam prep", "competitive"],
        description: "Previous 25 years of GATE CSE & IT questions organized subject-wise with detailed step solutions.",
        rack: "REF-1",
        shelf: "S1",
        totalCopies: 8,
        availableCopies: 2,
        dateAdded: daysAgoISO(30),
        borrowCount: 77
      },
      {
        id: "bk-060",
        title: "GATE Electronics & Communication Engineering Guide",
        author: "G. K. Publications",
        department: "General",
        subject: "GATE Preparation",
        level: "Exam Prep",
        tags: ["gate", "ece", "previous papers", "exam prep", "competitive"],
        description: "Topic summaries, formula sheets, and solved GATE ECE problems across networks, signals, and VLSI.",
        rack: "REF-1",
        shelf: "S2",
        totalCopies: 6,
        availableCopies: 3,
        dateAdded: daysAgoISO(35),
        borrowCount: 53
      },
      {
        id: "bk-061",
        title: "Cracking the Coding Interview",
        author: "Gayle Laakmann McDowell",
        department: "General",
        subject: "Placements & Coding",
        level: "Intermediate",
        tags: ["placements", "dsa", "coding interview", "algorithms", "cse"],
        description: "189 technical interview problems covering arrays, trees, graphs, dynamic programming, and system design.",
        rack: "REF-1",
        shelf: "S3",
        totalCopies: 7,
        availableCopies: 0,
        dateAdded: daysAgoISO(45),
        borrowCount: 89
      },
      {
        id: "bk-062",
        title: "Technical Communication: Principles and Practice",
        author: "Meenakshi Raman, Sangeeta Sharma",
        department: "General",
        subject: "Communication Skills",
        level: "Beginner",
        tags: ["english", "report writing", "presentations", "jntuk", "soft skills"],
        description: "Technical report writing, abstracts, resume structure, and oral presentation techniques.",
        rack: "REF-1",
        shelf: "S3",
        totalCopies: 10,
        availableCopies: 7,
        dateAdded: daysAgoISO(120),
        borrowCount: 31
      },
      {
        id: "bk-063",
        title: "Research Methodology: Methods and Techniques",
        author: "C. R. Kothari, Gaurav Garg",
        department: "General",
        subject: "Research Methodology",
        level: "Intermediate",
        tags: ["research", "hypothesis", "statistics", "project", "thesis"],
        description: "Research design, sampling techniques, hypothesis testing, and thesis writing for final-year projects.",
        rack: "REF-1",
        shelf: "S4",
        totalCopies: 8,
        availableCopies: 5,
        dateAdded: daysAgoISO(65),
        borrowCount: 29
      },
      {
        id: "bk-064",
        title: "Clean Code: A Handbook of Agile Software Craftsmanship",
        author: "Robert C. Martin",
        department: "General",
        subject: "Software Craftsmanship",
        level: "Intermediate",
        tags: ["clean code", "refactoring", "design", "programming", "cse"],
        description: "Practical guidelines on readable naming, small functions, error handling, unit tests, and clean architecture.",
        rack: "REF-1",
        shelf: "S4",
        totalCopies: 5,
        availableCopies: 5,
        dateAdded: daysAgoISO(2),
        borrowCount: 24
      }
    ];

    return raw;
  }

  const LOCAL_USERS_KEY = "granthika_local_users_v1";

  function createSeedState() {
    return {
      version: STORE_VERSION,
      weeklySearchCount: 142,
      books: createSeedBooks(),
      savedBookIds: ["bk-001", "bk-008", "bk-057"],
      searchHistory: [
        { query: "DBMS exam in 2 weeks", timestamp: daysAgoISO(1) + "T10:20:00Z", resultCount: 3 },
        { query: "machine learning python", timestamp: daysAgoISO(2) + "T15:05:00Z", resultCount: 2 },
        { query: "operating systems deadlock", timestamp: daysAgoISO(3) + "T09:40:00Z", resultCount: 1 }
      ],
      topTopics: [
        { topic: "DBMS & SQL", count: 38 },
        { topic: "Machine Learning", count: 31 },
        { topic: "Operating Systems", count: 24 },
        { topic: "GATE Previous Papers", count: 21 },
        { topic: "Thermodynamics", count: 16 }
      ],
      unmetDemand: [
        { query: "rust systems programming", count: 9, department: "CSE", lastSearched: daysAgoISO(1) },
        { query: "kubernetes container orchestration", count: 7, department: "CSE", lastSearched: daysAgoISO(2) },
        { query: "quantum computing qiskit", count: 5, department: "CSE", lastSearched: daysAgoISO(3) },
        { query: "verilog fpga lab manual", count: 4, department: "ECE", lastSearched: daysAgoISO(4) }
      ],
      purchaseList: [
        {
          id: "pur-001",
          topic: "Programming Rust (2nd Edition)",
          demandCount: 9,
          department: "CSE",
          status: "Pending",
          addedAt: daysAgoISO(2)
        },
        {
          id: "pur-002",
          topic: "Kubernetes Up & Running",
          demandCount: 7,
          department: "CSE",
          status: "Pending",
          addedAt: daysAgoISO(3)
        }
      ],
      alerts: [
        {
          id: "al-001",
          bookId: "bk-003",
          bookTitle: "Database Management Systems (Exam Focus)",
          rollNumber: "22501A0542",
          status: "Waiting",
          createdAt: daysAgoISO(2)
        },
        {
          id: "al-002",
          bookId: "bk-008",
          bookTitle: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow",
          rollNumber: "22501A0542",
          status: "Waiting",
          createdAt: daysAgoISO(1)
        },
        {
          id: "al-003",
          bookId: "bk-011",
          bookTitle: "Python Crash Course",
          rollNumber: "22501A0542",
          status: "Returned",
          createdAt: daysAgoISO(5),
          resolvedAt: daysAgoISO(1)
        }
      ],
      borrows: [
        {
          id: "br-001",
          bookId: "bk-003",
          rollNumber: "22501A0518",
          studentName: "Student",
          status: "issued",
          issuedAt: daysAgoISO(9),
          dueAt: daysAgoISO(-5),
          returnedAt: null,
          returned: false
        },
        {
          id: "br-002",
          bookId: "bk-008",
          rollNumber: "22501A0531",
          studentName: "Student",
          status: "issued",
          issuedAt: daysAgoISO(6),
          dueAt: daysAgoISO(-8),
          returnedAt: null,
          returned: false
        },
        {
          id: "br-003",
          bookId: "bk-018",
          rollNumber: "22501A0412",
          studentName: "Student",
          status: "issued",
          issuedAt: daysAgoISO(4),
          dueAt: daysAgoISO(-10),
          returnedAt: null,
          returned: false
        }
      ],
      notificationsReadAt: null
    };
  }

  function safeReadJSON(key) {
    try {
      const raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function safeWriteJSON(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota errors in restricted preview modes
    }
  }

  function normalizeBorrow(br) {
    const status = br.status || (br.returned ? "returned" : "issued");
    return {
      id: br.id,
      bookId: br.bookId || br.book_id,
      userId: br.userId || br.user_id || null,
      rollNumber: br.rollNumber || br.roll_number || "",
      studentName: br.studentName || br.student_name || "",
      status,
      issuedAt: br.issuedAt || br.issued_at || daysAgoISO(0),
      dueAt: br.dueAt || br.due_at || "",
      returnedAt: br.returnedAt || br.returned_at || null,
      returned: status === "returned"
    };
  }

  function normalizeState(rawState) {
    if (!rawState || !Array.isArray(rawState.books)) return createSeedState();
    rawState.borrows = Array.isArray(rawState.borrows) ? rawState.borrows.map(normalizeBorrow) : [];
    rawState.alerts = Array.isArray(rawState.alerts) ? rawState.alerts : [];
    rawState.savedBookIds = Array.isArray(rawState.savedBookIds) ? rawState.savedBookIds : [];
    rawState.searchHistory = Array.isArray(rawState.searchHistory) ? rawState.searchHistory : [];
    rawState.unmetDemand = Array.isArray(rawState.unmetDemand) ? rawState.unmetDemand : [];
    rawState.purchaseList = Array.isArray(rawState.purchaseList) ? rawState.purchaseList : [];
    rawState.topTopics = Array.isArray(rawState.topTopics) ? rawState.topTopics : [];
    return rawState;
  }

  let state = normalizeState(safeReadJSON(STORE_KEY));
  if (!state || state.version !== STORE_VERSION || !Array.isArray(state.books)) {
    state = createSeedState();
    safeWriteJSON(STORE_KEY, state);
  }

  const listeners = new Set();
  let currentSession = safeReadJSON(SESSION_KEY);
  let supabaseClient = null;
  let realtimeChannel = null;
  let realtimeConnected = false;
  let hydrateTimer = null;

  function getConfig() {
    return global.GRANTHIKA_CONFIG || {};
  }

  function isSupabaseConfigured() {
    const cfg = getConfig();
    return Boolean(
      cfg.SUPABASE_URL &&
        cfg.SUPABASE_ANON_KEY &&
        String(cfg.SUPABASE_URL).trim() !== "" &&
        String(cfg.SUPABASE_ANON_KEY).trim() !== "" &&
        global.supabase &&
        typeof global.supabase.createClient === "function"
    );
  }

  function getSupabaseClient() {
    if (!isSupabaseConfigured()) return null;
    if (!supabaseClient) {
      const cfg = getConfig();
      supabaseClient = global.supabase.createClient(cfg.SUPABASE_URL.trim(), cfg.SUPABASE_ANON_KEY.trim(), {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
    }
    return supabaseClient;
  }

  function identifierToEmail(identifier) {
    const trimmed = String(identifier || "").trim().toLowerCase();
    if (!trimmed) return "user@granthika.college";
    if (trimmed.includes("@")) return trimmed;
    return trimmed + "@granthika.college";
  }

  function isValidBookDemandQuery(q) {
    const clean = String(q || "").trim();
    if (clean.length < 4) return false;

    const lower = clean.toLowerCase();
    if (/^(where|which|how|what|who|when|is\s|are\s|can\s|do\s|does\s)/i.test(lower) || lower.endsWith("?")) {
      return false;
    }

    const NOISE_WORDS = new Set([
      "hello", "hi", "hey", "heyy", "hiii", "helloo", "test", "testing",
      "asdf", "qwerty", "qwert", "zxcv", "abcd", "none", "null", "okay", "bye"
    ]);
    const lettersOnly = lower.replace(/[^a-z]/g, "");
    if (NOISE_WORDS.has(lower) || NOISE_WORDS.has(lettersOnly)) return false;

    const words = lower.split(/\s+/).filter(Boolean);
    if (words.length > 0 && words.every((w) => NOISE_WORDS.has(w.replace(/[^a-z]/g, "")))) {
      return false;
    }

    if (/^(.)\1+$/i.test(clean.replace(/\s+/g, "")) || /(.)\1{3,}/i.test(clean)) {
      return false;
    }

    if (lettersOnly.length < 3 || !/[aeiouy]/i.test(lettersOnly)) {
      return false;
    }

    if (
      words.some((w) => {
        const wl = w.replace(/[^a-z]/g, "");
        return wl.length >= 5 && !/[aeiouy]/.test(wl);
      })
    ) {
      return false;
    }

    return true;
  }

  function emit() {
    safeWriteJSON(STORE_KEY, state);
    listeners.forEach((fn) => {
      try {
        fn(state);
      } catch (_) {}
    });
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  global.addEventListener("storage", (e) => {
    if (e.key === STORE_KEY && e.newValue) {
      try {
        state = normalizeState(JSON.parse(e.newValue));
        listeners.forEach((fn) => fn(state));
      } catch (_) {}
    } else if (e.key === SESSION_KEY) {
      currentSession = safeReadJSON(SESSION_KEY);
      listeners.forEach((fn) => fn(state));
    }
  });

  function getState() {
    return state;
  }

  function getSession() {
    return currentSession || safeReadJSON(SESSION_KEY);
  }

  function setSessionState(session) {
    currentSession = session;
    if (session) {
      safeWriteJSON(SESSION_KEY, session);
    } else {
      try {
        global.localStorage.removeItem(SESSION_KEY);
      } catch (_) {}
    }
  }

  function mapBookRow(r) {
    return {
      id: r.id,
      title: r.title,
      author: r.author,
      publisher: r.publisher || "",
      isbn: r.isbn || "",
      department: r.department,
      subject: r.subject || "General",
      level: r.level || "Core",
      tags: Array.isArray(r.tags) ? r.tags : [],
      description: r.description || "",
      rack: r.rack,
      shelf: r.shelf,
      totalCopies: Math.max(1, Number(r.total_copies ?? 1)),
      availableCopies: Math.max(0, Number(r.available_copies ?? 0)),
      dateAdded: r.date_added || daysAgoISO(0),
      borrowCount: Number(r.borrow_count ?? 0)
    };
  }

  function normalizeIsbn(raw) {
    return String(raw || "")
      .trim()
      .replace(/[^0-9xX]/g, "")
      .toUpperCase();
  }

  function findBookByScanCode(rawCode) {
    const trimmed = String(rawCode || "").trim();
    if (!trimmed) return null;

    if (/^GRANTHIKA:BOOK:/i.test(trimmed)) {
      const targetId = trimmed.slice(15).trim().toLowerCase();
      return state.books.find((b) => String(b.id || "").toLowerCase() === targetId) || null;
    }

    const byExactId = state.books.find((b) => String(b.id || "").toLowerCase() === trimmed.toLowerCase());
    if (byExactId) return byExactId;

    const normIsbn = normalizeIsbn(trimmed);
    if (normIsbn.length >= 10) {
      return state.books.find((b) => normalizeIsbn(b.isbn) === normIsbn) || null;
    }
    return null;
  }

  async function fetchMemberQuota(rollNumber) {
    const cleanRoll = String(rollNumber || "").trim();
    const upper = cleanRoll.toUpperCase();
    const activeCount = state.borrows.filter(
      (br) => br.status !== "returned" && String(br.rollNumber || "").toUpperCase() === upper
    ).length;

    let fullName = cleanRoll;
    let role = upper.startsWith("FAC-") ? "lecturer" : "student";
    let maxBooks = role === "lecturer" ? 5 : 2;

    const client = getSupabaseClient();
    if (client && upper) {
      try {
        const { data: profile } = await client
          .from("profiles")
          .select("full_name, role, max_books")
          .ilike("roll_number", cleanRoll)
          .maybeSingle();
        if (profile) {
          fullName = profile.full_name || fullName;
          role = profile.role || role;
          maxBooks = Number(profile.max_books) || maxBooks;
        }
      } catch (_) {}
    }

    return {
      rollNumber: upper,
      fullName,
      role,
      activeCount,
      maxBooks
    };
  }

  function mapAlertRow(r) {
    return {
      id: r.id,
      bookId: r.book_id,
      bookTitle: r.book_title,
      userId: r.user_id || null,
      rollNumber: r.roll_number,
      status: r.status || "Waiting",
      createdAt: r.created_at || daysAgoISO(0),
      resolvedAt: r.resolved_at || null
    };
  }

  function mapUnmetRow(r) {
    return {
      id: r.id,
      query: r.query,
      count: Number(r.count ?? 1),
      department: r.department || "General",
      lastSearched: r.last_searched || daysAgoISO(0)
    };
  }

  function mapPurchaseRow(r) {
    return {
      id: r.id,
      topic: r.topic,
      demandCount: Number(r.demand_count ?? 1),
      department: r.department || "General",
      status: r.status || "Pending",
      addedAt: r.added_at || daysAgoISO(0)
    };
  }

  async function hydrateFromSupabase() {
    const client = getSupabaseClient();
    const session = getSession();
    if (!client || !session) return state;

    try {
      const [booksRes, borrowsRes, alertsRes, savedRes, unmetRes, purchaseRes] = await Promise.all([
        client.from("books").select("*").order("date_added", { ascending: false }),
        client.from("borrows").select("*").order("issued_at", { ascending: false }),
        client.from("alerts").select("*").order("created_at", { ascending: false }),
        session.userId
          ? client.from("saved_books").select("book_id").eq("user_id", session.userId)
          : Promise.resolve({ data: [], error: null }),
        client.from("unmet_demand").select("*").order("count", { ascending: false }),
        client.from("purchase_list").select("*").order("added_at", { ascending: false })
      ]);

      if (!booksRes.error && Array.isArray(booksRes.data)) {
        state.books = booksRes.data.map(mapBookRow);
      }
      if (!borrowsRes.error && Array.isArray(borrowsRes.data)) {
        state.borrows = borrowsRes.data.map(normalizeBorrow);
      }
      if (!alertsRes.error && Array.isArray(alertsRes.data)) {
        state.alerts = alertsRes.data.map(mapAlertRow);
      }
      if (!savedRes.error && Array.isArray(savedRes.data)) {
        state.savedBookIds = savedRes.data.map((r) => r.book_id);
      }
      if (!unmetRes.error && Array.isArray(unmetRes.data)) {
        state.unmetDemand = unmetRes.data.map(mapUnmetRow);
      }
      if (!purchaseRes.error && Array.isArray(purchaseRes.data)) {
        state.purchaseList = purchaseRes.data.map(mapPurchaseRow);
      }

      emit();
    } catch (_) {
      // Keep cached state if offline momentarily
    }
    return state;
  }

  function scheduleHydrate() {
    if (hydrateTimer) global.clearTimeout(hydrateTimer);
    hydrateTimer = global.setTimeout(() => {
      hydrateFromSupabase();
    }, 120);
  }

  function unsubscribeRealtime() {
    const client = getSupabaseClient();
    if (realtimeChannel && client) {
      try {
        client.removeChannel(realtimeChannel);
      } catch (_) {}
    }
    realtimeChannel = null;
    realtimeConnected = false;
  }

  function subscribeRealtime() {
    const client = getSupabaseClient();
    if (!client) return;
    unsubscribeRealtime();

    realtimeChannel = client
      .channel("granthika-realtime")
      .on("postgres_changes", { event: "*", schema: "public", table: "books" }, scheduleHydrate)
      .on("postgres_changes", { event: "*", schema: "public", table: "borrows" }, scheduleHydrate)
      .on("postgres_changes", { event: "*", schema: "public", table: "alerts" }, scheduleHydrate)
      .on("postgres_changes", { event: "*", schema: "public", table: "purchase_list" }, scheduleHydrate)
      .on("postgres_changes", { event: "*", schema: "public", table: "unmet_demand" }, scheduleHydrate)
      .subscribe((status) => {
        realtimeConnected = status === "SUBSCRIBED";
      });
  }

  async function buildSessionFromSupabaseUser(user) {
    const client = getSupabaseClient();
    if (!client || !user) return null;

    const { data: profile } = await client
      .from("profiles")
      .select("id, roll_number, full_name, role, max_books")
      .eq("id", user.id)
      .maybeSingle();

    const meta = user.user_metadata || {};
    const role = (profile && profile.role) || meta.role || "student";
    const maxBooks = Number((profile && profile.max_books) || (role === "lecturer" ? 5 : 2));
    const identifier =
      (profile && profile.roll_number) ||
      meta.roll_number ||
      String(user.email || "").replace(/@granthika\.college$/i, "") ||
      "Member";
    const fullName = (profile && profile.full_name) || meta.full_name || identifier;

    return {
      userId: user.id,
      role,
      identifier,
      fullName,
      maxBooks,
      loggedInAt: new Date().toISOString()
    };
  }

  async function initSession() {
    const client = getSupabaseClient();
    if (!client) {
      currentSession = safeReadJSON(SESSION_KEY);
      return currentSession;
    }

    try {
      const { data } = await client.auth.getSession();
      const authSession = data && data.session;
      if (!authSession || !authSession.user) {
        setSessionState(null);
        unsubscribeRealtime();
        return null;
      }
      const session = await buildSessionFromSupabaseUser(authSession.user);
      setSessionState(session);
      await hydrateFromSupabase();
      subscribeRealtime();
      return session;
    } catch (_) {
      return getSession();
    }
  }

  function inferLocalRole(requestedTab, identifier) {
    if (requestedTab === "librarian") return "librarian";
    const upper = String(identifier || "").trim().toUpperCase();
    return upper.startsWith("FAC-") ? "lecturer" : "student";
  }

  async function signInWithCredentials({ identifier, password, role, captchaToken }) {
    const cleanId = String(identifier || "").trim();
    const pwd = String(password || "");
    if (!cleanId || !pwd) {
      return { ok: false, message: "Enter your ID and password to continue." };
    }

    const client = getSupabaseClient();
    if (client) {
      const signInOpts = captchaToken ? { captchaToken } : undefined;
      const { data, error } = await client.auth.signInWithPassword({
        email: identifierToEmail(cleanId),
        password: pwd,
        options: signInOpts
      });

      if (error || !data || !data.user) {
        return {
          ok: false,
          message: (error && error.message) || "Invalid credentials. Check your ID and password."
        };
      }

      const session = await buildSessionFromSupabaseUser(data.user);
      if (role === "librarian" && session.role !== "librarian") {
        await client.auth.signOut();
        setSessionState(null);
        return { ok: false, message: "This account does not have Librarian access." };
      }
      if (role !== "librarian" && session.role === "librarian") {
        await client.auth.signOut();
        setSessionState(null);
        return { ok: false, message: "Please sign in through the Librarian tab for staff accounts." };
      }

      setSessionState(session);
      await hydrateFromSupabase();
      subscribeRealtime();
      return { ok: true, session };
    }

    // Local fallback when Supabase credentials in js/config.js are not yet populated
    const localUsers = safeReadJSON(LOCAL_USERS_KEY) || [];
    const matched = localUsers.find((u) => u.identifier.toLowerCase() === cleanId.toLowerCase());
    if (matched) {
      if (matched.password !== pwd) {
        return { ok: false, message: "Incorrect password for " + cleanId + "." };
      }
      if (role === "librarian" && matched.role !== "librarian") {
        return { ok: false, message: "This account does not have Librarian access." };
      }
      if (role !== "librarian" && matched.role === "librarian") {
        return { ok: false, message: "Please sign in through the Librarian tab for staff accounts." };
      }
      const session = {
        userId: matched.userId,
        role: matched.role,
        identifier: matched.identifier,
        fullName: matched.fullName,
        maxBooks: matched.role === "lecturer" ? 5 : 2,
        loggedInAt: new Date().toISOString()
      };
      setSessionState(session);
      emit();
      return { ok: true, session };
    }

    if (pwd.length < 4) {
      return { ok: false, message: "Password must be at least 4 characters." };
    }

    const derivedRole = inferLocalRole(role, cleanId);
    const session = {
      userId: "local-" + cleanId.toLowerCase(),
      role: derivedRole,
      identifier: cleanId,
      fullName: cleanId,
      maxBooks: derivedRole === "lecturer" ? 5 : 2,
      loggedInAt: new Date().toISOString()
    };
    setSessionState(session);
    emit();
    return { ok: true, session };
  }

  async function registerAccount({ fullName, identifier, password, captchaToken }) {
    const cleanName = String(fullName || "").trim();
    const cleanId = String(identifier || "").trim();
    const pwd = String(password || "");
    // Enforce Student (2-book cap) on all public self-registrations; Lecturers are promoted by Librarians
    const safeRole = "student";
    const maxBooks = 2;

    if (!cleanName || !cleanId) {
      return { ok: false, message: "Enter your full name and Roll Number / Faculty ID." };
    }
    if (pwd.length < 6) {
      return { ok: false, message: "Password must be at least 6 characters." };
    }

    const client = getSupabaseClient();
    if (client) {
      const normalizedRoll = cleanId.toUpperCase();
      const { data, error } = await client.auth.signUp({
        email: identifierToEmail(cleanId),
        password: pwd,
        options: {
          captchaToken: captchaToken || undefined,
          data: {
            roll_number: normalizedRoll,
            full_name: cleanName,
            role: safeRole
          }
        }
      });

      if (error) {
        return { ok: false, message: error.message || "Could not create account." };
      }
      if (!data.session && data.user) {
        return {
          ok: true,
          requiresVerification: true,
          message: "Account created, but email confirmation is enabled in Supabase Auth. Verify email or disable Confirm Email in Auth settings."
        };
      }

      if (data.user) {
        const { data: existingProfile } = await client
          .from("profiles")
          .select("id")
          .eq("id", data.user.id)
          .maybeSingle();

        if (!existingProfile) {
          const { error: insertErr } = await client.from("profiles").insert({
            id: data.user.id,
            roll_number: normalizedRoll,
            full_name: cleanName,
            role: safeRole,
            max_books: maxBooks
          });
          if (insertErr && insertErr.code !== "23505") {
            return { ok: false, message: insertErr.message || "Account created, but profile setup failed." };
          }
        }
      }

      const session = await buildSessionFromSupabaseUser(data.user);
      setSessionState(session);
      await hydrateFromSupabase();
      subscribeRealtime();
      return { ok: true, session };
    }

    // Local fallback registration
    const localUsers = safeReadJSON(LOCAL_USERS_KEY) || [];
    if (localUsers.some((u) => u.identifier.toLowerCase() === cleanId.toLowerCase())) {
      return { ok: false, message: "An account with ID " + cleanId + " already exists." };
    }
    const newUser = {
      userId: "local-" + Date.now(),
      fullName: cleanName,
      identifier: cleanId,
      role: safeRole,
      password: pwd,
      maxBooks: maxBooks
    };
    localUsers.push(newUser);
    safeWriteJSON(LOCAL_USERS_KEY, localUsers);

    const session = {
      userId: newUser.userId,
      role: newUser.role,
      identifier: newUser.identifier,
      fullName: newUser.fullName,
      maxBooks: newUser.maxBooks,
      loggedInAt: new Date().toISOString()
    };
    setSessionState(session);
    emit();
    return { ok: true, session };
  }

  function login(role, identifier) {
    const cleanId = String(identifier || "").trim() || (role === "librarian" ? "LIB-104" : "Member");
    const derivedRole = role === "librarian" ? "librarian" : role === "lecturer" ? "lecturer" : "student";
    const session = {
      userId: "local-" + cleanId.toLowerCase(),
      role: derivedRole,
      identifier: cleanId,
      fullName: cleanId,
      maxBooks: derivedRole === "lecturer" ? 5 : 2,
      loggedInAt: new Date().toISOString()
    };
    setSessionState(session);
    return session;
  }

  async function logout() {
    unsubscribeRealtime();
    const client = getSupabaseClient();
    if (client) {
      try {
        await client.auth.signOut();
      } catch (_) {}
    }
    setSessionState(null);
  }

  function getConnectionStatus() {
    const configured = isSupabaseConfigured();
    if (!configured) {
      return {
        mode: "local",
        realtimeConnected: false,
        label: "Offline Local Mode (Configure js/config.js for Live PostgreSQL)"
      };
    }
    return {
      mode: "supabase",
      realtimeConnected,
      label: realtimeConnected
        ? "Live PostgreSQL + Realtime WebSockets Connected"
        : "Connected to Supabase PostgreSQL"
    };
  }

  function getBookById(id) {
    return state.books.find((b) => b.id === id) || null;
  }

  function getMostBorrowed(limit) {
    const n = limit || 5;
    return state.books
      .slice()
      .sort((a, b) => (b.borrowCount || 0) - (a.borrowCount || 0))
      .slice(0, n);
  }

  function getNewArrivals(limit) {
    const n = limit || 5;
    return state.books
      .slice()
      .sort((a, b) => String(b.dateAdded).localeCompare(String(a.dateAdded)))
      .slice(0, n);
  }

  function getUnreadNotificationCount(session) {
    const returnedAlerts = getReturnedAlertsForSession(session);
    const recentArrivals = getNewArrivals(3);
    if (!state.notificationsReadAt) {
      return returnedAlerts.length + recentArrivals.length;
    }
    return returnedAlerts.filter(
      (a) => a.resolvedAt && a.resolvedAt > state.notificationsReadAt.slice(0, 10)
    ).length;
  }

  function getReturnedAlertsForSession(session) {
    return state.alerts.filter((a) => {
      if (a.status !== "Returned") return false;
      if (session && (session.role === "student" || session.role === "lecturer")) {
        return !a.rollNumber || a.rollNumber === session.identifier;
      }
      return true;
    });
  }

  function markNotificationsRead() {
    state.notificationsReadAt = new Date().toISOString();
    emit();
  }

  async function toggleSavedBook(bookId) {
    const idx = state.savedBookIds.indexOf(bookId);
    const added = idx === -1;
    if (added) {
      state.savedBookIds.unshift(bookId);
    } else {
      state.savedBookIds.splice(idx, 1);
    }
    emit();

    const client = getSupabaseClient();
    const session = getSession();
    if (client && session && session.userId) {
      try {
        if (added) {
          await client.from("saved_books").upsert({ user_id: session.userId, book_id: bookId });
        } else {
          await client.from("saved_books").delete().eq("user_id", session.userId).eq("book_id", bookId);
        }
      } catch (_) {}
    }
    return added;
  }

  async function recordSearch(query, resultCount) {
    const clean = String(query || "").trim();
    if (!clean) return;

    state.weeklySearchCount = (state.weeklySearchCount || 0) + 1;
    state.searchHistory.unshift({
      query: clean,
      timestamp: new Date().toISOString(),
      resultCount: Number(resultCount) || 0
    });
    if (state.searchHistory.length > 30) {
      state.searchHistory.length = 30;
    }
    emit();
  }

  async function requestTopicForLibrary(query, department) {
    const clean = String(query || "").trim();
    if (!isValidBookDemandQuery(clean)) {
      return { ok: false, message: "Please enter a valid book title or topic." };
    }

    const lower = clean.toLowerCase();
    const existing = state.unmetDemand.find((u) => u.query.toLowerCase() === lower);
    if (existing) {
      existing.count += 1;
      existing.lastSearched = daysAgoISO(0);
    } else {
      state.unmetDemand.unshift({
        query: clean,
        count: 1,
        department: department || "General",
        lastSearched: daysAgoISO(0)
      });
    }
    emit();

    const client = getSupabaseClient();
    if (client) {
      try {
        await client.rpc("log_unmet_demand", {
          p_query: clean,
          p_department: department || "General"
        });
        await hydrateFromSupabase();
      } catch (_) {}
    }

    return { ok: true, query: clean };
  }

  async function dismissUnmetDemand(id, query) {
    const lower = String(query || "").trim().toLowerCase();
    const before = state.unmetDemand.length;
    state.unmetDemand = state.unmetDemand.filter((u) => {
      if (id && u.id === id) return false;
      if (!id && lower && u.query.toLowerCase() === lower) return false;
      if (id && lower && u.query.toLowerCase() === lower) return false;
      return true;
    });
    if (state.unmetDemand.length !== before) {
      emit();
    }

    const client = getSupabaseClient();
    if (client) {
      try {
        if (id) {
          await client.from("unmet_demand").delete().eq("id", id);
        } else if (query) {
          await client.from("unmet_demand").delete().eq("query", String(query).trim());
        }
        await hydrateFromSupabase();
      } catch (_) {}
    }
    return true;
  }

  function clearSearchHistory() {
    state.searchHistory = [];
    emit();
  }

  async function addAlert(bookId, rollNumber) {
    const book = getBookById(bookId);
    if (!book) return null;
    const session = getSession();
    const roll = String(rollNumber || (session && session.identifier) || "").trim();
    if (!roll) return null;

    const existing = state.alerts.find(
      (a) => a.bookId === bookId && a.rollNumber === roll && a.status === "Waiting"
    );
    if (existing) return existing;

    const item = {
      id: "al-" + Date.now(),
      bookId,
      bookTitle: book.title,
      userId: (session && session.userId) || null,
      rollNumber: roll,
      status: "Waiting",
      createdAt: daysAgoISO(0)
    };
    state.alerts.unshift(item);
    emit();

    const client = getSupabaseClient();
    if (client && session && session.userId) {
      try {
        const { data, error } = await client
          .from("alerts")
          .insert({
            book_id: bookId,
            book_title: book.title,
            user_id: session.userId,
            roll_number: roll,
            status: "Waiting"
          })
          .select()
          .single();
        if (!error && data) {
          item.id = data.id;
          emit();
        }
      } catch (_) {}
    }
    return item;
  }

  async function removeAlert(alertId) {
    const before = state.alerts.length;
    state.alerts = state.alerts.filter((a) => a.id !== alertId);
    if (state.alerts.length !== before) {
      emit();
      const client = getSupabaseClient();
      if (client) {
        try {
          await client.from("alerts").delete().eq("id", alertId);
        } catch (_) {}
      }
      return true;
    }
    return false;
  }

  async function reserveBook(bookId) {
    const session = getSession();
    if (!session) {
      return { ok: false, message: "Sign in to reserve a book for pickup." };
    }

    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client.rpc("reserve_book_atomic", {
        p_book_id: bookId
      });
      if (error) {
        return {
          ok: false,
          message: error.message || "Could not complete reservation. Another student may have reserved the last copy."
        };
      }
      await hydrateFromSupabase();
      return {
        ok: true,
        message: "24h Pickup Hold confirmed. Present your ID at the circulation counter.",
        data
      };
    }

    // Local atomic simulation
    const book = getBookById(bookId);
    if (!book || book.availableCopies <= 0) {
      return { ok: false, message: "No copies are currently left on the shelf to reserve." };
    }

    const maxAllowed = Number(session.maxBooks || (session.role === "lecturer" ? 5 : 2));
    const userActive = state.borrows.filter(
      (br) =>
        br.status !== "returned" &&
        br.rollNumber.toLowerCase() === session.identifier.toLowerCase()
    );

    if (userActive.some((br) => br.bookId === bookId)) {
      return { ok: false, message: "You already have an active borrow or pickup hold for this book." };
    }
    if (userActive.length >= maxAllowed) {
      return {
        ok: false,
        message: `Borrowing limit reached (${userActive.length}/${maxAllowed} books active for ${session.role === "lecturer" ? "Lecturer" : "Student"} accounts).`
      };
    }

    book.availableCopies -= 1;
    const hold = {
      id: "br-" + Date.now(),
      bookId,
      userId: session.userId || null,
      rollNumber: session.identifier,
      studentName: session.fullName || session.identifier,
      status: "reserved",
      issuedAt: daysAgoISO(0),
      dueAt: daysAgoISO(-1),
      returnedAt: null,
      returned: false
    };
    state.borrows.unshift(hold);
    emit();
    return {
      ok: true,
      book,
      borrow: hold,
      message: `24h Pickup Hold confirmed for Rack ${book.rack}, Shelf ${book.shelf}.`
    };
  }

  async function addBook(payload) {
    const newBook = {
      id: "bk-" + Date.now(),
      title: String(payload.title || "").trim(),
      author: String(payload.author || "").trim(),
      publisher: String(payload.publisher || "").trim(),
      isbn: normalizeIsbn(payload.isbn || ""),
      department: payload.department || "General",
      subject: String(payload.subject || "General").trim(),
      level: payload.level || "Core",
      tags: Array.isArray(payload.tags)
        ? payload.tags
        : String(payload.tags || "")
            .split(",")
            .map((t) => t.trim().toLowerCase())
            .filter(Boolean),
      description: String(payload.description || "").trim(),
      rack: String(payload.rack || "3").trim(),
      shelf: String(payload.shelf || "S1").trim(),
      totalCopies: Math.max(1, Number(payload.totalCopies) || 1),
      availableCopies: Math.max(0, Number(payload.availableCopies ?? payload.totalCopies) || 0),
      dateAdded: daysAgoISO(0),
      borrowCount: 0
    };

    const client = getSupabaseClient();
    if (client) {
      const { error } = await client.from("books").insert({
        id: newBook.id,
        title: newBook.title,
        author: newBook.author,
        publisher: newBook.publisher || null,
        isbn: newBook.isbn || null,
        department: newBook.department,
        subject: newBook.subject,
        level: newBook.level,
        tags: newBook.tags,
        description: newBook.description,
        rack: newBook.rack,
        shelf: newBook.shelf,
        total_copies: newBook.totalCopies,
        available_copies: newBook.availableCopies,
        date_added: newBook.dateAdded,
        borrow_count: 0
      });
      if (error) return null;
      await hydrateFromSupabase();
      return newBook;
    }

    state.books.unshift(newBook);
    state.notificationsReadAt = null;
    emit();
    return newBook;
  }

  async function updateBook(bookId, patch) {
    const book = getBookById(bookId);
    if (!book) return null;
    Object.assign(book, patch);
    if (patch.isbn !== undefined) {
      book.isbn = normalizeIsbn(patch.isbn);
    }
    if (patch.publisher !== undefined) {
      book.publisher = String(patch.publisher || "").trim();
    }
    if (typeof patch.tags === "string") {
      book.tags = patch.tags
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);
    }
    book.totalCopies = Math.max(1, Number(book.totalCopies) || 1);
    book.availableCopies = Math.max(0, Math.min(book.totalCopies, Number(book.availableCopies) || 0));
    emit();

    const client = getSupabaseClient();
    if (client) {
      await client
        .from("books")
        .update({
          title: book.title,
          author: book.author,
          publisher: book.publisher || null,
          isbn: book.isbn || null,
          department: book.department,
          subject: book.subject,
          level: book.level,
          tags: book.tags,
          description: book.description,
          rack: book.rack,
          shelf: book.shelf,
          total_copies: book.totalCopies,
          available_copies: book.availableCopies
        })
        .eq("id", bookId);
      await hydrateFromSupabase();
    }
    return book;
  }

  async function deleteBook(bookId) {
    const idx = state.books.findIndex((b) => b.id === bookId);
    if (idx === -1) return false;

    const client = getSupabaseClient();
    if (client) {
      const { error } = await client.from("books").delete().eq("id", bookId);
      if (error) return false;
      await hydrateFromSupabase();
      return true;
    }

    state.books.splice(idx, 1);
    state.savedBookIds = state.savedBookIds.filter((id) => id !== bookId);
    emit();
    return true;
  }

  async function issueBook(bookId, rollNumber, studentName) {
    const roll = String(rollNumber || "").trim();
    if (!roll) {
      return { ok: false, message: "Enter a student Roll Number or Faculty ID." };
    }

    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client.rpc("issue_book_atomic", {
        p_book_id: bookId,
        p_roll_number: roll,
        p_student_name: studentName ? String(studentName).trim() : null
      });
      if (error) {
        return { ok: false, message: error.message || "Could not issue book." };
      }
      await hydrateFromSupabase();
      return { ok: true, book: getBookById(bookId), data };
    }

    const book = getBookById(bookId);
    if (!book) {
      return { ok: false, message: "Book not found." };
    }

    const existingHold = state.borrows.find(
      (br) =>
        br.bookId === bookId &&
        br.status === "reserved" &&
        br.rollNumber.toLowerCase() === roll.toLowerCase()
    );

    if (existingHold) {
      existingHold.status = "issued";
      existingHold.issuedAt = daysAgoISO(0);
      existingHold.dueAt = daysAgoISO(-14);
      existingHold.returned = false;
      if (studentName) existingHold.studentName = String(studentName).trim();
      book.borrowCount = (book.borrowCount || 0) + 1;
      emit();
      return { ok: true, book, convertedHold: true };
    }

    if (book.availableCopies <= 0) {
      return { ok: false, message: "No copies available to issue." };
    }
    book.availableCopies -= 1;
    book.borrowCount = (book.borrowCount || 0) + 1;
    state.borrows.unshift({
      id: "br-" + Date.now(),
      bookId,
      rollNumber: roll,
      studentName: studentName ? String(studentName).trim() : "",
      status: "issued",
      issuedAt: daysAgoISO(0),
      dueAt: daysAgoISO(-14),
      returnedAt: null,
      returned: false
    });
    emit();
    return { ok: true, book, convertedHold: false };
  }

  async function returnBook(bookId, rollNumber) {
    const roll = String(rollNumber || "").trim();

    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client.rpc("return_book_atomic", {
        p_book_id: bookId,
        p_roll_number: roll || null
      });
      if (error) {
        return { ok: false, message: error.message || "Could not return book." };
      }
      await hydrateFromSupabase();
      return {
        ok: true,
        book: getBookById(bookId),
        triggeredAlerts: Number((data && data.triggered_alerts) || 0)
      };
    }

    const book = getBookById(bookId);
    if (!book) return { ok: false, message: "Book not found." };
    if (book.availableCopies < book.totalCopies) {
      book.availableCopies += 1;
    }

    const borrow = state.borrows.find(
      (br) =>
        br.bookId === bookId &&
        br.status !== "returned" &&
        (!roll || br.rollNumber.toLowerCase() === roll.toLowerCase())
    );
    if (borrow) {
      borrow.status = "returned";
      borrow.returned = true;
      borrow.returnedAt = daysAgoISO(0);
    }

    let triggeredAlerts = 0;
    state.alerts.forEach((al) => {
      if (al.bookId === bookId && al.status === "Waiting") {
        al.status = "Returned";
        al.resolvedAt = daysAgoISO(0);
        triggeredAlerts += 1;
      }
    });
    if (triggeredAlerts > 0) {
      state.notificationsReadAt = null;
    }
    emit();
    return { ok: true, book, triggeredAlerts };
  }

  async function addToPurchaseList(query, department) {
    const clean = String(query || "").trim();
    if (!clean) return null;
    const demand = state.unmetDemand.find((u) => u.query.toLowerCase() === clean.toLowerCase());
    const demandCount = demand ? demand.count : 1;
    const dept = department || (demand && demand.department) || "General";

    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client
        .from("purchase_list")
        .upsert(
          {
            topic: clean,
            demand_count: demandCount,
            department: dept,
            status: "Pending"
          },
          { onConflict: "topic" }
        )
        .select()
        .single();
      if (!error && data) {
        await hydrateFromSupabase();
        return mapPurchaseRow(data);
      }
    }

    const existing = state.purchaseList.find((p) => p.topic.toLowerCase() === clean.toLowerCase());
    if (existing) {
      existing.demandCount = demandCount;
      emit();
      return existing;
    }

    const item = {
      id: "pur-" + Date.now(),
      topic: clean,
      demandCount,
      department: dept,
      status: "Pending",
      addedAt: daysAgoISO(0)
    };
    state.purchaseList.unshift(item);
    emit();
    return item;
  }

  async function markPurchased(purchaseId) {
    const item = state.purchaseList.find((p) => p.id === purchaseId);
    if (!item) return null;
    const nextStatus = item.status === "Purchased" ? "Pending" : "Purchased";
    item.status = nextStatus;
    emit();

    const client = getSupabaseClient();
    if (client) {
      await client.from("purchase_list").update({ status: nextStatus }).eq("id", purchaseId);
      await hydrateFromSupabase();
    }
    return item;
  }

  global.GranthikaStore = {
    STORE_KEY,
    SESSION_KEY,
    THEME_KEY,
    getState,
    subscribe,
    getSession,
    initSession,
    signInWithCredentials,
    registerAccount,
    identifierToEmail,
    getConnectionStatus,
    login,
    logout,
    getBookById,
    normalizeIsbn,
    findBookByScanCode,
    fetchMemberQuota,
    getMostBorrowed,
    getNewArrivals,
    getReturnedAlertsForSession,
    getUnreadNotificationCount,
    markNotificationsRead,
    toggleSavedBook,
    isValidBookDemandQuery,
    recordSearch,
    requestTopicForLibrary,
    dismissUnmetDemand,
    clearSearchHistory,
    addAlert,
    removeAlert,
    reserveBook,
    addBook,
    updateBook,
    deleteBook,
    issueBook,
    returnBook,
    addToPurchaseList,
    markPurchased
  };
})(window);
