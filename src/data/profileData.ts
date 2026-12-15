export interface GitLogEntry {
  hash: string;
  branch?: string;
  message: string;
}

export interface StackItem {
  name: string;
  id: string;
}

export interface StatColumn {
  label: string;
  value: number;
  suffix?: string;
  rows: number;
}

export interface LanguageItem {
  name: string;
  percent: number;
  level: 5 | 4 | 3 | 2 | 1;
}

export interface PinnedProject {
  name: string;
  visibility: string;
  metricBadge: string;
  description: string;
  bullets: string[];
  tech: string[];
  url: string;
}

export interface ProfileData {
  name: string;
  bannerName: string;
  handle: string;
  avatarUrl: string;
  bio: string;
  subtitleLine1: string;
  subtitleLine2: string;
  followers: number;
  following: number;
  location: string;
  website: string;
  email: string;
  phone: string;
  gitLogs: GitLogEntry[];
  stack: StackItem[];
  extraSkills: string;
  stats: StatColumn[];
  languages: LanguageItem[];
  streak: {
    leetcodeSolved: number;
    productionProjects: number;
    apisShipped: number;
  };
  projects: PinnedProject[];
  socials: {
    github: string;
    linkedin: string;
    leetcode: string;
    email: string;
  };
}

export const DEFAULT_AVATAR_URL = '/assets/aistudio/ChatGPT_Image_Apr_16__2026__02_38_30_AM_9625e7e8.png';

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Rohit Kashyap',
  bannerName: 'ROHIT',
  handle: 'rohitkashyap7398',
  avatarUrl: DEFAULT_AVATAR_URL,
  bio: 'Results-driven B.Tech CSE graduate (2025) with 1+ year of professional experience building scalable MERN & Google Generative AI applications. Seeking full-time SDE roles at MNCs.',
  subtitleLine1: 'Full Stack Developer (MERN) · UI/UX Designer · Generative AI Enthusiast',
  subtitleLine2: 'B.Tech CSE (2025) · 10+ production projects · 150+ LeetCode · Lucknow, UP',
  followers: 150,
  following: 42,
  location: 'Lucknow, UP',
  website: 'linkedin.com/in/rohit-kashyap73',
  email: 'rohitkashyap7398@gmail.com',
  phone: '+91-7398839769',
  gitLogs: [
    {
      hash: '7f3a91c',
      branch: '(HEAD -> main)',
      message:
        'Sheryians Pvt. Ltd. | Full Stack Developer Intern & UI/UX Designer (Sep 2024 – Present · Remote) — 3+ AI MERN apps (+40% engagement), 10+ Figma screens, 20+ REST APIs (-30% integration time), zero critical bugs',
    },
    {
      hash: '4b8e20d',
      message:
        'Digi{Coders} Technologies Pvt. Ltd. | Frontend Developer (Jan 2024 – Dec 2024 · Lucknow) — Delivered 5+ React.js client projects (100% on-time) & ~25% faster page loads',
    },
    {
      hash: '9c1d44a',
      message:
        'DSA & Problem Solving | Solved 150+ problems on LeetCode (Arrays, Strings, Linked Lists, Trees, Recursion, Sorting, Hashing) — leetcode.com/u/rohit_kashyap73',
    },
    {
      hash: '2e6f18b',
      message:
        'Education | B.Tech CSE 2025 (Shrinathji Institute) · Diploma CS 2024 (BTEUP Lucknow) · B.Sc 2022 (Dr. Bhimrao Ambedkar University, Agra)',
    },
    {
      hash: '6a0c55e',
      message:
        'Certifications | Full Stack Web Dev (Sheryians) · MERN Stack · UI/UX Design Fundamentals (Figma) · Generative AI (Google AI Studio)',
    },
    {
      hash: '1d90a3f',
      message:
        'init: rohitkashyap7398@gmail.com | +91-7398839769 | Lucknow, UP — Seeking full-time SDE roles',
    },
  ],
  stack: [
    { name: 'React.js', id: 'react' },
    { name: 'Next.js', id: 'nextjs' },
    { name: 'JavaScript', id: 'javascript' },
    { name: 'Tailwind', id: 'tailwind' },
    { name: 'Node.js', id: 'nodejs' },
    { name: 'Express.js', id: 'express' },
    { name: 'MongoDB', id: 'mongodb' },
    { name: 'FastAPI', id: 'fastapi' },
    { name: 'Python', id: 'python' },
    { name: 'Three.js', id: 'threejs' },
    { name: 'GSAP', id: 'gsap' },
    { name: 'Figma', id: 'figma' },
    { name: 'React Native', id: 'reactnative' },
    { name: 'Git', id: 'git' },
  ],
  extraSkills:
    'HTML5 · CSS3 · Bootstrap · Material UI · Framer Motion · REST API · Firebase · VS Code · Vercel · Netlify · Postman · DSA',
  stats: [
    { label: 'leetcode', value: 150, suffix: '+', rows: 11 },
    { label: 'rest apis', value: 20, suffix: '+', rows: 8 },
    { label: 'projects', value: 10, suffix: '+', rows: 6 },
    { label: 'ai boost', value: 40, suffix: '%', rows: 9 },
    { label: 'perf gain', value: 25, suffix: '%', rows: 5 },
  ],
  languages: [
    { name: 'JavaScript', percent: 38, level: 5 },
    { name: 'React / Next', percent: 26, level: 4 },
    { name: 'Python / ML', percent: 14, level: 3 },
    { name: 'Tailwind / CSS', percent: 12, level: 2 },
    { name: 'HTML5', percent: 10, level: 1 },
  ],
  streak: {
    leetcodeSolved: 150,
    productionProjects: 10,
    apisShipped: 20,
  },
  projects: [
    {
      name: 'e-commerce-platform',
      visibility: 'MERN',
      metricBadge: '3-step checkout',
      description:
        'Product listing, cart & checkout with JWT admin/user roles and Razorpay real-time payments with webhook confirmation.',
      bullets: [
        'Product listing, cart & checkout with JWT admin/user roles; reduced checkout flow to 3 steps.',
        'Razorpay integration handling secure real-time payments with webhook confirmation.',
      ],
      tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Razorpay', 'JWT'],
      url: 'https://github.com/rohitkashyap7398',
    },
    {
      name: 'ai-chat-application',
      visibility: 'MERN',
      metricBadge: '<2s latency',
      description:
        'Google Generative AI integration delivering context-aware responses with full conversation history and Socket.io messaging.',
      bullets: [
        'Google Generative AI integration delivering context-aware responses with full conversation history.',
        'Real-time messaging via Socket.io; mobile-first UI with <2s response latency.',
      ],
      tech: ['MERN', 'Google Generative AI', 'Socket.io'],
      url: 'https://github.com/rohitkashyap7398',
    },
    {
      name: 'job-portal-ai-matching',
      visibility: 'AI / ML',
      metricBadge: '+60% accuracy',
      description:
        'AI recommendation engine improving job-match accuracy by ~60% and resume auto-parsing cutting manual entry by ~80%.',
      bullets: [
        'AI recommendation engine improving job-match accuracy by ~60% over keyword-based search.',
        'Resume auto-parsing reducing manual entry time for candidates by ~80%.',
      ],
      tech: ['React', 'Python', 'FastAPI', 'ML'],
      url: 'https://github.com/rohitkashyap7398',
    },
    {
      name: 'healthcare-appointment-app',
      visibility: 'MERN',
      metricBadge: 'Real-time',
      description:
        'Real-time slot booking with Socket.io, email notifications reducing no-shows, and admin panel for schedules & analytics.',
      bullets: [
        'Real-time slot booking with Socket.io; email notifications reducing no-shows.',
        'Admin panel managing doctor schedules, patient records and appointment analytics.',
      ],
      tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io'],
      url: 'https://github.com/rohitkashyap7398',
    },
    {
      name: 'food-delivery-app',
      visibility: 'MERN',
      metricBadge: '99%+ tx success',
      description:
        'Live order tracking via Socket.io, Razorpay payments with 99%+ success, and smart filters across 50+ restaurants.',
      bullets: [
        'Live order tracking via Socket.io; Razorpay payments with 99%+ transaction success.',
        'Restaurant listing with smart filters — supports 50+ restaurants in demo dataset.',
      ],
      tech: ['MERN', 'Socket.io', 'Razorpay'],
      url: 'https://github.com/rohitkashyap7398',
    },
    {
      name: 'blog-cms-platform',
      visibility: 'Next.js',
      metricBadge: '+35% SEO score',
      description:
        'Next.js SSR boosting SEO score by ~35% vs CSR, complete with rich text editor, image upload, and admin dashboard.',
      bullets: [
        'Next.js SSR boosting SEO score by ~35% vs client-side-only rendering.',
        'Rich text editor with image upload; admin panel managing unlimited posts & categories.',
      ],
      tech: ['Next.js', 'MongoDB', 'SSR'],
      url: 'https://github.com/rohitkashyap7398',
    },
    {
      name: '3d-portfolio-website',
      visibility: 'WebGL',
      metricBadge: '60fps · 500+ views',
      description:
        'Three.js + GSAP scroll animations achieving 60fps on mid-range devices with particle systems and WebGL shaders.',
      bullets: [
        'Three.js + GSAP scroll animations achieving 60fps on mid-range devices.',
        'Particle systems and WebGL shaders; showcased advanced frontend skill to 500+ visitors.',
      ],
      tech: ['Three.js', 'GSAP', 'WebGL'],
      url: 'https://github.com/rohitkashyap7398',
    },
    {
      name: 'social-media-app',
      visibility: 'Mobile',
      metricBadge: 'React Native',
      description:
        'Cross-platform mobile app with real-time Firebase chat, posts, image filters, follow feed, and FCM push notifications.',
      bullets: [
        'Cross-platform mobile app with real-time Firebase chat, posts, and image filters.',
        'Follow system & personalised feed; push notifications via Firebase Cloud Messaging.',
      ],
      tech: ['React Native', 'Firebase', 'FCM'],
      url: 'https://github.com/rohitkashyap7398',
    },
  ],
  socials: {
    github: 'https://github.com/rohitkashyap7398',
    linkedin: 'https://linkedin.com/in/rohit-kashyap73',
    leetcode: 'https://leetcode.com/u/rohit_kashyap73',
    email: 'mailto:rohitkashyap7398@gmail.com',
  },
};

