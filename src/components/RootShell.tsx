import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { dirOf, type Lang } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionary";
import { getContent } from "@/i18n/content";
import { I18nProvider } from "@/i18n/I18nProvider";
import SmoothScroll from "@/components/SmoothScroll";
import MotionRoot from "@/components/MotionRoot";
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
    twitter: { card: "summary", title: `${profile.name} | ${t.roleTitle}`, description: profile.tagline },
  };
}

export const viewport: Viewport = { themeColor: "#ffc21a" };

/**
 * Reveal animations, without React: content is visible in the HTML, and only hidden for
 * its entrance when JavaScript runs and the visitor allows motion. An observer marks each
 * [data-reveal] element with data-in once it scrolls into view, including ones added later.
 */
const revealScript = `(function(){var d=document.documentElement;if(!("IntersectionObserver" in window))return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("motion-ok");
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute("data-in","");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});
function scan(r){if(r.matches&&r.matches("[data-reveal]:not([data-in])"))io.observe(r);if(r.querySelectorAll)r.querySelectorAll("[data-reveal]:not([data-in])").forEach(function(el){io.observe(el)})}
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)scan(n)})})}).observe(d,{childList:true,subtree:true});
document.addEventListener("DOMContentLoaded",function(){scan(document)});})();`;

/** The <html> and everything around a page, shared by the English and Arabic root layouts. */
export default function RootShell({ lang, fonts, children }: { lang: Lang; fonts: string; children: ReactNode }) {
  const t = dictionaries[lang].nav;
  return (
    <html lang={lang} dir={dirOf(lang)} className={`${fonts} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen">
        {/* first thing in the body, so the class is set before anything paints */}
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
        <a href="#main" className="skip-link">
          {t.skip}
        </a>
        <I18nProvider lang={lang}>
          <MotionRoot>
            <SmoothScroll>
              <Navbar />
              <main id="main" tabIndex={-1} className="outline-none">
                {children}
              </main>
              <Footer lang={lang} />
            </SmoothScroll>
          </MotionRoot>
        </I18nProvider>
      </body>
    </html>
  );
}
