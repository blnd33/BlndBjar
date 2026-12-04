"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { profile } from "@/data/site";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#agency", label: "Coda Tech" },
  { href: "/#projects", label: "Projects" },
  { href: "/#journey", label: "Journey" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200 && !open);
    setScrolled(y > 20);
  });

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
          <Link href="/" className="group flex items-center gap-2 font-mono text-sm">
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
            <Link
              href="/#contact"
              className="hidden rounded-xl bg-fg px-4 py-2 text-sm font-medium text-black transition hover:bg-accent sm:inline-block"
            >
              Let&apos;s talk
            </Link>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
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
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg-elev px-8 md:hidden"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.07 }}
              >
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-display text-4xl font-bold"
                >
                  <span className="mr-3 font-mono text-sm text-accent">0{i + 1}</span>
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
