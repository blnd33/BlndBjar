"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Reveal } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { captionFor } from "@/lib/captions";

type Shot = { src: string; caption: string; mobile: boolean };

/**
 * Screenshot gallery: desktop shots as drawing sheets with a title block, phone shots in phone frames.
 * Any shot opens full size in a viewer that holds keyboard focus, answers the arrow keys and Escape,
 * and hands focus back to the shot that opened it.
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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shots.length) % shots.length)), [shots.length]);
  const close = useCallback(() => {
    setOpen(null);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (open === null) return;
    window.__lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      // arrows follow reading direction: in Arabic the next shot is to the left
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
      // keep Tab inside the viewer
      if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>("button"));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
    };
    // re-run only when the viewer opens or closes, not on every step
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open === null, step, rtl, close]);

  if (shots.length === 0) return null;
  const desktop = shots.filter((s) => !s.mobile);
  const mobile = shots.filter((s) => s.mobile);
  const current = open === null ? null : shots[open];
  const show = (s: Shot, el: HTMLElement) => {
    openerRef.current = el;
    setOpen(shots.indexOf(s));
  };

  return (
    <section aria-labelledby="gallery">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2 id="gallery" className="type-board text-4xl sm:text-5xl">
          {g.title}
        </h2>
        <p className="font-mono text-sm text-ink-2">{g.count(desktop.length, mobile.length)}</p>
      </div>

      {desktop.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2">
          {desktop.map((s, i) => (
            <Reveal key={s.src} kind="board" delay={(i % 2) * 0.08} className={desktop.length % 2 === 1 && i === 0 ? "sm:col-span-2" : ""}>
              <button
                type="button"
                onClick={(e) => show(s, e.currentTarget)}
                aria-label={g.open(s.caption)}
                className="board group block w-full p-2 text-start transition-transform duration-[250ms] hover:-translate-y-1"
              >
                <span className="relative block aspect-[16/10] overflow-hidden rounded-[2px] bg-asphalt">
                  <Image
                    src={s.src}
                    alt={`${title}: ${s.caption}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 600px"
                    className="object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-2 flex items-center justify-between gap-3 border-t-2 border-asphalt px-1 pt-2">
                  <span className="type-board text-lg">{s.caption}</span>
                  <span dir="ltr" className="font-mono text-[11px] text-ink-2">
                    {String(i + 1).padStart(2, "0")} / {String(desktop.length).padStart(2, "0")}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      )}

      {mobile.length > 0 && (
        <ul className="mt-12 flex flex-wrap justify-center gap-6 sm:justify-start">
          {mobile.map((s, i) => (
            <Reveal as="li" key={s.src} delay={i * 0.08}>
              <button type="button" onClick={(e) => show(s, e.currentTarget)} aria-label={g.open(`${s.caption} · ${g.onMobile}`)} className="group block text-center">
                <span className="relative block w-[176px] rounded-[1.6rem] bg-asphalt p-2 shadow-[0_18px_30px_-18px_rgba(23,24,26,0.7)] transition-transform duration-[250ms] group-hover:-translate-y-1 sm:w-[196px]">
                  <span aria-hidden className="absolute left-1/2 top-3.5 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/20" />
                  <span className="relative block aspect-[390/844] overflow-hidden rounded-[1.2rem]">
                    <Image src={s.src} alt={`${title}: ${s.caption} · ${g.onMobile}`} fill sizes="200px" className="object-cover object-top" />
                  </span>
                </span>
                <span className="mt-3 block text-sm font-medium text-ink-2">
                  {s.caption} · {g.mobile}
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      )}

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            key="lightbox"
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-asphalt/95 p-4 sm:p-12"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={`${title}: ${current.caption}`}
          >
            {/* next and previous swap the picture at once: no dip to the dark backdrop between shots */}
            <div
              key={current.src}
              className={`relative ${current.mobile ? "aspect-[390/844] h-full max-h-[82vh]" : "aspect-[16/10] w-full max-w-6xl"}`}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={current.src} alt={`${title}: ${current.caption}`} fill sizes="100vw" className="rounded-[3px] object-contain" />
            </div>

            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-[3px] bg-yellow px-3 py-1 text-sm font-semibold text-asphalt">
              {current.caption}
              {current.mobile && ` · ${g.mobile}`} — <span dir="ltr">{open + 1} / {shots.length}</span>
            </p>
            <button
              ref={closeRef}
              type="button"
              aria-label={g.close}
              onClick={close}
              className="absolute end-4 top-4 grid h-12 w-12 place-items-center rounded-[3px] bg-yellow text-asphalt transition hover:bg-board"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            {shots.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label={g.prev}
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  className="absolute start-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-[3px] bg-board text-asphalt transition hover:bg-yellow"
                >
                  <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
                </button>
                <button
                  type="button"
                  aria-label={g.next}
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  className="absolute end-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-[3px] bg-board text-asphalt transition hover:bg-yellow"
                >
                  <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden />
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
