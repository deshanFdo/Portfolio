export type ProjectCategory =
  | "Systems & Desktop"
  | "AI / ML"
  | "Backend"
  | "Full-Stack";

export type ProjectRarity = "Mythic" | "Legendary" | "Epic" | "Rare";

export interface PowerStat {
  label: string;
  value: number;
}

export interface PortfolioProject {
  id: string;
  num: string;
  name: string;
  subtitle?: string;
  role: string;
  category: ProjectCategory;
  rarity: ProjectRarity;
  featured?: boolean;
  fortniteImage: string;
  powerStats: PowerStat[];
  summary: string;
  architecture: string[];
  stack: string[];
  source?: string;
  live?: string;
  download?: string;
}

export const PROFILE = {
  name: "Deshan Fernando",
  monogram: "DF",
  title: "Software Engineer",
  headline: "Systems, full-stack & applied AI.",
  fortniteHeadline: "Drop in. Build fast. Ship clean.",
  bio: "Final-year Computer Science undergraduate and former Software Engineer Intern at Sri Lanka Telecom. I build cross-platform desktop utilities, resilient backend APIs, and applied computer-vision pipelines.",
  location: "Colombo, Sri Lanka",
  availability: "Open to Associate / Junior Software Engineer roles",
  email: "deshanfernando67@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=deshanfernando67@gmail.com&su=Software%20Engineering%20Opportunity%20%E2%80%94%20Deshan%20Fernando&body=Hi%20Deshan%2C%0A%0A",
  github: "https://github.com/deshanFdo",
  cvPath: "/Deshan_Fernando_CV.pdf",
};

