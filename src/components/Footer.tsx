import Link from "next/link";
import { agency, profile } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <p className="select-none font-display text-[16vw] font-bold leading-none tracking-tighter text-white/[0.03] md:text-[11rem]">
          {profile.shortName.toUpperCase()}
        </p>
        <div className="mt-6 flex flex-col gap-4 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {profile.name}. Founder of {agency.name}.
          </p>
          <div className="flex gap-5">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition hover:text-accent">
                {s.label}
              </a>
            ))}
            <Link href="/#top" className="transition hover:text-accent">
              Back to top ↑
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
