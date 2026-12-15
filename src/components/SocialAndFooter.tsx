import React, { useEffect, useState } from 'react';
import { Code2, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface SocialAndFooterProps {
  socials: {
    github: string;
    linkedin: string;
    leetcode: string;
    email: string;
  };
  email: string;
  phone: string;
  location: string;
  playKey: number;
}

const COMMAND_TEXT = 'git push origin main';

export const SocialAndFooter: React.FC<SocialAndFooterProps> = ({
  socials,
  email,
  phone,
  location,
  playKey,
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLDivElement>(playKey, 0.05);
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    if (!isVisible) {
      setTypedLength(0);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedLength(COMMAND_TEXT.length);
      return;
    }

    setTypedLength(0);
    let idx = 0;
    let intervalId = 0;

    const startDelay = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        idx += 1;
        setTypedLength(idx);
        if (idx >= COMMAND_TEXT.length) {
          clearInterval(intervalId);
        }
      }, 45);
    }, 220);

    return () => {
      clearTimeout(startDelay);
      clearInterval(intervalId);
    };
  }, [isVisible, playKey]);

  const socialItems = [
    {
      label: 'GitHub',
      href: socials.github,
      icon: <Github className="h-4 w-4 text-[#1f2328] transition-transform duration-150 group-hover:scale-110 dark:text-[#e6edf3]" />,
    },
    {
      label: 'LinkedIn',
      href: socials.linkedin,
      icon: <Linkedin className="h-4 w-4 text-[#0a66c2] transition-transform duration-150 group-hover:scale-110 dark:text-[#58a6ff]" />,
    },
    {
      label: 'LeetCode',
      href: socials.leetcode,
      icon: <Code2 className="h-4 w-4 text-[#cf222e] transition-transform duration-150 group-hover:scale-110 dark:text-[#ff4757]" />,
    },
    {
      label: 'Email',
      href: socials.email,
      icon: <Mail className="h-4 w-4 text-[#cf222e] transition-transform duration-150 group-hover:scale-110 dark:text-[#ff4757]" />,
    },
  ];

  return (
    <div ref={ref} className="space-y-4">
      <div
        key={`socials-${playKey}`}
        className="grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {socialItems.map((item, idx) => (
          <a
            key={item.label}
            href={item.href}
            target={item.label === 'Email' ? undefined : '_blank'}
            rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
            className={`group flex items-center justify-center gap-2.5 rounded-xl border border-[#d0d7de] bg-[#f6f8fa] px-4 py-3 font-mono text-xs font-medium text-[#1f2328] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#cf222e]/60 hover:bg-white hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3347] dark:border-[#21262d] dark:bg-[#080b10] dark:text-[#e6edf3] dark:hover:border-[#ff3347]/55 dark:hover:bg-[#0d1117] ${
              isVisible ? 'animate-tile-reveal' : 'opacity-0'
            }`}
            style={{ animationDelay: `${idx * 85}ms` }}
          >
            {item.icon}
            <span className="whitespace-nowrap">{item.label}</span>
          </a>
        ))}
      </div>

      <div
        className={`rounded-xl border border-[#d0d7de] bg-[#f6f8fa] px-5 py-4 font-mono text-xs dark:border-[#21262d] dark:bg-[#080b10] ${
          isVisible ? 'animate-tile-reveal' : 'opacity-0'
        }`}
        style={{ animationDelay: '240ms' }}
      >
        <div className="flex items-center gap-2 text-[#1f2328] dark:text-[#e6edf3]">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-[#cf222e] dark:text-[#ff3347]" />
          <span className="text-[#cf222e] dark:text-[#ff4757]">$</span>
          <span>{COMMAND_TEXT.slice(0, typedLength)}</span>
          <span
            aria-hidden="true"
            className="animate-cursor-blink inline-block h-3.5 w-[7px] bg-[#cf222e] dark:bg-[#ff4757]"
          />
        </div>
        <div
          className={`mt-1.5 text-[11px] text-[#57606a] transition-opacity duration-300 dark:text-[#7d8590] ${
            typedLength >= COMMAND_TEXT.length ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {email} · {phone} · {location} · Seeking full-time SDE roles
        </div>
      </div>
    </div>
  );
};
