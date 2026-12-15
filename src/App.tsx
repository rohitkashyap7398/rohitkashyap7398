import { useEffect, useRef, useState } from 'react';
import { Download, Moon, Pencil, Play, Square, Sun } from 'lucide-react';
import { AboutGitLog } from './components/AboutGitLog';
import { CustomizeModal } from './components/CustomizeModal';
import { ExportGitHubModal } from './components/ExportGitHubModal';
import { HeroBanner } from './components/HeroBanner';
import { ProjectsGrid } from './components/ProjectsGrid';
import { RkRobot } from './components/RkRobot';
import { SocialAndFooter } from './components/SocialAndFooter';
import { StatsAndLanguages } from './components/StatsAndLanguages';
import { StreakHeatmap } from './components/StreakHeatmap';
import { TechStackGrid } from './components/TechStackGrid';
import { DEFAULT_PROFILE, ProfileData } from './data/profileData';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [isDark, setIsDark] = useState(true);
  const [playKey, setPlayKey] = useState(1);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const autoScrollRafRef = useRef<number>(0);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      document.body.className =
        'bg-[#0d1117] text-[#e6edf3] antialiased selection:bg-[#ff2e42]/30 selection:text-white';
    } else {
      root.classList.remove('dark');
      document.body.className =
        'bg-[#ffffff] text-[#1f2328] antialiased selection:bg-[#cf222e]/20 selection:text-[#1f2328]';
    }
  }, [isDark]);

  useEffect(() => {
    if (!isAutoScrolling) return;

    const stopTour = () => {
      cancelAnimationFrame(autoScrollRafRef.current);
      setIsAutoScrolling(false);
    };

    window.addEventListener('wheel', stopTour, { passive: true });
    window.addEventListener('touchstart', stopTour, { passive: true });
    window.addEventListener('keydown', stopTour);

    return () => {
      window.removeEventListener('wheel', stopTour);
      window.removeEventListener('touchstart', stopTour);
      window.removeEventListener('keydown', stopTour);
    };
  }, [isAutoScrolling]);

  const stopAutoScroll = () => {
    cancelAnimationFrame(autoScrollRafRef.current);
    setIsAutoScrolling(false);
  };

  const handleReplayReel = () => {
    if (isAutoScrolling) {
      stopAutoScroll();
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setPlayKey((k) => k + 1);
    setIsAutoScrolling(true);

    window.setTimeout(() => {
      const startY = 0;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      if (maxScroll <= 20) {
        setIsAutoScrolling(false);
        return;
      }

      const duration = 9800;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        window.scrollTo(0, startY + maxScroll * progress);

        if (progress < 1) {
          autoScrollRafRef.current = requestAnimationFrame(tick);
        } else {
          setIsAutoScrolling(false);
        }
      };

      autoScrollRafRef.current = requestAnimationFrame(tick);
    }, 950);
  };

  return (
    <div className="min-h-screen bg-[#ffffff] text-[#1f2328] transition-colors duration-200 dark:bg-[#0d1117] dark:text-[#e6edf3]">
      <main id="top" className="mx-auto max-w-[960px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="rounded-xl border border-[#d0d7de] bg-white p-4 sm:p-6 dark:border-[#30363d] dark:bg-[#0d1117]">
          {/* README Card Header */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#d0d7de] pb-3.5 dark:border-[#21262d]">
            <div className="font-mono text-xs text-[#57606a] dark:text-[#8b949e]">
              <span className="font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                {profile.handle}
              </span>
              <span className="mx-1">/</span>
              <span>README.md</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleReplayReel}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#cf222e] px-3 py-1.5 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#a61624] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3347] dark:bg-[#ff3347] dark:hover:bg-[#dc1e30]"
              >
                {isAutoScrolling ? (
                  <>
                    <Square className="h-3 w-3 fill-current" />
                    <span>Stop Reel</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 fill-current" />
                    <span>Play Reel</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Switch to GitHub Light mode' : 'Switch to GitHub Dark mode'}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 font-mono text-[11px] font-medium text-[#1f2328] transition-colors hover:border-[#8c959f] hover:bg-[#eaeef2] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#8b949e]"
              >
                {isDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#ff4757]" />
                    <span>Light mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#cf222e]" />
                    <span>Dark mode</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsCustomizeOpen(true)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 font-mono text-[11px] font-medium text-[#1f2328] transition-colors hover:border-[#8c959f] hover:bg-[#eaeef2] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#8b949e]"
              >
                <Pencil className="h-3 w-3" />
                <span>Customize</span>
              </button>

              <button
                type="button"
                onClick={() => setIsExportOpen(true)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-3 py-1.5 font-mono text-[11px] font-medium text-[#1f2328] transition-colors hover:border-[#cf222e] hover:bg-[#eaeef2] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#ff3347]"
              >
                <Download className="h-3 w-3 text-[#cf222e] dark:text-[#ff4757]" />
                <span>Export GitHub</span>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <HeroBanner
              avatarUrl={profile.avatarUrl}
              bannerName={profile.bannerName}
              subtitleLine1={profile.subtitleLine1}
              subtitleLine2={profile.subtitleLine2}
              playKey={playKey}
              isDark={isDark}
            />

            <AboutGitLog logs={profile.gitLogs} playKey={playKey} />

            <TechStackGrid
              stack={profile.stack}
              extraSkills={profile.extraSkills}
              playKey={playKey}
            />

            <StatsAndLanguages
              stats={profile.stats}
              languages={profile.languages}
              playKey={playKey}
              isDark={isDark}
            />

            <div id="streak-section">
              <StreakHeatmap
                leetcodeSolved={profile.streak.leetcodeSolved}
                productionProjects={profile.streak.productionProjects}
                apisShipped={profile.streak.apisShipped}
                playKey={playKey}
                isDark={isDark}
              />
            </div>

            <ProjectsGrid projects={profile.projects} playKey={playKey} />

            <SocialAndFooter
              socials={profile.socials}
              email={profile.email}
              phone={profile.phone}
              location={profile.location}
              playKey={playKey}
            />
          </div>
        </div>
      </main>

      <RkRobot githubUrl={profile.socials.github} />

      {isCustomizeOpen && (
        <CustomizeModal
          profile={profile}
          onSave={(updated) => {
            setProfile(updated);
            setPlayKey((k) => k + 1);
          }}
          onClose={() => setIsCustomizeOpen(false)}
        />
      )}

      {isExportOpen && (
        <ExportGitHubModal
          profile={profile}
          isDark={isDark}
          onClose={() => setIsExportOpen(false)}
        />
      )}
    </div>
  );
}
