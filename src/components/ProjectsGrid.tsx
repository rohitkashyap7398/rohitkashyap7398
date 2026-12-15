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
        <BookMarked className="h-4 w-4 text-[#cf222e] dark:text-[#ff3347]" />
        <h2 className="text-sm font-semibold tracking-tight text-[#1f2328] dark:text-[#e6edf3]">
          projects
        </h2>
        <span className="font-mono text-xs text-[#6e7781] dark:text-[#7d8590]">
          gh repo list --pinned ({projects.length})
        </span>
      </div>

      <div key={`projects-${playKey}`} className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {projects.map((proj, idx) => (
          <button
            key={proj.name}
            type="button"
            onClick={() => setSelectedProject(proj)}
            className={`group flex flex-col justify-between rounded-xl border border-[#d0d7de] bg-[#f6f8fa] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#cf222e]/70 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3347] dark:border-[#21262d] dark:bg-[#080b10] dark:hover:border-[#ff3347]/65 ${
              isVisible ? 'animate-tile-reveal' : 'opacity-0'
            }`}
            style={{ animationDelay: `${idx * 90}ms` }}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="truncate font-mono text-sm font-semibold text-[#cf222e] group-hover:underline dark:text-[#ff4757]">
                  {proj.name}
                </span>

                <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-[#57606a] dark:text-[#7d8590]">
                  <span>{proj.visibility}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 tabular-nums text-[#1f2328] dark:text-[#e6edf3]">
                    {proj.metricBadge}
                  </span>
                </div>
              </div>

              <p className="mt-2.5 text-[13px] leading-relaxed text-[#57606a] dark:text-[#9ea7b3]">
                {proj.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#6e7781] dark:text-[#7d8590]">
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
                    className="animate-square-shimmer inline-block h-2 w-2 rounded-[1.5px] bg-[#cf222e] dark:bg-[#ff3347]"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="animate-tile-reveal w-full max-w-lg rounded-xl border border-[#d0d7de] bg-white p-6 shadow-2xl dark:border-[#30363d] dark:bg-[#0d1117]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="repo-modal-title"
                  className="font-mono text-lg font-bold text-[#cf222e] dark:text-[#ff4757]"
                >
                  {selectedProject.name}
                </h3>
                <div className="mt-1 flex items-center gap-2 font-mono text-xs text-[#57606a] dark:text-[#7d8590]">
                  <span>{selectedProject.visibility}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#1f2328] dark:text-[#e6edf3]">
                    <Sparkles className="h-3.5 w-3.5 text-[#cf222e] dark:text-[#ff4757]" />
                    {selectedProject.metricBadge}
                  </span>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close repository dialog"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg p-1.5 text-[#57606a] transition-colors hover:bg-[#eaeef2] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:bg-[#21262d] dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-lg border border-[#d0d7de] bg-[#f6f8fa] p-4 dark:border-[#21262d] dark:bg-[#080b10]">
              <div className="mb-2 font-mono text-[11px] font-semibold text-[#57606a] dark:text-[#7d8590]">
                Key Highlights
              </div>
              <ul className="space-y-2 text-[13px] leading-relaxed text-[#1f2328] dark:text-[#d0d7de]">
                {selectedProject.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[#cf222e] dark:text-[#ff4757]">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#57606a] dark:text-[#8b949e]">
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
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#cf222e] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#a61624] dark:bg-[#ff3347] dark:hover:bg-[#dc1e30]"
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
