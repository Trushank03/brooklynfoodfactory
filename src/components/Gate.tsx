import { useEffect } from "react";
import { motion } from "framer-motion";
import { Logo } from "./Logo";
import { Bulb } from "./Bulbs";
import { ease } from "./ui";

/** Entrance: a dark factory floor, one bulb, and a choice — sound on or off. Doubles as the user gesture that unlocks audio. */
export function Gate({ onEnter }: { onEnter: (withSound: boolean) => void }) {
  useEffect(() => {
    const timer = window.setTimeout(() => onEnter(false), 2800);
    return () => window.clearTimeout(timer);
  }, [onEnter]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0d0704] px-6 text-center text-[#f4e8d0]"
      exit={{ y: "-100%" }}
      transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* roller-door slats */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.025)_0_2px,transparent_2px_44px)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(240,176,74,0.18),transparent_60%)]" />
      <Bulb left="50%" len={110} size={1.25} className="-translate-x-1/2" />

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8, duration: 1.4, ease }}
        className="relative z-20 mt-24"
      >
        <Logo size={132} dark className="mx-auto drop-shadow-[0_0_30px_rgba(240,176,74,0.25)]" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 1.2, ease }}
        className="relative z-20 mt-10 max-w-lg font-display text-3xl font-light italic leading-snug text-[#f4e8d0] md:text-4xl"
      >
        It's raining in Brooklyn.
        <br />
        <span className="text-[#f0b04a]">The lights are on.</span>
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="absolute bottom-8 z-20 text-[10px] uppercase tracking-[0.4em] text-[#c9a66b]"
      >
        Best with headphones · Airoli · Dombivli · Kharghar
      </motion.p>
    </motion.div>
  );
}
