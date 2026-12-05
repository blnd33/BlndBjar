"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import { SectionHeading } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";

export default function Journey() {
  const { t: dict, content, lang } = useI18n();
  const { timeline } = content;
  const flip = lang === "ar" ? -1 : 1;
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <section id="journey" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading index="04" label={dict.journey.label} title={dict.journey.title} />

      <ol ref={ref} className="relative ms-3 md:ms-0">
        {/* track + animated progress line */}
        <div className="absolute bottom-0 start-0 top-0 w-px bg-line md:start-1/2" />
        <motion.div
          style={{ scaleY }}
          className="absolute bottom-0 start-0 top-0 w-px origin-top bg-gradient-to-b from-accent to-accent-2 md:start-1/2"
        />

        {timeline.map((t, i) => {
          const right = i % 2 === 1;
          return (
            <li key={t.year + t.title} className="relative mb-14 last:mb-0 md:grid md:grid-cols-2 md:gap-16">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-40% 0px" }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="absolute start-0 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_0_6px_var(--bg),0_0_20px_var(--accent)] rtl:translate-x-1/2 md:start-1/2"
              />
              <motion.div
                initial={{ opacity: 0, x: (right ? 40 : -40) * flip }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`ps-8 md:ps-0 ${right ? "md:col-start-2" : "md:text-end"}`}
              >
                <div className={`flex items-center gap-4 ${right ? "" : "md:flex-row-reverse"}`}>
                  {t.logo && (
                    <Image
                      src={t.logo}
                      alt=""
                      width={56}
                      height={56}
                      className={`h-14 w-14 shrink-0 rounded-full ring-1 ring-line ${t.logoBg === "dark" ? "bg-black object-contain p-1.5" : "bg-white object-cover"}`}
                    />
                  )}
                  <div>
                    <span className="font-mono text-sm text-accent">{t.year}</span>
                    <h3 className="mt-1 font-display text-2xl font-semibold">{t.title}</h3>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted">
                      {t.href ? (
                        <a href={t.href} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-4 transition hover:text-accent">
                          {t.place} ↗
                        </a>
                      ) : (
                        t.place
                      )}
                    </p>
                  </div>
                </div>
                <p className={`mt-3 max-w-md text-muted ${right ? "" : "md:ms-auto"}`}>{t.text}</p>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
