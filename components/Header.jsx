"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div className="container header__row">
        <a href="#inicio" className="header__brand" onClick={() => setOpen(false)}>
          <Logo inverted={!scrolled || open} />
        </a>
        <nav className="header__nav" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--wa header__cta" href={waLink()} target="_blank" rel="noopener">
          <WhatsAppIcon /> <span>Escribinos</span>
        </a>
        <button
          className="header__burger"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}
