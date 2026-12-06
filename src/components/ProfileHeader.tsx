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
    <header className={`${breakoutClass} border-b border-border/60 bg-card/40`}>
      {/* Full-width edge-to-edge banner showing the full image */}
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-accent/45 via-purple-600/30 to-indigo-900/40">
        {bannerUrl ? (
          <img
            src={bannerUrl}
            alt={`${username}'s profile banner`}
            className="block h-auto max-h-[75vh] min-h-[200px] w-full object-cover object-center sm:min-h-[280px]"
          />
        ) : (
          <div className="h-52 w-full sm:h-72 lg:h-80" />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/90 to-transparent" />
        <div className="absolute top-3 right-3 z-10 sm:top-5 sm:right-6">
          <button
            type="button"
            onClick={onEdit}
            className="ink-panel-sm ink-press inline-flex items-center gap-1.5 bg-card/90 px-3.5 py-2 font-mono text-[10px] font-bold tracking-widest uppercase backdrop-blur-md"
          >
            <Edit2 className="size-3.5" /> Edit profile
          </button>
        </div>
      </div>

      {/* Aligned profile identity & quick actions */}
      <div className="relative z-10 mx-auto -mt-10 max-w-[1100px] px-4 pb-6 sm:-mt-14 sm:px-6">
        <div className="flex flex-wrap items-end gap-4">
          <div className="size-24 shrink-0 overflow-hidden rounded-xl border-4 border-background bg-muted shadow-xl sm:size-28">
            {avatarUrl ? (
              <img src={avatarUrl} alt={username} className="size-full object-cover" />
            ) : (
              <div className="grid size-full place-items-center font-display text-3xl">
                {username[0]?.toUpperCase() ?? "?"}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1 pb-1">
            <h1 className="truncate font-display text-2xl sm:text-3xl lg:text-4xl">{username}</h1>
            <p className="mt-1 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
              ID: {profile?.id.slice(0, 8)}…
              {joinDate ? ` · Joined ${joinDate}` : ""}
            </p>
          </div>
        </div>

        {bio && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{bio}</p>}

        <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span
            className={`inline-flex items-center gap-1.5 border-2 px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-widest uppercase ${
              isPublic ? "border-emerald-500/60 text-emerald-400" : "border-border text-muted-foreground"
            }`}
          >
            {isPublic ? <Globe className="size-3" /> : <Lock className="size-3" />}
            {isPublic ? "Public" : "Private"}
          </span>
          <button
            type="button"
            onClick={copyLink}
            className="ink-panel-sm ink-press inline-flex items-center gap-1.5 bg-card px-3 py-1.5 font-mono text-[10px] font-bold tracking-widest uppercase"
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