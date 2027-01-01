export interface SocialLink {
  label: string;
  href: string;
  kind: 'email' | 'github' | 'linkedin' | 'kaggle' | 'x';
  handle: string;
}

export interface FocusHighlight {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  href: string;
  accent: string;
}

export type ProjectCategory =
  | 'Featured'
  | 'Generative AI & RAG'
  | 'Agents & Automation'
  | 'Computer Vision & OCR'
  | 'Full-Stack & Systems'
  | 'All';

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: Exclude<ProjectCategory, 'Featured' | 'All'>;
  featured?: boolean;
  stack: string[];
  badge?: string;
  tldr: string;
  highlights: string[];
  githubUrl?: string;
  externalUrl?: string;
  externalLabel?: string;
  stars?: number;
  metrics?: string;
}

export type PostCategory =
  | 'Featured'
  | 'LLMs & Agents'
  | 'RAG & Fine-Tuning'
  | 'Arabic & Ecosystem'
  | 'Milestones'
  | 'All';

export interface LinkedInPost {
  id: string;
  title: string;
  summary: string;
  timestamp: string;
  category: Exclude<PostCategory, 'Featured' | 'All'>;
  featured?: boolean;
  lang: 'ar' | 'en';
  topics: string[];
  reactions: number;
  comments: number;
  reposts?: number;
  url: string;
  fullText: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  coursework: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: 'Abdullah AbdalGawad',
  shortName: 'Abdullah AbdalGawad',
  handle: '@gawadx1',
  role: 'Applied AI Engineer',
  tagline:
    'LLMs · Agentic AI · RAG · Multi-Agent Systems · Python · FastAPI',
  location: 'New Cairo, Cairo, Egypt',
  email: 'abdullah.abdelgawwad@gmail.com',
  cvUrl: './Abdullah-AbdalGawad-CV.pdf',
  avatar: './avatar.jpg',
  availability: 'Open to AI, ML & SWE roles',
  followers: '4,743+ LinkedIn followers',
  socials: [
    {
      label: 'Email',
      href: 'mailto:abdullah.abdelgawwad@gmail.com',
      kind: 'email',
      handle: 'abdullah.abdelgawwad@gmail.com',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/gawadx1',
      kind: 'github',
      handle: 'github.com/gawadx1',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abdullah-abdalgawwad/',
      kind: 'linkedin',
      handle: 'in/abdullah-abdalgawwad',
    },
    {
      label: 'Kaggle',
      href: 'https://www.kaggle.com/gawadx01',
      kind: 'kaggle',
      handle: 'kaggle.com/gawadx01',
    },
    {
      label: 'X',
      href: 'https://x.com/gawadx1',
      kind: 'x',
      handle: '@gawadx1',
    },
  ] satisfies SocialLink[],
};

