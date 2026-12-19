// Static portfolio data for GitHub Pages deployment
import { assetUrl } from "@/lib/asset-url";

export const educationData = [
  { institution: "Zeal College of Engineering, Pune University", degree: "B.E. in Computer Engineering + Honors in Cyber Security (CGPA: 8.41)", period: "2020 – 2024" },
  { institution: "TuljaTuljaram Chaturchand College of Arts, Science and Commerce", degree: "Higher Secondary Certificate (HSC)", period: "2018 – 2020" },
  { institution: "Vidya Pratishthan's Marathi Medium School", degree: "Secondary School Certificate (SSC)", period: "2008 – 2018" },
];

export const researchData: { title: string; authors: string; venue: string; year: string; link: string }[] = [
  {
    title: "QML Powered Interface for Diffusion Imaging",
    authors: "Vinay Ghate",
    venue: "International Journal of Scientific Research in Computer Science and Engineering Techniques",
    year: "2024",
    link: "https://ijsrcseit.com/home/article/view/CSEIT2410329",
  },
];

export const interestsData = [
  { icon: "🎬", title: "Cinema & Series", desc: "Passionate about watching movies and series" },
  { icon: "📸", title: "Photography", desc: "Capturing visual stories, moments, and artistic perspectives" },
  { icon: "✈️", title: "Travel", desc: "Exploring new places, landscapes, and diverse cultures" },
  { icon: "🏆", title: "All Sports", desc: "Following and participating in diverse outdoor sports" },
  { icon: "🎵", title: "Anime & Riding", desc: "Anime enthusiast, mountain trekking, trail exploring & long bike rides" },
];

export const heroPhrases = [
  "Building agentic AI and RAG systems",
  "Designing stateful LangGraph workflows",
  "Integrating MCP tools, memory & vector databases",
  "Deploying production AI on Kafka & Kubernetes",
];


