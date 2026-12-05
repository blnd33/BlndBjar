"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUpRight, Code2, Layers, Palette, Plug, Server, Smartphone } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";

const icons = { code: Code2, layers: Layers, palette: Palette, smartphone: Smartphone, plug: Plug, server: Server };

/** Grid of cards with a single spotlight that follows the mouse across all of them. */
function ServiceGrid() {
  const { agency } = useI18n().content;
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const spotlight = useMotionTemplate`radial-gradient(350px circle at ${mx}px ${my}px, var(--accent), transparent 60%)`;

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        mx.set(-500);
        my.set(-500);
      }}
      className="relative grid gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-2 lg:grid-cols-3"
    >
      {/* the spotlight shows through the 1px gaps, lighting the borders */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-60" style={{ background: spotlight }} />
      {agency.services.map((s, i) => {
        const Icon = icons[s.icon as keyof typeof icons] ?? Code2;
        return (
          <motion.div
            key={s.title}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
            className="group relative bg-bg-elev p-7"
          >
            <Icon className="mb-6 h-7 w-7 text-accent transition duration-500 group-hover:-translate-y-1 group-hover:scale-110" />
            <h3 className="mb-2 font-display text-xl font-semibold">{s.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{s.text}</p>
            <span className="absolute end-6 top-6 font-mono text-xs text-muted/50">0{i + 1}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

export default function Agency() {
  const { t, content } = useI18n();
  const { agency } = content;
  return (
    <section id="agency" className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute end-0 top-20 h-96 w-96 rounded-full bg-accent/10 blur-[120px]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading index="02" label={t.agency.label} title={t.agency.title(agency.name)} />

        <div className="mb-14 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end">
          <Reveal>
            {agency.logo && (
              <div className="mb-6 inline-flex rounded-2xl border border-line bg-black px-6 py-4">
                <Image src={agency.logo} alt={t.project.logo(agency.name)} width={512} height={140} className="h-10 w-auto sm:h-12" />
              </div>
            )}
            <p className="text-lg leading-relaxed text-muted">{agency.description}</p>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-wrap items-center gap-4 md:justify-end">
            <span className="rounded-full border border-line px-4 py-2 font-mono text-xs text-muted">
              {t.agency.role} <span className="text-fg">{agency.role}</span>
            </span>
            {agency.url && (
              <a
                href={agency.url}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full bg-fg px-5 py-2 text-sm font-medium text-black transition hover:bg-accent"
              >
                {t.agency.visit(agency.name)}
                <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45 rtl:-scale-x-100 rtl:group-hover:-rotate-45" />
              </a>
            )}
          </Reveal>
        </div>

        <ServiceGrid />
      </div>
    </section>
  );
}
