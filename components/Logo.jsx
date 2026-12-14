// LOGO TEMPORAL: cuando esté el logo definitivo, reemplazá este componente
// por un <img src="/logo.svg" alt="RC Refrigeración Industrial" /> y listo.
// Se usa en el header y en el footer.
export default function Logo() {
  return (
    <span className="logo" aria-label="RC Refrigeración Industrial">
      <span className="logo__mark" aria-hidden="true">RC</span>
      <span className="logo__text">
        <span className="logo__name">RC <b>REFRIGERACIÓN</b></span>
        <span className="logo__sub">Industrial</span>
      </span>
    </span>
  );
}
