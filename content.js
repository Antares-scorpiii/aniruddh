window.LEDGER_CONTENT = {
  meta: {
    name: "Aniruddh Singh",
    firstName: "Aniruddh",
    lastName: "Singh",
    tagline: "Electrical engineer who found his way into AI. \n I want to build systems that are genuinely useful to people, that encourage students to imagine and build, and that push creativity and innovation a little further.",
    status: "Exploring",
    email: "aniruddh.s.march@gmail.com",
    location: "Bengaluru, India",
    university: "National Institute of Technology Karnataka (NITK)",
    degree: "M.Tech in Electrical Engineering",
    availableFor: "Full-time",
    interests: "Applied AI, AI/ML, Embedded Systems",
    links: {
      github: "https://github.com/Antares-scorpiii",
      linkedin: "https://www.linkedin.com/in/242ps002/",
      email: "mailto:aniruddh.s.march@gmail.com"
    }
  },

  about: {
    paragraphs: [
      "I'm an electrical engineer who got obsessed with AI — not the trendy kind, but the kind where you have to think about memory constraints, latency, and reliability. I spent the last year at Garrett Motion automating ASPICE compliance audits with multi-agent LLM systems, and the biggest lesson wasn't about LLMs. It was that you can't automate what you don't understand. I spent a month learning ASPICE before I touched the AI.",
      "My dream projects tend to live at the boundary between hardware and software. Keyboards I've wired by hand. IoT systems that make real decisions from sensor data. A chess AI that runs entirely in your browser via WebAssembly. I care about the full stack — not just whether the model works, but what it takes to make it work reliably in the real world. The gap between simulation and hardware is a translation problem, and I've developed a deep respect for everything that gets lost in that gap.",
      "When I'm not building, I'm on a long bike rides, losing a chess game on Lichess, or reading whatever speculative fiction is currently rewiring how I think. I'm always working on the next thing. That part doesn't change."
    ]
  },

  projects: [
    {
      name: "ASPICE Compliance Auditor",
      year: "2025",
      description: "Agentic AI system built at Garrett Motion that automated compliance audits and resuced the pre-audit preparation significantly while maintaining quality of a manual review. Recognized with the Bravo Gold Award for development of the system.",
      tags: ["Python", "LangGraph", "RAG", "Multi-Agent AI"],
      link: "",
      status: "Scaling",
      bullets: [
        "Separate specialized agents for evidence extraction, requirement mapping, and consistency scoring — coordinated through LangGraph",
        "Semantic and Vector-less Retrieval pipelines built to handle complex project artefacts including but not limited to plans and requirements",
        "Modular architecture: Adding custom rules is as simple as adding as filling a form",
        "Used by system engineers to speed up project development at Garrett Motion"
      ],
      learnings: "You can't automate what you don't understand. Most crucial part is not the Implementation details but making sure you have a clear vision before starting",
      gitLink: ""
    },
    {
      name: "Personalized Chess AI",
      year: "2025",
      description: "Trained a behavioral cloning model on 3000+ of my own Lichess games, fine-tuned Maia to 57.5% move accuracy, then deployed the whole thing client-side via ONNX Runtime and WebAssembly.",
      tags: ["PyTorch", "ONNX", "WebAssembly", "INT8 Quantization"],
      link: "https://chess-ai-bot-beta.vercel.app/",
      status: "Deployed",
      bullets: [
        "Behavioral cloning from scratch on personal game history: 32% validation accuracy as baseline",
        "Fine-tuned Maia (human-like chess model) on personal data — accuracy to 57.5%, decision style preserved",
        "Full pipeline: PyTorch → ONNX export → INT8 quantization → ONNX Runtime Web with WebAssembly",
        "4x inference speedup through quantization; runs entirely in the browser, no server, games stay private",
        "Deployed using Vercel and made a docs page on Github"
      ],
      learnings: "Training is the easy part. Getting a model from your GPU to someone's browser without losing accuracy or speed is what matters.",
      gitLink: "https://github.com/Antares-scorpiii/Chess-AI-model"
    },
    {
      name: "Power Electronics Converter Design",
      year: "2024",
      description: "Designed and validated 8+ DC-DC converter topologies — push-pull, half-bridge, full-bridge, pulse — with full MATLAB/Simulink modeling before any hardware prototyping.",
      tags: ["FPGA", "MATLAB/Simulink", "IGBT/MOSFET", "Control Systems"],
      link: "",
      status: "Finished",
      bullets: [
        "Isolated and non-isolated topologies across 8 different architectures, analyzed under varying load conditions",
        "Simulink simulation pipeline used to verify control strategies and predict efficiency before hardware — cut iterations by 40%",
        "FPGA- and MCU-based PWM control systems driving IGBT and MOSFET switches in real-time",
        "Closed-loop regulation with efficiency analysis; simulation models matched hardware behavior closely"
      ],
      learnings: "Simulation and hardware are the same lesson delivered twice. Understanding why they differ is where the real knowledge is.",
      gitLink: ""
    },
    {
      name: "IoT Smart Energy Meter",
      year: "2024",
      description: "ESP8266-based energy monitoring system with real-time power tracking, relay automation, and wireless load control via Blynk. My first project designed for someone other than me to actually use.",
      tags: ["ESP8266", "Embedded C/C++", "Blynk IoT", "Hall Sensors"],
      link: "",
      status: "Finished",
      bullets: [
        "Sub-second measurement updates using current sensor arrays and hall effect detection",
        "Relay automation for wireless load switching with a mobile interface via Blynk platform",
        "Firmware balanced three competing constraints: measurement accuracy, communication efficiency, and continuous power draw",
        "Designed as a project for real users — focused on reliability, ease of use and development"
      ],
      learnings: "Elegant solutions come from understanding constraints deeply. You cannot develop what you do not care about",
      gitLink: ""
    },
    {
      name: "Handwired Split Keyboard",
      year: "2024",
      description: "Custom ergonomic split keyboard built without a PCB — handwired switch matrix, QMK firmware with multi-layer keymap, TRRS split communication, and 30% less finger travel than a standard layout.",
      tags: ["Arduino Pro Micro", "QMK Firmware", "Matrix Wiring", "Embedded"],
      link: "",
      status: "Finished",
      bullets: [
        "Full n-key rollover via handwired matrix — no PCB means understanding every signal path manually",
        "QMK firmware with multi-layer keymap, custom macros, and split protocol over TRRS connection",
        "Building without a PCB forced deep understanding of matrix scanning, debouncing, and serial communication",
        "Ergonomic layout reduced finger travel distance by 30% compared to standard keyboards"
      ],
      learnings: "Best kind of project are one's that make you stay up till 3 soldering the pins. Excitement while working on this is unparalleled",
      gitLink: ""
    },
    {
      name: "Smart Drip Irrigation System",
      year: "2024",
      description: "Weather-adaptive irrigation controller that fuses live soil moisture data with weather forecasts to schedule watering intelligently — 40% water reduction without compromising plant health.",
      tags: ["ESP8266", "Blynk IoT", "OpenWeatherMap API", "Soil Sensors"],
      link: "",
      status: "Finished",
      bullets: [
        "Multi-zone control with independent scheduling per plant group",
        "Weather-adaptive decision logic: rainfall forecast → skip irrigation, no wasted water",
        "OpenWeatherMap integration for rainfall prediction and temperature-based evapotranspiration estimation",
        "Pump automation with overflow protection and remote monitoring via Blynk"
      ],
      learnings: "IoT systems should be adaptive, not just automated. The difference is whether the system can change its mind.",
      gitLink: ""
    },
    {
      name: "Custom 65% Keyboard",
      year: "2022",
      description: "Fully custom keyboard from blank schematic to finished object — PCB designed in KiCAD, enclosure modeled and 3D-printed in FreeCAD, custom firmware with programmable macros.",
      tags: ["KiCAD", "FreeCAD", "PCB Design", "3D Printing"],
      link: "",
      status: "Finished",
      bullets: [
        "Complete PCB design: electrical schematic, component placement, high-speed USB trace routing",
        "3D-printed enclosure with tight tolerances engineered for switch mounting and acoustic dampening",
        "Custom firmware with dynamic key remapping and programmable macro layers",
        "First serious CAD project — learned that the gap between cheap and premium is often 0.2mm"
      ],
      learnings: "Details matter more than people admit. Sound, tolerance, finish — none of it is decoration when you use something every day.",
      gitLink: ""
    }
  ],

  futureProjects: [
    {
      when: "Q3 2026",
      tag: "Building",
      name: "Vane Maps",
      blurb: "A maps app that routes you by comfort, not speed — real-time shade, wind, and temperature layered onto navigation for cyclists and walkers.",
      detail: "I walk through Bengaluru a lot. Over time I've memorized which routes are comfortable at noon in summer and which turn into wind tunnels in winter. That knowledge shouldn't require months of experience to access — it should be computable.\n\nVane Maps fuses weather APIs, solar angle calculations, satellite imagery for shadow detection, and elevation data to score comfort on every route segment. The optimization changes by user: elderly walkers want shade in summer, cyclists want to avoid headwinds, parents with strollers need smooth surfaces. Comfort is multi-dimensional and subjective, and making it configurable without overwhelming the UI is crucial.\n\nFirst milestone: a working prototype for Bengaluru that I can use on my own rides. If it passes that test, it's worth building further.",
      tags: ["React", "Mapbox", "OpenWeatherMap", "NOAA Elevation", "Google Maps API"]
    },
    {
      when: "Q3 2026",
      tag: "Research",
      name: "Smart Energy Meter — Production",
      blurb: "A production-ready smart meter that identifies specific appliances from current signatures using edge AI, estimates your bill before it arrives, and fits India's actual infrastructure.",
      detail: "My BTech project was a working proof of concept. This is the version designed to be manufactured, installed, and supported by real users.\n\nThe interesting engineering is edge AI on constrained hardware: running TensorFlow Lite on an ESP8266 — 80KB RAM, 160MHz — to classify appliances from current signatures and frequency harmonics. You cannot brute-force anything at that scale. Every inference has to be lean. The system should tell you which devices were running, when, and for how long — not just kilowatt-hours, which is what every meter on every wall already does.\n\nBeyond ML: DLMS/COSEM protocol compliance, tamper detection, firmware designed for real-world deployment, and a mobile app that's actually useful. In India's energy sector, this fills the gap between analog meters and expensive commercial smart meters. This will be a smart meter which not just monitors the usage but actively help the users manage their consumption.",
      tags: ["ESP8266", "TensorFlow Lite", "DLMS/COSEM", "Edge AI"]
    },
    {
      when: "Q3 2026",
      tag: "Research",
      name: "Personal AI Assistant",
      blurb: "A personal, self-hostable AI assistant for managing files, notes, and research — designed to think with the user, not just summarize for them.",
      detail: "Tools like NotebookLM, Claude Projects, and AnythingLLM proved that source-grounded AI is genuinely useful. They also made the limits obvious. Most of them are still built around document chat, summaries, and retrieval pipelines. That is helpful, but it is not enough. What I want to build is not another stale personal AI assistant that behaves like a thin RAG wrapper. The goal is a system that becomes a real thinking partner: something that helps develop ideas over time, preserves context, and supports deeper exploration instead of collapsing everything into a quick answer.\n\nThe problems I keep running into with existing systems are cost, hallucination, lack of control, and weak long-term memory. They are good at answering in the moment, but much worse at helping with the actual process of thinking — keeping track of evolving ideas, connecting scattered notes, remembering decisions, and working in a way that feels genuinely personal. I want a system that is self-hostable, configurable, and reliable enough that I can trust it with my own files, notes, and research without feeling locked into someone else's workflow or product assumptions.\n\nA big inspiration here is Obsidian and the idea of a personal knowledge system that grows with the user. This project aims to combine that kind of openness with an assistant layer that can organize, retrieve, synthesize, and remember without becoming intrusive or overbearing. It should reduce the management overhead of note-taking and structuring so that creativity can stay fluid. Instead of forcing premature conclusions like most chatbots do, it should help ideas stay alive longer, branch naturally, and become clearer over time. The assistant should not replace the user's mind — it should act as an extension of it.",
      tags: ["AI Assistant", "Self-Hosted", "Obsidian", "RAG", "Knowledge Systems"]
    },
    {
      when: "Q4 2026",
      tag: "Designing",
      name: "3D Portfolio Room",
      blurb: "A portfolio that's a living room, not a page — real-time 3D in the browser with accurate sun angles, live weather shadows, and interactive artifacts for each project.",
      detail: "Standard portfolio sites are resumes with better typography. I want something that reflects how I think about projects — as living things that grow and change, not finished deliverables.\n\nThe concept: a 3D room rendered in Three.js with real-time sun positioning and weather. Each hobby or project is an interactive object. Click the chess board to see my latest games. Click the keyboard to see build docs. Click the bookshelf to see what I'm reading. New projects materialize in the space as I complete them.\n\nIt's deliberately excessive. But portfolio websites are usually boring, and I don't want to be boring. Technical foundation: Blender for scene authoring, Three.js for runtime, a simple API for live project data. Open-source from the start so others can fork the concept.",
      tags: ["Three.js", "Blender", "Next.js", "WebGL"]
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
      name: "Pyhton Bootcamp",
      issuer: "Udemy",
      date: "Sept 2025",
      image: "image/certs/Python.png",
      driveLink: "https://drive.google.com/file/d/16Vf34NmZnUPiYO0esvM4M7-Tpxx2v-5F/view?usp=sharing",
    }
  ],

  experience: [
    {
      when: "Jun 2024 — Apr 2025",
      company: "Garrett Motion",
      role: "System Engineering Intern",
      blurb: "Architected and deployed an agentic AI system that automated ASPICE compliance audits across the systems engineering team. Reduced manual review cycles significantly, processed thousands of requirements per release for several projects. Earned the Bravo Gold Award for exceptional contribution — April 2025.",
      tags: ["LangGraph", "Multi-Agent LLMs", "RAG", "Python", "ASPICE"]
    }
  ],

  hobby: {
    main: {
      name: "Long-distance cycling",
      stat: "92 km",
      statLabel: "longest single ride",
      blurb: "I love cycling ever since i was a kid. Roads, gravel, dirt; dawn or dusk; rain or clear skies, i can always be sure i will feel my best when i am pedaling. I am a firm believer that people who cycle are happier people — there is something about the rhythm of it, the open air, the way distance becomes personal"
    },
    sub: [
      {
        name: "Chess",
        blurb: "Around 1300 on Lichess. I love it because it forces you to think about your next move every time. There is no learn this and win strategy, you study games, recognize patterns, get good; it all takes time and is built slowly. The pattern recognition builds in ways that carry into everything else. Building the Chess AI was inevitable — it was the most direct way to combine both obsessions."
      },
      {
        name: "Mechanical keyboards",
        blurb: "Three custom builds and counting — one handwired, one PCB, one still in progress. There's something genuinely satisfying about optimizing something you use 8 hours a day. I've gotten into switch mechanics, acoustic, and the tolerances that separate a keyboard that sounds expensive from one that actually is. I aim to share my next design with the community as a way of giving back what i have learnt over the years"
      },
      {
        name: "Gaming",
        blurb: "Narrative-driven AAA, mostly. Red Dead Redemption 2 is close to a perfect game — the world design is obsessive, the attention to detail is extraordinary, and the story doesn't let go. Games are interactive systems, and the best ones are masterclasses in making complexity feel alive and coherent. I play to understand how worlds work. Primary motivation for making an interactive room for portfolio came when i was exploring an abandoned cabin in RDR2, there is beauty in exploration and i have deep admiration for such beauty"
      },
      {
        name: "Reading",
        blurb: "Currently: The Bell Jar and Neuromancer simultaneously, which is a mood. I read speculative fiction and psychological deep dives — books that change how you think, not just what you know. Neuromancer invented the internet in fiction decades before it existed."
      }
    ]
  }
};
