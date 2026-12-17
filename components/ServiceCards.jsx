"use client";
import { useState } from "react";
import { PlusIcon } from "./Icons";

// Tarjetas con foto. El botón "+" da vuelta la tarjeta y muestra el detalle.
export default function ServiceCards({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="cards">
      {items.map((s, i) => (
        <article key={s.title} className={`card ${open === i ? "is-open" : ""}`} data-reveal style={{ "--i": i }}>
          <img src={s.img} alt="" loading="lazy" />
          <div className="card__shade" />
          <h3>{s.title}</h3>
          <div className="card__detail">
            <p>{s.text}</p>
          </div>
          <button
            className="card__plus"
            aria-expanded={open === i}
            aria-label={open === i ? "Cerrar detalle" : `Ver detalle: ${s.title}`}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <PlusIcon />
          </button>
        </article>
      ))}
    </div>
  );
}