export const PIXEL_FONT: Record<string, string[]> = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10111', '10001', '10001', '01110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  '0': ['01110', '10011', '10101', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  ' ': ['000', '000', '000', '000', '000', '000', '000'],
};

export function buildBannerGrid(text: string): { grid: number[][]; cols: number; rows: number } {
  const clean = (text.trim() || 'ROHIT').toUpperCase().slice(0, 10);
  const chars = clean.split('');
  const glyphRows = 7;
  const padY = 1;
  const padX = 2;

  const textRows: number[][] = Array.from({ length: glyphRows }, () => []);
  chars.forEach((ch, idx) => {
    const pattern = PIXEL_FONT[ch] ?? PIXEL_FONT[' '];
    for (let r = 0; r < glyphRows; r++) {
      const rowStr = pattern[r] || '00000';
      for (let c = 0; c < rowStr.length; c++) {
        textRows[r].push(rowStr[c] === '1' ? 5 : 0);
      }
      if (idx < chars.length - 1) {
        textRows[r].push(0);
      }
    }
  });

  const textWidth = textRows[0]?.length ?? 0;
  const cols = textWidth + padX * 2;
  const rows = glyphRows + padY * 2;

  const grid: number[][] = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let r = 0; r < glyphRows; r++) {
    for (let c = 0; c < textWidth; c++) {
      grid[r + padY][c + padX] = textRows[r][c];
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 0) {
        const hasDirectNeighbor =
          (r > 0 && grid[r - 1][c] === 5) ||
          (r < rows - 1 && grid[r + 1][c] === 5) ||
          (c > 0 && grid[r][c - 1] === 5) ||
          (c < cols - 1 && grid[r][c + 1] === 5);
        if (hasDirectNeighbor) {
          const hash = (r * 31 + c * 17) % 5;
          if (hash === 0 || hash === 2) {
            grid[r][c] = 1;
          }
        }
      } else if (grid[r][c] === 5) {
        const hash = (r * 13 + c * 7) % 6;
        if (hash === 0) grid[r][c] = 4;
      }
    }
  }

  return { grid, cols, rows };
}

