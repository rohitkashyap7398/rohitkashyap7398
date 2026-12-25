import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink, X } from 'lucide-react';
import { ProfileData } from '../data/profileData';
import {
  generateAboutTimelineSvg,
  generateFooterSvg,
  generateHeroSvg,
  generateProjectsSvg,
  generateReadmeMarkdown,
  generateRobotSvg,
  generateStatsLanguagesSvg,
  generateStreakSvg,
  generateTechStackSvg,
  samplePortraitMatrix,
} from '../utils/githubExport';

interface ExportGitHubModalProps {
  profile: ProfileData;
  isDark: boolean;
  onClose: () => void;
}

type AssetKey =
  | 'hero'
  | 'about'
  | 'stack'
  | 'stats'
  | 'streak'
  | 'projects'
  | 'footer'
  | 'robot';

const ASSET_FILES: { key: AssetKey; filename: string; label: string }[] = [
  { key: 'hero', filename: 'hero-banner.svg', label: 'Hero Portrait + ROHIT Banner' },
  { key: 'about', filename: 'about-timeline.svg', label: '360° Winding Experience Timeline' },
  { key: 'stack', filename: 'tech-stack.svg', label: '14-Icon Tech Stack Grid' },
  { key: 'stats', filename: 'stats-languages.svg', label: 'Stats Bars & Language Matrix' },
  { key: 'streak', filename: 'streak-heatmap.svg', label: 'DSA & Contribution Streak' },
  { key: 'projects', filename: 'projects.svg', label: 'Key Projects (8 Cards)' },
  { key: 'footer', filename: 'footer.svg', label: 'Socials & Typing Terminal' },
  { key: 'robot', filename: 'rk-robot.svg', label: 'Animated RK · AI Robot' },
];

export const ExportGitHubModal: React.FC<ExportGitHubModalProps> = ({
  profile,
  isDark,
  onClose,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloading, setDownloading] = useState<string | null>(null);
  const [downloadedKey, setDownloadedKey] = useState<string | null>(null);

  const readmeText = generateReadmeMarkdown(profile);
  const repoUrl = `https://github.com/${profile.handle}/${profile.handle}`;
  const uploadAssetsUrl = `${repoUrl}/upload/main`;
  const createReadmeUrl = `${repoUrl}/new/main?filename=README.md`;

  const buildSvgContent = async (type: AssetKey): Promise<string> => {
    switch (type) {
      case 'hero': {
        const matrix = await samplePortraitMatrix(profile.avatarUrl, 24);
        return generateHeroSvg(profile, matrix, isDark);
      }
      case 'about':
        return generateAboutTimelineSvg(profile, isDark);
      case 'stack':
        return generateTechStackSvg(profile, isDark);
      case 'stats':
        return generateStatsLanguagesSvg(profile, isDark);
      case 'streak':
        return generateStreakSvg(profile, isDark);
      case 'projects':
        return generateProjectsSvg(profile, isDark);
      case 'footer':
        return generateFooterSvg(profile, isDark);
      case 'robot':
      default:
        return generateRobotSvg();
    }
  };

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

  const handleDownloadSvg = async (type: AssetKey, filename: string) => {
    setDownloading(type);
    try {
      const content = await buildSvgContent(type);
      triggerDownload(filename, content);
      setDownloadedKey(type);
      window.setTimeout(() => setDownloadedKey(null), 2000);
    } finally {
      setDownloading(null);
    }
  };

  const handleCopySvg = async (type: AssetKey) => {
    setDownloading(type);
    try {
      const content = await buildSvgContent(type);
      await navigator.clipboard.writeText(content);
      setCopiedKey(type);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadReadme = () => {
    triggerDownload('README.md', readmeText, 'text/markdown;charset=utf-8');
    setDownloadedKey('readme');
    window.setTimeout(() => setDownloadedKey(null), 2000);
  };

  const handleCopyMarkdown = async () => {
    try {
      await navigator.clipboard.writeText(readmeText);
      setCopiedKey('readme');
      window.setTimeout(() => setCopiedKey(null), 2000);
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
              All 8 continuously animated SVG files are saved inside{' '}
              <code className="font-mono text-[#1f2328] dark:text-[#e6edf3]">assets/</code> and{' '}
              <code className="font-mono text-[#1f2328] dark:text-[#e6edf3]">README.md</code> is in
              the project root. You can also download or copy each file code right here.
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
                Step 1 · Add all 8 Animated SVGs inside assets/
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
              If your browser blocks downloads inside the preview, click{' '}
              <strong>Copy Code</strong> and use <strong>Create on GitHub</strong> to paste directly into{' '}
              <code className="rounded bg-black/10 px-1.5 py-0.5 font-mono dark:bg-white/10">
                assets/
              </code>
              .
            </p>

            <div className="mt-3 space-y-2">
              {ASSET_FILES.map((asset) => {
                const createAssetUrl = `${repoUrl}/new/main?filename=${encodeURIComponent(
                  `assets/${asset.filename}`
                )}`;
                return (
                  <div
                    key={asset.key}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#d0d7de] bg-white px-3 py-2 dark:border-[#21262d] dark:bg-[#0d1117]"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] font-semibold text-[#1f2328] dark:text-[#e6edf3]">
                        assets/{asset.filename}
                      </div>
                      <div className="text-[11px] text-[#57606a] dark:text-[#8b949e]">
                        {asset.label}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDownloadSvg(asset.key, asset.filename)}
                        disabled={downloading === asset.key}
                        className="inline-flex items-center gap-1 rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1f2328] transition-colors hover:border-[#cf222e] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#ff3347]"
                      >
                        {downloadedKey === asset.key ? (
                          <>
                            <Check className="h-3 w-3 text-[#cf222e] dark:text-[#ff4757]" />
                            Saved
                          </>
                        ) : (
                          <>
                            <Download className="h-3 w-3 text-[#cf222e] dark:text-[#ff4757]" />
                            Download
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopySvg(asset.key)}
                        disabled={downloading === asset.key}
                        className="inline-flex items-center gap-1 rounded-md border border-[#d0d7de] bg-[#f6f8fa] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1f2328] transition-colors hover:border-[#cf222e] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:hover:border-[#ff3347]"
                      >
                        {copiedKey === asset.key ? (
                          <>
                            <Check className="h-3 w-3 text-[#cf222e] dark:text-[#ff4757]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy Code
                          </>
                        )}
                      </button>

                      <a
                        href={createAssetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-[#cf222e] px-2.5 py-1 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#a61624] dark:bg-[#ff3347] dark:hover:bg-[#dc1e30]"
                      >
                        GitHub
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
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
                  {downloadedKey === 'readme' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#cf222e] dark:text-[#ff4757]" />
                      Saved
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#cf222e] px-3 py-1.5 font-mono text-[11px] font-semibold text-white transition-colors hover:bg-[#a61624] dark:bg-[#ff3347] dark:hover:bg-[#dc1e30]"
                >
                  {copiedKey === 'readme' ? (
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
