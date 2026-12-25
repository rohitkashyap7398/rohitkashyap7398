import {
  buildBannerGrid,
  generateStreakHeatmap,
  getFallbackPortraitGrid,
  ProfileData,
} from '../data/profileData';

const DARK_RED = [
  'rgba(167,243,208,0.08)',
  'rgba(15,77,44,0.74)',
  'rgba(22,124,70,0.86)',
  'rgba(34,179,104,0.92)',
  'rgba(82,229,154,0.96)',
  '#d8ffe9',
];
const LIGHT_RED = [
  'rgba(167,243,208,0.13)',
  'rgba(17,94,54,0.74)',
  'rgba(26,146,84,0.86)',
  'rgba(46,196,118,0.92)',
  'rgba(104,238,170,0.96)',
  '#eafff3',
];

function glassOrbDefs(id: string, isDark: boolean): string {
  const base = isDark ? '#020e08' : '#051d11';
  const sageA = isDark ? 'rgba(96,196,140,0.52)' : 'rgba(128,214,164,0.68)';
  const sageB = isDark ? 'rgba(24,96,58,0.34)' : 'rgba(36,122,74,0.48)';
  const deepPine = isDark ? 'rgba(1,10,5,0.96)' : 'rgba(2,16,8,0.94)';
  const midGreen = isDark ? 'rgba(16,82,48,0.55)' : 'rgba(24,104,62,0.62)';
  const coreMint = isDark ? 'rgba(52,211,153,0.28)' : 'rgba(84,224,152,0.42)';
  return `<defs>
    <radialGradient id="${id}O1" cx="84%" cy="18%" r="62%">
      <stop offset="0%" stop-color="${sageA}"/>
      <stop offset="46%" stop-color="${sageB}"/>
      <stop offset="100%" stop-color="${base}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${id}O2" cx="14%" cy="84%" r="58%">
      <stop offset="0%" stop-color="${deepPine}"/>
      <stop offset="48%" stop-color="${midGreen}" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="${base}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${id}O3" cx="52%" cy="48%" r="48%">
      <stop offset="0%" stop-color="${coreMint}"/>
      <stop offset="100%" stop-color="${base}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${id}GL" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="rgba(167,243,208,${isDark ? '0.10' : '0.16'})"/>
      <stop offset="55%" stop-color="rgba(6,32,18,${isDark ? '0.18' : '0.12'})"/>
      <stop offset="100%" stop-color="rgba(110,231,183,${isDark ? '0.08' : '0.13'})"/>
    </linearGradient>
  </defs>`;
}

function glassCanvasRects(w: number, h: number, id: string, isDark: boolean): string {
  const base = isDark ? '#020e08' : '#051d11';
  const stroke = isDark ? 'rgba(134,239,172,0.22)' : 'rgba(167,243,208,0.36)';
  return `<rect width="${w}" height="${h}" rx="16" fill="${base}"/>
  <rect width="${w}" height="${h}" rx="16" fill="url(#${id}O1)"/>
  <rect width="${w}" height="${h}" rx="16" fill="url(#${id}O2)"/>
  <rect width="${w}" height="${h}" rx="16" fill="url(#${id}O3)"/>
  <rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" rx="15.5" fill="url(#${id}GL)" stroke="${stroke}" stroke-width="1.2"/>`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function wrapText(text: string, maxChars: number, maxLines = 2): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    const next = current ? `${current} ${w}` : w;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) {
        break;
      }
    } else {
      current = next;
    }
  }
  const usedWords = lines.join(' ').split(/\s+/).filter(Boolean).length;
  const remaining = words.slice(usedWords).join(' ');
  if (remaining) {
    lines.push(
      remaining.length > maxChars ? `${remaining.slice(0, maxChars - 1)}…` : remaining
    );
  }
  return lines.slice(0, maxLines);
}

export async function samplePortraitMatrix(avatarUrl: string, size = 24): Promise<number[][]> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(getFallbackPortraitGrid(size));
          return;
        }
        const isTall = img.height > img.width * 1.15;
        const cropSize = isTall ? img.width * 0.56 : Math.min(img.width, img.height) * 0.62;
        const sx = isTall ? img.width * 0.14 : (img.width - cropSize) * 0.5;
        const sy = isTall ? img.height * 0.13 : img.height * 0.04;
        ctx.drawImage(img, sx, sy, cropSize, cropSize, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;

        const cornerIndices = [0, (size - 1) * 4];
        let bgR = 0,
          bgG = 0,
          bgB = 0;
        cornerIndices.forEach((idx) => {
          bgR += data[idx];
          bgG += data[idx + 1];
          bgB += data[idx + 2];
        });
        bgR /= cornerIndices.length;
        bgG /= cornerIndices.length;
        bgB /= cornerIndices.length;

        const subjectLums: number[] = [];
        const pixelInfo: { isBg: boolean; lum: number }[] = [];
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i],
            g = data[i + 1],
            b = data[i + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const dist = Math.hypot(r - bgR, g - bgG, b - bgB);
          const isBg = dist < 30;
          pixelInfo.push({ isBg, lum });
          if (!isBg) subjectLums.push(lum);
        }

        const sorted = [...subjectLums].sort((a, b) => a - b);
        const lowCut = sorted[Math.floor(sorted.length * 0.08)] ?? 20;
        const highCut = sorted[Math.floor(sorted.length * 0.94)] ?? 230;
        const range = Math.max(1, highCut - lowCut);

        const grid: number[][] = [];
        for (let r = 0; r < size; r++) {
          const row: number[] = [];
          for (let c = 0; c < size; c++) {
            const info = pixelInfo[r * size + c];
            if (info.isBg) {
              row.push(0);
              continue;
            }
            const clamped = Math.max(0, Math.min(1, (info.lum - lowCut) / range));
            const norm = Math.pow(clamped, 0.78);
            let level = 2;
            if (norm > 0.74) level = 5;
            else if (norm > 0.5) level = 4;
            else if (norm > 0.26) level = 3;
            row.push(level);
          }
          grid.push(row);
        }
        resolve(grid);
      } catch {
        resolve(getFallbackPortraitGrid(size));
      }
    };
    img.onerror = () => resolve(getFallbackPortraitGrid(size));
    img.src = avatarUrl;
  });
}

