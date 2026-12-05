"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import ParticleField from "@/components/ParticleField";
import { Magnetic, SplitText, TiltCard } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";

function TypingRoles() {
  const { profile } = useI18n().content;
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = profile.roles[i % profile.roles.length];
    const done = !deleting && text === word;
    const empty = deleting && text === "";
    const timeout = setTimeout(
      () => {
        if (done) setDeleting(true);
        else if (empty) {
          setDeleting(false);
          setI((n) => n + 1);
        } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      },
      done ? 1800 : deleting ? 35 : 70,
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, i, profile.roles]);

  return (
    <span className="font-mono text-accent">
      {text}
      <span className="caret">▍</span>
    </span>
  );
}

function Portrait() {
  const { t, content } = useI18n();
  const { profile, agency } = content;
  return (
    <TiltCard className="relative aspect-[4/5] w-full max-w-sm rounded-[2rem]" max={8} data-cursor={t.hero.cursorHi}>
      {/* rotating gradient border */}
      <div className="absolute -inset-px overflow-hidden rounded-[2rem]">
        <div className="conic-border absolute -inset-[50%]" />
      </div>
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-bg-elev">
        {profile.photo ? (
          // The photo is full-length, so zoom in on the head and shoulders
          <div
            className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04]"
            style={{ transformOrigin: profile.photoFocus }}
          >
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              priority
              sizes="(max-width: 768px) 140vw, 600px"
              className="object-cover"
              style={{ transform: `scale(${profile.photoZoom})`, transformOrigin: profile.photoFocus }}
            />
          </div>
        ) : (
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="bg-grid absolute inset-0 opacity-60" />
            <div className="absolute h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
            <span className="text-gradient relative font-display text-[9rem] font-bold leading-none">
              {profile.initials}
            </span>
            <span className="absolute bottom-6 font-mono text-[11px] text-muted">{t.hero.photoHint}</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/90 to-transparent" />
      </div>

      {/* floating badges */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        dir="ltr"
        className="absolute -start-6 top-10 rounded-xl border border-line bg-bg/80 px-3 py-2 font-mono text-xs backdrop-blur-md"
      >
        <span className="text-accent">{"<"}</span>fullstack<span className="text-accent">{" />"}</span>
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -end-5 bottom-16 rounded-xl border border-line bg-bg/80 px-3 py-2 text-xs backdrop-blur-md"
      >
        <span className="font-display font-bold">{agency.name}</span>
        <span className="block font-mono text-[10px] text-muted">{t.hero.founder}</span>
      </motion.div>
    </TiltCard>
  );
}

export default function Hero() {
  const { t, content } = useI18n();
  const { profile } = content;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <div className="absolute inset-0">
        <ParticleField />
      </div>
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent-2/15 blur-[120px]" />

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.3fr_1fr]"
      >
        <div>
          {profile.available && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-bg-elev/60 px-4 py-1.5 font-mono text-xs text-muted backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {t.hero.available}
            </motion.div>
          )}

          <p dir="ltr" className="mb-3 font-mono text-sm text-muted rtl:text-right">
            <span className="text-accent">const</span> developer = <span className="text-emerald-300">&quot;</span>
          </p>
          <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            <SplitText text={t.hero.firstName} animateOnMount delay={0.2} />
            <br />
            <SplitText text={t.hero.lastName} className="text-gradient" animateOnMount delay={0.4} />
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-6 h-7 text-lg sm:text-xl"
          >
            <span className="text-muted">{">"} </span>
            <TypingRoles />
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-accent to-accent-2 px-6 py-3.5 font-medium text-black shadow-[0_0_40px_-10px_var(--accent)]"
              >
                {t.hero.viewWork}
                <ArrowDownRight className="h-4 w-4 transition group-hover:rotate-[-45deg] rtl:-scale-x-100 rtl:group-hover:rotate-45" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl border border-line px-6 py-3.5 font-medium transition hover:border-accent hover:text-accent"
              >
                {t.hero.contactMe}
              </a>
            </Magnetic>
            <span className="flex items-center gap-1.5 font-mono text-xs text-muted">
              <MapPin className="h-3.5 w-3.5" /> {profile.location}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-sm px-6 md:px-0"
        >
          <Portrait />
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label={t.hero.scrollAria}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted md:flex"
      >
        {t.hero.scroll}
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-accent"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
