"use client";

import { useState } from "react";
import { profile } from "@/data/content";
import { businessTypes, presenceOptions, whatsappUrl } from "@/data/servicios";
import s from "./servicios.module.css";

/**
 * Sin backend: el formulario compone el mensaje y lo abre en WhatsApp o en el correo.
 * No se guarda nada; el cliente decide si lo envía.
 */
export default function LeadForm() {
  const [type, setType] = useState(businessTypes[0]);
  const [presence, setPresence] = useState(presenceOptions[1]);
  const [error, setError] = useState("");

  const compose = (form: HTMLFormElement) => {
    const d = new FormData(form);
    const name = String(d.get("name") || "").trim();
    const need = String(d.get("need") || "").trim();
    if (!name || !need) {
      setError("Dime tu nombre y qué necesitas para poder responderte.");
      return null;
    }
    setError("");
    const link = String(d.get("link") || "").trim();
    return [
      `Hola Jhonatan, soy ${name}.`,
      `Negocio: ${type}`,
      `Ahora mismo: ${presence}${link ? ` (${link})` : ""}`,
      `Necesito: ${need}`,
    ].join("\n");
  };

  const sendWhatsApp = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const msg = compose(e.currentTarget);
    if (msg) window.open(whatsappUrl(msg), "_blank", "noopener");
  };

  const sendMail = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form;
    if (!form) return;
    const msg = compose(form);
    if (msg)
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        `Web para mi negocio (${type})`
      )}&body=${encodeURIComponent(msg)}`;
  };

  return (
    <form className={s.form} onSubmit={sendWhatsApp} noValidate>
      <label className={s.field}>
        <span>Tu nombre</span>
        <input name="name" autoComplete="name" placeholder="Nombre y negocio" required />
      </label>

      <fieldset className={s.field}>
        <legend>Tipo de negocio</legend>
        <div className={s.chips}>
          {businessTypes.map((t) => (
            <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className={s.field}>
        <legend>¿Tienes web o Instagram?</legend>
        <div className={s.chips}>
          {presenceOptions.map((t) => (
            <button key={t} type="button" aria-pressed={presence === t} onClick={() => setPresence(t)}>
              {t}
            </button>
          ))}
        </div>
        {presence !== "Nada todavía" && (
          <input name="link" className={s.inline} placeholder="Enlace o @usuario (opcional)" />
        )}
      </fieldset>

      <label className={s.field}>
        <span>¿Qué necesitas?</span>
        <textarea
          name="need"
          rows={3}
          placeholder="Ej.: que me encuentren en Google, enseñar mis trabajos, poder cambiar la carta…"
          required
        />
      </label>

      {error && (
        <p className={s.error} role="alert">
          {error}
        </p>
      )}

      <div className={s.formActions}>
        <button type="submit" className="btn">
          Enviar por WhatsApp <span>→</span>
        </button>
        <button type="button" className="btn btn--ghost" onClick={sendMail}>
          Prefiero correo
        </button>
      </div>
      <p className={s.privacy}>
        No guardo nada desde aquí: el mensaje se abre en tu WhatsApp o tu correo y tú decides enviarlo. Solo uso tus datos
        para responderte.
      </p>
    </form>
  );
}
