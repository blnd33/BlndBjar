import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/site";
import { localePath, type Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import { getContent, getLocalizedProject } from "@/i18n/content";
import ProjectCover from "@/components/ProjectCover";
import TechStack from "@/components/TechStack";
import Gallery from "@/components/Gallery";
import { captionFor } from "@/lib/captions";
import BrandLogo from "@/components/BrandLogo";
import TriVision from "@/components/TriVision";
import { Reveal } from "@/components/ui";
import { Arrow, Bolts } from "@/components/world";

export function projectParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function projectMetadata(lang: Lang, slug: string): Metadata {
  const project = getLocalizedProject(lang, slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { languages: { en: `/projects/${slug}`, ar: `/ar/projects/${slug}` } },
  };
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

/** Placeholder shown for a split second during client navigation while the project streams in. */
function ProjectSkeleton() {
  return (
    <div className="hoarding min-h-[70vh] pt-16" aria-hidden>
      <div className="mx-auto max-w-7xl animate-pulse px-5 pt-16 sm:px-8">
        <div className="mb-8 h-10 w-36 rounded-[3px] bg-asphalt/15" />
        <div className="h-16 w-3/4 rounded-[3px] bg-asphalt/15 sm:h-24" />
        <div className="mt-6 h-5 w-1/2 rounded-[3px] bg-asphalt/15" />
      </div>
    </div>
  );
}

/** A project's page, in either language. `slug` is a promise so the page can stream. */
export default function ProjectView({ lang, slug }: { lang: Lang; slug: Promise<string> }) {
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectDetails lang={lang} slug={slug} />
    </Suspense>
  );
}

const domainOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");
/** Unwritten placeholder text never reaches a visitor. */
const isWritten = (text: string) => text.trim() !== "" && !/^todo\b/i.test(text.trim());

async function ProjectDetails({ lang, slug: slugPromise }: { lang: Lang; slug: Promise<string> }) {
  const slug = await slugPromise;
  const project = getLocalizedProject(lang, slug);
  if (!project) notFound();

  const t = dictionaries[lang];
  const list = getContent(lang).projects;
  const index = list.findIndex((p) => p.slug === slug);
  const next = list[(index + 1) % list.length];

  const sections = [
    { label: t.project.overview, text: project.overview },
    { label: t.project.challenge, text: project.challenge },
    { label: t.project.solution, text: project.solution },
  ].filter((s) => isWritten(s.text));

  const shots = project.images.map((src) => ({ src, title: captionFor(src, lang) }));

  return (
    <article>
      <header className="first-screen hoarding pt-16">
        <div className="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-5 pb-16 pt-10 sm:px-8 lg:grid-cols-12 lg:pb-20">
          <div className="lg:col-span-7">
            <Link href={localePath(lang, "/#projects")} className="plaque plaque-light mb-10 min-h-10 py-2 text-sm">
              <Arrow back />
              {t.project.allProjects}
            </Link>
            {project.logo && (
              <Reveal className="mb-6">
                <BrandLogo src={project.logo} alt={t.project.logo(project.client ?? project.title)} bg={project.logoBg} className="h-20 w-20 p-2.5" size={80} priority />
              </Reveal>
            )}
            <Reveal as="h1" kind="wipe" className="type-wide text-balance text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.95] text-asphalt">
              {project.title}
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-asphalt sm:text-xl">{project.summary}</p>
            </Reveal>
            <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="plaque text-base">
                  {t.project.liveSite}
                  <Arrow />
                </a>
              )}
              {project.repoUrl && (
                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="plaque plaque-light text-base">
                  <GithubIcon className="h-4 w-4" /> {t.project.sourceCode}
                </a>
              )}
            </Reveal>
          </div>

          <Reveal kind="board" delay={0.2} className="board board-frame self-end p-6 sm:p-7 lg:col-span-5">
            <Bolts inset={9} />
            <dl className="board-rows text-[15px]">
              {project.client && (
                <div>
                  <dt>{t.project.client}</dt>
                  <dd className="font-semibold">{project.client}</dd>
                </div>
              )}
              <div>
                <dt>{t.project.type}</dt>
                <dd className="font-semibold">{t.categories[project.category]}</dd>
              </div>
              <div>
                <dt>{t.project.year}</dt>
                <dd className="font-mono font-semibold">{project.year}</dd>
              </div>
              <div>
                <dt>{t.project.myRole}</dt>
                <dd className="font-semibold">{project.role}</dd>
              </div>
              {project.liveUrl && (
                <div>
                  <dt>{t.project.handover}</dt>
                  <dd>
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" dir="ltr" className="font-mono font-semibold text-blue underline">
                      {domainOf(project.liveUrl)}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </Reveal>
        </div>
        <div className="tape-edge h-3.5" aria-hidden />
      </header>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto -mt-px max-w-5xl pt-14">
          {shots.length >= 2 ? (
            <TriVision items={shots} label={t.project.screens(project.title)} framed />
          ) : (
            <div className="rounded-[6px] bg-asphalt p-2.5 sm:p-3">
              <div className="group relative aspect-[16/10] overflow-hidden rounded-[2px]">
                <ProjectCover project={project} priority sizes="(max-width: 1100px) 100vw, 1024px" />
              </div>
            </div>
          )}
        </Reveal>

        <div className="mt-24 grid grid-cols-1 gap-14 lg:grid-cols-12">
          <aside className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <Reveal kind="board" className="board p-6">
              <h2 className="type-board mb-4 text-2xl">{t.project.keyFeatures}</h2>
              <ul className="space-y-2.5">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 text-[15px] leading-snug">
                    <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rotate-45 bg-yellow ring-1 ring-asphalt" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>

          <div className="space-y-14 lg:col-span-8">
            {sections.map((s) => (
              <Reveal as="section" key={s.label}>
                <h2 className="type-board mb-3 text-3xl sm:text-4xl">{s.label}</h2>
                <p className="max-w-[68ch] text-lg leading-relaxed text-ink">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-28 space-y-28">
          {project.stack.length > 0 && <TechStack lang={lang} stack={project.stack} />}
          {project.usedBy && (
            <section aria-labelledby="used-by">
              <h2 id="used-by" className="type-board mb-6 text-4xl sm:text-5xl">
                {t.project.usedBy}
              </h2>
              <ul className="flex flex-wrap gap-4">
                {project.usedBy.map((b, i) => (
                  <Reveal as="li" kind="board" key={b.name} delay={i * 0.08} className="board flex items-center gap-4 py-3 pe-6 ps-3">
                    <BrandLogo src={b.logo} alt={t.project.logo(b.name)} bg={b.logoBg} className="h-14 w-14 p-1.5" />
                    <span className="type-board text-xl">{b.name}</span>
                  </Reveal>
                ))}
              </ul>
            </section>
          )}
          <Gallery title={project.title} images={project.images.slice(1)} mobileImages={project.mobileImages} />
        </div>
      </div>

      <Link href={localePath(lang, `/projects/${next.slug}`)} className="group mt-28 block bg-asphalt text-board">
        <div className="tape-edge h-2.5" aria-hidden />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-14 sm:px-8 sm:py-20">
          <div className="min-w-0">
            <p className="mb-2 text-sm font-semibold text-board/70">{t.project.nextProject}</p>
            <p className="type-wide truncate text-4xl text-yellow transition-transform duration-500 group-hover:translate-x-2 rtl:group-hover:-translate-x-2 sm:text-6xl">
              {next.title}
            </p>
          </div>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[3px] bg-yellow text-asphalt transition group-hover:bg-board">
            <Arrow className="h-6 w-6" />
          </span>
        </div>
      </Link>
    </article>
  );
}
