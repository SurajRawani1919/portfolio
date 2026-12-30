export const profile = {
  name: "Suraj Kumar Rawani",
  shortName: "Suraj",
  role: "AI/ML Engineer",
  location: "New Delhi, India",
  openLocations:
    "Pune, Bangalore, Noida, Delhi, Gurugram, Hyderabad and Chennai",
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
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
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
    title: "Research",
    body: "I start by understanding goals, data constraints, and evaluation criteria before any model work starts.",
  },
  {
    title: "Design",
    body: "I plan the RAG architecture, prompts, and agent workflows around results that can be measured.",
  },
  {
    title: "Develop",
    body: "I build the backend and the interactive app with Python, LangChain, FastAPI, and Streamlit.",
  },
  {
    title: "Deploy",
    body: "I test, package with Docker and CI/CD, and keep evaluating once it is running.",
  },
];

// `hook` is the light line and `title` the heavy line on the poster.
// `sheet` is the poster paper: cream, red or ink. `art` is a file in public/cutouts.
export const projects = [
  {
    hook: "Agents, checked by",
    title: "AgentGuard",
    body: "Evaluation platform for autonomous AI agents. It verifies tool traces, semantic entailment and critical failures instead of trusting a single LLM judge.",
    tags: ["Python", "Agent evaluation", "Streamlit", "Deterministic verifiers"],
    github: "https://github.com/SurajRawani1919/agentguard-eval",
    sheet: "red",
    art: "helmet",
  },
  {
    hook: "Ask your documents with the",
    title: "RAG LLM App",
    body: "Document Q&A with ingestion, embeddings and vector retrieval. Upload files and chat over grounded context.",
    tags: ["LangChain", "FAISS", "Gemini", "Hugging Face", "Streamlit"],
    github:
      "https://github.com/SurajRawani1919/RAG-Retrieval-Augmented-Generation-with-Gemini-Streamlit",
    sheet: "cream",
    art: "book",
  },
  {
    hook: "Sensor data without leaks:",
    title: "Project Insight",
    body: "A reproducible training task for a sequence classifier on industrial telemetry, with machine-level holdouts, temporal cutoffs and masking for irregular data.",
    tags: ["Python", "NumPy", "Pandas", "PyArrow", "pytest", "Docker"],
    github: null,
    sheet: "cream",
    art: "gauge",
  },
  {
    hook: "Exams for coding agents:",
    title: "Project Dynamo",
    body: "Dockerized Terminal-Bench tasks for Handshake AI, with Harbor CLI validation and automated tests for coding, debugging and CLI work.",
    tags: ["Docker", "Python", "Harbor CLI", "Benchmarking"],
    github: "https://github.com/SurajRawani1919/Project-Dynamo-assessment",
    sheet: "ink",
    art: "typewriter",
  },
  {
    hook: "Rules a model must keep:",
    title: "NVIDIA SysBench",
    body: "Multi-turn, constraint-driven tasks that benchmark LLMs on instruction following, reasoning stability and safe refusal, scored with CSR, ISR and SSR.",
    tags: ["LLM evaluation", "Prompt engineering", "Alignment"],
    github: null,
    sheet: "red",
    art: "metronome",
  },
  {
    hook: "Agents go on dates in",
    title: "Pairwise",
    body: "Each person gets an agent that profiles them from public pages, talks to every other agent, then ranks who fits. Every claim carries a quote from its source.",
    tags: ["Python", "TypeScript", "Agentic AI", "Docker"],
    github: "https://github.com/SurajRawani1919/agentic-dating-platform",
    sheet: "cream",
    art: "binoculars",
  },
  {
    hook: "Policy questions go to the",
    title: "Agentic HR Chatbot",
    body: "A planner routes each question to policy RAG with page citations, a public holiday API, or a direct Gemini answer.",
    tags: ["Agentic AI", "Gemini", "FAISS", "LangChain", "Streamlit"],
    github: "https://github.com/SurajRawani1919/Agentic-HR-Chatbot",
    sheet: "ink",
    art: "phone",
  },
  {
    hook: "Move objects by hand in",
    title: "Gesture-Controlled 3D",
    body: "MediaPipe hand landmarks drive a Three.js scene in the browser. Two-hand gestures move objects and swipe between visual modes.",
    tags: ["JavaScript", "Three.js", "MediaPipe", "WebGL"],
    github: "https://github.com/SurajRawani1919/gesture-controlled-3d",
    sheet: "red",
    art: "gauntlet",
  },
  {
    hook: "Resumes, read closely by the",
    title: "ATS Resume Analyzer",
    body: "Parses PDF resumes, scores them against a job description with Gemini and shows where they match.",
    tags: ["Python", "Streamlit", "Gemini", "PyPDF2"],
    github: "https://github.com/SurajRawani1919/ATS-Project",
    sheet: "cream",
    art: "magnifier",
  },
  {
    hook: "Raw text goes into the",
    title: "NLP Automation Studio",
    body: "Upload data, stem or lemmatize, vectorize, train Naive Bayes, then read the confusion matrix, word cloud and sentiment.",
    tags: ["Python", "Streamlit", "NLTK", "Scikit-learn"],
    github: "https://github.com/SurajRawani1919/nlp-automation",
    sheet: "ink",
    art: "typecase",
  },
  {
    hook: "Broken trust, rebuilt:",
    title: "mTLS Trust Graphs",
    body: "A hard Terminal-Bench task. Agents write a C++ pipeline that repairs corrupted trust graphs, verifies them through an API and loads them into PostgreSQL.",
    tags: ["C++", "PostgreSQL", "Flask", "Docker"],
    github: "https://github.com/SurajRawani1919/recover-mtls-trust-graphs-postgresql",
    sheet: "red",
    art: "padlock",
  },
  {
    hook: "Plan the year ahead on",
    title: "Vision 2027",
    body: "An interactive vision board that runs in the browser with no backend and no accounts. Pick life areas, write goals and design the board.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/SurajRawani1919/vision-2027",
    live: "https://surajrawani1919.github.io/vision-2027/",
    sheet: "cream",
    art: "telescope",
  },
];

