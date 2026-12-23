import {
  html,
  css,
  javascript,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  git2,
  python,
  java,
  sql,
  postman,
  dsa,
  Fend,
  Bend,
  dataanalysis,
  threejs,
  pl,
  webd,
  database,
  tools,
} from "../assets";

export const profile = {
  name: "Ritik Kumar",
  shortName: "RITIK",
  brand: "RITIK.DEV",
  role: "Full Stack & AI/RAG Developer",
  tagline:
    "Full Stack & AI/RAG Developer building scalable web applications, enterprise retrieval pipelines, and distributed backend systems.",
  email: "ritikkr274@gmail.com",
  phone: "+91-9142091917",
  phoneHref: "tel:+919142091917",
  location: "Vellore Institute of Technology (2023–2027)",
  links: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
    leetcode: "https://leetcode.com/",
    portfolio: "#",
  },
};

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "tech", title: "Skills" },
  { id: "work", title: "Projects" },
  { id: "education", title: "Education" },
  { id: "contact", title: "Contact" },
];

const services = [
  {
    title: "Full Stack Development",
    subtitle: "React.js, Node.js, FastAPI & Tailwind CSS",
    icon: Fend,
  },
  {
    title: "AI & RAG Systems",
    subtitle: "Hybrid Search (BM25 + Qdrant), LangChain & LLMs",
    icon: dataanalysis,
  },
  {
    title: "Distributed Backends",
    subtitle: "REST APIs, Redis, BullMQ, PostgreSQL & SSE",
    icon: Bend,
  },
  {
    title: "Data Structures & Algorithms",
    subtitle: "Java, Python, OOP & Competitive Programming",
    icon: dsa,
  },
];

const technologies = [
  { name: "HTML 5", icon: html },
  { name: "CSS 3", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "React JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node JS", icon: nodejs },
  { name: "Python", icon: python },
  { name: "Java", icon: java },
  { name: "MongoDB", icon: mongodb },
  { name: "SQL", icon: sql },
  { name: "Git", icon: git },
  { name: "GitHub", icon: git2 },
  { name: "Postman", icon: postman },
  { name: "Three JS", icon: threejs },
];

const skillCategories = [
  {
    title: "Languages",
    accent: "from-emerald-400 to-teal-500",
    items: ["Java", "Python", "SQL", "JavaScript"],
  },
  {
    title: "Web Tools & Backend",
    accent: "from-sky-400 to-blue-500",
    items: [
      "HTML",
      "CSS",
      "Tailwind CSS",
      "React.js",
      "Node.js",
      "FastAPI",
      "RESTful APIs",
      "JWT Authentication",
      "Middleware",
    ],
  },
  {
    title: "AI / RAG",
    accent: "from-purple-400 to-pink-500",
    items: [
      "Retrieval-Augmented Generation",
      "Hybrid Search (BM25 + Semantic)",
      "Reciprocal Rank Fusion (RRF)",
      "Cross-Encoder Reranking",
      "LangChain",
      "Prompt Engineering",
      "Gemini Vision & PyMuPDF",
      "ML Fundamentals",
    ],
  },
  {
    title: "Databases & Queues",
    accent: "from-amber-400 to-orange-500",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Qdrant (Vector DB)", "Redis", "BullMQ"],
  },
  {
    title: "Core Concepts",
    accent: "from-cyan-400 to-indigo-500",
    items: [
      "SDLC",
      "Agile / Scrum",
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Software Testing (API & Unit)",
      "Technical Documentation",
      "Code Reviews",
    ],
  },
  {
    title: "Developer Tools",
    accent: "from-green-400 to-emerald-500",
    items: ["Git", "GitHub", "Postman", "Vercel", "Render", "Cursor", "Antigravity"],
  },
  {
    title: "Currently Learning",
    accent: "from-fuchsia-400 to-violet-500",
    items: ["System Design", "Agentic Workflows"],
  },
];

