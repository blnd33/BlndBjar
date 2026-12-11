import Link from "next/link";
import { localePath, type Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import PageChrome from "@/components/PageChrome";

export default function NotFoundView({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].notFound;
  return (
    <PageChrome lang={lang}>
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <p className="relative font-mono text-sm text-accent">{t.label}</p>
      <h1 className="text-gradient relative mt-4 font-display text-8xl font-bold sm:text-9xl">404</h1>
      <p className="relative mt-4 text-muted">{t.text}</p>
      <Link href={localePath(lang, "/")} className="relative mt-8 rounded-xl bg-fg px-6 py-3 text-sm font-medium text-black transition hover:bg-accent">
        {t.back}
      </Link>
    </section>
    </PageChrome>
  );
}
