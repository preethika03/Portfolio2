export interface ProjectVideo {
  src: string;
  poster: string;
  title: string;
  durationLabel: string;
  caption: string;
}

export interface PrimaryProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  stack: string[];
  description: string;
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewImage?: string;
  schematicType: 'rag' | 'semantic' | 'whiteboard' | 'planner';
  video?: ProjectVideo;
}

export interface AdditionalProject {
  id: string;
  number: string;
  title: string;
  category: string;
  stack: string[];
  description: string;
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  kind: 'award' | 'participation';
  badge: string;
  title: string;
  event: string;
  institution: string;
  date?: string;
  caption: string;
  image: string;
  alt: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  provider: string;
  date: string;
  duration?: string;
  credentialId?: string;
  fileUrl: string;
  fileType: 'image' | 'pdf';
  topics?: string[];
  summary: string;
}

export interface TextCertificateItem {
  id: string;
  title: string;
  provider: string;
  note: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  score: string;
  details: string;
}

export const PROFILE = {
  name: 'PREETHIKA M',
  displayName: 'Preethika M',
  monogram: 'PM',
  headline: 'Building Intelligent Experiences with AI & Technology.',
  identity: 'AI Enthusiast | Full-Stack Developer | Information Technology Student',
  availability: 'Open to Software & AI Engineering Internships',
  heroDescription:
    'B.Tech Information Technology student passionate about Artificial Intelligence, Generative AI and building meaningful software experiences.',
  intro:
    'I am a B.Tech Information Technology student at Saveetha School of Engineering, interested in Artificial Intelligence, Generative AI, full-stack development and building practical software applications.',
  languages: ['English (Fluent)', 'Tamil (Native)'],
  email: 'preethikamohanraj24@gmail.com',
  linkedin: 'https://www.linkedin.com/in/preethika-m-53480931a/',
  github: 'https://github.com/preethika03',
  resumeUrl: '/assets/documents/preethika-m-resume.pdf',
  resumeFilename: 'Preethika_M_Resume.pdf',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PRIMARY_PROJECTS: PrimaryProject[] = [
  {
    id: 'campus-knowledge-assistant',
    number: '01',
    title: 'Campus Knowledge Assistant',
    subtitle: 'Permission-Aware Retrieval-Augmented Generation System',
    stack: ['React.js', 'FastAPI', 'RAG', 'PostgreSQL', 'pgvector'],
    description:
      'Built a Retrieval-Augmented Generation system for university knowledge retrieval using document ingestion, semantic search, vector embeddings and cited responses.',
    features: [
      'Role-based access control',
      'Student, faculty, HOD and administrator access levels',
      'Authentication and authorization',
      'Semantic retrieval and reranking',
      'Permission-aware responses',
      'Cited answers',
    ],
    githubUrl: 'https://github.com/preethika03/campus-knowledge-assistant',
    previewImage: '/assets/project-images/campus-knowledge-assistant-preview.webp',
    schematicType: 'rag',
    video: {
      src: '/assets/videos/campus-knowledge-assistant-demo.mp4',
      poster: '/assets/project-images/campus-knowledge-assistant-poster.webp',
      title: 'Campus Knowledge Assistant — System Walkthrough',
      durationLabel: '02:51 Demo',
      caption:
        'Screen recording demonstrating role-based login, document ingestion, vector retrieval, and cited answers.',
    },
  },
  {
    id: 'semantic-search-engine',
    number: '02',
    title: 'Semantic Search Engine',
    subtitle: 'Context-Aware NLP Retrieval & Similarity Ranking',
    stack: ['Python', 'NLP', 'React.js'],
    description:
      'Built an NLP-powered search engine using sentence embeddings and cosine similarity, improving retrieval accuracy by approximately 40% over keyword-based search.',
    features: [
      'Sentence embeddings',
      'Cosine similarity',
      'Semantic retrieval',
      'Real-time query input',
      'Ranked search results',
      'Custom document corpus',
    ],
    githubUrl: 'https://github.com/preethika03/ai-semantic-search-engine',
    liveUrl: 'https://ai-semantic-search-engine.vercel.app',
    previewImage: '/assets/project-images/semantic-search-engine-preview.webp',
    schematicType: 'semantic',
    video: {
      src: '/assets/videos/semantic-search-engine-demo.mp4',
      poster: '/assets/project-images/semantic-search-engine-poster.webp',
      title: 'Semantic Search Engine — Live Query Demo',
      durationLabel: '01:43 Demo',
      caption:
        'Screen recording showcasing real-time semantic queries, similarity scoring, and ranked corpus results.',
    },
  },
  {
    id: 'ai-whiteboard',
    number: '03',
    title: 'AI Whiteboard',
    subtitle: 'Collaborative Canvas with Sketch-Aware AI Annotations',
    stack: ['React.js', 'Node.js', 'OpenAI API'],
    description:
      'Developed an interactive digital whiteboard with AI-assisted annotation, enabling instant context-aware suggestions from user sketches.',
    features: [
      'AI-assisted annotation',
      'Context-aware suggestions',
      'WebSocket-based real-time synchronisation',
      'Multi-user collaboration',
    ],
    schematicType: 'whiteboard',
  },
  {
    id: 'ai-study-planner',
    number: '04',
    title: 'AI Study Planner',
    subtitle: 'Adaptive Scheduling & Learning Pace Analytics',
    stack: ['Python', 'React.js', 'REST API'],
    description:
      'Created an adaptive study-schedule generator that analyses syllabus and learning pace, reducing student planning time by approximately 60%.',
    features: [
      'Adaptive study schedules',
      'Progress tracking',
      'Deadline alerts',
      'Visual performance analytics',
    ],
    githubUrl: 'https://github.com/preethika03/AI-Study-planner',
    schematicType: 'planner',
  },
];

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    id: 'ocr-smart-notes-generator',
    number: '05',
    title: 'OCR Smart Notes Generator',
    category: 'Document Intelligence',
    stack: ['Flask', 'Python', 'OpenCV', 'TrOCR', 'OCR.space', 'FPDF'],
    description:
      'AI-powered web application that extracts printed and handwritten text from uploaded images using OpenCV preprocessing, OCR.space, and Hugging Face TrOCR, generating concise summaries and downloadable PDF notes.',
    highlights: [
      'Printed text extraction via OCR.space API & handwritten recognition via TrOCR',
      'OpenCV grayscale & denoising pipeline before text extraction',
      'Bullet-point summary generation with FPDF export',
    ],
    githubUrl: 'https://github.com/preethika03/OCR-smart-notes-generator',
    liveUrl: 'https://ocr-smart-notes-generator-3.onrender.com',
  },
  {
    id: 'insightify-ai-video-summarizer',
    number: '06',
    title: 'Insightify AI Video Summarizer',
    category: 'Multimodal NLP',
    stack: ['Flask', 'OpenAI Whisper', 'Flan-T5', 'MoviePy', 'YAKE', 'ReportLab'],
    description:
      'Video analysis pipeline that extracts audio tracks with MoviePy, transcribes speech using OpenAI Whisper, and synthesizes titles, takeaways, bullet insights, YAKE keywords, and timestamped moments via Flan-T5.',
    highlights: [
      'Automated audio extraction & Whisper speech-to-text transcription',
      'Chunked key-idea summarization and YAKE keyword extraction',
      'Exportable summary reports generated with ReportLab',
    ],
    githubUrl: 'https://github.com/preethika03/Insightify-AI-video-summazier',
  },
  {
    id: 'ai-data-analyst-agent',
    number: '07',
    title: 'AI Data Analyst Agent',
    category: 'Agentic Analytics',
    stack: ['FastAPI', 'Python', 'Pandas', 'Google GenAI', 'Pytest'],
    description:
      'Backend data profiling and natural-language analytics engine that validates uploaded CSV datasets, computes statistical profiles, correlations, and IQR outliers, and explains computed results in plain English via Gemini.',
    highlights: [
      'CSV profiling with missing-value percentages, correlations & IQR outlier detection',
      'Structured query endpoints paired with grounded LLM result explanations',
      'Unit and integration test suite using Pytest',
    ],
    githubUrl: 'https://github.com/preethika03/Ai-data-analyst-agent',
  },
  {
    id: 'disaster-relief-supply-chain',
    number: '08',
    title: 'Disaster Relief Supply Chain',
    category: 'Systems & OOP',
    stack: ['C++11', 'OOP', 'Winsock HTTP', 'HTML / CSS / JS'],
    description:
      'Emergency logistics coordinator engineered in C++11 demonstrating encapsulation, inheritance, polymorphism, operator overloading, and custom exceptions, paired with a native Winsock HTTP server and web dashboard.',
    highlights: [
      'Polymorphic supply hierarchy (MedicalKit, FoodPackage, ShelterUnit)',
      'Custom exception safety checks for stock limits and camp capacity overflow',
      'Native Winsock HTTP 1.1 server with interactive web dispatch UI',
    ],
    githubUrl: 'https://github.com/preethika03/disaster-relief-supply-chain',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    summary: 'Responsive editorial interfaces, component architecture, and interactive web applications.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    label: 'Backend',
    summary: 'Server-side application architecture, API orchestration, and real-time services.',
    skills: ['Node.js'],
  },
  {
    id: 'programming',
    label: 'Programming',
    summary: 'Multi-paradigm engineering across AI scripting, object-oriented systems, and algorithms.',
    skills: ['Python', 'Java', 'C++'],
  },
  {
    id: 'databases',
    label: 'Databases',
    summary: 'Relational schema design, SQL querying, and vector similarity storage.',
    skills: ['PostgreSQL', 'MySQL', 'SQL', 'pgvector'],
  },
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    summary: 'Retrieval-Augmented Generation, semantic embeddings, and multi-step agent workflows.',
    skills: ['Generative AI', 'Agentic AI'],
  },
  {
    id: 'core',
    label: 'Core Concepts',
    summary: 'Foundational computer science principles applied across full-stack and AI projects.',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'API Development',
      'Authentication & Authorization',
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    summary: 'Version control, collaborative workflows, and daily engineering environment.',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'agnito-2025',
    kind: 'award',
    badge: 'Best Presenter Award',
    title: 'Best Presenter Award — Agnito 2025',
    event: 'Agnito 2025',
    institution: 'Saveetha Institute of Medical and Technical Sciences',
    date: '2025',
    caption:
      'Awarded the Best Presenter trophy at Agnito 2025, Saveetha Institute of Medical and Technical Sciences.',
    image: '/assets/achievements/agnito-2025-best-presenter-trophy.webp',
    alt: 'Best Presenter Award trophy from Agnito 2025 at Saveetha Institute of Medical and Technical Sciences',
  },
  {
    id: 'icrimr-2025',
    kind: 'award',
    badge: 'Best Presenter Award',
    title: 'Best Presenter Award — ICRIMR 2025',
    event:
      'International Conference on Research and Innovations in Multidisciplinary Research (ICRIMR 2025)',
    institution: 'Saveetha College of Liberal Arts & Sciences and JNRM, Andaman Islands',
    date: '12–13 August 2025',
    caption:
      'Best Presenter Award recognition and conference memorabilia from ICRIMR 2025 hosted in Sri Vijaya Puram, Andaman & Nicobar Islands.',
    image: '/assets/achievements/andaman-international-conference-awards.webp',
    alt: 'Best Presenter Award trophies and medal from ICRIMR 2025 Andaman International Conference',
  },
  {
    id: 'dev-arena-2026',
    kind: 'participation',
    badge: 'Hackathon Participation',
    title: "Dev Arena '26 – 1.0 (8-Hour Hackathon)",
    event: "Dev Arena '26 – 1.0 (PINNACLE'26)",
    institution: 'Easwari Engineering College, Chennai',
    date: '10 February 2026',
    caption:
      "Certificate of Participation for completing the 8-hour Dev Arena '26 – 1.0 hackathon organized by the Department of Information Technology.",
    image: '/assets/achievements/dev-arena-2026-hackathon-participation.webp',
    alt: "Certificate of Participation for Dev Arena '26 1.0 8-hour hackathon at Easwari Engineering College",
  },
  {
    id: 'dataxscape-2026',
    kind: 'participation',
    badge: 'Hackathon Participation',
    title: 'DataXscape 2K26 (24-Hour National Hackathon)',
    event: 'DataXscape 2K26 — 24-Hour National Level Data Science Hackathon',
    institution: 'Panimalar Engineering College, Chennai',
    date: '21–22 January 2026',
    caption:
      'Certificate of Participation for competing in the 24-hour National Level Data Science Hackathon organized by the Department of AI & Data Science.',
    image: '/assets/achievements/dataxscape-2026-hackathon-participation.webp',
    alt: 'Certificate of Participation for DataXscape 2K26 24-hour National Level Data Science Hackathon at Panimalar Engineering College',
  },
];

