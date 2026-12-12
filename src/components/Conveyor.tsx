import { MENU, type Dish } from "../data/content";
import { useOrder } from "../lib/store";

/** The ceiling belt: baskets of dishes gliding along a chain. Hover to pause; tap a basket to add the dish to your slip. */
export function Conveyor({ dishes }: { dishes?: Dish[] }) {
  const { add } = useOrder();
  const items = dishes ?? MENU.filter((d) => d.signature || d.note).slice(0, 10);
  const row = [...items, ...items];
  return (
    <div className="relative h-[330px] select-none overflow-hidden">
      {/* ceiling steel */}
      <div className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-black via-[#1d130c] to-[#2a1c12] shadow-[0_8px_20px_rgba(0,0,0,0.6)]" />
      <div className="absolute inset-x-0 top-[22px] chain" />
      <div className="belt absolute left-0 top-[24px] flex w-max gap-24 pl-24">
        {row.map((d, i) => (
          <button
            key={i}
            onClick={() => add(d.id)}
            className="swing group relative flex flex-col items-center text-left"
            style={{ animationDelay: `${(i % items.length) * -0.9}s`, animationDuration: `${5 + (i % 3)}s` }}
            aria-label={`Add ${d.name} to your order slip`}
          >
            {/* hook */}
            <span className="h-14 w-px bg-gold/70" />
            <span className="-mt-px h-2 w-2 rounded-full border border-gold bg-ink" />
            {/* basket */}
            <span className="relative mt-1 block rounded-b-3xl rounded-t-md border border-gold/60 bg-ink/70 px-3 pb-4 pt-3 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)] transition-colors duration-500 group-hover:border-amber group-hover:bg-bark/60">
              <span className="absolute inset-x-1 inset-y-0 bg-[repeating-linear-gradient(135deg,transparent_0_6px,rgba(201,166,107,0.1)_6px_7px)]" />
              <span className="relative block h-28 w-28 overflow-hidden rounded-full border border-gold/40">
                <img src={d.img} alt={d.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </span>
              <span className="relative mt-3 block max-w-[8.5rem] text-center font-display text-[15px] leading-tight text-cream">{d.name}</span>
              <span className="relative mt-1 block text-center font-type text-xs text-amber">₹{d.price}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
