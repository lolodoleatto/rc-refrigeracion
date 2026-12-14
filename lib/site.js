// ============================================================
//  DATOS DEL SITIO — editá acá y se actualiza toda la web
// ============================================================

export const site = {
  name: "RC Refrigeración Industrial",
  legalName: "RC Refrigeración Industrial SRL",
  since: 2001,

  // PENDIENTE: número corporativo de WhatsApp, solo dígitos con código de país.
  // Ejemplo: "5493492000000"
  whatsapp: "5490000000000",

  // PENDIENTE: confirmar número de la dirección del taller
  address: "Av. 500 Millas Argentinas 56, Rafaela, Santa Fe",
  addressNote: "Número a confirmar",
  zone: "Trabajamos en todo el país",
};

export const waLink = (text = "Hola RC, quería hacer una consulta.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { href: "#servicios", label: "Servicios" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#productos", label: "Productos" },
  { href: "#historia", label: "Historia" },
  { href: "#contacto", label: "Contacto" },
];

export const industries = [
  "Frigoríficos",
  "Industria láctea",
  "Cámaras y bancos de frío",
  "Cítricos",
  "Pescaderías",
  "Fábricas de hielo",
  "Chacinados",
  "Industria química",
];

// Los 3 servicios principales (tarjetas con foto)
export const mainServices = [
  {
    title: "Instalaciones de frío con amoníaco",
    img: "/img/hero-canerias-techo.webp",
    text: "Armamos la instalación de lo que tu empresa ya compró: sala de máquinas, cámaras, túneles y todo el tendido de cañerías. No armamos la estructura de paneles de las cámaras.",
  },
  {
    title: "Montaje de máquinas y estructuras",
    img: "/img/sala-maquinas.webp",
    text: "Bases, estructuras y pasarelas para compresores, condensadores y equipos, en planta o sobre el techo. Recibimos los materiales y lo dejamos montado.",
  },
  {
    title: "Mantenimiento de compresores",
    img: "/img/compresor-mycom.webp",
    text: "Cambio de aceite y limpieza de filtros cada 1.200 horas. Si vemos desgaste en el aceite, te avisamos antes de que se convierta en una falla.",
  },
];

// Servicios complementarios (tarjetas con borde)
export const services = [
  { title: "Tableros eléctricos", text: "Tableros de comando y control de cámaras, cableado y conexionado completo." },
  { title: "Aislación de cañerías", text: "Poliuretano expandido con terminación en chapa inoxidable, aluminio o galvanizada." },
  { title: "Puesta en marcha", text: "Antes de habilitar, barremos la cañería con aire, no con refrigerante, para sacar la suciedad del montaje." },
  { title: "Soldadura con argón", text: "Por dentro y por fuera del caño, sin poros ni escoria. La que exigen los refrigerantes nuevos como el CO2." },
];

export const products = [
  { name: "Compresores BMC y Mycom", detail: "Nuevos y reparados" },
  { name: "Repuestos para compresores", detail: "Línea BMC y Mycom" },
  { name: "Bombas de amoníaco", detail: "Equipos y repuestos" },
  { name: "Válvulas de paso", detail: "De ½\" a 5\"" },
  { name: "Cañería Schedule 40", detail: "Sin costura, para gases fríos y calientes" },
  { name: "Aislación para gases fríos", detail: "Poliuretano + chapa inox, aluminio o galvanizada" },
  { name: "Cañería inoxidable", detail: "Para refrigerante y para la línea láctea" },
];

export const works = [
  { src: "/img/hero-canerias-techo.webp", alt: "Cañerías aisladas en inoxidable sobre el techo de una planta", tag: "Cañerías", span: "wide" },
  { src: "/img/compresor-mycom.webp", alt: "Compresor Mycom instalado en sala de máquinas", tag: "Sala de máquinas", span: "tall" },
  { src: "/img/camara-evaporadores.webp", alt: "Evaporadores montados en cámara de frío", tag: "Cámaras" },
  { src: "/img/tablero-camaras.webp", alt: "Tablero de control de temperatura de cámaras", tag: "Tableros" },
  { src: "/img/canerias-inox-tunel.webp", alt: "Tendido de cañería aislada con terminación en inoxidable", tag: "Aislación" },
  { src: "/img/colectores-aislados.webp", alt: "Colectores aislados con válvulas de servicio", tag: "Aislación" },
  { src: "/img/sala-maquinas.webp", alt: "Sala de máquinas con compresor y motor nuevos", tag: "Sala de máquinas", span: "wide" },
  { src: "/img/compresor-reparado.webp", alt: "Compresor restaurado en el taller", tag: "Compresores", span: "tall" },
  { src: "/img/estructura-pasarela.webp", alt: "Estructura con pasarela armada en el taller", tag: "Estructuras" },
  { src: "/img/canerias-techo-vertical.webp", alt: "Bajadas de cañería aislada en inoxidable", tag: "Cañerías" },
  { src: "/img/tablero-montaje.webp", alt: "Armado de tablero eléctrico en sala de máquinas", tag: "Tableros" },
  { src: "/img/evaporador.webp", alt: "Evaporador de doble ventilador en cámara", tag: "Cámaras" },
];

export const timeline = [
  { year: "2001", text: "Con más de quince años de experiencia en el rubro, el fundador inicia la empresa por cuenta propia, acompañando a los mismos clientes que ya confiaban en su trabajo." },
  { year: "2004", text: "Se inaugura el primer taller propio, punto de partida para encarar montajes de mayor escala." },
  { year: "2008", text: "Se incorpora la segunda generación de la familia y la empresa suma capacidad de montaje." },
  { year: "2010", text: "Comienza la ampliación del taller, con una segunda etapa en 2015 para sumar capacidad de fabricación." },
  { year: "2022", text: "Finaliza la ampliación. El taller cuenta con torno propio y espacio para armar estructuras completas." },
  { year: "Hoy", text: "Un equipo estable de soldadores y cañistas, con personal adicional según la obra, trabajando en plantas de todo el país." },
];