export const PROJECTS: PortfolioProject[] = [
  {
    id: "wavedock",
    num: "01",
    name: "WaveDock (AudioSwitch)",
    subtitle: "Dynamic Island Audio & Media Control for Windows & Linux",
    role: "Creator & Systems Engineer",
    category: "Systems & Desktop",
    rarity: "Mythic",
    featured: true,
    fortniteImage: "/images/fortnite/item-wavedock.svg",
    powerStats: [
      { label: "Switching Speed", value: 98 },
      { label: "Idle Efficiency", value: 99 },
      { label: "Cross-Platform", value: 94 },
    ],
    summary:
      "Cross-platform desktop utility (originally built as AudioSwitch) that docks an iOS-inspired Dynamic Island at the top edge of the screen to switch 3.5mm AUX, Bluetooth headsets, speakers, and microphones in a single click—without unplugging a cable.",
    architecture: [
      "Sub-millisecond output & microphone switching via Core Audio COM (IPolicyConfig) on Windows and PipeWire/PulseAudio (pactl) on Linux",
      "Per-app split audio routing across child PIDs and sink-inputs/source-outputs so music and calls run on separate devices simultaneously",
      "Multi-output audio mirroring with 0–350 ms adjustable sync delay via user-mode WASAPI loopback FIFO and PipeWire module-loopback",
      "3-stage hardware-style UI (0% idle-CPU reactive rest bar, 308px telemetry strip, 348px rack dock) with LRCLIB synced lyrics and SHA-256 self-updater",
      "Next.js 15 companion site with interactive browser simulator and automated CI/CD releases (.exe, .deb, .tar.gz)",
    ],
    stack: [
      "C#",
      ".NET 8",
      "WPF",
      "Avalonia",
      "WASAPI",
      "PipeWire",
      "Next.js 15",
      "xUnit",
    ],
    source: "https://github.com/deshanFdo/bluetooth-AUX",
    live: "https://audio-switch.vercel.app",
    download: "https://audio-switch.vercel.app/portable",
  },
  {
    id: "floorplan-3d",
    num: "02",
    name: "AI Floorplan-to-3D House Generator",
    role: "Full-Stack + ML Engineer",
    category: "AI / ML",
    rarity: "Legendary",
    fortniteImage: "/images/fortnite/item-floorplan.svg",
    powerStats: [
      { label: "Vision Precision", value: 91 },
      { label: "Pipeline Depth", value: 95 },
      { label: "3D Geometry", value: 89 },
    ],
    summary:
      "End-to-end computer-vision pipeline converting 2D architectural floorplan images into structured geometric primitives and procedural 3D house models.",
    architecture: [
      "Multi-stage ML pipeline: YOLO detection, segmentation, geometric wall/door/window extraction, and 3D mesh generation",
      "Artifact-driven debugging with visual overlays, JSON scene graphs, and cached inference results",
      "FastAPI backend with strict upload validation paired with a React + Vite interactive frontend",
    ],
    stack: ["Python", "PyTorch", "YOLO", "OpenCV", "FastAPI", "React"],
  },
  {
    id: "taskflow-ai",
    num: "03",
    name: "TaskFlow AI",
    role: "Backend Engineer",
    category: "Backend",
    rarity: "Epic",
    fortniteImage: "/images/fortnite/item-taskflow.svg",
    powerStats: [
      { label: "API Contracts", value: 95 },
      { label: "Auth Security", value: 92 },
      { label: "AI Synthesis", value: 88 },
    ],
    summary:
      "Structured NestJS task management API backed by PostgreSQL, JWT authentication, OpenAPI specification, and Gemini AI task assistance.",
    architecture: [
      "Modular NestJS architecture with DTO validation pipes and OpenAPI/Swagger documentation",
      "PostgreSQL persistence with JWT-protected routes and AI-assisted task breakdown via Gemini",
      "Deployed with continuous delivery to Vercel",
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "JWT", "Gemini AI"],
    source: "https://github.com/deshanFdo/taskflow-nestjs-api",
    live: "https://taskflow-nestjs-api-six.vercel.app",
  },
  {
    id: "lawlinklk",
    num: "04",
    name: "LawLinkLK",
    role: "Full-Stack Developer",
    category: "Full-Stack",
    rarity: "Epic",
    fortniteImage: "/images/fortnite/item-lawlink.svg",
    powerStats: [
      { label: "Real-Time Sync", value: 93 },
      { label: "Role Isolation", value: 90 },
      { label: "AI Assistant", value: 87 },
    ],
    summary:
      "Real-time legal consultation platform connecting clients and lawyers with appointment scheduling, instant messaging, and an AI legal assistant.",
    architecture: [
      "Low-latency bidirectional messaging using Socket.IO with role-based JWT authentication",
      "AI-powered legal assistant integrated via OpenAI API alongside live case management workflows",
      "MERN stack architecture with responsive client and lawyer portals",
    ],
    stack: ["React", "Node.js", "MongoDB", "Socket.IO", "OpenAI API"],
    source: "https://github.com/deshanFdo/LawLinkLK",
    live: "https://lawlinklk.com",
  },
  {
    id: "api-portal",
    num: "05",
    name: "Enterprise Developer API Portal",
    role: "Full-Stack Developer",
    category: "Full-Stack",
    rarity: "Rare",
    fortniteImage: "/images/fortnite/item-apiportal.svg",
    powerStats: [
      { label: "Gateway Auth", value: 92 },
      { label: "Live Telemetry", value: 89 },
      { label: "CI/CD Parity", value: 90 },
    ],
    summary:
      "Real-time developer dashboard aggregating Weather, Stock Market, and Cryptocurrency feeds behind WSO2 API Manager gateway patterns.",
    architecture: [
      "WSO2 API Manager 4.3 gateway integration with JWT validation and unified API contracts",
      "Dual deployment pipeline via GitHub Actions to Render (full-stack) and GitHub Pages",
      "Responsive React 19 + Express 5 architecture for multi-provider aggregation",
    ],
    stack: ["React 19", "Node.js", "Express 5", "WSO2 API Manager", "Docker"],
    source: "https://github.com/deshanFdo/apiPortal",
    live: "https://api-portal-2maq.onrender.com",
  },
  {
    id: "ecommerce-microservices",
    num: "06",
    name: "E-Commerce Microservices Platform",
    role: "Backend Architect",
    category: "Backend",
    rarity: "Epic",
    fortniteImage: "/images/fortnite/item-ecommerce.svg",
    powerStats: [
      { label: "Cache Speed", value: 96 },
      { label: "Event Decouple", value: 91 },
      { label: "Cloud Deploy", value: 88 },
    ],
    summary:
      "Spring Boot backend decomposed into independent RESTful microservices for product catalog, identity, and order processing.",
    architecture: [
      "Redis caching layer for sub-millisecond product catalog reads",
      "Asynchronous event-driven order workflows decoupled with RabbitMQ",
      "Relational PostgreSQL schemas and Dockerized container deployments on AWS EC2",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "Redis", "RabbitMQ", "Docker", "AWS EC2"],
  },
];

