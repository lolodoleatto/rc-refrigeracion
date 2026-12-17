import "@fontsource/red-hat-display/latin-300.css";
import "@fontsource/red-hat-display/latin-500.css";
import "@fontsource/red-hat-display/latin-700.css";
import "@fontsource/red-hat-display/latin-800.css";
import "@fontsource/red-hat-text/latin-400.css";
import "@fontsource/red-hat-text/latin-500.css";
import "@fontsource/red-hat-text/latin-700.css";
import "./globals.css";

export const metadata = {
  title: "RC Refrigeración Industrial | Montaje de frío industrial con amoníaco",
  description:
    "Instalación y montaje de frío industrial con amoníaco, salas de máquinas, cañerías, aislación y mantenimiento de compresores BMC y Mycom. Desde 2001, en todo el país.",
  openGraph: {
    title: "RC Refrigeración Industrial",
    description: "Montaje de frío industrial con amoníaco. Desde 2001, en todo el país.",
    images: ["/img/hero-canerias-techo.webp"],
    locale: "es_AR",
    type: "website",
  },
};

// Solo prepara la página para las animaciones de entrada (oculta los [data-reveal]).
// Las revela ScrollEffects.jsx cuando React ya cargó: si se marcaran acá, antes de React,
// el HTML no coincidiría con lo que React espera (error de hidratación).
// Respaldo: si React no arrancó en 4 s, se muestra todo sin animación.
const revealScript = `(function(){var d=document.documentElement;
if(!('IntersectionObserver' in window))return;
d.classList.add('js');
setTimeout(function(){if(!d.hasAttribute('data-ready'))d.classList.remove('js');},4000);})();`;

export const viewport = { themeColor: "#0b1b2b" };

export default function RootLayout({ children }) {
  return (
    <html lang="es-AR" suppressHydrationWarning>
      <body>
        {children}
        {/* Animación de entrada: script inline para que funcione aunque tarde el JS de React */}
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </body>
    </html>
  );
}
