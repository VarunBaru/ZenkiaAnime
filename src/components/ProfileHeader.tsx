import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Edit2, Heart, Globe, Lock, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { usePreferences } from "@/lib/preferences";

export function ProfileHeader({
  profile,
  onEdit,
}: {
  profile: {
    id: string;
    username: string | null;
    avatar_url: string | null;
    banner_url: string | null;
    bio: string | null;
    is_public: boolean;
    created_at: string;
  } | null;
  onEdit: () => void;
}) {
  const { user } = useAuth();
  const { theme } = usePreferences();
  const [copied, setCopied] = useState(false);
  const username = profile?.username || user?.user_metadata?.["display_name"] || "Anime Fan";
  const avatarUrl = profile?.avatar_url || user?.user_metadata?.["avatar_url"] || null;
  const bannerUrl = profile?.banner_url || null;
  const bio = profile?.bio || null;
  const isPublic = profile?.is_public ?? false;
  const joinDate = profile?.created_at
    ? new Date(profile.created_at).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  const copyLink = () => {
    const url = `${window.location.origin}/profile/${profile?.id}`;
    void navigator.clipboard
      .writeText(url)
      .then(() => {
        setCopied(true);
        toast.success("Profile link copied");
      })
      .catch(() => toast.error("Could not copy link"));
    setTimeout(() => setCopied(false), 2000);
  };

  // Break out of theme <main> horizontal & top padding so banner reaches every edge
  const breakoutClass =
    theme === "netflix"
      ? "-mx-3 -mt-4 sm:-mx-8 lg:-mx-10"
      : theme === "shonen-jump"
        ? "relative left-1/2 w-screen -translate-x-1/2 -mt-4"
        : "";

  return (
    <header className={`${breakoutClass} relative grid overflow-hidden border-b border-border/60 bg-gradient-to-br from-accent/45 via-purple-600/30 to-indigo-900/40`}>
      {/* Full-width edge-to-edge banner layer */}
      <div className="col-start-1 row-start-1 relative w-full overflow-hidden">
        {bannerUrl ? (
          <img
            src={bannerUrl}
            alt={`${username}'s profile banner`}
            className="block h-auto max-h-[78vh] min-h-[280px] w-full object-cover object-center sm:min-h-[360px] lg:min-h-[420px]"
          />
        ) : (
          <div className="min-h-[280px] w-full sm:min-h-[360px] lg:min-h-[420px]" />
        )}
        {/* Smooth gradient scrim so overlapping profile info stays readable */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/60 via-40% to-black/20" />
      </div>

      {/* Top-right Edit Profile trigger */}
      <div className="col-start-1 row-start-1 self-start justify-self-end z-20 p-3 sm:p-5">
        <button
          type="button"
          onClick={onEdit}
          className="ink-panel-sm ink-press inline-flex items-center gap-1.5 bg-card/90 px-3.5 py-2 font-mono text-[10px] font-bold tracking-widest uppercase backdrop-blur-md"
        >
          <Edit2 className="size-3.5" /> Edit profile
        </button>
      </div>

      {/* Overlapping profile identity & actions anchored to bottom of banner */}
      <div className="col-start-1 row-start-1 self-end relative z-10 mx-auto w-full max-w-[1100px] px-4 pt-20 pb-5 sm:px-6 sm:pb-7">
        <div className="flex flex-wrap items-end gap-4">
          <div className="size-20 shrink-0 overflow-hidden rounded-xl border-4 border-background bg-muted shadow-2xl sm:size-28">
            {avatarUrl ? (
              <img src={avatarUrl} alt={username} className="size-full object-cover" />
            ) : (
              <div className="grid size-full place-items-center font-display text-3xl">
                {username[0]?.toUpperCase() ?? "?"}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1 pb-0.5">
            <h1 className="truncate font-display text-2xl drop-shadow-sm sm:text-3xl lg:text-4xl">
              {username}
            </h1>
            <p className="mt-1 font-mono text-[10px] tracking-widest text-foreground/75 uppercase">
              ID: {profile?.id.slice(0, 8)}…
              {joinDate ? ` · Joined ${joinDate}` : ""}
            </p>
          </div>
        </div>

        {bio && (
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/85 drop-shadow-sm">
            {bio}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span
            className={`inline-flex items-center gap-1.5 border-2 bg-background/60 px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-widest uppercase backdrop-blur-md ${
              isPublic ? "border-emerald-500/60 text-emerald-400" : "border-border text-muted-foreground"
            }`}
          >
            {isPublic ? <Globe className="size-3" /> : <Lock className="size-3" />}
            {isPublic ? "Public" : "Private"}
          </span>
          <button
            type="button"
            onClick={copyLink}
            className="ink-panel-sm ink-press inline-flex items-center gap-1.5 bg-card/90 px-3 py-1.5 font-mono text-[10px] font-bold tracking-widest uppercase backdrop-blur-md"
          >
            {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
            Copy profile link
          </button>
          <Link
            to="/profile"
            hash="my-anime-library"
            className="ink-panel-sm ink-press bg-accent px-4 py-1.5 font-mono text-[10px] font-bold tracking-widest text-accent-foreground uppercase"
          >
            <Heart className="mr-1 inline size-3" /> My library
          </Link>
        </div>
      </div>
    </header>
  );
}