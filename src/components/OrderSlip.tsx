import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { byId } from "../data/content";
import { useOrder } from "../lib/store";
import { VegMark } from "./ui";
import { go } from "../lib/router";

/** Paper order slip drawer. "Send it down the belt" is a pre-order planner — the slip is shown at the branch. */
export function OrderSlip() {
  const o = useOrder();
  const [name, setName] = useState("");
  const [table, setTable] = useState("");
  const ids = Object.keys(o.lines);
  const now = new Date();

  return (
    <AnimatePresence>
      {o.open && (
        <>
          <motion.div
            key="bd"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => o.setOpen(false)}
            className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm"
          />
          <motion.aside
            key="panel"
            initial={{ x: "105%", rotate: 2 }}
            animate={{ x: 0, rotate: 0 }}
            exit={{ x: "105%", rotate: 2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 right-0 top-0 z-[71] flex w-full max-w-[440px] flex-col"
            role="dialog"
            aria-label="Order slip"
          >
            <div className="paper relative m-3 flex flex-1 flex-col overflow-hidden rounded-sm text-[#2a1a10] shadow-[0_40px_100px_-10px_rgba(0,0,0,0.9)] sm:m-5">
              {/* torn top */}
              <div className="h-3 w-full bg-[radial-gradient(circle_at_6px_0,transparent_5px,#f1e4c8_5.5px)] bg-[length:12px_12px]" />
              <div className="flex items-start justify-between px-7 pt-4">
                <div>
                  <p className="font-type text-[11px] uppercase tracking-[0.3em] text-[#7a5a3a]">Brooklyn Food Factory</p>
                  <h2 className="font-display text-4xl font-semibold italic leading-none">Order Slip</h2>
                  <p className="mt-2 font-type text-xs text-[#7a5a3a]">
                    {now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} · write it, hang it, watch it glide
                  </p>
                </div>
                <button onClick={() => o.setOpen(false)} className="grid h-9 w-9 place-items-center rounded-full border border-[#2a1a10]/30 transition-colors hover:bg-[#2a1a10] hover:text-[#f1e4c8]" aria-label="Close slip">
                  ✕
                </button>
              </div>

              {o.slipNo ? (
                <Sent slipNo={o.slipNo} name={name} table={table} total={o.total} onDone={() => { o.reset(); o.setOpen(false); }} />
              ) : (
                <>
                  <div className="mx-7 mt-5 border-t-2 border-dashed border-[#2a1a10]/30" />
                  <div className="flex-1 overflow-y-auto px-7 py-4">
                    {ids.length === 0 ? (
                      <div className="grid h-full place-items-center py-10 text-center">
                        <div>
                          <p className="font-display text-2xl italic">Nothing scribbled yet.</p>
                          <p className="mx-auto mt-2 max-w-[18rem] font-type text-sm text-[#7a5a3a]">Pick a few plates from the menu and they'll land here.</p>
                          <button
                            onClick={() => { o.setOpen(false); go("/menu"); }}
                            className="mt-6 rounded-full bg-[#2a1a10] px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#f1e4c8] transition-transform hover:scale-105"
                          >
                            Browse the menu
                          </button>
                        </div>
                      </div>
                    ) : (
                      <ul className="space-y-1">
                        <AnimatePresence initial={false}>
                          {ids.map((id) => {
                            const d = byId(id);
                            const q = o.lines[id];
                            return (
                              <motion.li
                                layout
                                key={id}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="flex items-center gap-3 border-b border-dotted border-[#2a1a10]/30 py-3">
                                  <VegMark veg={d.veg} />
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate font-display text-lg leading-tight">{d.name}</p>
                                    <p className="font-type text-xs text-[#7a5a3a]">₹{d.price} each</p>
                                  </div>
                                  <div className="flex items-center gap-2 font-type">
                                    <button onClick={() => o.dec(id)} className="grid h-7 w-7 place-items-center rounded-full border border-[#2a1a10]/40 hover:bg-[#2a1a10] hover:text-[#f1e4c8]" aria-label="Less">
                                      −
                                    </button>
                                    <span className="w-5 text-center">{q}</span>
                                    <button onClick={() => o.add(id)} className="grid h-7 w-7 place-items-center rounded-full border border-[#2a1a10]/40 hover:bg-[#2a1a10] hover:text-[#f1e4c8]" aria-label="More">
                                      +
                                    </button>
                                  </div>
                                  <span className="w-16 text-right font-type text-sm">₹{d.price * q}</span>
                                </div>
                              </motion.li>
                            );
                          })}
                        </AnimatePresence>
                      </ul>
                    )}
                  </div>

                  {ids.length > 0 && (
                    <div className="border-t-2 border-dashed border-[#2a1a10]/30 px-7 pb-6 pt-4">
                      <div className="grid grid-cols-2 gap-3">
                        <label className="block">
                          <span className="font-type text-[11px] uppercase tracking-widest text-[#7a5a3a]">Name</span>
                          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="mt-1 w-full border-b border-[#2a1a10]/40 bg-transparent py-1.5 font-type text-sm outline-none placeholder:text-[#2a1a10]/30 focus:border-[#c4472b]" />
                        </label>
                        <label className="block">
                          <span className="font-type text-[11px] uppercase tracking-widest text-[#7a5a3a]">Table no.</span>
                          <input value={table} onChange={(e) => setTable(e.target.value)} placeholder="e.g. 12" className="mt-1 w-full border-b border-[#2a1a10]/40 bg-transparent py-1.5 font-type text-sm outline-none placeholder:text-[#2a1a10]/30 focus:border-[#c4472b]" />
                        </label>
                      </div>
                      <div className="mt-5 flex items-end justify-between">
                        <span className="font-type text-xs uppercase tracking-widest text-[#7a5a3a]">
                          Total
                          <br />
                          <span className="normal-case tracking-normal">excl. taxes</span>
                        </span>
                        <span className="font-display text-4xl font-semibold">₹{o.total}</span>
                      </div>
                      <button
                        onClick={() => o.send({ name, table })}
                        className="group relative mt-5 w-full overflow-hidden rounded-sm bg-[#2a1a10] py-4 text-[12px] uppercase tracking-[0.26em] text-[#f1e4c8]"
                      >
                        <span className="absolute inset-0 -translate-x-full bg-[#c4472b] transition-transform duration-500 group-hover:translate-x-0" />
                        <span className="relative">Send it down the belt →</span>
                      </button>
                      <button onClick={o.clear} className="mt-3 w-full text-center font-type text-xs text-[#7a5a3a] underline-offset-4 hover:underline">
                        Tear up this slip
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Sent({ slipNo, name, table, total, onDone }: { slipNo: string; name: string; table: string; total: number; onDone: () => void }) {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-8 text-center">
      {/* chain + travelling basket */}
      <div className="absolute inset-x-0 top-6 chain opacity-70" />
      <motion.div
        initial={{ x: "-120%" }}
        animate={{ x: "520%" }}
        transition={{ duration: 3.2, ease: "easeInOut" }}
        className="absolute left-0 top-6 flex flex-col items-center"
      >
        <span className="h-10 w-px bg-[#2a1a10]/70" />
        <span className="rounded-b-xl border-2 border-[#2a1a10] bg-[#e9d5a8] px-3 py-2 font-type text-xs">{slipNo}</span>
      </motion.div>

      <div className="stamp mt-16 rotate-[-9deg] rounded-md border-4 border-[#c4472b] px-6 py-2 font-type text-2xl uppercase tracking-[0.2em] text-[#c4472b]">On the belt</div>
      <h3 className="mt-8 font-display text-4xl font-semibold italic">Slip {slipNo}</h3>
      <p className="mt-3 max-w-xs font-type text-sm leading-relaxed text-[#5b3f26]">
        {name ? `${name}, your` : "Your"} order {table ? `for table ${table} ` : ""}totals <b>₹{total}</b>. Show this slip to your server at the branch and we'll fire it up.
      </p>
      <p className="mt-4 max-w-xs font-type text-[11px] text-[#7a5a3a]">Planner only — orders aren't transmitted online. Hand the slip over at the table.</p>
      <button onClick={onDone} className="mt-8 rounded-full bg-[#2a1a10] px-8 py-3 text-[11px] uppercase tracking-[0.24em] text-[#f1e4c8] transition-transform hover:scale-105">
        Done
      </button>
    </div>
  );
}
