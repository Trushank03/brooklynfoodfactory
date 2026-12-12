import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FACTORY_MEDIA, IMG } from "../data/content";
import { Img, PageHero, ease } from "../components/ui";
import { cn } from "../utils/cn";

type G = { src: string; alt: string; cat: "Space" | "Plates" | "Sips"; ratio: string };
const ALL: G[] = [
  { src: FACTORY_MEDIA.muralDinner, alt: "Dinner at Brooklyn Food Factory", cat: "Space", ratio: "aspect-[3/4]" },
  { src: FACTORY_MEDIA.orderSlip, alt: "A handwritten B.F.F. order slip", cat: "Space", ratio: "aspect-[4/5]" },
  { src: FACTORY_MEDIA.tableSpread, alt: "A Brooklyn Food Factory table spread", cat: "Plates", ratio: "aspect-[4/3]" },
  { src: FACTORY_MEDIA.shake, alt: "B.F.F. chocolate shake", cat: "Sips", ratio: "aspect-[4/5]" },
  { src: FACTORY_MEDIA.mojito, alt: "B.F.F. lime mojito", cat: "Sips", ratio: "aspect-square" },
  { src: FACTORY_MEDIA.wallArt, alt: "Brooklyn Food Factory wall art", cat: "Space", ratio: "aspect-[3/4]" },
  { src: FACTORY_MEDIA.logoWall, alt: "Brooklyn Food Factory logo wall", cat: "Space", ratio: "aspect-[4/3]" },
  { src: IMG.bulbs, alt: "Edison bulbs glowing over the dining hall", cat: "Space", ratio: "aspect-[4/5]" },
  { src: IMG.pizza, alt: "Pizza with melted cheese and herbs", cat: "Plates", ratio: "aspect-square" },
  { src: IMG.mojito, alt: "Mint mojito with lime", cat: "Sips", ratio: "aspect-[3/4]" },
  { src: IMG.graffiti, alt: "Brooklyn night mural", cat: "Space", ratio: "aspect-[3/4]" },
  { src: IMG.burger, alt: "Cheeseburger with fries", cat: "Plates", ratio: "aspect-[4/3]" },
  { src: IMG.shake, alt: "Chocolate shake with cream", cat: "Sips", ratio: "aspect-[4/5]" },
  { src: IMG.pendant, alt: "Mesh pendant lamps", cat: "Space", ratio: "aspect-square" },
  { src: IMG.wings, alt: "Crispy wings with dips", cat: "Plates", ratio: "aspect-[4/5]" },
  { src: IMG.cafe, alt: "Warm café interior", cat: "Space", ratio: "aspect-[3/4]" },
  { src: IMG.pasta, alt: "Penne arrabbiata", cat: "Plates", ratio: "aspect-[4/3]" },
  { src: IMG.shake2, alt: "Butterscotch shake", cat: "Sips", ratio: "aspect-square" },
  { src: IMG.tacos, alt: "Chicken tacos with guacamole", cat: "Plates", ratio: "aspect-[4/5]" },
  { src: IMG.windowGlow, alt: "Glass-front café glowing at night", cat: "Space", ratio: "aspect-[4/3]" },
  { src: IMG.mojito2, alt: "Lime-mint cooler", cat: "Sips", ratio: "aspect-[3/4]" },
  { src: IMG.games, alt: "Friends playing board games", cat: "Space", ratio: "aspect-[4/3]" },
  { src: IMG.bruschetta, alt: "Bruschetta", cat: "Plates", ratio: "aspect-square" },
];
const FILTERS = ["All", "Space", "Plates", "Sips"] as const;

export default function Gallery() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const list = ALL.filter((g) => f === "All" || g.cat === f);

  const step = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)),
    [list.length],
  );
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, step]);

  return (
    <>
      <PageHero eyebrow="Gallery" title="Frames from the factory." italic={["factory."]} text="Golden hour, all night long — a look at the space, the plates and the sips that make up an evening at B.F.F." image={IMG.bulbs2} />

      <section className="mx-auto max-w-[1400px] px-6 pb-32 md:px-12">
        <div className="mb-12 flex flex-wrap gap-3">
          {FILTERS.map((x) => (
            <button
              key={x}
              onClick={() => setF(x)}
              className={cn("rounded-full border px-6 py-2.5 text-[12px] uppercase tracking-[0.2em] transition-all duration-500", f === x ? "border-amber bg-amber text-ink" : "border-gold/30 text-cream/70 hover:border-amber hover:text-amber")}
            >
              {x}
            </button>
          ))}
        </div>

        <div key={f} className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          <>
            {list.map((g, i) => (
              <motion.button
                key={g.src}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease }}
                onClick={() => setOpen(i)}
                className="group relative mb-5 block w-full overflow-hidden rounded-xl border border-gold/15 text-left"
                aria-label={`Open ${g.alt}`}
              >
                <Img src={g.src} alt={g.alt} className={cn("w-full", g.ratio)} imgClassName="transition-transform duration-[1500ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-amber">{g.cat}</span>
                  <p className="font-display text-lg leading-tight">{g.alt}</p>
                </div>
              </motion.button>
            ))}
          </>
        </div>
      </section>

      <section className="border-t border-gold/10 bg-roast py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold"><span className="h-px w-10 bg-gold/60" />Moving frames</p>
          <h2 className="font-display mt-5 text-[clamp(2.5rem,6vw,5.5rem)] font-light leading-none">A little <span className="italic text-amber">motion</span> from B.F.F.</h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/70 md:hidden">Short clips from the food, drinks and people that make the factory feel alive.</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FACTORY_MEDIA.videos.map((src, i) => (
              <div key={src} className="overflow-hidden rounded-2xl border border-gold/20 bg-ink">
                <video src={src} className="aspect-[9/16] w-full object-cover" muted loop autoPlay playsInline controls preload="metadata" aria-label={`Brooklyn Food Factory video ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && list[open] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            onClick={() => setOpen(null)}
          >
            <button className="absolute right-6 top-6 grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-xl hover:border-amber hover:text-amber" aria-label="Close">
              ✕
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-4 grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-xl hover:border-amber hover:text-amber md:left-10" aria-label="Previous">
              ←
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-4 grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-xl hover:border-amber hover:text-amber md:right-10" aria-label="Next">
              →
            </button>
            <AnimatePresence mode="wait">
              <motion.figure
                key={list[open].src}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.45, ease }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[88vh] max-w-[min(92vw,1000px)]"
              >
                <img src={list[open].src.replace(/w=\d+/, "w=1600")} alt={list[open].alt} className="max-h-[78vh] rounded-lg border border-gold/30 object-contain shadow-[0_0_120px_rgba(240,176,74,0.15)]" />
                <figcaption className="mt-4 flex justify-between text-sm text-cream/70">
                  <span className="font-display text-lg italic">{list[open].alt}</span>
                  <span className="font-type text-gold">
                    {open + 1} / {list.length}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
