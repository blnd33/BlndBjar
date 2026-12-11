import { useSpace, type SlideProps } from "../useSpace";
import { Slide, SlideHead, Pic, LogoTile, d } from "./Slide";

/** Every place on the timeline that has a logo, once each, in timeline order. */
function places(timeline: { place: string; logo?: string; logoBg?: "light" | "dark" }[]) {
  const seen = new Map<string, { place: string; logo: string; logoBg?: "light" | "dark" }>();
  for (const t of timeline) if (t.logo && !seen.has(t.logo)) seen.set(t.logo, { place: t.place, logo: t.logo, logoBg: t.logoBg });
  return [...seen.values()];
}

export default function AboutSlide({ index, active }: SlideProps) {
  const { s, content } = useSpace();
  const { profile, about, timeline } = content;
  return (
    <Slide index={index} active={active} layout="side" label={s.slides[index]}>
      <div className="copy" data-ui>
        <SlideHead eyebrow={`01 · ${s.about.eyebrow}`} where={`${s.bodies[index]} · ${s.where[index]}`} title={s.about.title as [string, string]} />
        <p className="lede in" style={d(2)}>{about.paragraphs[0]}</p>
        <ul className="places" aria-label={s.about.placesAria}>
          {places(timeline).map((p, i) => (
            <li key={p.logo} className="in" style={d(3 + i)}>
              <LogoTile src={p.logo} alt={p.place} bg={p.logoBg === "dark" ? "dark" : "light"} />
              <span>{p.place.split(" · ")[0]}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="side" data-ui>
        {profile.photo && (
          <Pic src={profile.photo} alt={profile.name} sizes="(max-width: 860px) 90vw, 400px" position="50% 28%" className="portrait in" delay={2}>
            <figcaption>
              <span>{profile.location}</span>
              {profile.available && <span className="badge-live">● {s.about.available}</span>}
            </figcaption>
          </Pic>
        )}
      </div>
    </Slide>
  );
}
