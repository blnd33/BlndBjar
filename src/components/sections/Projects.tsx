"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCover from "@/components/ProjectCover";
import BrandLogo from "@/components/BrandLogo";
import TriVision from "@/components/TriVision";
import { Reveal, SectionTitle } from "@/components/ui";
import { Arrow, Bolts, Live } from "@/components/world";
import type { Project } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

/** One bolted project board: the window into the work, then the board's ruled facts. */
function ProjectBoard({ project, large = false }: { project: Project; large?: boolean }) {
  const { t, path } = useI18n();
  const [active, setActive] = useState(false);
  const shots = project.images.length >= 2 ? project.images.map((src) => ({ src, title: project.title })) : null;
  const on = () => setActive(true);
  const off = () => setActive(false);

  return (
    <Link
      href={path(`/projects/${project.slug}`)}
      aria-label={t.projects.open(project.title)}
      onPointerEnter={on}
      onPointerLeave={off}
      onFocus={on}
      onBlur={off}
      className="board group flex h-full flex-col p-3 transition-transform duration-[250ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
    >
      <Bolts inset={6} />
      <div className={`relative overflow-hidden rounded-[2px] bg-asphalt ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        {large && shots ? (
          <div aria-hidden className="absolute inset-0">
            <TriVision as="div" items={shots} label="" plate={false} active={active} className="h-full [&_.trivision]:h-full" />
          </div>
        ) : (
          <ProjectCover project={project} sizes={large ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"} />
        )}
        {project.liveUrl && (
          <span className="absolute start-3 top-3">
            <Live>{t.projects.live}</Live>
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex items-center gap-3">
          {project.logo && <BrandLogo src={project.logo} alt="" bg={project.logoBg} className="h-11 w-11 p-1.5" />}
          <h3 className={`type-board leading-[1.02] ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{project.title}</h3>
        </div>
        <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-ink-2">{project.summary}</p>
        <dl className="board-rows mt-4 text-sm">
          {project.client && (
            <div>
              <dt>{t.projects.client}</dt>
              <dd className="font-medium">{project.client}</dd>
            </div>
          )}
          <div>
            <dt>{t.projects.type}</dt>
            <dd className="font-medium">
              {t.categories[project.category]} <span className="font-mono text-ink-2">· {project.year}</span>
            </dd>
          </div>
          <div>
            <dt>{t.projects.builtWith}</dt>
            <dd dir="ltr" className="truncate font-mono text-[13px] rtl:text-right">
              {project.stack.slice(0, 3).join(" · ")}
            </dd>
          </div>
        </dl>
        <span className="mt-auto flex justify-end pt-4">
          <span className="grid h-10 w-10 place-items-center rounded-[3px] bg-asphalt text-yellow transition duration-300 group-hover:bg-yellow group-hover:text-asphalt">
            <Arrow />
          </span>
        </span>
      </div>
    </Link>
  );
}

/** Boards shown before "Show all": 2 large + 6 small fills the grid evenly. */
const INITIAL_COUNT = 8;

export default function Projects() {
  const { t, content } = useI18n();
  const { projects } = content;
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((p) => p.category)))] as ("All" | Project["category"])[], [projects]);
  const [active, setActive] = useState<string>("All");
  const [showAll, setShowAll] = useState(false);
  // once the visitor filters or expands, boards enter through Framer only, not the scroll reveal too
  const [touched, setTouched] = useState(false);
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);
  const list = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative scroll-mt-20 mx-auto max-w-7xl px-5 pb-28 pt-10 sm:px-8 sm:pb-36">
      <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <SectionTitle id="projects-title" className="lg:col-span-7">
          {t.projects.title}
        </SectionTitle>
        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="max-w-md text-lg leading-relaxed text-ink-2">{t.projects.intro}</p>
        </Reveal>
      </div>

      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label={t.projects.filterAria}>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => {
              setActive(c);
              setShowAll(false);
              setTouched(true);
            }}
            className={`min-h-10 rounded-[3px] px-4 text-sm font-semibold transition ${
              active === c ? "bg-asphalt text-yellow" : "bg-board text-ink ring-1 ring-rule hover:ring-asphalt"
            }`}
          >
            {c === "All" ? t.projects.all : t.categories[c]}
          </button>
        ))}
      </div>

      <ul className="relative grid gap-6 md:grid-cols-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => {
            // the first two boards are large (3 columns each), the rest take 2
            const large = i < 2;
            return (
              <motion.li
                // a board that changes size is swapped, never stretched
                key={`${p.slug}-${large ? "l" : "s"}`}
                layout="position"
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: (i % 6) * 0.03, ease: [0.16, 1, 0.3, 1] } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ layout: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
                className={large ? "md:col-span-3" : "md:col-span-2"}
              >
                <Reveal kind="board" delay={(i % 3) * 0.08} className="h-full" data-in={touched ? "" : undefined}>
                  <ProjectBoard project={p} large={large} />
                </Reveal>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      {filtered.length > INITIAL_COUNT && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => {
              if (showAll) {
                if (window.__lenis) window.__lenis.scrollTo("#projects", { offset: -80 });
                else document.getElementById("projects")?.scrollIntoView();
              }
              setShowAll((v) => !v);
              setTouched(true);
            }}
            aria-expanded={showAll}
            className="plaque plaque-light"
          >
            {showAll ? t.projects.showLess : t.projects.showAll(filtered.length)}
          </button>
        </div>
      )}
    </section>
  );
}
