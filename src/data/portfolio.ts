export type ArtboardId =
  | 'home'
  | 'work-dcc'
  | 'work-masteria'
  | 'work-jarvis'
  | 'builds'
  | 'about'
  | 'contact';

export interface ArtboardMeta {
  id: ArtboardId;
  label: string;
  shortTitle: string;
  x: number;
  y: number;
}

export const ARTBOARD_WIDTH = 1100;
export const ARTBOARD_GAP = 200;
export const MIN_ZOOM = 0.3;
export const MAX_ZOOM = 1.6;
export const DEFAULT_ZOOM = 0.82;

export const ARTBOARDS: ArtboardMeta[] = [
  { id: 'home', label: 'Home', shortTitle: 'Home', x: 0, y: 0 },
  {
    id: 'work-dcc',
    label: 'Work / Case Study 1',
    shortTitle: 'Developer Command Center',
    x: (ARTBOARD_WIDTH + ARTBOARD_GAP) * 1,
    y: 0,
  },
  {
    id: 'work-masteria',
    label: 'Work / Case Study 2',
    shortTitle: 'Masteria',
    x: (ARTBOARD_WIDTH + ARTBOARD_GAP) * 2,
    y: 0,
  },
  {
    id: 'work-jarvis',
    label: 'Work / Case Study 3',
    shortTitle: 'JARVIS (VISION AI OS)',
    x: (ARTBOARD_WIDTH + ARTBOARD_GAP) * 3,
    y: 0,
  },
  {
    id: 'builds',
    label: 'Builds & Experiments',
    shortTitle: 'Builds & Experiments',
    x: (ARTBOARD_WIDTH + ARTBOARD_GAP) * 4,
    y: 0,
  },
  {
    id: 'about',
    label: 'About Me',
    shortTitle: 'About',
    x: (ARTBOARD_WIDTH + ARTBOARD_GAP) * 5,
    y: 0,
  },
  {
    id: 'contact',
    label: 'Contact',
    shortTitle: 'Contact',
    x: (ARTBOARD_WIDTH + ARTBOARD_GAP) * 6,
    y: 0,
  },
];

export const PROFILE = {
  fullName: 'Sri Ram Ake',
  firstName: 'Sri Ram',
  initials: 'SR',
  role: 'Full-Stack Developer & AI Systems Builder',
  tagline: 'Building modern web experiences and intelligent systems.',
  education: '3rd-Year B.Tech Information Technology',
  college: 'Aditya College of Engineering and Technology',
  graduation: '2028',
  location: 'Andhra Pradesh, India',
  languages: 'English, Telugu',
  email: 'akesurekha@gmail.com',
  linkedin: 'https://linkedin.com/in/sri-ram-ake-1b8075299/',
  linkedinHandle: '/sri-ram-ake',
  github: 'https://github.com/Sriram-ake',
  githubHandle: '@Sriram-ake',
  resumeUrl: '/Sri-Ram-Ake-Resume.pdf',
  resumeFileName: 'Sri-Ram-Ake-Resume.pdf',
};

