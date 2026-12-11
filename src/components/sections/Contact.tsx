"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Reveal, SectionTitle } from "@/components/ui";
import { Arrow, Bolts } from "@/components/world";
import { useI18n } from "@/i18n/I18nProvider";

function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.2Z" />
    </svg>
  );
}

/**
 * The site office: WhatsApp first (how clients here reach a business), then email and the form.
 * The form opens the visitor's email app with the message filled in; there is no back end.
 */
export default function Contact() {
  const { t: dict, content } = useI18n();
  const t = dict.contact;
  const { profile } = content;
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = t.subject(String(data.get("name")));
    const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const field =
    "w-full rounded-none border-0 border-b-2 border-asphalt/40 bg-white/70 px-3 py-3 text-base text-ink outline-none transition placeholder:text-ink-2/70 focus:border-blue focus:bg-white";

  return (
    <section id="contact" aria-labelledby="contact-title" className="hoarding relative">
      <div className="tape-edge h-3.5" aria-hidden />
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionTitle id="contact-title" className="!text-asphalt">
            {t.title}
          </SectionTitle>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-asphalt">{t.intro}</p>
          </Reveal>

          <Reveal delay={0.2} className="mt-8">
            <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer" className="plaque plaque-whatsapp text-base">
              <WhatsAppIcon />
              {t.whatsapp}
            </a>
          </Reveal>

          <Reveal delay={0.3} className="mt-10 space-y-6">
            <div>
              <p className="mb-1 text-sm font-semibold text-asphalt/80">{t.email}</p>
              <button
                type="button"
                onClick={copy}
                aria-label={t.copyAria(profile.email)}
                dir="ltr"
                className="group flex items-center gap-3 break-all text-left text-xl font-bold text-asphalt underline decoration-asphalt/30 decoration-2 underline-offset-4 transition hover:decoration-asphalt sm:text-2xl"
              >
                {profile.email}
                {copied ? <Check className="h-5 w-5 shrink-0" aria-hidden /> : <Copy className="h-5 w-5 shrink-0 opacity-60 group-hover:opacity-100" aria-hidden />}
              </button>
              <p role="status" className="mt-1 h-5 text-sm font-semibold text-asphalt">
                {copied ? t.copied : ""}
              </p>
            </div>
            <div>
              <p className="mb-1 text-sm font-semibold text-asphalt/80">{t.phone}</p>
              <a href={`tel:+${profile.whatsapp}`} dir="ltr" className="font-mono text-xl font-semibold text-asphalt hover:underline">
                {profile.phone}
              </a>
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold text-asphalt/80">{t.socials}</p>
              <ul className="flex flex-wrap gap-2">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center rounded-[3px] bg-asphalt/10 px-4 text-sm font-semibold text-asphalt transition hover:bg-asphalt hover:text-yellow"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal kind="board" delay={0.15} className="lg:col-span-7">
          <form onSubmit={onSubmit} aria-labelledby="request-title" className="board board-frame relative space-y-5 p-6 sm:p-9">
            <Bolts inset={10} />
            <h3 id="request-title" className="type-board text-3xl">
              {t.formTitle}
            </h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold">{t.name}</span>
                <input name="name" required autoComplete="name" placeholder={t.namePh} className={field} />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm font-semibold">{t.emailLabel}</span>
                <input name="email" type="email" dir="ltr" required autoComplete="email" placeholder={t.emailPh} className={`${field} rtl:text-right`} />
              </label>
            </div>
            <label className="block space-y-1.5">
              <span className="text-sm font-semibold">{t.message}</span>
              <textarea name="message" required rows={6} placeholder={t.messagePh} className={`${field} resize-y`} />
            </label>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button type="submit" className="plaque text-base">
                {t.send}
                <Arrow />
              </button>
              <p className="text-sm text-ink-2">{t.sendNote}</p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
