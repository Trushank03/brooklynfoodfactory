import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CATS, IMG, MENU, type Cat, type Dish } from "../data/content";
import { Img, PageHero, Reveal, VegMark, Eyebrow, Marquee, ease } from "../components/ui";
import { useOrder } from "../lib/store";
import { cn } from "../utils/cn";

type Filter = "All" | Cat;

export default function Menu() {
  const [cat, setCat] = useState<Filter>("All");
  const [vegOnly, setVegOnly] = useState(false);
  const { count, total, setOpen } = useOrder();

  const list = useMemo(() => MENU.filter((d) => (cat === "All" || d.cat === cat) && (!vegOnly || d.veg)), [cat, vegOnly]);

  return (
    <>
      <PageHero
        eyebrow="Italian · Mexican · American"
        title="Comfort, plated."
        italic={["plated."]}
        text="Pizzas that pull, burgers that drip, pastas that hug and shakes that arrive with a crown. Tap + on anything to build your order slip."
        image={IMG.pizza}
      />

      <div className="border-y border-gold/10 bg-roast py-5">
        <Marquee items={["Pizza", "Burgers & Dogs", "Pasta", "Tacos", "Wings", "Mojitos", "Shakes"]} className="font-display text-3xl font-light italic text-cream/50" />
      </div>

      {/* sticky filters */}
      <div className="sticky z-40 border-b border-gold/10 bg-ink/80 backdrop-blur-xl transition-[top] duration-500" style={{ top: "var(--nav-h, 78px)" }}>
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 overflow-x-auto px-6 py-4 md:px-12">
          <div className="flex gap-2">
            {(["All", ...CATS] as Filter[]).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cn("relative whitespace-nowrap rounded-full px-5 py-2.5 text-[12px] uppercase tracking-[0.2em] transition-colors duration-500", cat === c ? "text-ink" : "text-cream/70 hover:text-amber")}
              >
                {cat === c && <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-amber" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
          <button onClick={() => setVegOnly((v) => !v)} className="flex shrink-0 items-center gap-3 text-[12px] uppercase tracking-[0.2em] text-cream/75" aria-pressed={vegOnly}>
            <VegMark veg />
            Veg only
            <span className={cn("relative h-5 w-9 rounded-full border transition-colors", vegOnly ? "border-mint bg-mint/25" : "border-gold/30")}>
              <span className={cn("absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full transition-all", vegOnly ? "left-[18px] bg-mint" : "left-1 bg-gold/60")} />
            </span>
          </button>
        </div>
      </div>

      <section className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <motion.ul layout className="grid gap-x-16 gap-y-2 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((d, i) => (
              <Row key={d.id} d={d} i={i} />
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="py-20 text-center font-display text-3xl italic text-cream/60">Nothing here with those filters.</p>}

        <Reveal>
          <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-gold/15 pt-10 md:flex-row md:items-center">
            <div>
              <Eyebrow>Good to know</Eyebrow>
              <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-cream/55">
                Typical spend is around ₹850 for two (excluding taxes). Prices and availability vary by branch and season — the menu at your table is the final word.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* floating slip bar */}
      <AnimatePresence>
        {count > 0 && (
          <motion.button
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 left-1/2 z-[56] flex -translate-x-1/2 items-center gap-5 rounded-full bg-amber py-3.5 pl-6 pr-3 text-ink shadow-[0_20px_60px_-10px_rgba(240,176,74,0.5)] transition-transform hover:scale-[1.03]"
          >
            <span className="text-[12px] font-medium uppercase tracking-[0.2em]">
              {count} {count === 1 ? "item" : "items"} · ₹{total}
            </span>
            <span className="rounded-full bg-ink px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-amber">View slip</span>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

function Row({ d, i }: { d: Dish; i: number }) {
  const { lines, add, dec } = useOrder();
  const q = lines[d.id] ?? 0;
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.7, delay: Math.min(i * 0.05, 0.4), ease }}
      className="group relative flex gap-5 border-b border-gold/10 py-7"
    >
      <div className="absolute -inset-x-4 inset-y-0 -z-10 rounded-2xl bg-gradient-to-r from-amber/0 via-amber/[0.06] to-amber/0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      <div className="relative h-28 w-28 shrink-0 sm:h-32 sm:w-32">
        <Img src={d.img} alt={d.name} className="h-full w-full rounded-full border border-gold/30" imgClassName="transition-transform duration-[1200ms] group-hover:scale-125 group-hover:rotate-6" />
        {d.note && (
          <span className="absolute -bottom-1 left-1/2 w-max max-w-[9rem] -translate-x-1/2 rounded-full bg-ember px-3 py-1 text-center text-[9px] uppercase tracking-[0.14em] text-cream shadow-lg">{d.note}</span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-baseline gap-3">
          <VegMark veg={d.veg} />
          <h3 className="font-display text-2xl leading-tight transition-colors duration-500 group-hover:text-amber sm:text-[1.7rem]">{d.name}</h3>
          <span className="mb-1.5 hidden min-w-6 flex-1 border-b border-dotted border-gold/35 sm:block" />
          <span className="ml-auto font-type text-lg text-amber sm:ml-0">₹{d.price}</span>
        </div>
        <p className="mt-2 text-[15px] font-light leading-relaxed text-cream/60">{d.desc}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-[10px] uppercase tracking-[0.28em] text-gold/80">{d.cuisine}</span>
          <div className="flex items-center gap-3">
            <AnimatePresence initial={false}>
              {q > 0 && (
                <motion.div initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: "auto" }} exit={{ opacity: 0, width: 0 }} className="flex items-center gap-3 overflow-hidden font-type">
                  <button onClick={() => dec(d.id)} className="grid h-8 w-8 place-items-center rounded-full border border-gold/40 hover:border-amber hover:text-amber" aria-label="Remove one">
                    −
                  </button>
                  <span className="w-4 text-center text-amber">{q}</span>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              onClick={() => add(d.id)}
              className="grid h-10 w-10 place-items-center rounded-full border border-amber text-xl leading-none text-amber transition-all duration-500 hover:rotate-90 hover:bg-amber hover:text-ink"
              aria-label={`Add ${d.name}`}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </motion.li>
  );
}
