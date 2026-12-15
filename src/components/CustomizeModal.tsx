import React, { useState } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { DEFAULT_PROFILE, ProfileData } from '../data/profileData';

interface CustomizeModalProps {
  profile: ProfileData;
  onSave: (updated: ProfileData) => void;
  onClose: () => void;
}

export const CustomizeModal: React.FC<CustomizeModalProps> = ({
  profile,
  onSave,
  onClose,
}) => {
  const [draft, setDraft] = useState<ProfileData>(profile);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, avatarUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  const handleReset = () => {
    setDraft(DEFAULT_PROFILE);
    onSave(DEFAULT_PROFILE);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#d0d7de] bg-white p-6 shadow-2xl dark:border-[#30363d] dark:bg-[#0d1117]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#d0d7de] pb-4 dark:border-[#21262d]">
          <div>
            <h2
              id="customize-modal-title"
              className="text-base font-bold text-[#1f2328] dark:text-[#f0f6fc]"
            >
              Customize GitHub Squares Profile
            </h2>
            <p className="mt-0.5 text-xs text-[#57606a] dark:text-[#8b949e]">
              Update text or upload any portrait photo to regenerate the contribution-square mosaic.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close customize modal"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#57606a] transition-colors hover:bg-[#eaeef2] dark:text-[#8b949e] dark:hover:bg-[#21262d]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#1f2328] dark:text-[#e6edf3]">
                Display Name
              </label>
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-sm text-[#1f2328] focus:border-[#cf222e] focus:outline-none dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:focus:border-[#ff3347]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#1f2328] dark:text-[#e6edf3]">
                Pixel Banner Word
              </label>
              <input
                type="text"
                maxLength={10}
                value={draft.bannerName}
                onChange={(e) => setDraft({ ...draft, bannerName: e.target.value.toUpperCase() })}
                className="w-full rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 font-mono text-sm uppercase text-[#1f2328] focus:border-[#cf222e] focus:outline-none dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:focus:border-[#ff3347]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#1f2328] dark:text-[#e6edf3]">
                GitHub Handle
              </label>
              <input
                type="text"
                value={draft.handle}
                onChange={(e) => setDraft({ ...draft, handle: e.target.value })}
                className="w-full rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 font-mono text-sm text-[#1f2328] focus:border-[#cf222e] focus:outline-none dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:focus:border-[#ff3347]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#1f2328] dark:text-[#e6edf3]">
                Location
              </label>
              <input
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                className="w-full rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-sm text-[#1f2328] focus:border-[#cf222e] focus:outline-none dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:focus:border-[#ff3347]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#1f2328] dark:text-[#e6edf3]">
              Sidebar Bio
            </label>
            <textarea
              rows={2}
              value={draft.bio}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              className="w-full rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-sm text-[#1f2328] focus:border-[#cf222e] focus:outline-none dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:focus:border-[#ff3347]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#1f2328] dark:text-[#e6edf3]">
              Banner Subtitle Line 1
            </label>
            <input
              type="text"
              value={draft.subtitleLine1}
              onChange={(e) => setDraft({ ...draft, subtitleLine1: e.target.value })}
              className="w-full rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-3 py-2 text-sm text-[#1f2328] focus:border-[#cf222e] focus:outline-none dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#e6edf3] dark:focus:border-[#ff3347]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#1f2328] dark:text-[#e6edf3]">
              Portrait Photo (Auto-Pixelized to Red Squares)
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#d0d7de] bg-[#f6f8fa] px-4 py-3 text-xs font-medium text-[#57606a] transition-colors hover:border-[#cf222e] hover:text-[#1f2328] dark:border-[#30363d] dark:bg-[#161b22] dark:text-[#8b949e] dark:hover:border-[#ff3347] dark:hover:text-white">
              <Upload className="h-4 w-4" />
              <span>Upload portrait image</span>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d0d7de] pt-4 dark:border-[#21262d]">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d0d7de] px-3 py-2 text-xs font-medium text-[#57606a] transition-colors hover:bg-[#eaeef2] hover:text-[#1f2328] dark:border-[#30363d] dark:text-[#8b949e] dark:hover:bg-[#21262d] dark:hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg px-4 py-2 text-xs font-medium text-[#57606a] hover:text-[#1f2328] dark:text-[#8b949e] dark:hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#cf222e] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#a61624] dark:bg-[#ff3347] dark:hover:bg-[#dc1e30]"
              >
                Apply Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