export const FOCUS_HIGHLIGHTS: FocusHighlight[] = [
  {
    id: 'highlight-rag',
    tag: 'RAG Architecture',
    title: 'Enterprise Hybrid Retrieval',
    subtitle: 'OmniRAG · TypeScript & Next.js 15',
    description:
      'Hybrid BM25 + semantic search, reranking, and multi-vector-store adapters built for low-latency production deployment.',
    href: 'https://github.com/gawadx1/omnirag',
    accent: '#0071e3',
  },
  {
    id: 'highlight-agents',
    tag: 'Agentic Systems',
    title: 'Research & Support Co-Pilots',
    subtitle: 'LangGraph · ChromaDB · Tool Use',
    description:
      'Multi-agent orchestration for grounded Q&A, knowledge graphs, hypothesis generation, and tool-enabled support workflows.',
    href: 'https://github.com/gawadx1/Intelligent-Research-Co-Pilot-Agent',
    accent: '#2c6e49',
  },
  {
    id: 'highlight-cograd',
    tag: 'Research Automation',
    title: 'Chemometric Analytics Platform',
    subtitle: 'toco × COGRAD Lab (Univ. of Manitoba)',
    description:
      'Automated scientific workflows for PCA, UMAP, RDA, HCA, and Box Plot analysis to accelerate laboratory discovery.',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7523324139047288834/',
    accent: '#8f3f4d',
  },
  {
    id: 'highlight-roadmap',
    tag: 'Open Source',
    title: '100 Days Building AI Products',
    subtitle: '50+ Projects · 300+ Resources',
    description:
      'A structured five-phase engineering curriculum bridging ML foundations, RAG, agents, fine-tuning, and SaaS launch.',
    href: 'https://github.com/gawadx1/100-days-building-ai-products',
    accent: '#5856d6',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Featured',
  'Generative AI & RAG',
  'Agents & Automation',
  'Computer Vision & OCR',
  'Full-Stack & Systems',
  'All',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cograd-toco',
    title: 'COGRAD | AI-Powered Scientific Data Analysis Platform',
    year: '2026',
    category: 'Full-Stack & Systems',
    featured: true,
    badge: 'Production · VPS',
    stack: ['Python', 'FastAPI', 'R', 'React.js', 'PostgreSQL', 'Docker'],
    metrics: 'Production deployment on VPS · Python–R integration',
    tldr:
      'Designed and deployed a full-stack scientific analysis platform enabling researchers to upload, validate, preprocess, and analyze complex datasets across five statistical modules: PCA, UMAP, RDA, HCA, and Box Plot Analysis.',
    highlights: [
      'Built automated statistical workflows (PCA, UMAP, RDA, HCA, Box Plot Analysis) with Python–R integration, interactive visualizations, PDF reporting, and Excel/CSV exports.',
      'Implemented secure authentication, role-based access control (RBAC), and an admin dashboard within a secure multi-user architecture.',
      'Deployed to production on a VPS with a multi-module analysis pipeline and comprehensive end-to-end testing.',
    ],
    externalUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7523324139047288834/',
    externalLabel: 'Featured Post',
  },
  {
    id: 'omnirag',
    title: 'OmniRAG — Enterprise Knowledge Retrieval Platform',
    year: '2026',
    category: 'Generative AI & RAG',
    featured: true,
    badge: 'TypeScript · Next.js 15',
    stack: ['TypeScript', 'Next.js 15', 'LangChain.js', 'Prisma', 'Qdrant', 'Pinecone', 'Chroma', 'Redis'],
    stars: 1,
    tldr:
      'Full-stack enterprise RAG platform in TypeScript & Next.js App Router with hybrid/BM25 search, reranking, and zero Python runtime dependencies.',
    highlights: [
      'Includes dedicated Dashboard, Chat, Documents, Settings, and Admin interfaces.',
      'Provides modular API routes for LLM providers, RAG retrieval pipelines, reranking, security, and monitoring.',
      'Supports hybrid BM25 + vector search with adapters for PostgreSQL (Prisma), Qdrant, Pinecone, Chroma, and Redis.',
    ],
    githubUrl: 'https://github.com/gawadx1/omnirag',
  },
  {
    id: 'research-copilot',
    title: 'Intelligent Research Co-Pilot Agent',
    year: '2026',
    category: 'Agents & Automation',
    featured: true,
    badge: 'Multi-Agent · AWS',
    stack: ['Python', 'LangChain', 'LangGraph', 'ChromaDB', 'FAISS', 'Groq', 'Ollama', 'Docker'],
    metrics: 'Containerized AWS Deployment',
    tldr:
      'Multi-agent Python research assistant automating literature review, figure-aware grounded Q&A, knowledge graphs, gap detection, and hypothesis generation.',
    highlights: [
      'Orchestrates ingestion, chunking, embeddings, vector retrieval, and LLM reasoning in Dockerized pipelines.',
      'Supports single- and multi-paper comparison with Groq cloud inference and local Ollama fallback.',
      'Builds cross-paper knowledge graphs and surfaces research gaps with source-grounded citations.',
    ],
    githubUrl: 'https://github.com/gawadx1/Intelligent-Research-Co-Pilot-Agent',
  },
  {
    id: 'fakturama-image-to-cash',
    title: 'Fakturama Image-to-Cash Desktop Automation',
    year: '2026',
    category: 'Agents & Automation',
    featured: true,
    badge: 'OCR + LLM + UIA',
    stack: ['Python', 'EasyOCR', 'Tesseract', 'Groq', 'Anthropic', 'Pydantic', 'Microsoft UIA'],
    tldr:
      'Windows desktop automation pipeline extracting sales orders from images via spatial OCR and LLM schema mapping under a strict "transcribe, never compute" rule.',
    highlights: [
      'Applies 2× upscaled spatial OCR (EasyOCR / Tesseract) and maps structured fields with Groq or Anthropic.',
      'Validates line nets, VAT, and gross totals using exact Decimal arithmetic in Pydantic OrderDoc models.',
      'Drives Fakturama 2.2.0 Eclipse/SWT desktop UI end-to-end via Microsoft UI Automation (UIA).',
    ],
    githubUrl: 'https://github.com/gawadx1/fakturama-image-to-cash',
  },
  {
    id: 'enterprise-support-ai',
    title: 'Enterprise AI Customer Support & Knowledge Assistant',
    year: '2026',
    category: 'Generative AI & RAG',
    featured: true,
    badge: '-20% Irrelevant Responses',
    stack: ['Python', 'FastAPI', 'React', 'LangChain', 'Ollama', 'FAISS', 'Docker'],
    metrics: '20% reduction in irrelevant responses',
    tldr:
      'Full-stack GenAI support platform with multi-knowledge-base RAG routing, per-session conversation memory, and tool-enabled AI agents.',
    highlights: [
      'Routes queries automatically across specialized product knowledge bases (Laptops, Phones, Software) using FAISS and local Ollama (llama3.1:8b).',
      'Equips agents with structured JSON tools for warranty checks, ticket creation, and order status tracking.',
      'Tuned retrieval precision/recall to cut irrelevant responses by 20%, packaged with FastAPI, React UI, Docker Compose, and GitHub Actions CI/CD.',
    ],
    githubUrl: 'https://github.com/gawadx1/enterprise-support-ai',
  },
  {
    id: 'masrid-ocr',
    title: 'MasrID OCR — Egyptian National ID Extraction Pipeline',
    year: '2026',
    category: 'Computer Vision & OCR',
    featured: true,
    badge: 'Arabic OCR · FastAPI',
    stack: ['Python', 'OpenCV', 'PaddleOCR', 'FastAPI', 'Swagger UI'],
    tldr:
      'Production-ready computer vision pipeline extracting Arabic names, addresses, and 14-digit IDs from noisy mobile-captured Egyptian National ID cards.',
    highlights: [
      'Handles skew, perspective distortion, uneven lighting, and blur using OpenCV 4-point perspective & skew correction.',
      'Combines PaddleOCR angle classification with Eastern-to-Western Arabic digit normalization and geometry-based field heuristics.',
      'Includes CER/WER evaluation scripts and a FastAPI + Swagger UI service ready for deployment.',
    ],
    githubUrl: 'https://github.com/gawadx1/masrid-ocr',
  },
  {
    id: 'surveillance-vit',
    title: 'AI-Based Real-Time Intelligent Surveillance System (Graduation Project)',
    year: '2026',
    category: 'Computer Vision & OCR',
    featured: true,
    badge: 'Graduation Project · 55% → 75% UCF-Crime',
    stack: ['PyTorch', 'ResNet-50', 'Vision Transformers (ViT)', 'REST API', 'MQTT'],
    metrics: 'B.Sc. Graduation Project · Improved accuracy from 55% to 75% on UCF-Crime',
    tldr:
      'B.Sc. graduation project: real-time video anomaly detection platform combining ResNet-50 and Vision Transformers (ViT) with live MQTT alerting and REST APIs.',
    highlights: [
      'Fused spatial CNN features (ResNet-50) with temporal/global attention via Vision Transformers (ViT).',
      'Lifted anomaly classification accuracy on the UCF-Crime benchmark from 55% to 75%.',
      'Delivered REST APIs and real-time MQTT alerting services for automated anomaly notification.',
    ],
  },
  {
    id: 'medical-rag-summarizer',
    title: 'Medical Literature RAG Summarizer',
    year: '2025',
    category: 'Generative AI & RAG',
    badge: 'Sub-second Retrieval',
    stack: ['Python', 'PyMuPDF', 'PyPDF2', 'Groq', 'Gradio', 'Vector Search'],
    stars: 1,
    tldr:
      'End-to-end RAG platform for semantic search, multi-document QA, and structured summarization across medical research PDFs.',
    highlights: [
      'Automatically detects paper sections (Abstract, Methods, Results) for cleaner chunking and retrieval.',
      'Provides four tailored summary modes (Comprehensive, Clinical Focus, Research Focus, Executive Summary) with source traceability.',
      'Optimized vector indexing to achieve sub-second query performance in a Gradio interface.',
    ],
    githubUrl: 'https://github.com/gawadx1/medical-rag-summarizer',
  },
  {
    id: '100-days-ai',
    title: '100 Days of Building AI Products',
    year: '2026',
    category: 'Agents & Automation',
    badge: 'Open-Source Roadmap',
    stack: ['Python', 'RAG', 'LangGraph', 'CrewAI', 'FastAPI', 'Docker'],
    stars: 1,
    tldr:
      'Structured 5-phase, 100-day roadmap featuring 50+ hands-on projects and 300+ curated resources from foundations to SaaS product launch.',
    highlights: [
      'Phase 1–2 (Days 1–40): Python/ML foundations, RAG pipelines, voice & image systems, LangChain, and FastAPI.',
      'Phase 3–5 (Days 41–100): Multi-agent systems (LangGraph, CrewAI), model fine-tuning, Dockerization, and production SaaS scaling.',
    ],
    githubUrl: 'https://github.com/gawadx1/100-days-building-ai-products',
  },
  {
    id: 'aiu-course-advisor',
    title: 'AIU Course Advisor — Rule-Based Expert System',
    year: '2025',
    category: 'Full-Stack & Systems',
    badge: 'Expert System',
    stack: ['Python', 'Streamlit', 'Experta (PyKnow)', 'CSV Knowledge Base'],
    stars: 1,
    tldr:
      'Academic advising expert system recommending university courses using CGPA credit caps, prerequisite graphs, and institutional rules.',
    highlights: [
      'Evaluates passed/failed courses, prerequisites, and dynamic credit limits via an Experta inference engine.',
      'Logs human-readable rule explanations for every recommendation and includes a live knowledge-base CSV editor.',
    ],
    githubUrl: 'https://github.com/gawadx1/AIU-Course-Advisor',
  },
  {
    id: 'chatting-room-javafx',
    title: 'Multi-Threaded Real-Time Chat Room',
    year: '2024',
    category: 'Full-Stack & Systems',
    badge: 'Java · ITI Capstone',
    stack: ['Java', 'JavaFX', 'Socket Programming', 'Multithreading', 'JDBC', 'SQL'],
    stars: 2,
    tldr:
      'Desktop real-time chat application built with JavaFX, multi-threaded Java sockets, and JDBC/SQL message persistence.',
    highlights: [
      'Implemented concurrent multi-client socket handling on the server for low-latency messaging.',
      'Integrated JDBC and relational SQL storage for user accounts and chat history alongside a clean JavaFX UI.',
    ],
    githubUrl: 'https://github.com/gawadx1/chatting-room-by-javafx',
  },
  {
    id: 'digizilla-odoo',
    title: 'Digizilla Odoo 19 Community Addon',
    year: '2026',
    category: 'Full-Stack & Systems',
    stack: ['Python', 'Odoo 19', 'JavaScript', 'QWeb PDF', 'PostgreSQL'],
    tldr:
      'Custom Odoo 19 Community module implementing domain models, access-control rules, computed fields, JavaScript customizations, and QWeb PDF reports.',
    highlights: [
      'Built custom views, security groups, computed business logic, and automated PDF reporting within Odoo 19.',
    ],
    githubUrl: 'https://github.com/gawadx1/digizilla-odoo-assessment',
  },
  {
    id: 'flojics-ticket-escalation',
    title: 'Flojics Ticket Escalation & Notification System',
    year: '2026',
    category: 'Full-Stack & Systems',
    stack: ['PHP', 'Apache 2.0'],
    tldr:
      'Automated support ticket escalation and notification workflow engine built for SLA compliance.',
    highlights: [
      'Implements rule-driven ticket escalation triggers and stakeholder notification dispatch.',
    ],
    githubUrl: 'https://github.com/gawadx1/flojics-ticket-escalation',
  },
  {
    id: 'books-scraping',
    title: 'Books Scraping & SQLite Data Pipeline',
    year: '2026',
    category: 'Full-Stack & Systems',
    stack: ['Python', 'BeautifulSoup', 'SQLite'],
    tldr:
      'Structured web extraction pipeline scraping catalog metadata with BeautifulSoup and persisting normalized records into SQLite.',
    highlights: [
      'Clean extraction, parsing, and relational SQLite storage for reproducible data ingestion.',
    ],
    githubUrl: 'https://github.com/gawadx1/books-scraping-assessment',
  },
];