// Scenes that play on the hero stage, in order. `name` and `prop` label them in the
// editor panels, `art` is a file in public/cutouts, `giant` sets the heavy line behind it.
export const scenes = [
  { id: "hello", name: "the letter", href: "#about", light: "Hi, I’m", heavy: "Suraj.", sheet: "red", art: "portrait", prop: "my photo", from: "zoom", kind: "letter" },
  { id: "post", name: "the envelope", href: "#contact", light: "I wrote to", heavy: "your team.", sheet: "cream", art: null, prop: "sealed letter", from: "up", kind: "post" },
  { id: "stamp", name: "the stamp", href: "#about", light: "Posted from", heavy: "New Delhi.", sheet: "ink", art: null, prop: "my stamp", from: "up", kind: "stamp" },
  { id: "guard", name: "AgentGuard", href: "#helmet", light: "I catch agents that", heavy: "fake it.", sheet: "cream", art: "helmet", prop: "helmet", from: "zoom" },
  { id: "rag", name: "RAG LLM App", href: "#book", light: "I ground answers in", heavy: "real documents.", sheet: "red", art: "book", prop: "open book", from: "left" },
  { id: "sensor", name: "Project Insight", href: "#gauge", light: "I train models on", heavy: "machines.", sheet: "cream", art: "gauge", prop: "gauge", from: "up" },
  { id: "bench", name: "Project Dynamo", href: "#typewriter", light: "I write exams for", heavy: "coding agents.", sheet: "ink", art: "typewriter", prop: "typewriter", from: "down" },
  { id: "rules", name: "SysBench", href: "#metronome", light: "I test if models", heavy: "keep the rules.", sheet: "red", art: "metronome", prop: "metronome", from: "left" },
  { id: "dates", name: "Pairwise", href: "#binoculars", light: "I send agents on", heavy: "DATES", sheet: "cream", art: "binoculars", prop: "binoculars", from: "up", giant: true },
  { id: "hands", name: "Gesture 3D", href: "#gauntlet", light: "I move 3D with", heavy: "bare hands.", sheet: "ink", art: "gauntlet", prop: "gauntlet", from: "zoom" },
  { id: "resume", name: "ATS Analyzer", href: "#magnifier", light: "I read resumes", heavy: "closely.", sheet: "red", art: "magnifier", prop: "magnifier", from: "right" },
  { id: "text", name: "NLP Studio", href: "#typecase", light: "I train models on", heavy: "raw text.", sheet: "cream", art: "typecase", prop: "type case", from: "down" },
  { id: "trust", name: "Trust Graphs", href: "#padlock", light: "I repair", heavy: "broken trust.", sheet: "ink", art: "padlock", prop: "padlock", from: "left" },
  { id: "vision", name: "Vision 2027", href: "#telescope", light: "I plan a year on", heavy: "one board.", sheet: "cream", art: "telescope", prop: "telescope", from: "up" },
  { id: "robot", name: "robotics", href: "#skills", light: "I collect robot", heavy: "DATA", sheet: "red", art: "arm", prop: "robot arm", from: "right", giant: true },
  { id: "call", name: "the call", href: "#contact", light: "Hiring?", heavy: "Write to me.", sheet: "cream", art: "phone", prop: "telephone", from: "up" },
];

