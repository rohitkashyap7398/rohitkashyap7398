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
  const [isDark, setIsDark] = useState(false);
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
        'bg-[#020e08] text-white antialiased selection:bg-[#34d399]/35 selection:text-white';
    } else {
      root.classList.remove('dark');
      document.body.className =
        'bg-[#051d11] text-white antialiased selection:bg-[#34d399]/35 selection:text-white';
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
    <div className="relative min-h-screen overflow-x-clip bg-[#051d11] text-white transition-colors duration-300 dark:bg-[#020e08]">
      {/* Ambient Deep Forest Emerald & Luminous Mint Spotlight matching attached reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Base deep emerald diagonal gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 82% 18%, rgba(38, 118, 74, 0.55) 0%, rgba(4, 24, 14, 0.94) 55%, rgba(2, 11, 6, 1) 100%)'
              : 'radial-gradient(circle at 84% 18%, rgba(78, 160, 112, 0.72) 0%, rgba(16, 68, 40, 0.92) 48%, rgba(4, 24, 13, 1) 100%)',
          }}
        />

        {/* Top-right sage / luminous mint spotlight beam */}
        <div
          className="animate-orb-a absolute right-[-6%] top-[-10%] h-[680px] w-[760px] rounded-full blur-[100px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(96, 196, 140, 0.52) 0%, rgba(30, 110, 68, 0.34) 44%, transparent 74%)'
              : 'radial-gradient(circle, rgba(128, 214, 164, 0.68) 0%, rgba(46, 132, 84, 0.48) 42%, transparent 76%)',
          }}
        />

        {/* Center emerald core aura glowing directly behind the glass card */}
        <div
          className="animate-orb-b absolute left-[24%] top-[24%] h-[580px] w-[620px] rounded-full blur-[105px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(52, 211, 153, 0.30) 0%, rgba(10, 66, 38, 0.48) 48%, transparent 76%)'
              : 'radial-gradient(circle, rgba(84, 224, 152, 0.44) 0%, rgba(20, 96, 56, 0.45) 50%, transparent 78%)',
          }}
        />

        {/* Deep obsidian pine bottom-left shadow anchor */}
        <div
          className="animate-orb-c absolute bottom-[-8%] left-[-8%] h-[640px] w-[680px] rounded-full blur-[95px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(1, 10, 5, 0.98) 0%, rgba(3, 24, 12, 0.85) 52%, transparent 100%)'
              : 'radial-gradient(circle, rgba(2, 16, 8, 0.96) 0%, rgba(6, 34, 18, 0.78) 52%, transparent 100%)',
          }}
        />

        {/* Lower mint glow so bottom cards stay luminous while scrolling */}
        <div
          className="animate-orb-a absolute bottom-[6%] right-[12%] h-[560px] w-[640px] rounded-full blur-[110px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(44, 178, 114, 0.24) 0%, rgba(8, 48, 28, 0.32) 55%, transparent 100%)'
              : 'radial-gradient(circle, rgba(80, 206, 142, 0.34) 0%, rgba(14, 72, 42, 0.36) 55%, transparent 100%)',
          }}
        />
      </div>

      <main id="top" className="relative z-10 mx-auto max-w-[960px] px-4 py-6 sm:px-6 sm:py-10">
        <div className="glass-shell rounded-3xl p-4 sm:p-7">
          {/* README Card Header */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-emerald-200/20 pb-4">
            <div className="glass-text-shadow font-mono text-xs text-emerald-100/75">
              <span className="font-semibold text-white">
                {profile.handle}
              </span>
              <span className="mx-1">/</span>
              <span>README.md</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleReplayReel}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200/50 bg-gradient-to-r from-[#22b368] to-[#0b6e41] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white shadow-[0_6px_22px_rgba(34,197,94,0.30)] transition-all hover:scale-[1.03] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200/70"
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
                aria-label={isDark ? 'Switch to Light Glass mode' : 'Switch to Dark Glass mode'}
                className="glass-tile inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-white transition-all hover:bg-emerald-200/15"
              >
                {isDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#a7f3d0]" />
                    <span>Emerald Glow</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#d8ffe9]" />
                    <span>Deep Pine</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsCustomizeOpen(true)}
                className="glass-tile inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-white transition-all hover:bg-emerald-200/15"
              >
                <Pencil className="h-3 w-3" />
                <span>Customize</span>
              </button>

              <button
                type="button"
                onClick={() => setIsExportOpen(true)}
                className="glass-tile inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-white transition-all hover:border-emerald-200/50 hover:bg-emerald-200/15"
              >
                <Download className="h-3 w-3 text-[#a7f3d0]" />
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
