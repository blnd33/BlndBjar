"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GraduationCap } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Paragraph whose words light up one by one as you scroll through it. */
function ScrubText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      const words = ref.current!.querySelectorAll("span");
      gsap.fromTo(
        words,
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 45%", scrub: true },
        },
      );
    },
    { scope: ref },
  );
  return (
    <p ref={ref} className="font-display text-2xl leading-snug sm:text-3xl md:text-[2.1rem]">
      {text.split(" ").map((w, i) => (
        <span key={i}>{w} </span>
      ))}
    </p>
  );
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, value, { duration: 2, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value]);
  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {n}
      <span className="text-accent">{suffix}</span>
    </span>
  );
}

export default function About() {
  const { t, content } = useI18n();
  const { about, skills } = content;
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading index="01" label={t.about.label} title={t.about.title} />

      <div className="grid gap-16 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-8">
          {about.paragraphs.map((p) => (
            <ScrubText key={p} text={p} />
          ))}
        </div>

        <div className="space-y-6">
          <Reveal className="rounded-3xl border border-line bg-bg-elev/60 p-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold">{about.education.school}</p>
                <p className="font-mono text-xs text-muted">
                  {about.education.degree} · {about.education.year}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-3 gap-3">
            {about.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1} className="rounded-2xl border border-line bg-bg-elev/60 p-4">
                <p className="font-display text-3xl font-bold sm:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1 text-xs leading-tight text-muted">{s.label}</p>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {skills.groups.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.08} className="rounded-2xl border border-line bg-bg-elev/60 p-4">
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">{g.title}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <li key={it} className="rounded-md bg-white/5 px-2 py-1 text-xs text-fg/80">
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
