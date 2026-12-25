import React, { useEffect, useMemo, useState } from 'react';
import { buildBannerGrid, getFallbackPortraitGrid } from '../data/profileData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface HeroBannerProps {
  avatarUrl: string;
  bannerName: string;
  subtitleLine1: string;
  subtitleLine2: string;
  playKey: number;
  isDark: boolean;
}

const PORTRAIT_SIZE = 24;

const DARK_RED_PALETTE = [
  'rgba(255, 255, 255, 0.08)',
  'rgba(128, 22, 28, 0.65)',
  'rgba(182, 34, 24, 0.80)',
  'rgba(226, 68, 24, 0.90)',
  'rgba(255, 118, 36, 0.96)',
  '#ffdf9e',
];

const LIGHT_RED_PALETTE = [
  'rgba(255, 255, 255, 0.16)',
  'rgba(96, 16, 22, 0.58)',
  'rgba(154, 24, 24, 0.78)',
  'rgba(218, 54, 24, 0.88)',
  'rgba(255, 112, 32, 0.95)',
  '#ffffff',
];

export const HeroBanner: React.FC<HeroBannerProps> = ({
  avatarUrl,
  bannerName,
  subtitleLine1,
  subtitleLine2,
  playKey,
  isDark,
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(playKey, 0.1);
  const [portraitGrid, setPortraitGrid] = useState<number[][]>(() =>
    getFallbackPortraitGrid(PORTRAIT_SIZE)
  );
  const [hoveredPortraitCell, setHoveredPortraitCell] = useState<[number, number] | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      if (cancelled) return;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = PORTRAIT_SIZE;
        canvas.height = PORTRAIT_SIZE;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Frame upper head & shoulders cleanly (handles vertical portraits gracefully)
        const isTall = img.height > img.width * 1.15;
        const cropSize = isTall ? img.width * 0.56 : Math.min(img.width, img.height) * 0.62;
        const sx = isTall ? img.width * 0.14 : (img.width - cropSize) * 0.5;
        const sy = isTall ? img.height * 0.13 : img.height * 0.04;

        ctx.drawImage(
          img,
          sx,
          sy,
          cropSize,
          cropSize,
          0,
          0,
          PORTRAIT_SIZE,
          PORTRAIT_SIZE
        );

        const data = ctx.getImageData(0, 0, PORTRAIT_SIZE, PORTRAIT_SIZE).data;

        // Estimate uniform studio backdrop color from top corners
        const cornerIndices = [0, (PORTRAIT_SIZE - 1) * 4];
        let bgR = 0;
        let bgG = 0;
        let bgB = 0;
        cornerIndices.forEach((idx) => {
          bgR += data[idx];
          bgG += data[idx + 1];
          bgB += data[idx + 2];
        });
        bgR /= cornerIndices.length;
        bgG /= cornerIndices.length;
        bgB /= cornerIndices.length;

        const bgThreshold = 30;
        const subjectLums: number[] = [];
        const pixelInfo: { isBg: boolean; lum: number; dist: number }[] = [];

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const dist = Math.hypot(r - bgR, g - bgG, b - bgB);
          const isBg = dist < bgThreshold;
          pixelInfo.push({ isBg, lum, dist });
          if (!isBg) subjectLums.push(lum);
        }

        const sorted = [...subjectLums].sort((a, b) => a - b);
        const lowCut = sorted[Math.floor(sorted.length * 0.08)] ?? 20;
        const highCut = sorted[Math.floor(sorted.length * 0.94)] ?? 230;
        const range = Math.max(1, highCut - lowCut);

        const nextGrid: number[][] = [];
        for (let r = 0; r < PORTRAIT_SIZE; r++) {
          const row: number[] = [];
          for (let c = 0; c < PORTRAIT_SIZE; c++) {
            const info = pixelInfo[r * PORTRAIT_SIZE + c];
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
            else level = 2; // Keeps dark hair & beard crisp against empty level-0 background
            row.push(level);
          }
          nextGrid.push(row);
        }
        setPortraitGrid(nextGrid);
      } catch {
        // Fallback portrait grid remains active
      }
    };

    img.src = avatarUrl;
    return () => {
      cancelled = true;
    };
  }, [avatarUrl]);

  const bannerMatrix = useMemo(() => buildBannerGrid(bannerName), [bannerName]);
  const palette = isDark ? DARK_RED_PALETTE : LIGHT_RED_PALETTE;
  const emptyColor = palette[0];
  const [waveCol, setWaveCol] = useState<number | null>(null);

  useEffect(() => {
    if (!isVisible) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const runSweep = () => {
      const start = performance.now();
      const duration = 1100;
      const tick = (now: number) => {
        const p = (now - start) / duration;
        if (p < 1) {
          setWaveCol(p * (bannerMatrix.cols + 4) - 2);
          rafId = requestAnimationFrame(tick);
        } else {
          setWaveCol(null);
        }
      };
      rafId = requestAnimationFrame(tick);
    };

    const firstTimer = window.setTimeout(runSweep, 1400);
    const intervalId = window.setInterval(runSweep, 4000);
    return () => {
      clearTimeout(firstTimer);
      clearInterval(intervalId);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible, playKey, bannerMatrix.cols]);

  return (
    <section
      ref={ref}
      aria-label="Profile Hero Banner"
      className="glass-card relative overflow-hidden rounded-2xl p-5 sm:p-7"
    >
      <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between md:gap-8">
        {/* Left: Contribution-Square Portrait Mosaic */}
        <div
          className="glass-tile shrink-0 rounded-xl p-2"
          onMouseLeave={() => setHoveredPortraitCell(null)}
        >
          <div
            key={`portrait-${playKey}`}
            className="grid gap-[2px]"
            style={{
              gridTemplateColumns: `repeat(${PORTRAIT_SIZE}, minmax(0, 1fr))`,
            }}
          >
            {portraitGrid.map((row, r) =>
              row.map((level, c) => {
                const isNearHover =
                  hoveredPortraitCell &&
                  Math.abs(hoveredPortraitCell[0] - r) + Math.abs(hoveredPortraitCell[1] - c) <= 2;
                const boostedLevel = isNearHover ? Math.min(5, level + 1) : level;
                const color = palette[boostedLevel];
                const delay = r * 32 + c * 18;

                return (
                  <div
                    key={`${r}-${c}`}
                    onMouseEnter={() => setHoveredPortraitCell([r, c])}
                    className="relative h-[6.5px] w-[6.5px] rounded-[1.5px] sm:h-[7.5px] sm:w-[7.5px]"
                    style={{ backgroundColor: emptyColor }}
                  >
                    {isVisible && boostedLevel > 0 && (
                      <div
                        className="animate-square-illuminate absolute inset-0 rounded-[1.5px]"
                        style={{
                          backgroundColor: color,
                          animationDelay: `${delay}ms`,
                          boxShadow:
                            isDark && boostedLevel >= 4
                              ? '0 0 6px rgba(255, 51, 71, 0.4)'
                              : 'none',
                        }}
                      />
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Giant Pixel Typography + Bio Subtitle */}
        <div className="flex min-w-0 flex-1 flex-col items-center md:items-end">
          <div
            key={`banner-${playKey}-${bannerName}`}
            className="w-full max-w-[540px] overflow-x-auto pb-1"
          >
            <div
              className="mx-auto grid gap-[3px] md:ml-auto md:mr-0"
              style={{
                gridTemplateColumns: `repeat(${bannerMatrix.cols}, minmax(0, 1fr))`,
                maxWidth: `${bannerMatrix.cols * 17}px`,
              }}
            >
              {bannerMatrix.grid.map((row, r) =>
                row.map((level, c) => {
                  const inWave = waveCol !== null && Math.abs(c - waveCol) < 1.8 && level > 0;
                  const effectiveLevel = inWave ? 5 : level;
                  const color = palette[effectiveLevel];
                  const delay = 140 + r * 42 + c * 22;
                  return (
                    <div
                      key={`${r}-${c}`}
                      className="relative aspect-square w-full min-w-[7px] rounded-[2px] transition-transform duration-150 hover:scale-125"
                      style={{ backgroundColor: emptyColor }}
                    >
                      {isVisible && level > 0 && (
                        <div
                          className="animate-square-illuminate absolute inset-0 rounded-[2px] transition-transform duration-150"
                          style={{
                            backgroundColor: color,
                            animationDelay: `${delay}ms`,
                            transform: inWave ? 'scale(1.18)' : undefined,
                            boxShadow:
                              isDark && (effectiveLevel >= 4 || inWave)
                                ? inWave
                                  ? '0 0 12px rgba(255, 70, 90, 0.75)'
                                  : '0 0 8px rgba(255, 46, 66, 0.5)'
                                : 'none',
                          }}
                        />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div
            className={`glass-text-shadow mt-4 max-w-xl text-center transition-opacity duration-500 md:text-right ${
              isVisible ? 'opacity-100' : 'opacity-20'
            }`}
          >
            <p className="text-[13px] font-medium leading-relaxed text-white/90 sm:text-sm">
              {subtitleLine1}
            </p>
            <p className="text-[13px] font-medium leading-relaxed text-white/75 sm:text-sm">
              {subtitleLine2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
