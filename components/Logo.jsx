// Logo definitivo.
// - `compact`: solo el isotipo (copo), para el header.
// - por defecto: logo completo para fondo oscuro (footer).
// - `inverted`: logo completo con colores originales, para fondo claro.
export default function Logo({ compact = false, inverted = false }) {
  if (compact) {
    return (
      <span className="logo logo--compact">
        <img src="/isotipo.png" alt="RC Refrigeración Industrial" width="160" height="160" />
      </span>
    );
  }
  return (
    <span className="logo">
      <img
        src={inverted ? "/logo.png" : "/logo-fondo-oscuro.png"}
        alt="RC Refrigeración Industrial"
        width="413"
        height="180"
      />
    </span>
  );
}
