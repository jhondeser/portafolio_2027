import Link from "next/link";
import Reveal from "./Reveal";
import { services, process } from "@/data/content";
import s from "./Sections.module.css";

export default function Services() {
  return (
    <section id="servicios" className="section">
      <div className="wrap">
        <div className={s.head}>
          <Reveal>
            <p className="kicker">Para tu proyecto</p>
            <h2 className={`display ${s.h2}`}>Servicios</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className={s.lead}>Precios orientativos. El presupuesto final se cierra tras una llamada.</p>
          </Reveal>
        </div>

        <ul className={s.services}>
          {services.map((sv, i) => (
            <Reveal as="li" key={sv.name} delay={i * 90} className={s.service}>
              <h3>{sv.name}</h3>
              <p>{sv.detail}</p>
              <span>
                desde <strong>{sv.from}</strong>
              </span>
            </Reveal>
          ))}
        </ul>

        <Reveal>
          <Link href="/servicios" className={s.local}>
            <span>
              <small>¿Tienes un negocio local?</small>
              Webs para restaurantes, oficios, barberías y profesionales de Valencia
            </span>
            <span aria-hidden>→</span>
          </Link>
        </Reveal>

        <Reveal>
          <p className={`kicker ${s.processKicker}`}>Cómo trabajo</p>
        </Reveal>
        <ol className={s.process}>
          {process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 110}>
              <span className={s.stepNum}>{["I", "II", "III", "IV", "V"][i]}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
