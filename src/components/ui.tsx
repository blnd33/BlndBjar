import type { ComponentPropsWithoutRef, CSSProperties, ElementType, ReactNode } from "react";

type RevealKind = "rise" | "board" | "wipe" | "draw-x" | "draw-y";

/**
 * Plays an entrance when the element scrolls into view (see the reveal script in RootShell).
 * Content is visible without JavaScript and with reduced motion. Works in server and client components.
 */
export function Reveal<T extends ElementType = "div">({
  as,
  kind = "rise",
  delay = 0,
  className,
  style,
  children,
  ...rest
}: {
  as?: T;
  kind?: RevealKind;
  delay?: number;
  className?: string;
  children?: ReactNode;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      data-reveal={kind}
      className={className}
      style={{ ...(style as object), "--d": `${Math.round(delay * 1000)}ms` } as CSSProperties}
      suppressHydrationWarning
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** A section heading in the board voice, uncovered like a panel sliding off. */
export function SectionTitle({ children, id, className = "", tone = "ink" }: { children: ReactNode; id?: string; className?: string; tone?: "ink" | "light" }) {
  return (
    <Reveal
      as="h2"
      kind="wipe"
      id={id}
      className={`type-board text-balance text-[2.6rem] leading-[0.95] sm:text-6xl md:text-7xl ${tone === "light" ? "text-board" : "text-ink"} ${className}`}
    >
      {children}
    </Reveal>
  );
}
