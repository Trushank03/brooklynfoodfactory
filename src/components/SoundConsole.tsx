import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAmbience } from "../lib/store";
import { cn } from "../utils/cn";

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={cn("relative h-6 w-11 rounded-full border transition-colors duration-500", on ? "border-amber bg-amber/25" : "border-gold/30 bg-ink")}
    >
      <span className={cn("absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full transition-all duration-500", on ? "left-[24px] bg-amber shadow-[0_0_12px_rgba(240,176,74,0.9)]" : "left-1 bg-gold/60")} />
    </button>
  );
}

/** Bottom-left "ambience console": monsoon sound, thunder, rain streaks, and room lights. */
export function SoundConsole() {
  const a = useAmbience();
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-5 left-5 z-[58] md:bottom-7 md:left-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-[290px] rounded-2xl border border-gold/25 bg-ink/90 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-lg italic text-amber">The Ambience Desk</span>
              <button onClick={() => setOpen(false)} className="text-gold/70 hover:text-amber" aria-label="Close">
                ✕
              </button>
            </div>
            <div className="space-y-4 text-sm">
              <Row label="Monsoon sound">
                <Switch on={a.sound} onChange={a.setSound} label="Monsoon sound" />
              </Row>
              <div className={cn("transition-opacity", !a.sound && "pointer-events-none opacity-35")}>
                <div className="mb-1.5 flex justify-between text-[11px] uppercase tracking-[0.2em] text-gold">
                  <span>Volume</span>
                  <span>{Math.round(a.volume * 100)}</span>
                </div>
                <input type="range" min={0.05} max={1} step={0.01} value={a.volume} onChange={(e) => a.setVolume(+e.target.value)} className="w-full accent-amber" aria-label="Volume" />
              </div>
              <Row label="Distant thunder">
                <Switch on={a.thunder} onChange={a.setThunder} label="Thunder" />
              </Row>
              <Row label="Rain on screen">
                <Switch on={a.rainFx} onChange={a.setRainFx} label="Rain on screen" />
              </Row>
              <div>
                <div className="mb-1.5 flex justify-between text-[11px] uppercase tracking-[0.2em] text-gold">
                  <span>Room lights</span>
                  <span>{a.light > 0.8 ? "Warm" : a.light > 0.5 ? "Dim" : "Moody"}</span>
                </div>
                <input type="range" min={0.2} max={1} step={0.01} value={a.light} onChange={(e) => a.setLight(+e.target.value)} className="w-full accent-amber" aria-label="Room lights" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Ambience controls"
        className="group flex items-center gap-3 rounded-full border border-gold/30 bg-ink/80 py-2.5 pl-4 pr-5 backdrop-blur-xl transition-colors duration-500 hover:border-amber"
      >
        <span className="flex h-4 items-end gap-[3px]">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="w-[2px] origin-bottom rounded-full bg-amber"
              style={{ height: "100%", transform: a.sound ? undefined : "scaleY(0.2)", animation: a.sound ? `eq ${0.7 + i * 0.13}s ease-in-out ${i * 0.08}s infinite` : "none", transition: "transform .5s" }}
            />
          ))}
        </span>
        <span className="text-[11px] uppercase tracking-[0.22em] text-cream/80">{a.sound ? "Monsoon · on" : "Monsoon · off"}</span>
      </button>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[11px] uppercase tracking-[0.2em] text-cream/75">{label}</span>
      {children}
    </div>
  );
}