export const portfolioData = {
  personalInfo: {
    id: 1,
    name: "Vinay Ghate",
    role: "AI & Backend Engineer",
    bio: "Python AI engineer with 2 years of experience building agentic and RAG systems, MCP tool-using agents, LangGraph workflows, and cognitive memory pipelines on production Apache Kafka and Kubernetes infrastructure. Experienced in low-latency inference services, mTLS security, and observability pipelines.",
    email: "ghatevinay2@gmail.com",
    phone: "+91-8605078054",
    github: "https://github.com/vinay-ghate",
    linkedin: "https://linkedin.com/in/vinay-ghate",
    location: "Pune, India",
    avatarUrl: assetUrl("images/profile_re.webp"),
    resumeUrl: "https://v1nay.is-a.dev/resume/",
    facebook: "",
    instagram: "https://www.instagram.com/vinay_ghate/",
    medium: "https://medium.com/@v1nay",
  },
  experiences: [
    {
      id: 1,
      title: "System Engineer C1 (AI & Backend)",
      company: "Tata Consultancy Services",
      period: "Nov 2024 – Present",
      description: [
        "Cut project-context lookup time by 40% for 15+ engineers by building tool-using AI agents integrated with Confluence and Jira via MCP, rolling out Kiro IDE CLI and Amazon Q across the team.",
        "Tech: MCP, Tool Calling, LangGraph, Confluence API, Jira API, Python",
        "Indexed 500+ internal engineering notes and documents into a semantic RAG search assistant, enabling natural-language retrieval across team documentation.",
        "Tech: RAG, ChromaDB, OpenAI text-embedding-3-small, Python, Vector Search",
        "Deployed Strimzi Apache Kafka on Kubernetes via Helm as an early platform contributor (1M+ events/sec), secured inter-service traffic with mTLS, and built Prometheus dashboards for observability.",
        "Tech: Apache Kafka, Kubernetes, Helm, Strimzi, mTLS, Prometheus, Docker",
        "Reduced event-handling latency by 70% and raised throughput 2x by implementing a Java caching layer for high-volume network telemetry events.",
        "Tech: Java, Caching, Event-Driven Architecture, REST APIs",
      ],
    },
    {
      id: 2,
      title: "Python Backend Engineering Intern",
      company: "Scrobits Technologies",
      period: "Jun 2024 – Nov 2024",
      description: [
        "Delivered 5+ client GenAI and RAG proof-of-concepts using Python and LLM APIs for enterprise workflows; led internal technical sessions on LLM fundamentals.",
        "Tech: LLM APIs, RAG, LangChain, Python, Prompt Engineering",
        "Engineered Django backend services and REST APIs for an automated AI content generation and webpage publishing platform, replacing manual blog-writing workflows.",
        "Tech: Django, REST APIs, Python, PostgreSQL",
      ],
    },
  ],
  projects: [
    {
      id: 1,
      title: "Nexyn - Cognitive Memory Middleware for AI Agents",
      description:
        "Open-source Python library that gives AI agents human-like memory. It sits in front of Cognee, scores how important each memory is, lets trivial ones decay and reinforces the ones that keep getting recalled, so agents stop drowning in their own context.",
      highlights: [
        "Four-layer pipeline: sensory buffer, evaluator, rehearsal on retrieval, and a consolidation sweep that deletes memories that decayed to zero.",
        "Llama 3.1 8B on NVIDIA NIM scores each memory's importance (valence); improved recall relevance by 25% in evaluation tests.",
        "Drop-in: one nexyn.inject() call intercepts native Cognee calls, works with Cognee Cloud and local open source, with per-tenant memory isolation.",
        "Published on PyPI as nexyn-core, with a website and live demo.",
      ],
      techStack: ["Python", "FastAPI", "asyncio", "PostgreSQL", "Cognee", "NVIDIA NIM", "Llama 3.1"],
      link: "https://github.com/vinay-ghate/nexyn-core",
      demo: "https://nexyn-core.vercel.app",
    },
    {
      id: 2,
      title: "Enigma - Incident Root-Cause Engine",
      description:
        "Incident investigation engine that avoids the 'semantic trap' of plain RAG, where a PR that merely sounds related gets blamed. Google ADK agents argue in a Hypothesis/Challenger loop over a NetworkX causal graph of services, and a deterministic gate must pass before any fix is drafted.",
      highlights: [
        "Pipeline: Evidence agent, adversarial Hypothesis/Challenger loop, deterministic Python verifier, Remediation agent, human approval gate.",
        "Hard checks: the cause must precede the incident and the changed service must reach the affected one in the dependency graph.",
        "Detects stale runbooks whose parameters were superseded by code and patches them.",
        "Benchmark on 5 seeded incidents: 100% top-1 accuracy and 0% wrong fixes, against 0% and 100% for a Vertex AI Search + Gemini RAG baseline.",
      ],
      techStack: ["Python", "FastAPI", "Google ADK", "Gemini", "NetworkX", "React", "React Flow", "SSE"],
      link: "https://github.com/vinay-ghate/enigma",
    },
    {
      id: 3,
      title: "Medical RAG - Grounded Drug & Guideline Q&A",
      description:
        "Medical question-answering assistant that answers only from official FDA drug labels and clinical practice guidelines, with numbered inline citations. If the sources do not contain the answer, it says so instead of guessing.",
      highlights: [
        "Hybrid retrieval: ChromaDB dense search plus BM25 keyword search, merged with Reciprocal Rank Fusion to avoid drug-name confusion.",
        "FlashRank cross-encoder reranking boosts top-1 precision before the grounded prompt.",
        "Safety pre-check redirects emergencies and personal dosing requests; post-check scrubs PHI and adds a medical disclaimer.",
        "Runs free: Groq or local Ollama LLM, local MiniLM embeddings, LangSmith tracing and a Streamlit chat UI with a source inspector.",
      ],
      techStack: ["Python", "LangChain", "ChromaDB", "BM25", "FlashRank", "Groq", "Ollama", "LangSmith", "Streamlit"],
      link: "https://github.com/vinay-ghate/medical-RAG",
    },
    {
      id: 4,
      title: "oci-mcp - Self-Hosted MCP Server for Server Ops",
      description:
        "Model Context Protocol server that lets AI clients inspect and manage an Ubuntu server: disk, files, packages, services, Docker, Kubernetes, firewall, config files and Oracle Cloud resources. Built so an AI assistant can operate a real VM safely.",
      highlights: [
        "60+ tools across 9 adapters (host, apt, systemd, docker, k8s, firewall, config, oci, core), plus MCP resources and guided prompts.",
        "Per-user API keys (only SHA-256 hashes stored) with read/write/admin scopes, adapter and folder allowlists, expiry and revocation.",
        "Every state-changing tool defaults to dry run and needs explicit confirm=true; a read-only switch disables all writes.",
        "Audit log with secrets redacted, per-key rate limits, JSON logs and Prometheus metrics.",
      ],
      techStack: ["Python", "MCP", "Docker", "Kubernetes", "Oracle Cloud", "Prometheus", "RBAC"],
      link: "https://github.com/vinay-ghate/oci-mcp",
    },
    {
      id: 5,
      title: "Voice City - Multiplayer 3D Town with Proximity Voice",
      description:
        "A low-poly 3D town in the browser where everyone joins one shared city, walks or drives around, talks to nearby people with proximity voice and plays games together. No accounts: the profile lives in the browser.",
      highlights: [
        "WebRTC proximity voice: people within about 20 units hear you, quieter with distance, with a WebSocket signalling relay.",
        "Server-authoritative multiplayer at 10-15 Hz snapshots with client interpolation; hits, turns and dice are decided on the server.",
        "Games: Tag, Ludo, Tic-Tac-Toe, Connect Four, Snakes & Ladders, a city race and a shoot-out with six weapons.",
        "Instanced Three.js meshes for performance, phone controls in landscape, Vitest and Playwright tests, Docker deploy behind Caddy.",
      ],
      techStack: ["TypeScript", "Three.js", "WebRTC", "WebSockets", "Node.js", "Vite", "Playwright", "Docker"],
      link: "https://github.com/vinay-ghate/voice-city",
      demo: "https://v1nay.duckdns.org/voice-city/",
    },
    {
      id: 6,
      title: "Heimdall - AI Observability Platform",
      description:
        "Observability platform built on Motia that ingests logs, metrics and distributed traces from microservices, detects anomalies in real time, correlates related events across services and opens incidents automatically.",
      highlights: [
        "Event-driven steps for ingestion, rolling-average anomaly detection, cross-service correlation and incident management.",
        "Automatic severity classification and alerts for critical issues.",
        "Next.js + Material UI dashboard with system health, active alerts and incidents.",
        "Built-in traffic simulator and debug console to trigger error and latency spikes on demand.",
      ],
      techStack: ["Python", "TypeScript", "Motia", "Next.js", "Material UI", "Anomaly Detection"],
      link: "https://github.com/vinay-ghate/Heimdall",
    },
    {
      id: 7,
      title: "TalkWithDB - Agentic NL2SQL Engine",
      description:
        "Chat with any SQLite database in plain English. Upload a .db file, bring your own Gemini key, and the agent inspects the schema, writes and runs the SQL, and explains the answer.",
      highlights: [
        "88% execution accuracy on dynamic schemas while cutting token usage by 35%.",
        "Automatic schema detection, and the generated SQL is shown live in the sidebar.",
        "Strict write-blocking guardrails so the agent can only read data.",
        "Hosted on Streamlit Cloud with a live demo.",
      ],
      techStack: ["Python", "LangGraph", "Gemini API", "Streamlit", "SQL", "Guardrails"],
      link: "https://github.com/vinay-ghate/TalkWithDB-AI-Agent",
      demo: "https://talkwithdb.streamlit.app/",
    },
    {
      id: 8,
      title: "vmdash - Browser Terminal & VM Observability",
      description:
        "Secure browser terminal and light observability for your own VM. A Rust gateway spawns real PTY shells and streams them over WebSockets to an xterm.js UI, with a frame codec written in Rust and compiled to WebAssembly.",
      highlights: [
        "Login needs an argon2id password and a one-time TOTP code; lockouts per IP and per user.",
        "Sessions use HttpOnly, Secure, SameSite=Strict __Host- cookies, with origin checks, a strict CSP and no CDN.",
        "Audit log of logins and terminal sessions; keystrokes are never recorded.",
        "Near-zero overhead: metrics are read from /proc only while the overview tab is open.",
      ],
      techStack: ["Rust", "axum", "WebAssembly", "xterm.js", "WebSockets", "Caddy"],
      link: "https://github.com/vinay-ghate/vmdash",
    },
    {
      id: 9,
      title: "The Gauntlet - AI System Operations Dashboard",
      description:
        "System operations dashboard with live CPU, RAM and disk metrics, a browser terminal and a Gemini-powered agent that can explore the file system through tool calls.",
      highlights: [
        "Real-time metrics from psutil refreshed every 2 seconds.",
        "Terminal-style command runner with session history and instant output.",
        "Gemini agent with tool calling to list, navigate, inspect and glob-search files.",
        "JWT authentication on every endpoint, with a hosted preview.",
      ],
      techStack: ["Python", "FastAPI", "React", "Material UI", "Gemini", "Tool Calling", "JWT"],
      link: "https://github.com/vinay-ghate/The-Gauntlet",
      demo: "https://the-gauntlet-756t.vercel.app/login",
    },
    {
      id: 10,
      title: "SehatScan - AI Medical Report Analysis",
      description:
        "Upload a photo of a lab report and get the key health markers explained in simple language, in your preferred language. AI agents handle the extraction and reasoning; personal details are kept private.",
      highlights: [
        "OCR turns report photos into structured marker data.",
        "Charts and gauges show where each marker sits against its normal range.",
        "Personalised diet and exercise suggestions based on the results.",
        "Privacy first: report data is not stored or shared.",
      ],
      techStack: ["Python", "AI Agents", "OCR", "LLM", "Streamlit", "uv"],
      link: "https://github.com/vinay-ghate/SehatScan",
    },
    {
      id: 11,
      title: "Chikistalaya - AI Healthcare Platform",
      description:
        "Hackathon healthcare platform that helps people manage their health, combining LLM workflows with tools for finding providers and comparing treatment costs.",
      highlights: [
        "LLM workflows with strict data isolation and access control.",
        "Google Maps API integration for provider lookup.",
        "Apify pipelines for treatment-cost comparison.",
      ],
      techStack: ["Python", "TypeScript", "Docker", "Hugging Face", "Google Maps API", "Apify"],
      link: "https://github.com/vinay-ghate/Chikistalaya",
    },
    {
      id: 12,
      title: "LinkedIn Jobs Scraper - Apify Actor",
      description:
        "Production Apify Actor that extracts clean, deduplicated job listings from LinkedIn searches or any pasted LinkedIn search URL, for recruitment pipelines, hiring-trend analysis and job boards.",
      highlights: [
        "Parses LinkedIn search URLs directly: keywords, location, recency, job type, experience level and workplace mode.",
        "Batch keywords and multiple locations in a single run, with in-run deduplication.",
        "24-hour caching of search signatures in Apify's KeyValueStore and exponential-backoff retries.",
        "Pay-per-result monetisation through Apify.",
      ],
      techStack: ["JavaScript", "Node.js", "Apify", "Web Scraping", "Caching"],
      link: "https://github.com/vinay-ghate/linkedle-x-jobs-apify",
    },
    {
      id: 13,
      title: "JSON Selective-Context QA Bot",
      description:
        "Privacy-focused question answering over large JSON documents such as invoices. A first model picks only the fields a question needs, so the answering model never sees sensitive data and the context window stays small.",
      highlights: [
        "Two-stage pipeline: NVIDIA NIM selects relevant fields, Google Gemini generates the answer.",
        "Schema-agnostic: works on any JSON structure without per-document setup.",
        "Cuts tokens sent to the answering model and avoids leaking unrelated fields.",
      ],
      techStack: ["Python", "NVIDIA NIM", "Gemini API", "JSON", "Prompt Engineering"],
      link: "https://github.com/vinay-ghate/JSON-Selective-Context-QA-Bot",
    },
    {
      id: 14,
      title: "InterVivy - AI Voice Interviewing Platform",
      description:
        "AI hiring platform that automates first-round voice interviews. It generates tailored questions from a job description, runs a conversational voice interview that adapts to the candidate, and scores the result in a recruiter dashboard.",
      highlights: [
        "Question generation from job descriptions with Gemini.",
        "Adaptive voice interviews powered by Retell AI.",
        "Scoring and insights for each candidate in one recruiter dashboard.",
      ],
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Clerk", "Supabase", "Gemini AI", "Retell AI"],
      link: null,
    },
  ],
  skills: [
    {
      id: 1,
      category: "Languages",
      items: ["Python", "SQL", "Bash", "Java", "TypeScript"],
    },
    {
      id: 2,
      category: "Backend",
      items: [
        "FastAPI",
        "Django",
        "Flask",
        "REST APIs",
        "asyncio",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
      ],
    },
    {
      id: 3,
      category: "GenAI & LLM",
      items: [
        "LangGraph",
        "LangChain",
        "CrewAI",
        "MCP (Model Context Protocol)",
        "Tool Calling",
        "RAG Pipelines",
        "Agent Memory",
        "Multi-Agent Orchestration",
        "ReAct",
        "OpenAI API",
        "Gemini API",
        "NVIDIA NIM",
      ],
    },
    {
      id: 4,
      category: "Vector & Search",
      items: [
        "ChromaDB",
        "FAISS",
        "Semantic Search",
        "Vector Embeddings",
        "Hybrid Search",
        "BM25",
        "Cross-Encoder Reranking",
      ],
    },
    {
      id: 5,
      category: "Data & Infra",
      items: [
        "Apache Kafka",
        "Kubernetes",
        "Helm",
        "Strimzi",
        "Docker",
        "Prometheus",
      ],
    },
    {
      id: 6,
      category: "Cloud & Security",
      items: [
        "Azure",
        "AWS",
        "GCP APIs",
        "mTLS",
        "Data Governance",
        "Cyber Security",
      ],
    },
    {
      id: 7,
      category: "Tools",
      items: ["Git", "Linux", "CI/CD", "n8n", "Zapier", "Confluence API", "Jira API"],
    },
  ],
  blogs: [
    {
      id: 1,
      title: "Nexyn: The AI Memory Layer That Actually Thinks About What to Remember",
      description: "A deep dive into building Nexyn, a cognitive memory middleware that gives AI agents human-like memory hierarchy using sensory buffers, LLM scoring, consolidation, and memory decay.",
      thumbnail: assetUrl("images/nexyn blog.png"),
      thumbnailWidth: 1200,
      thumbnailHeight: 630,
      externalLink: "https://v1nay.medium.com/nexyn-the-ai-memory-layer-that-actually-thinks-about-what-to-remember-567c35f1dfeb",
      platform: "Medium",
      date: "2026-03-01",
      tags: ["AI", "Agentic AI", "LLM", "Memory", "Python", "FastAPI"]
    },
    {
      id: 2,
      title: "How I Hosted n8n for Free Using Oracle Cloud, DigitalPlat Domain, Cloudflare Tunnel, and Docker",
      description: "A comprehensive step-by-step guide to hosting a free, self-hosted n8n automation workflow instance using Oracle Cloud Always Free tier, Cloudflare Tunnels, custom domains, and Docker Compose.",
      thumbnail: assetUrl("images/n8n.png"),
      thumbnailWidth: 1200,
      thumbnailHeight: 630,
      externalLink: "https://v1nay.medium.com/how-i-hosted-n8n-for-free-using-oracle-cloud-digitalplat-domain-cloudflare-tunnel-and-docker-0ce92bab7b7b",
      platform: "Medium",
      date: "2026-02-15",
      tags: ["n8n", "Automation", "Docker", "Cloudflare", "Oracle Cloud", "DevOps"]
    }
  ],
};
