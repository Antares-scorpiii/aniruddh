window.LEDGER_CONTENT = {
  meta: {
    name: "Aniruddh Singh",
    firstName: "Aniruddh",
    lastName: "Singh",
    tagline: "What's that humming, and may I open it?",
    intro: "Electrical engineer, now building AI. I love working with software, AI/ML, electronics, wires, all of it.",
    whyAntares: "Antares: hundreds of times wider than the Sun, still gets mistaken for Mars. Always worth checking.",
    status: "Exploring",
    email: "aniruddh.s.march@gmail.com",
    location: "Bengaluru, India",
    university: "National Institute of Technology Karnataka (NITK)",
    degree: "M.Tech in Electrical Engineering",
    availableFor: "Full-time",
    interests: "Applied AI, AI/ML, Embedded Systems",
    links: {
      github: "https://github.com/Antares-scorpiii",
      linkedin: "https://www.linkedin.com/in/antares-scorpiii",
      devto: "https://dev.to/antaresscorpiii",
      email: "mailto:aniruddh.s.march@gmail.com"
    }
  },

  about: {
    paragraphs: [
      "I'm an electrical engineer who got obsessed with AI — not the trendy kind, but the kind where you have to think about memory constraints, latency, and reliability. I spent 14 months at Garrett Motion automating ASPICE compliance audits with multi-agent LLM systems, then built HR, legal and hiring automation at Go Digit. The biggest lesson wasn't about LLMs. It was that you can't automate what you don't understand. I spent a month learning ASPICE before I touched the AI.",
      "My dream projects tend to live at the boundary between hardware and software. Keyboards I've wired by hand. IoT systems that make real decisions from sensor data. A chess AI that runs entirely in your browser via WebAssembly. I care about the full stack — not just whether the model works, but what it takes to make it work reliably in the real world. The gap between simulation and hardware is a translation problem, and I've developed a deep respect for everything that gets lost in that gap.",
      "When I'm not building, I'm losing a chess game on Lichess or reading whatever speculative fiction is currently rewiring how I think. I'm always working on the next thing. That part doesn't change."
    ]
  },

  projects: [
    {
      name: "Drivekeeper",
      year: "Q4 2026",
      description: "An open-source Claude Code plugin that reorganises messy drives ==without losing a file==. Claude makes the decisions; a small, tested engine does the moving, proves duplicates by checksum and logs every move for undo.",
      tags: ["Python", "Claude Code", "Agent Skills", "Benchmarking"],
      status: "Released",
      bullets: [
        "Never deletes and never overwrites: anything removable goes to a quarantine folder, and every cross-drive copy is verified",
        "Benchmarked 9 configurations on about 9,000 files across 2 datasets, scored against an answer key in a sandbox"
      ],
      results: [
        "Zero files lost and every code project kept intact in both datasets",
        "Three releases cut cost per run by 47%, input tokens by 68% and run time by 51%, making v1.2 the cheapest and fastest setup tested"
      ],
      learnings: "For an agent, cost isn't about the prompt. It's how many turns you take, and how much text each one drags along.",
      links: [
        { kind: "code", name: "Drivekeeper on GitHub", note: "Code, GPL-3.0", why: "The plugin, the engine and the full benchmark", url: "https://github.com/Antares-scorpiii/drivekeeper" },
        { kind: "read", name: "Benchmarking AI file organisers", note: "Article, 8 min", why: "How many files each setup lost, and where the tokens went", url: "https://dev.to/antaresscorpiii/benchmarking-ai-file-organisers-how-many-files-they-lose-and-where-the-tokens-go-4ipa" }
      ]
    },
    {
      name: "Benchmarking Human-Move Chess Models",
      year: "Q4 2026",
      description: "Which model best predicts what an elite player will actually play? ==Thirteen released models==, run on the same positions from the 2026 World Championship and 78 other elite classical games. Dataset and code are public; the paper is on its way.",
      tags: ["Python", "Benchmarking", "Stockfish", "Open Dataset"],
      status: "Preprint to follow",
      bullets: [
        "7,249 test positions: 1,086 from the World Championship match and 6,163 from games between other players rated 2650 or more",
        "Released every model's predictions, Stockfish scores and clock times, so new models can be scored on the same positions"
      ],
      results: [
        "The best model, CHOMP, ranks the played move first in 67% of match positions; the best one that runs no engine reaches 63%",
        "Audited what each model had already seen, and found 15 of the test games inside one model's bundled opening table"
      ],
      learnings: "Long thinks are hard for everyone. On match moves that took five minutes or more, every model is wrong more often than right.",
      links: [
        { kind: "data", name: "Elite Classical Move Predictions", note: "Dataset, CC BY-SA 4.0", why: "Every position and prediction, with a script to score your own model", url: "https://huggingface.co/datasets/antares-scorpiii/elite-classical-move-predictions" }
      ]
    },
    {
      name: "Personalized Chess AI",
      year: "Mar–Apr 2026",
      description: "A chess bot that looks for my move, not the best one. Three models learned from 3,420 of my Lichess games; the best predicts ==58.5% of my moves on games it has never seen==, and all of them run in the browser with no server.",
      tags: ["PyTorch", "ONNX Runtime Web", "INT8 Quantization", "Transformers"],
      status: "Deployed",
      bullets: [
        "Compared a ResNet trained from scratch (37.0%) with two pretrained human-move models, Maia and the 23M-parameter Maia-3 transformer, fine-tuned on my games",
        "Leakage-free evaluation: game-level splits, validation-only model selection, bootstrap confidence intervals. It showed that my earlier deployed model's 50.7% came largely from testing on its own training games",
        "Found and fixed two silent input bugs that had halved Maia's accuracy without raising an error",
        "INT8 ONNX models (5–25 MB) answer in 3.5–82 ms per move on the client; anyone can retrain on their own games"
      ],
      results: [
        "Best model: 58.5% top-1 and 91.8% top-5 on 342 held-out games, up from 55.6% before fine-tuning"
      ],
      learnings: "Pretraining beats my data. Maia-3 predicted me better before seeing a single game of mine than a network trained on 2,700 of them.",
      links: [
        { kind: "play", name: "Play against it", note: "Demo, in the browser", why: "Pick a model and see whether it plays like a person", url: "https://chess-ai-bot-beta.vercel.app/" },
        { kind: "code", name: "Chess-AI-model on GitHub", note: "Code, GPL-3.0", why: "Retrain it on your own games", url: "https://github.com/Antares-scorpiii/Chess-AI-model" },
        { kind: "read", name: "The write-up", note: "Article", why: "The tests, the overfitting checks and each model's limits", url: "https://antares-scorpiii.github.io/Chess-AI-model/" }
      ]
    },
    {
      name: "ASPICE Compliance Auditor",
      year: "2025–2026",
      description: "Agentic AI system built at Garrett Motion that automates compliance audits and ==reduced assessment preparation by 80%== (80 to 16 hours) while maintaining the quality of a manual review. Recognized with the Bravo Gold Award for development of the system.",
      tags: ["Python", "LangGraph", "RAG", "Multi-Agent AI"],
      status: "Scaling",
      bullets: [
        "Separate specialized agents for evidence extraction, requirement mapping, and consistency scoring — coordinated through LangGraph",
        "Semantic and Vector-less Retrieval pipelines built to handle complex project artefacts including but not limited to plans and requirements",
        "Modular architecture: Adding custom rules is as simple as filling a form"
      ],
      results: [
        "Used by system engineers to speed up project development at Garrett Motion"
      ],
      learnings: "You can't automate what you don't understand. Most crucial part is not the Implementation details but making sure you have a clear vision before starting"
    },
    {
      name: "Smart Drip Irrigation System",
      year: "2025",
      description: "ESP8266 irrigation controller that waters by schedule, by volume or by temperature, with ==a flow sensor measuring every litre== and a Blynk dashboard for remote control.",
      tags: ["ESP8266", "Embedded C++", "Blynk IoT", "Flow Sensing"],
      status: "Finished",
      bullets: [
        "Four modes: manual, NTP-synced schedule, volume-limited and temperature-triggered",
        "Volume mode counts litres with a YF-S201 flow sensor and shuts the valve at the target",
        "Normally-closed solenoid valve, so the water stays off if the power fails",
        "Waterproof DS18B20 temperature probe, chosen over a DHT11 for humid outdoor use"
      ],
      learnings: "IoT systems should be adaptive, not just automated. The difference is whether the system can change its mind.",
      links: [
        { kind: "code", name: "IOT_drip_irrigation on GitHub", note: "Code, C++", why: "The firmware: one sketch and two headers", url: "https://github.com/Antares-scorpiii/IOT_drip_irrigation" },
        { kind: "read", name: "Build documentation", note: "Docs", why: "Parts, wiring and the four modes", url: "https://antares-scorpiii.github.io/IOT_drip_irrigation/" }
      ]
    },
    {
      name: "Power Electronics Converter Design",
      year: "2024",
      description: "Designed and validated ==8+ DC-DC converter topologies== — push-pull, half-bridge, full-bridge, pulse — with full MATLAB/Simulink modeling before any hardware prototyping.",
      tags: ["FPGA", "MATLAB/Simulink", "IGBT/MOSFET", "Control Systems"],
      status: "Finished",
      bullets: [
        "Isolated and non-isolated topologies across 8 different architectures, analyzed under varying load conditions",
        "FPGA- and MCU-based PWM control systems driving IGBT and MOSFET switches in real-time"
      ],
      results: [
        "Simulink simulation pipeline used to verify control strategies and predict efficiency before hardware — cut iterations by 40%",
        "Closed-loop regulation with efficiency analysis; simulation models matched hardware behavior closely"
      ],
      learnings: "Simulation and hardware are the same lesson delivered twice. Understanding why they differ is where the real knowledge is."
    },
    {
      name: "IoT Smart Energy Meter",
      year: "2024",
      description: "ESP8266-based energy monitoring system with real-time power tracking, relay automation, and wireless load control via Blynk. ==My first project designed for someone other than me to actually use.==",
      tags: ["ESP8266", "Embedded C/C++", "Blynk IoT", "Hall Sensors"],
      status: "Finished",
      bullets: [
        "Sub-second measurement updates using current sensor arrays and hall effect detection",
        "Relay automation for wireless load switching with a mobile interface via Blynk platform",
        "Firmware balanced three competing constraints: measurement accuracy, communication efficiency, and continuous power draw",
        "Designed as a project for real users — focused on reliability, ease of use and development"
      ],
      learnings: "Elegant solutions come from understanding constraints deeply. You cannot develop what you do not care about"
    },
    {
      name: "Handwired Split Keyboard",
      year: "2024",
      description: "Custom ergonomic split keyboard built without a PCB — handwired switch matrix, QMK firmware with multi-layer keymap, TRRS split communication, and ==30% less finger travel== than a standard layout.",
      tags: ["Arduino Pro Micro", "QMK Firmware", "Matrix Wiring", "Embedded"],
      status: "Finished",
      bullets: [
        "Full n-key rollover via handwired matrix — no PCB means understanding every signal path manually",
        "QMK firmware with multi-layer keymap, custom macros, and split protocol over TRRS connection",
        "Building without a PCB forced deep understanding of matrix scanning, debouncing, and serial communication"
      ],
      results: [
        "Ergonomic layout reduced finger travel distance by 30% compared to standard keyboards"
      ],
      learnings: "Best kind of project are one's that make you stay up till 3 soldering the pins. Excitement while working on this is unparalleled"
    },
    {
      name: "Custom 65% Keyboard",
      year: "2022",
      description: "Fully custom keyboard ==from blank schematic to finished object== — PCB designed in KiCAD, enclosure modeled and 3D-printed in FreeCAD, custom firmware with programmable macros.",
      tags: ["KiCAD", "FreeCAD", "PCB Design", "3D Printing"],
      status: "Finished",
      bullets: [
        "Complete PCB design: electrical schematic, component placement, high-speed USB trace routing",
        "3D-printed enclosure with tight tolerances engineered for switch mounting and acoustic dampening",
        "Custom firmware with dynamic key remapping and programmable macro layers",
        "First serious CAD project — learned that the gap between cheap and premium is often 0.2mm"
      ],
      learnings: "Details matter more than people admit. Sound, tolerance, finish — none of it is decoration when you use something every day."
    }
  ],

  futureProjects: [
    {
      when: "Q1 2027",
      tag: "Next up",
      name: "A Better Human-Move Chess Model",
      blurb: "A general model of how people play: give it a position, the players' ratings and the clock, and get the moves a human would make, with honest probabilities.",
      detail: "My chess bot learned to predict one player: me. The benchmark that followed ran thirteen released models on elite classical games and showed where they fall short. Every one of them struggles when a player thinks for a long time.\n\nThe next step is a model of my own that works for any player. The plan is to start from a strong pretrained human-move model, make it aware of rating, time control and time spent on the move, and bring in an engine for the positions where people calculate instead of playing on instinct.\n\nIt will be scored on the same public benchmark as everyone else's, and the probabilities have to be honest: when it says 80%, it should be right about 80% of the time.",
      tags: ["PyTorch", "Transformers", "Stockfish", "Calibration"]
    },
    {
      when: "Later",
      tag: "Planned",
      name: "Vane Maps",
      blurb: "A maps app that routes you by comfort, not speed — real-time shade, wind, and temperature layered onto walking navigation.",
      detail: "I walk through Bengaluru a lot. Over time I've memorized which routes are comfortable at noon in summer and which turn into wind tunnels in winter. That knowledge shouldn't require months of experience to access — it should be computable.\n\nVane Maps fuses weather APIs, solar angle calculations, satellite imagery for shadow detection, and elevation data to score comfort on every route segment. The optimization changes by user: elderly walkers want shade in summer, commuters want to avoid the wind, parents with strollers need smooth surfaces. Comfort is multi-dimensional and subjective, and making it configurable without overwhelming the UI is crucial.\n\nFirst milestone: a working prototype for Bengaluru that I can use on my own walks. If it passes that test, it's worth building further.",
      tags: ["React", "Mapbox", "OpenWeatherMap", "NOAA Elevation", "Google Maps API"]
    },
    {
      when: "Later",
      tag: "Research",
      name: "Smart Energy Meter — Production",
      blurb: "A production-ready smart meter that identifies specific appliances from current signatures using edge AI, estimates your bill before it arrives, and fits India's actual infrastructure.",
      detail: "My BTech project was a working proof of concept. This is the version designed to be manufactured, installed, and supported by real users.\n\nThe interesting engineering is edge AI on constrained hardware: running TensorFlow Lite on an ESP8266 — 80KB RAM, 160MHz — to classify appliances from current signatures and frequency harmonics. You cannot brute-force anything at that scale. Every inference has to be lean. The system should tell you which devices were running, when, and for how long — not just kilowatt-hours, which is what every meter on every wall already does.\n\nBeyond ML: DLMS/COSEM protocol compliance, tamper detection, firmware designed for real-world deployment, and a mobile app that's actually useful. In India's energy sector, this fills the gap between analog meters and expensive commercial smart meters. This will be a smart meter which not just monitors the usage but actively help the users manage their consumption.",
      tags: ["ESP8266", "TensorFlow Lite", "DLMS/COSEM", "Edge AI"]
    },
    {
      when: "Later",
      tag: "Research",
      name: "Personal AI Assistant",
      blurb: "A personal, self-hostable AI assistant for managing files, notes, and research — designed to think with the user, not just summarize for them.",
      detail: "Tools like NotebookLM, Claude Projects, and AnythingLLM proved that source-grounded AI is genuinely useful. They also made the limits obvious. Most of them are still built around document chat, summaries, and retrieval pipelines. That is helpful, but it is not enough. What I want to build is not another stale personal AI assistant that behaves like a thin RAG wrapper. The goal is a system that becomes a real thinking partner: something that helps develop ideas over time, preserves context, and supports deeper exploration instead of collapsing everything into a quick answer.\n\nThe problems I keep running into with existing systems are cost, hallucination, lack of control, and weak long-term memory. They are good at answering in the moment, but much worse at helping with the actual process of thinking — keeping track of evolving ideas, connecting scattered notes, remembering decisions, and working in a way that feels genuinely personal. I want a system that is self-hostable, configurable, and reliable enough that I can trust it with my own files, notes, and research without feeling locked into someone else's workflow or product assumptions.\n\nA big inspiration here is Obsidian and the idea of a personal knowledge system that grows with the user. This project aims to combine that kind of openness with an assistant layer that can organize, retrieve, synthesize, and remember without becoming intrusive or overbearing. It should reduce the management overhead of note-taking and structuring so that creativity can stay fluid. Instead of forcing premature conclusions like most chatbots do, it should help ideas stay alive longer, branch naturally, and become clearer over time. The assistant should not replace the user's mind — it should act as an extension of it.",
      tags: ["AI Assistant", "Self-Hosted", "Obsidian", "RAG", "Knowledge Systems"]
    }
  ],

  certifications: [
    {
      name: "Bravo Gold Certificate",
      issuer: "Garrett Motion Pvt Ltd",
      date: "Apr 2026",
      image: "image/certs/Bravo_gold.png",
      driveLink: "https://drive.google.com/file/d/1NrI0GTzR3uezsmVQ4MyEAA08C4UzD4BD/view?usp=drive_link"
    },
    {
      name: "Docker Mastery",
      issuer: "Udemy",
      date: "Dec 2025",
      image: "image/certs/Docker.png",
      driveLink: "https://drive.google.com/file/d/1f9oFFSqBnPBsYKvkAB9-bzzDPZ98MncW/view?usp=sharing",
    },
    {
      name: "AI Fluency",
      issuer: "Anthropic",
      date: "Nov 2025",
      image: "image/certs/AI_Fluency.png",
      driveLink: "https://drive.google.com/file/d/1ULUkqEJ-ceSf0pONMH0-Iu-idmiY3gSU/view?usp=sharing"
    },
    {
      name: "Python Bootcamp",
      issuer: "Udemy",
      date: "Sept 2025",
      image: "image/certs/Python.png",
      driveLink: "https://drive.google.com/file/d/16Vf34NmZnUPiYO0esvM4M7-Tpxx2v-5F/view?usp=sharing",
    }
  ],

  experience: [
    {
      when: "Aug 2026 — Oct 2026",
      company: "Go Digit General Insurance Limited",
      role: "AI Strategy and Automation Consultant",
      blurb: "Built and shipped an HR chatbot that cut new joiners' queries to HR by 40%, and a Legal chatbot over 1,000+ IRDAI documents that cut legal query turnaround by about 70%. Automated the hiring workflow with Playwright: 10,000+ CVs processed in a quarter, saving an estimated 4 FTE a year.",
      tags: ["LangGraph", "Agentic RAG", "Python", "Playwright", "Docker", "Kubernetes"]
    },
    {
      when: "Jun 2025 — Jul 2026",
      company: "Garrett Motion",
      role: "System Engineering Intern",
      blurb: "Architected and deployed an agentic AI system that automated ASPICE compliance audits across the systems engineering team. Reduced manual review cycles significantly, processed thousands of requirements per release for several projects. Earned the Bravo Gold Award for exceptional contribution — April 2026.",
      tags: ["LangGraph", "Multi-Agent LLMs", "RAG", "Python", "ASPICE"]
    }
  ],

  hobbies: {
    reading: "I read speculative fiction and psychological deep dives — books that change how you think, not just what you know. Neuromancer invented the internet in fiction decades before it existed.",
    chess: "I love it because it forces you to think about your next move every time. There is no learn this and win strategy: you study games, recognize patterns, get good, and it is all built slowly. Building the Chess AI was inevitable.",
    writing: "I write up what I build on dev.to, mostly the measurements: what worked, what didn't, and what it cost."
  }
};
