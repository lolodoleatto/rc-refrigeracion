"use client";
import { useState } from "react";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

const topics = [
  "Instalación o montaje nuevo",
  "Mantenimiento de compresores",
  "Compresores, repuestos o materiales",
  "Una falla / urgencia",
  "Otro",
];

// No hay servidor: el formulario arma el mensaje y lo abre en WhatsApp.
export default function ContactForm() {
  const [topic, setTopic] = useState(topics[0]);

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Hola RC, les escribo desde la web.`,
      `Nombre: ${f.get("nombre")}`,
      f.get("empresa") && `Empresa: ${f.get("empresa")}`,
      f.get("localidad") && `Localidad: ${f.get("localidad")}`,
      `Consulta: ${topic}`,
      f.get("mensaje") && `\n${f.get("mensaje")}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <fieldset className="form__topics">
        <legend>¿Sobre qué es la consulta?</legend>
        {topics.map((t) => (
          <label key={t} className={`chip ${topic === t ? "is-on" : ""}`}>
            <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} />
            {t}
          </label>
        ))}
      </fieldset>
      <div className="form__row">
        <label className="field">
          <span>Nombre</span>
          <input name="nombre" required autoComplete="name" placeholder="Tu nombre" />
        </label>
        <label className="field">
          <span>Empresa</span>
          <input name="empresa" autoComplete="organization" placeholder="Opcional" />
        </label>
      </div>
      <label className="field">
        <span>Localidad / planta</span>
        <input name="localidad" placeholder="Dónde está la instalación" />
      </label>
      <label className="field">
        <span>Contanos un poco más</span>
        <textarea name="mensaje" rows={4} placeholder="Equipo, marca, qué necesitás…" />
      </label>
      <button type="submit" className="btn btn--primary btn--lg">
        <WhatsAppIcon /> Enviar por WhatsApp
      </button>
      <p className="form__hint">Se abre WhatsApp con tu mensaje listo para enviar.</p>
    </form>
  );
}
