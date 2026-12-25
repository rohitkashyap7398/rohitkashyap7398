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
      icon: <Github className="h-4 w-4 text-white transition-transform duration-150 group-hover:scale-110" />,
    },
    {
      label: 'LinkedIn',
      href: socials.linkedin,
      icon: <Linkedin className="h-4 w-4 text-[#93c5fd] transition-transform duration-150 group-hover:scale-110" />,
    },
    {
      label: 'LeetCode',
      href: socials.leetcode,
      icon: <Code2 className="h-4 w-4 text-[#ffd18a] transition-transform duration-150 group-hover:scale-110" />,
    },
    {
      label: 'Email',
      href: socials.email,
      icon: <Mail className="h-4 w-4 text-[#ffb38a] transition-transform duration-150 group-hover:scale-110" />,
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
            className={`glass-card group flex items-center justify-center gap-2.5 rounded-2xl px-4 py-3 font-mono text-xs font-medium text-white transition-all duration-150 hover:-translate-y-0.5 hover:!border-white/55 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
              isVisible ? 'animate-tile-reveal' : 'opacity-0'
            }`}
            style={{ animationDelay: `${idx * 85}ms` }}
          >
            {item.icon}
            <span className="glass-text-shadow whitespace-nowrap">{item.label}</span>
          </a>
        ))}
      </div>

      <div
        className={`glass-card rounded-2xl px-5 py-4 font-mono text-xs ${
          isVisible ? 'animate-tile-reveal' : 'opacity-0'
        }`}
        style={{ animationDelay: '240ms' }}
      >
        <div className="flex items-center gap-2 text-white">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-[#ffd18a]" />
          <span className="text-[#ffd18a]">$</span>
          <span>{COMMAND_TEXT.slice(0, typedLength)}</span>
          <span
            aria-hidden="true"
            className="animate-cursor-blink inline-block h-3.5 w-[7px] bg-[#ffd18a]"
          />
        </div>
        <div
          className={`mt-1.5 text-[11px] text-white/75 transition-opacity duration-300 ${
            typedLength >= COMMAND_TEXT.length ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {email} · {phone} · {location} · Seeking full-time SDE roles
        </div>
      </div>
    </div>
  );
};
