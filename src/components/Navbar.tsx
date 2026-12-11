"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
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
      className={`inline-flex min-h-10 items-center rounded-[3px] border border-white/25 px-3 text-sm font-semibold text-board transition hover:border-yellow hover:text-yellow ${className}`}
    >
      {t.nav.switchLabel}
    </a>
  );
}

export default function Navbar() {
  const { t, path, content } = useI18n();
  const { profile, agency } = content;
  const links = [
    { href: path("/#projects"), label: t.nav.work },
    { href: path("/#agency"), label: t.nav.agency },
    { href: path("/#about"), label: t.nav.about },
    { href: path("/#journey"), label: t.nav.journey },
    { href: path("/#contact"), label: t.nav.contact },
  ];
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 240 && !open);
  });

  // close the menu on navigation and with Escape
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset on route change
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <nav className="relative z-10 flex h-16 items-center justify-between gap-4 bg-asphalt px-4 text-board shadow-[0_10px_24px_-16px_rgba(0,0,0,0.8)] sm:px-6">
        <Link href={path("/")} aria-label={t.nav.home} className="group flex items-baseline gap-2.5">
          <span className="type-board text-[1.45rem] leading-none text-yellow">{profile.shortName}</span>
          <span className="hidden text-sm text-board/70 transition group-hover:text-board sm:inline">{agency.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="relative inline-flex min-h-10 items-center px-3 text-[15px] font-medium text-board/85 transition hover:text-yellow after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-yellow after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100 rtl:after:origin-right"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <LanguageSwitch />
          <Link href={path("/#contact")} className="plaque plaque-yellow hidden min-h-10 py-2 text-sm sm:inline-flex">
            {t.nav.start}
          </Link>
          <button
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
            className="relative h-10 w-10 rounded-[3px] border border-white/25 lg:hidden"
          >
            <span className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 bg-board transition ${open ? "rotate-45" : "-translate-y-1.5"}`} />
            <span className={`absolute left-1/2 top-1/2 h-0.5 w-5 -translate-x-1/2 bg-board transition ${open ? "-rotate-45" : "translate-y-1.5"}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            // the panel unrolls down the hoarding; with reduced motion it only fades
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)", transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)", transition: { duration: 0.22, ease: [0.7, 0, 0.84, 0] } }}
            className="hoarding border-b-4 border-asphalt px-6 pb-8 pt-4 lg:hidden"
          >
            <ul>
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: -12, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + i * 0.035, duration: 0.3 }}
                  className="border-b border-asphalt/20"
                >
                  <Link href={l.href} onClick={() => setOpen(false)} className="type-board block py-3 text-4xl text-asphalt">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link href={path("/#contact")} onClick={() => setOpen(false)} className="plaque mt-6">
              {t.nav.start}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
