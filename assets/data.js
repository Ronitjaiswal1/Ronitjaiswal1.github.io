// All portfolio content lives here. Edit this file, not the HTML.
// Every number keeps the qualifier it was measured under (synthetic, held-out, CI VM…).

window.PROFILE = {
  name: "Ronit Jaiswal",
  role: "Software engineer: systems, applied ML and full-stack",
  intro:
    "I build software that comes with its own evidence: Windows diagnostics confirmed by ETW traces, ML pipelines scored on frozen held-out sets, and production web apps people actually use.",
  github: "https://github.com/Ronitjaiswal1",
  // Fill these in to show them in the contact section. Empty = hidden.
  email: "satyamjeeisc@gmail.com",
  linkedin: "https://www.linkedin.com/in/ronitjaiswal-rj/",
  resume: "",
  company: {
    name: "Rebuilt Pixel",
    url: "https://ronitjaiswal1.github.io/rebuilt-pixel/",
    blurb:
      "My AI & tech services studio. AI assistants and automation, web and Android apps, data & ML, and cloud/DevOps for small businesses and startups.",
  },
};

window.CATEGORIES = [
  { id: "all", label: "All" },
  { id: "systems", label: "Systems" },
  { id: "ml", label: "AI / ML" },
  { id: "web", label: "Full-stack" },
  { id: "mobile", label: "Mobile" },
  { id: "research", label: "Research" },
];

