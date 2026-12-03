import { Link } from "@tanstack/react-router";
import { ChevronRight, Star } from "lucide-react";
import { type Anime, posterOf } from "@/lib/jikan";

interface LiquidGlassRailProps {
  title: string;
  items: Anime[];
  subtitle?: string;
  to?: string;
  search?: Record<string, unknown>;
}

export function LiquidGlassRail({
  title,
  items,
  subtitle,
  to = "/browse",
  search = { order: "popularity", page: 1 },
}: LiquidGlassRailProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="space-y-4">
      {/* Rail Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-white liquid-glass-text-shadow">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-white/80 font-medium mt-0.5 liquid-glass-text-shadow">{subtitle}</p>
          )}
        </div>

        <Link
          to={to}
          search={search}
          className="liquid-glass-surface liquid-glass-surface-interactive group flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold text-white liquid-glass-text-shadow"
        >
          <span>See all</span>
          <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Grid of Fluid Glass Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
        {items.slice(0, 6).map((anime) => {
          const coverUrl = posterOf(anime);

          return (
            <Link
              key={anime.mal_id}
              to="/anime/$animeId"
              params={{ animeId: String(anime.mal_id) }}
              className="liquid-glass-surface liquid-glass-surface-interactive group relative flex flex-col overflow-hidden rounded-[2rem] p-2.5"
            >
              {/* Cover Art */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.45rem] bg-slate-900/40 shadow-inner">
                <img
                  src={coverUrl || ""}
                  alt={anime.title}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Score Pill */}
                {anime.score && (
                  <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full border border-white/40 bg-black/35 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] backdrop-blur-xl">
                    <Star className="size-2.5 fill-amber-300 text-amber-400" />
                    <span>{anime.score.toFixed(1)}</span>
                  </div>
                )}
              </div>

              {/* Title & Info */}
              <div className="mt-2.5 flex-1 px-1.5 pb-1">
                <h3 className="line-clamp-1 text-xs sm:text-sm font-bold text-white group-hover:text-amber-200 transition-colors leading-snug liquid-glass-text-shadow">
                  {anime.title_english || anime.title}
                </h3>
                <div className="mt-1 flex items-center justify-between text-[11px] font-medium text-white/75 liquid-glass-text-shadow">
                  <span className="truncate max-w-[85px]">
                    {anime.genres?.[0]?.name ?? "Anime"}
                  </span>
                  <span>{anime.episodes ? `${anime.episodes} eps` : "Ongoing"}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