export const VERIFIED_CERTIFICATES: CertificateItem[] = [
  {
    id: 'tata-forage-genai',
    title: 'GenAI Powered Data Analytics Job Simulation',
    provider: 'Tata / Forage',
    date: '12 October 2026',
    credentialId: '6accfb58c2a3c14a73d90e30',
    fileUrl: '/assets/certifications/forage-tata-genai-data-analytics-job-simulation.pdf',
    fileType: 'pdf',
    topics: [
      'Exploratory data analysis and risk profiling',
      'Predicting delinquency with AI',
      'Business report and data storytelling for collections strategy',
      'Implementing an AI-driven collections strategy',
    ],
    summary:
      'Practical industry simulation covering exploratory risk profiling, predictive delinquency modeling, and AI-driven collections strategy storytelling.',
  },
  {
    id: 'udemy-fullstack-2025',
    title: 'The Ultimate 2025 Fullstack Web Development Bootcamp',
    provider: 'Udemy',
    date: '20 December 2025',
    duration: '55 hours',
    credentialId: 'UC-8156bac7-b385-498b-91b7-9d6ef8ba54ff',
    fileUrl: '/assets/certifications/udemy-full-stack-web-development.webp',
    fileType: 'image',
    summary:
      'Comprehensive 55-hour full-stack curriculum spanning modern frontend engineering, backend APIs, and relational data persistence.',
  },
  {
    id: 'udemy-sql-bootcamp',
    title: 'The Complete SQL Bootcamp: Go from Zero to Hero',
    provider: 'Udemy',
    date: '13 July 2025',
    duration: '9 hours',
    credentialId: 'UC-74d56d30-903f-4e1c-ae1e-d2f018b9979e',
    fileUrl: '/assets/certifications/udemy-sql-bootcamp.webp',
    fileType: 'image',
    summary:
      'Focused 9-hour training in relational querying, joins, aggregations, schema design, and PostgreSQL fundamentals.',
  },
];

export const TEXT_CERTIFICATES: TextCertificateItem[] = [
  {
    id: 'ai-for-all',
    title: 'AI for All',
    provider: 'Foundational Certification in Artificial Intelligence',
    note: 'Listed on resume · Original certificate file pending upload',
  },
  {
    id: 'nptel-iot',
    title: 'Introduction to IoT',
    provider: 'NPTEL',
    note: 'Listed on resume · Original certificate file pending upload',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    id: 'btech-it',
    degree: 'B.Tech Information Technology',
    institution: 'Saveetha School of Engineering, Chennai',
    duration: '2024–2028',
    score: 'CGPA: 9.06 / 10',
    details:
      'Undergraduate engineering coursework spanning Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Software Engineering, and Applied AI Systems.',
  },
  {
    id: 'class-xii',
    degree: 'Class XII — Higher Secondary',
    institution: 'Vellammal Vidhyalaya',
    duration: '2024',
    score: 'Aggregate: 86%',
    details:
      'Completed senior secondary education with a strong foundation in mathematics, analytical reasoning, and computer fundamentals.',
  },
];
