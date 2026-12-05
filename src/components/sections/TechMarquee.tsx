import { skills } from "@/data/site";
import type { Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <ul className={`flex shrink-0 gap-4 pr-4 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {doubled.map((s, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="whitespace-nowrap rounded-full border border-line bg-bg-elev/60 px-5 py-2.5 font-mono text-sm text-muted transition hover:border-accent hover:text-accent"
          >
            <span className="mr-2 text-accent">◆</span>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TechMarquee({ lang }: { lang: Lang }) {
  const half = Math.ceil(skills.marquee.length / 2);
  return (
    <section aria-label={dictionaries[lang].marqueeAria} dir="ltr" className="space-y-4 border-y border-line py-10">
      <Row items={skills.marquee.slice(0, half)} />
      <Row items={skills.marquee.slice(half)} reverse />
    </section>
  );
}
