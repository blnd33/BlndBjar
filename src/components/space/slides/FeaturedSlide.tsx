import { useSpace, type SlideProps } from "../useSpace";
import { Slide, SlideHead, Pic, d } from "./Slide";

export default function FeaturedSlide({ index, active, openProject }: SlideProps) {
  const { s, content } = useSpace();
  const p = content.projects.find((x) => x.featured && x.images.length) ?? content.projects[0];
  const words = p.title.split(" ");
  const half = Math.ceil(words.length / 2);
  const main = p.images[2] ?? p.images[0];
  const second = p.images.at(-1) ?? p.images[0];
  const phone = p.mobileImages?.[0];
  return (
    <Slide index={index} active={active} layout="side" label={s.slides[index]}>
      <div className="copy" data-ui>
        <SlideHead eyebrow={`06 · ${s.featured.eyebrow}`} where={`${s.bodies[index]} · ${s.where[index]}`} title={[words.slice(0, half).join(" "), words.slice(half).join(" ")]} />
        <p className="lede in" style={d(2)}>{p.overview}</p>
        {p.facts && (
          <div className="facts">
            {p.facts.map((f, i) => (
              <div key={f.label} className="in" style={d(3 + i)}>
                <b dir="ltr">{f.value}</b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        )}
        <ul className="chips in" style={d(6)} dir="ltr">
          {p.stack.slice(0, 5).map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <div className="ctas in" style={d(7)}>
          <button type="button" className="sbtn hot" onClick={() => openProject(p.slug)}>{s.featured.open}</button>
        </div>
      </div>
      <div className="side" data-ui>
        <div className="collage">
          {main && <Pic src={main} sizes="(max-width: 860px) 80vw, 340px" className="a in" delay={2} />}
          {second && <Pic src={second} sizes="(max-width: 860px) 50vw, 230px" className="b in" delay={4} />}
          {phone && <Pic src={phone} sizes="120px" className="c in" delay={5} />}
        </div>
      </div>
    </Slide>
  );
}
