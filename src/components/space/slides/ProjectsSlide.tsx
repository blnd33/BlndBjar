import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProjectCover from "@/components/ProjectCover";
import { useSpace, type SlideProps } from "../useSpace";
import { Slide, SlideHead, LogoTile, d } from "./Slide";

export default function ProjectsSlide({ index, active, openProject }: SlideProps) {
  const { s, t, lang, content } = useSpace();
  const reel = useRef<HTMLUListElement>(null);
  const step = (dir: 1 | -1) => reel.current?.scrollBy({ left: dir * (lang === "ar" ? -1 : 1) * 632 });
  return (
    <Slide index={index} active={active} layout="deck" label={s.slides[index]}>
      <div className="copy" data-ui>
        <SlideHead eyebrow={`05 · ${s.projects.eyebrow}`} where={`${s.bodies[index]} · ${s.where[index]}`} title={s.projects.title as [string, string]} />
        <div className="reel-ctl in" style={d(2)}>
          <button type="button" aria-label={s.projects.prev} onClick={() => step(-1)}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <button type="button" aria-label={s.projects.next} onClick={() => step(1)}>
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
      <ul ref={reel} className="deck reel glowset" data-ui data-scroll-x style={{ listStyle: "none", margin: 0 }}>
        {content.projects.map((p, i) => (
          <li key={p.slug} className="in" style={d(2 + Math.min(i, 6))}>
            <button type="button" className="card" onClick={() => openProject(p.slug)}>
              <figure className="pic group" style={d(2 + Math.min(i, 6))}>
                <ProjectCover project={p} sizes="300px" />
                {p.logo && p.images[0] && <LogoTile src={p.logo} alt="" bg={p.logoBg} className="badge" size={38} />}
                <span className="cat">{t.categories[p.category]}</span>
              </figure>
              <span className="label">
                <b>{p.title}</b>
                <span>{s.projects.view} ↗</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Slide>
  );
}
