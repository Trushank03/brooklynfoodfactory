import { cn } from "../utils/cn";

type BulbProps = {
  left: string;
  len: number;
  size?: number;
  delay?: number;
  duration?: number;
  className?: string;
};

/** One hanging filament bulb: cord, socket, glass, filament, glow. Swings gently and flickers. */
export function Bulb({ left, len, size = 1, delay = 0, duration = 6.5, className }: BulbProps) {
  return (
    <div
      className={cn("swing pointer-events-none absolute top-0 z-10", className)}
      style={{ left, animationDelay: `${delay}s`, animationDuration: `${duration}s` }}
    >
      <div className="mx-auto w-px bg-gradient-to-b from-gold/5 via-gold/40 to-gold/70" style={{ height: len }} />
      <div className="relative flex flex-col items-center" style={{ transform: `scale(${size})`, transformOrigin: "top center" }}>
        <div className="h-4 w-3.5 rounded-t-[3px] bg-gradient-to-r from-[#3b2a18] via-[#8a6a3d] to-[#3b2a18]" />
        <div className="h-1.5 w-4 bg-[#2b1d10]" />
        <div className="relative -mt-px h-12 w-9 rounded-b-[999px] rounded-t-[40%] bg-[radial-gradient(circle_at_50%_55%,#fff4d2_0%,#ffd58a_35%,#f0b04a_70%,#b9812f_100%)] shadow-[0_0_30px_8px_rgba(255,200,110,0.6),0_0_120px_40px_rgba(240,176,74,0.28)]">
          {/* filament */}
          <svg viewBox="0 0 36 48" className="absolute inset-0 h-full w-full opacity-70">
            <path d="M12 8 V26 q0 6 6 6 t6 -6 V8" fill="none" stroke="#8a4b10" strokeWidth="0.9" />
          </svg>
        </div>
        {/* halo */}
        <div className="flicker absolute top-6 -z-10 h-[420px] w-[420px] -translate-y-1/4 rounded-full bg-[radial-gradient(circle,rgba(255,196,100,0.34)_0%,rgba(240,176,74,0.1)_40%,transparent_68%)]" style={{ animationDelay: `${delay * 1.7}s` }} />
      </div>
    </div>
  );
}
