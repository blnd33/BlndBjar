import type { ReactNode } from "react";

/** Four bolt heads in the corners of a board. */
export function Bolts({ inset = 10 }: { inset?: number }) {
  const at = `${inset}px`;
  return (
    <>
      <span aria-hidden className="bolt" style={{ top: at, insetInlineStart: at }} />
      <span aria-hidden className="bolt" style={{ top: at, insetInlineEnd: at }} />
      <span aria-hidden className="bolt" style={{ bottom: at, insetInlineStart: at }} />
      <span aria-hidden className="bolt" style={{ bottom: at, insetInlineEnd: at }} />
    </>
  );
}

/** A thin chevron used as the arrow on plaques and links; flips for Arabic. */
export function Arrow({ className = "h-4 w-4", back = false }: { className?: string; back?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden className={`${className} ${back ? "-scale-x-100 rtl:scale-x-100" : "rtl:-scale-x-100"}`}>
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  );
}

/** The amber site beacon with its label, for live projects. */
export function Live({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-[3px] bg-asphalt px-2.5 py-1 font-mono text-[11px] font-medium text-board">
      <span className="beacon still" aria-hidden />
      {children}
    </span>
  );
}

/** Architect's level marker: a triangle sitting on a line. */
export function Datum({ className = "h-4 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 16" aria-hidden className={className}>
      <path d="M2 1h16L10 12z" fill="var(--blue)" />
      <path d="M0 15h20" stroke="var(--blue)" strokeWidth="1.5" />
    </svg>
  );
}

/** A dimension line with end ticks and a label, like on a drawing. */
export function Dimension({ label, vertical = false, className = "" }: { label: string; vertical?: boolean; className?: string }) {
  if (vertical) {
    return (
      <div aria-hidden className={`relative flex w-6 flex-col items-center ${className}`}>
        <span className="h-px w-4 bg-blue" />
        <span data-reveal="draw-y" suppressHydrationWarning className="w-px flex-1 bg-blue" />
        <span className="h-px w-4 bg-blue" />
        <span className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap bg-board px-1 font-mono text-[11px] text-blue [writing-mode:vertical-rl]">
          {label}
        </span>
      </div>
    );
  }
  return (
    <div aria-hidden className={`relative flex h-6 items-center ${className}`}>
      <span className="h-4 w-px bg-blue" />
      <span data-reveal="draw-x" suppressHydrationWarning className="h-px flex-1 bg-blue" />
      <span className="h-4 w-px bg-blue" />
      <span className="absolute start-1/2 -translate-x-1/2 bg-board px-2 font-mono text-[11px] text-blue rtl:translate-x-1/2">{label}</span>
    </div>
  );
}
