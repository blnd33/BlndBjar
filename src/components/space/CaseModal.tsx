"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import ProjectCover from "@/components/ProjectCover";
import { brandAccent, clearLogo, inkFor, siteLabel } from "@/space/case";
import { useSpace } from "./useSpace";

const SHOT_MS = 4200;

/**
 * A project's case, staged in its own brand: its screenshots and colors fill the
 * background, its logo (without its box) floats over them, and its website is one click away.
 * Escape or Close shuts it; focus returns where it was. Left/right arrows change the screenshot.
 */
export default function CaseModal({ slug, onClose }: { slug: string | null; onClose: () => void }) {
  const { s, t, content, path } = useSpace();
  const project = content.projects.find((p) => p.slug === slug);
  // keep the last project on screen while the stage fades out
  const [last, setLast] = useState(project);
  if (project && project !== last) setLast(project);
  const p = project ?? last;
  const open = !!project;

  const [shot, setShot] = useState(0);
  const [shown, setShown] = useState(slug);
  if (slug && slug !== shown) {
    setShown(slug);
    setShot(0);
  }
  const shots = p?.images ?? [];

  const close = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (shots.length < 2 || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      const forward = (e.key === "ArrowRight") !== (document.documentElement.dir === "rtl");
      setShot((n) => (n + (forward ? 1 : shots.length - 1)) % shots.length);
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open, onClose, shots.length]);

  // the screenshots take turns on their own, unless motion is reduced
  useEffect(() => {
    if (!open || shots.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setShot((n) => (n + 1) % shots.length), SHOT_MS);
    return () => clearInterval(id);
  }, [open, shots.length, shot]);

  const style = p
    ? ({ "--b1": p.colors[0], "--b2": p.colors[1], "--acc": brandAccent(p.colors), "--ink": inkFor(brandAccent(p.colors)) } as CSSProperties)
    : undefined;
  const logo = p?.logo && clearLogo(p.logo);
  const phone = p?.mobileImages?.[0];
  const site = p?.liveUrl && siteLabel(p.liveUrl);

  return (
    <div className="case" data-open={open} role="dialog" aria-modal="true" aria-labelledby="case-title" aria-hidden={!open} inert={!open} style={style} data-ui>
      {p && (
        <>
          <div className="case-bg" aria-hidden>
            {shots.map((src, i) => (
              <div key={src} className="case-bg-shot" data-on={i === shot}>
                <Image src={src} alt="" fill sizes="100vw" />
              </div>
            ))}
            <i className="case-aura a" />
            <i className="case-aura b" />
            {logo ? (
              <span className="case-mark">
                <Image src={logo} alt="" fill sizes="70vw" />
              </span>
            ) : (
              <span className="case-word">{p.title}</span>
            )}
            <i className="case-scrim" />
            <i className="case-grain" />
          </div>

          <div className="case-copy">
            {logo && (
              <div className="case-logo rise" style={{ "--d": 1 } as CSSProperties}>
                <Image src={logo} alt={p.client ?? p.title} fill sizes="260px" />
              </div>
            )}
            <p className="eyebrow rise" style={{ "--d": 2 } as CSSProperties}>
              {t.categories[p.category]} · {p.year}
            </p>
            <h2 id="case-title" className="rise" style={{ "--d": 3 } as CSSProperties}>
              {p.title}
            </h2>
            <p className="lede rise" style={{ "--d": 4 } as CSSProperties}>
              {p.summary}
            </p>
            {p.facts && (
              <div className="facts rise" style={{ "--d": 5 } as CSSProperties}>
                {p.facts.map((f) => (
                  <div key={f.label}>
                    <b dir="ltr">{f.value}</b>
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
            )}
            <ul className="chips rise" style={{ "--d": 6 } as CSSProperties} dir="ltr">
              {p.stack.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="ctas rise" style={{ "--d": 7 } as CSSProperties}>
              {p.liveUrl && (
                <a className="sbtn case-visit" href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                  {s.modal.visit} <b dir="ltr">{site}</b> ↗
                </a>
              )}
              <Link className="sbtn" href={path(`/projects/${p.slug}`)}>
                {s.modal.full}
              </Link>
            </div>
          </div>

          <div className="case-show">
            <div className="case-browser">
              <div className="case-bar" dir="ltr">
                <i />
                <i />
                <i />
                {p.liveUrl ? (
                  <a className="case-url" href={p.liveUrl} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
                    <span aria-hidden>🔒</span> {site} <span aria-hidden>↗</span>
                  </a>
                ) : (
                  <span className="case-url">{p.title}</span>
                )}
              </div>
              <div className="case-screen group">
                {shots.length ? (
                  shots.map((src, i) => (
                    <div key={src} className="case-frame" data-on={i === shot}>
                      <Image src={src} alt={i === shot ? p.title : ""} fill sizes="(max-width: 860px) 92vw, 46vw" />
                    </div>
                  ))
                ) : (
                  <ProjectCover project={p} sizes="(max-width: 860px) 92vw, 46vw" />
                )}
              </div>
            </div>
            {phone && (
              <div className="case-phone">
                <Image src={phone} alt="" fill sizes="150px" />
              </div>
            )}
            {shots.length > 1 && (
              <div className="case-thumbs">
                {shots.map((src, i) => (
                  <button key={src} type="button" aria-label={s.modal.shot(i + 1)} aria-current={i === shot} onClick={() => setShot(i)}>
                    <Image src={src} alt="" fill sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}
      <button ref={close} type="button" className="sbtn close" onClick={onClose}>
        {s.modal.close} ✕
      </button>
    </div>
  );
}