export const experience = [
  {
    badge: "Full-time",
    title: "AI/ML Engineer",
    org: "Jupiter AI Labs, Noida",
    dates: "Sep 2025 to now",
    from: "2025-09",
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
    dates: "Nov 2024 to May 2025",
    from: "2024-11",
    to: "2025-05",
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
    title: "AI Evaluation, Project Dynamo",
    org: "Handshake AI",
    dates: "Jul 2026 to Oct 2026",
    from: "2026-07",
    to: "2026-10",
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
    title: "MCA, Chandigarh University",
    short: "MCA",
    meta: "Jun 2025, expected 2027",
    from: "2025-06",
    to: "2027-06",
  },
  {
    title: "BCA, Suresh Gyan Vihar University",
    short: "BCA",
    meta: "Jun 2022 to Apr 2025",
    from: "2022-06",
    to: "2025-04",
  },
];

export const leadership = [
  {
    badge: "Contract",
    title: "Handshake AI, Project Dynamo",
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
    body: "Guiding teams, managing tasks, and driving project completion with shared vision.",
  },
  {
    title: "Public Speaking",
    body: "Confident stage presence, delivering articulate technical ideas in demos and reviews.",
  },
  {
    title: "Team Collaboration",
    body: "Collaborating across fields, shipping RAG systems, agents, and evaluation pipelines in sync.",
  },
  {
    title: "Communication",
    body: "Clear, concise, and structured interactions in both business and technical contexts.",
  },
  {
    title: "Problem Solving",
    body: "Breaking down complex AI failures into measurable checks, root causes, and reliable fixes.",
  },
  {
    title: "Adaptability",
    body: "Learning new models, tools, and frameworks quickly as Generative AI workflows evolve.",
  },
  {
    title: "Attention to Detail",
    body: "Careful prompt design, constraint checks, and evaluation criteria that keep systems trustworthy.",
  },
  {
    title: "Time Management",
    body: "Balancing research, development, and delivery so projects ship on schedule without cutting quality.",
  },
];

export const certifications = [
  {
    title: "Fine-Tuning for LLMs: from Beginner to Advanced",
    issuer: "LinkedIn, March 2026",
  },
  {
    title:
      "Advanced LLMs with Retrieval Augmented Generation (RAG): Practical Projects for AI Applications",
    issuer: "LinkedIn, February 2026",
  },
  {
    title: "Intro to Snowflake for Devs, Data Scientists, Data Engineers",
    issuer: "LinkedIn, February 2026",
  },
  {
    title: "Databricks Fundamentals Accreditation",
    issuer: "Databricks",
  },
];

// Required by the photo licences: keep this list on the page.
export const photoCredits = [
  { by: "Cleveland Museum of Art, book", licence: "CC0", url: "https://clevelandart.org/art/1942.152" },
  { by: "helmet", licence: "CC0", url: "https://clevelandart.org/art/1916.1502" },
  { by: "mitten gauntlet", licence: "CC0", url: "https://clevelandart.org/art/1916.2081" },
  { by: "elbow gauntlet", licence: "CC0", url: "https://clevelandart.org/art/1916.1082" },
  { by: "perpetualplum, gauge", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/14277117@N03/3014103151" },
  { by: "Ken30684, metronome", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/19886767@N00/416860012" },
  { by: "Image Catalog, typewriter", licence: "CC0", url: "https://www.flickr.com/photos/132795455@N08/18802224921" },
  { by: "Images_of_Money, magnifying glass", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/59937401@N07/5857999234" },
  { by: "Phillip Pessar, telephone", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/25955895@N03/30042939706" },
  { by: "wilhei55, type case", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/86399392@N00/109403659" },
  { by: "rawpixel, binoculars", licence: "CC0", url: "https://www.rawpixel.com/image/6259787/image-vintage-public-domain-art" },
  { by: "Futurilla, padlock", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/52067454@N00/8531081013" },
  { by: "Jose and Roxanne, telescope", licence: "CC BY 2.0", url: "https://www.flickr.com/photos/53196116@N00/3447534527" },
];
