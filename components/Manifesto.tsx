import Reveal from "./Reveal";
import { manifesto } from "@/data/content";
import s from "./Sections.module.css";

export default function Manifesto() {
  return (
    <section className={`section ${s.manifesto}`}>
      <div className="wrap">
        <Reveal>
          <p className="kicker">Manifiesto</p>
        </Reveal>
        <Reveal delay={120}>
          <blockquote className={s.quote}>{manifesto.quote}</blockquote>
        </Reveal>
        <Reveal delay={240}>
          <p className={s.sign}>{manifesto.sign}</p>
        </Reveal>
      </div>
    </section>
  );
}
