import Link from "next/link";
import { localePath, type Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import { getContent } from "@/i18n/content";

export default function Footer({ lang }: { lang: Lang }) {
  const { profile, agency } = getContent(lang);
  const t = dictionaries[lang].footer;
  return (
    <footer className="relative bg-asphalt text-board">
      <div className="tape-edge h-2.5" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8">
        <p dir="ltr" aria-hidden className="type-wide select-none text-[15vw] leading-[0.85] text-yellow rtl:text-right lg:text-[11rem]">
          {profile.shortName}
        </p>
        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 text-sm text-board/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {profile.name}. {t.founderOf(agency.name)}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="transition hover:text-yellow">
                {s.label}
              </a>
            ))}
            <Link href={localePath(lang, "/#top")} className="transition hover:text-yellow">
              {t.backToTop}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
