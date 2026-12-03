import { useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Info, Play, Sparkles, Star } from "lucide-react";
import { type Anime, posterOf } from "@/lib/jikan";

interface LiquidGlassHeroProps {
  featuredList: Anime[];
}

export function LiquidGlassHero({ featuredList }: LiquidGlassHeroProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (featuredList.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % featuredList.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [featuredList.length]);

  if (!featuredList || featuredList.length === 0) return null;

  const current = featuredList[index] ?? featuredList[0];
  if (!current) return null;

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + featuredList.length) % featuredList.length);
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % featuredList.length);
  };

  const backgroundUrl = posterOf(current, true);
  const title = current.title_english || current.title;
  const genres = current.genres?.map((g: { name: string }) => g.name).slice(0, 3) || ["Action", "Adventure"];
  const score = current.score ? current.score.toFixed(1) : "9.2";

  const previewItems = featuredList
    .filter((_, i) => i !== index)
    .slice(0, 2);

  return (
    <section className="liquid-glass-surface relative overflow-hidden rounded-[2.5rem] p-6 sm:p-10">
      {/* Subtle refracted anime artwork tint blending into the liquid glass */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[2.5rem]">
        <img
          src={backgroundUrl || ""}
          alt={title}
          className="size-full object-cover object-top opacity-25 filter blur-2xl scale-110 transition-all duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/55 via-slate-950/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-white/10" />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Metadata, Title, Synopsis & Rounded Buttons */}
        <div className="lg:col-span-8 flex flex-col justify-center space-y-5 max-w-2xl">
          {/* Glass Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-white/40 bg-white/20 px-3.5 py-1 text-xs font-bold text-white shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.65)] backdrop-blur-xl liquid-glass-text-shadow">
              <Sparkles className="size-3.5 text-amber-300" />
              <span>SPOTLIGHT FEATURE</span>
            </span>

            <div className="flex items-center gap-1 rounded-full border border-white/35 bg-white/15 px-3 py-1 text-xs font-bold text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] backdrop-blur-xl liquid-glass-text-shadow">
              <Star className="size-3.5 fill-amber-300 text-amber-400" />
              <span>{score} RATING</span>
            </div>

            {current.episodes && (
              <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-semibold text-white/90 shadow-sm backdrop-blur-xl liquid-glass-text-shadow">
                {current.episodes} EPISODES
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.02] liquid-glass-text-shadow">
            {title}
          </h1>

          {/* Genre Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {genres.map((g: string) => (
              <span
                key={g}
                className="rounded-full border border-white/35 bg-white/15 px-3 py-0.5 text-xs font-semibold text-white/95 shadow-[inset_0_1px_1px_rgba(255,255,255,0.45)] backdrop-blur-xl"
              >
                {g}
              </span>
            ))}
            {current.year && (
              <span className="text-xs font-semibold text-white/80 liquid-glass-text-shadow">• {current.year}</span>
            )}
          </div>

          {/* Synopsis */}
          <p className="line-clamp-3 text-xs sm:text-sm leading-relaxed text-white/90 font-normal liquid-glass-text-shadow">
            {current.synopsis ??
              "Immerse yourself in this visually stunning animated masterpiece with crisp high-definition streaming and liquid clarity."}
          </p>

          {/* Rounded Glass Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/watch/$animeId/$episodeNumber"
              params={{ animeId: String(current.mal_id), episodeNumber: "1" }}
              className="flex items-center gap-2 rounded-full bg-white px-7 py-3 font-display text-xs sm:text-sm font-bold tracking-wide text-slate-950 shadow-[0_12px_30px_rgba(0,0,0,0.3),inset_0_1.5px_2px_#ffffff] transition-all hover:bg-white/90 hover:scale-105 active:scale-95"
            >
              <Play className="size-4 fill-slate-950" />
              <span>STREAM NOW</span>
            </Link>

            <Link
              to="/anime/$animeId"
              params={{ animeId: String(current.mal_id) }}
              className="liquid-glass-surface liquid-glass-surface-interactive flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-semibold text-white liquid-glass-text-shadow"
            >
              <Info className="size-4 text-white/90" />
              <span>DETAILS & EPISODES</span>
            </Link>

            {/* Slider Navigation */}
            <div className="ml-auto hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                className="flex size-9 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] backdrop-blur-xl transition-all hover:bg-white/30"
                aria-label="Previous Spotlight"
              >
                <ChevronLeft className="size-4" />
              </button>
              <span className="font-mono text-xs font-bold text-white/90 px-1.5 liquid-glass-text-shadow">
                {index + 1} / {featuredList.length}
              </span>
              <button
                type="button"
                onClick={nextSlide}
                className="flex size-9 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] backdrop-blur-xl transition-all hover:bg-white/30"
                aria-label="Next Spotlight"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Fluid Glass Capsule Preview Cards */}
        <div className="lg:col-span-4 hidden lg:flex flex-col gap-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-white/85 flex items-center gap-1.5 liquid-glass-text-shadow">
              <Sparkles className="size-3 text-amber-300" />
              UP NEXT IN LIQUID GLASS
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {previewItems.map((item) => {
              const cover = posterOf(item, true);
              return (
                <Link
                  key={item.mal_id}
                  to="/anime/$animeId"
                  params={{ animeId: String(item.mal_id) }}
                  className="liquid-glass-surface liquid-glass-surface-interactive group relative overflow-hidden rounded-[2rem] p-1.5 aspect-[3/4] flex flex-col"
                >
                  <div className="relative size-full overflow-hidden rounded-[1.5rem]">
                    <img
                      src={cover || ""}
                      alt={item.title}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5">
                      <p className="line-clamp-2 text-xs font-bold text-white group-hover:text-amber-200 transition-colors leading-snug liquid-glass-text-shadow">
                        {item.title}
                      </p>
                      <p className="text-[10px] font-semibold text-white/90 mt-0.5 liquid-glass-text-shadow">
                        ★ {item.score ?? "8.8"}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
