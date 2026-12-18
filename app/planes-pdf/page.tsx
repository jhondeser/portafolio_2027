import type { Metadata } from "next";
import PrintButton from "./PrintButton";
import { profile } from "@/data/content";
import { clientProvides, comparison, conditions, maintenancePlan, plans, pricing, site } from "@/data/servicios";
import s from "./planes.module.css";

// Página para compartir a mano: no se enlaza desde la web y no se indexa.
export const metadata: Metadata = {
  title: "Planes y precios · JHONDESER",
  robots: { index: false, follow: false, nocache: true },
};

const eur = (n: number) => `${n.toLocaleString("es-ES")} €`;
const roman = ["I", "II", "III"];

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <span className={s.yes}>✓</span>;
  if (v === false) return <span className={s.no}>—</span>;
  return <span>{v}</span>;
}

export default function PlanesPdf() {
  const year = new Date().getFullYear();

  return (
    <div className={s.page}>
      <div className={s.toolbar}>
        <PrintButton />
      </div>

      <article className={s.sheet}>
        {/* ---------- Cabecera ---------- */}
        <header className={s.header}>
          <div>
            <p className={s.mark}>JHONDESER</p>
            <h1 className={s.title}>Planes web para negocios locales</h1>
          </div>
          <div className={s.meta}>
            <p className={s.launch}>{pricing.launch}</p>
            <p>{pricing.validity}</p>
            <p>{pricing.vat}</p>
          </div>
        </header>

        {/* ---------- Planes ---------- */}
        <section className={s.plans} aria-label="Planes">
          {plans.map((p, i) => (
            <div key={p.id} className={`${s.plan} ${p.recommended ? s.rec : ""}`}>
              <p className={s.planTop}>
                <span>{roman[i]}</span>
                {p.recommended && <span className={s.badge}>Recomendado</span>}
              </p>
              <h2 className={s.planName}>{p.name}</h2>
              <p className={s.price}>
                {eur(p.price)} <small>+ IVA</small>
              </p>
              <p className={s.promise}>{p.promise}</p>
              <p className={s.diff}>{p.difference}</p>
              <p className={s.maintLine}>
                Mantenimiento: <strong>{eur(maintenancePlan.monthly[p.id])}/mes</strong>
              </p>
            </div>
          ))}
        </section>

        {/* ---------- Comparativa ---------- */}
        <section className={s.block} aria-label="Qué incluye cada plan">
          <h3 className={s.h3}>Qué incluye cada plan</h3>
          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Incluye</span>
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={i}>
                        <Cell v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---------- Mantenimiento ---------- */}
        <section className={`${s.block} ${s.maint}`} aria-label="Mantenimiento mensual">
          <div>
            <h3 className={s.h3}>Mantenimiento mensual</h3>
            <div className={s.maintPrices}>
              <p>
                <strong>{eur(maintenancePlan.monthly.presencia)}/mes</strong> Presencia y Escaparate
              </p>
              <p>
                <strong>{eur(maintenancePlan.monthly.autonomo)}/mes</strong> Negocio autónomo
              </p>
              <p className={s.annual}>
                Pago anual: 12 meses por {maintenancePlan.annualMonthsPaid} ·{" "}
                {eur(maintenancePlan.monthly.presencia * maintenancePlan.annualMonthsPaid)} /{" "}
                {eur(maintenancePlan.monthly.autonomo * maintenancePlan.annualMonthsPaid)} al año
              </p>
            </div>
            <p className={s.small}>{maintenancePlan.terms}</p>
            <p className={s.small}>{maintenancePlan.why}</p>
          </div>
          <div>
            <p className={s.label}>Incluye</p>
            <ul className={s.list}>
              {maintenancePlan.includes.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <p className={s.small}>{maintenancePlan.excludes}</p>
          </div>
        </section>

        {/* ---------- Condiciones ---------- */}
        <section className={`${s.block} ${s.conds}`} aria-label="Condiciones">
          <div>
            <h3 className={s.h3}>Condiciones</h3>
            <dl className={s.dl}>
              {conditions.map((c) => (
                <div key={c.title}>
                  <dt>{c.title}</dt>
                  <dd>{c.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h3 className={s.h3}>Qué necesito de ti</h3>
            <ul className={s.list}>
              {clientProvides.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Pie ---------- */}
        <footer className={s.footer}>
          <p>
            <strong>{profile.name}</strong> · Diseño web en {site.areaServed.slice(0, 2).join(" y ")}
          </p>
          <p>
            WhatsApp {profile.phone} · {profile.email}
          </p>
          <p>
            {pricing.vat} {pricing.launch} {pricing.validity}. © {year}
          </p>
        </footer>
      </article>
    </div>
  );
}
