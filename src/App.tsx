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
        'bg-[#1e1620] text-white antialiased selection:bg-[#ff6a1a]/35 selection:text-white';
    } else {
      root.classList.remove('dark');
      document.body.className =
        'bg-[#b2acb7] text-white antialiased selection:bg-[#ff6a1a]/35 selection:text-white';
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
    <div className="relative min-h-screen overflow-x-clip bg-[#b2acb7] text-white transition-colors duration-300 dark:bg-[#1e1620]">
      {/* Ambient Glowing Radial Orb Backdrop matching attached reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Subtle dusty mauve base wash */}
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? 'radial-gradient(circle at 20% 15%, rgba(88, 62, 82, 0.55) 0%, rgba(26, 18, 28, 0.96) 65%)'
              : 'radial-gradient(circle at 20% 15%, rgba(196, 189, 200, 0.9) 0%, rgba(169, 162, 174, 0.95) 65%, rgba(154, 146, 160, 1) 100%)',
          }}
        />

        {/* Top-center glowing tangerine / burnt orange orb */}
        <div
          className="animate-orb-a absolute left-[24%] top-[-6%] h-[620px] w-[720px] rounded-full blur-[95px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(255, 140, 26, 0.72) 0%, rgba(255, 92, 0, 0.55) 38%, rgba(190, 48, 12, 0.25) 68%, transparent 100%)'
              : 'radial-gradient(circle, rgba(255, 148, 24, 0.95) 0%, rgba(255, 102, 10, 0.85) 36%, rgba(226, 62, 18, 0.42) 66%, transparent 100%)',
          }}
        />

        {/* Deep espresso / crimson-wine lower-left core orb */}
        <div
          className="animate-orb-b absolute bottom-[4%] left-[-4%] h-[680px] w-[640px] rounded-full blur-[90px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(44, 10, 16, 0.96) 0%, rgba(132, 22, 26, 0.75) 45%, rgba(198, 48, 18, 0.25) 72%, transparent 100%)'
              : 'radial-gradient(circle, rgba(48, 12, 16, 0.92) 0%, rgba(140, 24, 24, 0.82) 42%, rgba(212, 58, 18, 0.35) 70%, transparent 100%)',
          }}
        />

        {/* Velvety plum / dusty berry lower-right bloom */}
        <div
          className="animate-orb-c absolute bottom-[-8%] right-[-4%] h-[640px] w-[720px] rounded-full blur-[100px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(138, 66, 92, 0.72) 0%, rgba(92, 42, 62, 0.52) 48%, transparent 100%)'
              : 'radial-gradient(circle, rgba(154, 88, 110, 0.88) 0%, rgba(124, 62, 82, 0.68) 45%, rgba(235, 146, 98, 0.28) 76%, transparent 100%)',
          }}
        />

        {/* Mid-right soft peach bleed */}
        <div
          className="animate-orb-a absolute right-[-6%] top-[32%] h-[460px] w-[420px] rounded-full blur-[95px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(244, 138, 76, 0.40) 0%, transparent 72%)'
              : 'radial-gradient(circle, rgba(245, 150, 88, 0.72) 0%, transparent 72%)',
          }}
        />

        {/* Lower repeating warm glow so bottom sections stay radiant while scrolling */}
        <div
          className="animate-orb-b absolute left-[18%] top-[58%] h-[580px] w-[620px] rounded-full blur-[110px]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(218, 74, 24, 0.34) 0%, rgba(94, 30, 44, 0.38) 55%, transparent 100%)'
              : 'radial-gradient(circle, rgba(242, 110, 32, 0.52) 0%, rgba(118, 42, 58, 0.48) 55%, transparent 100%)',
          }}
        />
      </div>

      <main id="top" className="relative z-10 mx-auto max-w-[960px] px-4 py-6 sm:px-6 sm:py-10">
        <div className="glass-shell rounded-3xl p-4 sm:p-7">
          {/* README Card Header */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/25 pb-4">
            <div className="glass-text-shadow font-mono text-xs text-white/80">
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
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/45 bg-gradient-to-r from-[#ff6b1a] to-[#c92a2a] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white shadow-md transition-all hover:scale-[1.03] hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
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
                className="glass-tile inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-white transition-all hover:bg-white/20"
              >
                {isDark ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#ffb347]" />
                    <span>Light Glass</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-white" />
                    <span>Dark Glass</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsCustomizeOpen(true)}
                className="glass-tile inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-white transition-all hover:bg-white/20"
              >
                <Pencil className="h-3 w-3" />
                <span>Customize</span>
              </button>

              <button
                type="button"
                onClick={() => setIsExportOpen(true)}
                className="glass-tile inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-white transition-all hover:border-white/50 hover:bg-white/20"
              >
                <Download className="h-3 w-3 text-[#ffd18a]" />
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
