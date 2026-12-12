import { useEffect, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Providers, useAmbience } from "./lib/store";
import { usePath } from "./lib/router";
import { Atmosphere } from "./components/Atmosphere";
import { Gate } from "./components/Gate";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { SoundConsole } from "./components/SoundConsole";
import { OrderSlip } from "./components/OrderSlip";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Story from "./pages/Story";
import Gallery from "./pages/Gallery";
import Locations from "./pages/Locations";
import Reserve from "./pages/Reserve";

const ROUTES: Record<string, { Page: ComponentType; title: string }> = {
  "/": { Page: Home, title: "Welcome" },
  "/menu": { Page: Menu, title: "The Menu" },
  "/story": { Page: Story, title: "The Factory" },
  "/gallery": { Page: Gallery, title: "Gallery" },
  "/locations": { Page: Locations, title: "Locations" },
  "/reserve": { Page: Reserve, title: "Reserve" },
};

const SLATS = 7;

function Shell() {
  const path = usePath();
  const { setSound } = useAmbience();
  const [entered, setEntered] = useState(false);
  const [shown, setShown] = useState(path);
  const [cover, setCover] = useState(false);
  const shownRef = useRef(path);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    document.body.style.overflow = entered ? "" : "hidden";
  }, [entered]);

  // roller-shutter page transition
  useEffect(() => {
    if (path === shownRef.current) return;
    setCover(true);
    const swap = setTimeout(() => {
      shownRef.current = path;
      setShown(path);
      window.scrollTo(0, 0);
    }, 900);
    const open = setTimeout(() => setCover(false), 1100);
    return () => {
      clearTimeout(swap);
      clearTimeout(open);
    };
  }, [path]);

  const route = ROUTES[shown] ?? ROUTES["/"];
  const target = (ROUTES[path] ?? ROUTES["/"]).title;
  const Page = route.Page;

  useEffect(() => {
    document.title = shown === "/" ? "Brooklyn Food Factory — Industrial Café · Airoli · Dombivli · Kharghar" : `${route.title} · Brooklyn Food Factory`;
  }, [shown, route.title]);

  return (
    <>
      <Atmosphere />

      <AnimatePresence>
        {!entered && (
          <Gate
            onEnter={(withSound) => {
              if (withSound) setSound(true);
              setEntered(true);
            }}
          />
        )}
      </AnimatePresence>

      {entered && (
        <>
          <Nav />
          <main key={shown} className="relative z-10">
            <Page />
          </main>
          <Footer />
          <SoundConsole />
          <OrderSlip />
        </>
      )}

      {/* shutter */}
      <div className={`fixed inset-0 z-[90] flex flex-col ${cover ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden>
        {Array.from({ length: SLATS }).map((_, i) => (
          <motion.div
            key={i}
            className="relative flex-1 border-b border-gold/10 bg-gradient-to-b from-[#1c110a] to-roast"
            initial={false}
            animate={{ scaleY: cover ? 1 : 0 }}
            style={{ transformOrigin: cover ? "top" : "bottom" }}
            transition={{ duration: 0.55, delay: i * 0.055, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-x-0 bottom-0 h-px bg-amber/30" />
          </motion.div>
        ))}
        <motion.div
          className="pointer-events-none absolute inset-0 grid place-items-center"
          initial={false}
          animate={{ opacity: cover ? 1 : 0, y: cover ? 0 : 10 }}
          transition={{ duration: 0.5, delay: cover ? 0.45 : 0 }}
        >
          <span className="font-display text-5xl font-light italic text-amber md:text-7xl">{target}</span>
        </motion.div>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Providers>
      <Shell />
    </Providers>
  );
}
