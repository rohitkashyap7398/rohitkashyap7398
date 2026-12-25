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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-modal max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl p-6 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/20 pb-4">
          <div>
            <h2
              id="customize-modal-title"
              className="text-base font-bold text-white"
            >
              Customize GitHub Squares Profile
            </h2>
            <p className="mt-0.5 text-xs text-white/75">
              Update text or upload any portrait photo to regenerate the contribution-square mosaic.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close customize modal"
            onClick={onClose}
            className="rounded-full p-1.5 text-white/75 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/90">
                Display Name
              </label>
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="glass-tile w-full rounded-xl px-3 py-2 text-sm text-white placeholder-white/50 focus:border-white/70 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/90">
                Pixel Banner Word
              </label>
              <input
                type="text"
                maxLength={10}
                value={draft.bannerName}
                onChange={(e) => setDraft({ ...draft, bannerName: e.target.value.toUpperCase() })}
                className="glass-tile w-full rounded-xl px-3 py-2 font-mono text-sm uppercase text-white focus:border-white/70 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/90">
                GitHub Handle
              </label>
              <input
                type="text"
                value={draft.handle}
                onChange={(e) => setDraft({ ...draft, handle: e.target.value })}
                className="glass-tile w-full rounded-xl px-3 py-2 font-mono text-sm text-white focus:border-white/70 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-white/90">
                Location
              </label>
              <input
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                className="glass-tile w-full rounded-xl px-3 py-2 text-sm text-white focus:border-white/70 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/90">
              Sidebar Bio
            </label>
            <textarea
              rows={2}
              value={draft.bio}
              onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              className="glass-tile w-full rounded-xl px-3 py-2 text-sm text-white focus:border-white/70 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/90">
              Banner Subtitle Line 1
            </label>
            <input
              type="text"
              value={draft.subtitleLine1}
              onChange={(e) => setDraft({ ...draft, subtitleLine1: e.target.value })}
              className="glass-tile w-full rounded-xl px-3 py-2 text-sm text-white focus:border-white/70 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/90">
              Portrait Photo (Auto-Pixelized to Red Squares)
            </label>
            <label className="glass-tile flex cursor-pointer items-center justify-center gap-2 rounded-xl border-dashed px-4 py-3 text-xs font-medium text-white/85 transition-colors hover:border-white/70 hover:text-white">
              <Upload className="h-4 w-4" />
              <span>Upload portrait image</span>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="glass-tile inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-white/85 transition-colors hover:bg-white/20 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Defaults
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-4 py-2 text-xs font-medium text-white/80 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-full border border-emerald-200/45 bg-gradient-to-r from-[#22b368] to-[#0b6e41] px-4 py-2 text-xs font-semibold text-white shadow-[0_6px_20px_rgba(34,197,94,0.28)] transition-all hover:brightness-110"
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
