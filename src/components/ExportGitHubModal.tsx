import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink, X } from 'lucide-react';
import { ProfileData } from '../data/profileData';
import {
  generateHeroSvg,
  generateReadmeMarkdown,
  generateRobotSvg,
  generateStreakSvg,
  samplePortraitMatrix,
} from '../utils/githubExport';

interface ExportGitHubModalProps {
  profile: ProfileData;
  isDark: boolean;
  onClose: () => void;
}

export const ExportGitHubModal: React.FC<ExportGitHubModalProps> = ({
  profile,
  isDark,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState<string | null>(null);

  const readmeText = generateReadmeMarkdown(profile);

  const triggerDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadSvg = async (type: 'hero' | 'streak' | 'robot') => {
    setDownloading(type);
    try {
      if (type === 'hero') {
        const matrix = await samplePortraitMatrix(profile.avatarUrl, 24);
        triggerDownload('hero-banner.svg', generateHeroSvg(profile, matrix, isDark));
      } else if (type === 'streak') {
        triggerDownload('streak-heatmap.svg', generateStreakSvg(profile, isDark));
      } else {
        triggerDownload('rk-robot.svg', generateRobotSvg());
      }
    } finally {
      setDownloading(null);
    }
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(readmeText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard blocked
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#d0d7de] bg-white p-6 shadow-2xl dark:border-[#30363d] dark:bg-[#0d1117]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#d0d7de] pb-4 dark:border-[#21262d]">
          <div>
            <h2
              id="export-modal-title"
              className="text-base font-bold text-[#1f2328] dark:text-[#f0f6fc]"
            >
              Add to Your GitHub Profile README
            </h2>
            <p className="mt-1 text-xs text-[#57606a] dark:text-[#8b949e]">
              GitHub README allows animated SVGs (not React JS). Download the 3 animated SVGs below and paste the Markdown into your special profile repo.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close export modal"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#57606a] transition-colors hover:bg-[#eaeef2] dark:text-[#8b949e] dark:hover:bg-[#21262d]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 3 Clear Steps */}
        <div className="mt-5 space-y-4 text-xs text-[#1f2328] dark:text-[#e6edf3]">
          <div className="rounded-lg border border-[#d0d7de] bg-[#f6f8fa] p-4 dark:border-[#21262d] dark:bg-[#080b10]">
            <div className="font-mono font-semibold text-[#cf222e] dark:text-[#ff4757]">
              Step 1 · Create your GitHub Profile Repo
            </div>
            <p className="mt-1 text-[#57606a] dark:text-[#9ea7b3]">
              On GitHub, create a <strong>Public</strong> repository named exactly{' '}
              <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono dark:bg-white/10">
                {profile.handle}/{profile.handle}
              </code>{' '}
              and check <strong>Add a README file</strong>.
            </p>
          </div>

          <div className="rounded-lg border border-[#d0d7de] bg-[#f6f8fa] p-4 dark:border-[#21262d] dark:bg-[#080b10]">
            <div className="font-mono font-semibold text-[#cf222e] dark:text-[#ff4757]">
              Step 2 · Download Animated SVGs &amp; Upload to /assets/ folder
            </div>
            <p className="mt-1 text-[#57606a] dark:text-[#9ea7b3]">
              Download these 3 self-contained animated SVGs and upload them inside an{' '}
              <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono dark:bg-white/10">
                assets/
              </code>{' '}
              folder in that repo:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleDownloadSvg('hero')}
                disabled={downloading === 'hero'}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d0d7de] bg-white px-3 py-2 font-mono text-[11px] font-medium text-[#1f2328] transition-colors hover:border-[#cf222e] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#ff3347]"
              >
                <Download className="h-3.5 w-3.5 text-[#cf222e] dark:text-[#ff4757]" />
                hero-banner.svg
              </button>

              <button
                type="button"
                onClick={() => handleDownloadSvg('streak')}
                disabled={downloading === 'streak'}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d0d7de] bg-white px-3 py-2 font-mono text-[11px] font-medium text-[#1f2328] transition-colors hover:border-[#cf222e] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#ff3347]"
              >
                <Download className="h-3.5 w-3.5 text-[#cf222e] dark:text-[#ff4757]" />
                streak-heatmap.svg
              </button>

              <button
                type="button"
                onClick={() => handleDownloadSvg('robot')}
                disabled={downloading === 'robot'}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d0d7de] bg-white px-3 py-2 font-mono text-[11px] font-medium text-[#1f2328] transition-colors hover:border-[#cf222e] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#ff3347]"
              >
                <Download className="h-3.5 w-3.5 text-[#cf222e] dark:text-[#ff4757]" />
                rk-robot.svg
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-[#d0d7de] bg-[#f6f8fa] p-4 dark:border-[#21262d] dark:bg-[#080b10]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono font-semibold text-[#cf222e] dark:text-[#ff4757]">
                Step 3 · Paste into README.md &amp; Commit
              </span>
              <button
                type="button"
                onClick={handleCopyMarkdown}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#cf222e] px-3 py-1.5 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#a61624] dark:bg-[#ff3347] dark:hover:bg-[#dc1e30]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy README.md
                  </>
                )}
              </button>
            </div>

            <pre className="mt-3 max-h-48 overflow-auto rounded-lg border border-[#d0d7de] bg-white p-3 font-mono text-[11px] leading-relaxed text-[#1f2328] dark:border-[#21262d] dark:bg-[#0d1117] dark:text-[#9ea7b3]">
              {readmeText}
            </pre>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#d0d7de] pt-4 text-xs text-[#57606a] dark:border-[#21262d] dark:text-[#8b949e]">
          <span>Want full interactive hover &amp; modals? Host this app on Vercel/Netlify and link it in your README.</span>
          <a
            href={`https://github.com/new?name=${encodeURIComponent(profile.handle)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono font-semibold text-[#cf222e] hover:underline dark:text-[#ff4757]"
          >
            Create GitHub Repo
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