export interface HeatmapCell {
  col: number;
  row: number;
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
  dateLabel: string;
}

export function generateStreakHeatmap(): HeatmapCell[] {
  const cols = 52;
  const rows = 7;
  const cells: HeatmapCell[] = [];
  const startDate = new Date('2025-12-21T00:00:00');

  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      const dayIndex = col * 7 + row;
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + dayIndex);
      const dateLabel = d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });

      const seed = Math.sin(col * 12.9898 + row * 78.233) * 43758.5453;
      const rand = seed - Math.floor(seed);

      const isRecentStreak = dayIndex >= cols * 7 - 14;
      const isCluster = col >= 30 && col <= 39 && row >= 1 && row <= 5;

      let level: 0 | 1 | 2 | 3 | 4 = 0;
      let count = 0;

      if (isRecentStreak) {
        level = rand > 0.4 ? 4 : 3;
        count = level === 4 ? 12 : 8;
      } else if (isCluster) {
        level = rand > 0.35 ? 4 : rand > 0.15 ? 3 : 2;
        count = level * 4 + Math.floor(rand * 3);
      } else if (rand > 0.84) {
        level = 4;
        count = 10 + Math.floor(rand * 5);
      } else if (rand > 0.64) {
        level = 3;
        count = 6 + Math.floor(rand * 4);
      } else if (rand > 0.42) {
        level = 2;
        count = 3 + Math.floor(rand * 3);
      } else if (rand > 0.26) {
        level = 1;
        count = 1 + Math.floor(rand * 2);
      }

      cells.push({ col, row, level, count, dateLabel });
    }
  }
  return cells;
}