const workExperiences = [
  {
    role: "Software Developer Intern - Osdag",
    company: "Open Steel Design and graphics",
    date: "Dec 2025 – July 2026",
    location: "Remote",
    summary:
      "Contributing to full-stack product engineering, frontend architecture, data ingestion workflows, and team code quality for Osdag's engineering application.",
    points: [
      "Engineered an Excel upload and parsing workflow with automatic schema mapping, enabling seamless transfer of spreadsheet data into relevant application sections reducing page by page manual entry.",
      "Architected responsive React.js frontend components with reusable design patterns and a theming system, improving component reusability and reducing CSS bundle size through Tailwind CSS optimization.",
      "Implemented activity logging middleware for recording timestamped user actions for audit trails and as a foundation for product analytics.",
      "Demonstrated technical ownership by conducting code reviews and managing task prioritization for 3-member development team.",
    ],
    highlights: [
      "Automated Excel-to-App Data Ingestion",
      "Reusable Theming & Smaller CSS Bundle",
      "Audit-Ready Logging Middleware",
      "Code Reviews for 3-Member Team",
    ],
    tags: ["React.js", "Tailwind CSS", "Middleware", "Excel Parsing", "Code Reviews"],
  },
];

const skillsTimeline = [
  {
    title: "Programming Languages",
    subtitle: "Core languages for backend, systems, and DSA",
    icon: pl,
    iconBg: "#1a2e2b",
    items: [
      { name: "Java", logo: java },
      { name: "Python", logo: python },
      { name: "SQL", logo: sql },
      { name: "JavaScript", logo: javascript },
    ],
  },
  {
    title: "Web Tools & Backend",
    subtitle: "Modern responsive UIs, APIs, auth, and middleware",
    icon: webd,
    iconBg: "#172554",
    items: [
      { name: "HTML5", logo: html },
      { name: "CSS3", logo: css },
      { name: "Tailwind CSS", logo: tailwind },
      { name: "React.js", logo: reactjs },
      { name: "Node.js", logo: nodejs },
      { name: "FastAPI", badge: "API" },
      { name: "RESTful APIs", badge: "REST" },
      { name: "JWT Auth", badge: "JWT" },
      { name: "Middleware", badge: "MW" },
    ],
  },
  {
    title: "AI / RAG",
    subtitle: "Hybrid retrieval, reranking, and multimodal pipelines",
    icon: dataanalysis,
    iconBg: "#3b0764",
    items: [
      { name: "RAG", badge: "RAG" },
      { name: "Hybrid Search (BM25 + Semantic)", badge: "BM25" },
      { name: "Reciprocal Rank Fusion", badge: "RRF" },
      { name: "Cross-Encoder Reranking", badge: "XE" },
      { name: "LangChain", badge: "LC" },
      { name: "Prompt Engineering", badge: "PE" },
      { name: "Gemini Vision & PyMuPDF", badge: "VLM" },
      { name: "ML Fundamentals", badge: "ML" },
    ],
  },
  {
    title: "Databases & Queues",
    subtitle: "Relational, NoSQL, vector search, and async job queues",
    icon: database,
    iconBg: "#451a03",
    items: [
      { name: "MySQL", logo: sql },
      { name: "MongoDB", logo: mongodb },
      { name: "PostgreSQL", badge: "PG" },
      { name: "Qdrant (Vector DB)", badge: "QD" },
      { name: "Redis", badge: "RD" },
      { name: "BullMQ", badge: "BQ" },
    ],
  },
  {
    title: "Developer Tools & Platforms",
    subtitle: "Version control, API testing, deployment, and AI editors",
    icon: tools,
    iconBg: "#052e16",
    items: [
      { name: "Git", logo: git },
      { name: "GitHub", logo: git2 },
      { name: "Postman", logo: postman },
      { name: "Vercel", badge: "VC" },
      { name: "Render", badge: "RN" },
      { name: "Cursor", badge: "CR" },
      { name: "Antigravity", badge: "AG" },
    ],
  },
  {
    title: "Core Concepts",
    subtitle: "Software engineering fundamentals and collaboration",
    icon: dsa,
    iconBg: "#1e1b4b",
    items: [
      { name: "SDLC", badge: "SDLC" },
      { name: "Agile / Scrum", badge: "AG" },
      { name: "OOP", badge: "OOP" },
      { name: "Data Structures & Algorithms", badge: "DSA" },
      { name: "Software Testing (API & Unit)", badge: "TEST" },
      { name: "Technical Documentation", badge: "DOC" },
      { name: "Code Reviews", badge: "PR" },
    ],
  },
  {
    title: "Currently Learning",
    subtitle: "Expanding into large-scale architecture and agents",
    icon: Bend,
    iconBg: "#2e1065",
    items: [
      { name: "System Design", badge: "SYS" },
      { name: "Agentic Workflows", badge: "AI" },
    ],
  },
];

