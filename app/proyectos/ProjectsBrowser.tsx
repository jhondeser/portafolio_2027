"use client";

import { useMemo, useState } from "react";
import ProjectRow from "@/components/ProjectRow";
import { projectCategories, type Project } from "@/data/content";
import list from "@/components/Sections.module.css";
import s from "./proyectos.module.css";

const ALL = "Todos";

/** Lista completa con filtros por categoría (solo muestra las categorías que tienen proyectos). */
export default function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>(ALL);

  const counts = useMemo(() => {
    const c = new Map<string, number>();
    projects.forEach((p) => c.set(p.category, (c.get(p.category) ?? 0) + 1));
    return c;
  }, [projects]);

  const options = [ALL, ...projectCategories.filter((c) => counts.has(c))];
  const shown = filter === ALL ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      {options.length > 2 && (
        <div className={s.filters} role="group" aria-label="Filtrar por tipo">
          {options.map((o) => (
            <button key={o} type="button" aria-pressed={filter === o} onClick={() => setFilter(o)}>
              {o}
              <span>{o === ALL ? projects.length : counts.get(o)}</span>
            </button>
          ))}
        </div>
      )}

      {/* key={filter}: al cambiar de filtro la lista vuelve a aparecer con un fundido suave */}
      <ol className={`${list.projects} ${s.fade}`} key={filter} aria-live="polite">
        {shown.map((p, i) => (
          <li key={p.slug} style={{ "--i": i } as React.CSSProperties}>
            <ProjectRow project={p} index={i} />
          </li>
        ))}
      </ol>

      {shown.length === 0 && <p className={s.empty}>Todavía no hay proyectos en esta categoría.</p>}
    </>
  );
}
