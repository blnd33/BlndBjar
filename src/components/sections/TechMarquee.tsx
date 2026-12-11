import { skills } from "@/data/site";
import type { Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import Tapes from "@/components/Tapes";

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden className="h-3 w-3 shrink-0">
      <path d="M2 1.5 7 6l-5 4.5M6 1.5 11 6l-5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

/** One strip of barrier tape, printed with the stack and running along the street. */
function Tape({ items, dark = false, reverse = false, className = "" }: { items: string[]; dark?: boolean; reverse?: boolean; className?: string }) {
  const run = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-6 pe-6">
      {items.map((s) => (
        <li key={s} className="flex items-center gap-6 whitespace-nowrap">
          <span className="type-board text-xl sm:text-2xl">{s}</span>
          <Chevron />
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={`tape relative flex overflow-hidden py-2.5 shadow-[0_10px_20px_-14px_rgba(0,0,0,0.6)] ${dark ? "bg-asphalt text-yellow" : "bg-yellow text-asphalt"} ${className}`}
    >
      <div aria-hidden className="tape-edge absolute inset-x-0 top-0 h-[5px]" />
      <div className={`tape-run flex ${reverse ? "reverse" : ""}`}>
        {run(false)}
        {run(true)}
      </div>
      <div aria-hidden className="tape-edge absolute inset-x-0 bottom-0 h-[5px]" />
    </div>
  );
}

export default function TechMarquee({ lang }: { lang: Lang }) {
  const half = Math.ceil(skills.marquee.length / 2);
  const t = dictionaries[lang];
  return (
    <Tapes label={t.tapeAria} pause={t.tapePause} play={t.tapePlay}>
      <Tape items={skills.marquee.slice(half)} dark reverse className="-mx-4 rotate-[1.6deg]" />
      <Tape items={skills.marquee.slice(0, half)} className="-mx-4 -mt-3 -rotate-[1.8deg]" />
    </Tapes>
  );
}