export interface CaseStudySection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: 'work-dcc' | 'work-masteria' | 'work-jarvis';
  number: string;
  tag: string;
  title: string;
  subtitle: string;
  githubUrl: string;
  repoName: string;
  accentColor: string;
  accentBg: string;
  sticker: 'code' | 'rpg' | 'spark';
  techStack: string[];
  metrics: CaseStudyMetric[];
  lead: string;
  sections: CaseStudySection[];
  takeaway: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'work-dcc',
    number: '01',
    tag: 'Full-Stack Workspace',
    title: 'Developer Command Center',
    subtitle:
      'A local-first developer productivity dashboard backed by Spring Boot, JWT security, and real on-disk persistence.',
    githubUrl: 'https://github.com/Sriram-ake/developer-command-center',
    repoName: 'Sriram-ake/developer-command-center',
    accentColor: '#145858',
    accentBg: '#0f2f2f',
    sticker: 'code',
    techStack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Java 17',
      'Spring Boot 3.3.5',
      'Spring Data JPA',
      'Spring Security (JWT)',
      'MySQL / H2',
    ],
    metrics: [
      { value: '100%', label: 'Real on-disk persistence (zero mock data)' },
      { value: '11+', label: 'Integrated developer modules' },
      { value: 'Dual DB', label: 'File-based H2 default & MySQL profile' },
    ],
    lead: 'Most student dashboards scatter DSA sheets, roadmaps, job applications, and project notes across five different tabs. I built Developer Command Center to unify everything inside one fast, local-first workspace powered by a real Spring Boot API.',
    sections: [
      {
        heading: 'One Workspace, Zero Mock Data',
        body: 'Every tracker persists directly to a real relational database via Spring Data JPA. The default profile uses a file-based H2 database for zero-setup local runs, while switching a Spring profile connects straight to MySQL for production workloads.',
      },
      {
        heading: 'Core Modules Built',
        body: 'Instead of a toy todo list, the workspace mirrors how I actually study, ship projects, and prepare for software engineering roles:',
        bullets: [
          'DSA tracker, coding snippets library, and structured learning roadmap.',
          'Projects, goals, notes, job applications tracker, and a built-in resume builder.',
          'Live GitHub stats, Recharts analytics dashboards, and an optional AI study assistant.',
          'Spring Security with JWT authentication separating user state and API routes.',
        ],
      },
      {
        heading: 'Architecture & Maintainability',
        body: 'The frontend is organized into typed React 18 pages with Vite and Tailwind, communicating with a layered Spring Boot 3.3.5 backend (controllers, services, entities, security, and seed data). Maven Wrapper keeps setup reproducible on any machine.',
      },
    ],
    takeaway:
      'Designed to run fast on localhost with real relational data, clean API boundaries, and zero external SaaS lock-in.',
  },
  {
    id: 'work-masteria',
    number: '02',
    tag: 'Android EdTech RPG',
    title: 'Masteria — Learn. Quest. Level Up.',
    subtitle:
      'An adaptive learning RPG for Android where diagnostics shape bite-sized quests and mastery unlocks new regions.',
    githubUrl: 'https://github.com/Sriram-ake/masteria',
    repoName: 'Sriram-ake/masteria',
    accentColor: '#5b3df5',
    accentBg: '#19143a',
    sticker: 'rpg',
    techStack: [
      'Kotlin 2.4',
      'Jetpack Compose',
      'Material 3',
      'Ktor 3.6',
      'MongoDB Atlas',
      'GitHub Actions CI',
      'Render',
    ],
    metrics: [
      { value: 'XP', label: 'Rewarded for mastery gained, not time spent' },
      { value: 'CI/CD', label: 'Automated APK builds & releases' },
      { value: 'Ktor 3.6', label: 'Lightweight Kotlin backend API' },
    ],
    lead: 'Most learning apps reward streaks and passive screen time rather than actual understanding. Masteria flips the loop: a short diagnostic locates your weakest topic, generates targeted quests, and adapts difficulty dynamically as you play.',
    sections: [
      {
        heading: 'Adaptive Diagnostic & Quest Loop',
        body: 'Instead of forcing every learner through the same static syllabus, Masteria starts with a focused diagnostic. From there it builds bite-sized quests around knowledge gaps and adapts question selection in real time based on performance.',
      },
      {
        heading: 'End-to-End Kotlin Stack',
        body: 'Using Kotlin across both client and server keeps domain models consistent and development tight:',
        bullets: [
          'Android app built with Kotlin 2.4 and Jetpack Compose (Material 3) for crisp, stateful UI.',
          'Backend API powered by Ktor 3.6 deployed on Render with MongoDB Atlas persistence.',
          'Automated GitHub Actions pipelines for continuous integration and tagged APK releases.',
        ],
      },
      {
        heading: 'Progression That Means Something',
        body: 'Players earn XP specifically for mastery gained—never for idling—and face boss battles to unlock the next region of their skill map. The RPG framing turns deliberate practice into something learners actually want to return to.',
      },
    ],
    takeaway:
      'A full-stack mobile product combining adaptive pedagogy, game progression mechanics, and automated Android release engineering.',
  },
  {
    id: 'work-jarvis',
    number: '03',
    tag: 'Autonomous AI Assistant',
    title: 'JARVIS — VISION AI OS',
    subtitle:
      'A standalone cross-platform multimodal AI assistant with voice, wake-word, web dashboard, CLI, and 159 built-in tools.',
    githubUrl: 'https://github.com/Sriram-ake/JARVIS',
    repoName: 'Sriram-ake/JARVIS',
    accentColor: '#0e6ba8',
    accentBg: '#0b1e33',
    sticker: 'spark',
    techStack: [
      'Python',
      'FastAPI',
      'WebSockets',
      'LLM Tool Calling',
      'STT / TTS',
      'Wake-Word Detection',
      'Cross-Platform OS Layer',
    ],
    metrics: [
      { value: '159', label: 'Built-in executable tools' },
      { value: '3 OS', label: 'Windows, Linux & macOS abstraction' },
      { value: '4 Modes', label: 'Voice, Wake-Word, Web UI & CLI' },
    ],
    lead: 'Most AI assistants stop at chatting inside a browser tab. VISION (JARVIS) is a self-contained multimodal AI operating system designed to talk, listen, browse, control apps, manage files, run terminals, and execute real workflows across operating systems.',
    sections: [
      {
        heading: 'One Abstraction Layer for Three Operating Systems',
        body: 'Originally built on Windows, VISION was refactored to be completely OS-independent. Every platform-specific operation—opening files, locking the screen, pinging, printing, playing audio, or launching terminals—routes through `vision/platform.py`, detecting the OS and dispatching the right backend automatically.',
      },
      {
        heading: 'Multimodal Interaction Modes',
        body: 'You can interact with the same underlying tool engine however you prefer:',
        bullets: [
          'Voice Mode: Microphone -> STT -> LLM reasoning -> tool calls -> TTS playback.',
          'Wake-Word Mode: Hands-free "Hey VISION" trigger loop.',
          'Web Dashboard: Real-time FastAPI + WebSocket interface running at localhost:8000.',
          'CLI Mode: Fast interactive terminal interface for developer workflows.',
        ],
      },
      {
        heading: '159 Built-In Tools',
        body: 'Rather than a thin prompt wrapper, VISION exposes 159 callable tools spanning file operations, system automation, networking, hardware control, printing, media, reminders, WhatsApp messaging, remote servers, and sandboxed code execution.',
      },
    ],
    takeaway:
      'Built to bridge LLM reasoning with real desktop automation—cleanly, modularly, and without Windows-only calls leaking into runtime.',
  },
];

