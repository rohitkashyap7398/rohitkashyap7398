import React, { useState } from 'react';
import { BookMarked, ExternalLink, Sparkles, X } from 'lucide-react';
import { PinnedProject } from '../data/profileData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface ProjectsGridProps {
  projects: PinnedProject[];
  playKey: number;
}

export const ProjectsGrid: React.FC<ProjectsGridProps> = ({ projects, playKey }) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>(playKey, 0.05);
  const [selectedProject, setSelectedProject] = useState<PinnedProject | null>(null);

  return (
    <section ref={ref} id="projects" aria-label="Key Projects">
      <div className="mb-2.5 flex items-center gap-2.5 px-1">
        <BookMarked className="h-4 w-4 text-[#a7f3d0]" />
        <h2 className="glass-text-shadow text-sm font-semibold tracking-tight text-white">
          projects
        </h2>
        <span className="font-mono text-xs text-emerald-100/70">
          gh repo list --pinned ({projects.length})
        </span>
      </div>

      <div key={`projects-${playKey}`} className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {projects.map((proj, idx) => (
          <button
            key={proj.name}
            type="button"
            onClick={() => setSelectedProject(proj)}
            className={`glass-card group flex flex-col justify-between rounded-2xl p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:!border-white/55 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
              isVisible ? 'animate-tile-reveal' : 'opacity-0'
            }`}
            style={{ animationDelay: `${idx * 90}ms` }}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="glass-text-shadow truncate font-mono text-sm font-semibold text-[#a7f3d0] group-hover:underline">
                  {proj.name}
                </span>

                <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-white/70">
                  <span>{proj.visibility}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums text-white">
                    {proj.metricBadge}
                  </span>
                </div>
              </div>

              <p className="mt-2.5 text-[13px] leading-relaxed text-white/85">
                {proj.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-white/70">
                {proj.tech.map((t, tIdx) => (
                  <React.Fragment key={t}>
                    {tIdx > 0 && <span aria-hidden="true">·</span>}
                    <span>{t}</span>
                  </React.Fragment>
                ))}
              </div>

              {/* Animated mini contribution-square strip per repo card */}
              <div className="flex shrink-0 items-center gap-[3px]" aria-hidden="true">
                {[0, 1, 2, 3].map((sq) => (
                  <span
                    key={sq}
                    className="animate-square-shimmer inline-block h-2 w-2 rounded-[1.5px] bg-[#6ee7b7]"
                    style={{
                      animationDelay: `${idx * 180 + sq * 220}ms`,
                      opacity: 0.45 + sq * 0.16,
                    }}
                  />
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="repo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-modal animate-tile-reveal w-full max-w-lg rounded-2xl p-6 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="repo-modal-title"
                  className="font-mono text-lg font-bold text-[#a7f3d0]"
                >
                  {selectedProject.name}
                </h3>
                <div className="mt-1 flex items-center gap-2 font-mono text-xs text-emerald-100/75">
                  <span>{selectedProject.visibility}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-white">
                    <Sparkles className="h-3.5 w-3.5 text-[#a7f3d0]" />
                    {selectedProject.metricBadge}
                  </span>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close repository dialog"
                onClick={() => setSelectedProject(null)}
                className="rounded-full p-1.5 text-white/75 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="glass-tile mt-4 rounded-xl p-4">
              <div className="mb-2 font-mono text-[11px] font-semibold text-white/75">
                Key Highlights
              </div>
              <ul className="space-y-2 text-[13px] leading-relaxed text-white/90">
                {selectedProject.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#a7f3d0]">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-white/75">
                {selectedProject.tech.map((t, i) => (
                  <React.Fragment key={t}>
                    {i > 0 && <span aria-hidden="true">·</span>}
                    <span>{t}</span>
                  </React.Fragment>
                ))}
              </div>

              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/45 bg-gradient-to-r from-[#22b368] to-[#0b6e41] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_22px_rgba(34,197,94,0.28)] transition-all hover:brightness-110"
              >
                GitHub Profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
