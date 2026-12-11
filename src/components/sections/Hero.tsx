"use client";

import Image from "next/image";
import TriVision, { type BillboardItem } from "@/components/TriVision";
import { Reveal } from "@/components/ui";
import { Arrow, Bolts } from "@/components/world";
import { useI18n } from "@/i18n/I18nProvider";

const domainOf = (url?: string) => (url ? new URL(url).hostname.replace(/^www\./, "") : undefined);

export default function Hero() {
  const { t, content } = useI18n();
  const { profile, about, projects } = content;
  const billboard: BillboardItem[] = projects
    .filter((p) => p.images.length > 0 && p.liveUrl)
    .slice(0, 8)
    .map((p) => ({ src: p.images[0], title: p.client ?? p.title, detail: domainOf(p.liveUrl) }));

  return (
    <section id="top" className="first-screen hoarding relative flex min-h-[100svh] flex-col pt-16">
      {/* phones: headline, actions, the billboard, then the name board; desktop: text left, billboard right */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 content-center gap-8 px-5 py-8 sm:gap-10 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10 lg:py-16">
        <div className="lg:col-span-7 lg:row-start-1 lg:self-end">
          <Reveal as="h1" kind="wipe" className="type-wide text-balance text-[clamp(2rem,10vw,2.6rem)] leading-[0.95] text-asphalt lg:text-[clamp(2.4rem,4.5vw,4.5rem)]">
            {t.hero.offer}
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-asphalt sm:mt-6 sm:text-xl">{t.hero.intro}</p>
          </Reveal>

          <Reveal delay={0.25} className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
            <a href="#contact" className="plaque text-base">
              {t.hero.start}
              <Arrow />
            </a>
            <a href="#projects" className="plaque plaque-light text-base">
              {t.hero.seeWork}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-center">
          <TriVision items={billboard} label={t.hero.windowAria} framed />
        </Reveal>

        <Reveal kind="board" delay={0.35} className="board board-frame flex max-w-xl items-center gap-4 p-4 pe-6 sm:gap-5 lg:col-span-7 lg:row-start-2 lg:self-start">
          <Bolts inset={7} />
          {profile.photo && (
            <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[2px] bg-concrete-2 sm:h-24 sm:w-24">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                priority
                sizes="96px"
                className="object-cover"
                style={{ transform: `scale(${profile.photoZoom})`, transformOrigin: profile.photoFocus }}
              />
            </span>
          )}
          <span className="min-w-0">
            <span className="type-board block text-2xl leading-tight sm:text-[1.75rem]">{profile.name}</span>
            <span className="block text-sm text-ink-2">{t.hero.founder}</span>
            <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {about.stats.map((s) => (
                <span key={s.label}>
                  <b dir="ltr" className="font-mono font-semibold tabular-nums">
                    {s.value}
                    {s.suffix}
                  </b>{" "}
                  <span className="text-ink-2">{s.label}</span>
                </span>
              ))}
            </span>
            {profile.available && (
              <span className="mt-2 flex items-center gap-2 text-sm font-semibold">
                <span className="beacon" aria-hidden />
                {t.hero.available}
              </span>
            )}
          </span>
        </Reveal>
      </div>
      <div className="tape-edge h-3.5" aria-hidden />
    </section>
  );
}

