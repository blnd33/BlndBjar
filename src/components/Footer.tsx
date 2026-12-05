import Link from "next/link";
import { localePath, type Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import { getContent } from "@/i18n/content";

export default function Footer({ lang }: { lang: Lang }) {
  const { profile, agency } = getContent(lang);
  const t = dictionaries[lang].footer;
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <p dir="ltr" className="select-none font-display text-[16vw] font-bold leading-none tracking-tighter text-white/[0.03] rtl:text-right md:text-[11rem]">
          {profile.shortName.toUpperCase()}
        </p>
        <div className="mt-6 flex flex-col gap-4 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {profile.name}. {t.founderOf(agency.name)}
          </p>
          <div className="flex flex-wrap gap-5">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition hover:text-accent">
                {s.label}
              </a>
            ))}
            <Link href={localePath(lang, "/#top")} className="transition hover:text-accent">
              {t.backToTop}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
