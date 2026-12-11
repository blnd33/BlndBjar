import Image from "next/image";
import { Reveal, SectionTitle } from "@/components/ui";
import { Datum } from "@/components/world";
import type { Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import { getContent } from "@/i18n/content";

/** The career as a site schedule: one ruled line per milestone, a blue level line drawn down the side. */
export default function Journey({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].journey;
  const { timeline } = getContent(lang);

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionTitle id="journey-title" className="mb-14 max-w-3xl">
        {t.title}
      </SectionTitle>

      <ol className="relative">
        <span aria-hidden data-reveal="draw-y" suppressHydrationWarning className="absolute bottom-0 start-[0.6rem] top-0 w-0.5 bg-blue md:start-[11.1rem]" />
        {timeline.map((item, i) => (
          <Reveal
            as="li"
            key={item.year + item.title}
            delay={Math.min(i, 4) * 0.05}
            className="relative grid gap-x-8 border-b border-rule py-7 ps-9 first:border-t md:grid-cols-[10rem_1fr] md:ps-0"
          >
            <span dir="ltr" className="font-mono text-base font-semibold text-blue md:pt-1 md:text-end rtl:text-right md:rtl:text-left">
              {item.year}
            </span>
            <Datum className="absolute start-0 top-8 h-3.5 w-5 md:start-[10.5rem]" />
            <div className="mt-2 flex gap-4 md:mt-0 md:ps-10">
              {item.logo && (
                <Image
                  src={item.logo}
                  alt=""
                  width={52}
                  height={52}
                  className={`h-12 w-12 shrink-0 rounded-[3px] ring-1 ring-rule ${item.logoBg === "dark" ? "bg-asphalt object-contain p-1.5" : "bg-white object-cover"}`}
                />
              )}
              <div className="min-w-0">
                <h3 className="type-board text-2xl leading-tight sm:text-[1.75rem]">{item.title}</h3>
                <p className="mt-0.5 text-sm font-medium text-ink-2">
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noreferrer" className="underline decoration-rule hover:text-blue hover:decoration-blue">
                      {item.place}
                    </a>
                  ) : (
                    item.place
                  )}
                </p>
                <p className="mt-2 max-w-2xl leading-relaxed text-ink">{item.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
