export const profile = {
  name: "Suraj Kumar Rawani",
  shortName: "Suraj",
  role: "AI/ML Engineer",
  location: "New Delhi, India",
  openLocations:
    "Pune · Bangalore · Noida · Delhi · Gurugram · Hyderabad · Chennai",
  email: "rawanisuraj1919@gmail.com",
  phone: "+91 7061205601",
  summary:
    "I build Generative AI applications, RAG pipelines, LLM evaluation workflows, backend services, and Physical AI/robotics data pipelines with Python, LangChain, and FastAPI.",
  about:
    "AI/ML Engineer based in New Delhi with 1+ year of hands-on experience in Generative AI applications, RAG pipelines, LLM evaluation, and robotics data.",
  linkedin: "https://www.linkedin.com/in/suraj-kumar-rawani-0483b7298/",
  github: "https://github.com/SurajRawani1919",
  photo: import.meta.env.BASE_URL + "photo.png",
  heroPhoto: import.meta.env.BASE_URL + "media/hero-portrait.jpg?v=16",
  heroVideo: import.meta.env.BASE_URL + "media/hero-intro.mp4?v=16",
  resume: import.meta.env.BASE_URL + "Suraj_Kumar_Rawani_Resume.pdf",
  // Free key from https://web3forms.com (tied to profile.email)
  web3formsAccessKey: "",
};

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const stackHighlights = [
  { label: "Python", icon: "python" },
  { label: "LangChain", icon: "langchain" },
  { label: "RAG / LLMs", icon: "rag" },
];

export const skillGroups = [
  {
    title: "Programming & Data",
    items: ["Python", "SQL", "Pandas", "NumPy"],
  },
  {
    title: "Generative AI & NLP",
    items: [
      "Generative AI",
      "LLMs",
      "NLP",
      "RAG",
      "Prompt Engineering",
      "Embeddings",
      "LLM Evaluation",
      "Agentic AI",
    ],
  },
  {
    title: "AI Frameworks",
    items: ["LangChain", "Hugging Face", "FAISS", "Scikit-learn", "Streamlit"],
  },
  {
    title: "Machine Learning & Computer Vision",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Data Pipelines",
      "Data Processing",
    ],
  },
  {
    title: "Physical AI & Robotics",
    items: [
      "Robotic Teleoperation",
      "Multimodal Sensor Data",
      "Camera & IMU Integration",
      "Robotics Data Collection",
    ],
  },
  {
    title: "Backend, Databases & Deployment",
    items: [
      "FastAPI",
      "REST APIs",
      "Vector Databases",
      "Docker",
      "Git/GitHub",
      "CI/CD",
      "Linux",
      "Shell/Bash",
      "YAML",
      "Databricks",
    ],
  },
  {
    title: "AI Coding Assistants & Developer Tools",
    items: ["ChatGPT", "Claude", "Claude Code", "Cursor", "VS Code", "GitHub Copilot"],
  },
];

export const processSteps = [
  {
    num: "01",
    title: "Research",
    body: "I start by understanding goals, data constraints, and evaluation criteria before any model work starts.",
    accent: true,
  },
  {
    num: "02",
    title: "Design",
    body: "I plan the RAG architecture, prompts, and agent workflows around results that can be measured.",
    accent: false,
  },
  {
    num: "03",
    title: "Develop",
    body: "I build the backend and the interactive app with Python, LangChain, FastAPI, and Streamlit.",
    accent: true,
  },
  {
    num: "04",
    title: "Deploy",
    body: "I test, package with Docker and CI/CD, and keep evaluating once it is running.",
    accent: true,
  },
];

