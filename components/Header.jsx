"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Marca en el menú la sección que está en el centro de la pantalla
  useEffect(() => {
    const sections = nav.map((n) => document.querySelector(n.href)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive("#" + e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    const onTop = () => {
      setScrolled(window.scrollY > 40);
      if (window.scrollY < 200) setActive(null);
    };
    onTop();
    window.addEventListener("scroll", onTop, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onTop); };
  }, []);

  return (
    <header className={`header ${open ? "is-open" : ""} ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header__row">
        <a href="#inicio" className="header__brand" onClick={() => setOpen(false)}>
          <Logo compact />
        </a>
        <nav className="header__nav" aria-label="Principal">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={active === n.href ? "is-active" : undefined}
              aria-current={active === n.href ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a className="header__wa" href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp">
          <WhatsAppIcon width="22" height="22" />
        </a>
        <button
          className="header__burger"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
        <span className="header__progress" aria-hidden="true" />
      </div>
    </header>
  );
}