export interface ExperimentItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  repoUrl: string;
  accent: string;
  highlight?: string;
  demoKey?: 'podhelp';
}

export const EXPERIMENTS: ExperimentItem[] = [
  {
    id: 'flappy-bird',
    title: 'Flappy Bird: Neural Flight',
    category: 'AI Experiment',
    summary:
      'Reinforcement-learning arcade lab pairing a custom Pygame Flappy Bird environment with Gymnasium and PyTorch neural flight policies.',
    stack: ['Python 3.10+', 'PyTorch 2.0+', 'Gymnasium', 'Pygame'],
    repoUrl: 'https://github.com/Sriram-ake/flappy_bird',
    accent: '#e07a2c',
    highlight: 'Featured Experiment',
  },
  {
    id: 'gamehub',
    title: 'GameHub Arcade Platform',
    category: 'Full-Stack Build',
    summary:
      'Unified JWT-authenticated portal hosting 4 Canvas games (Snake, Flappy Bird, 2048, Tic Tac Toe with Minimax AI), anti-cheat rate checks, leaderboards, and XP.',
    stack: ['Spring Boot', 'JWT', 'JPA', 'HTML5 Canvas', 'H2 / MySQL'],
    repoUrl: 'https://github.com/Sriram-ake/gamehub',
    accent: '#145858',
  },
  {
    id: 'snapgrade',
    title: 'SnapGrade (Smart Education)',
    category: 'On-Device AI',
    summary:
      'Phone-first Android grading app for handwritten answers using CameraX, Google ML Kit OCR v2, and local edge inference (~1.9–2.8s end-to-end, zero cloud).',
    stack: ['Kotlin', 'Jetpack Compose', 'CameraX', 'ML Kit OCR v2'],
    repoUrl: 'https://github.com/Sriram-ake/smarteducation',
    accent: '#5b3df5',
  },
  {
    id: 'quizmaster',
    title: 'QuizMaster Pro',
    category: 'Interactive Demo',
    summary:
      'Timed engineering quiz across Web Architecture, Distributed Systems, Security & Cloud, and JavaScript Core with 20s animated timers and explanations.',
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    repoUrl: 'https://github.com/Sriram-ake/quiz-app',
    accent: '#2563eb',
  },
  {
    id: 'dsa-java',
    title: 'DSA & Java Problem Solving',
    category: 'Core Engineering',
    summary:
      'Curated Java implementations across algorithms, data structures, and interview patterns maintained across DSA and DSA-2 repositories.',
    stack: ['Java', 'Algorithms', 'Data Structures'],
    repoUrl: 'https://github.com/Sriram-ake/DSA-2',
    accent: '#8a5a3c',
  },
  {
    id: 'podhelp',
    title: 'PodHelp — Live Term Translator',
    category: 'Chrome Extension · v3.1.0',
    summary:
      'Manifest V3 Chrome extension that catches heavy words in YouTube/podcast captions and live mic audio, showing plain-English meanings in an obsidian-glass card.',
    stack: ['Manifest V3', 'JavaScript', 'Shadow DOM', 'Speech API'],
    repoUrl: 'https://github.com/Sriram-ake/podhelp',
    accent: '#0e6ba8',
    highlight: 'Live Demo',
    demoKey: 'podhelp',
  },
];

