import resumePdf from '../mohammad_Abdullah_resume.pdf'

export type NavItem = {
  id: 'home' | 'work' | 'experience' | 'about' | 'contact'
  label: string
}

export type ProjectCategory =
  | 'All'
  | 'Systems & Security'
  | 'AI & ML'
  | 'Full-Stack'

export type ProjectLink = {
  label: string
  href: string
}

export type FeaturedProject = {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  context: string
  summary: string
  highlights: string[]
  stack: string[]
  links: ProjectLink[]
}

export type OtherProject = {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  summary: string
  stack: string[]
  links: ProjectLink[]
}

export type ExperienceItem = {
  company: string
  role: string
  location: string
  period: string
  bullets: string[]
}

export type EducationItem = {
  institution: string
  degree: string
  location: string
  period: string
  note?: string
}

export type SkillGroup = {
  category: string
  items: string[]
}

export type AwardItem = {
  title: string
  detail: string
}

export const profile = {
  name: 'Mohammad Abdullah',
  shortName: 'M. Abdullah',
  location: 'Lahore, Pakistan',
  role: 'Computer Science Student · Systems, Security & Applied AI',
  status:
    'B.S. CS @ ITU Lahore · Ex-SWE (AI/ML) Intern @ Nextbridge · Co-building Nuqs',
  summary:
    'Building practical security tooling in Go, local-first AI and RAG pipelines, and full-stack web applications with clean architecture and dependable engineering.',
} as const

export const links = {
  email: 'abdullahniaz27@gmail.com',
  github: 'https://github.com/MohdAbduuu',
  linkedin: 'https://linkedin.com/in/mohammad-abdullah07',
  resume: resumePdf,
} as const

export const navItems: NavItem[] = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const projectCategories: ProjectCategory[] = [
  'All',
  'Systems & Security',
  'AI & ML',
  'Full-Stack',
]

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'nuqs',
    title: 'Nuqs',
    category: 'Systems & Security',
    context: '2026 · Final Year Project',
    summary:
      'Open-source, non-overengineered vulnerability assessment tool built in Go on top of Nmap (Apache-2.0, zero external core dependencies, ~97% test coverage).',
    highlights: [
      'Built the dual-theme minimal Web UI, dev server, check library cards, and finding timeline across scans.',
      'Implemented SQLite-backed accounts and 2-role RBAC plus HTTPS/TLS network serving with self-signed or custom certificates.',
      'Authored read-only service checks including Redis unauthenticated-access detection (redis-no-auth).',
    ],
    stack: ['Go', 'Nmap', 'SQLite', 'TLS', 'RBAC', 'Web UI'],
    links: [
      { label: 'GitHub', href: 'https://github.com/nuqs-org/nuqs' },
      { label: 'Docs', href: 'https://nuqs-org.github.io/nuqs/' },
    ],
  },
  {
    id: 'ai-cctv-vms',
    title: 'AI CCTV VMS',
    category: 'AI & ML',
    context: '2026 · Nextbridge Internship',
    summary:
      'Offline, privacy-first Video Management System combining real-time theft detection, natural-language footage search, and automated HTML email alerts.',
    highlights: [
      'Merged YOLOv8, ByteTrack, and 17-point COCO pose tracking with local Qwen2.5-VL (Ollama) and Florence-2 fallback into a composite threat score.',
      'Enabled plain-English video search via OpenCLIP and SBERT embeddings indexed in FAISS, paired with a local Web VMS and authenticated Admin Portal.',
    ],
    stack: ['Python', 'YOLOv8', 'Qwen2.5-VL', 'OpenCLIP', 'FAISS', 'SQLite'],
    links: [{ label: 'GitHub', href: 'https://github.com/MohdAbduuu/cctv' }],
  },
  {
    id: 'nexus-ai',
    title: 'Nexus-AI',
    category: 'AI & ML',
    context: '2026 · Nextbridge Internship',
    summary:
      'Local-first, completely offline RAG document Q&A assistant for private PDF and text archives with enterprise-style access controls.',
    highlights: [
      'Unified FastAPI service orchestrating ChromaDB vector storage, all-MiniLM-L6-v2 embeddings, and local llama-cpp-python (Qwen2.5-1.5B GGUF) inference.',
      'Hardened with bcrypt password hashing, JWT session auth, TOTP two-factor authentication (2FA), and Admin/Standard RBAC.',
    ],
    stack: ['Python', 'FastAPI', 'ChromaDB', 'llama.cpp', 'JWT', 'RBAC / 2FA'],
    links: [
      { label: 'GitHub', href: 'https://github.com/MohdAbduuu/Nexus-AI' },
    ],
  },
  {
    id: 'sentimentiq',
    title: 'SentimentIQ',
    category: 'Full-Stack',
    context: '2026 · Nextbridge Internship',
    summary:
      'Full-stack customer feedback and review sentiment analytics platform powered by a deployed RoBERTa NLP microservice.',
    highlights: [
      'Dockerized FastAPI service serving cardiffnlp/twitter-roberta-base-sentiment-latest on Render, paired with a Next.js 15 + TypeScript + Recharts dashboard on Vercel.',
      'Supports instant single-text inference, bulk CSV processing, Supabase Auth with email verification, and Postgres Row Level Security.',
    ],
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'RoBERTa', 'Supabase', 'Docker'],
    links: [
      { label: 'GitHub', href: 'https://github.com/MohdAbduuu/SentimentIQ' },
    ],
  },
  {
    id: 'ticket-auto-resolver',
    title: 'Intelligent Ticket Auto-Resolver',
    category: 'AI & ML',
    context: '2026 · Nextbridge Internship',
    summary:
      'Offline multilingual support-ticket triage engine that semantically matches incoming issues against historical resolutions.',
    highlights: [
      'Uses paraphrase-multilingual-MiniLM-L12-v2 embeddings and persistent ChromaDB collections across multiple languages on CPU.',
      'Three-tier confidence router: Auto-Resolve (>= 82%), Agent Suggest (60–75%), and Human Escalation (< 60%).',
    ],
    stack: ['Python', 'ChromaDB', 'Sentence-Transformers', 'NLP'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/MohdAbduuu/Ticket-Auto-Resolver',
      },
    ],
  },
]

