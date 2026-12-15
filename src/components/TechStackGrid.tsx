import React, { useState } from 'react';
import { FolderCode } from 'lucide-react';
import { StackItem } from '../data/profileData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface TechStackGridProps {
  stack: StackItem[];
  extraSkills: string;
  playKey: number;
}

const TechIcon: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#F7DF1E" />
          <path
            d="M19.8 23.6c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 2l-1.9 1.2c-.4-.7-.9-1-1.6-1-.7 0-1.2.5-1.2 1 0 .7.5 1 1.6 1.5l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.5l2-1.3zm-8.9.2c.4.7.8 1.2 1.6 1.2.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.5c0 2.6-1.5 3.8-3.7 3.8-2 0-3.2-1-3.8-2.3l2.1-1.2z"
            fill="#111"
          />
        </svg>
      );
    case 'react':
    case 'reactnative':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill={id === 'reactnative' ? '#38BDF8' : '#61DAFB'} />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            fill="none"
            stroke={id === 'reactnative' ? '#38BDF8' : '#61DAFB'}
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            fill="none"
            stroke={id === 'reactnative' ? '#38BDF8' : '#61DAFB'}
            strokeWidth="1.6"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            fill="none"
            stroke={id === 'reactnative' ? '#38BDF8' : '#61DAFB'}
            strokeWidth="1.6"
            transform="rotate(120 16 16)"
          />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#111827" stroke="#4B5563" strokeWidth="1.2" />
          <path d="M11.5 22V10.2h2l7.8 11.4V10.2h1.8v12.2h-2l-7.8-11.2V22h-1.8z" fill="#fff" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <polygon points="16,2 28,9 28,23 16,30 4,23 4,9" fill="#339933" />
          <path
            d="M16 9.5l5.8 3.4v6.2L16 22.5l-5.8-3.4v-6.2L16 9.5z"
            fill="none"
            stroke="#fff"
            strokeWidth="1.8"
          />
        </svg>
      );
    case 'express':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#1F2937" />
          <text
            x="16"
            y="20.5"
            textAnchor="middle"
            fill="#F9FAFB"
            fontSize="12"
            fontWeight="700"
            fontFamily="monospace"
          >
            ex
          </text>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path
            d="M16 4c3.8 4.4 5.8 8.6 5.8 13.1 0 4.2-2.2 7.6-5.2 9.4V29h-1.2v-2.5c-3-1.8-5.2-5.2-5.2-9.4C10.2 12.6 12.2 8.4 16 4z"
            fill="#10AA50"
          />
          <path d="M16 6.5v19" stroke="#C8F7DC" strokeWidth="1.2" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" fill="#05998B" />
          <polygon points="17,6 10,17 15.5,17 14,26 22,14.5 16.5,14.5" fill="#fff" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path
            d="M15.8 4c-5.2 0-4.9 2.3-4.9 2.3v2.4h5v.8H8.9S5.5 9 5.5 14.3s3 5.2 3 5.2h1.8v-2.6s-.1-3 3-3h5.1s2.9.1 2.9-2.8V6.8S21.7 4 15.8 4zm-2.8 1.7a1 1 0 110 2 1 1 0 010-2z"
            fill="#3776AB"
          />
          <path
            d="M16.2 28c5.2 0 4.9-2.3 4.9-2.3v-2.4h-5v-.8h7s3.4.5 3.4-4.8-3-5.2-3-5.2h-1.8v2.6s.1 3-3 3h-5.1s-2.9-.1-2.9 2.8v4.3S10.3 28 16.2 28zm2.8-1.7a1 1 0 110-2 1 1 0 010 2z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'threejs':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <polygon
            points="6,6 26,12 12,26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="text-[#1f2328] dark:text-white"
          />
          <polygon
            points="11,10 20,13 13.5,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            className="text-[#1f2328] dark:text-white"
          />
        </svg>
      );
    case 'gsap':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <rect width="32" height="32" rx="6" fill="#0AE448" />
          <text
            x="16"
            y="19.5"
            textAnchor="middle"
            fill="#0A140E"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="monospace"
          >
            GSAP
          </text>
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <path
            d="M16 9c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.5 5.5 2.5 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C20.3 10.2 19 9 16 9zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.5 5.5 2.5 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.3-2.5-2.5-5.5-2.5z"
            fill="#38BDF8"
          />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <circle cx="19.5" cy="16" r="3.5" fill="#1ABCFE" />
          <path d="M9 9.5A3.5 3.5 0 0112.5 6H16v7h-3.5A3.5 3.5 0 019 9.5z" fill="#F24E1E" />
          <path d="M16 6h3.5a3.5 3.5 0 010 7H16V6z" fill="#FF7262" />
          <path d="M9 16a3.5 3.5 0 013.5-3.5H16v7h-3.5A3.5 3.5 0 019 16z" fill="#A259FF" />
          <path d="M9 22.5a3.5 3.5 0 013.5-3.5H16v3.5a3.5 3.5 0 01-7 0z" fill="#0ACF83" />
        </svg>
      );
    case 'git':
    default:
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="20"
            height="20"
            rx="3.5"
            transform="rotate(45 16 16)"
            fill="#F05032"
          />
          <circle cx="16" cy="11.5" r="2" fill="#fff" />
          <circle cx="16" cy="20.5" r="2" fill="#fff" />
          <circle cx="20.5" cy="16" r="2" fill="#fff" />
          <path d="M16 11.5v9M16 13.5l4.5 2.5" stroke="#fff" strokeWidth="1.6" />
        </svg>
      );
  }
};

