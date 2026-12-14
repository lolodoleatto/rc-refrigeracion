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

const revealScript = `(function(){var d=document.documentElement;d.classList.add('js');
if(!('IntersectionObserver' in window)){d.classList.remove('js');return;}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}})},{rootMargin:'0px 0px -10% 0px',threshold:0.08});
document.querySelectorAll('[data-reveal]').forEach(function(el){io.observe(el)});})();`;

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
