// Authentic portfolio dataset sourced strictly from https://github.com/vishesh-i-tech

export const PROFILE = {
  name: 'Vishesh Indorkar',
  wordmark: 'VISHESH',
  handle: 'vishesh-i-tech',
  location: 'Indore, India',
  email: 'vishesh.i.tech@gmail.com',
  github: 'https://github.com/vishesh-i-tech',
  linkedin: 'https://linkedin.com/in/vishesh006',
  discord: 'https://discord.gg/CjWz5YzMM',
  stats: [
    { value: '23', label: 'Public Repos' },
    { value: 'Nov 2025', label: 'On GitHub' },
    { value: '3 Live', label: 'Vercel Deploys' },
    { value: 'Indore', label: 'Location' },
  ],
  skills: [
    {
      group: 'Cloud & DevOps',
      items: ['Azure', 'Terraform', 'Argo CD', 'GitOps', 'Docker', 'Kubernetes', 'GitHub Actions', 'Linux'],
    },
    {
      group: 'Full-Stack & Mobile',
      items: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Node.js', 'Capacitor', 'Expo', 'HTML5', 'CSS3'],
    },
    {
      group: 'AI, Backend & Data',
      items: ['Python', 'FastAPI', 'Supabase', 'PostgreSQL', 'MongoDB', 'MySQL', 'C++', 'Git'],
    },
  ],
  socials: [
    {
      title: 'GitHub',
      handle: '@vishesh-i-tech',
      href: 'https://github.com/vishesh-i-tech',
      desc: '23 repositories spanning Azure IaC, offline-first SaaS & AI.',
    },
    {
      title: 'LinkedIn',
      handle: 'in/vishesh006',
      href: 'https://linkedin.com/in/vishesh006',
      desc: 'Professional profile, updates, and direct messages.',
    },
    {
      title: 'Email',
      handle: 'vishesh.i.tech@gmail.com',
      href: 'mailto:vishesh.i.tech@gmail.com',
      desc: 'Best for collaborations, roles, and project inquiries.',
      copyValue: 'vishesh.i.tech@gmail.com',
    },
    {
      title: 'Discord',
      handle: 'Join server',
      href: 'https://discord.gg/CjWz5YzMM',
      desc: 'Quick technical chats and dev discussions.',
    },
  ],
};

// 6 Orbit spokes spaced evenly (60° apart) on a balanced 3D orbital belt
export const ORBIT_NODES = [
  { id: 'cloud', label: 'Cloud & DevOps', kind: 'category', theta: -2.62, phi: 0.34, radius: 1.06 },
  { id: 'fullstack', label: 'Full-Stack', kind: 'category', theta: -1.57, phi: 0.56, radius: 1.0 },
  { id: 'about', label: 'About', kind: 'modal', theta: -0.52, phi: 0.28, radius: 1.04 },
  { id: 'ai', label: 'AI & Analytics', kind: 'category', theta: 0.52, phi: -0.32, radius: 1.06 },
  { id: 'labs', label: 'Web & Labs', kind: 'category', theta: 1.57, phi: -0.56, radius: 1.0 },
  { id: 'socials', label: 'Socials', kind: 'modal', theta: 2.62, phi: -0.28, radius: 1.04 },
];

export const CATEGORIES = [
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'ai', label: 'AI & Analytics' },
  { id: 'labs', label: 'Web & Labs' },
];

