import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import LeadForm from "./LeadForm";
import { profile } from "@/data/content";
import { faq, hero, maintenance, plans, sectors, site, steps, whatsappUrl } from "@/data/servicios";
import s from "./servicios.module.css";

const title = "Diseño web en Valencia y Burjassot para negocios locales";
const description =
  "Webs para restaurantes, oficios, barberías, estética y profesionales en Valencia y Burjassot. Con WhatsApp, Google Maps y SEO local, listas en días. Desde 300 €.";

export const metadata: Metadata = {
  metadataBase: new URL(site.baseUrl),
  title: `${title} | JHONDESER`,
  description,
  keywords: [
    "diseño web Valencia",
    "diseño web Burjassot",
    "página web negocio local",
    "web para restaurante Valencia",
    "web para barbería Valencia",
    "web para electricista",
    "web para fontanero",
    "SEO local Valencia",
  ],
  alternates: { canonical: "/servicios" },
  openGraph: { type: "website", locale: "es_ES", url: "/servicios", title, description },
};

const navLinks = [
  { id: "planes", label: "Planes" },
  { id: "ejemplos", label: "Ejemplos" },
  { id: "proceso", label: "Cómo trabajo" },
  { id: "contacto", label: "Contacto" },
];

const roman = ["I", "II", "III", "IV", "V"];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "JHONDESER · Diseño web para negocios locales",
    description,
    url: `${site.baseUrl}/servicios`,
    email: `mailto:${profile.email}`,
    telephone: profile.phone.replace(/\s/g, ""),
    areaServed: site.areaServed.map((name) => ({ "@type": "Place", name })),
    priceRange: "Desde 300 €",
    founder: { "@type": "Person", name: profile.name },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Servicios() {
  const wa = whatsappUrl(hero.waMessage);

  return (
    <>
      <Nav links={navLinks} pages={[{ href: "/proyectos", label: "Proyectos" }, { href: "/", label: "Portafolio" }]} />
      <main>
        {/* ---------- Portada ---------- */}
        <section className={s.hero}>
          <div className={`wrap ${s.heroGrid}`}>
            <div>
              <Reveal>
                <p className="kicker">{hero.kicker}</p>
              </Reveal>
              <Reveal delay={120}>
                <h1 className={`display ${s.title}`}>
                  {hero.title[0]}
                  <br />
                  {hero.title[1]} <em>{hero.title[2]}</em>
                </h1>
              </Reveal>
              <Reveal delay={240}>
                <p className={s.intro}>{hero.intro}</p>
              </Reveal>
              <Reveal delay={360} className={s.ctas}>
                <a href={wa} className="btn" target="_blank" rel="noreferrer">
                  Escríbeme por WhatsApp <span>→</span>
                </a>
                <a href="#ejemplos" className="btn btn--ghost">
                  Ver ejemplos
                </a>
              </Reveal>
              <Reveal delay={480}>
                <p className={s.from}>
                  {hero.from} <span>· precio cerrado tras ver tu negocio</span>
                </p>
              </Reveal>
            </div>

            <Reveal delay={300} className={s.phoneWrap}>
              <div className={s.phone} aria-label="Ejemplo de web de un negocio local en el móvil">
                <div className={s.notch} aria-hidden />
                <div className={s.screen}>
                  <p className={s.mName}>Tu negocio</p>
                  <p className={s.mOpen}>
                    <i aria-hidden /> Abierto · cierra a las 20:00
                  </p>
                  <div className={s.mMap} aria-hidden>
                    <span className={s.mPin} />
                  </div>
                  <p className={s.mAddr}>Tu calle, 12 · Burjassot</p>
                  <span className={`${s.mBtn} ${s.mBtnMain}`}>WhatsApp</span>
                  <div className={s.mRow}>
                    <span className={s.mBtn}>Llamar</span>
                    <span className={s.mBtn}>Cómo llegar</span>
                  </div>
                  <div className={s.mGallery} aria-hidden>
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
              <p className={s.phoneTag}>Así te ve tu cliente · ejemplo</p>
            </Reveal>
          </div>
        </section>

        {/* ---------- Planes ---------- */}
        <section id="planes" className="section">
          <div className="wrap">
            <div className={s.head}>
              <Reveal>
                <p className="kicker">Qué consigues</p>
                <h2 className={`display ${s.h2}`}>Tres niveles</h2>
              </Reveal>
              <Reveal delay={120}>
                <p className={s.lead}>
                  Cada nivel incluye todo lo del anterior. Te digo cuál te conviene al ver tu negocio, no antes.
                </p>
              </Reveal>
            </div>

            <ol className={s.plans}>
              {plans.map((p, i) => (
                <Reveal as="li" key={p.id} delay={i * 110} className={`${s.plan} ${p.recommended ? s.rec : ""}`}>
                  <div className={s.planTop}>
                    <span className={s.planNum}>{roman[i]}</span>
                    {p.recommended && <span className={s.badge}>Recomendado</span>}
                  </div>
                  <h3 className={s.planName}>{p.name}</h3>
                  <p className={s.promise}>{p.promise}</p>
                  <ul className={s.benefits}>
                    {p.benefits.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <p className={s.ideal}>
                    <span>Ideal para</span> {p.idealFor}
                  </p>
                </Reveal>
              ))}
            </ol>

            <Reveal>
              <div className={s.priceStrip}>
                <p>
                  <strong>{hero.from}</strong> · pago 50 % al empezar y 50 % al publicar
                </p>
                <a href={wa} target="_blank" rel="noreferrer">
                  Pide tu precio cerrado →
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Ejemplos ---------- */}
        <section id="ejemplos" className="section">
          <div className="wrap">
            <div className={s.head}>
              <Reveal>
                <p className="kicker">Ejemplos por sector</p>
                <h2 className={`display ${s.h2}`}>Mira cómo quedaría</h2>
              </Reveal>
              <Reveal delay={120}>
                <p className={s.lead}>
                  Demos con negocios ficticios. La tuya lleva tu nombre, tus fotos, tus colores y tus servicios.
                </p>
              </Reveal>
            </div>

            <ul className={s.sectors}>
              {sectors.map((sec, i) => {
                const [bg, ink, accent] = sec.palette;
                const demo = sec.href
                  ? { href: sec.href, label: "Ver demo ↗" }
                  : {
                      href: whatsappUrl(`Hola Jhonatan, quiero ver la demo de ${sec.name.toLowerCase()}.`),
                      label: "Te la enseño por WhatsApp →",
                    };
                return (
                  <Reveal as="li" key={sec.name} delay={i * 110} className={s.sector}>
                    <div
                      className={s.swatch}
                      style={{ "--sb": bg, "--si": ink, "--sa": accent } as React.CSSProperties}
                      aria-hidden
                    >
                      <span className={s.swName}>{sec.demoName}</span>
                      <span className={s.swLine} />
                      <span className={s.swLine} />
                      <span className={s.swDot} />
                    </div>
                    <p className={s.secCovers}>{sec.covers}</p>
                    <h3 className={s.secName}>{sec.name}</h3>
                    <p className={s.secShows}>{sec.shows}</p>
                    <a href={demo.href} target="_blank" rel="noreferrer" className={s.secLink}>
                      {demo.label}
                    </a>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ---------- Proceso ---------- */}
        <section id="proceso" className={`section ${s.processBand}`}>
          <div className="wrap">
            <Reveal>
              <p className="kicker">Cómo trabajo</p>
            </Reveal>
            <ol className={s.steps}>
              {steps.map((st, i) => (
                <Reveal as="li" key={st.title} delay={i * 110} className={i === 0 ? s.stepMain : ""}>
                  <span className={s.stepNum}>{roman[i]}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------- Mantenimiento + FAQ ---------- */}
        <section id="mantenimiento" className="section">
          <div className={`wrap ${s.split}`}>
            <Reveal>
              <p className="kicker">Mantenimiento</p>
              <h2 className={`display ${s.h2}`}>{maintenance.title}</h2>
              <p className={s.maintText}>{maintenance.text}</p>
              <ul className={s.maintItems}>
                {maintenance.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={150}>
              <p className="kicker">Preguntas</p>
              <div className={s.faq}>
                {faq.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- Contacto ---------- */}
        <section id="contacto" className={`section ${s.contact}`}>
          <div className={`wrap ${s.contactGrid}`}>
            <div>
              <Reveal>
                <p className="kicker">Contacto</p>
                <h2 className={`display ${s.big}`}>
                  Cuéntame
                  <br />
                  de tu negocio.
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className={s.contactText}>
                  Lo más rápido es WhatsApp. Si prefieres, rellena el formulario y te respondo en menos de 24 h.
                </p>
                <a href={wa} className={`btn ${s.waBig}`} target="_blank" rel="noreferrer">
                  WhatsApp · {profile.phone} <span>→</span>
                </a>
                <p className={s.mail}>
                  o escribe a <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </p>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <LeadForm />
            </Reveal>
          </div>

          <footer className={`wrap ${s.footer}`}>
            <span>JHONDESER © {new Date().getFullYear()}</span>
            <span>Diseño web en {site.areaServed.slice(0, 2).join(" y ")}</span>
            <Link href="/">Ver portafolio ↗</Link>
          </footer>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