export const LOBBY_NEWS = [
  {
    tag: "PATCH v1.4.1 · MYTHIC DROP",
    title: "WaveDock (AudioSwitch)",
    body: "Dynamic Island audio switcher for Windows & Linux. Per-app split routing, 0–350 ms loopback sync, and ~0% idle CPU.",
    projectId: "wavedock",
    image: "/images/fortnite/item-wavedock.svg",
  },
  {
    tag: "LEGENDARY · COMPUTER VISION",
    title: "AI Floorplan → 3D Generator",
    body: "YOLO detection + geometric extraction pipeline turning flat architectural floorplans into procedural 3D structures.",
    projectId: "floorplan-3d",
    image: "/images/fortnite/item-floorplan.svg",
  },
  {
    tag: "SEASON QUEST · SRI LANKA TELECOM",
    title: "40% Faster Enterprise APIs",
    body: "Restructured SQL queries, RBAC middleware for 8+ roles, and React prefetching across production assessor panels.",
    projectId: "taskflow-ai",
    image: "/images/fortnite/item-taskflow.svg",
  },
];

export const DAILY_QUESTS = [
  {
    title: "Ship cross-platform Windows & Linux audio engine",
    xp: "25,000 XP",
    progress: "1 / 1",
  },
  {
    title: "Cut SLT API response latency by ~40%",
    xp: "25,000 XP",
    progress: "1 / 1",
  },
  {
    title: "Enforce PR CI + Code Reviews on main",
    xp: "25,000 XP",
    progress: "1 / 1",
  },
];

export const EXPERIENCE = [
  {
    role: "Software Engineer Intern",
    company: "Sri Lanka Telecom",
    location: "Colombo, Sri Lanka",
    period: "Jun 2025 – May 2026",
    highlights: [
      "Engineered RESTful Node.js & Express endpoints for the Smart Employee System supporting RBAC-controlled assessment workflows across 8+ user roles.",
      "Implemented JWT authentication with middleware-level route protection and dynamic permission resolution across admin and assessor panels.",
      "Optimized React assessor panels with local caching, parallel prefetching, and debounced queries, and restructured SQL queries + pagination to reduce average API response time by ~40%.",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "BSc (Hons) in Computer Science",
    institution: "University of Westminster, UK (at IIT, Sri Lanka)",
    period: "Jan 2023 – Present",
    detail: "Software Engineering, Database Systems, Algorithms & Data Structures, OOP",
  },
  {
    degree: "Foundation Certificate in Higher Education IT",
    institution: "Informatics Institute of Technology, Sri Lanka",
    period: "Jan 2023 – Sep 2023",
    detail: "Distinction",
  },
];

export const STACK_GROUPS = [
  {
    index: "01",
    title: "Systems & Backend",
    fortniteTitle: "Heavy Weapons · Backend",
    description: "APIs, desktop audio engines, concurrency, and service boundaries.",
    items: ["C# / .NET 8", "Node.js / Express", "NestJS", "Java / Spring Boot", "FastAPI", "PostgreSQL", "Redis", "RabbitMQ"],
  },
  {
    index: "02",
    title: "Frontend & Desktop UI",
    fortniteTitle: "Mobility · Interfaces",
    description: "Accessible web interfaces and cross-platform native desktop shells.",
    items: ["TypeScript", "React 19", "Next.js 15", "WPF", "Avalonia UI", "Tailwind CSS", "CSS Modules", "Socket.IO"],
  },
  {
    index: "03",
    title: "AI, Vision & Infra",
    fortniteTitle: "Utility · AI & Cloud",
    description: "Applied ML pipelines, containerization, and automated delivery.",
    items: ["Python", "PyTorch", "YOLO / OpenCV", "Docker", "GitHub Actions", "WSO2 API Manager", "AWS EC2", "xUnit"],
  },
];

export const PLAYBOOK = [
  {
    index: "01",
    title: "Map the failure modes first",
    fortniteTitle: "Scout the Storm Circle",
    detail: "Define inputs, permissions, state transitions, and edge cases before writing the first endpoint or component.",
  },
  {
    index: "02",
    title: "Keep boundaries crisp",
    fortniteTitle: "Clean Build Grid",
    detail: "Separate transport, domain logic, and persistence behind typed contracts so modules stay testable and replaceable.",
  },
  {
    index: "03",
    title: "Verify under real constraints",
    fortniteTitle: "Test in Live Zone",
    detail: "Profile latency, memory, and idle CPU on real workloads—like keeping WaveDock at ~0% CPU when audio pauses.",
  },
];
