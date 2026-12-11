import type { ReactNode } from "react";
import type { Lang } from "@/i18n/config";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/** Navbar, smooth scrolling and footer around an ordinary page (project pages, 404). */
export default function PageChrome({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <SmoothScroll>
      <Navbar />
      <main>{children}</main>
      <Footer lang={lang} />
    </SmoothScroll>
  );
}
