"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The band that holds the barrier tapes. The tapes run on CSS; this adds the controls
 * moving content needs: a pause button, and no running while the band is off screen.
 * (Hover and keyboard focus pause it in CSS, see .tapes in globals.css.)
 */
export default function Tapes({ label, pause, play, children }: { label: string; pause: string; play: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label={label}
      dir="ltr"
      data-paused={paused || offscreen || undefined}
      className="tapes relative overflow-hidden bg-concrete py-14 sm:py-16"
    >
      {children}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? play : pause}
        className="absolute bottom-2 right-4 grid h-10 w-10 place-items-center rounded-[3px] bg-asphalt text-yellow transition hover:bg-ink-2 sm:right-8"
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
    </section>
  );
}
