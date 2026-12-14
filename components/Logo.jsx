// LOGO TEMPORAL — cuando esté el logo definitivo, reemplazá este componente
// por un <img src="/logo.svg" ... /> y listo: se usa en el header y el footer.
export default function Logo({ inverted = false }) {
  return (
    <span className={`logo ${inverted ? "logo--inv" : ""}`} aria-label="RC Refrigeración Industrial">
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" width="40" height="40">
          <rect x="1" y="1" width="38" height="38" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M1 27 H39" stroke="currentColor" strokeWidth="1" opacity=".45" />
          <text x="20" y="22" textAnchor="middle" className="logo__rc">RC</text>
          <text x="20" y="35" textAnchor="middle" className="logo__since">2001</text>
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__name">RC Refrigeración</span>
        <span className="logo__sub">Industrial</span>
      </span>
    </span>
  );
}