export interface JourneyStamp {
  id: string;
  org: string;
  top: string;
  center: string;
  bottom: string;
  period: string;
  color: string;
  tilt: number;
  shape: 'rect' | 'round' | 'pill';
}

export const JOURNEY_STAMPS: JourneyStamp[] = [
  {
    id: 'ssc',
    org: 'Z P High School, Pandalapaka',
    top: 'SCHOOLING · SSC',
    center: 'Z P HIGH SCHOOL',
    bottom: 'PANDALAPAKA',
    period: 'SSC',
    color: '#6e5847',
    tilt: -5,
    shape: 'rect',
  },
  {
    id: 'inter',
    org: 'Gamyam Junior College',
    top: 'INTERMEDIATE',
    center: 'GAMYAM JR COLLEGE',
    bottom: '2022 — 2024',
    period: '2022–2024',
    color: '#145858',
    tilt: 4,
    shape: 'round',
  },
  {
    id: 'btech',
    org: 'Aditya College of Engineering and Technology',
    top: 'B.TECH · INFO TECH',
    center: 'ADITYA CET',
    bottom: '2024 — 2028',
    period: '2024–2028',
    color: '#2c4a8a',
    tilt: -3,
    shape: 'rect',
  },
  {
    id: 'apssdc',
    org: 'APSSDC',
    top: 'INTERNSHIP',
    center: 'AWS CLOUD & DEVOPS',
    bottom: 'APSSDC ★ CERTIFIED',
    period: 'Internship',
    color: '#9b4f2b',
    tilt: 5,
    shape: 'pill',
  },
  {
    id: 'cisco',
    org: 'Cisco Networking Academy',
    top: 'CERTIFICATION',
    center: 'JS ESSENTIALS 1 & 2',
    bottom: 'CISCO NETACAD',
    period: 'Certified',
    color: '#1e6e5c',
    tilt: -4,
    shape: 'round',
  },
];

export const INTERESTS = [
  {
    title: 'Java & Backend',
    note: 'Spring Boot, REST APIs, JWT auth, JPA & MySQL',
    tone: '#eef5f4',
    accent: '#145858',
    icon: 'server',
  },
  {
    title: 'Data Structures',
    note: 'Daily Java DSA practice & algorithmic thinking',
    tone: '#f6f1eb',
    accent: '#8a5a3c',
    icon: 'cpu',
  },
  {
    title: 'AI Systems',
    note: 'Tool-calling agents, RL experiments & edge OCR',
    tone: '#f0eefa',
    accent: '#5b3df5',
    icon: 'sparkles',
  },
  {
    title: 'Cloud & DevOps',
    note: 'AWS foundations, CI/CD APK releases & Docker',
    tone: '#eef4fb',
    accent: '#0e6ba8',
    icon: 'cloud',
  },
];
