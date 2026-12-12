import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRANCHES, IMG, LINKS } from "../data/content";
import { Arrow, Button, Eyebrow, PageHero, ease } from "../components/ui";
import { monsoon } from "../lib/rain";
import { Logo } from "../components/Logo";
import { cn } from "../utils/cn";

const SLOTS = ["12:00", "13:30", "15:00", "17:00", "18:30", "20:00", "21:30", "22:30"];
const OCCASIONS = ["Just us", "Birthday", "Date night", "Squad", "Family"];

const fmtTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

export default function Reserve() {
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const [f, setF] = useState({ branch: BRANCHES[0].id, date: today, time: "20:00", guests: 2, name: "", phone: "", occasion: "Just us", note: "" });
  const [err, setErr] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));
  const branch = BRANCHES.find((b) => b.id === f.branch)!;

  const dateLabel = useMemo(() => {
    const d = new Date(f.date + "T00:00:00");
    return isNaN(+d) ? "—" : d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  }, [f.date]);

  const summary = `Table request — Brooklyn Food Factory, ${branch.name}\nName: ${f.name}\nPhone: ${f.phone}\nDate: ${dateLabel}\nTime: ${fmtTime(f.time)}\nGuests: ${f.guests}\nOccasion: ${f.occasion}${f.note ? `\nNote: ${f.note}` : ""}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setErr("Tell us your name so we can write it on the ticket.");
    if (!/^[+\d][\d\s-]{8,}$/.test(f.phone.trim())) return setErr("Add a valid phone number (at least 9 digits).");
    if (f.date < today) return setErr("That date has already passed — pick today or later.");
    setErr(null);
    monsoon.ding();
    setDone("BFF-" + Math.floor(1000 + Math.random() * 9000));
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      <PageHero eyebrow="Reserve" title="Save a seat under the bulbs." italic={["bulbs."]} text="Choose a branch, a time and a crowd. Watch your table ticket take shape as you go." image={IMG.rain} />

      <section className="mx-auto grid max-w-[1400px] gap-16 px-6 pb-32 md:px-12 lg:grid-cols-12">
        <form onSubmit={submit} className="space-y-12 lg:col-span-7" noValidate>
          <Field n="01" label="Which branch?">
            <div className="grid gap-3 sm:grid-cols-3">
              {BRANCHES.map((b) => (
                <button type="button" key={b.id} onClick={() => set("branch", b.id)} className={cn("rounded-xl border p-5 text-left transition-all duration-500", f.branch === b.id ? "border-amber bg-amber/10 shadow-[0_0_40px_-10px_rgba(240,176,74,0.6)]" : "border-gold/20 hover:border-gold/60")}>
                  <span className="font-display text-xl">{b.name}</span>
                  <span className="block text-[11px] uppercase tracking-[0.22em] text-gold">{b.area}</span>
                </button>
              ))}
            </div>
          </Field>

          <Field n="02" label="When?">
            <div className="grid gap-6 sm:grid-cols-[220px_1fr]">
              <input type="date" min={today} value={f.date} onChange={(e) => set("date", e.target.value)} className="rounded-xl border border-gold/25 bg-transparent px-5 py-4 text-cream outline-none [color-scheme:dark] focus:border-amber" aria-label="Date" />
              <div className="flex flex-wrap gap-2">
                {SLOTS.map((t) => (
                  <button type="button" key={t} onClick={() => set("time", t)} className={cn("rounded-full border px-4 py-3 font-type text-sm transition-all duration-500", f.time === t ? "border-amber bg-amber text-ink" : "border-gold/25 text-cream/75 hover:border-amber")}>
                    {fmtTime(t)}
                  </button>
                ))}
              </div>
            </div>
          </Field>

          <Field n="03" label="How many?">
            <div className="flex items-center gap-6">
              <button type="button" onClick={() => set("guests", Math.max(1, f.guests - 1))} className="grid h-14 w-14 place-items-center rounded-full border border-gold/40 text-2xl hover:border-amber hover:text-amber" aria-label="Fewer guests">
                −
              </button>
              <span className="font-display w-16 text-center text-6xl font-light text-amber">{f.guests}</span>
              <button type="button" onClick={() => set("guests", Math.min(20, f.guests + 1))} className="grid h-14 w-14 place-items-center rounded-full border border-gold/40 text-2xl hover:border-amber hover:text-amber" aria-label="More guests">
                +
              </button>
              <span className="text-[11px] uppercase tracking-[0.24em] text-cream/50">{f.guests === 1 ? "guest" : "guests"}</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {OCCASIONS.map((o) => (
                <button type="button" key={o} onClick={() => set("occasion", o)} className={cn("rounded-full border px-5 py-2 text-[12px] uppercase tracking-[0.16em] transition-all duration-500", f.occasion === o ? "border-amber text-amber" : "border-gold/20 text-cream/60 hover:border-gold/60")}>
                  {o}
                </button>
              ))}
            </div>
          </Field>

          <Field n="04" label="Who's coming?">
            <div className="grid gap-6 sm:grid-cols-2">
              <Input label="Name" value={f.name} onChange={(v) => set("name", v)} placeholder="Your name" autoComplete="name" />
              <Input label="Phone" value={f.phone} onChange={(v) => set("phone", v)} placeholder="+91 98xxx xxxxx" autoComplete="tel" type="tel" />
            </div>
            <div className="mt-6">
              <Input label="Anything we should know? (optional)" value={f.note} onChange={(v) => set("note", v)} placeholder="Window seat, a birthday cake, allergies…" />
            </div>
          </Field>

          <AnimatePresence>
            {err && (
              <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl border border-ember/50 bg-ember/10 px-5 py-4 text-sm text-cream" role="alert">
                {err}
              </motion.p>
            )}
          </AnimatePresence>

          <Button type="submit">
            Stamp my ticket <Arrow />
          </Button>
        </form>

        {/* live ticket */}
        <div className="lg:col-span-5">
          <div className="sticky top-28">
            <motion.div layout className="ticket-notch paper relative rounded-2xl p-8 pb-10 text-[#2a1a10] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.95)]" style={{ ["--notch" as string]: "64%" }}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-type text-[11px] uppercase tracking-[0.3em] text-[#7a5a3a]">Table ticket</p>
                  <h3 className="font-display text-4xl font-semibold italic leading-none">{branch.name}</h3>
                </div>
                <Logo size={62} />
              </div>
              <div className="my-6 border-t-2 border-dashed border-[#2a1a10]/30" />
              <dl className="grid grid-cols-2 gap-y-6 font-type">
                <Cell l="Date" v={dateLabel} />
                <Cell l="Time" v={fmtTime(f.time)} />
                <Cell l="Guests" v={String(f.guests)} />
                <Cell l="Occasion" v={f.occasion} />
              </dl>
              <div className="my-6 border-t-2 border-dashed border-[#2a1a10]/30" />
              <div className="font-type">
                <p className="text-[11px] uppercase tracking-widest text-[#7a5a3a]">Name on the table</p>
                <p className="font-display mt-1 min-h-[2.5rem] text-3xl">{f.name || <span className="text-[#2a1a10]/25">Your name</span>}</p>
              </div>
              <div className="mt-6 flex h-10 items-end gap-[3px] opacity-70" aria-hidden>
                {Array.from({ length: 46 }).map((_, i) => (
                  <span key={i} className="bg-[#2a1a10]" style={{ width: i % 3 === 0 ? 3 : 1.5, height: `${40 + ((i * 37) % 60)}%` }} />
                ))}
              </div>

              <AnimatePresence>
                {done && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 grid place-items-center rounded-2xl bg-[#f1e4c8]/80 backdrop-blur-[2px]">
                    <div className="stamp rotate-[-9deg] rounded-md border-4 border-[#c4472b] px-6 py-3 text-center font-type uppercase tracking-[0.2em] text-[#c4472b]">
                      <span className="block text-3xl">Noted</span>
                      <span className="block text-sm">{done}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <AnimatePresence>
              {done && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="mt-8 rounded-2xl border border-gold/25 bg-roast/80 p-6">
                  <Eyebrow>One last step</Eyebrow>
                  <p className="mt-4 text-sm font-light leading-relaxed text-cream/70">
                    Your ticket is ready. To lock the table, send these details to the {branch.name} branch — copy them and DM us on Instagram, or hand over the ticket at the door.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Button onClick={copy}>{copied ? "Copied ✓" : "Copy details"}</Button>
                    <Button href={LINKS.instagram} variant="ghost">
                      Open Instagram
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ n, label, children }: { n: string; label: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-6 flex items-baseline gap-4">
        <span className="font-type text-sm text-amber">{n}</span>
        <span className="font-display text-3xl font-light">{label}</span>
      </legend>
      {children}
    </fieldset>
  );
}

function Input({ label, value, onChange, placeholder, type = "text", autoComplete }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; autoComplete?: string }) {
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-[0.26em] text-gold">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} type={type} autoComplete={autoComplete} className="mt-2 w-full border-b border-gold/30 bg-transparent py-3 text-lg font-light text-cream outline-none transition-colors placeholder:text-cream/25 focus:border-amber" />
    </label>
  );
}

function Cell({ l, v }: { l: string; v: string }) {
  return (
    <div>
      <dt className="text-[11px] uppercase tracking-widest text-[#7a5a3a]">{l}</dt>
      <dd className="mt-1 text-lg">{v}</dd>
    </div>
  );
}
