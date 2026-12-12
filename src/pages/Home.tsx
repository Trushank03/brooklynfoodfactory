import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Link } from "../lib/router";
import { BRANCHES, IMG, MENU, MOODS, REVIEWS, byId } from "../data/content";
import { Bulb } from "../components/Bulbs";
import { Conveyor } from "../components/Conveyor";
import { Arrow, Button, Eyebrow, Img, Marquee, Reveal, ScrollWords, SplitText, VegMark, ease } from "../components/ui";
import { useOrder } from "../lib/store";
import { cn } from "../utils/cn";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="border-y border-gold/10 bg-roast py-6">
        <Marquee items={["Pizza", "Burgers", "Pasta", "Tacos", "Wings", "Shakes", "Mocktails"]} className="font-display text-5xl font-light italic text-cream/90 md:text-7xl" />
      </div>
      <Manifesto />
      <Signature />
      <Belt />
      <Mood />
      <Space />
      <Reviews />
      <Branches />
      <Closing />
    </>
  );
}

/* ─────────────────────────────── HERO ─────────────────────────────── */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Img src={IMG.hero} alt="Rain on a café window at night" className="h-full w-full" imgClassName="opacity-70" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(240,176,74,0.28),transparent_60%)]" />

      <Bulb left="9%" len={130} delay={0} duration={7} />
      <Bulb left="27%" len={250} size={0.85} delay={-2.4} duration={6.2} className="hidden md:block" />
      <Bulb left="63%" len={170} size={1.05} delay={-4} duration={7.4} className="hidden md:block" />
      <Bulb left="86%" len={280} delay={-1.2} duration={6.6} />

      <motion.div style={{ opacity: fade }} className="relative z-20 mx-auto w-full max-w-[1500px] px-6 pb-16 pt-40 md:px-12 md:pb-24">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 1.2 }}>
          <Eyebrow>Industrial café · Italian · Mexican · American</Eyebrow>
        </motion.div>
        <h1 className="font-display mt-6 text-[clamp(3.6rem,13.5vw,13rem)] font-light leading-[0.86] tracking-[-0.03em]">
          <SplitText as="span" text="Brooklyn" immediate delay={1.2} className="block" />
          <SplitText as="span" text="Food Factory" immediate delay={1.5} italicWords={["Factory"]} className="block" />
        </h1>
        <div className="mt-10 flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 1.1, ease }}
            className="max-w-md text-lg font-light leading-relaxed text-cream/80"
          >
            Graffiti walls. Amber bulbs. Rain on the glass. Write your order, hang it on the belt, and let the comfort food come to you.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.3, duration: 1.1, ease }} className="flex flex-wrap gap-4">
            <Button to="/menu">
              Explore the menu <Arrow />
            </Button>
            <Button to="/reserve" variant="ghost">
              Reserve a table
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-6 right-6 z-20 hidden items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-gold md:flex"
      >
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-gold/30">
          <span className="absolute inset-x-0 top-0 h-4 bg-amber" style={{ animation: "drip 2s ease-in-out infinite" }} />
        </span>
      </motion.div>
    </section>
  );
}

