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
  const repoUrl = `https://github.com/${profile.handle}/${profile.handle}`;
  const uploadAssetsUrl = `${repoUrl}/upload/main`;
  const createReadmeUrl = `${repoUrl}/new/main?filename=README.md`;

  const triggerDownload = (filename: string, content: string, mime = 'image/svg+xml;charset=utf-8') => {
    const blob = new Blob([content], { type: mime });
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

  const handleDownloadReadme = () => {
    triggerDownload('README.md', readmeText, 'text/markdown;charset=utf-8');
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
              Your profile repo{' '}
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono font-semibold text-[#cf222e] hover:underline dark:text-[#ff4757]"
              >
                {profile.handle}/{profile.handle}
              </a>{' '}
              needs a root <code className="font-mono">README.md</code> plus the 3 animated SVGs inside an{' '}
              <code className="font-mono">assets/</code> folder.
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

        <div className="mt-5 space-y-4 text-xs text-[#1f2328] dark:text-[#e6edf3]">
          <div className="rounded-lg border border-[#d0d7de] bg-[#f6f8fa] p-4 dark:border-[#21262d] dark:bg-[#080b10]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono font-semibold text-[#cf222e] dark:text-[#ff4757]">
                Step 1 · Download Animated SVGs &amp; Upload to assets/
              </span>
              <a
                href={uploadAssetsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#57606a] hover:text-[#cf222e] hover:underline dark:text-[#9ea7b3] dark:hover:text-[#ff4757]"
              >
                Open Upload Page
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="mt-1 text-[#57606a] dark:text-[#9ea7b3]">
              Download all 3 SVGs into a folder named{' '}
              <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono dark:bg-white/10">
                assets
              </code>{' '}
              on your computer, then drag that whole folder onto your repo&apos;s upload page and commit.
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono font-semibold text-[#cf222e] dark:text-[#ff4757]">
                Step 2 · Create README.md &amp; Commit
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadReadme}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#d0d7de] bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-[#1f2328] transition-colors hover:border-[#cf222e] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#ff3347]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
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
            </div>

            <pre className="mt-3 max-h-48 overflow-auto rounded-lg border border-[#d0d7de] bg-white p-3 font-mono text-[11px] leading-relaxed text-[#1f2328] dark:border-[#21262d] dark:bg-[#0d1117] dark:text-[#9ea7b3]">
              {readmeText}
            </pre>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#d0d7de] pt-4 text-xs text-[#57606a] dark:border-[#21262d] dark:text-[#8b949e]">
          <span>GitHub profile shows README.md automatically once committed to main.</span>
          <a
            href={createReadmeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono font-semibold text-[#cf222e] hover:underline dark:text-[#ff4757]"
          >
            Create README.md on GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
