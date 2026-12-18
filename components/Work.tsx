import Link from "next/link";
import Reveal from "./Reveal";
import ProjectRow from "./ProjectRow";
import { projects } from "@/data/content";
import s from "./Sections.module.css";

// En la portada solo los destacados; el archivo completo está en /proyectos.
export default function Work() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="trabajo" className="section">
      <div className="wrap">
        <div className={s.head}>
          <Reveal>
            <p className="kicker">Trabajo seleccionado</p>
            <h2 className={`display ${s.h2}`}>Proyectos</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className={s.lead}>Lo último que he construido: plantillas para negocios locales, plataformas y mi propia marca.</p>
          </Reveal>
        </div>

        <ol className={s.projects}>
          {featured.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 90}>
              <ProjectRow project={p} index={i} />
            </Reveal>
          ))}
        </ol>

        <Reveal>
          <Link href="/proyectos" className={s.allLink}>
            Ver todos los proyectos <span>({projects.length})</span> <i aria-hidden>→</i>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
