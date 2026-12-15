import React, { useEffect, useMemo, useState } from 'react';
import { BarChart3, Code2 } from 'lucide-react';
import { LanguageItem, StatColumn } from '../data/profileData';
import { useCountUp } from '../hooks/useCountUp';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface StatsAndLanguagesProps {
  stats: StatColumn[];
  languages: LanguageItem[];
  playKey: number;
  isDark: boolean;
}

const DARK_LEVEL_COLORS: Record<number, string> = {
  0: '#151922',
  1: '#460b12',
  2: '#751019',
  3: '#a61624',
  4: '#dc1e30',
  5: '#ff3347',
};

const LIGHT_LEVEL_COLORS: Record<number, string> = {
  0: '#ebedf0',
  1: '#ffccd1',
  2: '#ff8a96',
  3: '#f04455',
  4: '#cf222e',
  5: '#960d1b',
};

const StatColumnBar: React.FC<{
  stat: StatColumn;
  colIndex: number;
  playKey: number;
  isDark: boolean;
  isVisible: boolean;
  isActivePulse: boolean;
}> = ({ stat, colIndex, playKey, isDark, isVisible, isActivePulse }) => {
  const animatedVal = useCountUp(stat.value, playKey, 950, isVisible);
  const maxRows = 12;
  const palette = isDark ? DARK_LEVEL_COLORS : LIGHT_LEVEL_COLORS;

  return (
    <div className="flex flex-col items-center">
      <span className="mb-2 font-mono text-sm font-bold tabular-nums text-[#1f2328] dark:text-[#f0f6fc] sm:text-base">
        {animatedVal.toLocaleString()}
        {stat.suffix ?? ''}
      </span>

      <div
        key={`statcol-${stat.label}-${playKey}`}
        className="flex flex-col-reverse gap-[2.5px]"
        style={{ height: `${maxRows * 9.5}px` }}
      >
        {Array.from({ length: maxRows }).map((_, rowFromBottom) => {
          const isFilled = rowFromBottom < stat.rows;
          const ratio = (rowFromBottom + 1) / stat.rows;
          const baseLevel = ratio > 0.72 ? 5 : ratio > 0.45 ? 4 : ratio > 0.2 ? 3 : 2;
          const isTopCap = isActivePulse && rowFromBottom === stat.rows - 1;
          const level = isTopCap ? 5 : baseLevel;
          const delay = colIndex * 85 + rowFromBottom * 55;

          return (
            <div key={rowFromBottom} className="flex gap-[2.5px]">
              {[0, 1, 2].map((subCol) => (
                <div
                  key={subCol}
                  className="relative h-[7px] w-[7px] rounded-[1.5px]"
                  style={{ backgroundColor: palette[0] }}
                >
                  {isVisible && isFilled && (
                    <div
                      className="animate-square-illuminate absolute inset-0 rounded-[1.5px] transition-transform duration-200"
                      style={{
                        backgroundColor: palette[level],
                        animationDelay: `${delay + subCol * 16}ms`,
                        transform: isTopCap ? 'scale(1.25)' : undefined,
                        boxShadow:
                          isDark && (level === 5 || isTopCap)
                            ? isTopCap
                              ? '0 0 10px rgba(255, 65, 84, 0.75)'
                              : '0 0 6px rgba(255, 51, 71, 0.4)'
                            : 'none',
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <span className="mt-2.5 font-mono text-[11px] text-[#57606a] dark:text-[#7d8590]">
        {stat.label}
      </span>
    </div>
  );
};

export const StatsAndLanguages: React.FC<StatsAndLanguagesProps> = ({
  stats,
  languages,
  playKey,
  isDark,
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(playKey, 0.05);
  const [hoveredLang, setHoveredLang] = useState<string | null>(null);
  const [langWaveCol, setLangWaveCol] = useState<number | null>(null);
  const [statPulseCol, setStatPulseCol] = useState<number | null>(null);
  const palette = isDark ? DARK_LEVEL_COLORS : LIGHT_LEVEL_COLORS;

  const langCols = 22;
  const langRows = 7;

  useEffect(() => {
    if (!isVisible) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let statTimer = 0;

    const runWaves = () => {
      const start = performance.now();
      const duration = 1100;
      const tick = (now: number) => {
        const p = (now - start) / duration;
        if (p < 1) {
          setLangWaveCol(p * (langCols + 3) - 1.5);
          rafId = requestAnimationFrame(tick);
        } else {
          setLangWaveCol(null);
        }
      };
      rafId = requestAnimationFrame(tick);

      let sCol = 0;
      setStatPulseCol(0);
      statTimer = window.setInterval(() => {
        sCol += 1;
        if (sCol < stats.length) {
          setStatPulseCol(sCol);
        } else {
          setStatPulseCol(null);
          clearInterval(statTimer);
        }
      }, 190);
    };

    const firstTimer = window.setTimeout(runWaves, 1250);
    const repeatInterval = window.setInterval(runWaves, 4400);

    return () => {
      clearTimeout(firstTimer);
      clearInterval(repeatInterval);
      clearInterval(statTimer);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible, playKey, stats.length]);

  const langCells = useMemo(() => {
    const totalSquares = langCols * langRows;
    const flatOwners: { name: string; level: number }[] = [];

    languages.forEach((lang) => {
      const count = Math.round((lang.percent / 100) * totalSquares);
      for (let i = 0; i < count && flatOwners.length < totalSquares; i++) {
        flatOwners.push({ name: lang.name, level: lang.level });
      }
    });

    while (flatOwners.length < totalSquares) {
      const last = languages[languages.length - 1];
      flatOwners.push({ name: last?.name ?? 'Other', level: last?.level ?? 1 });
    }

    const matrix: { col: number; row: number; owner: string; level: number }[] = [];
    for (let col = 0; col < langCols; col++) {
      for (let row = 0; row < langRows; row++) {
        const idx = col * langRows + row;
        const item = flatOwners[idx];
        matrix.push({
          col,
          row,
          owner: item.name,
          level: item.level,
        });
      }
    }
    return matrix;
  }, [languages]);

  return (
    <div ref={ref} className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* Left Card: Contribution-Square Bar Stats */}
      <section aria-label="GitHub Stats">
        <div className="mb-2.5 flex items-center gap-2 px-1">
          <BarChart3 className="h-4 w-4 text-[#cf222e] dark:text-[#ff3347]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
            stats
          </h2>
        </div>

        <div className="flex h-[218px] items-end justify-around rounded-xl border border-[#d0d7de] bg-[#f6f8fa] px-4 py-5 dark:border-[#21262d] dark:bg-[#080b10]">
          {stats.map((stat, idx) => (
            <StatColumnBar
              key={stat.label}
              stat={stat}
              colIndex={idx}
              playKey={playKey}
              isDark={isDark}
              isVisible={isVisible}
              isActivePulse={statPulseCol === idx}
            />
          ))}
        </div>
      </section>

      {/* Right Card: Language Contribution-Square Matrix */}
      <section aria-label="Languages">
        <div className="mb-2.5 flex items-center gap-2 px-1">
          <Code2 className="h-4 w-4 text-[#cf222e] dark:text-[#ff3347]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
            languages
          </h2>
        </div>

        <div className="flex h-[218px] flex-col justify-between rounded-xl border border-[#d0d7de] bg-[#f6f8fa] p-5 dark:border-[#21262d] dark:bg-[#080b10]">
          <div
            key={`langgrid-${playKey}`}
            className="grid grid-flow-col grid-rows-7 gap-[3px]"
          >
            {langCells.map((cell) => {
              const isDimmed = hoveredLang !== null && hoveredLang !== cell.owner;
              const inWave = langWaveCol !== null && Math.abs(cell.col - langWaveCol) < 1.5;
              const delay = 80 + cell.col * 28 + cell.row * 18;
              const level = inWave ? Math.min(5, cell.level + 1) : cell.level;

              return (
                <div
                  key={`${cell.col}-${cell.row}`}
                  className="relative aspect-square w-full rounded-[2px]"
                  style={{ backgroundColor: palette[0] }}
                  title={`${cell.owner}`}
                >
                  {isVisible && (
                    <div
                      className="animate-square-illuminate absolute inset-0 rounded-[2px] transition-all duration-150"
                      style={{
                        backgroundColor: palette[level],
                        opacity: isDimmed ? 0.2 : 1,
                        transform: inWave && !isDimmed ? 'scale(1.18)' : undefined,
                        animationDelay: `${delay}ms`,
                        boxShadow:
                          isDark && inWave && !isDimmed
                            ? '0 0 8px rgba(255, 65, 84, 0.55)'
                            : 'none',
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2">
            {languages.map((lang) => {
              const active = hoveredLang === lang.name;
              return (
                <button
                  key={lang.name}
                  type="button"
                  onMouseEnter={() => setHoveredLang(lang.name)}
                  onMouseLeave={() => setHoveredLang(null)}
                  onClick={() => setHoveredLang(active ? null : lang.name)}
                  className="flex items-center gap-1.5 font-mono text-[11px] transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#ff3347]"
                >
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-[2px]"
                    style={{ backgroundColor: palette[lang.level] }}
                  />
                  <span className="font-medium text-[#1f2328] dark:text-[#e6edf3]">
                    {lang.name}
                  </span>
                  <span className="tabular-nums text-[#6e7781] dark:text-[#7d8590]">
                    {lang.percent}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
