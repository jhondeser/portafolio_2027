import Reveal from "./Reveal";
import { stack } from "@/data/content";
import s from "./Sections.module.css";

export default function Stack() {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal>
          <p className="kicker">Herramientas</p>
          <h2 className={`display ${s.h2}`}>Stack</h2>
        </Reveal>
        <div className={s.stack}>
          {stack.map((g, i) => (
            <Reveal key={g.group} delay={i * 90} className={s.stackCol}>
              <h3 className={s.stackTitle}>{g.group}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
