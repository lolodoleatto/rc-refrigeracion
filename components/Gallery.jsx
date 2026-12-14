"use client";
import { useCallback, useEffect, useState } from "react";

export default function Gallery({ items }) {
  const [idx, setIdx] = useState(null);
  const close = useCallback(() => setIdx(null), []);
  const step = useCallback((d) => setIdx((v) => (v + d + items.length) % items.length), [items.length]);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [idx, close, step]);

  return (
    <>
      <ul className="works__grid">
        {items.map((w, i) => (
          <li key={w.src} className={`works__item ${w.span ? "works__item--" + w.span : ""}`} data-reveal>
            <button onClick={() => setIdx(i)} aria-label={`Ampliar: ${w.alt}`}>
              <img src={w.src} alt={w.alt} loading="lazy" />
              <span className="works__cap">
                <span className="works__tag">{String(i + 1).padStart(2, "0")} · {w.tag}</span>
                <span className="works__alt">{w.alt}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {idx !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={close}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={items[idx].src} alt={items[idx].alt} />
            <figcaption>
              <span className="mono">{String(idx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
              {items[idx].alt}
            </figcaption>
          </figure>
          <button className="lightbox__btn lightbox__prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Anterior">‹</button>
          <button className="lightbox__btn lightbox__next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Siguiente">›</button>
          <button className="lightbox__close" onClick={close} aria-label="Cerrar">Cerrar ✕</button>
        </div>
      )}
    </>
  );
}
