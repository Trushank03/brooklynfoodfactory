import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Link, usePath } from "../lib/router";
import { NAV } from "../data/content";
import { Logo } from "./Logo";
import { useAmbience, useOrder } from "../lib/store";
import { cn } from "../utils/cn";
import { ease } from "./ui";

export function Nav() {
  const path = usePath();
  const { count, setOpen } = useOrder();
  const { theme, toggleTheme } = useAmbience();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 60);
    setHidden(y > prev && y > 420 && !menu);
  });

  useEffect(() => {
    setMenu(false);
  }, [path]);
  // let sticky sub-bars (e.g. menu filters) follow the nav
  useEffect(() => {
    document.documentElement.style.setProperty("--nav-h", hidden ? "0px" : "78px");
  }, [hidden]);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.6, ease }}
        className={cn(
          "fixed inset-x-0 top-0 z-[60] transition-colors duration-700",
          solid ? "border-b border-gold/10 bg-ink/70 backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-4 md:px-12">
          <Link to="/" className="group flex items-center gap-3" aria-label="Brooklyn Food Factory — home">
            <Logo size={46} dark className="transition-transform duration-700 group-hover:rotate-[360deg]" />
            <span className="hidden font-display text-lg leading-none tracking-wide sm:block">
              Brooklyn
              <span className="block text-[10px] uppercase tracking-[0.35em] text-gold">Food Factory</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => {
              const active = path === n.to;
              return (
                <Link key={n.to} to={n.to} className="group relative py-2 text-[12px] uppercase tracking-[0.24em] text-cream/75 transition-colors hover:text-amber">
                  {n.label}
                  {active ? (
                    <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-px bg-amber" />
                  ) : (
                    <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold/60 transition-transform duration-500 group-hover:scale-x-100" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="group relative grid h-11 w-11 place-items-center rounded-full border border-gold/40 text-cream/80 transition-colors duration-500 hover:border-amber hover:text-amber"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2.5v2.5M12 19v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2.5 12H5M19 12h2.5M4.2 19.8 6 18M18 6l1.8-1.8" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
                  <path d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5Z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
            <button
              onClick={() => setOpen(true)}
              className="group relative flex items-center gap-3 rounded-full border border-gold/40 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] transition-colors duration-500 hover:border-amber hover:bg-amber hover:text-ink"
              aria-label="Open your order slip"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.4}>
                <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z M9 8h6 M9 12h6" strokeLinejoin="round" strokeLinecap="round" />
              </svg>
              <span className="hidden sm:inline">Slip</span>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={count}
                  initial={{ scale: 1.8, y: -6, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  className={cn("grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] font-semibold", count ? "bg-amber text-ink group-hover:bg-ink group-hover:text-amber" : "bg-bark text-gold")}
                >
                  {count}
                </motion.span>
              </AnimatePresence>
            </button>
            <button
              onClick={() => setMenu((m) => !m)}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-gold/40 lg:hidden"
              aria-label="Menu"
              aria-expanded={menu}
            >
              <span className={cn("absolute h-px w-5 bg-cream transition-all duration-500", menu ? "rotate-45" : "-translate-y-1.5")} />
              <span className={cn("absolute h-px w-5 bg-cream transition-all duration-500", menu && "opacity-0")} />
              <span className={cn("absolute h-px w-5 bg-cream transition-all duration-500", menu ? "-rotate-45" : "translate-y-1.5")} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[55] flex flex-col justify-center bg-roast px-8 lg:hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(240,176,74,0.2),transparent_60%)]" />
            <ul className="relative space-y-2">
              {NAV.map((n, i) => (
                <motion.li key={n.to} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.07, duration: 0.7, ease }}>
                  <Link to={n.to} className={cn("font-display text-5xl font-light", path === n.to ? "text-amber italic" : "text-cream")}>
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="relative mt-12 flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="flex items-center gap-3 rounded-full border border-gold/40 px-5 py-3 text-[11px] uppercase tracking-[0.22em] text-cream/80 transition-colors hover:border-amber hover:text-amber"
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? "Light mode" : "Dark mode"}
                {theme === "dark" ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2.5v2.5M12 19v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2.5 12H5M19 12h2.5M4.2 19.8 6 18M18 6l1.8-1.8" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <path d="M21 14.5A8.5 8.5 0 0 1 9.5 3a7 7 0 1 0 11.5 11.5Z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
              <p className="text-[11px] uppercase tracking-[0.3em] text-gold">Open daily · 11 AM – 12 AM</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
