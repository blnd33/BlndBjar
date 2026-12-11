import Image from "next/image";
import { groupJourney } from "@/space/journey";
import { useSpace, type SlideProps } from "../useSpace";
import { Slide, SlideHead, d } from "./Slide";

export default function JourneySlide({ index, active }: SlideProps) {
  const { s, content } = useSpace();
  const cards = groupJourney(content.timeline);
  return (
    <Slide index={index} active={active} layout="deck" label={s.slides[index]}>
      <div className="copy" data-ui>
        <SlideHead eyebrow={`03 · ${s.journey.eyebrow}`} where={`${s.bodies[index]} · ${s.where[index]}`} title={s.journey.title as [string, string]} />
      </div>
      <ol className="deck journey glowset" data-ui style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {cards.map((c, i) => (
          <li key={c.place} className="card in" style={d(2 + i)}>
            {c.logo ? (
              <div className="head" data-bg={c.logoBg === "dark" ? "dark" : "light"}>
                <Image src={c.logo} alt={c.place} width={160} height={90} style={{ maxHeight: 78, width: "auto", maxWidth: "70%", objectFit: "contain" }} />
              </div>
            ) : (
              <div className="head code" aria-hidden>
                {"</>"}
              </div>
            )}
            <div className="body">
              <div className="yr">
                <span dir="auto">{c.years}</span>
                {c.current && <span className="now">{s.journey.now}</span>}
              </div>
              <h3>{c.title}</h3>
              <p>
                {c.place} · {c.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Slide>
  );
}
