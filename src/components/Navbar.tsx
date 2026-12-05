"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Languages } from "lucide-react";
import { profile } from "@/data/site";
import { switchPath } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

/** Link to the same page in the other language. A plain <a>: each language has its own root layout. */
function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, t } = useI18n();
  const pathname = usePathname();
  const other = lang === "en" ? "ar" : "en";
  return (
    <a
      href={switchPath(pathname, other)}
      hrefLang={other}
      lang={other}
      aria-label={t.nav.switchAria}
      className={`inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-sm transition hover:border-accent hover:text-accent ${className}`}
    >
      <Languages className="h-4 w-4" aria-hidden />
      {t.nav.switchLabel}
    </a>
  );
}

export default function Navbar() {
  const { t, path, lang } = useI18n();
  const links = [
    { href: path("/#about"), label: t.nav.about },
    { href: path("/#agency"), label: t.nav.agency },
    { href: path("/#projects"), label: t.nav.projects },
    { href: path("/#journey"), label: t.nav.journey },
    { href: path("/#contact"), label: t.nav.contact },
  ];
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200 && !open);
    setScrolled(y > 20);
  });

  // the menu button sits at the end of the bar: right in English, left in Arabic
  const corner = lang === "ar" ? "0%" : "100%";

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-120%" : 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
      >
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-colors duration-300 sm:px-6 ${
            scrolled ? "border-line bg-bg/70 backdrop-blur-xl" : "border-transparent"
          }`}
        >
          <Link href={path("/")} dir="ltr" className="group flex items-center gap-2 font-mono text-sm">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 font-display font-bold text-black">
              {profile.initials}
            </span>
            <span className="hidden sm:inline">
              <span className="text-muted">~/</span>
              {profile.shortName.toLowerCase()}
              <span className="caret text-accent">_</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group relative rounded-lg px-3 py-2 font-mono text-[13px] text-muted transition-colors hover:text-fg"
                >
                  <span className="text-accent/70">0{i + 1}.</span> {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <LanguageSwitch />
            <Link
              href={path("/#contact")}
              className="hidden rounded-xl bg-fg px-4 py-2 text-sm font-medium text-black transition hover:bg-accent sm:inline-block"
            >
              {t.nav.letsTalk}
            </Link>
            <button
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="relative h-10 w-10 rounded-xl border border-line md:hidden"
            >
              <span
                className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-fg transition ${open ? "rotate-45" : "-translate-y-1.5"}`}
              />
              <span
                className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-fg transition ${open ? "-rotate-45" : "translate-y-1.5"}`}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: `circle(0% at ${corner} 0%)` }}
            animate={{ clipPath: `circle(150% at ${corner} 0%)` }}
            exit={{ clipPath: `circle(0% at ${corner} 0%)` }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg-elev px-8 md:hidden"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, x: lang === "ar" ? -40 : 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.07 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-4xl font-bold"
                >
                  <span className="me-3 font-mono text-sm text-accent">0{i + 1}</span>
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
