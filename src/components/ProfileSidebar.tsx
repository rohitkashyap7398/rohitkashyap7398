import React, { useState } from 'react';
import { Link2, MapPin, Users } from 'lucide-react';
import { ProfileData } from '../data/profileData';

interface ProfileSidebarProps {
  profile: ProfileData;
  onEditProfile: () => void;
}

export const ProfileSidebar: React.FC<ProfileSidebarProps> = ({ profile, onEditProfile }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <aside className="w-full shrink-0 lg:w-[280px]">
      <div className="flex flex-row items-center gap-5 lg:flex-col lg:items-start lg:gap-4">
        {/* Circular GitHub Avatar */}
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#d0d7de] bg-[#161b22] dark:border-[#30363d] lg:h-[260px] lg:w-[260px]">
          {!imgError ? (
            <img
              src={profile.avatarUrl}
              alt={`${profile.name} profile portrait`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2a090d] to-[#0d1117] font-mono text-3xl font-bold text-[#ff4757]">
              {profile.name.slice(0, 2).toUpperCase()}
            </div>
          )}
        </div>

        {/* Name & Handle */}
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight text-[#1f2328] dark:text-[#f0f6fc]">
            {profile.name}
          </h1>
          <p className="font-mono text-base font-normal text-[#57606a] dark:text-[#8b949e]">
            {profile.handle}
          </p>
        </div>
      </div>

      {/* Edit Profile Button */}
      <button
        type="button"
        onClick={onEditProfile}
        className="mt-4 w-full rounded-lg border border-[#d0d7de] bg-[#f6f8fa] px-4 py-1.5 text-center text-[13px] font-medium text-[#1f2328] transition-colors hover:border-[#8c959f] hover:bg-[#eaeef2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff3347] dark:border-[#30363d] dark:bg-[#21262d] dark:text-[#e6edf3] dark:hover:border-[#8b949e] dark:hover:bg-[#30363d]"
      >
        Edit profile
      </button>

      {/* Bio */}
      <p className="mt-4 text-sm leading-relaxed text-[#1f2328] dark:text-[#e6edf3]">
        {profile.bio}
      </p>

      {/* Followers / Following */}
      <div className="mt-4 flex items-center gap-1.5 text-xs text-[#57606a] dark:text-[#8b949e]">
        <Users className="h-3.5 w-3.5 shrink-0" />
        <span>
          <strong className="font-semibold tabular-nums text-[#1f2328] dark:text-[#e6edf3]">
            {profile.followers}
          </strong>{' '}
          followers
        </span>
        <span aria-hidden="true">·</span>
        <span>
          <strong className="font-semibold tabular-nums text-[#1f2328] dark:text-[#e6edf3]">
            {profile.following}
          </strong>{' '}
          following
        </span>
      </div>

      {/* Location & Website */}
      <div className="mt-4 space-y-2 border-t border-[#d0d7de] pt-4 text-xs text-[#1f2328] dark:border-[#21262d] dark:text-[#e6edf3]">
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#57606a] dark:text-[#8b949e]" />
          <span>{profile.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Link2 className="h-3.5 w-3.5 shrink-0 text-[#57606a] dark:text-[#8b949e]" />
          <a
            href={
              profile.website.startsWith('http')
                ? profile.website
                : `https://${profile.website}`
            }
            target="_blank"
            rel="noopener noreferrer"
            className="truncate hover:text-[#cf222e] hover:underline dark:hover:text-[#ff4757]"
          >
            {profile.website}
          </a>
        </div>
      </div>
    </aside>
  );
};
