import Reveal from "./Reveal";
import { profile } from "@/data/content";
import s from "./Sections.module.css";

export default function Contact() {
  const socials = profile.socials.filter((x) => x.href);
  const tel = profile.phone.replace(/\s/g, "");

  return (
    <section id="contacto" className={`section ${s.contact}`}>
      <div className="wrap">
        <Reveal>
          <p className="kicker">Contacto</p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className={`display ${s.big}`}>
            Solo hay una vida.
            <br />
            Construyamos algo.
          </h2>
        </Reveal>
        <Reveal delay={240} className={s.contactRow}>
          <a className={s.mail} href={`mailto:${profile.email}`}>
            {profile.email} <span aria-hidden>→</span>
          </a>
          <a className={s.phone} href={`tel:${tel}`}>
            {profile.phone}
          </a>
        </Reveal>
        <Reveal delay={360}>
          <ul className={s.socials}>
            {socials.map((x) => (
              <li key={x.label}>
                <a href={x.href} target="_blank" rel="noreferrer">
                  {x.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <footer className={`wrap ${s.footer}`}>
        <span>JHONDESER © {new Date().getFullYear()}</span>
        <span>Memento vivere</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </section>
  );
}
