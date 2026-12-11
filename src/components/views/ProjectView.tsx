import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/site";
import { localePath, type Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import { getContent, getLocalizedProject } from "@/i18n/content";
import ProjectCover from "@/components/ProjectCover";
import TechStack from "@/components/TechStack";
import Gallery from "@/components/Gallery";
import BrandLogo from "@/components/BrandLogo";
import { Reveal, SplitText } from "@/components/ui";
import PageChrome from "@/components/PageChrome";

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
    <div className="mx-auto max-w-6xl animate-pulse px-6 pt-32 pb-24" aria-hidden>
      <div className="mb-10 h-4 w-28 rounded bg-white/5" />
      <div className="mb-4 h-5 w-48 rounded-full bg-white/5" />
      <div className="h-16 w-3/4 rounded-xl bg-white/5 sm:h-24" />
      <div className="mt-6 h-5 w-1/2 rounded bg-white/5" />
      <div className="mt-14 aspect-[16/9] rounded-3xl bg-white/5" />
    </div>
  );
}

/** A project's page, in either language. `slug` is a promise so the page can stream. */
export default function ProjectView({ lang, slug }: { lang: Lang; slug: Promise<string> }) {
  return (
    <PageChrome lang={lang}>
      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectDetails lang={lang} slug={slug} />
      </Suspense>
    </PageChrome>
  );
}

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
  ];

  return (
    <article className="relative pt-32 pb-24">
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[600px] opacity-50" />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: `${project.colors[0]}22` }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <Link href={localePath(lang, "/#projects")} className="group mb-10 inline-flex items-center gap-2 font-mono text-sm text-muted transition hover:text-accent">
          <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1" /> {t.project.allProjects}
        </Link>

        {project.logo && (
          <Reveal className="mb-6">
            <BrandLogo src={project.logo} alt={t.project.logo(project.client ?? project.title)} bg={project.logoBg} className="h-20 w-20 rounded-3xl p-3" size={80} priority />
          </Reveal>
        )}
        <Reveal className="mb-4 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <span className="rounded-full border border-line px-3 py-1 text-accent">{t.categories[project.category]}</span>
          <span>{project.year}</span>
          {project.client && <span>· {project.client}</span>}
        </Reveal>

        <h1 className="max-w-4xl font-display text-5xl font-bold leading-[1] tracking-tight sm:text-7xl">
          <SplitText text={project.title} animateOnMount />
        </h1>
        <Reveal delay={0.3}>
          <p className="mt-6 max-w-2xl text-lg text-muted">{project.summary}</p>
        </Reveal>

        <Reveal delay={0.4} className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-5 py-3 text-sm font-medium text-black">
              {t.project.liveSite} <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm transition hover:border-accent hover:text-accent">
              <GithubIcon className="h-4 w-4" /> {t.project.sourceCode}
            </a>
          )}
        </Reveal>

        <Reveal delay={0.5} className="group relative mt-14 aspect-[16/9] overflow-hidden rounded-3xl border border-line">
          <ProjectCover project={project} priority sizes="(max-width: 1200px) 100vw, 1152px" />
        </Reveal>

        <div className="mt-20 grid gap-16 md:grid-cols-[1fr_2fr]">
          <aside className="space-y-8 md:sticky md:top-28 md:self-start">
            <Reveal>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-accent">{t.project.myRole}</p>
              <p>{project.role}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">{t.project.keyFeatures}</p>
              <ul className="space-y-2">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-muted">
                    <span className="text-accent">▹</span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          </aside>

          <div className="space-y-14">
            {sections.map((s, i) => (
              <Reveal key={s.label}>
                <p className="mb-3 font-mono text-sm text-accent">
                  0{i + 1}. {s.label}
                </p>
                <p className="text-xl leading-relaxed text-fg/85">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-28 space-y-28">
          {project.stack.length > 0 && <TechStack lang={lang} stack={project.stack} />}
          {project.usedBy && (
            <section aria-labelledby="used-by">
              <Reveal className="mb-6">
                <p className="mb-2 font-mono text-sm text-accent">{t.project.usedByLabel}</p>
                <h2 id="used-by" className="font-display text-3xl font-bold sm:text-4xl">
                  {t.project.usedBy}
                </h2>
              </Reveal>
              <div className="flex flex-wrap gap-4">
                {project.usedBy.map((b, i) => (
                  <Reveal key={b.name} delay={i * 0.08} className="flex items-center gap-4 rounded-2xl border border-line bg-bg-elev/70 py-3 ps-3 pe-6">
                    <BrandLogo src={b.logo} alt={t.project.logo(b.name)} bg={b.logoBg} className="h-16 w-16 rounded-xl p-1.5" />
                    <span className="font-display text-lg font-semibold">{b.name}</span>
                  </Reveal>
                ))}
              </div>
            </section>
          )}
          <Gallery title={project.title} images={project.images.slice(1)} mobileImages={project.mobileImages} />
        </div>

        <Link
          href={localePath(lang, `/projects/${next.slug}`)}
          data-cursor={t.project.cursorNext}
          className="group mt-28 flex items-center justify-between gap-6 rounded-3xl border border-line bg-bg-elev/60 p-8 transition hover:border-accent/50 sm:p-12"
        >
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">{t.project.nextProject}</p>
            <p className="font-display text-3xl font-bold transition group-hover:text-accent sm:text-5xl">{next.title}</p>
          </div>
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-black">
            <ArrowRight className="h-5 w-5 transition group-hover:-rotate-45 rtl:-scale-x-100 rtl:group-hover:rotate-45" />
          </span>
        </Link>
      </div>
    </article>
  );
}
