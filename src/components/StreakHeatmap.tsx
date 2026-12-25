import React, { useEffect, useMemo, useState } from 'react';
import { Flame } from 'lucide-react';
import { generateStreakHeatmap, HeatmapCell } from '../data/profileData';
import { useCountUp } from '../hooks/useCountUp';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface StreakHeatmapProps {
  leetcodeSolved: number;
  productionProjects: number;
  apisShipped: number;
  playKey: number;
  isDark: boolean;
}

const DARK_HEATMAP = [
  'rgba(167, 243, 208, 0.08)',
  'rgba(15, 82, 46, 0.74)',
  'rgba(24, 136, 78, 0.86)',
  'rgba(58, 214, 138, 0.94)',
  '#d8ffe9',
];
const LIGHT_HEATMAP = [
  'rgba(167, 243, 208, 0.13)',
  'rgba(18, 102, 58, 0.74)',
  'rgba(30, 158, 92, 0.86)',
  'rgba(78, 232, 156, 0.94)',
  '#eafff3',
];

export const StreakHeatmap: React.FC<StreakHeatmapProps> = ({
  leetcodeSolved,
  productionProjects,
  apisShipped,
  playKey,
  isDark,
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(playKey, 0.05);
  const cells = useMemo(() => generateStreakHeatmap(), []);
  const [hoveredCell, setHoveredCell] = useState<HeatmapCell | null>(null);
  const [pulseOrigin, setPulseOrigin] = useState<{
    col: number;
    row: number;
    radius: number;
    peak: number;
  } | null>(null);

  const animatedLeetcode = useCountUp(leetcodeSolved, playKey, 950, isVisible);
  const animatedProjects = useCountUp(productionProjects, playKey, 800, isVisible);
  const animatedApis = useCountUp(apisShipped, playKey, 850, isVisible);

  useEffect(() => {
    if (!isVisible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const runWave = (originCol: number, originRow: number) => {
      const startTime = performance.now();
      const duration = 1150;

      const animateWave = (now: number) => {
        const p = (now - startTime) / duration;
        if (p < 1) {
          setPulseOrigin({
            col: originCol,
            row: originRow,
            radius: p * 14,
            peak: Math.sin(p * Math.PI),
          });
          rafId = requestAnimationFrame(animateWave);
        } else {
          setPulseOrigin(null);
        }
      };
      rafId = requestAnimationFrame(animateWave);
    };

    const initialTimer = window.setTimeout(() => runWave(35, 3), 820);
    const repeatInterval = window.setInterval(() => runWave(35, 3), 4200);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(repeatInterval);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible, playKey]);

  const triggerManualRipple = (col: number, row: number) => {
    const startTime = performance.now();
    const duration = 800;
    const step = (now: number) => {
      const p = (now - startTime) / duration;
      if (p < 1) {
        setPulseOrigin({
          col,
          row,
          radius: p * 10,
          peak: Math.sin(p * Math.PI),
        });
        requestAnimationFrame(step);
      } else {
        setPulseOrigin(null);
      }
    };
    requestAnimationFrame(step);
  };

  const palette = isDark ? DARK_HEATMAP : LIGHT_HEATMAP;

  return (
    <section ref={ref} aria-label="DSA and Activity Streak">
      <div className="mb-2.5 flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <Flame className="h-4 w-4 text-[#a7f3d0]" />
          <h2 className="glass-text-shadow text-sm font-semibold tracking-tight text-white">
            streak
          </h2>
        </div>

        <span className="min-h-[16px] font-mono text-[11px] text-emerald-100/75">
          {hoveredCell
            ? `${hoveredCell.count} contributions · ${hoveredCell.dateLabel}`
            : 'Click any square to ripple'}
        </span>
      </div>

      <div className="glass-card rounded-2xl p-5">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 flex-1 overflow-x-auto pb-1">
            <div
              key={`streak-${playKey}`}
              className="grid min-w-[560px] grid-flow-col grid-rows-7 gap-[3px]"
              onMouseLeave={() => setHoveredCell(null)}
            >
              {cells.map((cell) => {
                let effectiveLevel = cell.level;
                let scaleBoost = 1;

                if (pulseOrigin) {
                  const dist = Math.hypot(
                    cell.col - pulseOrigin.col,
                    (cell.row - pulseOrigin.row) * 1.15
                  );
                  const band = Math.abs(dist - pulseOrigin.radius);
                  if (band < 2.2) {
                    effectiveLevel = 4;
                    scaleBoost = 1 + 0.34 * (1 - band / 2.2) * (0.5 + 0.5 * pulseOrigin.peak);
                  } else if (band < 3.6 && effectiveLevel < 3) {
                    effectiveLevel = 3;
                    scaleBoost = 1.1;
                  }
                }

                const delay = cell.col * 14 + cell.row * 16;

                return (
                  <button
                    key={`${cell.col}-${cell.row}`}
                    type="button"
                    aria-label={`${cell.count} contributions on ${cell.dateLabel}`}
                    onMouseEnter={() => setHoveredCell(cell)}
                    onClick={() => triggerManualRipple(cell.col, cell.row)}
                    className="relative aspect-square w-full rounded-[2px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff3347]"
                    style={{ backgroundColor: palette[0] }}
                  >
                    {isVisible && (cell.level > 0 || scaleBoost > 1) && (
                      <span
                        className="animate-square-illuminate absolute inset-0 rounded-[2px] transition-transform duration-100"
                        style={{
                          backgroundColor: palette[effectiveLevel],
                          animationDelay: `${delay}ms`,
                          transform: scaleBoost > 1 ? `scale(${scaleBoost})` : undefined,
                          zIndex: scaleBoost > 1 ? 10 : undefined,
                          boxShadow:
                            effectiveLevel === 4 || scaleBoost > 1.05
                              ? '0 0 11px rgba(134, 239, 172, 0.72)'
                              : 'none',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex shrink-0 flex-row justify-between gap-4 border-t border-white/20 pt-4 lg:w-[175px] lg:flex-col lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div>
              <div className="glass-text-shadow font-mono text-xl font-bold tabular-nums text-white sm:text-2xl">
                {animatedLeetcode}+
              </div>
              <div className="font-mono text-[11px] text-white/75">
                leetcode solved
              </div>
            </div>

            <div>
              <div className="glass-text-shadow font-mono text-lg font-bold tabular-nums text-[#a7f3d0]">
                {animatedProjects}+ apps
              </div>
              <div className="font-mono text-[11px] text-emerald-100/75">
                production projects
              </div>
            </div>

            <div>
              <div className="glass-text-shadow font-mono text-lg font-bold tabular-nums text-white">
                {animatedApis}+ APIs
              </div>
              <div className="font-mono text-[11px] text-white/75">
                rest endpoints shipped
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
