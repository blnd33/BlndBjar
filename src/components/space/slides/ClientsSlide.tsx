import type { Project } from "@/data/site";
import { useSpace, type SlideProps } from "../useSpace";
import { Slide, SlideHead, LogoTile, d } from "./Slide";

/** Every brand behind the projects: each project's client logo, then the stores that use them. Once each. */
function brands(projects: Project[]) {
  const seen = new Map<string, { name: string; logo: string; bg: "light" | "dark" }>();
  const add = (name: string, logo?: string, bg?: "light" | "dark") => {
    if (logo && !seen.has(logo)) seen.set(logo, { name, logo, bg: bg ?? "dark" });
  };
  for (const p of projects) add(p.client ?? p.title, p.logo, p.logoBg);
  for (const p of projects) for (const u of p.usedBy ?? []) add(u.name, u.logo, u.logoBg);
  return [...seen.values()];
}

export default function ClientsSlide({ index, active }: SlideProps) {
  const { s, content } = useSpace();
  const list = brands(content.projects).slice(0, 16);
  return (
    <Slide index={index} active={active} layout="side" label={s.slides[index]}>
      <div className="copy" data-ui>
        <SlideHead eyebrow={`07 · ${s.clients.eyebrow}`} where={`${s.bodies[index]} · ${s.where[index]}`} title={s.clients.title as [string, string]} />
        <p className="lede in" style={d(2)}>{s.clients.text}</p>
      </div>
      <div className="side" data-ui>
        <ul className="wall glowset">
          {list.map((b, i) => (
            <li key={b.logo} className="card in" style={d(2 + i * 0.4)} title={b.name}>
              <LogoTile src={b.logo} alt={b.name} bg={b.bg} size={80} />
            </li>
          ))}
        </ul>
      </div>
    </Slide>
  );
}
