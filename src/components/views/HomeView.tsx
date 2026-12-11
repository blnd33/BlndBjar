import Hero from "@/components/sections/Hero";
import TechMarquee from "@/components/sections/TechMarquee";
import Projects from "@/components/sections/Projects";
import Agency from "@/components/sections/Agency";
import About from "@/components/sections/About";
import Journey from "@/components/sections/Journey";
import Contact from "@/components/sections/Contact";
import type { Lang } from "@/i18n/config";

/** Proof first for the client deciding: the work, then the builder, then the person and the schedule. */
export default function HomeView({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero />
      <TechMarquee lang={lang} />
      <Projects />
      <Agency lang={lang} />
      <About lang={lang} />
      <Journey lang={lang} />
      <Contact />
    </>
  );
}
