import Image from "next/image";
import { Code2, Layers, Palette, Plug, Server, Smartphone } from "lucide-react";
import { Reveal, SectionTitle } from "@/components/ui";
import { Arrow } from "@/components/world";
import type { Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import { getContent } from "@/i18n/content";

const icons = { code: Code2, layers: Layers, palette: Palette, smartphone: Smartphone, plug: Plug, server: Server };

/** The builder's board: who Coda Tech is, and the scope of work as a ruled list. */
export default function Agency({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const { agency } = getContent(lang);
  return (
    <section id="agency" aria-labelledby="agency-title" className="relative bg-asphalt text-board">
      <div className="tape-edge h-2.5" aria-hidden />
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionTitle id="agency-title" tone="light">
            {t.agency.title(agency.name)}
          </SectionTitle>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-board/80">{agency.description}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-4">
            {agency.logo && (
              <span className="inline-flex rounded-[3px] bg-black px-5 py-3 ring-1 ring-white/15">
                <Image src={agency.logo} alt={t.project.logo(agency.name)} width={512} height={140} className="h-9 w-auto" />
              </span>
            )}
            {agency.url && (
              <a href={agency.url} target="_blank" rel="noreferrer" className="plaque plaque-yellow">
                {t.agency.visit(agency.name)}
                <Arrow />
              </a>
            )}
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal as="h3" className="type-board mb-4 text-2xl text-yellow">
            {t.agency.scope}
          </Reveal>
          <ul className="border-t border-white/15">
            {agency.services.map((s, i) => {
              const Icon = icons[s.icon as keyof typeof icons] ?? Code2;
              return (
                <Reveal
                  as="li"
                  key={s.title}
                  delay={i * 0.06}
                  className="group grid grid-cols-[2.75rem_1fr] gap-x-4 border-b border-white/15 py-5 transition-colors duration-300 hover:bg-asphalt-2 sm:grid-cols-[2.75rem_14rem_1fr] sm:px-3"
                >
                  <Icon className="mt-0.5 h-7 w-7 text-yellow transition-transform duration-500 group-hover:-rotate-6" aria-hidden />
                  <span className="type-board text-xl leading-tight sm:text-2xl">{s.title}</span>
                  <span className="col-start-2 mt-1 text-[15px] leading-relaxed text-board/75 sm:col-start-3 sm:mt-0">{s.text}</span>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
