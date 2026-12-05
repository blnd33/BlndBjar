"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProjectCover from "@/components/ProjectCover";
import BrandLogo from "@/components/BrandLogo";
import { SectionHeading, TiltCard } from "@/components/ui";
import type { Project } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

function ProjectCard({ project, index, large = false }: { project: Project; index: number; large?: boolean }) {
  const { t, path } = useI18n();
  return (
    <Link href={path(`/projects/${project.slug}`)} data-cursor={t.projects.cursorView} className="block h-full">
      <TiltCard max={5} className="h-full rounded-3xl border border-line bg-bg-elev/70 p-3 transition-colors hover:border-accent/40">
        <div className={`relative overflow-hidden rounded-2xl ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
          <ProjectCover project={project} sizes={large ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"} />
          <span className="absolute start-3 top-3 rounded-full border border-white/10 bg-black/60 px-3 py-1 font-mono text-[11px] backdrop-blur">
            {t.categories[project.category]}
          </span>
          {project.logo && project.images.length > 0 && (
            <BrandLogo
              src={project.logo}
              alt={t.project.logo(project.client ?? project.title)}
              bg={project.logoBg}
              className="absolute bottom-3 start-3 h-14 w-14 rounded-2xl p-2 shadow-lg"
            />
          )}
          {project.liveUrl && (
            <span className="absolute end-3 top-3 flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-black/60 px-3 py-1 font-mono text-[11px] text-emerald-300 backdrop-blur">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              {t.projects.live}
            </span>
          )}
        </div>
        <div className="flex items-start justify-between gap-4 p-4">
          <div>
            <p className="mb-1 font-mono text-xs text-muted">
              {String(index + 1).padStart(2, "0")} · {project.year}
            </p>
            <h3 className={`font-display font-semibold ${large ? "text-2xl" : "text-xl"}`}>{project.title}</h3>
            <p className="mt-2 line-clamp-2 text-sm text-muted">{project.summary}</p>
            <ul dir="ltr" className="mt-4 flex flex-wrap gap-1.5 rtl:justify-end">
              {project.stack.slice(0, 4).map((s) => (
                <li key={s} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-fg/70">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-black">
            <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45" />
          </span>
        </div>
      </TiltCard>
    </Link>
  );
}

/** Cards shown before "Show all": 2 large + 6 small fills the grid evenly. */
const INITIAL_COUNT = 8;

export default function Projects() {
  const { t, content } = useI18n();
  const { projects } = content;
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))] as ("All" | Project["category"])[], [projects]);
  const [active, setActive] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);
  const list = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading index="03" label={t.projects.label} title={t.projects.title} />

      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label={t.projects.filterAria}>
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`relative rounded-full px-4 py-2 font-mono text-xs transition-colors ${
              active === c ? "text-black" : "text-muted hover:text-fg"
            }`}
          >
            {active === c && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
            )}
            <span className="relative">{c === "All" ? t.projects.all : t.categories[c]}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="grid gap-6 md:grid-cols-6">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => {
            // First two cards are large (3 cols each), the rest are 2 cols
            const large = i < 2;
            return (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={large ? "md:col-span-3" : "md:col-span-2"}
              >
                <ProjectCard project={p} index={projects.indexOf(p)} large={large} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {filtered.length > INITIAL_COUNT && (
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => {
              if (showAll) window.__lenis?.scrollTo("#projects", { offset: -80 });
              setShowAll((v) => !v);
            }}
            className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-mono text-sm text-muted transition hover:border-accent hover:text-accent"
          >
            {showAll ? t.projects.showLess : t.projects.showAll(filtered.length)}
            <span className={`transition ${showAll ? "rotate-180" : "group-hover:translate-y-0.5"}`}>↓</span>
          </button>
        </div>
      )}
    </section>
  );
}