export const otherProjects: OtherProject[] = [
  {
    id: 'traffic-sign-classifier',
    title: 'Traffic Sign Classifier',
    category: 'AI & ML',
    summary:
      'Convolutional neural network trained on 50,000+ GTSRB images achieving 95% test accuracy using data augmentation and image preprocessing for lighting and angle variations.',
    stack: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/MohdAbduuu/Traffic-Sign-Classification',
      },
    ],
  },
  {
    id: 'mock-ai',
    title: 'Mock AI',
    category: 'AI & ML',
    summary:
      'Interactive LLM mock interview simulator supporting GPT-4, Gemini, and Llama-3 with speech recognition, TTS feedback, follow-ups, and visual scoring.',
    stack: ['Python', 'Streamlit', 'LangChain', 'OpenAI API'],
    links: [
      { label: 'GitHub', href: 'https://github.com/MohdAbduuu/Mock_AI' },
    ],
  },
  {
    id: 'beats-rustmart',
    title: 'Beats (RustMart)',
    category: 'Full-Stack',
    summary:
      'Music store single-page application compiled to WebAssembly with yew-router dynamic navigation, cart state management, and a responsive catalog.',
    stack: ['Rust', 'WebAssembly', 'Yew'],
    links: [{ label: 'GitHub', href: 'https://github.com/MohdAbduuu/Beats' }],
  },
  {
    id: 'abduauth',
    title: 'AbduAuth',
    category: 'Systems & Security',
    summary:
      'Python and MySQL authentication backend implementing secure password hashing, password history checks, login attempt auditing, and 2FA.',
    stack: ['Python', 'MySQL', '2FA'],
    links: [{ label: 'GitHub', href: 'https://github.com/MohdAbduuu/auth' }],
  },
]

export const experience: ExperienceItem[] = [
  {
    company: 'Nextbridge',
    role: 'Software Engineering Intern (AI/ML)',
    location: 'Lahore, Pakistan',
    period: 'Jul 2026 – Aug 2026',
    bullets: [
      'Built an AI-powered CCTV system using YOLOv8 and Qwen2.5-VL for real-time theft detection, integrating OpenCLIP and FAISS for natural-language video search and automated alerting.',
      'Developed SentimentIQ, deploying a RoBERTa NLP model via FastAPI with a Next.js dashboard, Supabase auth, and Postgres storage on Vercel and Render.',
      'Engineered Nexus-AI, an offline RAG system for document Q&A using FastAPI, ChromaDB, and sentence-transformers with local LLM inference, secured via JWT and RBAC.',
      'Architected an Intelligent Ticket Auto-Resolver using multilingual embeddings and ChromaDB to triage support tickets via a three-tier confidence routing system.',
    ],
  },
]

export const education: EducationItem[] = [
  {
    institution: 'Information Technology University (ITU)',
    degree: 'B.S. in Computer Science',
    location: 'Lahore, Pakistan',
    period: '2023 – Present',
    note: 'Final Year Project: Nuqs — open-source Go vulnerability assessment tool on top of Nmap.',
  },
  {
    institution: 'International School of Pakistan',
    degree: 'O / A Levels',
    location: 'Khaitan, Kuwait',
    period: '2019 – 2023',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: [
      'Go',
      'Python',
      'SQL',
      'C++',
      'C#',
      'Rust',
      'TypeScript',
      'JavaScript',
    ],
  },
  {
    category: 'AI / ML & Data',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'Pandas',
      'YOLOv8',
      'OpenCLIP',
      'RAG',
      'ChromaDB',
      'FAISS',
    ],
  },
  {
    category: 'Web & APIs',
    items: [
      'FastAPI',
      'Flask',
      'Next.js',
      'React',
      'Streamlit',
      'LangChain',
      'Supabase',
      'Yew (WASM)',
    ],
  },
  {
    category: 'Tools & Infra',
    items: [
      'Docker',
      'Git',
      'PostgreSQL',
      'SQLite',
      'Vercel',
      'Render',
      'JWT / RBAC / TLS',
    ],
  },
]

export const awards: AwardItem[] = [
  {
    title: 'NASA Space Apps Challenge',
    detail:
      'Global Nominee and collaborator in a distributed, high-performing technical team.',
  },
  {
    title: 'IBM Data Science Professional Certificate',
    detail:
      'Validated expertise in data analysis, visualization, and machine learning workflows.',
  },
  {
    title: 'IBM Qiskit Fall Fest Mentor',
    detail:
      'Provided technical mentorship on quantum algorithms and Qiskit workflows.',
  },
]
