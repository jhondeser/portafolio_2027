import Reveal from "./Reveal";
import { about } from "@/data/content";
import s from "./Sections.module.css";

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className={`wrap ${s.split}`}>
        <Reveal>
          <p className="kicker">Sobre mí</p>
          <h2 className={`display ${s.h2}`}>
            Construir
            <br />y enseñar
          </h2>
        </Reveal>
        <div className={s.prose}>
          {about.map((para, i) => (
            <Reveal key={i} delay={120 + i * 120}>
              <p>{para}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