export function getFallbackPortraitGrid(size = 24): number[][] {
  const grid: number[][] = [];
  for (let r = 0; r < size; r++) {
    const row: number[] = [];
    for (let c = 0; c < size; c++) {
      const dx = (c - size / 2 + 0.5) / (size * 0.36);
      const dy = (r - size * 0.44) / (size * 0.42);
      const headDist = Math.sqrt(dx * dx + dy * dy);
      const shoulderDy = (r - size * 0.92) / (size * 0.25);
      const shoulderDx = (c - size / 2 + 0.5) / (size * 0.52);
      const shoulderDist = Math.sqrt(shoulderDx * shoulderDx + shoulderDy * shoulderDy);

      let val = 0;
      if (headDist < 0.72) {
        const lightBias = c < size * 0.52 ? 1.15 : 0.75;
        const raw = (1 - headDist * 0.8) * lightBias;
        val = Math.min(5, Math.max(1, Math.round(raw * 4.5)));
      } else if (headDist < 0.95 && r < size * 0.65) {
        val = ((r * 7 + c * 11) % 3 === 0) ? 2 : 1;
      } else if (shoulderDist < 0.92 && r >= size * 0.68) {
        val = c < size * 0.5 ? 2 : 1;
      }
      row.push(val);
    }
    grid.push(row);
  }
  return grid;
}
