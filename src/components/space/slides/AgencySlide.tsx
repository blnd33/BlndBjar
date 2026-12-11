import Image from "next/image";
import { useSpace, type SlideProps } from "../useSpace";
import { Slide, SlideHead, Pic, d } from "./Slide";

/** A real screenshot behind each service, in the order of agency.services. */
const SERVICE_SHOTS = [
  "/projects/harekar-group/cover.webp", // web development
  "/projects/padel-house/cover.webp", // web applications
  "/projects/jango/cover.webp", // UI / UX design
  "/projects/lattafa-business-system/mobile-menu.webp", // mobile apps
  "/projects/hergav-financial/cover.webp", // APIs & integrations
  "/projects/mtx-retail-suite/cover.webp", // maintenance & hosting
];

export default function AgencySlide({ index, active }: SlideProps) {
  const { s, content } = useSpace();
  const { agency } = content;
  return (
    <Slide index={index} active={active} layout="side" label={s.slides[index]}>
      <div className="copy" data-ui>
        <SlideHead eyebrow={`04 · ${s.agency.eyebrow}`} where={`${s.bodies[index]} · ${s.where[index]}`} title={[s.agency.title, `${agency.name}.`]} />
        <p className="lede in" style={d(2)}>{agency.description}</p>
        {agency.url && (
          <div className="ctas in" style={d(3)}>
            <a className="sbtn" href={agency.url} target="_blank" rel="noopener noreferrer" dir="ltr">
              {agency.url.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗
            </a>
          </div>
        )}
      </div>
      <div className="side" data-ui>
        <div className="coda-logo in" style={d(2)}>
          <Image src={agency.logo} alt={agency.name} width={240} height={60} style={{ height: 54, width: "auto" }} />
        </div>
        <ul className="services glowset">
          {agency.services.map((svc, i) => (
            <li key={svc.title} className="card in" style={d(3 + i)}>
              <Pic src={SERVICE_SHOTS[i % SERVICE_SHOTS.length]} sizes="140px" className="service" delay={3 + i}>
                <b>{svc.title}</b>
              </Pic>
            </li>
          ))}
        </ul>
      </div>
    </Slide>
  );
}