/* ─────────────────────────────── MANIFESTO ─────────────────────────────── */
function Manifesto() {
  return (
    <section className="relative mx-auto max-w-[1300px] px-6 py-32 md:px-12 md:py-44">
      <Reveal>
        <Eyebrow>The idea</Eyebrow>
      </Reveal>
      <ScrollWords
        className="font-display mt-10 text-[clamp(1.9rem,4.6vw,4.2rem)] font-light leading-[1.12] tracking-tight"
        text="Born from Brooklyn's brick, grit and golden light, B.F.F. is where a plate of pasta, a round of board games and a monsoon evening all make perfect sense together."
      />
      <div className="mt-24 grid grid-cols-2 gap-y-14 border-t border-gold/15 pt-14 md:grid-cols-4">
        {[
          ["4.3", "Google rating"],
          ["₹850", "average for two"],
          ["03", "branches across MMR"],
          ["11–12", "open daily, AM to AM"],
        ].map(([n, l], i) => (
          <Reveal key={l} delay={i * 0.1}>
            <div className="font-display text-6xl font-light text-amber md:text-7xl">{n}</div>
            <div className="mt-2 text-[11px] uppercase tracking-[0.28em] text-cream/55">{l}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────── SIGNATURE (pinned horizontal scroll) ─────────────────────────────── */
function Signature() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const { add } = useOrder();
  const picks = MENU.filter((d) => d.signature);

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} style={{ height: `calc(100vh + ${dist}px)` }} className="relative bg-roast">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_100%,rgba(185,129,47,0.18),transparent_55%)]" />
        <motion.div ref={track} style={{ x }} className="relative flex w-max items-center gap-8 pl-6 pr-[20vw] md:gap-12 md:pl-12">
          <div className="w-[82vw] shrink-0 md:w-[34vw]">
            <Eyebrow>Signature plates</Eyebrow>
            <h2 className="font-display mt-6 text-[clamp(3rem,6.5vw,6.5rem)] font-light leading-[0.95] tracking-tight">
              What the <span className="italic text-amber">regulars</span> order first.
            </h2>
            <p className="mt-6 max-w-sm font-light leading-relaxed text-cream/65">Five plates that keep showing up on every table, in every review. Keep scrolling — or tap + to start your slip.</p>
          </div>
          {picks.map((d, i) => (
            <article key={d.id} className="group relative h-[64vh] w-[78vw] shrink-0 overflow-hidden rounded-t-[200px] rounded-b-2xl border border-gold/25 bg-ink sm:w-[400px]">
              <Img src={d.img} alt={d.name} className="absolute inset-0" imgClassName="transition-transform duration-[1600ms] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <div className="absolute inset-3 rounded-t-[190px] rounded-b-xl border border-gold/30" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <div className="flex items-center gap-2 font-type text-xs text-gold">
                  <span>0{i + 1}</span>
                  <span className="h-px w-8 bg-gold/50" />
                  <VegMark veg={d.veg} />
                  <span>{d.cuisine}</span>
                </div>
                <h3 className="font-display mt-2 text-3xl leading-tight">{d.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm font-light text-cream/65">{d.desc}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="font-type text-xl text-amber">₹{d.price}</span>
                  <button
                    onClick={() => add(d.id)}
                    className="grid h-12 w-12 place-items-center rounded-full border border-amber text-2xl leading-none text-amber transition-all duration-500 hover:rotate-90 hover:bg-amber hover:text-ink"
                    aria-label={`Add ${d.name} to slip`}
                  >
                    +
                  </button>
                </div>
              </div>
            </article>
          ))}
          <Link to="/menu" className="group flex h-[64vh] w-[60vw] shrink-0 flex-col items-center justify-center gap-6 rounded-2xl border border-dashed border-gold/40 text-center transition-colors hover:border-amber sm:w-[340px]">
            <span className="font-display text-4xl font-light italic">The full menu</span>
            <span className="grid h-16 w-16 place-items-center rounded-full bg-amber text-ink transition-transform duration-500 group-hover:scale-110">
              <Arrow className="h-6 w-6" />
            </span>
          </Link>
        </motion.div>
        <div className="absolute inset-x-6 bottom-8 h-px bg-gold/15 md:inset-x-12">
          <motion.div style={{ width: bar }} className="h-px bg-amber" />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── THE BELT ─────────────────────────────── */
function Belt() {
  const steps = [
    ["01", "Write it", "Grab a slip and scribble down what you're craving. No menu app, no fuss — just pen, paper and appetite."],
    ["02", "Hang it", "Your order goes up on the ceiling belt, the same chain that has been the soul of BFF since day one."],
    ["03", "Watch it glide", "It rolls to the kitchen above your head. Look up, point at the baskets, make bets on which one is yours."],
  ];
  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <Eyebrow>The conveyor belt</Eyebrow>
            </Reveal>
            <SplitText text="Dinner, delivered by the ceiling." italicWords={["ceiling"]} className="font-display mt-6 max-w-3xl text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-[1] tracking-tight" />
          </div>
          <Reveal delay={0.2} className="max-w-sm">
            <p className="font-light leading-relaxed text-cream/65">Our famous overhead belt is the part everybody films. Hover to pause it; tap a basket to drop that plate onto your own slip.</p>
          </Reveal>
        </div>
      </div>
      <div className="mt-16">
        <Conveyor />
      </div>
      <div className="mx-auto mt-10 grid max-w-[1400px] gap-10 px-6 md:grid-cols-3 md:px-12">
        {steps.map(([n, t, d], i) => (
          <Reveal key={n} delay={i * 0.12}>
            <div className="border-t border-gold/25 pt-6">
              <span className="font-type text-sm text-amber">{n}</span>
              <h3 className="font-display mt-3 text-3xl">{t}</h3>
              <p className="mt-3 font-light leading-relaxed text-cream/60">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────── MOOD PICKER ─────────────────────────────── */
function Mood() {
  const [k, setK] = useState<(typeof MOODS)[number]["key"]>("rain");
  const mood = MOODS.find((m) => m.key === k)!;
  const dish = byId(mood.dish);
  const { add } = useOrder();
  return (
    <section className="relative overflow-hidden bg-roast py-28 md:py-36">
      <div className="absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-amber/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1400px] gap-16 px-6 md:grid-cols-2 md:px-12">
        <div>
          <Reveal>
            <Eyebrow>Can't decide?</Eyebrow>
          </Reveal>
          <SplitText text="What's your monsoon mood?" italicWords={["mood"]} className="font-display mt-6 text-[clamp(2.6rem,5.6vw,5rem)] font-light leading-[1] tracking-tight" />
          <div className="mt-10 flex flex-wrap gap-3">
            {MOODS.map((m) => (
              <button
                key={m.key}
                onClick={() => setK(m.key)}
                className={cn(
                  "rounded-full border px-6 py-3 text-[12px] uppercase tracking-[0.18em] transition-all duration-500",
                  k === m.key ? "border-amber bg-amber text-ink shadow-[0_0_30px_rgba(240,176,74,0.35)]" : "border-gold/30 text-cream/75 hover:border-amber hover:text-amber",
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={k}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease }}
              className="font-display mt-10 max-w-md text-2xl font-light italic leading-snug text-cream/85"
            >
              “{mood.line}”
            </motion.p>
          </AnimatePresence>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, rotate: 4, y: 40 }}
              animate={{ opacity: 1, rotate: -1.5, y: 0 }}
              exit={{ opacity: 0, rotate: -6, y: -30 }}
              transition={{ duration: 0.7, ease }}
              className="mx-auto max-w-[460px] bg-cream p-4 pb-8 text-ink shadow-[0_40px_90px_-20px_rgba(0,0,0,0.9)]"
            >
              <Img src={dish.img} alt={dish.name} className="aspect-[4/5] w-full" />
              <div className="flex items-end justify-between px-2 pt-6">
                <div>
                  <p className="font-type text-xs uppercase tracking-widest text-ink/50">Tonight's pick</p>
                  <h3 className="font-display text-3xl font-semibold leading-tight">{dish.name}</h3>
                </div>
                <span className="font-type text-xl">₹{dish.price}</span>
              </div>
              <button onClick={() => add(dish.id)} className="mx-2 mt-6 w-[calc(100%-1rem)] rounded-full bg-ink py-3.5 text-[11px] uppercase tracking-[0.24em] text-cream transition-colors hover:bg-ember">
                Add to my slip +
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── THE SPACE ─────────────────────────────── */
function Space() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["8%", "-12%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-6%", "16%"]);
  return (
    <section ref={ref} className="relative mx-auto max-w-[1400px] px-6 py-32 md:px-12 md:py-44">
      <div className="grid items-center gap-16 md:grid-cols-12">
        <div className="relative md:col-span-6">
          <motion.div style={{ y: y1 }} className="relative z-10 w-[78%]">
            <Img src={IMG.graffiti} alt="Brooklyn-style mural at night" className="aspect-[3/4] rounded-t-[999px] border border-gold/30" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute -bottom-10 right-0 w-[52%]">
            <Img src={IMG.bulbs2} alt="Vintage bulbs glowing in the café" className="aspect-square rounded-2xl border border-gold/30" />
          </motion.div>
        </div>
        <div className="md:col-span-6 md:pl-10">
          <Reveal>
            <Eyebrow>The space</Eyebrow>
          </Reveal>
          <SplitText text="A little bit of New York, lit like a late-night memory." italicWords={["memory"]} className="font-display mt-6 text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] tracking-tight" />
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-lg font-light leading-relaxed text-cream/70">
              Mustard-washed walls, vintage posters, power-line art, a steel staircase to the upper deck and bulbs that turn every table into a small stage. Indoor AC, open-air outside — and rain on the roof when the sky obliges.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4 text-sm text-cream/80">
              {["Graffiti & vintage posters", "Indoor + outdoor seating", "Board games on request", "Kid-friendly tables"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber shadow-[0_0_10px_rgba(240,176,74,0.9)]" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-12">
              <Button to="/story" variant="ghost">
                Step inside <Arrow />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── REVIEWS ─────────────────────────────── */
function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % REVIEWS.length), 8000);
    return () => clearInterval(t);
  }, [paused]);
  const r = REVIEWS[i];
  return (
    <section className="relative overflow-hidden bg-roast py-28 md:py-40" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-ochre/15 blur-[130px]" />
      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-6 md:grid-cols-12 md:px-12">
        <div className="md:col-span-4">
          <Reveal>
            <Eyebrow>Table talk</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8 flex items-end gap-4">
              <span className="font-display text-[8rem] font-light leading-[0.8] text-amber">4.3</span>
              <div className="pb-2">
                <div className="text-xl tracking-widest text-amber">★★★★★</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.28em] text-cream/55">on Google</div>
              </div>
            </div>
            <p className="mt-8 max-w-xs font-light leading-relaxed text-cream/60">Most talked about: mint mojito, bruschetta, burgers — and the belt that brings it all to you.</p>
          </Reveal>
        </div>
        <div className="md:col-span-8">
          <div className="relative min-h-[380px]">
            <span className="absolute -top-10 left-0 font-display text-[10rem] leading-none text-amber/20">“</span>
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.7, ease }}
                className="relative pt-10"
              >
                <blockquote className="font-display text-[clamp(1.5rem,3vw,2.4rem)] font-light leading-snug">{r.text}</blockquote>
                <figcaption className="mt-8">
                  <span className="font-display text-xl text-amber">{r.name}</span>
                  <span className="ml-3 text-[11px] uppercase tracking-[0.22em] text-cream/45">{r.tag}</span>
                </figcaption>
                {r.reply && (
                  <div className="mt-8 max-w-xl border-l border-amber/50 pl-5 text-sm font-light leading-relaxed text-cream/60">
                    <span className="mb-1 block text-[10px] uppercase tracking-[0.3em] text-gold">BFF replied</span>
                    {r.reply}
                  </div>
                )}
              </motion.figure>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex items-center gap-4">
            {REVIEWS.map((_, n) => (
              <button key={n} onClick={() => setI(n)} aria-label={`Review ${n + 1}`} className="group py-3">
                <span className={cn("block h-px transition-all duration-700", n === i ? "w-14 bg-amber" : "w-6 bg-gold/40 group-hover:bg-gold")} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────── BRANCHES ─────────────────────────────── */
function Branches() {
  return (
    <section className="mx-auto max-w-[1400px] px-6 py-28 md:px-12 md:py-40">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Reveal>
            <Eyebrow>Three doors, one factory</Eyebrow>
          </Reveal>
          <SplitText text="Find your nearest bulb." italicWords={["bulb."]} className="font-display mt-6 text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-none tracking-tight" />
        </div>
        <Button to="/locations" variant="ghost">
          All locations <Arrow />
        </Button>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {BRANCHES.map((b, i) => (
          <Reveal key={b.id} delay={i * 0.12}>
            <Link to="/locations" className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-gold/20">
              <Img src={b.img} alt={b.name} className="absolute inset-0" imgClassName="opacity-70 transition-all duration-[1500ms] group-hover:scale-110 group-hover:opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 50% 0%, rgba(240,176,74,0.35), transparent 60%)" }} />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="text-[11px] uppercase tracking-[0.3em] text-gold">{b.area}</p>
                <h3 className="font-display mt-2 text-4xl">{b.name}</h3>
                <p className="mt-3 line-clamp-2 text-sm font-light text-cream/65">{b.address}</p>
                <span className="mt-5 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-amber">
                  Details <Arrow />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────── CLOSING CTA ─────────────────────────────── */
function Closing() {
  return (
    <section className="relative overflow-hidden bg-[#0d0704] py-40 text-center text-[#f4e8d0] md:py-56">
      <Img src={IMG.rain} alt="" className="absolute inset-0" imgClassName="opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0704] via-[#0d0704]/60 to-[#0d0704]" />
      <Bulb left="50%" len={60} size={1.2} className="-translate-x-1/2" />
      <div className="relative z-20 mx-auto max-w-4xl px-6">
        <SplitText text="The rain's starting. Your table's waiting." italicWords={["waiting."]} className="font-display text-[clamp(2.8rem,7.5vw,7rem)] font-light leading-[0.98] tracking-tight text-[#f4e8d0]" />
        <Reveal delay={0.3}>
          <p className="mx-auto mt-8 max-w-md font-light leading-relaxed text-[#f4e8d0]/75">Book ahead for the weekend rush, or just walk in — there's always a warm seat under a warm bulb.</p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button to="/reserve">
              Reserve a table <Arrow />
            </Button>
            <Button to="/locations" variant="ghost" className="!border-[#c9a66b]/50 !text-[#f4e8d0] hover:!border-[#f0b04a]">
              Get directions
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
