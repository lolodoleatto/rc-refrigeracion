import Header from "@/components/Header";
import ScrollEffects from "@/components/ScrollEffects";
import Logo from "@/components/Logo";
import Gallery from "@/components/Gallery";
import ServiceCards from "@/components/ServiceCards";
import ContactForm from "@/components/ContactForm";
import { WhatsAppIcon, ArrowIcon, CheckIcon, CornerArrow } from "@/components/Icons";
import {
  site, waLink, nav, industries, mainServices, services, products, works, timeline,
} from "@/lib/site";

const years = new Date().getFullYear() - site.since;

export default function Home() {
  return (
    <>
      <Header />
      <ScrollEffects />

      <main>
        {/* ======================= HERO ======================= */}
        <section id="inicio" className="hero">
          <img className="hero__bg" src="/img/hero-canerias-techo.webp" alt="" />
          <div className="hero__shade" />
          <div className="container hero__inner">
            <h1 className="hero__title">
              Montaje de frío
              <br /> industrial
            </h1>
            <p className="hero__sub">Podemos resolver tus necesidades de:</p>
            <ul className="hero__checks">
              <li><CheckIcon /> Instalaciones con amoníaco</li>
              <li><CheckIcon /> Salas de máquinas y cañerías</li>
              <li><CheckIcon /> Mantenimiento de compresores</li>
              <li><CheckIcon /> Aislación y tableros</li>
            </ul>
            <a className="btn btn--light" href={waLink()} target="_blank" rel="noopener">
              Contactanos HOY mismo <ArrowIcon />
            </a>
          </div>
        </section>

        {/* ======================= SERVICIOS ======================= */}
        <section id="servicios" className="section">
          <div className="container">
            <h2 className="title title--center" data-reveal>
              Soluciones en <b>refrigeración industrial</b>
            </h2>
            <ul className="industries" data-reveal="stagger">
              {industries.map((i, n) => (
                <li key={i} style={{ "--i": n }}><CheckIcon /> {i}</li>
              ))}
            </ul>

            <ServiceCards items={mainServices} />

            <div className="minis">
              {services.map((s, n) => (
                <article key={s.title} className="mini" data-reveal style={{ "--i": n % 4 }}>
                  <CornerArrow className="mini__arrow" />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>

            <p className="aside-note" data-reveal>
              Trabajamos con amoníaco y refrigerantes industriales. <b>No hacemos freón:</b> es para uso comercial y
              en una planta grande no rinde.
            </p>
          </div>
        </section>

        {/* ======================= BANNER ESPECIALISTAS ======================= */}
        <section className="band">
          <div className="container">
            <div className="capsule" data-reveal="zoom">
              <div className="capsule__text">
                <h2>
                  Somos ESPECIALISTAS<br /> en <b>compresores BMC y Mycom</b>
                </h2>
                <p>
                  Venta de equipos <span className="hl">nuevos y reparados</span>, repuestos y{" "}
                  <span className="hl">6 meses de garantía</span> desde la puesta en marcha cuando el montaje es nuestro.
                </p>
                <a className="btn btn--light" href="#productos">
                  Ver productos <ArrowIcon />
                </a>
              </div>
              <div className="capsule__img" data-parallax>
                <img src="/img/compresor-reparado.webp" alt="Compresor restaurado en el taller de RC" loading="lazy" />
              </div>
            </div>
          </div>
        </section>

        {/* ======================= POR QUÉ RC ======================= */}
        <section className="section why">
          <div className="container why__grid">
            <h2 className="title" data-reveal="left">
              ¿Por qué <b>elegir</b>
              <br />
              <span className="accent">RC REFRIGERACIÓN?</span>
            </h2>
            <div className="why__cards">
              <article data-reveal style={{ "--i": 0 }}>
                <CornerArrow />
                <p><b>Desde {site.since}</b> montando instalaciones de frío para frigoríficos, lácteas y plantas de todo el país.</p>
              </article>
              <article data-reveal style={{ "--i": 1 }}>
                <CornerArrow />
                <p><b>Responsabilidad ABSOLUTA</b> sobre cada trabajo, desde el montaje hasta la puesta en marcha.</p>
              </article>
              <article data-reveal style={{ "--i": 2 }}>
                <CornerArrow />
                <p><b>RAPIDEZ para resolver</b> los problemas de tu planta, aunque sean complejos.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ======================= CÓMO TRABAJAMOS ======================= */}
        <section className="detail">
          <div className="container detail__grid">
            <div className="detail__photo" data-reveal="img" data-parallax>
              <img src="/img/taller-soldadura.webp" alt="Soldador del equipo de RC trabajando en el taller" loading="lazy" />
            </div>
            <div className="detail__body" data-reveal="right">
              <h2 className="title title--light">
                Lo que no se ve <b>es lo que más dura</b>
              </h2>
              <ul className="detail__list" data-reveal="stagger">
                <li style={{ "--i": 0 }}>
                  <CheckIcon />
                  <div><b>Soldadura con argón</b> por dentro y por fuera del caño, para que no se formen poros ni suciedad.</div>
                </li>
                <li style={{ "--i": 1 }}>
                  <CheckIcon />
                  <div><b>Barrido con aire</b> de toda la cañería antes de habilitar. La mugre del montaje no llega al compresor.</div>
                </li>
                <li style={{ "--i": 2 }}>
                  <CheckIcon />
                  <div><b>Control del aceite</b> en cada service. Si hay desgaste, te lo advertimos a tiempo.</div>
                </li>
                <li style={{ "--i": 3 }}>
                  <CheckIcon />
                  <div><b>Soldadura certificada</b> con radiografía, renovada cada 6 meses.</div>
                </li>
                <li style={{ "--i": 4 }}>
                  <CheckIcon />
                  <div><b>Higiene y seguridad</b> según el reglamento de cada planta, con estudios psicofísicos del personal al día.</div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ======================= NÚMEROS ======================= */}
        <section className="section stats">
          <div className="container stats__grid">
            <div className="stats__photo" data-reveal="img" data-parallax>
              <img src="/img/taller-amolado.webp" alt="Integrante del equipo de RC en el taller" loading="lazy" />
            </div>
            <div className="stats__nums">
              <div className="stat stat--pill" data-reveal="zoom">
                <strong>+<span data-count={years}>{years}</span> años</strong>
                <span>de experiencia</span>
              </div>
              <div className="stat" data-reveal style={{ "--i": 1 }}>
                <strong><span data-count="6">6</span> meses</strong>
                <span>de garantía en montaje</span>
              </div>
              <div className="stat" data-reveal style={{ "--i": 2 }}>
                <strong><span data-count="8">8</span> rubros</strong>
                <span>industriales atendidos</span>
              </div>
              <div className="stat" data-reveal style={{ "--i": 3 }}>
                <strong>Todo el país</strong>
                <span>con equipo propio</span>
              </div>
            </div>
          </div>
        </section>

        {/* ======================= TRABAJOS ======================= */}
        <section id="trabajos" className="section section--grey">
          <div className="container">
            <h2 className="title title--center" data-reveal>
              Nuestros <b>trabajos</b>
            </h2>
            <p className="lead lead--center" data-reveal>
              Salas de máquinas, cámaras, cañerías sobre techo y compresores que salen del taller listos para volver a trabajar.
            </p>
            <Gallery items={works} />
          </div>
        </section>

        {/* ======================= PRODUCTOS ======================= */}
        <section id="productos" className="section">
          <div className="container products">
            <div data-reveal="left">
              <h2 className="title">
                Compresores, repuestos <b>y materiales</b>
              </h2>
              <p className="lead">
                Todo lo que lleva una instalación de frío industrial, con la marca y la medida que necesitás.
              </p>
              <div className="products__photo" data-parallax>
                <img src="/img/compresor-taller.webp" alt="Compresor armado sobre su base en el taller" loading="lazy" />
              </div>
            </div>
            <div data-reveal="right">
              <ul className="plist" data-reveal="stagger">
                {products.map((p, n) => (
                  <li key={p.name} style={{ "--i": n }}>
                    <CheckIcon />
                    <div>
                      <b>{p.name}</b>
                      <span>{p.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="tip">
                <b>¿Por qué cañería Schedule 40?</b>
                <p>
                  Una aislación bien hecha dura unos 30 años y no es normal que se pinche. Cuando pasa, casi siempre es
                  porque se usó caño Schedule 20, que no está certificado para esa presión.
                </p>
              </div>
              <a
                className="btn btn--primary"
                href={waLink("Hola RC, quería consultar precio y disponibilidad de: ")}
                target="_blank"
                rel="noopener"
              >
                <WhatsAppIcon /> Consultar disponibilidad
              </a>
            </div>
          </div>
        </section>

        {/* ======================= HISTORIA ======================= */}
        <section id="historia" className="section section--grey">
          <div className="container">
            <h2 className="title title--center" data-reveal>
              Más de dos décadas <b>de trayectoria</b>
            </h2>
            <p className="lead lead--center" data-reveal>
              Una empresa familiar de Rafaela que creció junto a sus clientes, obra tras obra.
            </p>
            <ol className="timeline">
              {timeline.map((t, n) => (
                <li key={t.year} data-reveal style={{ "--i": n % 3 }}>
                  <span className="timeline__year">{t.year}</span>
                  <p>{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ======================= CONTACTO ======================= */}
        <section id="contacto" className="section">
          <div className="container">
            <div className="contact" data-reveal="zoom">
              <div className="contact__side">
                <h2>
                  ¿Cómo podemos <b>ayudarte?</b>
                </h2>
                <p>
                  Ya seas del área de mantenimiento, ingeniería o el dueño de la empresa, te respondemos directo y sin vueltas.
                </p>
                <ul className="contact__data">
                  <li>
                    <span>WhatsApp</span>
                    <a href={waLink()} target="_blank" rel="noopener">Escribinos</a>
                  </li>
                  <li>
                    <span>Taller</span>
                    {site.address}
                  </li>
                  <li>
                    <span>Zona</span>
                    {site.zone}
                  </li>
                </ul>
              </div>
              <div className="contact__form">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ======================= FOOTER ======================= */}
      <footer className="footer">
        <div className="container footer__row">
          <Logo />
          <nav aria-label="Pie de página">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
          </nav>
        </div>
        <div className="container footer__legal">
          <span>© {new Date().getFullYear()} {site.legalName}</span>
          <span>{site.address} · {site.zone}</span>
        </div>
      </footer>

      <a className="wa-float" href={waLink()} target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">
        <WhatsAppIcon width="30" height="30" />
      </a>
    </>
  );
}
