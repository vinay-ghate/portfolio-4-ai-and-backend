// Static portfolio data for GitHub Pages deployment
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

const assetUrl = (p: string) => `${(import.meta.env.BASE_URL || "/").replace(/\/$/, "")}/${p.replace(/^\//, "")}`;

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
        "Stateful memory middleware for AI agents with a four-layer pipeline (sensory buffer, evaluator, consolidator, decay). Llama 3.1 8B on NVIDIA NIM scores importance so trivial memories decay and recalled ones are reinforced, improving recall relevance by 25%.",
      techStack: ["Python", "FastAPI", "asyncio", "PostgreSQL", "Cognee", "NVIDIA NIM", "Llama 3.1"],
      link: "https://github.com/vinay-ghate/nexyn-core",
    },
    {
      id: 2,
      title: "Enigma - Incident Root-Cause Engine",
      description:
        "Incident investigation that pairs Google ADK agents with an adversarial Hypothesis/Challenger loop and a NetworkX causal graph. A deterministic Python gate checks temporal order and service reachability before any fix is drafted. Found the true cause in 5/5 seeded incidents, where a naive RAG baseline found 0/5.",
      techStack: ["Python", "FastAPI", "Google ADK", "NetworkX", "React", "React Flow"],
      link: "https://github.com/vinay-ghate/enigma",
    },
    {
      id: 3,
      title: "Medical RAG - Grounded Drug & Guideline Q&A",
      description:
        "Medical question-answering assistant that answers only from official FDA drug labels and clinical practice guidelines. Combines ChromaDB and BM25 hybrid retrieval with FlashRank cross-encoder reranking, inline source citations and safety policy guardrails.",
      techStack: ["Python", "LangChain", "ChromaDB", "BM25", "FlashRank", "Guardrails"],
      link: "https://github.com/vinay-ghate/medical-RAG",
    },
    {
      id: 4,
      title: "oci-mcp - Self-Hosted MCP Server for Server Ops",
      description:
        "Model Context Protocol server that exposes command-line applications as MCP tools, with per-user API keys, scope-based authorization and dry-run plus explicit confirmation for state-changing actions.",
      techStack: ["Python", "MCP", "Docker", "Oracle Cloud", "Authorization"],
      link: "https://github.com/vinay-ghate/oci-mcp",
    },
    {
      id: 5,
      title: "Heimdall - AI Observability Platform",
      description:
        "Observability platform built on Motia that ingests logs, metrics and distributed traces, detects anomalies in real time, correlates events and manages incidents automatically.",
      techStack: ["Python", "Motia", "Anomaly Detection", "Distributed Tracing", "Event-Driven"],
      link: "https://github.com/vinay-ghate/Heimdall",
    },
    {
      id: 6,
      title: "TalkWithDB - Agentic NL2SQL Engine",
      description:
        "Autonomous agent that answers natural-language questions over dynamic database schemas. Reaches 88% execution accuracy, cuts token usage by 35% and enforces strict write-blocking guardrails.",
      techStack: ["Python", "LangGraph", "Gemini API", "Streamlit", "SQL", "Guardrails"],
      link: "https://github.com/vinay-ghate/TalkWithDB-AI-Agent",
    },
    {
      id: 7,
      title: "vmdash - Browser Terminal & VM Observability",
      description:
        "Browser terminal and light observability for your own VM. Rust gateway (axum, PTY) with an xterm.js UI and a frame codec written in Rust and compiled to WebAssembly.",
      techStack: ["Rust", "axum", "WebAssembly", "xterm.js", "TypeScript"],
      link: "https://github.com/vinay-ghate/vmdash",
    },
    {
      id: 8,
      title: "Chikistalaya - AI Healthcare Platform",
      description:
        "Hackathon healthcare platform with LLM workflows, strict data isolation and access control, and tool integrations for provider lookup and treatment-cost comparison.",
      techStack: ["Python", "TypeScript", "Docker", "Hugging Face", "Google Maps API"],
      link: "https://github.com/vinay-ghate/Chikistalaya",
    },
  ],  skills: [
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