export const TechStackGrid: React.FC<TechStackGridProps> = ({
  stack,
  extraSkills,
  playKey,
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(playKey, 0.05);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [waveIdx, setWaveIdx] = useState<number | null>(null);
  const [isHoveringGrid, setIsHoveringGrid] = useState(false);

  React.useEffect(() => {
    if (!isVisible || isHoveringGrid) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let step = -1;
    let stepTimer = 0;

    const runPass = () => {
      step = 0;
      setWaveIdx(0);
      stepTimer = window.setInterval(() => {
        step += 1;
        if (step < stack.length) {
          setWaveIdx(step);
        } else {
          setWaveIdx(null);
          clearInterval(stepTimer);
        }
      }, 150);
    };

    const startTimer = window.setTimeout(runPass, 950);
    const repeatTimer = window.setInterval(runPass, 4200);

    return () => {
      clearTimeout(startTimer);
      clearInterval(repeatTimer);
      clearInterval(stepTimer);
    };
  }, [isVisible, isHoveringGrid, stack.length, playKey]);

  return (
    <section ref={ref} aria-label="Tech Stack">
      <div className="mb-2.5 flex items-center gap-2.5 px-1">
        <FolderCode className="h-4 w-4 text-[#cf222e] dark:text-[#ff3347]" />
        <h2 className="text-sm font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
          stack
        </h2>
        <span className="font-mono text-xs text-[#6e7781] dark:text-[#7d8590]">
          ls ~/stack | wc -l
        </span>
        <span className="font-mono text-xs font-semibold text-[#1f2328] dark:text-[#e6edf3]">
          {stack.length}
        </span>
      </div>

      <div
        className="rounded-xl border border-[#d0d7de] bg-[#f6f8fa] p-4 dark:border-[#21262d] dark:bg-[#080b10]"
        onMouseEnter={() => {
          setIsHoveringGrid(true);
          setWaveIdx(null);
        }}
        onMouseLeave={() => setIsHoveringGrid(false)}
      >
        <div
          key={`stack-${playKey}`}
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-7"
        >
          {stack.map((item, idx) => {
            const isSelected = selectedId === item.id;
            const isWaveLit = waveIdx === idx;
            const row = Math.floor(idx / 7);
            const col = idx % 7;
            const delay = row * 190 + col * 65;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(isSelected ? null : item.id)}
                className={`group relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-lg border px-2 py-3.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3347] ${
                  isVisible ? 'animate-square-illuminate' : 'opacity-15'
                } ${
                  isSelected
                    ? 'border-[#cf222e] bg-[#cf222e]/10 dark:border-[#ff3347] dark:bg-[#ff3347]/10'
                    : isWaveLit
                    ? '-translate-y-0.5 border-[#cf222e]/80 bg-white shadow-sm dark:border-[#ff3347]/80 dark:bg-[#131922]'
                    : 'border-[#d0d7de]/80 bg-white hover:border-[#cf222e]/60 dark:border-[#1c2128] dark:bg-[#0d1117] dark:hover:border-[#ff3347]/50'
                }`}
                style={{ animationDelay: `${delay}ms` }}
              >
                <div
                  className={`transition-transform duration-200 group-hover:scale-110 ${
                    isWaveLit ? 'scale-110' : ''
                  }`}
                >
                  <TechIcon id={item.id} />
                </div>
                <span className="w-full truncate font-mono text-[11px] font-medium text-[#57606a] group-hover:text-[#1f2328] dark:text-[#8b949e] dark:group-hover:text-[#e6edf3]">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        <p
          className={`mt-3 border-t border-[#d0d7de]/70 pt-2.5 font-mono text-[11px] text-[#57606a] transition-opacity duration-500 dark:border-[#21262d] dark:text-[#7d8590] ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {extraSkills}
        </p>
      </div>
    </section>
  );
};
