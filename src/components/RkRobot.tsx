import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

interface RkRobotProps {
  githubUrl: string;
}

export const RkRobot: React.FC<RkRobotProps> = ({ githubUrl }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isWaving, setIsWaving] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  // Smooth cursor eye tracking
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleMouseMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.34;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxMove = 5.5;
      const scale = Math.min(1, dist / 260);
      setEyeOffset({
        x: (dx / dist) * maxMove * scale,
        y: (dy / dist) * maxMove * scale,
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleRobotClick = () => {
    setIsWaving(true);
    setShowBubble((prev) => !prev);
    window.setTimeout(() => setIsWaving(false), 1800);
  };

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-40 hidden md:block">
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          className="rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 font-mono text-xs font-semibold text-[#1f2328] shadow-md transition-colors hover:border-[#cf222e] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#ff3347]"
        >
          RK · AI
        </button>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="mx-auto mt-4 flex w-fit flex-col items-center md:fixed md:bottom-5 md:right-5 md:z-40 md:mt-0"
    >
      {/* Speech Bubble on click */}
      {showBubble && (
        <div className="animate-tile-reveal relative mb-2 max-w-[190px] rounded-lg border border-[#d0d7de] bg-white px-3 py-2 text-center font-mono text-[11px] leading-snug text-[#1f2328] shadow-lg dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3]">
          Hi! I&apos;m <span className="font-bold text-[#cf222e] dark:text-[#ff4757]">RK · AI</span>.
          Click <span className="font-semibold">GITHUB</span> on my chest!
        </div>
      )}

      <div className="group relative">
        {/* Desktop minimize control */}
        <button
          type="button"
          aria-label="Minimize RK AI robot"
          onClick={() => setIsMinimized(true)}
          className="absolute -right-1 -top-1 z-10 hidden h-5 w-5 items-center justify-center rounded-full border border-[#d0d7de] bg-white text-[#57606a] opacity-0 transition-opacity group-hover:opacity-100 hover:text-[#1f2328] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#8b949e] dark:hover:text-white md:flex"
        >
          <X className="h-3 w-3" />
        </button>

        <div
          className="animate-gentle-float cursor-pointer select-none"
          onMouseEnter={() => setIsWaving(true)}
          onMouseLeave={() => setIsWaving(false)}
          onClick={handleRobotClick}
          role="button"
          tabIndex={0}
          aria-label="RK AI Robot Companion"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleRobotClick();
            }
          }}
        >
          <svg
            viewBox="0 0 220 265"
            className="h-[195px] w-[162px] drop-shadow-[0_14px_22px_rgba(0,0,0,0.45)] sm:h-[210px] sm:w-[175px]"
          >
            <defs>
              {/* Metallic Head & Body Gradient */}
              <linearGradient id="rkMetalBody" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d1d5db" />
                <stop offset="50%" stopColor="#8b929d" />
                <stop offset="100%" stopColor="#4b515b" />
              </linearGradient>

              <linearGradient id="rkLimbGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9ca3af" />
                <stop offset="55%" stopColor="#5c636e" />
                <stop offset="100%" stopColor="#373c44" />
              </linearGradient>

              {/* Rainbow Visor & Chest Bar Gradient matching reference */}
              <linearGradient id="rkRainbow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff6b00" />
                <stop offset="28%" stopColor="#ffd000" />
                <stop offset="55%" stopColor="#1fe074" />
                <stop offset="78%" stopColor="#00d2ff" />
                <stop offset="100%" stopColor="#4f6bff" />
              </linearGradient>

              <linearGradient id="rkChestBar" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ff6b00" />
                <stop offset="30%" stopColor="#ffd000" />
                <stop offset="58%" stopColor="#26d97f" />
                <stop offset="82%" stopColor="#2bb8ff" />
                <stop offset="100%" stopColor="#6575ff" />
              </linearGradient>
            </defs>

            {/* Top Head Cap */}
            <rect x="88" y="8" width="44" height="10" rx="5" fill="#4b505a" />

            {/* Side Ear Pads */}
            <rect x="26" y="42" width="12" height="54" rx="5" fill="#464b54" />
            <rect x="182" y="42" width="12" height="54" rx="5" fill="#464b54" />

            {/* Head Outer Shell */}
            <rect
              x="34"
              y="16"
              width="152"
              height="104"
              rx="26"
              fill="url(#rkMetalBody)"
            />

            {/* Rainbow Visor Frame */}
            <rect
              x="47"
              y="28"
              width="126"
              height="80"
              rx="19"
              fill="url(#rkRainbow)"
            />

            {/* Inner Black Visor Screen */}
            <rect x="52" y="33" width="116" height="70" rx="15" fill="#060709" />

            {/* Interactive Tracking & Blinking White Eyes */}
            <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
              <g className="animate-eye-blink">
                <rect x="78" y="55" width="16" height="24" rx="6" fill="#ffffff" />
                <rect x="122" y="55" width="16" height="24" rx="6" fill="#ffffff" />
              </g>
            </g>

            {/* Neck Connector */}
            <rect x="94" y="119" width="32" height="8" rx="3" fill="#3a3f47" />

            {/* Left Arm */}
            <g>
              <circle cx="48" cy="136" r="6" fill="#6b7280" />
              <g transform="rotate(14 48 136)">
                <rect x="41" y="144" width="14" height="32" rx="7" fill="url(#rkLimbGrad)" />
                <rect x="42" y="178" width="12" height="18" rx="5" fill="#464b54" />
                <rect x="44" y="196" width="3" height="11" rx="1.5" fill="#e5e7eb" />
                <rect x="50" y="196" width="3" height="11" rx="1.5" fill="#e5e7eb" />
              </g>
            </g>

            {/* Right Arm (Waves on hover/click!) */}
            <g className={isWaving ? 'animate-robot-wave' : ''}>
              <circle cx="172" cy="136" r="6" fill="#6b7280" />
              <g transform="rotate(-32 172 136)">
                <rect x="165" y="144" width="14" height="32" rx="7" fill="url(#rkLimbGrad)" />
                <rect x="166" y="178" width="12" height="18" rx="5" fill="#464b54" />
                <rect x="168" y="196" width="3" height="11" rx="1.5" fill="#e5e7eb" />
                <rect x="174" y="196" width="3" height="11" rx="1.5" fill="#e5e7eb" />
              </g>
            </g>

            {/* Torso */}
            <rect
              x="56"
              y="126"
              width="108"
              height="92"
              rx="20"
              fill="url(#rkMetalBody)"
            />

            {/* Chest Label "RK · AI" */}
            <text
              x="71"
              y="151"
              fill="#181b20"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              RK · AI
            </text>

            {/* Small dark status pill on chest top-right */}
            <rect x="131" y="142" width="18" height="7" rx="3.5" fill="#3a3f47" />

            {/* Rainbow Chest Accent Bar */}
            <rect x="72" y="166" width="76" height="5.5" rx="2.75" fill="url(#rkChestBar)" />

            {/* Clickable GITHUB Chest Button */}
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="cursor-pointer"
            >
              <rect
                x="72"
                y="182"
                width="76"
                height="24"
                rx="7"
                fill="#16181d"
                stroke="#374151"
                strokeWidth="1"
              />
              <text
                x="110"
                y="198"
                textAnchor="middle"
                fill="#f3f4f6"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="monospace"
                letterSpacing="0.8"
              >
                GITHUB
              </text>
            </a>

            {/* Legs & Feet */}
            <rect x="80" y="218" width="18" height="22" rx="3" fill="#373c44" />
            <rect x="122" y="218" width="18" height="22" rx="3" fill="#373c44" />
            <rect
              x="73"
              y="237"
              width="32"
              height="13"
              rx="5"
              fill="#272b31"
              stroke="#464b54"
              strokeWidth="1"
            />
            <rect
              x="115"
              y="237"
              width="32"
              height="13"
              rx="5"
              fill="#272b31"
              stroke="#464b54"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