export const projects = [
  {
    num: "01",
    title: "Project Insight — Machine Learning Training",
    body: "Designed a reproducible, leakage-safe training task for a sequence classifier on industrial sensor telemetry for predictive maintenance — with machine-level holdouts, temporal cutoffs, masking for irregular data, and programmatically verifiable outputs.",
    tags: ["Python", "NumPy", "Pandas", "PyArrow", "Parquet", "pytest", "Docker"],
    github: null,
  },
  {
    num: "02",
    title: "AgentGuard — Agent Reliability Evaluation",
    body: "Evidence-driven evaluation platform for autonomous AI agents. Multi-stage pipeline verifies tool traces, semantic entailment, and critical failures instead of relying on a single LLM-as-a-Judge pass.",
    tags: ["Python", "Agent Evaluation", "Streamlit", "Trajectories", "Deterministic Verifiers"],
    github: "https://github.com/SurajRawani1919/agentguard-eval",
  },
  {
    num: "03",
    title: "NVIDIA SysBench — LLM Instruction Following",
    body: "Designed multi-turn, constraint-driven evaluation tasks to benchmark LLMs on instruction-following, reasoning stability, and safe refusal — scored with CSR, ISR, and SSR metrics.",
    tags: ["LLM Evaluation", "Prompt Engineering", "Multi-Turn Reasoning", "Alignment"],
    github: null,
  },
  {
    num: "04",
    title: "RAG LLM App (Gemini + Streamlit)",
    body: "Document Q&A with ingestion, embeddings, and vector retrieval. Users upload docs and chat over grounded context via a Streamlit interface powered by LangChain and Gemini/Hugging Face models.",
    tags: ["Python", "LangChain", "FAISS", "Gemini", "Streamlit", "RAG"],
    github:
      "https://github.com/SurajRawani1919/RAG-Retrieval-Augmented-Generation-with-Gemini-Streamlit",
  },
  {
    num: "05",
    title: "Agentic HR Chatbot",
    body: "Planner-based HR assistant that routes between policy RAG (FAISS + citations), public holiday APIs, and direct Gemini answers for general HR questions.",
    tags: ["Agentic AI", "Gemini", "FAISS", "LangChain", "Streamlit"],
    github: "https://github.com/SurajRawani1919/Agentic-HR-Chatbot",
  },
  {
    num: "06",
    title: "Handshake AI — Project Dynamo (Terminal-Bench)",
    body: "Built Dockerized terminal coding tasks for AI agent evaluation — Dockerfile, task.toml, Harbor CLI validation, and automated tests for coding, debugging, and CLI workflows.",
    tags: ["Docker", "AI Evaluation", "CLI", "Python", "Benchmarking"],
    github: "https://github.com/SurajRawani1919/Project-Dynamo-assessment",
  },
  {
    num: "07",
    title: "ATS Resume Analyzer",
    body: "Streamlit ATS tool that parses PDFs, scores resumes against job descriptions with Gemini, and surfaces match insights for hiring workflows.",
    tags: ["Python", "Streamlit", "Gemini", "PyPDF2", "NLP"],
    github: "https://github.com/SurajRawani1919/ATS-Project",
  },
  {
    num: "08",
    title: "Gesture-Controlled 3D",
    body: "Browser hand-tracking demo: MediaPipe landmarks drive a Three.js scene — dual-hand gestures to move objects and swipe between visual modes via webcam.",
    tags: ["JavaScript", "Three.js", "MediaPipe", "WebGL", "Vite"],
    github: "https://github.com/SurajRawani1919/gesture-controlled-3d",
  },
  {
    num: "09",
    title: "NLP Automation Studio",
    body: "End-to-end Streamlit NLP pipeline — upload data, stem/lemmatize, vectorize (Count/TF-IDF), train Naive Bayes, and visualize confusion matrices, word clouds, and sentiment.",
    tags: ["Python", "Streamlit", "NLTK", "Scikit-learn", "NLP"],
    github: "https://github.com/SurajRawani1919/nlp-automation",
  },
];