window.PROJECTS = [
  {
    id: "winpulse",
    featured: true,
    title: "WinPulse",
    tagline: "Windows performance diagnostics that cite their evidence",
    year: "2026",
    cats: ["systems"],
    role: "Solo",
    summary:
      "A C++17 collector samples PDH counters and per-process CPU, memory and I/O through Win32 APIs. A Python backend flags bottlenecks, and each finding is confirmed by an overlapping ETW trace (parsed with Microsoft TraceProcessor in C#) or by a controlled re-run.",
    metrics: [
      { v: "341×", l: "fewer CPU cycles, event-wait vs busy-wait (CI VM, 95% CI)" },
      { v: "0.64 → 0.88", l: "held-out micro-F1, classifier v1 → v2 (CI VMs)" },
      { v: "91.6%", l: "of non-idle CPU samples: ETW-confirmed CPU-hog finding" },
    ],
    stack: ["C++17", "Win32 / PDH", "ETW · WPR", "C# .NET 8", "Python", "FastAPI", "React", "GitHub Actions"],
    notes: "621 pytest · 127 Vitest · 71 xUnit · 14 CTest suites; MSVC /analyze and AddressSanitizer in CI.",
    links: {},
    private: true,
  },
  {
    id: "evidence",
    featured: true,
    title: "Return Evidence Integrity Engine",
    tagline: "Risk-scores the photo sent with an e-commerce return claim",
    year: "2026",
    cats: ["ml", "web"],
    role: "Solo",
    summary:
      "Five explainable image signals (a from-scratch DCT perceptual hash for reuse detection, Error Level Analysis forensics, SKU match, claim/photo consistency and image quality) feed a transparent aggregator. Output: a 0–100 score, a risk tier, a recommended action and the merchant's ₹ impact.",
    metrics: [
      { v: "5", l: "explainable signals, no black-box model" },
      { v: "366", l: "automated tests, incl. red-team cases" },
      { v: "SHA-256", l: "frozen evaluation holdout, re-verified in CI" },
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "Pillow / NumPy", "React", "TypeScript", "Docker"],
    links: {
      code: "https://github.com/Ronitjaiswal1/return-evidence-integrity-engine",
      live: "https://ronitjaiswal1.github.io/return-evidence-integrity-engine/",
    },
  },
  {
    id: "entity",
    featured: true,
    title: "Multilingual Business Entity Resolution",
    tagline: "Amazon ML Challenge 2026 · team “shree”, 4 members",
    year: "2026",
    cats: ["ml"],
    role: "Team of 4",
    summary:
      "Matches 1.73M noisy business records from the US, India and France (incl. native Indian scripts and ~40% decoys) against ~10M targets. Sparse TF-IDF channels and E5 dense retrieval generate candidates, a 63-feature LightGBM matcher scores them, and a fine-tuned cross-encoder reranks the uncertain pairs.",
    metrics: [
      { v: "0.965", l: "public-leaderboard macro F0.5" },
      { v: "0.979", l: "held-out F0.5 with the META-A model" },
      { v: "140M", l: "candidate pairs streamed on a 15 GB laptop" },
    ],
    stack: ["Python", "LightGBM", "multilingual-e5", "bge-reranker", "PyTorch", "scikit-learn"],
    links: {},
    private: true,
    privateNote: "Code not published yet (team decision)",
  },
  {
    id: "techdoc",
    featured: true,
    title: "techdoc",
    tagline: "English → Hindi translation of technical documents, maths intact",
    year: "2026",
    cats: ["ml", "web"],
    role: "Solo",
    summary:
      "Upload an English technical page and get it back in Devanagari with every LaTeX formula preserved byte-for-byte. PP-StructureV3 parses layout, OCR and formulas, IndicTrans2 translates with protected spans masked, and the page is rebuilt as HTML/Markdown/JSON. Jobs run through a lease/heartbeat queue.",
    metrics: [
      { v: "30 → 0", l: "protected spans lost in translation (of 39), after masking" },
      { v: "83/83", l: "math spans preserved" },
      { v: "0.96%", l: "character error rate on a held-out page" },
    ],
    stack: ["PaddleOCR PP-StructureV3", "IndicTrans2", "FastAPI", "SQLite / Alembic", "Next.js", "KaTeX", "Docker"],
    notes: "Batch MVP: inference runs on Kaggle; the live demo replays recorded runs. Fine-tuning raised Shiksha chrF++ 63.37 → 67.09; no human evaluation yet.",
    links: {
      code: "https://github.com/Ronitjaiswal1/techdoc",
      live: "https://ronitjaiswal1.github.io/techdoc/",
    },
  },
  {
    id: "traffic",
    featured: true,
    title: "Traffic Impedance System",
    tagline: "IIT Bombay internship · single-camera traffic analytics",
    year: "2026",
    cats: ["ml", "research"],
    role: "Internship",
    summary:
      "From one fixed camera: YOLOv8 detection, ByteTrack tracking, and vehicle speed on curved roads via a RANSAC ground-plane homography. On top of that it computes stops, queues, delay and level of service, all in a Streamlit app.",
    metrics: [
      { v: "1.8–3.9%", l: "speed MAPE at 2 px jitter (synthetic benchmark)" },
      { v: "4", l: "measurement defects found and fixed, incl. 5% speed inflation" },
      { v: "10/10", l: "stops detected at ≤1 px jitter" },
    ],
    stack: ["YOLOv8", "ByteTrack", "OpenCV", "Python", "Streamlit", "Docker"],
    links: {},
    private: true,
  },
  {
    id: "driftline",
    featured: true,
    title: "Driftline",
    tagline: "Quant-finance learning platform, live",
    year: "2026",
    cats: ["web"],
    role: "Solo",
    summary:
      "15 lessons, 36 server-graded interview questions, persona roadmaps and strategy explainers, with every item labelled by source and how it was verified. Includes RBAC, scrypt password hashing, a nonce-based CSP and optimistic concurrency control that fixed an editorial race condition.",
    metrics: [
      { v: "581", l: "Vitest tests green in CI" },
      { v: "48", l: "Playwright + axe accessibility runs" },
      { v: "Live", l: "deployed on Vercel" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Drizzle ORM", "Zod", "Playwright"],
    links: { live: "https://quanthelp.vercel.app" },
    private: true,
  },

  // ---- Index (non-featured) ----
  {
    id: "fabricops",
    featured: true,
    title: "FabricOps",
    tagline: "Multi-tenant platform reliability engineering on Kubernetes",
    year: "2026",
    cats: ["systems", "web"],
    role: "Solo",
    summary:
      "A multi-tenant workload-orchestration MVP on single-node k3s and Docker Compose: tenant quotas, leader election, observability, PowerShell automation and incident runbooks. Each reliability claim is backed by a load or failure test.",
    metrics: [
      { v: "194 → 132 s", l: "1,200 jobs, autoscaled 1–6 workers vs fixed 2 (32% less time)" },
      { v: "9.2 s", l: "dispatcher failover, no jobs lost" },
      { v: "1,201/1,201", l: "quiet-tenant jobs accepted while a noisy tenant was throttled" },
    ],
    stack: ["Kubernetes (k3s)", "Helm", "Docker", "Celery", "Redis", "PostgreSQL", "Prometheus", "Jaeger", "k6", "PowerShell"],
    notes: "Fixed PID 1 SIGTERM handling (shutdown 92 s → 2.8 s) and a Jaeger OOM; 54 tests, 22/22 smoke tests.",
    links: {},
    private: true,
    privateNote: "Local repository: walkthrough on request",
  },
  {
    id: "tnp",
    title: "DU Training & Placement Cell website",
    tagline: "Official production site, Faculty of Technology, University of Delhi",
    year: "2026",
    cats: ["web"],
    role: "Team · 31 of 52 production commits",
    summary:
      "Public Next.js site plus a Strapi 5 headless CMS (events, recruiters, student profiles), deployed on GCP Cloud Run via Cloud Build and Artifact Registry with Cloud SQL and Secret Manager. Built the rate-limited recruiter contact API.",
    stack: ["Next.js 16", "Strapi 5", "PostgreSQL", "GCP Cloud Run", "Docker"],
    links: { live: "https://tnpfot.du.ac.in" },
    private: true,
  },
  {
    id: "tally",
    title: "Tally Tide",
    tagline: "Privacy-first Android app that counts the short videos you watch",
    year: "2026",
    cats: ["mobile"],
    role: "Solo",
    summary:
      "Counts Shorts, Reels and TikTok videos on-device and nudges gently. No INTERNET permission (enforced by a CI release gate), no account. A clock-injected detection state machine with a bounded LRU of seen pages.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "WorkManager"],
    metrics: [{ v: "274", l: "unit tests" }],
    links: {},
    private: true,
  },
  {
    id: "gis",
    title: "India GIS Agent-Based Simulations",
    tagline: "IIST internship · epidemic and national models on real GIS data",
    year: "2026",
    cats: ["research"],
    role: "Internship",
    summary:
      "SEIR epidemic on Old Delhi's real street network (2,229 buildings, 1,885 road segments) with masks and hospital isolation; a national India model with 7 agent types; and a Python/Mesa port.",
    stack: ["NetLogo GIS", "Python", "Mesa", "pandas"],
    links: { code: "https://github.com/Ronitjaiswal1/India-GIS-Agent-Based-Simulations" },
  },
  {
    id: "core",
    title: "CORE physiotherapy booking platform",
    tagline: "Client project · bookings and payments",
    year: "2026",
    cats: ["web"],
    role: "Freelance",
    summary:
      "Booking backend with PostgreSQL row-level security, SELECT … FOR UPDATE slot locking (20 concurrent attempts never exceed capacity in tests) and HMAC-verified, idempotent Razorpay webhooks, tested against a fake gateway.",
    stack: ["Next.js 16", "Drizzle", "Supabase", "Razorpay", "Three.js"],
    links: {},
    status: "In progress",
  },
  {
    id: "foodos",
    title: "FoodOS",
    tagline: "Hacknite hackathon · perishable-inventory decision system",
    year: "2026",
    cats: ["ml", "web"],
    role: "Team of 4",
    summary:
      "One objective function (margin − holding − disposal − λ·sustainability) drives PREVENT / PRESERVE / RECOVER actions from LightGBM demand forecasts and shelf-life scoring.",
    stack: ["FastAPI", "LightGBM", "React", "Anthropic API"],
    links: { code: "https://github.com/NISHANT-GUPTA1/FoodOS" },
  },
  {
    id: "p3d",
    title: "Parametric3D",
    tagline: "Synthetic 3D object dataset generator and site",
    year: "2026",
    cats: ["ml", "research"],
    role: "Team of 2",
    summary:
      "Generates parametric lathe-profile meshes (vases, bowls, bottles…) with twist, bend, taper and noise deformations, rendering RGB, mask and depth images plus OBJ exports. I built the generator and the website.",
    stack: ["Python", "React", "Vite", "GitHub Pages"],
    links: {
      code: "https://github.com/Ronitjaiswal1/3d_synthetic_dataset",
      live: "https://ronitjaiswal1.github.io/3d_synthetic_dataset/",
    },
  },
  {
    id: "onetransit",
    title: "OneTransit",
    tagline: "Delhi bus-network digital twin with live map, ETAs and crew rostering",
    year: "2026",
    cats: ["web", "research"],
    role: "Solo",
    summary:
      "A SimPy discrete-event twin of an 18-route, 767-stop synthetic Delhi bus network on real OpenStreetMap roads. It streams every bus to a MapLibre/deck.gl map over WebSockets, tracks 17 KPIs and 10 alert types, compares control policies over 10 paired seeds, predicts arrivals with LightGBM and conformal intervals, and builds legal crew rosters with OR-Tools.",
    metrics: [
      { v: "71 s", l: "ETA test MAE vs 94 s historical median (synthetic held-out days)" },
      { v: "+2.2 pts", l: "on-time performance from signal priority, 95% CI [1.9, 2.5] (synthetic)" },
      { v: "0", l: "working-time violations in optimised crew roster (greedy baseline: 183)" },
    ],
    stack: ["Python", "SimPy", "FastAPI", "WebSockets", "LightGBM", "OR-Tools", "React", "MapLibre", "deck.gl"],
    links: {
      code: "https://github.com/Ronitjaiswal1/One_Transit",
      live: "https://ronitjaiswal1.github.io/One_Transit/",
    },
  },
  {
    id: "drishti",
    title: "Drishti Edge",
    tagline: "Qualcomm edge-AI problem · on-device retail analytics",
    year: "2026",
    cats: ["ml", "mobile"],
    role: "Contributor",
    summary:
      "Shopper, inventory and queue analytics from store cameras: a Python CV pipeline, a Kotlin edge app and a React dashboard. I worked on webhooks, deployment and debugging.",
    stack: ["Python", "Computer vision", "Kotlin", "React"],
    links: { code: "https://github.com/Ronitjaiswal30/Ai_retail_management" },
  },
];

window.EXPERIENCE = [
  {
    org: "IIT Bombay",
    role: "Research intern · IASc–INSA–NASI Summer Research Fellow",
    when: "Jun – Jul 2026",
    text: "Built the Traffic Impedance System: single-camera vehicle speed on curved roads and level-of-service metrics.",
  },
  {
    org: "Indian Institute of Space Science & Technology",
    role: "Research intern: agent-based modelling",
    when: "Jun – Jul 2025",
    text: "Agent-based models in NetLogo on GIS data: game-theoretic dynamics, cooperation and competition, epidemic and national simulations.",
  },
  {
    org: "Training & Placement Cell, Faculty of Technology, University of Delhi",
    role: "Web developer (team)",
    when: "Mar – Sep 2026",
    text: "Co-developed and deployed the official TnP website and CMS on Google Cloud.",
  },
  {
    org: "Rebuilt Pixel",
    role: "Founder",
    when: "2026 –",
    text: "AI & tech services studio for small businesses and startups.",
  },
];

window.EXPERIENCE.push({
  org: "IEEE Student Chapter, Faculty of Technology, University of Delhi",
  role: "Vice Chair",
  when: "Leadership",
  text: "Help run the student chapter's technical events and activities.",
});

window.EDUCATION = {
  school: "Faculty of Technology, University of Delhi",
  degree: "B.Tech, Computer Science & Engineering (AI & ML)",
  when: "2023 – 2027",
};

window.ACHIEVEMENTS = [
  { title: "IASc–INSA–NASI Summer Research Fellow", detail: "2026 · research fellowship at IIT Bombay" },
  { title: "International Space Games 2026", detail: "Team India researcher (HSE University, Russia); space life-support research at Earth Laboratory, IIT Roorkee" },
  { title: "Smart India Hackathon 2024", detail: "National Grand Finale finalist · DTC bus-scheduling prototype" },
  { title: "Amazon ML Challenge", detail: "2026: rank 1906 · 2025: top 5%" },
  { title: "Hackathon wins", detail: "Cloudflare Hackathon winner · 1st, Kirori Mal College Hackathon 2025 · 3rd, IIIT Delhi Tech Crisis 2025" },
  { title: "Finalist", detail: "India Innovates 2026 · GfG Hack for Viksit Bharat 2026" },
];
