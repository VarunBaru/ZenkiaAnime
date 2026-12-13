import { useEffect, useMemo, useState } from "react";

const BOOT_STAGES = [
  {
    pct: "09%",
    // Rounded-feel top-left, top-right rectangular cutout, bottom-right diagonal bevel
    clip: "polygon(0% 0%, 62% 0%, 62% 24%, 82% 24%, 82% 0%, 100% 0%, 100% 42%, 68% 100%, 0% 100%, 0% 50%)",
  },
  {
    pct: "19%",
    // Wide rectangle with protruding right-side tab
    clip: "polygon(0% 10%, 84% 10%, 84% 28%, 100% 28%, 100% 72%, 84% 72%, 84% 90%, 0% 90%, 0% 90%, 0% 50%)",
  },
  {
    pct: "37%",
    // Angled top-right diagonal slope + bottom-right cutout notch
    clip: "polygon(0% 0%, 60% 0%, 100% 58%, 100% 100%, 82% 100%, 82% 72%, 58% 72%, 58% 100%, 0% 100%, 0% 50%)",
  },
  {
    pct: "64%",
    // Tall HUD panel with diagonal bottom-right chamfer
    clip: "polygon(0% 0%, 94% 0%, 100% 10%, 100% 44%, 66% 100%, 66% 100%, 0% 100%, 0% 100%, 0% 100%, 0% 50%)",
  },
  {
    pct: "99%",
    // Tall blocky dual-ear module with center top cutout
    clip: "polygon(0% 0%, 24% 0%, 24% 20%, 76% 20%, 76% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 100%, 0% 50%)",
  },
] as const;

function formatHudDate(date: Date) {
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const day = days[date.getDay()] ?? "MON";
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  return `${day} ${yy}-${mm}-${dd} ${hh}:${min}`;
}

export function LoadingScreen({ label = "INITIALIZING SESSION…" }: { label?: string }) {
  const [stageIndex, setStageIndex] = useState(0);
  const [lineCount, setLineCount] = useState(1);

  const liveDate = useMemo(() => formatHudDate(new Date()), []);

  useEffect(() => {
    // Advance percentage & morphing geometric HUD cutout through the 5 stages
    const stageTimings = [220, 480, 760, 1080];
    const lineTimings = [140, 290, 460, 660, 880, 1080];

    const timers: ReturnType<typeof setTimeout>[] = [];

    stageTimings.forEach((ms, idx) => {
      timers.push(setTimeout(() => setStageIndex(idx + 1), ms));
    });

    lineTimings.forEach((ms, idx) => {
      timers.push(setTimeout(() => setLineCount(idx + 2), ms));
    });

    return () => {
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  const currentStage = BOOT_STAGES[stageIndex] ?? BOOT_STAGES[0]!;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-black p-4 text-[#e8e8e8] select-none sm:p-8"
      role="status"
      aria-live="polite"
    >
      {/* Top Row: Terminal Boot Readout (Left) + Stylized ZENKAI Mark (Right) */}
      <div className="flex items-start justify-between gap-4">
        <div className="max-w-[78%] space-y-0.5 font-mono text-[10px] leading-snug tracking-wider uppercase sm:text-xs sm:leading-relaxed">
          <p className="text-[#e8e8e8]">LOADING...</p>
          {lineCount >= 2 && (
            <p className="text-[#e8e8e8] animate-in fade-in duration-150">
              ZENKAI:.................INITIALIZED
            </p>
          )}
          {lineCount >= 3 && (
            <p className="text-[#e8e8e8] animate-in fade-in duration-150">
              DATE:.............{liveDate}
            </p>
          )}
          {lineCount >= 4 && (
            <p className="font-bold text-[#ff5500] animate-in fade-in duration-150">
              NOTICE:&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;HIGH-DEFINITION ANIME STREAMING READY
            </p>
          )}
          {lineCount >= 5 && (
            <p className="text-[#e8e8e8] animate-in fade-in duration-150">
              CATALOGUE CHECK:..........COMPLETED
            </p>
          )}
          {lineCount >= 6 && (
            <p className="text-[#e8e8e8] animate-in fade-in duration-150">
              SESSION CHECK:............{stageIndex >= 4 ? "COMPLETED" : label.toUpperCase()}
            </p>
          )}
        </div>

        {/* Top-Right Stylized Angled Brand Mark */}
        <div className="shrink-0 text-right">
          <span className="inline-block -skew-x-12 font-display text-lg font-black tracking-tighter text-white italic drop-shadow-[0_0_10px_rgba(229,9,20,0.45)] sm:text-2xl">
            ZEN<span className="text-[#E50914]">KAI</span>
          </span>
        </div>
      </div>

      {/* Subtle Ambient Scanline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 4px)",
        }}
      />

      {/* Bottom-Left Morphing Geometric HUD Block with Percentage */}
      <div className="relative z-10 mt-auto">
        <div
          className="relative flex h-[145px] w-[265px] items-center justify-center rounded-xl bg-[#ebebeb] shadow-[0_0_40px_rgba(255,255,255,0.08)] sm:h-[210px] sm:w-[390px] lg:h-[235px] lg:w-[440px]"
          style={{
            clipPath: currentStage.clip,
            transition: "clip-path 340ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <span
            className={`font-mono text-6xl font-black tracking-tight text-black tabular-nums sm:text-8xl ${
              stageIndex === 4 ? "translate-y-2 sm:translate-y-3" : ""
            }`}
          >
            {currentStage.pct}
          </span>
        </div>
        <span className="sr-only">{label}</span>
      </div>
    </div>
  );
}