export const experience = [
  {
    badge: "Full-time",
    title: "AI/ML Engineer",
    org: "Jupiter AI Labs, Noida",
    dates: "Sep 2025 – Present",
    skills: [
      "Machine Learning",
      "Data Pipelines",
      "Model Evaluation",
      "Backend Services",
    ],
    tech: ["Python", "SQL", "Docker", "Databricks", "Git"],
  },
  {
    // The resume lists no employer, dates or tools for this role; add org, dates, badge or tech to show them.
    title: "AI Research & Evaluation Specialist",
    skills: [
      "Research Task Design for AI Agents",
      "Multi-Source Fact Verification",
      "Structured Research Workflows",
      "Answer & Evidence Quality Review",
      "Reasoning Error Analysis",
    ],
  },
  {
    badge: "Internship",
    title: "Data Scientist Intern",
    org: "Regex Software Services, Jaipur",
    dates: "Nov 2024 – May 2025",
    skills: [
      "Data Collection",
      "Preprocessing",
      "Data Analysis",
      "ML Workflows",
    ],
    tech: ["Python", "SQL", "Pandas", "NumPy"],
  },
  {
    badge: "Contract",
    title: "AI Evaluation — Project Dynamo",
    org: "Handshake AI",
    dates: "Jul 2026 – Oct 2026",
    skills: [
      "Agent Benchmarking",
      "Task Design",
      "Docker Environments",
      "Automated Testing",
    ],
    tech: ["Python", "Docker", "Harbor CLI", "CLI"],
  },
];

export const education = [
  {
    title: "MCA — Chandigarh University",
    meta: "Jun 2025 — Expected 2027",
  },
  {
    title: "BCA — Suresh Gyan Vihar University",
    meta: "Jun 2022 — Apr 2025",
  },
];

export const leadership = [
  {
    badge: "Contract",
    title: "Handshake AI — Project Dynamo",
    role: "AI evaluation contributor",
    body: "Designed Dockerized Terminal-Bench tasks for AI agent evaluation, including automated tests, Harbor CLI validation, and instruction-following scenarios.",
  },
  {
    badge: "Open Source",
    title: "Public AI/ML Repositories",
    role: "Builder & maintainer",
    body: "Published and maintained RAG apps, agentic chatbots, and NLP tools on GitHub to share practical Generative AI workflows with the developer community.",
  },
  {
    badge: "Community",
    title: "LLM Evaluation & Agentic AI Practice",
    role: "Peer collaborator",
    body: "Collaborated on LLM instruction-following benchmarks and agent reliability evaluation workflows, focusing on measurable, reproducible AI systems.",
  },
];

export const softSkills = [
  {
    title: "Leadership",
    icon: "leadership",
    body: "Guiding teams, managing tasks, and driving project completion with shared vision.",
  },
  {
    title: "Public Speaking",
    icon: "speaking",
    body: "Confident stage presence — delivering articulate technical ideas in demos and reviews.",
  },
  {
    title: "Team Collaboration",
    icon: "collab",
    body: "Collaborating across fields — shipping RAG systems, agents, and evaluation pipelines in sync.",
  },
  {
    title: "Communication",
    icon: "comms",
    body: "Clear, concise, and structured interactions in both business and technical contexts.",
  },
  {
    title: "Problem Solving",
    icon: "solve",
    body: "Breaking down complex AI failures into measurable checks, root causes, and reliable fixes.",
  },
  {
    title: "Adaptability",
    icon: "adapt",
    body: "Learning new models, tools, and frameworks quickly as Generative AI workflows evolve.",
  },
  {
    title: "Attention to Detail",
    icon: "detail",
    body: "Careful prompt design, constraint checks, and evaluation criteria that keep systems trustworthy.",
  },
  {
    title: "Time Management",
    icon: "time",
    body: "Balancing research, development, and delivery so projects ship on schedule without cutting quality.",
  },
];

export const certifications = [
  {
    title: "Fine-Tuning for LLMs: from Beginner to Advanced",
    issuer: "LinkedIn — March 2026",
  },
  {
    title:
      "Advanced LLMs with Retrieval Augmented Generation (RAG): Practical Projects for AI Applications",
    issuer: "LinkedIn — February 2026",
  },
  {
    title: "Intro to Snowflake for Devs, Data Scientists, Data Engineers",
    issuer: "LinkedIn — February 2026",
  },
  {
    title: "Databricks Fundamentals Accreditation",
    issuer: "Databricks",
  },
];
