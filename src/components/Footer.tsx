import { Link } from "../lib/router";
import { BRANCHES, LINKS, NAV } from "../data/content";
import { Logo } from "./Logo";
import { Marquee } from "./ui";

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-gold/15 bg-roast">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-amber/10 to-transparent" />
      <div className="relative mx-auto max-w-[1400px] px-6 pb-10 pt-20 md:px-12">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo size={96} dark className="slowspin" />
            <p className="mt-8 max-w-sm font-display text-3xl font-light italic leading-snug">
              Brick, bulbs and <span className="text-amber">comfort food</span> — all day, every day, rain or shine.
            </p>
            <a href={LINKS.instagram} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.24em] text-gold transition-colors hover:text-amber">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.4}>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
              </svg>
              @brooklynfoodfactory
            </a>
          </div>

          <div className="md:col-span-2">
            <h4 className="mb-5 text-[11px] uppercase tracking-[0.3em] text-gold">Explore</h4>
            <ul className="space-y-3">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="font-display text-xl text-cream/80 transition-colors hover:text-amber">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <h4 className="mb-5 text-[11px] uppercase tracking-[0.3em] text-gold">Find the factory</h4>
            <ul className="space-y-5">
              {BRANCHES.map((b) => (
                <li key={b.id}>
                  <Link to="/locations" className="group block">
                    <span className="font-display text-xl text-cream transition-colors group-hover:text-amber">{b.name}</span>
                    <span className="block text-sm font-light leading-relaxed text-cream/55">{b.address}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-cream/60">Open daily · 11:00 AM – 12:00 AM</p>
          </div>
        </div>
      </div>

      <div className="relative border-t border-gold/10 py-6">
        <Marquee items={["BROOKLYN FOOD FACTORY", "PIZZA · PASTA · BURGERS · TACOS", "SHAKES & MOCKTAILS", "RAIN OR SHINE"]} className="font-display text-6xl font-light uppercase text-stroke md:text-8xl" />
      </div>
      <div className="relative mx-auto flex max-w-[1400px] flex-col justify-between gap-2 px-6 pb-8 pt-4 text-[11px] uppercase tracking-[0.22em] text-cream/40 md:flex-row md:px-12">
        <span>© {new Date().getFullYear()} Brooklyn Food Factory. All rights reserved.</span>
        <span>Menu prices indicative · confirm at your branch</span>
      </div>
    </footer>
  );
}
