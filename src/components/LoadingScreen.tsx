import { usePreferences } from "@/lib/preferences";

export function LoadingScreen({ label = "Loading…" }: { label?: string }) {
  const { theme } = usePreferences();
  const isJump = theme === "shonen-jump";
  const isManga = theme === "manga";

  // Minimal anime-inspired color palette per theme
  const colors = {
    jump: {
      primary: "#E60012", // red accent
      secondary: "#FFCC00", // gold accent
    },
    manga: {
      primary: "var(--accent)", // theme-defined accent
      secondary: "var(--foreground)", // white/foreground
    },
    netflix: {
      primary: "#E50914", // Netflix red
      secondary: "#FFFFFF", // white
    },
  };

  const color = isJump
    ? colors.jump
    : isManga
    ? colors.manga
    : colors.netflix;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black text-white"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex flex-col items-center gap-4 pt-20">
        {/* Minimal anime-style spinner */}
        <div className="relative w-16 h-16">
          <div
            className="loader-spinner absolute inset-0 rotate-0 duration-750 ease-linear"
            style={{ borderColor: color.primary }}
          >
            <div className="loader-inner absolute inset-0 transform rotate-180" />
          </div>
        </div>

        {/* Brand mark */}
        <div className="flex items-center gap-2 text-sm">
          <span className="font-medium uppercase tracking-wider">
            ZENKAI
          </span>
          <span className="text-[0.6em] font-mono bg-primary-600/20 text-primary-400 rounded px-1.5 py-0.5">
            ANIME
          </span>
        </div>

        {/* Subtle progress indicator */}
        <div className="w-24 h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-500 transition-all duration-1500 ease-in-out"
            style={{ width: isManga ? "75%" : "50%" }}
          />
        </div>

        {/* Accessible Status Label */}
        <p className="text-xs text-gray-400 uppercase tracking-wider">
          {label}
        </p>
      </div>
    </div>
  );
}