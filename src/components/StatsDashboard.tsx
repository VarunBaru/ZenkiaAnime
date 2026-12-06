import { useEffect, useState } from "react";
import { BookMarked, Clock, Film, Heart, Play, Star, TrendingUp } from "lucide-react";
import { PanelSkeleton } from "@/components/states";
import type { WatchlistRow, HistoryRow, FavoriteRow } from "@/lib/library";
import { profileStats } from "@/lib/library";

function StatCard({
  icon: Icon,
  label,
  value,
  accent = false,
  className = "",
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  accent?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`ink-panel-sm halftone flex items-center gap-3 p-3.5 sm:p-4 ${
        accent ? "border-accent/60" : ""
      } ${className}`}
    >
      <div
        className={`grid size-10 sm:size-11 shrink-0 place-items-center border-2 ${
          accent ? "border-accent bg-accent text-accent-foreground" : "border-border bg-card"
        }`}
      >
        {Icon}
      </div>
      <div className="min-w-0">
        <p className="truncate font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
          {label}
        </p>
        <p className="font-display text-lg sm:text-xl">{value}</p>
      </div>
    </div>
  );
}

export function StatsDashboard({
  watchlist,
  history,
  favorites,
  isPending,
}: {
  watchlist: WatchlistRow[];
  history: HistoryRow[];
  favorites: FavoriteRow[];
  isPending: boolean;
}) {
  const [display, setDisplay] = useState(profileStats([], [], []));

  useEffect(() => {
    const stats = profileStats(watchlist, history, favorites);
    setDisplay(stats);
  }, [watchlist, history, favorites]);

  if (isPending) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <PanelSkeleton key={i} className={`h-20 w-full ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`} />
        ))}
      </div>
    );
  }

  const watchHours = Math.floor(display.watchMinutes / 60);
  const watchMins = display.watchMinutes % 60;

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard icon={<BookMarked className="size-4" />} label="Anime watched" value={display.totalAnimes} />
        <StatCard icon={<Film className="size-4" />} label="Episodes" value={display.episodesWatched} />
        <StatCard icon={<Play className="size-4" />} label="Completed series" value={display.completedSeries} />
        <StatCard icon={<Heart className="size-4" />} label="Favorites" value={display.favoritesCount} accent />
        <StatCard
          icon={<Clock className="size-4" />}
          label="Watch time"
          value={`${watchHours}h ${watchMins}m`}
          className="col-span-2 sm:col-span-1"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard icon={<TrendingUp className="size-4" />} label="Watching" value={display.watchingSeries} />
        <StatCard icon={<Star className="size-4" />} label="Completed eps" value={display.completedEpisodes} />
        <StatCard icon={<BookMarked className="size-4" />} label="Plan to watch" value={display.plannedSeries} />
        <StatCard icon={<Film className="size-4" />} label="On hold" value={display.onHoldSeries} />
      </div>
    </div>
  );
}