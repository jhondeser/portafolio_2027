import type { Project } from "@/data/content";
import s from "./Sections.module.css";

/** Número romano para cualquier posición (I, II … XXIV …). */
export function toRoman(n: number) {
  const map: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
    [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let out = "";
  for (const [v, r] of map) while (n >= v) { out += r; n -= v; }
  return out;
}

/** Una fila de la lista de proyectos. Con enlace si el proyecto está publicado. */
export default function ProjectRow({ project: p, index }: { project: Project; index: number }) {
  const inner = (
    <>
      <span className={s.num}>{toRoman(index + 1)}</span>
      <div className={s.pMain}>
        <h3 className={s.pName}>{p.name}</h3>
        <p className={s.pKind}>
          {p.kind} · {p.year}
        </p>
      </div>
      <p className={s.pDesc}>{p.description}</p>
      <ul className={s.tags}>
        {p.stack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <span className={s.arrow} aria-hidden>
        {p.href ? "↗" : "·"}
      </span>
    </>
  );

  return p.href ? (
    <a className={s.project} href={p.href} target="_blank" rel="noreferrer">
      {inner}
    </a>
  ) : (
    <div className={`${s.project} ${s.soon}`}>{inner}</div>
  );
}
