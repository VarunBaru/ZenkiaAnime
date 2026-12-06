import { usePreferences } from "@/lib/preferences";

export function LoadingScreen({ label = "Powering up Zenkai…" }: { label?: string }) {
  const { theme } = usePreferences();
  const isJump = theme === "shonen-jump";
  const isManga = theme === "manga";

  const accentColor = isJump ? "#E60012" : isManga ? "var(--accent)" : "#E50914";

  return (
    <div
      className={`fixed inset-0 z-50 flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 ${
        isManga ? "bg-background text-foreground" : "bg-[#08090d] text-white"
      }`}
      role="status"
      aria-live="polite"
    >
      {/* Ambient radial glow */}
      {!isManga && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isJump
              ? "radial-gradient(circle at 50% 45%, rgba(230, 0, 18, 0.22) 0%, rgba(255, 204, 0, 0.08) 38%, transparent 70%)"
              : "radial-gradient(circle at 50% 45%, rgba(229, 9, 20, 0.2) 0%, rgba(255, 255, 255, 0.03) 40%, transparent 70%)",
          }}
        />
      )}

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Animated Emblem + Ring */}
        <div className="relative mb-6 flex size-24 items-center justify-center sm:size-28">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-ping rounded-full opacity-25"
            style={{ backgroundColor: accentColor, animationDuration: "2.2s" }}
          />
          <span
            aria-hidden="true"
            className="zenkai-loader-ring absolute -inset-2 rounded-full border-2 border-transparent"
            style={{
              borderTopColor: accentColor,
              borderRightColor: isJump ? "#FFCC00" : "rgba(255,255,255,0.28)",
            }}
          />
          <div
            className={`relative flex size-20 items-center justify-center overflow-hidden rounded-2xl border shadow-2xl sm:size-24 ${
              isManga
                ? "border-border bg-card shadow-[4px_4px_0_0_var(--border)]"
                : "border-white/15 bg-[#12141c]"
            }`}
          >
            <img
              src="/brand-icon.webp"
              alt="Zenkai Anime"
              className="size-14 object-contain sm:size-16"
            />
          </div>
        </div>

        {/* Brand Title */}
        <div className="flex items-center gap-2">
          <span
            className="font-display text-3xl font-black tracking-tighter uppercase sm:text-4xl"
            style={{ color: isJump ? "#FFCC00" : isManga ? "var(--foreground)" : "#ffffff" }}
          >
            ZENKAI
          </span>
          <span
            className="rounded px-2 py-0.5 font-mono text-[10px] font-black tracking-widest uppercase"
            style={{
              backgroundColor: accentColor,
              color: "#ffffff",
            }}
          >
            ANIME
          </span>
        </div>

        {/* Smooth animated bar */}
        <div
          className={`mt-6 h-1.5 w-48 overflow-hidden rounded-full sm:w-56 ${
            isManga ? "border border-border bg-muted" : "bg-white/10"
          }`}
        >
          <div
            className="zenkai-loader-bar h-full w-1/2 rounded-full"
            style={{
              background: isJump
                ? "linear-gradient(90deg, #E60012, #FFCC00, #E60012)"
                : `linear-gradient(90deg, transparent, ${accentColor}, #ffffff, ${accentColor}, transparent)`,
            }}
          />
        </div>

        {/* Accessible Status Label */}
        <p
          className={`mt-4 font-mono text-[11px] font-semibold tracking-[0.22em] uppercase ${
            isManga ? "text-muted-foreground" : "text-white/60"
          }`}
        >
          {label}
        </p>
      </div>
    </div>
  );
}
