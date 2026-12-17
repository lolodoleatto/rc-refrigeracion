"use client";
import { useEffect } from "react";

// Efectos atados al scroll: barra de progreso del header, paralaje del hero
// y de las fotos ([data-parallax]) y contadores ([data-count]).
// También revela las animaciones de entrada ([data-reveal]) cuando aparecen en pantalla.
export default function ScrollEffects() {
  // Entradas: corre después de la hidratación, así el HTML del servidor y el de React coinciden
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js")) return; // sin IntersectionObserver o venció el respaldo
    root.setAttribute("data-ready", "");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const header = document.querySelector(".header");
    const hero = document.querySelector(".hero");
    const heroBg = hero?.querySelector(".hero__bg");
    const heroInner = hero?.querySelector(".hero__inner");
    const parallax = [...document.querySelectorAll("[data-parallax]")];

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;

      header?.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);

      if (hero) {
        const h = hero.offsetHeight;
        if (y < h) {
          heroBg?.style.setProperty("translate", `0 ${(y * 0.35).toFixed(1)}px`);
          heroInner?.style.setProperty("translate", `0 ${(y * 0.18).toFixed(1)}px`);
          heroInner?.style.setProperty("opacity", Math.max(0, 1 - (y / h) * 1.3).toFixed(3));
        }
      }

      for (const el of parallax) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) continue;
        const offset = (r.top + r.height / 2 - vh / 2) / vh; // -1 .. 1 aprox.
        const amount = r.height * 0.06;
        el.style.setProperty("--py", `${(-offset * amount).toFixed(1)}px`);
      }
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Contadores: arrancan en 0 y suben cuando aparecen en pantalla
    const counters = [...document.querySelectorAll("[data-count]")];
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);
    const run = (el) => {
      const target = Number(el.dataset.count);
      const dur = 1400 + target * 15;
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(easeOut(t) * target);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { io.unobserve(e.target); setTimeout(() => run(e.target), 250); }
      }),
      { threshold: 0.6 }
    );
    counters.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight) { el.textContent = "0"; io.observe(el); }
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io.disconnect();
    };
  }, []);

  return null;
}
