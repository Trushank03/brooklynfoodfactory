import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { monsoon } from "./rain";
import { byId } from "../data/content";

/* ───────────── ambience (sound, rain, light) ───────────── */
type Theme = "dark" | "light";
type Ambience = {
  sound: boolean;
  setSound: (on: boolean) => void;
  volume: number;
  setVolume: (v: number) => void;
  thunder: boolean;
  setThunder: (on: boolean) => void;
  rainFx: boolean;
  setRainFx: (on: boolean) => void;
  light: number;
  setLight: (v: number) => void;
  theme: Theme;
  toggleTheme: () => void;
};

const AmbienceCtx = createContext<Ambience>(null!);
export const useAmbience = () => useContext(AmbienceCtx);

/* ───────────── order slip ───────────── */
type Order = {
  lines: Record<string, number>;
  add: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  total: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  slipNo: string | null;
  send: (meta: { name: string; table: string }) => void;
  reset: () => void;
};

const OrderCtx = createContext<Order>(null!);
export const useOrder = () => useContext(OrderCtx);

export function Providers({ children }: { children: ReactNode }) {
  const [sound, setSoundState] = useState(false);
  const [volume, setVolumeState] = useState(0.55);
  const [thunder, setThunderState] = useState(true);
  const [rainFx, setRainFx] = useState(true);
  const [light, setLight] = useState(0.85);
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("bff-theme");
    return saved === "dark" ? "dark" : "light";
  });
  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      window.localStorage.setItem("bff-theme", next);
      return next;
    });
  }, []);

  const setSound = useCallback((on: boolean) => {
    setSoundState(on);
    if (on) void monsoon.start();
    else monsoon.stop();
  }, []);
  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    monsoon.setVolume(v);
  }, []);
  const setThunder = useCallback((on: boolean) => {
    setThunderState(on);
    monsoon.setThunder(on);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--light", String(light));
  }, [light]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  // pause the storm when the tab is hidden
  useEffect(() => {
    const on = () => {
      if (document.hidden) monsoon.stop();
      else if (sound) void monsoon.start();
    };
    document.addEventListener("visibilitychange", on);
    return () => document.removeEventListener("visibilitychange", on);
  }, [sound]);

  const [lines, setLines] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const [slipNo, setSlipNo] = useState<string | null>(null);

  const add = useCallback((id: string) => {
    monsoon.tick(1700);
    setLines((l) => ({ ...l, [id]: (l[id] ?? 0) + 1 }));
  }, []);
  const dec = useCallback((id: string) => {
    monsoon.tick(900);
    setLines((l) => {
      const n = (l[id] ?? 0) - 1;
      const c = { ...l };
      if (n <= 0) delete c[id];
      else c[id] = n;
      return c;
    });
  }, []);
  const remove = useCallback((id: string) => {
    setLines((l) => {
      const c = { ...l };
      delete c[id];
      return c;
    });
  }, []);
  const clear = useCallback(() => setLines({}), []);

  const { count, total } = useMemo(() => {
    let c = 0;
    let t = 0;
    for (const [id, q] of Object.entries(lines)) {
      c += q;
      t += q * byId(id).price;
    }
    return { count: c, total: t };
  }, [lines]);

  const send = useCallback(() => {
    monsoon.ding();
    setSlipNo("BFF-" + String(Math.floor(100 + Math.random() * 900)));
  }, []);
  const reset = useCallback(() => {
    setSlipNo(null);
    setLines({});
  }, []);

  const amb = useMemo(
    () => ({ sound, setSound, volume, setVolume, thunder, setThunder, rainFx, setRainFx, light, setLight, theme, toggleTheme }),
    [sound, setSound, volume, setVolume, thunder, setThunder, rainFx, light, theme, toggleTheme],
  );
  const ord = useMemo(
    () => ({ lines, add, dec, remove, clear, count, total, open, setOpen, slipNo, send, reset }),
    [lines, add, dec, remove, clear, count, total, open, slipNo, send, reset],
  );

  return (
    <AmbienceCtx.Provider value={amb}>
      <OrderCtx.Provider value={ord}>{children}</OrderCtx.Provider>
    </AmbienceCtx.Provider>
  );
}
