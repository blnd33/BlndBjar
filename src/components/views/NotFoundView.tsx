import Link from "next/link";
import { localePath, type Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";

/** A missing page is a closed road: barrier tape across the hoarding, and the way back home. */
export default function NotFoundView({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].notFound;
  return (
    <section className="hoarding relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-16 text-center">
      <div aria-hidden className="tape-edge absolute inset-x-[-10%] top-[30%] h-10 -rotate-6" />
      <div aria-hidden className="tape-edge absolute inset-x-[-10%] top-[34%] h-10 rotate-3" />
      <div className="board board-frame relative px-8 py-10 sm:px-14">
        <p dir="ltr" className="font-mono text-sm font-semibold text-ink-2">
          404
        </p>
        <h1 className="type-wide mt-2 text-6xl text-asphalt sm:text-8xl">{t.title}</h1>
        <p className="mt-4 text-lg text-ink-2">{t.text}</p>
        <Link href={localePath(lang, "/")} className="plaque mt-8">
          {t.back}
        </Link>
      </div>
    </section>
  );
}
