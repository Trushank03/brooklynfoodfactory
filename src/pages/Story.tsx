import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { BRANCHES, FACTORY_MEDIA, IMG } from "../data/content";
import { Arrow, Button, Eyebrow, Img, Marquee, PageHero, Reveal, ScrollWords, SplitText } from "../components/ui";
import { Conveyor } from "../components/Conveyor";
import { Bulb } from "../components/Bulbs";

const CHAPTERS = [
  {
    n: "I",
    t: "The Walls",
    d: "Graffiti murals, vintage posters, rough ochre plaster and framed power-line art. Every wall is a small piece of Brooklyn, painted with Mumbai's monsoon in mind.",
    img: FACTORY_MEDIA.muralDinner,
  },
  {
    n: "II",
    t: "The Belt",
    d: "You write your order on a slip, clip it on, and a chain along the ceiling carries it to the kitchen. It's quick, it's theatrical, and it's the thing every first-timer points at.",
    img: FACTORY_MEDIA.orderSlip,
  },
  {
    n: "III",
    t: "The Light",
    d: "Amber bulbs, mesh-cage lamps and a yellow glow that guests keep calling peaceful. Turn the room lights down with the Ambience Desk — see how it feels at 9 PM.",
    img: FACTORY_MEDIA.logoWall,
  },
  {
    n: "IV",
    t: "The Table",
    d: "Wooden tops, steel frames, deep booths and board games for the long conversations. Come hungry, stay for the third round of fries.",
    img: FACTORY_MEDIA.wallArt,
  },
];

export default function Story() {
  return (
    <>
      <PageHero
        eyebrow="The Factory"
        title="Built on brick, lit by bulbs."
        italic={["bulbs."]}
        text="Brooklyn Food Factory is an industrial-themed café with a big heart: urban walls, a ceiling conveyor belt and comfort food from three kitchens — Italian, Mexican and American."
        image={FACTORY_MEDIA.tableSpread}
      />

      <section className="mx-auto max-w-[1200px] px-6 py-32 md:px-12 md:py-44">
        <ScrollWords
          className="font-display text-[clamp(1.8rem,4vw,3.6rem)] font-light leading-[1.15] tracking-tight"
          text="We wanted a place where the city's noise softens into a hum, the food is generous and nobody checks the time. A factory, but for good evenings."
        />
      </section>

      <Chapters />

      <section className="relative overflow-hidden bg-roast py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <Eyebrow>From our feed</Eyebrow>
          <div className="mt-6 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
            <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-ink">
              <video className="aspect-video h-full w-full object-cover" src={FACTORY_MEDIA.videos[1]} muted loop autoPlay playsInline controls preload="metadata" />
              <p className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-cream">Brooklyn behind the scenes</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src={FACTORY_MEDIA.crew} alt="The Brooklyn Food Factory crew" className="h-full min-h-48 w-full rounded-2xl object-cover" />
              <img src={FACTORY_MEDIA.wallArt} alt="Brooklyn Food Factory wall art" className="h-full min-h-48 w-full rounded-2xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* three cuisines */}
      <section className="relative overflow-hidden bg-roast py-28 md:py-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <Reveal>
            <Eyebrow>Three kitchens</Eyebrow>
          </Reveal>
          <SplitText text="One table. Three passports." italicWords={["passports."]} className="font-display mt-6 text-[clamp(2.6rem,6vw,5.5rem)] font-light leading-none tracking-tight" />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              ["Italian", "Wood-fired-style pizzas, penne arrabbiata, creamy alfredo and bruschetta piled high.", IMG.pasta],
              ["Mexican", "Peri-peri chicken tacos, nachos and bold, lime-bright flavours.", IMG.tacos],
              ["American", "Smash burgers, sloppy joes, cheesy wings and fries as they should be.", IMG.burger],
            ].map(([t, d, img], i) => (
              <Reveal key={t} delay={i * 0.12}>
                <div className="group relative h-[480px] overflow-hidden rounded-2xl border border-gold/20">
                  <Img src={img} alt={t} className="absolute inset-0" imgClassName="opacity-60 transition-all duration-[1500ms] group-hover:scale-110 group-hover:opacity-85" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <span className="font-type text-xs text-amber">0{i + 1}</span>
                    <h3 className="font-display mt-2 text-5xl">{t}</h3>
                    <p className="mt-3 max-w-xs text-sm font-light leading-relaxed text-cream/70">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* belt */}
      <section className="relative overflow-hidden py-28 md:py-36">
        <div className="mx-auto mb-12 max-w-[1400px] px-6 md:px-12">
          <Reveal>
            <Eyebrow>Look up</Eyebrow>
            <h2 className="font-display mt-6 max-w-2xl text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1] tracking-tight">
              The belt never <span className="italic text-amber">stops.</span>
            </h2>
          </Reveal>
        </div>
        <Conveyor />
      </section>

      {/* games */}
      <section className="mx-auto max-w-[1400px] px-6 py-24 md:px-12 md:py-36">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <Img src={IMG.games} alt="Friends playing a board game" className="mt-12 aspect-[3/4] rounded-2xl border border-gold/20" />
            <Img src={IMG.games2} alt="Friends laughing over a game" className="aspect-[3/4] rounded-2xl border border-gold/20" />
          </div>
          <div>
            <Reveal>
              <Eyebrow>Play</Eyebrow>
              <h2 className="font-display mt-6 text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1] tracking-tight">
                Dinner with <span className="italic text-amber">house rules.</span>
              </h2>
              <p className="mt-8 max-w-md text-lg font-light leading-relaxed text-cream/70">
                Board games on the table, no hurry on the clock. Order another round of mojitos, settle the score, and let the rain decide when you leave.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* closing */}
      <section className="relative overflow-hidden py-40 text-center">
        <Bulb left="50%" len={50} size={1.15} className="-translate-x-1/2" />
        <div className="relative z-20 mx-auto max-w-3xl px-6">
          <SplitText text="Come see the factory." italicWords={["factory."]} className="font-display text-[clamp(3rem,7vw,6.5rem)] font-light leading-none tracking-tight" />
          <p className="mx-auto mt-6 max-w-md font-light text-cream/65">{BRANCHES.length} branches. Same warm light.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button to="/locations">
              Find a branch <Arrow />
            </Button>
            <Button to="/menu" variant="ghost">
              See the menu
            </Button>
          </div>
        </div>
      </section>
      <div className="border-t border-gold/10 py-6">
        <Marquee items={["Brooklyn", "Mumbai", "Brick", "Bulbs", "Belt", "Brunch", "Best Friends Forever"]} className="font-display text-4xl font-light italic text-cream/40" />
      </div>
    </>
  );
}

