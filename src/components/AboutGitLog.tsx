import React, { useState } from 'react';
import {
  Award,
  Briefcase,
  Code2,
  GitCommitHorizontal,
  GraduationCap,
  Laptop,
  Rocket,
} from 'lucide-react';
import { GitLogEntry } from '../data/profileData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface AboutGitLogProps {
  logs: GitLogEntry[];
  playKey: number;
}

interface NodeLayout {
  side: 'center' | 'right' | 'left';
  title: string;
  subtitle: string;
  variant: 'crimson' | 'dark';
  icon: React.ReactNode;
}

const NODE_METADATA: NodeLayout[] = [
  {
    side: 'center',
    title: 'Sheryians Pvt. Ltd.',
    subtitle: 'Full Stack Dev Intern & UI/UX · Sep 2024 – Present',
    variant: 'crimson',
    icon: <Briefcase className="h-4 w-4 text-[#cf222e] dark:text-[#ff4757]" />,
  },
  {
    side: 'right',
    title: 'Digi{Coders} Tech',
    subtitle: 'Frontend Developer · Jan 2024 – Dec 2024',
    variant: 'dark',
    icon: <Laptop className="h-4 w-4 text-[#cf222e] dark:text-[#ff4757]" />,
  },
  {
    side: 'left',
    title: '150+ LeetCode DSA',
    subtitle: 'Arrays · Trees · Recursion · Hashing',
    variant: 'crimson',
    icon: <Code2 className="h-4 w-4 text-[#cf222e] dark:text-[#ff4757]" />,
  },
  {
    side: 'right',
    title: 'B.Tech CSE (2025)',
    subtitle: 'Diploma CS (2024) · B.Sc (2022)',
    variant: 'dark',
    icon: <GraduationCap className="h-4 w-4 text-[#cf222e] dark:text-[#ff4757]" />,
  },
  {
    side: 'left',
    title: '4 Certifications',
    subtitle: 'Full Stack · MERN · Figma · GenAI',
    variant: 'crimson',
    icon: <Award className="h-4 w-4 text-[#cf222e] dark:text-[#ff4757]" />,
  },
  {
    side: 'center',
    title: 'Ready for SDE Roles',
    subtitle: 'Lucknow, UP · 10+ Production Apps',
    variant: 'dark',
    icon: <Rocket className="h-4 w-4 text-[#cf222e] dark:text-[#ff4757]" />,
  },
];

