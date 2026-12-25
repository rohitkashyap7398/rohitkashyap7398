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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-modal max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/20 pb-4">
          <div>
            <h2
              id="export-modal-title"
              className="text-base font-bold text-white"
            >
              Add to Your GitHub Profile README
            </h2>
            <p className="mt-1 text-xs text-white/75">
              All 8 continuously animated glass SVG files are saved inside{' '}
              <code className="font-mono text-white">assets/</code> and{' '}
              <code className="font-mono text-white">README.md</code> is in
              the project root. You can also download or copy each file code right here.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close export modal"
            onClick={onClose}
            className="rounded-full p-1.5 text-white/75 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-xs text-white">
          <div className="glass-tile rounded-xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono font-semibold text-[#a7f3d0]">
                Step 1 · Add all 8 Animated SVGs inside assets/
              </span>
              <a
                href={uploadAssetsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-white/80 hover:text-white hover:underline"
              >
                Open Upload Page
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="mt-1 text-white/75">
              If your browser blocks downloads inside the preview, click{' '}
              <strong className="text-white">Copy Code</strong> and use{' '}
              <strong className="text-white">Create on GitHub</strong> to paste directly into{' '}
              <code className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-white">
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
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/[0.08] px-3 py-2"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] font-semibold text-white">
                        assets/{asset.filename}
                      </div>
                      <div className="text-[11px] text-white/70">
                        {asset.label}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleDownloadSvg(asset.key, asset.filename)}
                        disabled={downloading === asset.key}
                        className="glass-tile inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium text-white transition-all hover:bg-white/20"
                      >
                        {downloadedKey === asset.key ? (
                          <>
                            <Check className="h-3 w-3 text-[#a7f3d0]" />
                            Saved
                          </>
                        ) : (
                          <>
                            <Download className="h-3 w-3 text-[#a7f3d0]" />
                            Download
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopySvg(asset.key)}
                        disabled={downloading === asset.key}
                        className="glass-tile inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium text-white transition-all hover:bg-emerald-200/15"
                      >
                        {copiedKey === asset.key ? (
                          <>
                            <Check className="h-3 w-3 text-[#a7f3d0]" />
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
                        className="inline-flex items-center gap-1 rounded-full border border-emerald-200/45 bg-gradient-to-r from-[#22b368] to-[#0b6e41] px-2.5 py-1 font-mono text-[11px] font-semibold text-white transition-all hover:brightness-110"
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

          <div className="glass-tile rounded-xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono font-semibold text-[#a7f3d0]">
                Step 2 · Create README.md &amp; Commit
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadReadme}
                  className="glass-tile inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-white transition-all hover:bg-emerald-200/15"
                >
                  {downloadedKey === 'readme' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#a7f3d0]" />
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/45 bg-gradient-to-r from-[#22b368] to-[#0b6e41] px-3 py-1.5 font-mono text-[11px] font-semibold text-white transition-all hover:brightness-110"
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

            <pre className="mt-3 max-h-48 overflow-auto rounded-xl border border-emerald-200/20 bg-black/25 p-3 font-mono text-[11px] leading-relaxed text-emerald-50/85">
              {readmeText}
            </pre>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-200/20 pt-4 text-xs text-emerald-100/75">
          <span>GitHub profile shows README.md automatically once committed to main.</span>
          <a
            href={createReadmeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono font-semibold text-[#a7f3d0] hover:underline"
          >
            Create README.md on GitHub
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
