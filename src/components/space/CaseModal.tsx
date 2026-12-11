"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import ProjectCover from "@/components/ProjectCover";
import { useSpace } from "./useSpace";
import { LogoTile } from "./slides/Slide";

/** A project's quick view over the scene. Escape or Close shuts it; focus returns where it was. */
export default function CaseModal({ slug, onClose }: { slug: string | null; onClose: () => void }) {
  const { s, t, content, path } = useSpace();
  const project = content.projects.find((p) => p.slug === slug);
  const close = useRef<HTMLButtonElement>(null);
  const opener = useRef<Element | null>(null);
  const open = !!project;

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open, onClose]);

  return (
    <div className="case" data-open={open} role="dialog" aria-modal="true" aria-labelledby="case-title" aria-hidden={!open} inert={!open} data-ui>
      <button ref={close} type="button" className="sbtn close" onClick={onClose}>
        {s.modal.close} ✕
      </button>
      {project && (
        <>
          <div className="shot group">
            <ProjectCover project={project} sizes="(max-width: 860px) 100vw, 55vw" />
          </div>
          <div>
            {project.logo && <LogoTile src={project.logo} alt="" bg={project.logoBg} className="badge" size={64} />}
            <p className="eyebrow" style={{ marginTop: 22 }}>
              {t.categories[project.category]} · {project.year}
            </p>
            <h2 id="case-title">{project.title}</h2>
            <p className="lede">{project.summary}</p>
            <ul className="chips" dir="ltr">
              {project.stack.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="ctas">
              <Link className="sbtn hot" href={path(`/projects/${project.slug}`)}>
                {s.modal.full}
              </Link>
              {project.liveUrl && (
                <a className="sbtn" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  {s.modal.visit} ↗
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
