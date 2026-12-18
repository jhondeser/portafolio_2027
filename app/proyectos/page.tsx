import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import ProjectsBrowser from "./ProjectsBrowser";
import { profile, projectsByDate } from "@/data/content";
import { site } from "@/data/servicios";
import s from "./proyectos.module.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  title: "Proyectos · JHONDESER — Desarrollo web en Valencia",
  description:
    "Webs, tiendas online y plataformas desarrolladas por Jhonatan Mogollon (Jhondeser) con Next.js y React en Valencia.",
  alternates: { canonical: "/proyectos" },
};

export default function Proyectos() {
  const years = projectsByDate.map((p) => p.year);
  const range = years.length ? `${Math.min(...years)}–${Math.max(...years)}` : "";

  return (
    <>
      <Nav
        links={[]}
        pages={[
          { href: "/proyectos", label: "Proyectos" },
          { href: "/servicios", label: "Webs para negocios" },
          { href: "/", label: "Portafolio" },
        ]}
      />
      <main>
        <section className={s.top}>
          <div className="wrap">
            <Reveal>
              <p className="kicker">Archivo · {range}</p>
            </Reveal>
            <div className={s.head}>
              <Reveal delay={100}>
                <h1 className={`display ${s.title}`}>Proyectos</h1>
              </Reveal>
              <Reveal delay={200}>
                <p className={s.lead}>
                  Plantillas para negocios locales, tiendas, plataformas y webs profesionales. Los más
                  recientes primero; las demos usan negocios ficticios.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section className={s.list}>
          <div className="wrap">
            <ProjectsBrowser projects={projectsByDate} />
          </div>
        </section>

        <section className={s.cta}>
          <div className="wrap">
            <Reveal>
              <p className="kicker">¿El siguiente?</p>
              <h2 className={`display ${s.ctaTitle}`}>Puede ser el tuyo.</h2>
              <div className={s.ctaRow}>
                <Link href="/servicios" className="btn">
                  Webs para negocios <span>→</span>
                </Link>
                <a href={`mailto:${profile.email}`} className="btn btn--ghost">
                  {profile.email}
                </a>
              </div>
            </Reveal>
          </div>
          <footer className={`wrap ${s.footer}`}>
            <span>JHONDESER © {new Date().getFullYear()}</span>
            <span>Memento vivere</span>
            <Link href="/">Volver al portafolio ↑</Link>
          </footer>
        </section>
      </main>
    </>
  );
}
