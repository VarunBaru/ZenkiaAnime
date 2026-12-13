import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Info, Play } from "lucide-react";
import type { Anime } from "@/lib/jikan";
import { posterOf } from "@/lib/jikan";
import type { HistoryRow } from "@/lib/library";

const AUTO_ROTATE_MS = 6500;
const MAX_FEATURED = 5;

function getSlideMeta(anime: Anime) {
  const poster = posterOf(anime, true) || "";
  const title = anime.title_english || anime.title;
  const genres = (anime.genres || []).map((g) => g.name).slice(0, 3).join(" • ") || "Anime";
  const shortGenres = (anime.genres || []).map((g) => g.name).slice(0, 2).join(" • ") || "Anime";
  const year =
    anime.year || (anime.aired?.from ? new Date(anime.aired.from).getFullYear() : 2024);
  const epCount = anime.episodes ? `${anime.episodes} Episodes` : "1 Season";
  const matchPct = anime.score ? Math.min(99, Math.round(anime.score * 10) + 2) : 95;
  const typeLabel = anime.type === "Movie" ? "FILM" : "SERIES";
  return { poster, title, genres, shortGenres, year, epCount, matchPct, typeLabel };
}

export function NetflixHeroSection({
  featuredList,
}: {
  featuredList: Anime[];
  historyList?: HistoryRow[];
}) {
  const slides = useMemo(() => featuredList.slice(0, MAX_FEATURED), [featuredList]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const count = slides.length;
  const safeActive = count > 0 ? activeIndex % count : 0;

  useEffect(() => {
    if (count <= 1 || isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_ROTATE_MS);
    return () => clearInterval(interval);
  }, [count, isHovered]);

  if (count === 0) return null;

  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % count);

  const sideCount = Math.max(1, count - 1);
  const gapPx = 12;

  return (
    <section
      className="mb-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsHovered(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setIsHovered(false);
      }}
      aria-label="Featured Anime Carousel"
    >
      {/* Section Header & Manual Controls */}
      <div className="mb-3.5 flex items-center justify-between gap-3">
        <Link
          to="/browse"
          search={{ genre: "", type: "", order: "airing", page: 1 }}
          className="group flex items-center gap-1.5 text-base sm:text-lg font-bold text-white transition-colors hover:text-white/80"
        >
          <span>Featured Anime</span>
          <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5 text-white/60" />
        </Link>

        {count > 1 && (
          <div className="flex items-center gap-2">
            {/* Clickable Indicator Pills */}
            <div className="hidden sm:flex items-center gap-1.5 mr-1" role="tablist" aria-label="Select featured anime">
              {slides.map((item, idx) => {
                const isSelected = idx === safeActive;
                const itemTitle = item.title_english || item.title;
                return (
                  <button
                    key={item.mal_id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Show ${itemTitle}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isSelected
                        ? "w-6 bg-[#E50914] shadow-[0_0_10px_rgba(229,9,20,0.6)]"
                        : "w-2 bg-white/25 hover:bg-white/55"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous featured anime"
              className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:border-white/35 hover:bg-white/15 hover:text-white"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next featured anime"
              className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:border-white/35 hover:bg-white/15 hover:text-white"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>

      {/* Desktop / Tablet: Animated Expandable Carousel (Zero Layout Shift) */}
      <div className="relative hidden md:block h-[390px] lg:h-[440px] xl:h-[460px] w-full overflow-hidden">
        {slides.map((anime, idx) => {
          const slot = (idx - safeActive + count) % count;
          const isActive = slot === 0;
          const meta = getSlideMeta(anime);

          const heroPct = count === 1 ? 100 : 56;
          const sideTotalPct = 100 - heroPct;
          const sidePos = slot - 1;
          const totalGapPx = sideCount * gapPx;

          const cardStyle: React.CSSProperties =
            count === 1
              ? {
                  left: "0%",
                  width: "100%",
                  zIndex: 20,
                  opacity: 1,
                  transform: "scale(1)",
                }
              : isActive
                ? {
                    left: "0%",
                    width: `calc(${heroPct}% - ${gapPx}px)`,
                    zIndex: 20,
                    opacity: 1,
                    transform: "scale(1)",
                  }
                : {
                    left: `calc(${heroPct}% + ${sidePos} * ((${sideTotalPct}% - ${totalGapPx - gapPx}px) / ${sideCount} + ${gapPx}px))`,
                    width: `calc((${sideTotalPct}% - ${totalGapPx - gapPx}px) / ${sideCount})`,
                    zIndex: count - slot,
                    opacity: 0.94,
                    transform: "scale(0.985)",
                  };

          return (
            <div
              key={anime.mal_id}
              style={{
                ...cardStyle,
                transition:
                  "left 650ms cubic-bezier(0.22, 1, 0.36, 1), width 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease, border-color 300ms ease",
              }}
              onClick={() => {
                if (!isActive) setActiveIndex(idx);
              }}
              role={isActive ? undefined : "button"}
              tabIndex={isActive ? undefined : 0}
              onKeyDown={(e) => {
                if (!isActive && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
              aria-label={isActive ? undefined : `Expand ${meta.title}`}
              className={`group absolute top-0 bottom-0 overflow-hidden rounded-3xl border bg-[#0e1016] shadow-2xl ${
                isActive
                  ? "border-white/15 cursor-default"
                  : "border-white/10 cursor-pointer hover:border-[#E50914]/70 hover:opacity-100"
              }`}
            >
              {/* Artwork Layer */}
              <img
                src={meta.poster}
                alt={meta.title}
                loading={idx === 0 ? "eager" : "lazy"}
                decoding="async"
                className={`absolute inset-0 size-full object-cover object-center transition-transform duration-700 ease-out ${
                  isActive ? "scale-[1.03]" : "scale-100 group-hover:scale-105"
                }`}
              />

              {/* Cinematic Vignette Gradient */}
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isActive
                    ? "bg-gradient-to-t from-[#08090d] via-[#08090d]/55 to-transparent opacity-100"
                    : "bg-gradient-to-t from-[#08090d] via-[#08090d]/45 to-black/25 opacity-95"
                }`}
              />
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#08090d]/85 via-[#08090d]/35 to-transparent" />
              )}

              {/* Expanded Hero Content */}
              <div
                className={`absolute inset-0 flex flex-col justify-end p-6 lg:p-8 transition-all duration-500 ${
                  isActive
                    ? "opacity-100 translate-y-0 delay-150 pointer-events-auto"
                    : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                <div className="max-w-xl space-y-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-black text-sm text-[#E50914] tracking-tighter">Z</span>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/90 uppercase">
                      {meta.typeLabel}
                    </span>
                  </div>

                  <h1 className="line-clamp-2 font-black text-2xl lg:text-4xl text-white tracking-tight uppercase leading-[1.02] drop-shadow-md">
                    {meta.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-white/90">
                    <span className="font-bold text-emerald-400">{meta.matchPct}% Match</span>
                    <span className="text-white/60">{meta.year}</span>
                    <span className="text-white/60">{meta.epCount}</span>
                    <span className="rounded border border-white/30 px-1 py-0.2 text-[9px] font-bold tracking-wider text-white/80">
                      4K
                    </span>
                  </div>

                  <p className="text-xs font-medium text-white/70">{meta.genres}</p>

                  <p className="line-clamp-2 text-xs lg:text-sm text-white/75 text-pretty max-w-lg leading-relaxed">
                    {anime.synopsis || "No synopsis available for this title yet."}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      to="/watch/$animeId/$episodeNumber"
                      params={{ animeId: String(anime.mal_id), episodeNumber: "1" }}
                      className="flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs lg:text-sm font-bold text-black shadow-lg transition-transform hover:scale-105 hover:bg-neutral-200"
                    >
                      <Play className="size-4 fill-black" />
                      <span>Play</span>
                    </Link>

                    <Link
                      to="/anime/$animeId"
                      params={{ animeId: String(anime.mal_id) }}
                      className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/20 px-4 py-2.5 text-xs lg:text-sm font-medium text-white backdrop-blur-md transition-all hover:bg-white/30 hover:border-white/30"
                    >
                      <Info className="size-4" />
                      <span>More Info</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Smaller Side Poster Overlay (visible when card is collapsed on the side) */}
              <div
                className={`absolute inset-0 flex flex-col justify-between p-3.5 transition-all duration-400 ${
                  isActive
                    ? "opacity-0 pointer-events-none"
                    : "opacity-100 delay-100 pointer-events-auto"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-black/60 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white/80 backdrop-blur-sm">
                    0{idx + 1}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1">
                    <span className="font-black text-xs text-[#E50914] tracking-tighter">Z</span>
                    <span className="text-[9px] font-bold tracking-widest text-white/80 uppercase">
                      {meta.typeLabel}
                    </span>
                  </div>
                  <p className="line-clamp-2 font-bold text-xs lg:text-sm text-white uppercase tracking-tight leading-tight">
                    {meta.title}
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-400">
                    {meta.matchPct}% Match
                  </p>
                  <p className="line-clamp-1 text-[10px] text-white/60">{meta.shortGenres}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Layout: Animated Active Landscape Hero + Interactive Poster Strip */}
      <div className="space-y-3 md:hidden">
        <div className="relative h-[370px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0e1016] shadow-2xl">
          {slides.map((anime, idx) => {
            const isSelected = idx === safeActive;
            const meta = getSlideMeta(anime);
            return (
              <div
                key={anime.mal_id}
                className={`absolute inset-0 transition-all duration-500 ease-out ${
                  isSelected
                    ? "opacity-100 scale-100 z-10 pointer-events-auto"
                    : "opacity-0 scale-[1.03] z-0 pointer-events-none"
                }`}
              >
                <img
                  src={meta.poster}
                  alt={meta.title}
                  className="absolute inset-0 size-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#08090d]/75 via-transparent to-transparent" />

                <div className="relative z-10 flex h-full flex-col justify-end p-4 space-y-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-black text-xs text-[#E50914] tracking-tighter">Z</span>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-white/90 uppercase">
                      {meta.typeLabel}
                    </span>
                  </div>

                  <h1 className="line-clamp-2 font-black text-2xl text-white tracking-tight uppercase leading-none">
                    {meta.title}
                  </h1>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-white/90">
                    <span className="font-bold text-emerald-400">{meta.matchPct}% Match</span>
                    <span className="text-white/60">{meta.year}</span>
                    <span className="text-white/60">{meta.epCount}</span>
                    <span className="rounded border border-white/30 px-1 text-[9px] font-bold text-white/80">
                      4K
                    </span>
                  </div>

                  <p className="line-clamp-2 text-xs text-white/75 leading-relaxed">
                    {anime.synopsis || "No synopsis available for this title yet."}
                  </p>

                  <div className="flex items-center gap-2.5 pt-1">
                    <Link
                      to="/watch/$animeId/$episodeNumber"
                      params={{ animeId: String(anime.mal_id), episodeNumber: "1" }}
                      className="flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-bold text-black shadow-lg"
                    >
                      <Play className="size-3.5 fill-black" />
                      <span>Play</span>
                    </Link>

                    <Link
                      to="/anime/$animeId"
                      params={{ animeId: String(anime.mal_id) }}
                      className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/20 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md"
                    >
                      <Info className="size-3.5" />
                      <span>More Info</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Smaller Poster Cards + Direct Select */}
        {count > 1 && (
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
          >
            {slides.map((anime, idx) => {
              const isSelected = idx === safeActive;
              const meta = getSlideMeta(anime);
              return (
                <button
                  key={anime.mal_id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${meta.title}`}
                  className={`relative aspect-[3/4] overflow-hidden rounded-xl border transition-all duration-300 ${
                    isSelected
                      ? "border-[#E50914] ring-1 ring-[#E50914] scale-[1.03] opacity-100"
                      : "border-white/10 opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={meta.poster}
                    alt={meta.title}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-1 left-1 right-1 truncate text-[9px] font-bold text-white">
                    {meta.title}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
