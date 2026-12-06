import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { AchievementsBadges } from "@/components/AchievementsBadges";
import { EmptyState, ErrorState, PanelSkeleton } from "@/components/states";
import { usePreferences } from "@/lib/preferences";

export const Route = createFileRoute("/profile/$userId")({ component: PublicProfilePage });

function PublicProfilePage() {
  const { userId } = Route.useParams();
  const { theme } = usePreferences();
  const profile = useQuery({
    queryKey: ["public-profile", userId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("id,username,avatar_url,banner_url,bio,is_public,created_at")
        .eq("id", userId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  const favorites = useQuery({
    queryKey: ["public-favorites", userId],
    enabled: profile.data?.is_public === true,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("favorites")
        .select("id,mal_id,title,image_url,media_type,year,score,created_at,user_id")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
  const achievements = useQuery({
    queryKey: ["public-achievements", userId],
    enabled: profile.data?.is_public === true,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("achievements")
        .select("id,key,name,description,icon,unlocked_at,user_id")
        .eq("user_id", userId)
        .order("unlocked_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
  if (profile.isPending)
    return (
      <main className="mx-auto max-w-4xl px-4 py-10">
        <PanelSkeleton className="h-56" />
      </main>
    );
  if (profile.isError)
    return (
      <main className="mx-auto max-w-4xl px-4 py-10">
        <ErrorState
          message="This profile couldn't be loaded."
          onRetry={() => void profile.refetch()}
        />
      </main>
    );
  if (!profile.data?.is_public)
    return (
      <main className="mx-auto max-w-4xl px-4 py-16">
        <EmptyState
          title="Profile unavailable"
          message="This profile is private or doesn't exist."
        />
      </main>
    );
  const p = profile.data;
  const breakoutClass =
    theme === "netflix"
      ? "-mx-3 -mt-4 sm:-mx-8 lg:-mx-10"
      : theme === "shonen-jump"
        ? "relative left-1/2 w-screen -translate-x-1/2 -mt-4"
        : "";

  return (
    <div>
      <section className={`${breakoutClass} relative grid overflow-hidden border-b border-border/60 bg-gradient-to-br from-accent/50 via-purple-500/30 to-blue-500/30`}>
        <div className="col-start-1 row-start-1 relative w-full overflow-hidden">
          {p.banner_url ? (
            <img
              src={p.banner_url}
              alt={`${p.username || "User"}'s profile banner`}
              className="block h-auto max-h-[78vh] min-h-[260px] w-full object-cover object-center sm:min-h-[340px] lg:min-h-[400px]"
            />
          ) : (
            <div className="min-h-[260px] w-full sm:min-h-[340px] lg:min-h-[400px]" />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/60 via-40% to-black/20" />
        </div>
        <div className="col-start-1 row-start-1 self-end relative z-10 mx-auto flex w-full max-w-[1100px] flex-wrap items-end gap-4 px-4 pt-20 pb-5 sm:px-6 sm:pb-7">
          <div className="size-20 overflow-hidden rounded-xl border-4 border-background bg-muted shadow-2xl sm:size-28">
            {p.avatar_url ? (
              <img src={p.avatar_url} alt="" className="size-full object-cover" />
            ) : (
              <div className="grid size-full place-items-center font-display text-3xl">
                {p.username?.[0]?.toUpperCase() ?? "A"}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1 pb-0.5">
            <h1 className="truncate font-display text-2xl drop-shadow-sm sm:text-3xl lg:text-4xl">
              {p.username || "Anime Fan"}
            </h1>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-foreground/75">
              Zenkai member · Joined{" "}
              {new Date(p.created_at).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
              })}
            </p>
          </div>
          {p.bio && (
            <p className="w-full max-w-3xl text-sm leading-relaxed text-foreground/85 drop-shadow-sm">
              {p.bio}
            </p>
          )}
        </div>
      </section>
      <div className="mx-auto max-w-[1100px] space-y-8 px-1 py-6 sm:px-6 sm:py-8">
      <section>
        <h2 className="mb-4 font-display text-2xl">Favorite anime</h2>
        {favorites.isPending ? (
          <PanelSkeleton className="h-32" />
        ) : favorites.isError ? (
          <ErrorState
            message="Favorites couldn't be loaded."
            onRetry={() => void favorites.refetch()}
          />
        ) : favorites.data.length ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
            {favorites.data.map((item) => (
              <a
                key={item.id}
                href={`/anime/${item.mal_id}`}
                className="ink-panel-sm overflow-hidden bg-card"
              >
                <div className="aspect-2/3">
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  )}
                </div>
                <p className="line-clamp-2 p-2 font-display text-sm">{item.title}</p>
              </a>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No favorites shared"
            message="This user hasn't added any favorites yet."
          />
        )}
      </section>
      <section>
        <h2 className="mb-4 font-display text-2xl">Achievements</h2>
        <AchievementsBadges
          achievements={(achievements.data ?? []) as never[]}
          isPending={achievements.isPending}
        />
      </section>
      </div>
    </div>
  );
}