// 1. HERO BANNER SVG (continuous shimmer sweep on ROHIT + breathing portrait mosaic)
export function generateHeroSvg(
  profile: ProfileData,
  portraitGrid: number[][],
  isDark = true
): string {
  const palette = isDark ? DARK_RED : LIGHT_RED;
  const frameBg = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.14)';
  const frameBorder = isDark ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.36)';
  const textSub = 'rgba(255,255,255,0.88)';
  const banner = buildBannerGrid(profile.bannerName);

  const sqSize = 7;
  const gap = 2;
  const portraitStep = sqSize + gap;
  const pOffsetX = 34;
  const pOffsetY = 26;
  const pBoxSize = portraitGrid.length * portraitStep - gap;

  let portraitRects = '';
  portraitGrid.forEach((row, r) => {
    row.forEach((level, c) => {
      const x = pOffsetX + c * portraitStep;
      const y = pOffsetY + r * portraitStep;
      portraitRects += `<rect x="${x}" y="${y}" width="${sqSize}" height="${sqSize}" rx="1.5" fill="${palette[0]}"/>`;
      if (level > 0) {
        const delay = (((r * 0.08 + c * 0.06) % 3.2)).toFixed(2);
        const cls = level >= 4 ? 'p-glow' : 'p-pulse';
        portraitRects += `<rect class="${cls}" style="animation-delay:-${delay}s" x="${x}" y="${y}" width="${sqSize}" height="${sqSize}" rx="1.5" fill="${palette[level]}"/>`;
      }
    });
  });

  const bSq = 12;
  const bGap = 3;
  const bStep = bSq + bGap;
  const bannerWidth = banner.cols * bStep - bGap;
  const bOffsetX = Math.max(300, 824 - bannerWidth);
  const bOffsetY = 36;

  let bannerRects = '';
  banner.grid.forEach((row, r) => {
    row.forEach((level, c) => {
      const x = bOffsetX + c * bStep;
      const y = bOffsetY + r * bStep;
      bannerRects += `<rect x="${x}" y="${y}" width="${bSq}" height="${bSq}" rx="2" fill="${palette[0]}"/>`;
      if (level > 0) {
        const delay = (c * 0.09 + r * 0.03).toFixed(2);
        const cls = level >= 4 ? 'b-wave' : 'b-dim';
        bannerRects += `<rect class="${cls}" style="animation-delay:-${delay}s" x="${x}" y="${y}" width="${bSq}" height="${bSq}" rx="2" fill="${palette[level]}"/>`;
      }
    });
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 272" width="860" height="272" role="img" aria-label="${escapeXml(profile.name)} GitHub Banner">
  ${glassOrbDefs('h', isDark)}
  <style>
    .b-wave { transform-box: fill-box; transform-origin: center; animation: bWave 3.2s ease-in-out infinite; }
    .b-dim { animation: bDim 3.6s ease-in-out infinite; }
    .p-glow { transform-box: fill-box; transform-origin: center; animation: pGlow 3.2s ease-in-out infinite; }
    .p-pulse { animation: pPulse 4s ease-in-out infinite; }
    @keyframes bWave {
      0%, 100% { opacity: 0.78; transform: scale(1); }
      18% { opacity: 1; transform: scale(1.16); fill: #eafff3; }
      38% { opacity: 0.88; transform: scale(1); }
    }
    @keyframes bDim {
      0%, 100% { opacity: 0.35; }
      50% { opacity: 0.92; }
    }
    @keyframes pGlow {
      0%, 100% { opacity: 0.84; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.12); fill: #d8ffe9; }
    }
    @keyframes pPulse {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .sub { font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; font-size: 13px; font-weight: 500; fill: ${textSub}; }
  </style>
  ${glassCanvasRects(860, 272, 'h', isDark)}
  <rect x="${pOffsetX - 8}" y="${pOffsetY - 8}" width="${pBoxSize + 16}" height="${pBoxSize + 16}" rx="10" fill="${frameBg}" stroke="${frameBorder}"/>
  ${portraitRects}
  ${bannerRects}
  <text x="822" y="210" text-anchor="end" class="sub">${escapeXml(profile.subtitleLine1)}</text>
  <text x="822" y="232" text-anchor="end" class="sub">${escapeXml(profile.subtitleLine2)}</text>
</svg>`;
}

// 2. ABOUT WINDING TIMELINE SVG (matches the 360° curved dashed path with flowing dashes + floating badges)
export function generateAboutTimelineSvg(profile: ProfileData, isDark = true): string {
  const cardBg = isDark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.18)';
  const border = isDark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.38)';
  const textMain = '#ffffff';
  const textSub = 'rgba(255,255,255,0.82)';
  const crimson = '#a7f3d0';
  const darkNodeBg = isDark ? 'rgba(110,231,183,0.07)' : 'rgba(167,243,208,0.12)';
  const darkNodeBorder = border;

  const nodes = [
    {
      x: 295,
      y: 122,
      w: 270,
      hash: '7f3a91c',
      title: 'Sheryians Pvt. Ltd.',
      sub: 'Full Stack Dev Intern · Sep 2024 – Present',
      variant: 'crimson',
    },
    {
      x: 495,
      y: 222,
      w: 275,
      hash: '4b8e20d',
      title: 'Digi{Coders} Technologies',
      sub: 'Frontend Developer · Jan – Dec 2024',
      variant: 'dark',
    },
    {
      x: 90,
      y: 318,
      w: 265,
      hash: '9c1d44a',
      title: '150+ LeetCode DSA',
      sub: 'Arrays · Trees · Recursion · Hashing',
      variant: 'crimson',
    },
    {
      x: 495,
      y: 414,
      w: 275,
      hash: '2e6f18b',
      title: 'B.Tech CSE (2025)',
      sub: 'Diploma CS (2024) · B.Sc (2022)',
      variant: 'dark',
    },
    {
      x: 90,
      y: 508,
      w: 265,
      hash: '6a0c55e',
      title: '4 Certifications',
      sub: 'Full Stack · MERN · Figma · GenAI',
      variant: 'crimson',
    },
    {
      x: 295,
      y: 604,
      w: 270,
      hash: '1d90a3f',
      title: 'Ready for SDE Roles',
      sub: 'Lucknow, UP · 10+ Production Apps',
      variant: 'dark',
    },
  ];

  const nodeMarkup = nodes
    .map((n, idx) => {
      const fill = n.variant === 'crimson' ? 'rgba(34,179,104,0.40)' : darkNodeBg;
      const stroke = n.variant === 'crimson' ? 'rgba(167,243,208,0.58)' : darkNodeBorder;
      const cx = n.x + n.w / 2;
      const delay = (idx * 0.45).toFixed(2);
      return `
  <g class="node" style="animation-delay:-${delay}s">
    <rect x="${cx - 34}" y="${n.y - 26}" width="68" height="20" rx="5" fill="${cardBg}" stroke="${border}"/>
    <circle cx="${cx - 21}" cy="${n.y - 16}" r="3.2" fill="${crimson}"/>
    <text x="${cx + 5}" y="${n.y - 12.5}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.5" font-weight="600" fill="${textMain}">${n.hash}</text>
    <rect x="${n.x}" y="${n.y}" width="${n.w}" height="52" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
    <text x="${cx}" y="${n.y + 22}" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="13" font-weight="700" fill="#ffffff">${escapeXml(n.title)}</text>
    <text x="${cx}" y="${n.y + 39}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="9.8" fill="#ffffff" opacity="0.88">${escapeXml(n.sub)}</text>
  </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 726" width="860" height="726" role="img" aria-label="About Timeline">
  ${glassOrbDefs('a', isDark)}
  <style>
    .dash { stroke-dasharray: 8 8; animation: dashMove 1.4s linear infinite; }
    .node { animation: floatNode 3.6s ease-in-out infinite; }
    .plane { transform-box: fill-box; transform-origin: center; animation: floatNode 2.6s ease-in-out infinite; }
    @keyframes dashMove { to { stroke-dashoffset: -32; } }
    @keyframes floatNode { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
    .hdr-sec { font-family: ui-monospace, monospace; font-size: 12px; font-weight: 600; fill: ${textMain}; }
    .hdr-sub { font-family: ui-monospace, monospace; font-size: 11px; fill: ${textSub}; }
  </style>
  ${glassCanvasRects(860, 726, 'a', isDark)}

  <!-- Section Title -->
  <text x="26" y="30" class="hdr-sec">about</text>
  <text x="72" y="30" class="hdr-sub">git log --graph</text>

  <!-- 360 Journey Header -->
  <rect x="318" y="42" width="42" height="20" rx="4" fill="none" stroke="${crimson}" stroke-opacity="0.6"/>
  <text x="339" y="56" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${crimson}">360°</text>
  <text x="455" y="56" text-anchor="middle" font-family="ui-monospace, monospace" font-size="11" letter-spacing="0.8" fill="${textSub}">JOURNEY &amp; TIMELINE OF</text>
  <text x="430" y="84" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif" font-size="22" font-weight="800" letter-spacing="0.6" fill="${crimson}">EXPERIENCE &amp; GROWTH</text>

  <!-- Flowing Winding Dashed Loop Path -->
  <path class="dash" d="
    M 430 148
    C 430 190, 560 185, 595 230
    C 635 280, 480 288, 390 280
    C 280 270, 210 280, 215 330
    C 220 385, 420 382, 540 398
    C 630 410, 620 462, 510 472
    C 390 482, 225 468, 220 520
    C 215 572, 410 564, 430 604
    C 442 630, 420 668, 392 686
  " fill="none" stroke="${crimson}" stroke-width="2.6" stroke-linecap="round"/>

  <!-- Paper plane tip -->
  <polygon class="plane" points="376,700 406,678 389,674 384,660" fill="${textMain}"/>

  ${nodeMarkup}

  <!-- Bottom summary line -->
  <text x="430" y="712" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" fill="${textSub}">${escapeXml(profile.email)} · ${escapeXml(profile.phone)} · ${escapeXml(profile.location)}</text>
</svg>`;
}

// 3. TECH STACK 14-ICON GRID SVG (with looping sequential spotlight wave!)
export function generateTechStackSvg(profile: ProfileData, isDark = true): string {
  const border = isDark ? 'rgba(255,255,255,0.20)' : 'rgba(255,255,255,0.34)';
  const tileBg = isDark ? 'rgba(110,231,183,0.06)' : 'rgba(167,243,208,0.11)';
  const tileBorder = isDark ? 'rgba(134,239,172,0.18)' : 'rgba(167,243,208,0.32)';
  const textMain = '#ffffff';
  const textSub = 'rgba(236,253,245,0.85)';
  const crimson = '#a7f3d0';

  const badges: Record<string, { bg: string; fg: string; txt: string }> = {
    react: { bg: '#0c2734', fg: '#61dafb', txt: 'Re' },
    nextjs: { bg: '#111827', fg: '#ffffff', txt: 'N' },
    javascript: { bg: '#f7df1e', fg: '#111111', txt: 'JS' },
    tailwind: { bg: '#0f2836', fg: '#38bdf8', txt: 'Tw' },
    nodejs: { bg: '#1b351b', fg: '#68d368', txt: 'Nd' },
    express: { bg: '#1f2937', fg: '#f9fafb', txt: 'ex' },
    mongodb: { bg: '#0f2d1e', fg: '#10aa50', txt: 'Db' },
    fastapi: { bg: '#05998b', fg: '#ffffff', txt: 'FA' },
    python: { bg: '#1e354d', fg: '#ffd43b', txt: 'Py' },
    threejs: { bg: '#1f242c', fg: '#e6edf3', txt: '3D' },
    gsap: { bg: '#0ae448', fg: '#0a140e', txt: 'GS' },
    figma: { bg: '#261724', fg: '#f24e1e', txt: 'Fg' },
    reactnative: { bg: '#0f2a3a', fg: '#38bdf8', txt: 'RN' },
    git: { bg: '#f05032', fg: '#ffffff', txt: 'Gt' },
  };

  const cols = 7;
  const tileW = 108;
  const tileH = 74;
  const gapX = 10;
  const gapY = 10;
  const startX = 22;
  const startY = 44;

  const tilesMarkup = profile.stack
    .slice(0, 14)
    .map((item, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = startX + col * (tileW + gapX);
      const y = startY + row * (tileH + gapY);
      const b = badges[item.id] ?? { bg: '#1f2937', fg: '#f9fafb', txt: item.name.slice(0, 2) };
      const delay = (idx * 0.25).toFixed(2);
      return `
  <g class="tile" style="animation-delay:-${delay}s">
    <rect class="tile-border" style="animation-delay:-${delay}s" x="${x}" y="${y}" width="${tileW}" height="${tileH}" rx="8" fill="${tileBg}" stroke="${tileBorder}" stroke-width="1.2"/>
    <rect x="${x + tileW / 2 - 17}" y="${y + 12}" width="34" height="30" rx="7" fill="${b.bg}"/>
    <text x="${x + tileW / 2}" y="${y + 32}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="800" fill="${b.fg}">${escapeXml(b.txt)}</text>
    <text x="${x + tileW / 2}" y="${y + 60}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.5" font-weight="500" fill="${textSub}">${escapeXml(item.name)}</text>
  </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 242" width="860" height="242" role="img" aria-label="Tech Stack">
  ${glassOrbDefs('t', isDark)}
  <style>
    .tile { transform-box: fill-box; transform-origin: center; animation: tileWave 3.5s ease-in-out infinite; }
    @keyframes tileWave {
      0%, 75%, 100% { transform: translateY(0px); opacity: 0.92; }
      14% { transform: translateY(-3px); opacity: 1; }
    }
    .tile-border { animation: borderWave 3.5s ease-in-out infinite; }
    @keyframes borderWave {
      0%, 75%, 100% { stroke: ${tileBorder}; }
      14% { stroke: ${crimson}; }
    }
  </style>
  ${glassCanvasRects(860, 242, 't', isDark)}
  <text x="24" y="28" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${textMain}">stack</text>
  <text x="72" y="28" font-family="ui-monospace, monospace" font-size="11" fill="${textSub}">ls ~/stack | wc -l</text>
  <text x="205" y="28" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="${crimson}">${profile.stack.length}</text>
  ${tilesMarkup}
  <line x1="22" y1="210" x2="838" y2="210" stroke="${border}" stroke-opacity="0.7"/>
  <text x="24" y="229" font-family="ui-monospace, monospace" font-size="10.2" fill="${textSub}">${escapeXml(profile.extraSkills)}</text>
</svg>`;
}

// 4. STATS & LANGUAGES SIDE-BY-SIDE SVG (stacked square bars + 22x7 language matrix with continuous waves!)
export function generateStatsLanguagesSvg(profile: ProfileData, isDark = true): string {
  const palette = isDark ? DARK_RED : LIGHT_RED;
  const border = isDark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.38)';
  const cardFill = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.16)';
  const textMain = '#ffffff';
  const textSub = 'rgba(255,255,255,0.78)';

  // Left: Stats bar columns
  const maxRows = 12;
  let barsMarkup = '';
  profile.stats.forEach((stat, idx) => {
    const cx = 68 + idx * 72;
    const baseY = 176;
    const sq = 7;
    const gap = 2.5;
    const step = sq + gap;
    const colXStart = cx - (3 * sq + 2 * gap) / 2;

    barsMarkup += `<text x="${cx}" y="${baseY - maxRows * step - 10}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="${textMain}">${stat.value}${escapeXml(stat.suffix ?? '')}</text>`;
    for (let r = 0; r < maxRows; r++) {
      const y = baseY - (r + 1) * step;
      const isFilled = r < stat.rows;
      const ratio = (r + 1) / stat.rows;
      const level = ratio > 0.72 ? 5 : ratio > 0.45 ? 4 : ratio > 0.2 ? 3 : 2;
      for (let sc = 0; sc < 3; sc++) {
        const x = colXStart + sc * step;
        barsMarkup += `<rect x="${x}" y="${y}" width="${sq}" height="${sq}" rx="1.5" fill="${palette[0]}"/>`;
        if (isFilled) {
          const delay = ((idx * 0.35 + r * 0.08)).toFixed(2);
          barsMarkup += `<rect class="sq-pulse" style="animation-delay:-${delay}s" x="${x}" y="${y}" width="${sq}" height="${sq}" rx="1.5" fill="${palette[level]}"/>`;
        }
      }
    }
    barsMarkup += `<text x="${cx}" y="196" text-anchor="middle" font-family="ui-monospace, monospace" font-size="10.2" fill="${textSub}">${escapeXml(stat.label)}</text>`;
  });

  // Right: Languages 22x7 matrix
  const langCols = 22;
  const langRows = 7;
  const totalSquares = langCols * langRows;
  const flatOwners: { name: string; level: number }[] = [];
  profile.languages.forEach((l) => {
    const count = Math.round((l.percent / 100) * totalSquares);
    for (let i = 0; i < count && flatOwners.length < totalSquares; i++) {
      flatOwners.push({ name: l.name, level: l.level });
    }
  });
  while (flatOwners.length < totalSquares) {
    const last = profile.languages[profile.languages.length - 1];
    flatOwners.push({ name: last?.name ?? 'Other', level: last?.level ?? 1 });
  }

  const lSq = 13;
  const lGap = 3;
  const lStep = lSq + lGap;
  const lx0 = 468;
  const ly0 = 52;
  let langRects = '';
  for (let col = 0; col < langCols; col++) {
    for (let row = 0; row < langRows; row++) {
      const idx = col * langRows + row;
      const item = flatOwners[idx];
      const x = lx0 + col * lStep;
      const y = ly0 + row * lStep;
      const delay = ((col * 0.1 + row * 0.04)).toFixed(2);
      langRects += `<rect class="l-wave" style="animation-delay:-${delay}s" x="${x}" y="${y}" width="${lSq}" height="${lSq}" rx="2" fill="${palette[item.level]}"/>`;
    }
  }

  // Legend
  let legend = '';
  profile.languages.forEach((l, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = 468 + col * 124;
    const y = 182 + row * 18;
    legend += `<rect x="${x}" y="${y - 8}" width="9" height="9" rx="2" fill="${palette[l.level]}"/>`;
    legend += `<text x="${x + 14}" y="${y}" font-family="ui-monospace, monospace" font-size="10" fill="${textMain}">${escapeXml(l.name)} <tspan fill="${textSub}">${l.percent}%</tspan></text>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 220" width="860" height="220" role="img" aria-label="Stats and Languages">
  ${glassOrbDefs('s', isDark)}
  <style>
    .sq-pulse { transform-box: fill-box; transform-origin: center; animation: sPulse 2.8s ease-in-out infinite; }
    .l-wave { transform-box: fill-box; transform-origin: center; animation: lWave 3.2s ease-in-out infinite; }
    @keyframes sPulse {
      0%, 100% { opacity: 0.78; transform: scale(1); }
      22% { opacity: 1; transform: scale(1.16); fill: #eafff3; }
      45% { opacity: 0.85; transform: scale(1); }
    }
    @keyframes lWave {
      0%, 100% { opacity: 0.78; transform: scale(1); }
      20% { opacity: 1; transform: scale(1.12); }
      45% { opacity: 0.85; transform: scale(1); }
    }
  </style>
  ${glassCanvasRects(860, 220, 's', isDark)}
  <!-- Left Card -->
  <rect x="10" y="28" width="414" height="182" rx="12" fill="${cardFill}" stroke="${border}"/>
  <text x="18" y="18" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${textMain}">stats</text>
  ${barsMarkup}

  <!-- Right Card -->
  <rect x="436" y="28" width="414" height="182" rx="12" fill="${cardFill}" stroke="${border}"/>
  <text x="444" y="18" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${textMain}">languages</text>
  ${langRects}
  ${legend}
</svg>`;
}

// 5. STREAK HEATMAP SVG (continuous diagonal wave ripple!)
export function generateStreakSvg(profile: ProfileData, isDark = true): string {
  const palette = isDark
    ? ['rgba(167,243,208,0.08)', 'rgba(15,82,46,0.74)', 'rgba(24,136,78,0.86)', 'rgba(58,214,138,0.94)', '#d8ffe9']
    : ['rgba(167,243,208,0.13)', 'rgba(18,102,58,0.74)', 'rgba(30,158,92,0.86)', 'rgba(78,232,156,0.94)', '#eafff3'];
  const border = isDark ? 'rgba(134,239,172,0.22)' : 'rgba(167,243,208,0.36)';
  const textMain = '#ffffff';
  const textSub = 'rgba(236,253,245,0.78)';
  const accent = '#a7f3d0';

  const cells = generateStreakHeatmap();
  const sq = 9;
  const gap = 3;
  const step = sq + gap;
  const ox = 24;
  const oy = 32;

  let rects = '';
  cells.forEach((cell) => {
    const x = ox + cell.col * step;
    const y = oy + cell.row * step;
    rects += `<rect x="${x}" y="${y}" width="${sq}" height="${sq}" rx="2" fill="${palette[0]}"/>`;
    if (cell.level > 0) {
      const delay = ((cell.col * 0.08 + cell.row * 0.09)).toFixed(2);
      rects += `<rect class="h-wave" style="animation-delay:-${delay}s" x="${x}" y="${y}" width="${sq}" height="${sq}" rx="2" fill="${palette[cell.level]}"/>`;
    }
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 158" width="860" height="158" role="img" aria-label="Activity Streak">
  ${glassOrbDefs('k', isDark)}
  <style>
    .h-wave { transform-box: fill-box; transform-origin: center; animation: hWave 3.8s ease-in-out infinite; }
    @keyframes hWave {
      0%, 100% { opacity: 0.78; transform: scale(1); }
      18% { opacity: 1; transform: scale(1.22); fill: #eafff3; }
      38% { opacity: 0.88; transform: scale(1); }
    }
    .num { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 20px; font-weight: 700; }
    .lbl { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10.5px; fill: ${textSub}; }
  </style>
  ${glassCanvasRects(860, 158, 'k', isDark)}
  ${rects}
  <line x1="668" y1="22" x2="668" y2="136" stroke="${border}"/>
  <text x="688" y="46" class="num" fill="${textMain}">${profile.streak.leetcodeSolved}+</text>
  <text x="688" y="61" class="lbl">leetcode solved</text>
  <text x="688" y="88" class="num" fill="${accent}">${profile.streak.productionProjects}+ apps</text>
  <text x="688" y="103" class="lbl">production projects</text>
  <text x="688" y="128" class="num" fill="${textMain}">${profile.streak.apisShipped}+ APIs</text>
  <text x="688" y="143" class="lbl">rest endpoints shipped</text>
</svg>`;
}

// 6. PROJECTS 2x4 DARK CARD GRID SVG (with animated mini square strips!)
export function generateProjectsSvg(profile: ProfileData, isDark = true): string {
  const bg = isDark ? 'rgba(110,231,183,0.07)' : 'rgba(167,243,208,0.12)';
  const border = isDark ? 'rgba(134,239,172,0.20)' : 'rgba(167,243,208,0.34)';
  const textMain = '#ffffff';
  const textSub = 'rgba(236,253,245,0.85)';
  const textMuted = 'rgba(209,250,229,0.72)';
  const crimson = '#a7f3d0';

  const cardW = 412;
  const cardH = 114;
  const gapX = 16;
  const gapY = 14;
  const startY = 34;
  const startX = 10;
  const rows = Math.ceil(profile.projects.length / 2);
  const totalH = startY + rows * (cardH + gapY) + 6;

  const cardsMarkup = profile.projects
    .map((proj, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = startX + col * (cardW + gapX);
      const y = startY + row * (cardH + gapY);
      const descLines = wrapText(proj.description, 56, 2);
      const techStr = proj.tech.join(' · ');

      const strip = [0, 1, 2, 3]
        .map((sq) => {
          const delay = ((idx * 0.25 + sq * 0.22)).toFixed(2);
          return `<rect class="p-sq" style="animation-delay:-${delay}s" x="${x + cardW - 56 + sq * 11}" y="${y + cardH - 22}" width="8" height="8" rx="1.5" fill="${crimson}"/>`;
        })
        .join('');

      return `
  <g>
    <rect x="${x + 0.5}" y="${y + 0.5}" width="${cardW - 1}" height="${cardH - 1}" rx="12" fill="${bg}" stroke="${border}"/>
    <text x="${x + 18}" y="${y + 28}" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="${crimson}">${escapeXml(proj.name)}</text>
    <text x="${x + cardW - 18}" y="${y + 27}" text-anchor="end" font-family="ui-monospace, monospace" font-size="10.5" fill="${textMuted}">${escapeXml(proj.visibility)} · <tspan fill="${textMain}">${escapeXml(proj.metricBadge)}</tspan></text>
    <text x="${x + 18}" y="${y + 53}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="${textSub}">${escapeXml(descLines[0] ?? '')}</text>
    <text x="${x + 18}" y="${y + 70}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11.5" fill="${textSub}">${escapeXml(descLines[1] ?? '')}</text>
    <text x="${x + 18}" y="${y + cardH - 14}" font-family="ui-monospace, monospace" font-size="10" fill="${textMuted}">${escapeXml(techStr)}</text>
    ${strip}
  </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 ${totalH}" width="860" height="${totalH}" role="img" aria-label="Key Projects">
  ${glassOrbDefs('p', isDark)}
  <style>
    .p-sq { transform-box: fill-box; transform-origin: center; animation: miniPulse 2.4s ease-in-out infinite; }
    @keyframes miniPulse {
      0%, 100% { opacity: 0.4; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.22); }
    }
  </style>
  ${glassCanvasRects(860, totalH, 'p', isDark)}
  <text x="16" y="22" font-family="ui-monospace, monospace" font-size="12" font-weight="700" fill="${textMain}">projects</text>
  <text x="84" y="22" font-family="ui-monospace, monospace" font-size="11" fill="${textMuted}">gh repo list --pinned (${profile.projects.length})</text>
  ${cardsMarkup}
</svg>`;
}

// 7. SOCIAL BUTTONS + ANIMATED TERMINAL FOOTER SVG
export function generateFooterSvg(profile: ProfileData, isDark = true): string {
  const bg = isDark ? 'rgba(110,231,183,0.07)' : 'rgba(167,243,208,0.12)';
  const border = isDark ? 'rgba(134,239,172,0.22)' : 'rgba(167,243,208,0.36)';
  const textMain = '#ffffff';
  const textMuted = 'rgba(209,250,229,0.78)';
  const crimson = '#a7f3d0';

  const socials = [
    { label: 'GitHub', dot: '#ffffff' },
    { label: 'LinkedIn', dot: '#93c5fd' },
    { label: 'LeetCode', dot: crimson },
    { label: 'Email', dot: '#6ee7b7' },
  ];

  const btnW = 198;
  const gap = 14;
  const ox = 13;
  const btnsMarkup = socials
    .map((s, idx) => {
      const x = ox + idx * (btnW + gap);
      const delay = (idx * 0.85).toFixed(2);
      return `
  <g>
    <rect class="btn-glow" style="animation-delay:-${delay}s" x="${x + 0.5}" y="12.5" width="${btnW - 1}" height="40" rx="12" fill="${bg}" stroke="${border}"/>
    <circle cx="${x + 65}" cy="32.5" r="4" fill="${s.dot}"/>
    <text x="${x + 79}" y="36.5" font-family="ui-monospace, monospace" font-size="12" font-weight="600" fill="${textMain}">${s.label}</text>
  </g>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 144" width="860" height="144" role="img" aria-label="Contact and Terminal">
  ${glassOrbDefs('f', isDark)}
  <clipPath id="fTypeClip">
    <rect x="50" y="72" width="166" height="24">
      <animate attributeName="width" values="0;166;166;0" keyTimes="0;0.45;0.88;1" dur="4.6s" repeatCount="indefinite"/>
    </rect>
  </clipPath>
  <style>
    .blink { animation: cur 1s steps(1, end) infinite; }
    .btn-glow { animation: btnPulse 3.6s ease-in-out infinite; }
    @keyframes cur { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
    @keyframes btnPulse {
      0%, 70%, 100% { stroke: ${border}; }
      25% { stroke: ${crimson}; }
    }
  </style>
  ${glassCanvasRects(860, 144, 'f', isDark)}
  ${btnsMarkup}
  <rect x="13" y="64" width="834" height="66" rx="12" fill="${bg}" stroke="${border}"/>
  <text x="32" y="90" font-family="ui-monospace, monospace" font-size="13" font-weight="700" fill="${crimson}">$</text>
  <g clip-path="url(#fTypeClip)">
    <text x="50" y="90" font-family="ui-monospace, monospace" font-size="13" fill="${textMain}">git push origin main</text>
  </g>
  <rect class="blink" x="52" y="77" width="7" height="14" fill="${crimson}">
    <animate attributeName="x" values="52;214;214;52" keyTimes="0;0.45;0.88;1" dur="4.6s" repeatCount="indefinite"/>
  </rect>
  <text x="32" y="114" font-family="ui-monospace, monospace" font-size="11" fill="${textMuted}">${escapeXml(profile.email)} · ${escapeXml(profile.phone)} · ${escapeXml(profile.location)} · Seeking full-time SDE roles</text>
</svg>`;
}

// 8. RK AI ROBOT SVG (floating, waving arm, blinking eyes!)
export function generateRobotSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 265" width="220" height="265" role="img" aria-label="RK AI Robot">
  <style>
    .float { animation: float 3.2s ease-in-out infinite; }
    .wave { transform-box: fill-box; transform-origin: 20% 15%; animation: wave 1.6s ease-in-out infinite; }
    .blink { transform-box: fill-box; transform-origin: center; animation: blink 3.6s ease-in-out infinite; }
    @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
    @keyframes wave { 0%,100% { transform: rotate(0deg); } 25% { transform: rotate(-16deg); } 75% { transform: rotate(8deg); } }
    @keyframes blink { 0%,92%,100% { transform: scaleY(1); } 96% { transform: scaleY(0.08); } }
  </style>
  <defs>
    <linearGradient id="rkM" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#d1d5db"/><stop offset="50%" stop-color="#8b929d"/><stop offset="100%" stop-color="#4b515b"/></linearGradient>
    <linearGradient id="rkL" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#9ca3af"/><stop offset="55%" stop-color="#5c636e"/><stop offset="100%" stop-color="#373c44"/></linearGradient>
    <linearGradient id="rkR" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ff6b00"/><stop offset="28%" stop-color="#ffd000"/><stop offset="55%" stop-color="#1fe074"/><stop offset="78%" stop-color="#00d2ff"/><stop offset="100%" stop-color="#4f6bff"/></linearGradient>
    <linearGradient id="rkC" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#ff6b00"/><stop offset="30%" stop-color="#ffd000"/><stop offset="58%" stop-color="#26d97f"/><stop offset="82%" stop-color="#2bb8ff"/><stop offset="100%" stop-color="#6575ff"/></linearGradient>
  </defs>
  <g class="float">
    <rect x="88" y="8" width="44" height="10" rx="5" fill="#4b505a"/>
    <rect x="26" y="42" width="12" height="54" rx="5" fill="#464b54"/>
    <rect x="182" y="42" width="12" height="54" rx="5" fill="#464b54"/>
    <rect x="34" y="16" width="152" height="104" rx="26" fill="url(#rkM)"/>
    <rect x="47" y="28" width="126" height="80" rx="19" fill="url(#rkR)"/>
    <rect x="52" y="33" width="116" height="70" rx="15" fill="#060709"/>
    <g class="blink"><rect x="78" y="55" width="16" height="24" rx="6" fill="#ffffff"/><rect x="122" y="55" width="16" height="24" rx="6" fill="#ffffff"/></g>
    <rect x="94" y="119" width="32" height="8" rx="3" fill="#3a3f47"/>
    <g><circle cx="48" cy="136" r="6" fill="#6b7280"/><g transform="rotate(14 48 136)"><rect x="41" y="144" width="14" height="32" rx="7" fill="url(#rkL)"/><rect x="42" y="178" width="12" height="18" rx="5" fill="#464b54"/><rect x="44" y="196" width="3" height="11" rx="1.5" fill="#e5e7eb"/><rect x="50" y="196" width="3" height="11" rx="1.5" fill="#e5e7eb"/></g></g>
    <g class="wave"><circle cx="172" cy="136" r="6" fill="#6b7280"/><g transform="rotate(-32 172 136)"><rect x="165" y="144" width="14" height="32" rx="7" fill="url(#rkL)"/><rect x="166" y="178" width="12" height="18" rx="5" fill="#464b54"/><rect x="168" y="196" width="3" height="11" rx="1.5" fill="#e5e7eb"/><rect x="174" y="196" width="3" height="11" rx="1.5" fill="#e5e7eb"/></g></g>
    <rect x="56" y="126" width="108" height="92" rx="20" fill="url(#rkM)"/>
    <text x="71" y="151" fill="#181b20" font-size="11.5" font-weight="700" font-family="monospace">RK · AI</text>
    <rect x="131" y="142" width="18" height="7" rx="3.5" fill="#3a3f47"/>
    <rect x="72" y="166" width="76" height="5.5" rx="2.75" fill="url(#rkC)"/>
    <rect x="72" y="182" width="76" height="24" rx="7" fill="#16181d" stroke="#374151"/>
    <text x="110" y="198" text-anchor="middle" fill="#f3f4f6" font-size="10.5" font-weight="700" font-family="monospace" letter-spacing="0.8">GITHUB</text>
    <rect x="80" y="218" width="18" height="22" rx="3" fill="#373c44"/><rect x="122" y="218" width="18" height="22" rx="3" fill="#373c44"/>
    <rect x="73" y="237" width="32" height="13" rx="5" fill="#272b31" stroke="#464b54"/>
    <rect x="115" y="237" width="32" height="13" rx="5" fill="#272b31" stroke="#464b54"/>
  </g>
</svg>`;
}

export function generateReadmeMarkdown(profile: ProfileData): string {
  return `<div align="center">
  <img src="./assets/hero-banner.svg" alt="${profile.name} Squares Banner" width="100%" />
  <br /><br />
  <img src="./assets/about-timeline.svg" alt="About & Experience Timeline" width="100%" />
  <br /><br />
  <img src="./assets/tech-stack.svg" alt="Tech Stack" width="100%" />
  <br /><br />
  <img src="./assets/stats-languages.svg" alt="Stats and Languages" width="100%" />
  <br /><br />
  <img src="./assets/streak-heatmap.svg" alt="DSA & Contribution Streak" width="100%" />
  <br /><br />
  <img src="./assets/projects.svg" alt="Key Projects" width="100%" />
  <br /><br />
  <a href="${profile.socials.github}">
    <img src="./assets/footer.svg" alt="Socials & Terminal" width="100%" />
  </a>
  <br /><br />
  <a href="${profile.socials.github}">
    <img src="./assets/rk-robot.svg" alt="RK AI Robot" width="150" />
  </a>
  <br />
  <sub>
    <a href="${profile.socials.github}">GitHub</a> ·
    <a href="${profile.socials.linkedin}">LinkedIn</a> ·
    <a href="${profile.socials.leetcode}">LeetCode</a> ·
    <a href="${profile.socials.email}">Email</a>
  </sub>
</div>
`;
}
