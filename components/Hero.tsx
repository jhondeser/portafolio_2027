import Reveal from "./Reveal";
import { profile } from "@/data/content";
import styles from "./Hero.module.css";

const code = [
  { t: "const", k: "jhondeser", r: " = {" },
  { p: "  rol", v: `"${profile.role.toLowerCase()}",` },
  { p: "  base", v: `"${profile.location}",` },
  { p: "  stack", v: `["React", "Next.js", "TS"],` },
  { p: "  enseña", v: `true,` },
  { p: "  lema", v: `"memento vivere",` },
  { r: "};" },
];

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <Reveal>
            <p className={styles.meta}>
              {profile.name} · {profile.location}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className={`display ${styles.title}`}>{profile.alias}</h1>
          </Reveal>
          <Reveal delay={240}>
            <span className={styles.rule} aria-hidden />
            <p className={styles.roles}>
              {profile.role}
              <br />
              {profile.roleSecondary}
            </p>
          </Reveal>
          <Reveal delay={360}>
            <p className={styles.intro}>{profile.intro}</p>
          </Reveal>
          <Reveal delay={480} className={styles.ctas}>
            <a href="#trabajo" className="btn">
              Ver trabajo <span>→</span>
            </a>
            <a href="#contacto" className="btn btn--ghost">
              Hablemos
            </a>
          </Reveal>
        </div>

        <Reveal delay={300} className={styles.visual}>
          <div className={styles.card} aria-label="Ficha en código">
            <div className={styles.bar}>
              <i />
              <i />
              <i />
              <span>jhondeser.ts</span>
            </div>
            <pre className={styles.code}>
              {code.map((line, i) => (
                <span key={i} className={styles.line} style={{ "--i": i } as React.CSSProperties}>
                  <em>{String(i + 1).padStart(2, "0")}</em>
                  {line.t && <b>{line.t} </b>}
                  {line.k && <strong>{line.k}</strong>}
                  {line.p && <>{line.p}: </>}
                  {line.v && <u>{line.v}</u>}
                  {line.r}
                </span>
              ))}
              <span className={styles.caret} aria-hidden />
            </pre>
          </div>
          <p className={styles.tag}>Recuerda vivir. Escribe código que dure.</p>
        </Reveal>
      </div>
      <span className={styles.scroll} aria-hidden />
    </section>
  );
}