const projects = [
  {
    name: "Enterprise Knowledge Search",
    subtitle: "Backend + RAG",
    year: "2026",
    status: "Live",
    theme: "emerald",
    summary:
      "Enterprise RAG engine for complex multi-hop and cross-document queries with multimodal diagram indexing and streaming cited answers.",
    highlights: [
      "Combined dense vector search (Qdrant) and sparse lexical retrieval (BM25) fused via Reciprocal Rank Fusion (RRF) and Cross-Encoder reranking.",
      "Streamlined pipeline latency with fast-path query routing, dynamic context pruning, and asynchronous SSE streaming for responsive Time-to-First-Token delivery.",
      "Built an automated multimodal vision pipeline using PyMuPDF and Gemini Vision to extract, deduplicate, and index complex architectural diagrams as interactive inline cards.",
      "Developed a FastAPI backend with a versioned re-indexing API and a React UI that renders cited, table-formatted answers.",
    ],
    tags: [
      { name: "React.js", color: "blue-text-gradient" },
      { name: "FastAPI", color: "green-text-gradient" },
      { name: "Qdrant", color: "pink-text-gradient" },
      { name: "BM25", color: "orange-text-gradient" },
      { name: "LLM", color: "blue-text-gradient" },
    ],
    source_code_link: "https://github.com/",
    live_demo_link: "#",
  },
  {
    name: "CodeLens AI",
    subtitle: "AI-Powered Distributed Code Review Platform",
    year: "2026",
    status: "Live",
    theme: "violet",
    summary:
      "Distributed PR review automation system detecting line-level bugs, vulnerabilities, and performance issues with multi-provider LLM fallback.",
    highlights: [
      "Architected and deployed an AI-powered code review automation system processing PRs for line-level bug, vulnerability, and performance detection.",
      "Engineered an asynchronous distributed processing pipeline using BullMQ + Redis with multi-provider fallback when the primary LLM times out.",
      "Reduced LLM API costs through context filtering and batching without compromising review accuracy.",
      "Deployed production-grade infrastructure on Vercel and Render with auto-scaling.",
    ],
    tags: [
      { name: "React.js", color: "blue-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "PostgreSQL", color: "pink-text-gradient" },
      { name: "Redis", color: "orange-text-gradient" },
      { name: "BullMQ", color: "green-text-gradient" },
    ],
    source_code_link: "https://github.com/",
    live_demo_link: "#",
  },
];

const education = [
  {
    institution: "Vellore Institute of Technology",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2023 – 2027",
    score: "CGPA: 9.36 / 10",
  },
  {
    institution: "KCP Siddhartha Adarsh Residential Public School",
    degree: "Senior Secondary",
    period: "Senior Secondary",
    score: "91.4%",
  },
];

const achievements = [
  {
    category: "Certification",
    title: "Oracle Cloud Infrastructure Certified Architect Associate",
    detail: "Verified cloud architecture credential.",
  },
  {
    category: "Hackathon",
    title: "Runner-Up at IIT Madras Smart Student Hostel Hackathon",
    detail: "Recognized among top teams for building an impactful solution.",
  },
  {
    category: "Competitive Programming",
    title: "CodeChef Rating: 1140",
    detail: "Active participant in rated algorithmic contests.",
  },
  {
    category: "Problem Solving",
    title: "LeetCode & GeeksforGeeks",
    detail: "Solved numerous DSA problems across core topics and patterns.",
  },
  {
    category: "Coding Challenges",
    title: "100 Days of Coding & 43 Days Teachers Day Challenge",
    detail: "Completed consistent daily problem-solving streaks.",
  },
];

// Keep empty experiences export for backward compatibility if anything imports it
const experiences = workExperiences;

export {
  services,
  technologies,
  skillCategories,
  skillsTimeline,
  workExperiences,
  experiences,
  projects,
  education,
  achievements,
};