export const PROJECTS = [
  // Cloud & DevOps
  {
    id: 'azure-iac',
    category: 'cloud',
    title: 'Azure IaC Framework',
    repoName: 'AZURE-Teraform-',
    badge: 'Starred',
    summary: 'YAML-driven modular Terraform framework for Microsoft Azure with Key Vault & OIDC CI/CD.',
    description:
      'A reusable, configuration-driven Infrastructure-as-Code foundation for Microsoft Azure. Environment topology lives in clean YAML files validated before Terraform executes, backed by remote Azure AD state and automated post-deploy audits.',
    highlights: [
      'Modular Terraform (>= 1.5, AzureRM 5.5) with remote Azure Storage state',
      'Pre-deployment Python YAML validator and stdlib post-deployment audit script',
      'Azure Key Vault secret retrieval and passwordless GitHub Actions OIDC pipeline',
    ],
    stack: ['Terraform', 'Microsoft Azure', 'Python', 'YAML', 'Key Vault', 'GitHub Actions'],
    repoUrl: 'https://github.com/vishesh-i-tech/AZURE-Teraform-',
    liveUrl: null,
    visualType: 'azure-iac',
    shotDark: 'assets/shots/azure-iac-dark.webp',
    shotLight: 'assets/shots/azure-iac-light.webp',
  },
  {
    id: 'devops-gitops',
    category: 'cloud',
    title: 'Azure DevOps + GitOps',
    repoName: 'DevOps-GitOps-IaC-',
    badge: 'Architecture',
    summary: 'Automated multi-environment deployment using Azure DevOps, Argo CD GitOps, and Terraform.',
    description:
      'An end-to-end delivery blueprint designed to eliminate configuration drift across Dev, Stage, and Production environments using deterministic Terraform modules and pull-based GitOps reconciliation.',
    highlights: [
      'Reusable Terraform modules for repeatable cloud provisioning',
      'CI pipelines handling build, testing, and quality checks before promotion',
      'Argo CD declarative reconciliation across multi-environment clusters',
    ],
    stack: ['Azure DevOps', 'Argo CD', 'GitOps', 'Terraform', 'CI/CD'],
    repoUrl: 'https://github.com/vishesh-i-tech/DevOps-GitOps-IaC-',
    liveUrl: null,
    visualType: 'gitops',
    shotDark: 'assets/shots/devops-gitops-dark.webp',
    shotLight: 'assets/shots/devops-gitops-light.webp',
  },
  {
    id: 'terraform-labs',
    category: 'cloud',
    title: 'Azure Terraform Labs',
    repoName: 'azure-terraform-labs',
    badge: 'HCL Labs',
    summary: 'Hands-on HCL configurations covering Azure storage, VNets, subnets, and dependency graphs.',
    description:
      'A structured practice library documenting the progression from Terraform core workflow commands (init, plan, apply, destroy) to clean reusable Azure networking, compute, and storage labs.',
    highlights: [
      'Implicit vs. explicit dependency modeling with depends_on',
      'Locals blocks and structured HCL patterns to minimize duplication',
      'Practice configs covering Storage Accounts, Containers, VNets & Subnets',
    ],
    stack: ['HCL', 'Terraform', 'Microsoft Azure', 'Networking'],
    repoUrl: 'https://github.com/vishesh-i-tech/azure-terraform-labs',
    liveUrl: null,
    visualType: 'terraform-labs',
    shotDark: 'assets/shots/terraform-labs-dark.webp',
    shotLight: 'assets/shots/terraform-labs-light.webp',
  },

  // Full-Stack
  {
    id: 'sitesaathi',
    category: 'fullstack',
    title: 'SiteSaathi',
    repoName: 'CONSTRUCTION-Sw',
    badge: 'Live · Starred',
    summary: 'Offline-first site record and daily ledger assistant built for contractors and site supervisors.',
    description:
      'Replaces pocket paper diaries and scattered chats with a structured, local-first workflow that runs reliably in basements and remote construction plots with zero cellular connectivity.',
    highlights: [
      'Works completely offline with local device storage for field reliability',
      'Ships as both a live Vercel web app and Android v1.0 APK release',
      'Includes dedicated architecture, setup, and user documentation',
    ],
    stack: ['TypeScript', 'Offline-First', 'PWA', 'Android APK', 'Vercel'],
    repoUrl: 'https://github.com/vishesh-i-tech/CONSTRUCTION-Sw',
    liveUrl: 'https://site-saathi.vercel.app',
    visualType: 'sitesaathi',
    shotDark: 'assets/shots/sitesaathi.webp',
    shotLight: 'assets/shots/sitesaathi.webp',
  },
  {
    id: 'fleetkhata',
    category: 'fullstack',
    title: 'FleetKhata',
    repoName: 'Inventory-management',
    badge: 'Starred',
    summary: 'Tractor & heavy infrastructure fleet, dispatch, and khata OS built with Next.js 15 & React 19.',
    description:
      'Operations console for heavy equipment fleets spanning tractors, JCBs, excavators, tippers, rollers, cranes, harvesters, and mixers — uniting dispatch logs, revenue breakdown, document vaults, and spares ledgers.',
    highlights: [
      'Tracks billed revenue alongside diesel, spares, and operator bhatta expenses',
      'Category-filtered machine catalog covering 8 heavy equipment classes',
      'Integrated document vault and verified dispatch ledger views',
    ],
    stack: ['Next.js 15', 'React 19', 'JavaScript', 'Dashboard UI'],
    repoUrl: 'https://github.com/vishesh-i-tech/Inventory-management',
    liveUrl: null,
    visualType: 'fleetkhata',
    shotDark: 'assets/shots/fleetkhata.webp',
    shotLight: 'assets/shots/fleetkhata.webp',
  },
  {
    id: 'surveypulse',
    category: 'fullstack',
    title: 'SurveyPulse',
    repoName: 'SurveyPulse',
    badge: 'Live · Starred',
    summary: 'Offline-first survey, consignment, and field surveyor platform with signed Google Drive backups.',
    description:
      'Built for field teams working across intermittent networks. Pairs React 18 and Vite with Capacitor Android packaging, seamless local persistence, and user-initiated cryptographically signed backups.',
    highlights: [
      'Offline-first capture workflow designed for mobile field viewports',
      'User-initiated cryptographically signed backups to Google Drive',
      'Packaged for both Web (Vercel) and Android via Capacitor',
    ],
    stack: ['React 18', 'Vite', 'Capacitor', 'Android', 'Google Drive API'],
    repoUrl: 'https://github.com/vishesh-i-tech/SurveyPulse',
    liveUrl: 'https://surveypulse.vercel.app',
    visualType: 'surveypulse',
    shotDark: 'assets/shots/surveypulse-dark.webp',
    shotLight: 'assets/shots/surveypulse-light.webp',
  },
  {
    id: 'fieldlog',
    category: 'fullstack',
    title: 'FieldLog',
    repoName: 'FieldLog',
    badge: 'Mobile App',
    summary: 'Offline-first enterprise daily attendance, reporting, and multi-site field management system.',
    description:
      'Designed for distributed operations across construction, warehouses, retail chains, logistics hubs, and security teams with an Expo-built Android APK and Render-hosted backend API.',
    highlights: [
      'Mobile-first attendance & daily reporting across distributed work sites',
      'Native Android build managed via Expo EAS Cloud (Build #6)',
      'Cloud API backend deployed on Render with offline-ready client UX',
    ],
    stack: ['TypeScript', 'Expo', 'React Native', 'Render', 'PWA'],
    repoUrl: 'https://github.com/vishesh-i-tech/FieldLog',
    liveUrl: null,
    visualType: 'fieldlog',
    shotDark: 'assets/shots/fieldlog-dark.webp',
    shotLight: 'assets/shots/fieldlog-light.webp',
  },

  // AI & Analytics
  {
    id: 'paimana',
    category: 'ai',
    title: 'PAIMANA AI',
    repoName: 'SIH26103',
    badge: 'SIH 26103',
    summary: 'Infrastructure project risk monitoring & predictive platform built for MoSPI IPMD.',
    description:
      'Smart India Hackathon (SIH26103) prototype built for the Infrastructure & Project Monitoring Division of MoSPI. Combines role-based oversight workflows with live PostgreSQL telemetry and risk trajectory tracking.',
    highlights: [
      'Role-based Supabase Auth with RLS for MoSPI Admins & Field Officers',
      'Macro telemetry dashboard with portfolio-wide risk trajectory chart',
      'Urgent priority worklist dynamically calculated from PostgreSQL rows',
    ],
    stack: ['React', 'Vite', 'Supabase', 'PostgreSQL', 'RLS Auth'],
    repoUrl: 'https://github.com/vishesh-i-tech/SIH26103',
    liveUrl: null,
    visualType: 'paimana',
    shotDark: 'assets/shots/paimana.webp',
    shotLight: 'assets/shots/paimana.webp',
  },
  {
    id: 'hack-college-ai',
    category: 'ai',
    title: 'Hack Your College Life',
    repoName: 'Hack-College-Life-AI-',
    badge: 'FastAPI',
    summary: 'Python & FastAPI application built to streamline college workflows with AI tooling.',
    description:
      'A Python backend and AI workflow prototype focused on helping students plan, organize, and automate everyday academic routines through lightweight FastAPI services.',
    highlights: [
      'Structured Python 3.10+ & FastAPI (>= 0.110) REST architecture',
      'Focused on practical student productivity & automation flows',
      'Modular repository designed for rapid feature iteration',
    ],
    stack: ['Python', 'FastAPI', 'REST API', 'AI Workflows'],
    repoUrl: 'https://github.com/vishesh-i-tech/Hack-College-Life-AI-',
    liveUrl: null,
    visualType: 'fastapi',
    shotDark: 'assets/shots/hack-college-ai.webp',
    shotLight: 'assets/shots/hack-college-ai.webp',
  },
  {
    id: 'mental-health',
    category: 'ai',
    title: 'Mental Health Analytics',
    repoName: 'mental-health-risk-prediction-',
    badge: 'Analytics',
    summary: 'Risk & prevalence analytics platform built with Python, Jupyter notebooks, and Streamlit.',
    description:
      'Exploratory data analysis and predictive modeling project surfacing mental health risk patterns and prevalence insights inside an interactive Streamlit dashboard.',
    highlights: [
      'Interactive analytics dashboard built with Streamlit & Python',
      'Reproducible data analysis pipeline inside Jupyter Notebooks',
      'Visualizes prevalence patterns and risk-prediction signals',
    ],
    stack: ['Python', 'Jupyter Notebook', 'Streamlit', 'Data Analytics'],
    repoUrl: 'https://github.com/vishesh-i-tech/mental-health-risk-prediction-',
    liveUrl: null,
    visualType: 'analytics',
    shotDark: 'assets/shots/mental-health.webp',
    shotLight: 'assets/shots/mental-health.webp',
  },

  // Web & Labs
  {
    id: 'classdesk',
    category: 'labs',
    title: 'ClassDesk',
    repoName: 'VK-Coaching-RECORDS',
    badge: 'Live Demo',
    summary: 'SaaS coaching management landing page with interactive attendance and fee simulators.',
    description:
      'Modern landing page and interactive product walkthrough for coaching institutes and tuition teachers looking to replace paper registers with a single mobile-friendly dashboard.',
    highlights: [
      'One-tap Attendance Simulator with animated SVG ring progress',
      'Fee Collection Simulator showing real-time collection bars',
      'Responsive smartphone preview mockup with live batch metrics',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel', 'SaaS UI'],
    repoUrl: 'https://github.com/vishesh-i-tech/VK-Coaching-RECORDS',
    liveUrl: 'https://vk-coaching-records.vercel.app',
    visualType: 'classdesk',
    shotDark: 'assets/shots/classdesk.webp',
    shotLight: 'assets/shots/classdesk.webp',
  },
  {
    id: 'inborn-talent',
    category: 'labs',
    title: 'Inborn Talent',
    repoName: 'INBORN-TALENT-',
    badge: 'Next.js 15',
    summary: 'Official marketing web platform for Inborn Talent career guidance built with Next.js 15+.',
    description:
      'Production marketing website crafted for an in-person DMIT fingerprint analysis and career guidance center in Chhindwara, Madhya Pradesh, leveraging Next.js App Router.',
    highlights: [
      'Built on Next.js 15+ App Router with strict TypeScript',
      'Conversion-focused responsive service & inquiry architecture',
      'Tailored for local discovery and clear parent/student communication',
    ],
    stack: ['Next.js 15', 'TypeScript', 'App Router', 'Web Platform'],
    repoUrl: 'https://github.com/vishesh-i-tech/INBORN-TALENT-',
    liveUrl: null,
    visualType: 'editorial',
    shotDark: 'assets/shots/inborn-talent.webp',
    shotLight: 'assets/shots/inborn-talent.webp',
  },
  {
    id: 'mysql-multi',
    category: 'labs',
    title: 'MySQL Multi-Connector',
    repoName: 'mysql-login-multi-connector',
    badge: 'Multi-Backend',
    summary: 'Shared HTML & MySQL auth/CRUD case study wired to parallel PHP PDO and Node.js (Express + mysql2) backends.',
    description:
      'Interactive login and student CRUD case study connecting one shared HTML frontend to MySQL through two interchangeable backends — PHP (PDO) and Node.js (Express + mysql2) — sharing the same JSON API contract and bcrypt password hashes (Flask connector planned next).',
    highlights: [
      'Parallel PHP (PDO persistent) and Node.js (Express + mysql2 pool) backends sharing one DB & API contract',
      'Full session-protected CRUD with live search, department filter, and SQL aggregate stats',
      'Cross-compatible bcrypt hashes ($2y$/$2a$), prepared statements, HttpOnly SameSite=Lax cookies & XSS-safe DOM',
    ],
    stack: ['HTML', 'MySQL', 'PHP PDO', 'Node.js', 'Express', 'mysql2'],
    repoUrl: 'https://github.com/vishesh-i-tech/mysql-login-multi-connector',
    liveUrl: null,
    visualType: 'connector',
    shotDark: 'assets/shots/mysql-multi.webp',
    shotLight: 'assets/shots/mysql-multi.webp',
  },
];

export const TALK_SCOPES = [
  'Cloud & DevOps / IaC',
  'Full-Stack Web App',
  'AI / ML Prototype',
  'Internship / Role',
];

export const TALK_TIMELINES = ['Quick sprint', '1–2 months', 'Ongoing / Full-time'];
