import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { dirOf, type Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import { getContent } from "@/i18n/content";
import { I18nProvider } from "@/i18n/I18nProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

export const viewport: Viewport = { themeColor: "#05070a" };

/** The <html> and everything around a page, shared by the English and Arabic root layouts. */
export default function RootShell({ lang, fonts, children }: { lang: Lang; fonts: string; children: ReactNode }) {
  return (
    <html lang={lang} dir={dirOf(lang)} className={`${fonts} antialiased`}>
      <body className="noise min-h-screen">
        <I18nProvider lang={lang}>
          <SmoothScroll>
            <Preloader />
            <Cursor />
            <Navbar />
            <main>{children}</main>
            <Footer lang={lang} />
          </SmoothScroll>
        </I18nProvider>
      </body>
    </html>
  );
}
