import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";

export type SlideLayout = "home" | "side" | "deck";

/** One full-screen slide. Hidden slides stay in the HTML (search engines read them) but are inert. */
export function Slide({ index, active, layout, label, children }: { index: number; active: boolean; layout: SlideLayout; label: string; children: ReactNode }) {
  return (
    <section
      id={`slide-${index}`}
      className="slide"
      data-on={active}
      data-layout={layout}
      aria-roledescription="slide"
      aria-label={label}
      aria-hidden={!active}
      inert={!active}
    >
      <div className="stage" data-scroll>
        {children}
      </div>
    </section>
  );
}

/** Stagger index for an entering part (`.in`). */
export const d = (n: number) => ({ "--d": n }) as CSSProperties;

/** Eyebrow, the planet line and a two-part heading (second part bold). */
export function SlideHead({ eyebrow, where, title, big = false, as: Tag = "h2" }: { eyebrow: string; where?: string; title: [string, string]; big?: boolean; as?: "h1" | "h2" }) {
  return (
    <>
      <p className="eyebrow in">{eyebrow}</p>
      {where && <span className="where in">{where}</span>}
      <Tag className={`space-h in${big ? " big" : ""}`} style={d(1)}>
        {title[0]} <strong>{title[1]}</strong>
      </Tag>
    </>
  );
}

/** A picture that reveals like a curtain lifting. */
export function Pic({ src, alt = "", sizes, className = "", delay = 0, position = "top", priority = false, children }: { src: string; alt?: string; sizes: string; className?: string; delay?: number; position?: string; priority?: boolean; children?: ReactNode }) {
  return (
    <figure className={`pic ${className}`} style={d(delay)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover", objectPosition: position }} />
      {children}
    </figure>
  );
}

/** A brand logo on a white or dark tile, as each logo's `logoBg` asks. */
export function LogoTile({ src, alt, bg = "dark", className = "", size = 64 }: { src: string; alt: string; bg?: "light" | "dark"; className?: string; size?: number }) {
  return (
    <span className={`logo-tile ${className}`} data-bg={bg}>
      <Image src={src} alt={alt} width={size} height={size} style={{ width: "78%", height: "78%", objectFit: "contain" }} />
    </span>
  );
}
