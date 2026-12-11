import { TechLogo } from "@/components/TechStack";
import { getTech } from "@/data/tech";
import { Reveal, SectionTitle } from "@/components/ui";
import { Bolts, Datum, Dimension } from "@/components/world";
import type { Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import { getContent } from "@/i18n/content";

function Chips({ items }: { items: string[] }) {
  return (
    <ul dir="ltr" className="flex flex-wrap gap-1.5 rtl:justify-end">
      {items.map((it) => (
        <li key={it} className="inline-flex items-center gap-1.5 rounded-[2px] bg-board px-2 py-1 text-[13px] font-medium ring-1 ring-blue/30">
          {getTech(it).icon && <TechLogo icon={getTech(it).icon} className="h-3.5 w-3.5" />}
          {it}
        </li>
      ))}
    </ul>
  );
}

/** One level of the building section: its datum and name on one side, what it is built from on the other. */
function Level({ datum, name, group, items, delay, decor = false }: { datum: string; name: string; group: string; items: string[]; delay: number; decor?: boolean }) {
  return (
    <div className="relative grid gap-3 px-4 py-5 sm:grid-cols-[11rem_1fr] sm:px-6">
      <Reveal delay={delay} className="flex items-start gap-2">
        <Datum className="mt-1 h-3.5 w-4 shrink-0" />
        <span>
          <span dir="ltr" className="block font-mono text-[11px] text-blue">
            {datum}
          </span>
          <span className="type-board block text-lg leading-tight">{name}</span>
          <span className="block text-xs text-ink-2">{group}</span>
        </span>
      </Reveal>
      <Reveal delay={delay + 0.08} className={decor ? "sm:pe-32" : ""}>
        <Chips items={items} />
      </Reveal>
    </div>
  );
}

/** About: who builds it, beside an architect's section through a project, from roof plant to foundation. */
export default function About({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].about;
  const { about, skills } = getContent(lang);
  const [frontend, backend, database, tools] = skills.groups;
  const levels = t.levels;

  return (
    <section id="about" aria-labelledby="about-title" className="relative mx-auto grid grid-cols-1 max-w-7xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <SectionTitle id="about-title">{t.title}</SectionTitle>
        <div className="mt-8 space-y-5">
          {about.paragraphs.map((p, i) => (
            <Reveal key={p} delay={0.08 * i}>
              <p className="max-w-[34rem] text-lg leading-relaxed text-ink">{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal kind="board" delay={0.2} className="board mt-8 inline-block px-5 py-4">
          <span className="block text-xs text-ink-2">{t.education}</span>
          <span className="type-board block text-xl">{about.education.school}</span>
          <span className="block text-sm text-ink-2">
            {about.education.degree} · {about.education.year}
          </span>
        </Reveal>
      </div>

      <Reveal as="figure" kind="board" delay={0.1} className="board blueprint relative self-start lg:col-span-7">
        <Bolts inset={8} />
        <div className="flex">
          <div className="min-w-0 flex-1">
            {/* roof plant */}
            <Level datum="+3" name={levels[3]} group={tools.title} items={tools.items} delay={0.15} />
            <span data-reveal="draw-x" suppressHydrationWarning className="block h-[3px] bg-blue" />
            {/* floors and facade: a window grid behind the frontend */}
            <div className="relative">
              <div aria-hidden className="absolute inset-y-3 end-4 hidden w-28 grid-cols-3 gap-1.5 sm:grid">
                {Array.from({ length: 9 }, (_, i) => (
                  <span key={i} className="border border-blue/40 bg-blue/5" />
                ))}
              </div>
              <Level datum="+2" name={levels[0]} group={frontend.title} items={frontend.items} delay={0.3} decor />
            </div>
            <span data-reveal="draw-x" suppressHydrationWarning style={{ "--d": "150ms" } as React.CSSProperties} className="block h-[3px] bg-blue" />
            {/* frame: columns behind the back end */}
            <div className="relative">
              <div aria-hidden className="absolute bottom-7 end-4 top-0 hidden w-28 justify-between sm:flex">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className="w-1.5 bg-blue/25" />
                ))}
              </div>
              <Level datum="+1" name={levels[1]} group={backend.title} items={backend.items} delay={0.45} decor />
            </div>
            {/* ground line, then the foundation below it */}
            <div className="relative">
              <span data-reveal="draw-x" suppressHydrationWarning style={{ "--d": "300ms" } as React.CSSProperties} className="block h-[5px] bg-asphalt" />
              <span dir="ltr" className="absolute -top-5 end-4 font-mono text-[11px] text-blue">
                ±0.00
              </span>
            </div>
            <div className="hatch">
              <Level datum="-1" name={levels[2]} group={database.title} items={database.items} delay={0.6} />
            </div>
          </div>
          <Dimension vertical label={t.fullStack} className="hidden border-s border-blue/20 py-5 sm:flex sm:w-10" />
        </div>
        <figcaption className="flex items-center justify-between gap-4 border-t-2 border-blue px-4 py-2.5 text-blue sm:px-6">
          <span className="type-board text-base">{t.drawing}</span>
          <span dir="ltr" className="font-mono text-[11px]">
            A-201 · 1:100
          </span>
        </figcaption>
      </Reveal>
    </section>
  );
}
