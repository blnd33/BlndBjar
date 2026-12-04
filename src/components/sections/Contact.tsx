"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle, Phone, Send } from "lucide-react";
import { Magnetic, Reveal, SectionHeading } from "@/components/ui";
import { profile } from "@/data/site";

/**
 * The form opens the visitor's email app with the message pre-filled (no back end needed).
 * Later you can swap this for a Server Action that sends mail through Resend.
 */
export default function Contact() {
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Project inquiry from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const field =
    "w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-accent focus:shadow-[0_0_0_3px_rgba(34,211,238,0.15)]";

  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-accent-2/15 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading index="05" label="Contact" title="Let's build something great." />

        <div className="grid gap-12 md:grid-cols-2">
          <Reveal className="space-y-8">
            <p className="text-lg leading-relaxed text-muted">
              Have a project in mind, need a developer for your team, or want to work with Coda Tech? Send me a message.
              I usually reply within 24 hours.
            </p>

            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Email</p>
              <button
                onClick={copy}
                aria-label={`Copy email address ${profile.email}`}
                className="group flex items-center gap-3 break-all text-left font-display text-xl font-semibold transition hover:text-accent sm:text-3xl"
              >
                {profile.email}
                {copied ? (
                  <Check className="h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-5 w-5 shrink-0 opacity-40 group-hover:opacity-100" />
                )}
              </button>
              {copied && <p className="mt-1 font-mono text-xs text-emerald-400">Copied to clipboard</p>}
            </div>

            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">Phone & WhatsApp</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:+${profile.whatsapp}`}
                  className="flex items-center gap-3 font-display text-xl font-semibold transition hover:text-accent sm:text-3xl"
                  dir="ltr"
                >
                  <Phone className="h-5 w-5 opacity-60" />
                  {profile.phone}
                </a>
                <a
                  href={`https://wa.me/${profile.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300 transition hover:bg-emerald-400 hover:text-black"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Socials</p>
              <ul className="flex flex-wrap gap-3">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <Magnetic>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-accent hover:text-accent"
                      >
                        {s.label}
                      </a>
                    </Magnetic>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-line bg-bg-elev/70 p-6 backdrop-blur sm:p-8">
              <div className="flex items-center gap-1.5 pb-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                <span className="ml-3 font-mono text-xs text-muted">new-message.ts</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className="font-mono text-xs text-muted">name</span>
                  <input name="name" required placeholder="Your name" className={field} />
                </label>
                <label className="space-y-1.5">
                  <span className="font-mono text-xs text-muted">email</span>
                  <input name="email" type="email" required placeholder="you@company.com" className={field} />
                </label>
              </div>
              <label className="block space-y-1.5">
                <span className="font-mono text-xs text-muted">message</span>
                <textarea name="message" required rows={5} placeholder="Tell me about your project…" className={`${field} resize-none`} />
              </label>
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 py-3.5 font-medium text-black transition hover:shadow-[0_0_40px_-8px_var(--accent)]"
              >
                Send message
                <Send className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