/* sticky-image chapters: text scrolls, picture swaps */
function Chapters() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section ref={ref} className="relative">
      <div className="mx-auto grid max-w-[1400px] md:grid-cols-2">
        <div className="relative hidden md:block">
          <div className="sticky top-0 flex h-screen items-center justify-center p-12">
            <div className="relative h-[72vh] w-full max-w-[520px]">
              {CHAPTERS.map((c, i) => (
                <ChapterImage key={c.n} i={i} progress={scrollYProgress} src={c.img} alt={c.t} />
              ))}
              <div className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-2xl border border-gold/40" style={{ inset: "-12px" }} />
            </div>
          </div>
        </div>
        <div>
          {CHAPTERS.map((c) => (
            <div key={c.n} className="flex min-h-screen flex-col justify-center px-6 py-20 md:px-16">
              <div className="mb-8 md:hidden">
                <Img src={c.img} alt={c.t} className="aspect-[4/5] rounded-t-[999px] rounded-b-2xl border border-gold/30" />
              </div>
              <Reveal>
                <span className="font-display text-8xl font-light italic text-amber/40">{c.n}</span>
                <h3 className="font-display -mt-4 text-5xl font-light tracking-tight md:text-6xl">{c.t}</h3>
                <p className="mt-6 max-w-md text-lg font-light leading-relaxed text-cream/70">{c.d}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChapterImage({ i, progress, src, alt }: { i: number; progress: ReturnType<typeof useScroll>["scrollYProgress"]; src: string; alt: string }) {
  const n = CHAPTERS.length;
  const start = i / n;
  const end = (i + 1) / n;
  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
  const points = [start - 0.06, start + 0.02, end - 0.04, end + 0.02].map(clamp01);
  // ensure strictly increasing and within [0,1] for framer-motion
  for (let k = 1; k < points.length; k++) {
    if (points[k] <= points[k - 1]) points[k] = Math.min(1, points[k - 1] + 0.001);
  }
  if (points[points.length - 1] > 1) points[points.length - 1] = 1;
  // final guard: enforce strict increase
  for (let k = 1; k < points.length; k++) {
    if (points[k] <= points[k - 1]) points[k] = Math.min(1, points[k - 1] + 0.0001);
  }
  const opacity = useTransform(progress, points, [i === 0 ? 1 : 0, 1, 1, i === n - 1 ? 1 : 0]);
  const scale = useTransform(progress, [clamp01(start), clamp01(end)], [1.15, 1]);
  return (
    <motion.div style={{ opacity }} className="absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-2xl">
      <motion.div style={{ scale }} className="h-full w-full">
        <Img src={src} alt={alt} className="h-full w-full" />
      </motion.div>
    </motion.div>
  );
}
