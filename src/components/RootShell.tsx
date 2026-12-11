import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { dirOf, type Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import { getContent } from "@/i18n/content";
import { I18nProvider } from "@/i18n/I18nProvider";
import Cursor from "@/components/Cursor";

export function buildMetadata(lang: Lang): Metadata {
  const { profile } = getContent(lang);
  const t = dictionaries[lang].meta;
  return {
    title: {
      default: `${profile.name} | ${t.roleTitle}`,
      template: `%s | ${profile.name}`,
    },
    description: `${profile.name}: ${t.descriptionPrefix} ${profile.tagline}`,
    keywords: ["Blnd Bjar Ismail", "بلند بژار", "Full Stack Developer", "Coda Tech", "Web Developer", "Kurdistan", "Next.js"],
    authors: [{ name: profile.name }],
    alternates: { languages: { en: "/", ar: "/ar" } },
    openGraph: {
      title: `${profile.name} | ${t.roleTitle}`,
      description: profile.tagline,
      type: "website",
      locale: lang === "ar" ? "ar_IQ" : "en_US",
    },
  };
}

export const viewport: Viewport = { themeColor: "#03071e" };

/**
 * The <html> and providers, shared by the English and Arabic root layouts.
 * The home page is a full-screen slide deck; other pages add the navbar and footer with <PageChrome>.
 */
export default function RootShell({ lang, fonts, children }: { lang: Lang; fonts: string; children: ReactNode }) {
  return (
    <html lang={lang} dir={dirOf(lang)} className={`${fonts} antialiased`}>
      <body className="noise min-h-screen">
        <I18nProvider lang={lang}>
          <Cursor />
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