export const AboutGitLog: React.FC<AboutGitLogProps> = ({ logs, playKey }) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(playKey, 0.05);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section ref={ref} aria-label="About Git Log">
      <div className="mb-2.5 flex items-center gap-2.5 px-1">
        <GitCommitHorizontal className="h-4 w-4 text-[#cf222e] dark:text-[#ff3347]" />
        <h2 className="text-sm font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
          about
        </h2>
        <span className="font-mono text-xs text-[#6e7781] dark:text-[#7d8590]">
          git log --graph
        </span>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-[#d0d7de] bg-[#f6f8fa] px-4 py-6 sm:px-8 sm:py-8 dark:border-[#21262d] dark:bg-[#080b10]">
        {/* Editorial Top Header inside Card (inspired by reference layout) */}
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#57606a] dark:text-[#8b949e]">
            <span className="rounded border border-[#cf222e]/50 px-2 py-0.5 font-semibold text-[#cf222e] dark:border-[#ff3347]/50 dark:text-[#ff4757]">
              360°
            </span>
            <span>JOURNEY &amp; TIMELINE OF</span>
          </div>
          <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#cf222e] dark:text-[#ff3347] sm:text-2xl">
            EXPERIENCE &amp; GROWTH
          </h3>
        </div>

        {/* Desktop Winding Dashed Loop Path + Alternating Milestone Nodes */}
        <div key={`winding-${playKey}`} className="relative mx-auto hidden max-w-[740px] md:block">
          {/* Winding Looped Dashed SVG Path */}
          <svg
            viewBox="0 0 740 650"
            fill="none"
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full ${
              isVisible ? 'animate-path-reveal' : 'opacity-0'
            }`}
          >
            {/* Main winding spiral dashed path matching the reference curves */}
            <path
              d="
                M 370 36
                C 370 80, 445 92, 438 142
                C 432 184, 348 186, 342 138
                C 336 96, 250 112, 232 164
                C 214 216, 290 250, 385 268
                C 475 286, 540 250, 520 205
                M 385 268
                C 330 296, 440 330, 470 375
                C 500 422, 340 432, 255 405
                C 185 382, 165 445, 225 488
                C 288 532, 415 516, 385 572
                C 368 602, 346 616, 336 628
              "
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray="8 8"
              className="animate-dash-flow text-[#cf222e] dark:text-[#ff3347]"
            />

            {/* Paper-plane / sharp pointer tip at bottom of path */}
            <polygon
              points="324,644 352,622 336,618 331,606"
              fill="currentColor"
              className="animate-gentle-float text-[#1f2328] dark:text-[#f0f6fc]"
            />
          </svg>

          {/* 6 Alternating Milestone Nodes positioned along the winding loops */}
          <div className="relative z-10 flex flex-col gap-6 pb-10">
            {logs.map((entry, idx) => {
              const meta = NODE_METADATA[idx] ?? {
                side: idx % 2 === 0 ? 'left' : 'right',
                title: entry.hash,
                subtitle: entry.message,
                variant: idx % 2 === 0 ? 'crimson' : 'dark',
                icon: <GitCommitHorizontal className="h-4 w-4 text-[#ff4757]" />,
              };

              const isActive = activeIndex === idx;
              const alignClass =
                meta.side === 'center'
                  ? 'mx-auto'
                  : meta.side === 'right'
                  ? 'ml-auto mr-6 lg:mr-10'
                  : 'mr-auto ml-6 lg:ml-10';

              const buttonStyle =
                meta.variant === 'crimson'
                  ? 'bg-[#cf222e] text-white border-[#cf222e] hover:bg-[#b81b26] dark:bg-[#ff3347] dark:text-white dark:border-[#ff3347] dark:hover:bg-[#e62438]'
                  : 'bg-[#1f2328] text-white border-[#1f2328] hover:bg-[#2d333b] dark:bg-[#161b22] dark:text-[#f0f6fc] dark:border-[#30363d] dark:hover:border-[#ff3347]/70';

              return (
                <div
                  key={`${entry.hash}-${idx}`}
                  className={`flex w-fit max-w-[300px] flex-col items-center ${alignClass} ${
                    isVisible ? 'animate-tile-reveal' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${180 + idx * 170}ms` }}
                >
                  {/* Floating small visual emblem sitting on top of the node like the reference */}
                  <div
                    className="animate-gentle-float mb-1.5 flex items-center gap-1.5 rounded-md border border-[#d0d7de] bg-white px-2 py-1 shadow-xs dark:border-[#21262d] dark:bg-[#0d1117]"
                    style={{ animationDelay: `${idx * 300}ms` }}
                  >
                    {meta.icon}
                    <span className="font-mono text-[10px] font-semibold text-[#57606a] dark:text-[#8b949e]">
                      {entry.hash}
                    </span>
                  </div>

                  {/* Alternating Crimson / Obsidian Milestone Node */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-lg border px-5 py-2.5 text-center shadow-sm transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3347] ${buttonStyle} ${
                      isActive ? 'ring-2 ring-[#ff3347]/50 ring-offset-2 ring-offset-[#f6f8fa] dark:ring-offset-[#080b10]' : ''
                    }`}
                  >
                    <div className="text-xs font-semibold tracking-tight sm:text-[13px]">
                      {meta.title}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] opacity-85">
                      {meta.subtitle}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Compact Dashed Timeline (< md) */}
        <div key={`mobile-gitlog-${playKey}`} className="relative pl-6 md:hidden">
          <div
            className={`absolute bottom-3 left-[6px] top-3 w-0 border-l-2 border-dashed border-[#cf222e] dark:border-[#ff3347] ${
              isVisible ? 'animate-line-grow-y' : 'scale-y-0'
            }`}
          />
          <div className="space-y-3">
            {logs.map((entry, idx) => {
              const meta = NODE_METADATA[idx];
              const isActive = activeIndex === idx;
              return (
                <button
                  key={`${entry.hash}-${idx}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative block w-full rounded-lg border px-4 py-2.5 text-left transition-colors ${
                    isVisible ? 'animate-tile-reveal' : 'opacity-0'
                  } ${
                    meta?.variant === 'crimson'
                      ? 'border-[#cf222e] bg-[#cf222e] text-white dark:border-[#ff3347] dark:bg-[#ff3347]'
                      : 'border-[#1f2328] bg-[#1f2328] text-white dark:border-[#30363d] dark:bg-[#161b22]'
                  } ${isActive ? 'ring-2 ring-[#ff3347]/50' : ''}`}
                  style={{ animationDelay: `${120 + idx * 100}ms` }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-3.5 h-2.5 w-2.5 rounded-full bg-[#cf222e] dark:bg-[#ff3347]"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">{meta?.title ?? entry.hash}</span>
                    <span className="font-mono text-[10px] opacity-80">{entry.hash}</span>
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] opacity-85">
                    {meta?.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Commit Detail Readout (preserves 100% of resume details clearly) */}
        {logs[activeIndex] && (
          <div className="mt-4 rounded-lg border border-[#d0d7de] bg-white px-4 py-3 dark:border-[#21262d] dark:bg-[#0d1117]">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs leading-relaxed">
              <span className="font-mono font-semibold text-[#cf222e] dark:text-[#ff4757]">
                {logs[activeIndex].hash}
              </span>
              {logs[activeIndex].branch && (
                <span className="font-mono font-medium text-[#a61624] dark:text-[#ff6b78]">
                  {logs[activeIndex].branch}
                </span>
              )}
              <span className="text-[#1f2328] dark:text-[#d0d7de]">
                {logs[activeIndex].message}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
