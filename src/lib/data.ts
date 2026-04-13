// ============================================================
// PORTFOLIO DATA — Edit this file to update all site content
// ============================================================

export const profile = {
  // ── Personal ──────────────────────────────────────────────
  name: 'Michael Acheampong',
  title: 'AI/ML Engineer | Software Engineer | Researcher',
tagline: 'Turning AI research into scalable software and real-world applications.',
 bio: 'Computer Science student at Grambling State University focused on AI systems, machine learning, and scalable software engineering. I build intelligent applications, develop ML pipelines, and design backend systems that connect research ideas to real-world deployment.',
  location: 'Grambling, LA',
  available: true,

  // ── Links ─────────────────────────────────────────────────
  github: 'https://github.com/mike-here',
  linkedin: 'https://linkedin.com/in/michael-acheampong-',
  email: 'macheampong287@gmail.com',
  resume: '/resume.pdf',

  // ── Current focus (shown in hero status panel) ────────────
  currentFocus: 'AI systems, machine learning applications, and scalable backend infrastructure',
  currentStack: ['Python', 'PyTorch', 'React', 'Node.js', 'CUDA', 'MongoDB', 'PostgreSQL'],
  status: 'Open to internships, research, and technical collaborations',
}

// ── Projects ──────────────────────────────────────────────────
export const projects = [
  {
    id: 'ai-image-recognition-web-application',
    title: 'NeuralDesk',
    emoji: '🧠',
    summary: 'End-to-end machine learning web application for real-time image classification.',
    problem: 'Many ML models perform well in notebooks but are never integrated into real user-facing applications with real-time inference.',
    solution: 'Built a full-stack ML application with data preprocessing, model training, evaluation, and deployment into a web interface through REST APIs.',
    techStack: ['YOLOv11','Google Colab','Python', 'PyTorch'],
    features: [
      'Image preprocessing and model evaluation pipeline',
      'Real-time inference through API integration',
      'Full-stack web interface for interactive predictions',
      'Production-style workflow from training to deployment',
    ],
    impact: 'Achieved 95% model accuracy and enabled real-time image inference through a web application.',
    category: 'AI / Computer Vision',
    status: 'Completed',
    demoUrl: '#',
    githubUrl: '#',
    color: 'cyan',
    featured: true,
  },
  {
    id: 'cloud-based-data-application',
    title: 'Cloud-Based Data Application',
    emoji: '☁️',
    summary: 'Scalable cloud-native web application for high-throughput data ingestion and analytics.',
    problem: 'Data-heavy applications often suffer from inefficient retrieval and weak cloud database architecture.',
    solution: 'Built a scalable web application with REST APIs and optimized database indexing strategies for efficient access patterns.',
    techStack: ['MongoDB Atlas', 'React', 'Node.js', 'REST APIs'],
    features: [
      'High-throughput data ingestion workflow',
      'Scalable cloud-native architecture',
      'Optimized indexing for faster retrieval',
      'API-driven data access for analytics workloads',
    ],
    impact: 'Improved scalability and retrieval efficiency for data-intensive application workflows.',
    category: 'Cloud / Full-Stack',
    status: 'Completed',
    demoUrl: '#',
    githubUrl: '#',
    color: 'blue',
    featured: true,
  },
  {
    id: 'ai-driven-analytics-platform',
    title: 'AI-Driven Analytics Platform',
    emoji: '📊',
    summary: 'Analytics platform built to process and analyze structured and unstructured datasets at scale.',
    problem: 'Large mixed-format datasets are difficult to organize, preprocess, and analyze for meaningful insights.',
    solution: 'Designed scalable ML data pipelines for ingestion, preprocessing, and exploratory analysis across large datasets.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'ML Pipelines'],
    features: [
      'Structured and unstructured data ingestion',
      'Scalable preprocessing workflows',
      'Exploratory data analysis pipeline',
      'Trend identification across large datasets',
    ],
    impact: 'Processed 5,000+ records to support research-driven analysis and insight generation.',
    category: 'Data / Machine Learning',
    status: 'In Use',
    demoUrl: '#',
    githubUrl: '#',
    color: 'green',
    featured: true,
  },
]

// ── Timeline ───────────────────────────────────────────────────
export const timeline = [
  {
    year: '2025',
    title: 'NVIDIA Summer Bridge Program',
    description: 'Developed and optimized parallel computing algorithms using C++ and CUDA for large-scale data processing workloads, improving execution latency by 35% and supporting distributed compute workflows across GPU systems.',
    tags: ['CUDA', 'Parallel Computing', 'Performance'],
    icon: '⚡',
  },
  {
    year: '2025',
    title: 'PwC x Classroom Central — Software Engineering Extern',
    description: 'Developed RESTful APIs and data services, and optimized relational database schemas and queries to improve system performance by 25%.',
    tags: ['Backend', 'APIs', 'Databases'],
    icon: '🏗️',
  },
  {
    year: '2025',
    title: 'Teaching Assistant — Object-Oriented Programming',
    description: 'Mentored 50+ students in Python and Java, emphasizing clean code, testing practices, and maintainable software design.',
    tags: ['Teaching', 'Python', 'Java'],
    icon: '📘',
  },
  {
    year: '2024',
    title: 'GramResearch Center — Research Lead',
    description: 'Built an AI-driven analytics platform processing 5,000+ structured and unstructured records and designed scalable ML data pipelines for ingestion and analysis.',
    tags: ['Research', 'AI', 'Data Pipelines'],
    icon: '🔬',
  },
  {
    year: '2024',
    title: 'Founded Tech Other Side',
    description: 'Launched a student-focused technical initiative centered on AI systems, machine learning workflows, and scalable software engineering education.',
    tags: ['Leadership', 'Community', 'Education'],
    icon: '🚀',
  },
]

// ── Tech Stack ─────────────────────────────────────────────────
export const techStack = {
  languages: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'Bash'],
  aiml: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'ML Pipelines', 'Model Evaluation'],
  web: ['React', 'Node.js', 'REST APIs'],
  infra: ['AWS', 'Docker', 'Kubernetes', 'Kafka', 'Cloud-Native Architecture'],
  data: ['MongoDB', 'MongoDB Atlas', 'PostgreSQL', 'MySQL', 'Redis', 'SQLite'],
}

// ── Stats ──────────────────────────────────────────────────────
export const stats = {
  recordsProcessed: "5,000+",
  studentsMentored: "50+",
  latencyImproved: "35%",
  systemPerformance: "25%",
  yearsBuilding: 2,
  currentlyLearning: [
    { topic: 'Machine Learning Systems', progress: 85 },
    { topic: 'ML Model Deployment', progress: 75 },
    { topic: 'Distributed Systems', progress: 70 },
    { topic: 'Cloud-Native Architecture', progress: 65 },
  ],
  weeklyActivity: Array.from({ length: 12 }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => ({
      count: [1, 2, 0, 3, 2, 4, 1][d % 7],
      date: `Week ${w + 1} Day ${d + 1}`,
    }))
  ),
}

// ── Writing / Thoughts ─────────────────────────────────────────
export const writing = [
  {
    title: 'From ML Models to Real Applications',
    date: '2026-01',
    readTime: '5 min',
    url: '#',
  },
  {
    title: 'What Building Scalable Data Pipelines Taught Me',
    date: '2025-11',
    readTime: '6 min',
    url: '#',
  },
  {
    title: 'Why Performance Optimization Matters in AI Systems',
    date: '2025-09',
    readTime: '4 min',
    url: '#',
  },
]