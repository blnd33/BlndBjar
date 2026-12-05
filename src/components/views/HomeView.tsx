import Hero from "@/components/sections/Hero";
import TechMarquee from "@/components/sections/TechMarquee";
import About from "@/components/sections/About";
import Agency from "@/components/sections/Agency";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import Contact from "@/components/sections/Contact";
import type { Lang } from "@/i18n/config";

export default function HomeView({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero />
      <TechMarquee lang={lang} />
      <About />
      <Agency />
      <Projects />
      <Journey />
      <Contact />
    </>
  );
}
