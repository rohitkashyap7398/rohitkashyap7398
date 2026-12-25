import { buildBannerGrid, generateStreakHeatmap, getFallbackPortraitGrid, ProfileData } from '../data/profileData';

const DARK_RED = ['#151922', '#3f0a11', '#6e1019', '#a61624', '#dc1e30', '#ff3347'];
const LIGHT_RED = ['#ebedf0', '#ffccd1', '#ff8a96', '#f04455', '#cf222e', '#960d1b'];

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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
        let bgR = 0, bgG = 0, bgB = 0;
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
          const r = data[i], g = data[i + 1], b = data[i + 2];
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

export function generateHeroSvg(
  profile: ProfileData,
  portraitGrid: number[][],
  isDark = true
): string {
  const palette = isDark ? DARK_RED : LIGHT_RED;
  const bg = isDark ? '#080b10' : '#f6f8fa';
  const border = isDark ? '#21262d' : '#d0d7de';
  const textSub = isDark ? '#9ea7b3' : '#57606a';
  const banner = buildBannerGrid(profile.bannerName);

  const sqSize = 7;
  const gap = 2;
  const portraitStep = sqSize + gap;
  const pOffsetX = 28;
  const pOffsetY = 26;

  let portraitRects = '';
  portraitGrid.forEach((row, r) => {
    row.forEach((level, c) => {
      const x = pOffsetX + c * portraitStep;
      const y = pOffsetY + r * portraitStep;
      const delay = ((r * 32 + c * 18) / 1000).toFixed(2);
      portraitRects += `<rect x="${x}" y="${y}" width="${sqSize}" height="${sqSize}" rx="1.5" fill="${palette[0]}"/>`;
      if (level > 0) {
        portraitRects += `<rect class="sq" style="animation-delay:${delay}s" x="${x}" y="${y}" width="${sqSize}" height="${sqSize}" rx="1.5" fill="${palette[level]}"/>`;
      }
    });
  });

  const bSq = 11;
  const bGap = 3;
  const bStep = bSq + bGap;
  const bannerWidth = banner.cols * bStep;
  const bOffsetX = Math.max(290, 825 - bannerWidth);
  const bOffsetY = 34;

  let bannerRects = '';
  banner.grid.forEach((row, r) => {
    row.forEach((level, c) => {
      const x = bOffsetX + c * bStep;
      const y = bOffsetY + r * bStep;
      const delay = ((140 + r * 42 + c * 22) / 1000).toFixed(2);
      bannerRects += `<rect x="${x}" y="${y}" width="${bSq}" height="${bSq}" rx="2" fill="${palette[0]}"/>`;
      if (level > 0) {
        bannerRects += `<rect class="sq" style="animation-delay:${delay}s" x="${x}" y="${y}" width="${bSq}" height="${bSq}" rx="2" fill="${palette[level]}"/>`;
      }
    });
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 270" width="860" height="270" role="img" aria-label="${escapeXml(profile.name)} GitHub Banner">
  <style>
    .sq { opacity: 0; transform-box: fill-box; transform-origin: center; animation: pop 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    @keyframes pop {
      0% { opacity: 0; transform: scale(0.5); }
      60% { opacity: 1; }
      100% { opacity: 1; transform: scale(1); }
    }
    .sub { font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; font-size: 13px; fill: ${textSub}; }
  </style>
  <rect x="0.5" y="0.5" width="859" height="269" rx="12" fill="${bg}" stroke="${border}"/>
  ${portraitRects}
  ${bannerRects}
  <text x="825" y="206" text-anchor="end" class="sub">${escapeXml(profile.subtitleLine1)}</text>
  <text x="825" y="228" text-anchor="end" class="sub">${escapeXml(profile.subtitleLine2)}</text>
</svg>`;
}

export function generateStreakSvg(profile: ProfileData, isDark = true): string {
  const palette = isDark ? ['#151922', '#460b12', '#7a111c', '#bc1828', '#ff3347'] : ['#ebedf0', '#ffccd1', '#ff8a96', '#e02c3d', '#a60f1c'];
  const bg = isDark ? '#080b10' : '#f6f8fa';
  const border = isDark ? '#21262d' : '#d0d7de';
  const textMain = isDark ? '#f0f6fc' : '#1f2328';
  const textSub = isDark ? '#7d8590' : '#57606a';
  const accent = isDark ? '#ff4757' : '#cf222e';

  const cells = generateStreakHeatmap();
  const sq = 9;
  const gap = 3;
  const step = sq + gap;
  const ox = 24;
  const oy = 28;

  let rects = '';
  cells.forEach((cell) => {
    const x = ox + cell.col * step;
    const y = oy + cell.row * step;
    const delay = ((cell.col * 14 + cell.row * 16) / 1000).toFixed(2);
    rects += `<rect x="${x}" y="${y}" width="${sq}" height="${sq}" rx="2" fill="${palette[0]}"/>`;
    if (cell.level > 0) {
      rects += `<rect class="sq" style="animation-delay:${delay}s" x="${x}" y="${y}" width="${sq}" height="${sq}" rx="2" fill="${palette[cell.level]}"/>`;
    }
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 156" width="860" height="156" role="img" aria-label="Activity Streak">
  <style>
    .sq { opacity: 0; animation: pop 0.35s ease-out forwards; }
    @keyframes pop { from { opacity: 0; } to { opacity: 1; } }
    .num { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 20px; font-weight: 700; }
    .lbl { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; fill: ${textSub}; }
  </style>
  <rect x="0.5" y="0.5" width="859" height="155" rx="12" fill="${bg}" stroke="${border}"/>
  ${rects}
  <line x1="668" y1="22" x2="668" y2="134" stroke="${border}"/>
  <text x="688" y="45" class="num" fill="${textMain}">${profile.streak.leetcodeSolved}+</text>
  <text x="688" y="60" class="lbl">leetcode solved</text>
  <text x="688" y="86" class="num" fill="${accent}">${profile.streak.productionProjects}+ apps</text>
  <text x="688" y="101" class="lbl">production projects</text>
  <text x="688" y="126" class="num" fill="${textMain}">${profile.streak.apisShipped}+ APIs</text>
  <text x="688" y="140" class="lbl">rest endpoints shipped</text>
</svg>`;
}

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
  const projectsList = profile.projects
    .map(
      (p) =>
        `- **[${p.name}](${p.url})** (${p.visibility} · ${p.metricBadge}) — ${p.description}`
    )
    .join('\n');

  const gitLogsList = profile.gitLogs
    .map((g) => `- \`${g.hash}\` ${g.branch ? `**${g.branch}** ` : ''}${g.message}`)
    .join('\n');

  return `<div align="center">
  <img src="./assets/hero-banner.svg" alt="${profile.name} Squares Banner" width="100%" />
</div>

<br />

### 🧭 About · \`git log --graph\`
${gitLogsList}

---

### 🛠️ Tech Stack
\`${profile.stack.map((s) => s.name).join('` · `')}\`

${profile.extraSkills}

---

### 🔥 Streak & DSA Activity
<div align="center">
  <img src="./assets/streak-heatmap.svg" alt="DSA & Contribution Streak" width="100%" />
</div>

---

### 📦 Key Projects
${projectsList}

---

<div align="center">
  <a href="${profile.socials.github}">
    <img src="./assets/rk-robot.svg" alt="RK AI Robot" width="130" />
  </a>
  <br /><br />
  <a href="${profile.socials.github}">GitHub</a> ·
  <a href="${profile.socials.linkedin}">LinkedIn</a> ·
  <a href="${profile.socials.leetcode}">LeetCode</a> ·
  <a href="${profile.socials.email}">Email</a>
</div>
`;
}
