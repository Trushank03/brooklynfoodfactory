import { useEffect, useRef } from "react";
import { useAmbience } from "../lib/store";

/** Global mood layers: film grain, warm lamp that follows the cursor, rain streaks, and the dimmer. */
export function Atmosphere() {
  const { rainFx, light, theme } = useAmbience();
  const dark = theme === "dark";
  return (
    <>
      <Lamp />
      <RainCanvas active={rainFx && dark} />
      {/* dimmer — lowers the room lights */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[24] bg-black transition-opacity duration-700"
        style={{ opacity: dark ? (1 - light) * 0.62 : 0 }}
      />
      {/* vignette */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[26]"
        style={{ background: dark ? "radial-gradient(ellipse at center, transparent 55%, rgba(5,2,0,0.55) 100%)" : "radial-gradient(ellipse at center, transparent 60%, rgba(90,60,30,0.10) 100%)" }}
      />
      <div aria-hidden className="grain pointer-events-none fixed -inset-[10%] z-[27] opacity-[0.07] mix-blend-overlay" />
    </>
  );
}

function Lamp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight * 0.4;
    let x = tx;
    let y = ty;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const tick = () => {
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      if (ref.current) {
        ref.current.style.setProperty("--mx", x + "px");
        ref.current.style.setProperty("--my", y + "px");
      }
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[25] mix-blend-screen"
      style={{
        background:
          "radial-gradient(520px circle at var(--mx, 50vw) var(--my, 40vh), rgba(255,190,100,calc(0.16 * var(--light))), rgba(255,160,60,calc(0.05 * var(--light))) 40%, transparent 70%)",
      }}
    />
  );
}

function RainCanvas({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv || !active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d")!;
    let w = 0;
    let h = 0;
    let raf = 0;
    type Drop = { x: number; y: number; l: number; v: number; a: number };
    let drops: Drop[] = [];
    const spawn = (): Drop => ({
      x: Math.random() * (w + 200) - 100,
      y: Math.random() * h,
      l: 12 + Math.random() * 26,
      v: 16 + Math.random() * 18,
      a: 0.05 + Math.random() * 0.2,
    });
    const resize = () => {
      w = cv.width = window.innerWidth;
      h = cv.height = window.innerHeight;
      drops = Array.from({ length: Math.min(230, Math.floor(w / 6)) }, spawn);
    };
    resize();
    window.addEventListener("resize", resize);
    const slant = 0.16;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      for (const d of drops) {
        ctx.strokeStyle = `rgba(255,224,170,${d.a})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.l * slant, d.y - d.l);
        ctx.stroke();
        d.y += d.v;
        d.x -= d.v * slant * 0.2 * -1;
        if (d.y - d.l > h) {
          d.y = -20;
          d.x = Math.random() * (w + 200) - 100;
        }
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, w, h);
    };
  }, [active]);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[23] transition-opacity duration-1000"
      style={{ opacity: active ? 1 : 0 }}
    />
  );
}
