"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { Reveal } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { captionsAr } from "@/i18n/dictionary";
import type { Lang } from "@/i18n/config";

type Shot = { src: string; caption: string; mobile: boolean };

/** "/projects/padel-house/mobile-booking.webp" → "Booking" */
function captionFor(src: string, lang: Lang) {
  const name = src.split("/").pop()!.replace(/\.\w+$/, "").replace(/^mobile-/, "");
  const words = name === "cover" ? "home" : name.replace(/-/g, " ");
  if (lang === "ar") return captionsAr[words] ?? words;
  return words.replace(/^\w/, (c) => c.toUpperCase());
}

/**
 * Screenshot gallery: desktop shots in a grid, phone shots in phone frames.
 * Click any shot to open it full size; arrow keys / Esc work in the viewer.
 */
export default function Gallery({ title, images, mobileImages = [] }: { title: string; images: string[]; mobileImages?: string[] }) {
  const { lang, t } = useI18n();
  const g = t.gallery;
  const rtl = lang === "ar";
  const shots: Shot[] = [
    ...images.map((src) => ({ src, caption: captionFor(src, lang), mobile: false })),
    ...mobileImages.map((src) => ({ src, caption: captionFor(src, lang), mobile: true })),
  ];
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);

  useEffect(() => {
    if (open === null) return;
    window.__lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      // arrows follow reading direction: in Arabic the next shot is to the left
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
  }, [open, step, rtl]);

  if (shots.length === 0) return null;
  const desktop = shots.filter((s) => !s.mobile);
  const mobile = shots.filter((s) => s.mobile);
  const current = open === null ? null : shots[open];

  return (
    <section aria-labelledby="gallery">
      <Reveal className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-sm text-accent">{g.label}</p>
          <h2 id="gallery" className="font-display text-3xl font-bold sm:text-4xl">
            {g.title}
          </h2>
        </div>
        <p className="font-mono text-xs text-muted">
          {g.count(desktop.length, mobile.length)}
        </p>
      </Reveal>

      {desktop.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          {desktop.map((s, i) => (
            <Reveal key={s.src} delay={(i % 2) * 0.08} className={desktop.length % 2 === 1 && i === 0 ? "sm:col-span-2" : ""}>
              <button
                onClick={() => setOpen(shots.indexOf(s))}
                data-cursor={g.cursorZoom}
                className="group block w-full overflow-hidden rounded-2xl border border-line bg-bg-elev text-left transition hover:border-accent/50"
              >
                <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-red-400/70" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
                  <span className="h-2 w-2 rounded-full bg-green-400/70" />
                  <span className="ms-2 truncate font-mono text-[11px] text-muted">{s.caption}</span>
                  <Maximize2 className="ms-auto h-3.5 w-3.5 text-muted opacity-0 transition group-hover:opacity-100" />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={s.src}
                    alt={`${title}: ${s.caption}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 560px"
                    className="object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      )}

      {mobile.length > 0 && (
        <div className="mt-10 flex flex-wrap justify-center gap-6 sm:justify-start">
          {mobile.map((s, i) => (
            <Reveal key={s.src} delay={i * 0.08}>
              <button onClick={() => setOpen(shots.indexOf(s))} data-cursor={g.cursorZoom} className="group block text-center">
                <div className="relative w-[180px] rounded-[2rem] border border-line bg-black p-2 shadow-2xl transition group-hover:-translate-y-1 group-hover:border-accent/50 sm:w-[200px]">
                  <div className="absolute left-1/2 top-3.5 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-white/15" />
                  <div className="relative aspect-[390/844] overflow-hidden rounded-[1.5rem]">
                    <Image src={s.src} alt={`${title}: ${s.caption} · ${g.onMobile}`} fill sizes="200px" className="object-cover object-top" />
                  </div>
                </div>
                <p className="mt-3 font-mono text-xs text-muted">{s.caption} · {g.mobile}</p>
              </button>
            </Reveal>
          ))}
        </div>
      )}

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-10"
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${title}: ${current.caption}`}
          >
            <motion.div
              key={current.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className={`relative ${current.mobile ? "h-full max-h-[85vh] aspect-[390/844]" : "aspect-[16/10] w-full max-w-6xl"}`}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={current.src} alt={`${title}: ${current.caption}`} fill sizes="100vw" className="rounded-xl object-contain" />
            </motion.div>

            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-xs text-white/70">
              {current.caption}
              {current.mobile && ` · ${g.mobile}`} — {open + 1} / {shots.length}
            </p>
            <button aria-label={g.close} onClick={() => setOpen(null)} className="absolute end-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20">
              <X className="h-5 w-5" />
            </button>
            {shots.length > 1 && (
              <>
                <button
                  aria-label={g.prev}
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  className="absolute start-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" />
                </button>
                <button
                  aria-label={g.next}
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  className="absolute end-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  <ChevronRight className="h-5 w-5 rtl:-scale-x-100" />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
