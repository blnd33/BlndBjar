"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useI18n } from "@/i18n/I18nProvider";

export type BillboardItem = { src: string; title: string; detail?: string };

const SLATS = 9;
/** One full wave: 1s per slat plus the 55ms stagger across the slats (see .tv-slat). */
const WAVE_MS = 1000 + (SLATS - 1) * 55 + 60;

/** Which item each of the three prism faces shows, so the face turning into view is always ready. */
function faceItems(step: number, count: number) {
  const faces = [0, 0, 0];
  // the previous, current and next steps each own one face; the third face is hidden at the back
  for (const s of [step - 1, step, step + 1]) faces[((s % 3) + 3) % 3] = ((s % count) + count) % count;
  return faces;
}

/**
 * A roadside tri-vision billboard: vertical slats are triangular prisms that turn in a wave
 * to change the picture. Pauses when off screen, on hover, on focus and with the pause button.
 * With reduced motion the picture changes as a plain cut, more slowly, and can still be paused.
 */
export default function TriVision({
  items,
  label,
  interval = 3800,
  className = "",
  plate = true,
  framed = false,
  active,
  as: Tag = "figure",
}: {
  items: BillboardItem[];
  label: string;
  interval?: number;
  className?: string;
  plate?: boolean;
  /** Set the slats in an asphalt window frame with the caption on a board below. */
  framed?: boolean;
  /** Controlled mode: turn only while true (a card that plays on hover or focus). Leave unset to autoplay. */
  active?: boolean;
  /** "div" when the billboard sits inside a link or another figure. */
  as?: "figure" | "div";
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  // the caption changes mid-wave, when the new picture is half in view
  const [shown, setShown] = useState(0);
  const [turning, setTurning] = useState(false);
  const lastTurn = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    if (ref.current) io.observe(ref.current);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  const controlled = active !== undefined;
  const running = items.length > 1 && visible && (controlled ? active : !hovered && !paused);
  useEffect(() => {
    if (!running) return;
    // never start a wave while the last one is still turning, so no face changes in view
    const turn = () => {
      const now = performance.now();
      if (now - lastTurn.current < WAVE_MS) return;
      lastTurn.current = now;
      setStep((s) => s + 1);
    };
    // a hover-played card turns at once, like a GIF starting
    const first = controlled ? window.setTimeout(turn, 80) : 0;
    const id = window.setInterval(turn, reduced ? 6000 : controlled ? 1700 : interval);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [running, interval, controlled, reduced]);

  useEffect(() => {
    if (step === 0) return;
    const on = window.setTimeout(() => setTurning(true), 0);
    const caption = window.setTimeout(() => setShown(step), reduced ? 0 : 600);
    const off = window.setTimeout(() => setTurning(false), WAVE_MS);
    return () => {
      window.clearTimeout(on);
      window.clearTimeout(caption);
      window.clearTimeout(off);
    };
  }, [step, reduced]);

  const faces = faceItems(step, items.length);
  const Caption = Tag === "figure" ? "figcaption" : "div";
  const at = (n: number) => items[((n % items.length) + items.length) % items.length];
  const current = at(step);
  const captioned = at(shown);

  return (
    <Tag className={className}>
      <div className={framed ? "rounded-[6px] bg-asphalt p-2.5 shadow-[inset_0_2px_0_rgba(255,255,255,0.08),0_24px_40px_-24px_rgba(23,24,26,0.8)] sm:p-3" : ""}>
      <div
        ref={ref}
        role="img"
        aria-label={`${label}. ${t.hero.nowShowing}: ${current.title}`}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className="trivision aspect-[16/10] w-full"
        data-turning={turning || undefined}
        dir="ltr"
        style={{ "--n": SLATS } as CSSProperties}
      >
        {Array.from({ length: SLATS }, (_, i) => (
          <div key={i} className="tv-slat" style={{ "--i": i, "--step": step } as CSSProperties}>
            {faces.map((item, f) => (
              <div
                key={f}
                className="tv-face"
                style={{ "--f": f, backgroundImage: `url("${items[item].src}")` } as CSSProperties}
              />
            ))}
          </div>
        ))}
      </div>
      </div>

      {plate && (
        <Caption className={`flex items-center justify-between gap-3 ${framed ? "board mx-auto -mt-0.5 w-[94%] rounded-t-none px-4 pb-3 pt-2" : "mt-3"}`}>
          <span className="min-w-0">
            <span className="block text-xs text-ink-2">{t.hero.nowShowing}</span>
            <span key={captioned.title} className="type-board block truncate text-lg leading-tight" aria-live="off">
              {captioned.title}
              {captioned.detail && (
                <span dir="ltr" className="ms-2 font-mono text-xs font-normal text-ink-2">
                  {captioned.detail}
                </span>
              )}
            </span>
          </span>
          {items.length > 1 && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={paused ? t.hero.play : t.hero.pause}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-[3px] border-2 border-asphalt text-asphalt transition hover:bg-asphalt hover:text-yellow"
            >
              {paused ? (
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                  <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                  <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" fill="currentColor" />
                </svg>
              )}
            </button>
          )}
        </Caption>
      )}
    </Tag>
  );
}
