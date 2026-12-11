import { useSpace, type SlideProps } from "../useSpace";
import { Slide, SlideHead, Pic, d } from "./Slide";

export default function HomeSlide({ index, active, go, openProject }: SlideProps) {
  const { s, content } = useSpace();
  const { profile, projects } = content;
  const words = profile.name.split(" ");
  const latest = projects.filter((p) => p.images[0]).slice(0, 3);
  return (
    <Slide index={index} active={active} layout="home" label={s.slides[index]}>
      <div className="copy" data-ui>
        <SlideHead as="h1" big eyebrow={s.home.eyebrow} title={[words.slice(0, -1).join(" "), words.at(-1) ?? ""]} />
        <div className="me in" style={d(2)}>
          {profile.photo && <Pic src={profile.photo} alt={profile.name} sizes="62px" position="50% 25%" priority />}
          <small>
            {s.home.roles.map((r) => (
              <span key={r} style={{ display: "block" }}>{r}</span>
            ))}
          </small>
        </div>
        <p className="lede in" style={d(3)}>{s.home.lede}</p>
        <div className="ctas in" style={d(4)}>
          <button type="button" className="sbtn hot" onClick={() => go(5)}>{s.home.viewWork}</button>
          <button type="button" className="sbtn" onClick={() => go(8)}>{s.home.contact}</button>
        </div>
      </div>
      <div className="deck home-deck glowset" data-ui>
        <span className="deck-title in">{s.home.latest}</span>
        {latest.map((p, i) => (
          <button type="button" key={p.slug} className="card in" style={d(3 + i)} onClick={() => openProject(p.slug)}>
            <Pic src={p.images[0]} sizes="(max-width: 860px) 33vw, 220px" delay={3 + i} />
            <span className="label">
              <b>{p.title}</b>
            </span>
          </button>
        ))}
      </div>
    </Slide>
  );
}
