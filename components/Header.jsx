"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`header ${open ? "is-open" : ""}`}>
      <div className="container header__row">
        <a href="#inicio" className="header__brand" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav className="header__nav" aria-label="Principal">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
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
      </div>
    </header>
  );
}
