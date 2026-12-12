import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRANCHES, IMG, type Branch } from "../data/content";
import { Arrow, Button, Eyebrow, Img, PageHero, Reveal, ease } from "../components/ui";
import { cn } from "../utils/cn";

function istHour() {
  const h = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false });
  return parseInt(h, 10) % 24;
}
function status(b: Branch) {
  if (b.hours.startsWith("Check")) return { label: "Call ahead for hours", on: false, unknown: true };
  const h = istHour();
  const on = h >= b.open && h < b.close;
  return { label: on ? "Open now" : "Closed · opens 11 AM", on, unknown: false };
}

export default function Locations() {
  const [id, setId] = useState(BRANCHES[0].id);
  const b = BRANCHES.find((x) => x.id === id)!;
  const s = status(b);
  const map = `https://www.google.com/maps?q=${encodeURIComponent(b.mapQuery)}&output=embed`;
  const dir = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mapQuery)}`;

  return (
    <>
      <PageHero eyebrow="Locations" title="Three doors. Same glow." italic={["glow."]} text="Pick a branch, check the hours, grab directions. The bulbs are always on." image={IMG.windowGlow} />

      <section className="mx-auto max-w-[1400px] px-6 pb-32 md:px-12">
        <div className="mb-12 flex flex-wrap gap-3 border-b border-gold/15 pb-8">
          {BRANCHES.map((x) => (
            <button
              key={x.id}
              onClick={() => setId(x.id)}
              className={cn("relative rounded-full px-7 py-3 font-display text-xl transition-colors duration-500", id === x.id ? "text-ink" : "text-cream/70 hover:text-amber")}
            >
              {id === x.id && <motion.span layoutId="branch-pill" className="absolute inset-0 rounded-full bg-amber" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{x.name}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={b.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease }}
            className="grid gap-12 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <Img src={b.img} alt={b.name} className="aspect-[4/3] rounded-t-[200px] rounded-b-2xl border border-gold/25" />
              <div className="mt-8 flex items-center gap-3">
                <span className={cn("relative h-2.5 w-2.5 rounded-full", s.on ? "bg-mint" : s.unknown ? "bg-amber" : "bg-ember")}>
                  {s.on && <span className="absolute inset-0 animate-ping rounded-full bg-mint" />}
                </span>
                <span className="text-[12px] uppercase tracking-[0.24em] text-cream/80">{s.label}</span>
              </div>
              <h2 className="font-display mt-4 text-6xl font-light leading-none tracking-tight">
                {b.name}
                <span className="block text-2xl italic text-amber">{b.area}</span>
              </h2>
              <p className="mt-6 max-w-md font-light leading-relaxed text-cream/70">{b.blurb}</p>

              <dl className="mt-10 space-y-6 border-t border-gold/15 pt-8">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.3em] text-gold">Address</dt>
                  <dd className="mt-2 font-light leading-relaxed text-cream/85">{b.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.3em] text-gold">Hours</dt>
                  <dd className="mt-2 font-light text-cream/85">{b.hours}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.3em] text-gold">The room</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {b.features.map((f) => (
                      <span key={f} className="rounded-full border border-gold/25 px-4 py-1.5 text-[12px] text-cream/75">
                        {f}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-10 flex flex-wrap gap-4">
                <Button href={dir}>
                  Directions <Arrow />
                </Button>
                <Button to="/reserve" variant="ghost">
                  Reserve here
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {b.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="text-[11px] uppercase tracking-[0.24em] text-gold underline-offset-8 transition-colors hover:text-amber hover:underline">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="sticky top-28 overflow-hidden rounded-2xl border border-gold/25 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]">
                <iframe title={`Map of Brooklyn Food Factory ${b.name}`} src={map} className="map-dark h-[420px] w-full lg:h-[640px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-amber/20" />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <section className="border-t border-gold/10 bg-roast py-24">
        <Reveal className="mx-auto max-w-3xl px-6 text-center">
          <Eyebrow className="justify-center">Rush hours</Eyebrow>
          <p className="font-display mt-6 text-3xl font-light italic leading-snug md:text-4xl">Weekend evenings fill up fast. Book a table and we'll keep the best bulb warm for you.</p>
          <div className="mt-10">
            <Button to="/reserve">
              Reserve a table <Arrow />
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