export const POST_CATEGORIES: PostCategory[] = [
  'Featured',
  'LLMs & Agents',
  'RAG & Fine-Tuning',
  'Arabic & Ecosystem',
  'Milestones',
  'All',
];

export const LINKEDIN_POSTS: LinkedInPost[] = [
  {
    id: 'li-cograd-toco',
    title: 'Chemometric Data Analysis Platform with toco × COGRAD Lab',
    summary:
      'Collaborated with toco on automating chemometric workflows (PCA, UMAP, RDA, HCA, Box Plot) for the COGRAD Laboratory at the University of Manitoba.',
    timestamp: '1mo ago',
    category: 'Milestones',
    featured: true,
    lang: 'en',
    topics: ['Research Automation', 'Data Science', 'toco', 'COGRAD'],
    reactions: 15,
    comments: 5,
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7523324139047288834/',
    fullText: `I’m proud to have collaborated with toco. on a platform developed to automate complex chemometric data analysis and streamline research workflows for the COGRAD Laboratory at the University of Manitoba.

The platform automates key analytical workflows, including PCA, UMAP, RDA, HCA, and Box Plot analysis, helping researchers reduce repetitive manual work and focus more on scientific discovery.

Grateful to toco and the COGRAD team for the collaboration and the opportunity to contribute to a real-world research solution.
Looking forward to building more impactful AI and software solutions! 🚀

#AI #DataScience #SoftwareEngineering #ResearchAutomation #TOCO #COGRAD`,
  },
  {
    id: 'li-ollama-vllm-sglang',
    title: 'Ollama vs vLLM vs SGLang — إمتى تستخدم كل واحد؟',
    summary:
      'مقارنة عملية بين أدوات تشغيل Open-Source LLMs: التطوير المحلي (Ollama)، الإنتاج عالي الضغط (vLLM)، والأنظمة المعتمدة على الـ Agents والسياق المشترك (SGLang + Prefix Caching).',
    timestamp: '1mo ago',
    category: 'LLMs & Agents',
    featured: true,
    lang: 'ar',
    topics: ['Ollama', 'vLLM', 'SGLang', 'KV Cache', 'Prefix Caching'],
    reactions: 2,
    comments: 0,
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7526584967003287552/',
    fullText: `🚀 Ollama vs vLLM vs SGLang
إيه الفرق بينهم؟ وإمتى تستخدم كل واحد؟
رغم إن الأدوات الثلاثة بتسمح لنا بتشغيل Open-Source LLMs، لكن كل واحدة مصممة لنوع مختلف من الـ Workloads.

خلينا نفهم الفرق ببساطة 👇

🔹 أولاً: Ollama – Local Development
لو هدفك تشغيل الموديلات على جهازك وتجربة أفكار جديدة، Ollama اختيار ممتاز.
▪️ سهل في الإعداد والتشغيل.
▪️ بيدعم GGUF من خلال llama.cpp.
▪️ مناسب للـ Prototyping والتطوير المحلي.
▪️ ممكن تشغل الموديلات Offline بدون الاعتماد على Cloud APIs.

🔹 ثانياً: vLLM – High-Throughput Serving
لو عندك تطبيق بيستقبل عدد كبير من الطلبات وعايز تحقق أفضل استفادة من الـ GPU، هنا بيظهر دور vLLM.
▪️ Continuous Batching لاستقبال طلبات جديدة أثناء توليد الردود.
▪️ PagedAttention لإدارة الـ KV Cache بكفاءة.
▪️ تحسين استخدام موارد الـ GPU.
▪️ مناسب لتشغيل LLM APIs في بيئة Production.

🔹 ثالثاً: SGLang – Agents & Shared Context
لو بتبني AI Agents أو RAG Systems أو تطبيقات فيها محادثات طويلة وسياق بيتكرر باستمرار، SGLang يستحق الاهتمام.
▪️ RadixAttention لإعادة استخدام الـ KV Cache للأجزاء المشتركة من الـ Prompts.
▪️ تقليل إعادة حساب السياق المتكرر.
▪️ دعم Structured Outputs زي JSON وRegex Constraints.
▪️ مناسب للـ Multi-turn Conversations والـ Agent Workflows.

📌 معلومة مهمة عن Prompt Engineering:
لو بتستخدم Prefix Caching، ترتيب الـ Prompt ممكن يفرق جداً في الأداء. حاول تخلي الأجزاء الثابتة في البداية (System Instructions, Tool Definitions, Shared Context) والأجزاء المتغيرة زي User Query في النهاية.

#AI #LLM #Ollama #vLLM #SGLang #RAG #AIAgents #GenerativeAI`,
  },
  {
    id: 'li-mcp-protocol',
    title: 'لو بتبني AI Agents ولسه مش فاهم MCP (Model Context Protocol)',
    summary:
      'شرح مبسط لبروتوكول MCP كـ "USB موحد" يربط الـ AI Agents بقواعد البيانات والملفات والـ APIs بأسلوب قياسي قابل لإعادة الاستخدام.',
    timestamp: '3mo ago',
    category: 'LLMs & Agents',
    featured: true,
    lang: 'ar',
    topics: ['MCP', 'AI Agents', 'Tool Integration', 'Standardization'],
    reactions: 19,
    comments: 1,
    reposts: 2,
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7508091667346890752/',
    fullText: `لو بتبني AI Agents ولسه مش فاهم MCP… البوست ده ليك 👇
🤖 يعني إيه MCP؟ وليه بقى مهم في عالم الـ AI Agents؟

تخيل إن عندك AI Agent ذكي جدًا يقدر يفهم السؤال ويعمل reasoning، بس لما يحتاج يقرأ File أو يدخل Database أو يعمل Web Search أو يتعامل مع GitHub أو Slack، كل Tool بيكون ليها Integration مختلف.

🔵 MCP — Model Context Protocol
ببساطة، MCP هو Protocol بيعمل Interface موحد بين الـ AI والـ Tools والـ Data:
AI Agent → MCP → Tools / Data

🔥 ليه MCP مهم؟
• Standardization: بدل integrations مختلفة لكل Tool.
• Reusability: نفس الـ MCP-based tool ممكن تستخدمه مع تطبيقات AI مختلفة.
• Tool Access: ربط مباشر ومنظم بالبيانات والـ APIs.

💡 تشبيه بسيط:
فكر في MCP كأنه USB للـ AI Agents 🔌
الـ LLM يفهم ويفكر، الـ Agent يقرر، الـ MCP يوصلهم بالـ Tools، والـ Tools تنفذ في الـ Real World.

#AI #MCP #AIAgents #LLM #GenerativeAI #AIEngineering #ModelContextProtocol`,
  },
  {
    id: 'li-rag-evolution',
    title: 'Classic RAG vs Graph RAG vs Agentic RAG',
    summary:
      'الانتقال من الاسترجاع الخطي (Retrieves) إلى ربط العلاقات عبر Knowledge Graphs (Connects) ثم الاستدلال واختيار الأدوات ذاتياً (Reasons).',
    timestamp: '3mo ago',
    category: 'RAG & Fine-Tuning',
    featured: true,
    lang: 'ar',
    topics: ['Classic RAG', 'Graph RAG', 'Agentic RAG', 'Knowledge Graph'],
    reactions: 0,
    comments: 1,
    url: 'https://www.linkedin.com/in/abdullah-abdalgawwad/recent-activity/all/',
    fullText: `هو الـ RAG لسه مجرد "Vector DB + LLM"؟ 👀

🟦 1. Classic RAG — "Retrieves"
Query → Embedding → Vector DB → Top-K Chunks → LLM → Answer.
ممتاز للأسئلة المباشرة الموجودة في document معين.

🟪 2. Graph RAG — "Connects"
بدل ما نبص للمعلومة كـ chunks منفصلة، بنفهم العلاقات بين الـ entities عبر Knowledge Graph لحل أسئلة الـ Multi-hop reasoning.

🟨 3. Agentic RAG — "Reasons"
عندك Agent يقرر: "أنا محتاج إيه علشان أجاوب السؤال ده؟" — ممكن يدمج Vector DB + Knowledge Graph + Web Search + APIs + Databases، ويراجع إجابته قبل الرد النهائي.

🧠 الخلاصة:
• Classic RAG → Retrieves
• Graph RAG → Connects
• Agentic RAG → Reasons
الموضوع مش "مين أحدث؟" الموضوع "مين مناسب للمشكلة؟" 🔥

#AI #RAG #GenerativeAI #LLM #AIEngineering #KnowledgeGraph #AgenticAI`,
  },
  {
    id: 'li-peft-lora',
    title: 'PEFT & Fine-Tuning: Full vs LoRA vs LoRA-FA vs QLoRA vs TinyLoRA',
    summary:
      'هل نحتاج تعديل 70 مليار Parameter لتخصيص LLM؟ مقارنة تقنيات الـ Parameter-Efficient Fine-Tuning وتقليل استهلاك ذاكرة الـ GPU.',
    timestamp: '2mo ago',
    category: 'RAG & Fine-Tuning',
    featured: true,
    lang: 'ar',
    topics: ['Fine-Tuning', 'PEFT', 'LoRA', 'QLoRA', 'TinyLoRA'],
    reactions: 5,
    comments: 1,
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7521873645825069056/',
    fullText: `🧠 هل فعلًا محتاجين نعدّل 70 مليار Parameter علشان نعمل Fine-tuning لموديل ذكاء اصطناعي؟
الإجابة: لأ، مش بالضرورة! 🚀

1. Full Fine-Tuning: تحديث كل الـ Parameters — مرونة عالية لكن موارد ضخمة.
2. LoRA (Low-Rank Adaptation): تثبيت الموديل الأساسي وتدريب Adapters صغيرة.
3. LoRA-FA: تثبيت إحدى مصفوفات الـ Adapter لتقليل استهلاك الذاكرة أكثر.
4. QLoRA: دمج LoRA مع 4-bit Quantization لتدريب موديلات ضخمة بإمكانيات أقل.
5. TinyLoRA: استخدام عدد ضئيل جدًا من الـ Trainable Parameters مع Tensors ثابتة، مفيدة خصوصًا في تطبيقات Reinforcement Learning.

#ArtificialIntelligence #LLMs #FineTuning #LoRA #QLoRA #AIEngineering`,
  },
  {
    id: 'li-arabic-tokenization',
    title: 'ليه العربي بيكلّف شركات الـ AI فلوس أكتر؟ (Tokenization Economics)',
    summary:
      'تحليل تقني لتأثير اللواصق العربية (Clitics)، وتدريب Tokenizers (BPE/WordPiece) على الإنجليزية، وتكلفة UTF-8 على الـ Context Window والـ API Cost.',
    timestamp: '11mo ago',
    category: 'Arabic & Ecosystem',
    featured: true,
    lang: 'ar',
    topics: ['Arabic NLP', 'Tokenization', 'BPE', 'UTF-8', 'LLM Economics'],
    reactions: 4,
    comments: 1,
    url: 'https://www.linkedin.com/in/abdullah-abdalgawwad/recent-activity/all/',
    fullText: `ليه العربي بيكلّف شركات الـ AI فلوس أكتر؟
الإجابة المختصرة: التوكنزيشن.

في نماذج اللغة، الفلوس = عدد التوكنز (Training, Inference, API usage).
1️⃣ اللواصق (Clitics): كلمة واحدة مثل "وبكتابهم" = و + ب + كتاب + هم، فتتقطع Tokens أكتر.
2️⃣ أغلب Tokenizers (BPE / WordPiece) متدربة على نصوص إنجليزية ضخمة، فكلمة "intelligence" قد تأخذ Token واحد بينما "الاصطناعي" تنقسم 4–6 Tokens.
3️⃣ UTF-8: الحرف العربي يستهلك Bytes أكتر، مما يقلص الـ Context Window المتاح فعلياً ويزيد التكلفة الحسابية.

الخلاصة: العربي لغة عظيمة.. بس فاتورتها التقنيّة عالية.`,
  },
  {
    id: 'li-langchain-langgraph-llamaindex',
    title: 'LangChain vs LangGraph vs LlamaIndex — أستخدم مين وإمتى؟',
    summary:
      'تقسيم المعمارية إلى 3 طبقات متكاملة: LlamaIndex للبيانات، LangChain لمنطق التطبيق والأدوات، وLangGraph لإدارة التدفقات المعقدة والحالة.',
    timestamp: '3mo ago',
    category: 'LLMs & Agents',
    lang: 'ar',
    topics: ['LangChain', 'LangGraph', 'LlamaIndex', 'Orchestration'],
    reactions: 2,
    comments: 0,
    url: 'https://www.linkedin.com/in/abdullah-abdalgawwad/recent-activity/all/',
    fullText: `أستخدم مين وإمتى؟ — LangChain vs LangGraph vs LlamaIndex 🚀

• LlamaIndex = Data Layer 🗄️ (Ingestion, Indexing, Retrieval, Query Engines, RAG).
• LangChain = Application Layer ⚙️ (Prompts, Tools & APIs, Memory, Retrievers).
• LangGraph = Orchestration Layer 🧠 (Branches, Loops, State, Human-in-the-loop, Multi-Agent).

الموضوع مش منافسة — في الأنظمة الكبيرة الثلاثة بيكملوا بعض: LlamaIndex يجيب الداتا، LangChain يبني التطبيق، وLangGraph يدير الـ Workflow.

#AI #LLM #LangChain #LangGraph #LlamaIndex #RAG #AIEngineering`,
  },
  {
    id: 'li-sovereigneg',
    title: 'تحدي الدفع والوصول لـ LLM APIs في مصر وتجربة SovereignEG',
    summary:
      'تجربة عملية مع بوابة API متوافقة مع OpenAI SDK تتيح الوصول لموديلات الذكاء الاصطناعي مع دعم الدفع المحلي بالجنيه المصري.',
    timestamp: '2mo ago',
    category: 'Arabic & Ecosystem',
    lang: 'ar',
    topics: ['OpenAI SDK', 'Egypt Tech', 'SovereignEG', 'LLM APIs'],
    reactions: 13,
    comments: 1,
    reposts: 1,
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7520409398377091072/',
    fullText: `عمرك كنت شغال على مشروع واحتجت تدمج فيه AI، واكتشفت إن المشكلة مش في الكود، لكن في الدفع؟ 🤦‍♂️

شاركت تجربتي مع منصة SovereignEG 🇪🇬 التي توفر وصولاً لموديلات AI عبر API متوافق مع OpenAI SDK (مجرد تغيير Base URL وAPI Key) مع إمكانية الدفع المحلي بالجنيه المصري، لكي يركز المطورون في مصر على البناء والتطوير.

#ArtificialIntelligence #GenerativeAI #LLM #AIEngineering #EgyptTech #SovereignEG`,
  },
  {
    id: 'li-jev-structured',
    title: 'Classical ML Meets Zero-Shot Structured Decisions (TypeSafe AI Jev)',
    summary:
      'تأمل هندسي في نماذج القرار المهيكلة: تحويل Classification/Regression الكلاسيكي إلى مخرجات Typed + Calibrated Probabilities بدون Fine-tuning.',
    timestamp: '3mo ago',
    category: 'RAG & Fine-Tuning',
    lang: 'ar',
    topics: ['Structured Output', 'Decision Automation', 'MLOps', 'Zero-Shot'],
    reactions: 1,
    comments: 0,
    url: 'https://www.linkedin.com/in/abdullah-abdalgawwad/recent-activity/all/',
    fullText: `فاكر الـ Classification والـ Regression اللي اتعلمناهم في الكلية؟
فكرة Jev من TypeSafe AI تعيد تقديمهم بشكل مختلف: f(state) → decision + calibrated probabilities بنظام Zero-Shot وTyped Outputs جاهزة للاندماج مباشرة في Automation Pipelines (Document Classification, Fraud Detection, Triage, Data Validation).

في أوقات كتير: الـ breakthrough مش في اختراع الفكرة، الـ breakthrough في جعل الفكرة قابلة للاستخدام at scale.

#AI #MachineLearning #MLOps #AIEngineering`,
  },
  {
    id: 'li-ai-hackathon-2026',
    title: 'Selected for AI Hackathon 2026 (Orange Digital Center × Creativa × ITIDA)',
    summary:
      'Selected to participate in AI Hackathon 2026 organized by Orange Digital Center Egypt & Creativa in collaboration with ITIDA, TIEC, and Instant.',
    timestamp: '4mo ago',
    category: 'Milestones',
    lang: 'en',
    topics: ['AI Hackathon', 'Orange Digital Center', 'ITIDA', 'Creativa'],
    reactions: 19,
    comments: 1,
    url: 'https://www.linkedin.com/in/abdullah-abdalgawwad/recent-activity/all/',
    fullText: `I’m happy to share that I’ve been selected to participate in the AI Hackathon 2026, organized by Orange Digital Center Egypt & Creativa innovation hubs, in collaboration with Information Technology Industry Development Agency, ITIDA, TIEC, and Instant Software Solutions.

I’m looking forward to meeting new people, exchanging ideas, and working on challenging problems where we can turn concepts into real-world solutions.

#AIHackathon #ArtificialIntelligence #Hackathon #OrangeDigitalCenter #Creativa #ITIDA #TIEC`,
  },
  {
    id: 'li-ai-catalyst-v04',
    title: 'Attending AI Catalyst V.04 | The Framework at EUI',
    summary:
      'Joined Egypt’s AI and tech builder community at Egypt University of Informatics (EUI) to exchange ideas across AI, engineering, and product.',
    timestamp: '4mo ago',
    category: 'Milestones',
    lang: 'en',
    topics: ['AI Catalyst', 'Community', 'EUI', 'Networking'],
    reactions: 14,
    comments: 1,
    url: 'https://www.linkedin.com/in/abdullah-abdalgawwad/recent-activity/all/',
    fullText: `🚀 Excited to announce that I’ll be attending AI Catalyst V.04 | The Framework!

📅 29 August 2026
📍 Egypt University of Informatics (EUI)

Looking forward to connecting with industry leaders and builders shaping the future of AI. 🤖

#AICatalyst #AICatalystV04 #ArtificialIntelligence #AI #Egypt`,
  },
  {
    id: 'li-openai-prism',
    title: 'OpenAI Prism: مستقبل البحث العلمي والكتابة الأكاديمية بالـ LaTeX',
    summary:
      'نظرة على منصة OpenAI Prism السحابية للكتابة العلمية المدعومة بـ GPT-5.2 والتعاون اللحظي والتكامل مع Zotero مقارنةً بـ Overleaf.',
    timestamp: '11mo ago',
    category: 'LLMs & Agents',
    lang: 'ar',
    topics: ['OpenAI Prism', 'LaTeX', 'Research Writing', 'Zotero'],
    reactions: 5,
    comments: 0,
    url: 'https://www.linkedin.com/feed/update/urn:li:activity:7422532566584545280/',
    fullText: `وداعاً لتعقيدات LaTeX.. مرحباً بمستقبل البحث العلمي مع Prism! 🚀

أطلقت OpenAI منصتها السحابية Prism للبحث العلمي المدعومة بـ GPT-5.2: ذكاء اصطناعي مدرك لسياق المشروع والمعادلات، تعاون لحظي، سرعة Compile عالية، وتكامل مباشر مع Zotero لإدارة المراجع.

#OpenAI #Prism #Research #LaTeX #AcademicWriting #Zotero`,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Acwad Technology',
    role: 'AI Engineer',
    period: 'Sep 2025 – Jul 2026',
    summary:
      'Built production Generative AI applications, document intelligence pipelines, and AI safety guardrails.',
    bullets: [
      'Built generative AI applications leveraging RAG, vector databases (FAISS, ChromaDB), and PyTorch-trained deep learning models.',
      'Developed document intelligence systems supporting semantic search, contextual QA, and knowledge retrieval with TensorFlow.',
      'Designed AI workflows combining embeddings, vector search, prompt engineering, and LLM reasoning.',
      'Implemented AI safety mechanisms including prompt validation, content filtering, and PII redaction.',
      'Integrated LLM-powered services with backend APIs and business workflows; curated training datasets using SQL.',
    ],
    tags: ['RAG', 'PyTorch', 'TensorFlow', 'FAISS', 'ChromaDB', 'AI Safety'],
  },
  {
    company: 'EJADA',
    role: 'Data Engineer & Data Analytics Intern',
    period: 'Jul 2025 – Aug 2025',
    summary:
      'Engineered Python/SQL ETL pipelines and executive Power BI reporting workflows.',
    bullets: [
      'Built ETL pipelines with Python, Pandas, and SQL to ingest, clean, and transform enterprise datasets.',
      'Created interactive Power BI dashboards and KPI reports for business stakeholders.',
      'Performed exploratory data analysis, statistical analysis, feature engineering, and SQL query optimization.',
    ],
    tags: ['Python', 'Pandas', 'SQL', 'ETL', 'Power BI'],
  },
  {
    company: 'Petrochemicals Logistic Services Co.',
    role: 'Software Engineer Intern',
    period: 'Jul 2024 – Aug 2024',
    summary:
      'Delivered an internal Vacation Management System using C#, ASP.NET Core, Blazor, and SQL Server.',
    bullets: [
      'Designed and built a full-stack Vacation Management System automating employee leave-request workflows.',
      'Implemented secure authentication, role-based authorization, backend services, and relational models using clean architecture.',
    ],
    tags: ['C#', 'ASP.NET Core', 'Blazor', 'SQL Server'],
  },
  {
    company: 'Cellula Technologies',
    role: 'Computer Vision Intern',
    period: 'Jun 2024 – Aug 2024',
    summary:
      'Developed and deployed deep learning models for medical imaging, satellite segmentation, and retail security.',
    bullets: [
      'Built a teeth disease classification model on medical imaging datasets for automated diagnosis.',
      'Implemented flood rapid-mapping from optical satellite imagery using image segmentation for disaster response.',
      'Developed a computer-vision shoplifting detection system to flag suspicious retail activity.',
    ],
    tags: ['Computer Vision', 'Deep Learning', 'Segmentation', 'Classification'],
  },
  {
    company: 'Information Technology Institute (ITI)',
    role: 'Java Programming Intern',
    period: 'Jul 2023 – Aug 2023',
    summary:
      'Engineered a concurrent desktop chat application with JavaFX, Sockets, and JDBC/SQL.',
    bullets: [
      'Built a real-time multi-threaded chat room application using JavaFX, Socket Programming, and JDBC/SQL.',
    ],
    tags: ['Java', 'JavaFX', 'Sockets', 'JDBC', 'SQL'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Alamein International University',
    degree: 'Bachelor of Science, Computer Science and Engineering',
    period: 'Sep 2022 – Jul 2026',
    coursework: [
      'Machine Learning',
      'Artificial Intelligence',
      'Software Engineering',
      'Statistics',
      'Data Structures',
      'Algorithms',
      'Database Systems',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Machine Learning Specialization', issuer: 'DeepLearning.AI' },
  { title: 'Natural Language Processing Specialization', issuer: 'DeepLearning.AI' },
  { title: 'Python for Data Science', issuer: 'IBM' },
  { title: 'Agile Development & Scrum', issuer: 'IBM' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Generative AI & LLMs',
    items: [
      'OpenAI API',
      'Anthropic Claude',
      'LangChain',
      'LangGraph',
      'LlamaIndex',
      'Hugging Face',
      'MCP',
      'Prompt & System Design',
      'AI Agents',
      'Multi-Agent Systems',
    ],
  },
  {
    label: 'RAG & Document Intelligence',
    items: [
      'Retrieval-Augmented Generation',
      'Graph & Agentic RAG',
      'Semantic & Hybrid Search',
      'Embeddings',
      'Vector Search',
      'Contextual QA',
      'OCR & PII Redaction',
    ],
  },
  {
    label: 'LLM Evaluation & Observability',
    items: [
      'Langfuse',
      'RAGAS',
      'DeepEval',
      'Phoenix by Arize',
    ],
  },
  {
    label: 'ML & Deep Learning',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'NLTK',
      'spaCy',
      'NumPy',
      'Pandas',
      'LoRA / QLoRA / PEFT',
      'NLP',
      'Computer Vision',
      'OpenCV',
      'PaddleOCR',
    ],
  },
  {
    label: 'Languages & Frameworks',
    items: [
      'Python',
      'TypeScript',
      'JavaScript',
      'Java',
      'C#',
      'C++',
      'SQL',
      'FastAPI',
      'Next.js',
      'React.js',
      'Node.js',
      'ASP.NET Core',
    ],
  },
  {
    label: 'Data, Vector DBs & Cloud',
    items: [
      'FAISS',
      'ChromaDB',
      'Pinecone',
      'Qdrant',
      'PostgreSQL',
      'MongoDB',
      'MySQL',
      'Docker',
      'AWS',
      'Azure',
      'GCP',
      'Git',
    ],
  },
];
