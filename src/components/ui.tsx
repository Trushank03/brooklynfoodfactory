import { useRef, useState, type ElementType, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { cn } from "../utils/cn";
import { Link } from "../lib/router";

export const ease = [0.22, 1, 0.36, 1] as const;

/* fade + rise on scroll */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/* masked word-by-word headline reveal */
export function SplitText({
  text,
  className,
  delay = 0,
  as = "h2",
  italicWords = [],
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: ElementType;
  italicWords?: string[];
  immediate?: boolean;
}) {
  const Tag = as;
  const words = text.split(" ");
  const anim = immediate
    ? { animate: { y: "0%" } }
    : { whileInView: { y: "0%" }, viewport: { once: true, margin: "-60px" } };
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom" aria-hidden>
          <motion.span
            className={cn("inline-block", italicWords.some((x) => x.replace(/[.,]/g, "") === w.replace(/[.,]/g, "")) && "italic text-amber")}
            // Keep the copy visible if an observer is unavailable (e.g. reduced
            // motion, browser restore, or a section mounted below the fold).
            initial={false}
            {...anim}
            transition={{ duration: 1.1, delay: delay + i * 0.07, ease }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-gold", className)}>
      <span className="h-px w-10 bg-gold/60" />
      {children}
    </div>
  );
}

/* sliding-fill button */
export function Button({
  to,
  href,
  onClick,
  children,
  variant = "gold",
  className,
  type = "button",
  disabled,
}: {
  to?: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "gold" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const base = cn(
    "group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-8 py-4 text-[12px] font-medium uppercase tracking-[0.22em] transition-all duration-500 disabled:opacity-40",
    variant === "gold"
      ? "bg-amber text-ink shadow-[0_0_0_0_rgba(240,176,74,0)] hover:shadow-[0_0_50px_6px_rgba(240,176,74,0.35)]"
      : "border border-gold/50 text-cream hover:border-amber",
    className,
  );
  const inner = (
    <>
      <span
        className={cn(
          "absolute inset-0 translate-y-full transition-transform duration-500 ease-out group-hover:translate-y-0",
          variant === "gold" ? "bg-cream" : "bg-amber",
        )}
      />
      <span className={cn("relative z-10 flex items-center gap-3", variant === "ghost" && "group-hover:text-ink")}>
        {children}
      </span>
    </>
  );
  if (to)
    return (
      <Link to={to} className={base}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={base}>
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={base} disabled={disabled}>
      {inner}
    </button>
  );
}

export const Arrow = ({ className }: { className?: string }) => (
  <svg className={cn("h-4 w-4 transition-transform duration-500 group-hover:translate-x-1", className)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
    <path d="M3 12h17m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* image with warm fade-in */
export function Img({
  src,
  alt,
  className,
  imgClassName,
  style,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  style?: React.CSSProperties;
}) {
  const [ok, setOk] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-brew", className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setOk(true)}
        onError={() => setOk(true)}
        style={style}
        className={cn("h-full w-full object-cover transition-all duration-[1400ms]", ok ? "opacity-100 blur-0" : "opacity-0 blur-md", imgClassName)}
      />
    </div>
  );
}

/* infinite marquee of text */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("relative flex overflow-hidden whitespace-nowrap", className)}>
      <div className="marquee-track flex shrink-0 items-center gap-10 pr-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span>{t}</span>
            <span className="text-amber">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* words that light up as you scroll */
function Word({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) {
  const a = Math.min(1, Math.max(0, range[0]));
  const b = Math.min(1, Math.max(a + 0.0001, range[1]));
  const o = useTransform(progress, [a, b], [0.14, 1]);
  return (
    <motion.span style={{ opacity: o }} className="mr-[0.28em] inline-block">
      {children}
    </motion.span>
  );
}
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} range={[i / words.length, (i + 1) / words.length]} progress={scrollYProgress}>
          {w}
        </Word>
      ))}
    </p>
  );
}

/* veg / non-veg mark */
export function VegMark({ veg }: { veg: boolean }) {
  const c = veg ? "#5fae63" : "#c4472b";
  return (
    <span title={veg ? "Vegetarian" : "Non-vegetarian"} className="inline-grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border" style={{ borderColor: c }}>
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />
    </span>
  );
}

/* page hero used on inner pages */
export function PageHero({
  eyebrow,
  title,
  italic,
  text,
  image,
}: {
  eyebrow: string;
  title: string;
  italic?: string[];
  text: string;
  image: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const o = useTransform(scrollYProgress, [0, 1], [1, 0.2]);
  return (
    <section ref={ref} className="relative flex min-h-[78vh] items-end overflow-hidden pb-20 pt-40">
      <motion.div style={{ y }} className="absolute inset-0">
        <Img src={image} alt="" className="h-full w-full" imgClassName="scale-110 opacity-60" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_10%,rgba(240,176,74,0.22),transparent_55%)]" />
      <motion.div style={{ opacity: o }} className="relative mx-auto w-full max-w-[1400px] px-6 md:px-12">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitText
          as="h1"
          text={title}
          italicWords={italic}
          immediate
          delay={0.3}
          className="font-display mt-6 max-w-5xl text-[clamp(3rem,9vw,8.5rem)] font-light leading-[0.95] tracking-tight"
        />
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1, ease }}
          className="mt-8 max-w-xl text-lg font-light leading-relaxed text-cream/70"
        >
          {text}
        </motion.p>
      </motion.div>
    </section>
  );
}
