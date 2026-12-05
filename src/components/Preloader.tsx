"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";

/** Intro screen: counts to 100, shows the name, then slides away. Shown once per browser session. */
export default function Preloader() {
  const { t, content } = useI18n();
  const { profile } = content;
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const seen = sessionStorage.getItem("preloader-seen");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is browser-only
      setShow(false);
      return;
    }
    window.__lenis?.stop();
    const start = performance.now();
    const duration = 1800;
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(step);
      else
        setTimeout(() => {
          sessionStorage.setItem("preloader-seen", "1");
          setShow(false);
          window.__lenis?.start();
        }, 350);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-bg p-6 sm:p-10"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between font-mono text-xs text-muted">
            <span>{t.preloader.init}</span>
            <span>{profile.role}</span>
          </div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="font-display text-5xl font-bold tracking-tight sm:text-7xl md:text-8xl"
            >
              {profile.name.split(" ").map((w, i) => (
                <span key={w} className={i === 0 ? "text-gradient" : ""}>
                  {w}{" "}
                </span>
              ))}
            </motion.h1>
          </div>

          <div className="flex items-end justify-between">
            <div className="h-px flex-1 bg-line">
              <div className="h-px bg-accent transition-[width] duration-75" style={{ width: `${count}%` }} />
            </div>
            <span dir="ltr" className="ms-6 font-display text-6xl font-bold tabular-nums sm:text-8xl">
              {count}
              <span className="text-accent">%</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
