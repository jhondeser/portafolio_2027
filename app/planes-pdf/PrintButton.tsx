"use client";

import s from "./planes.module.css";

export default function PrintButton() {
  return (
    <button type="button" className={s.print} onClick={() => window.print()}>
      Guardar como PDF / imprimir
    </button>
  );
}
