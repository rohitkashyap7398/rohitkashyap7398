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
    icon: <Briefcase className="h-4 w-4 text-[#a7f3d0]" />,
  },
  {
    side: 'right',
    title: 'Digi{Coders} Tech',
    subtitle: 'Frontend Developer · Jan 2024 – Dec 2024',
    variant: 'dark',
    icon: <Laptop className="h-4 w-4 text-[#a7f3d0]" />,
  },
  {
    side: 'left',
    title: '150+ LeetCode DSA',
    subtitle: 'Arrays · Trees · Recursion · Hashing',
    variant: 'crimson',
    icon: <Code2 className="h-4 w-4 text-[#a7f3d0]" />,
  },
  {
    side: 'right',
    title: 'B.Tech CSE (2025)',
    subtitle: 'Diploma CS (2024) · B.Sc (2022)',
    variant: 'dark',
    icon: <GraduationCap className="h-4 w-4 text-[#a7f3d0]" />,
  },
  {
    side: 'left',
    title: '4 Certifications',
    subtitle: 'Full Stack · MERN · Figma · GenAI',
    variant: 'crimson',
    icon: <Award className="h-4 w-4 text-[#a7f3d0]" />,
  },
  {
    side: 'center',
    title: 'Ready for SDE Roles',
    subtitle: 'Lucknow, UP · 10+ Production Apps',
    variant: 'dark',
    icon: <Rocket className="h-4 w-4 text-[#a7f3d0]" />,
  },
];

export const AboutGitLog: React.FC<AboutGitLogProps> = ({ logs, playKey }) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(playKey, 0.05);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section ref={ref} aria-label="About Git Log">
      <div className="mb-2.5 flex items-center gap-2.5 px-1">
        <GitCommitHorizontal className="h-4 w-4 text-[#a7f3d0]" />
        <h2 className="glass-text-shadow text-sm font-semibold tracking-tight text-white">
          about
        </h2>
        <span className="font-mono text-xs text-emerald-100/70">
          git log --graph
        </span>
      </div>

      <div className="glass-card relative overflow-hidden rounded-2xl px-4 py-6 sm:px-8 sm:py-8">
        {/* Editorial Top Header inside Card (inspired by reference layout) */}
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-emerald-100/80">
            <span className="glass-tile rounded-md px-2 py-0.5 font-semibold text-[#d8ffe9]">
              360°
            </span>
            <span>JOURNEY &amp; TIMELINE OF</span>
          </div>
          <h3 className="glass-text-shadow mt-1.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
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
              className="animate-dash-flow text-white/75"
            />

            {/* Paper-plane / sharp pointer tip at bottom of path */}
            <polygon
              points="324,644 352,622 336,618 331,606"
              fill="currentColor"
              className="animate-gentle-float text-white"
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
                  ? 'bg-gradient-to-br from-[#22b368]/40 to-[#0a4a2b]/55 text-white border-emerald-200/45 backdrop-blur-xl shadow-[0_10px_28px_rgba(34,197,94,0.18)] hover:from-[#22b368]/55 hover:to-[#0a4a2b]/70'
                  : 'glass-tile text-white hover:bg-emerald-200/15';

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
                    className="glass-tile animate-gentle-float mb-1.5 flex items-center gap-1.5 rounded-md px-2.5 py-1 shadow-xs"
                    style={{ animationDelay: `${idx * 300}ms` }}
                  >
                    {meta.icon}
                    <span className="font-mono text-[10px] font-semibold text-white/85">
                      {entry.hash}
                    </span>
                  </div>

                  {/* Alternating Translucent Warm / Clear Glass Milestone Node */}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-xl border px-5 py-2.5 text-center shadow-lg transition-all duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${buttonStyle} ${
                      isActive ? 'ring-2 ring-white/70' : ''
                    }`}
                  >
                    <div className="glass-text-shadow text-xs font-semibold tracking-tight sm:text-[13px]">
                      {meta.title}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-white/85">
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
            className={`absolute bottom-3 left-[6px] top-3 w-0 border-l-2 border-dashed border-white/60 ${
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
                  className={`relative block w-full rounded-xl border px-4 py-2.5 text-left backdrop-blur-lg transition-colors ${
                    isVisible ? 'animate-tile-reveal' : 'opacity-0'
                  } ${
                    meta?.variant === 'crimson'
                      ? 'border-emerald-200/45 bg-gradient-to-r from-[#22b368]/40 to-[#0a4a2b]/55 text-white'
                      : 'glass-tile text-white'
                  } ${isActive ? 'ring-2 ring-emerald-200/70' : ''}`}
                  style={{ animationDelay: `${120 + idx * 100}ms` }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-3.5 h-2.5 w-2.5 rounded-full bg-[#a7f3d0]"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">{meta?.title ?? entry.hash}</span>
                    <span className="font-mono text-[10px] text-white/80">{entry.hash}</span>
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-white/85">
                    {meta?.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Commit Detail Readout (preserves 100% of resume details clearly) */}
        {logs[activeIndex] && (
          <div className="glass-tile mt-4 rounded-xl px-4 py-3">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-xs leading-relaxed">
              <span className="font-mono font-semibold text-[#d8ffe9]">
                {logs[activeIndex].hash}
              </span>
              {logs[activeIndex].branch && (
                <span className="font-mono font-medium text-[#6ee7b7]">
                  {logs[activeIndex].branch}
                </span>
              )}
              <span className="text-white/90">
                {logs[activeIndex].message}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
