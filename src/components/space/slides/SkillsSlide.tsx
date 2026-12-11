import { getTech, groupStack } from "@/data/tech";
import { rankStack } from "@/space/skills";
import { useSpace, type SlideProps } from "../useSpace";
import { Slide, SlideHead, d } from "./Slide";

export default function SkillsSlide({ index, active }: SlideProps) {
  const { s, t, content } = useSpace();
  // what the projects were actually built with, most used first
  const ranked = rankStack(content.projects.map((p) => p.stack));
  const icons = ranked.map((r) => ({ ...r, icon: getTech(r.name).icon })).filter((r) => r.icon).slice(0, 16);
  const groups = groupStack(ranked.slice(0, 28).map((r) => r.name)).filter((g) => g.category !== "Other").slice(0, 4);
  return (
    <Slide index={index} active={active} layout="side" label={s.slides[index]}>
      <div className="copy" data-ui>
        <SlideHead eyebrow={`02 · ${s.skills.eyebrow}`} where={`${s.bodies[index]} · ${s.where[index]}`} title={s.skills.title as [string, string]} />
        <div className="groups">
          {groups.map((g, i) => (
            <div key={g.category} className="in" style={d(2 + i)}>
              <b>{t.techCategories[g.category]}</b>
              <span dir="ltr">{g.items.slice(0, 6).map((x) => x.name).join(", ")}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="side" data-ui>
        <ul className="skills glowset">
          {icons.map(({ name, icon }, i) => (
            <li key={name} className="card skill in" style={d(2 + i * 0.4)}>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden style={{ color: "var(--fg)" }}>
                <path d={icon!.path} />
              </svg>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </Slide>
  );
}
