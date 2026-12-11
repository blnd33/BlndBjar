import { useSpace, type SlideProps } from "../useSpace";
import { Slide, SlideHead, Pic, d } from "./Slide";

export default function ContactSlide({ index, active }: SlideProps) {
  const { s, content } = useSpace();
  const { profile } = content;
  const social = (label: string) => profile.socials.find((x) => x.label === label)?.href;
  const github = social("GitHub"), linkedin = social("LinkedIn"), whatsapp = social("WhatsApp");
  const handle = (url?: string) => url?.replace(/\/$/, "").split("/").pop();
  return (
    <Slide index={index} active={active} layout="side" label={s.slides[index]}>
      <div className="copy" data-ui>
        <SlideHead eyebrow={`08 · ${s.contact.eyebrow}`} where={`${s.bodies[index]} · ${s.where[index]}`} title={s.contact.title as [string, string]} />
        <p className="lede in" style={d(2)}>{s.contact.text}</p>
        <div className="ctas in" style={d(3)}>
          <a className="sbtn hot" href={`mailto:${profile.email}`}>{s.contact.email}</a>
          {whatsapp && (
            <a className="sbtn" href={whatsapp} target="_blank" rel="noopener noreferrer">{s.contact.whatsapp}</a>
          )}
        </div>
      </div>
      <div className="side" data-ui>
        {profile.photo && <Pic src={profile.photo} alt={profile.name} sizes="(max-width: 860px) 90vw, 400px" position="50% 25%" className="contact-pic in" delay={2} />}
        <div className="reach glowset" dir="ltr">
          <a className="card in" style={d(3)} href={`mailto:${profile.email}`}>
            <small>{s.contact.labels.email}</small>
            {profile.email}
          </a>
          <a className="card in" style={d(4)} href={`tel:${profile.phone.replace(/\s/g, "")}`}>
            <small>{s.contact.labels.phone}</small>
            {profile.phone}
          </a>
          {github && (
            <a className="card in" style={d(5)} href={github} target="_blank" rel="noopener noreferrer">
              <small>{s.contact.labels.github}</small>
              {handle(github)} ↗
            </a>
          )}
          {linkedin && (
            <a className="card in" style={d(6)} href={linkedin} target="_blank" rel="noopener noreferrer">
              <small>{s.contact.labels.linkedin}</small>
              {profile.name.split(" ").slice(0, 2).join(" ")} ↗
            </a>
          )}
        </div>
      </div>
    </Slide>
  );
}
