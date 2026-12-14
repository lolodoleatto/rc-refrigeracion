import Header from "@/components/Header";
import Logo from "@/components/Logo";
import RotatingWord from "@/components/RotatingWord";
import Gallery from "@/components/Gallery";
import ContactForm from "@/components/ContactForm";
import { WhatsAppIcon, ArrowIcon, ArrowDiag } from "@/components/Icons";
import { site, waLink, nav, industries, services, products, works, timeline } from "@/lib/site";

const years = new Date().getFullYear() - site.since;

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* ======================= HERO ======================= */}
        <section id="inicio" className="hero">
          <img className="hero__bg" src="/img/hero-canerias-techo.webp" alt="" />
          <div className="hero__shade" />
          <div className="container hero__inner">
            <p className="eyebrow eyebrow--light">
              <span className="dot" /> Refrigeración industrial · Desde {site.since}
            </p>
            <h1 className="hero__title">
              Instalaciones de frío industrial
              <RotatingWord
                words={[
                  "montadas a conciencia.",
                  "soldadas con argón.",
                  "aisladas para 30 años.",
                  "listas para arrancar.",
                ]}
              />
            </h1>
            <p className="hero__lead">
              Montaje de salas de máquinas, cámaras y cañerías de amoníaco para frigoríficos, lácteas y
              plantas de todo el país. Equipo propio, taller propio y {years} años en el oficio.
            </p>
            <div className="hero__ctas">
              <a className="btn btn--primary btn--lg" href={waLink()} target="_blank" rel="noopener">
                <WhatsAppIcon /> Consultar por WhatsApp
              </a>
              <a className="btn btn--ghost btn--lg" href="#trabajos">
                Ver trabajos <ArrowIcon />
              </a>
            </div>
          </div>

          <dl className="hero__specs container">
            <div><dt>Compresores</dt><dd>BMC · Mycom</dd></div>
            <div><dt>Garantía de montaje</dt><dd>6 meses</dd></div>
            <div><dt>Soldadura</dt><dd>Certificada con radiografía</dd></div>
            <div><dt>Cobertura</dt><dd>Todo el país</dd></div>
          </dl>
        </section>

        {/* ======================= RUBROS (marquee) ======================= */}
        <section className="marquee" aria-label="Rubros con los que trabajamos">
          <div className="marquee__track">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1}>
                {industries.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        {/* ======================= SERVICIOS ======================= */}
        <section id="servicios" className="section">
          <div className="container split">
            <header className="split__head" data-reveal>
              <p className="eyebrow"><span className="num">01</span> Servicios</p>
              <h2 className="h2">Del caño al compresor, el montaje completo.</h2>
              <p className="lead">
                Armamos la instalación de lo que tu empresa ya compró. También trabajamos como contratistas
                de montaje para empresas grandes del rubro, que nos envían los materiales.
              </p>
              <aside className="stance">
                <p className="mono">Una aclaración</p>
                <p>
                  Trabajamos con amoníaco y refrigerantes industriales. <strong>No hacemos freón:</strong> es
                  para uso comercial y en una planta grande no rinde.
                </p>
              </aside>
            </header>

            <ol className="services">
              {services.map((s, i) => (
                <li key={s.title} className="services__item" data-reveal>
                  <span className="services__num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    {s.note && <p className="services__note">{s.note}</p>}
                  </div>
                  <a
                    className="services__ask"
                    href={waLink(`Hola RC, quería consultar por: ${s.title}.`)}
                    target="_blank"
                    rel="noopener"
                  >
                    Consultar <ArrowDiag />
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ======================= LO QUE NO SE VE ======================= */}
        <section className="detail">
          <div className="container detail__grid">
            <figure className="detail__photo" data-reveal>
              <img src="/img/taller-soldadura.webp" alt="Soldador del equipo de RC trabajando en el taller" loading="lazy" />
              <figcaption className="mono">Taller RC · soldadura de estructura</figcaption>
            </figure>
            <div className="detail__body" data-reveal>
              <p className="eyebrow eyebrow--light"><span className="num">02</span> Cómo trabajamos</p>
              <h2 className="h2">Lo que no se ve es lo que más dura.</h2>
              <ul className="detail__list">
                <li>
                  <span className="mono">Soldadura</span>
                  <p>Con argón por dentro y por fuera del caño, para que no se forme la capa que genera poros y suciedad.</p>
                </li>
                <li>
                  <span className="mono">Puesta en marcha</span>
                  <p>Barrido de toda la cañería con aire antes de habilitar. La mugre del montaje no llega al compresor.</p>
                </li>
                <li>
                  <span className="mono">Service</span>
                  <p>En cada cambio de aceite revisamos el estado del aceite usado. Si hay desgaste, te lo advertimos a tiempo.</p>
                </li>
              </ul>
              <div className="certs">
                <p><strong>Certificación de soldadura</strong> con radiografía, renovada cada 6 meses.</p>
                <p><strong>Higiene y seguridad</strong> según reglamento de cada planta, con estudios psicofísicos del personal al día.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================= NÚMEROS ======================= */}
        <section className="figures" aria-label="RC en números">
          <div className="container figures__row">
            <div data-reveal><strong>{site.since}</strong><span>Año en que arrancamos, con un cajón de herramientas</span></div>
            <div data-reveal><strong>6<small> meses</small></strong><span>De garantía en compresores BMC y Mycom montados por nosotros</span></div>
            <div data-reveal><strong>1.200<small> h</small></strong><span>Intervalo de service: aceite y filtros</span></div>
            <div data-reveal><strong>30<small> años</small></strong><span>Vida útil de una aislación bien hecha</span></div>
          </div>
        </section>

        {/* ======================= TRABAJOS ======================= */}
        <section id="trabajos" className="section">
          <div className="container">
            <header className="section__head" data-reveal>
              <div>
                <p className="eyebrow"><span className="num">03</span> Trabajos</p>
                <h2 className="h2">Obras en planta y en taller.</h2>
              </div>
              <p className="lead">
                Salas de máquinas, cámaras, tendidos de cañería sobre techo y compresores que salen del taller listos para
                volver a trabajar. Tocá una foto para verla completa.
              </p>
            </header>
            <Gallery items={works} />
          </div>
        </section>

        {/* ======================= PRODUCTOS ======================= */}
        <section id="productos" className="section section--frost">
          <div className="container products">
            <div className="products__head" data-reveal>
              <p className="eyebrow"><span className="num">04</span> Productos</p>
              <h2 className="h2">Compresores, repuestos y materiales de instalación.</h2>
              <figure className="products__photo">
                <img src="/img/compresor-taller.webp" alt="Compresor armado sobre su base en el taller" loading="lazy" />
              </figure>
            </div>
            <div data-reveal>
              <table className="spec">
                <thead>
                  <tr><th>Producto</th><th>Detalle</th></tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.name}><td>{p.name}</td><td>{p.detail}</td></tr>
                  ))}
                </tbody>
              </table>
              <aside className="note">
                <p className="mono">¿Por qué Schedule 40?</p>
                <p>
                  Una aislación bien hecha dura unos 30 años y no es normal que se pinche. Cuando pasa, casi siempre es porque
                  se usó caño Schedule 20, que no está certificado para esa presión.
                </p>
              </aside>
              <a className="btn btn--primary" href={waLink("Hola RC, quería consultar precio y disponibilidad de: ")} target="_blank" rel="noopener">
                <WhatsAppIcon /> Consultar disponibilidad
              </a>
            </div>
          </div>
        </section>

        {/* ======================= HISTORIA ======================= */}
        <section id="historia" className="section history">
          <div className="container history__grid">
            <div className="history__intro" data-reveal>
              <p className="eyebrow"><span className="num">05</span> Historia</p>
              <h2 className="h2">Empezó con un cajón de herramientas.</h2>
              <p className="quote">
                Tenía 31 años. Los mismos clientes que visitaba en su trabajo anterior lo empujaron a largarse solo.
              </p>
              <figure className="history__photo">
                <img src="/img/taller-amolado.webp" alt="Integrante del equipo trabajando en el taller de RC" loading="lazy" />
              </figure>
            </div>
            <ol className="timeline">
              {timeline.map((t) => (
                <li key={t.year} data-reveal>
                  <span className="timeline__year">{t.year}</span>
                  <p>{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ======================= POR QUÉ RC ======================= */}
        <section className="why">
          <div className="container">
            <header className="section__head section__head--light" data-reveal>
              <div>
                <p className="eyebrow eyebrow--light"><span className="num">06</span> Por qué RC</p>
                <h2 className="h2">Tres cosas que no negociamos.</h2>
              </div>
            </header>
            <div className="why__grid">
              <article data-reveal>
                <span className="mono">A</span>
                <h3>Responsabilidad absoluta</h3>
                <p>El trabajo que firmamos es nuestro hasta el final. Si algo no anda, respondemos nosotros.</p>
              </article>
              <article data-reveal>
                <span className="mono">B</span>
                <h3>Garantía de 6 meses</h3>
                <p>En compresores BMC y Mycom, desde la puesta en marcha, siempre que el montaje lo hagamos nosotros.</p>
              </article>
              <article data-reveal>
                <span className="mono">C</span>
                <h3>Rapidez para resolver</h3>
                <p>Una planta parada cuesta plata. Por eso priorizamos llegar rápido y dejar la instalación funcionando.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ======================= CONTACTO ======================= */}
        <section id="contacto" className="section contact">
          <div className="container contact__grid">
            <div className="contact__info" data-reveal>
              <p className="eyebrow"><span className="num">07</span> Contacto</p>
              <h2 className="h2">Contanos qué necesita tu planta.</h2>
              <p className="lead">
                Ya seas del área de mantenimiento, ingeniería o el dueño de la empresa, te respondemos directo y sin vueltas.
              </p>
              <dl className="contact__data">
                <div>
                  <dt>WhatsApp</dt>
                  <dd><a href={waLink()} target="_blank" rel="noopener">Escribinos <ArrowDiag /></a></dd>
                </div>
                <div>
                  <dt>Taller</dt>
                  <dd>{site.address}</dd>
                </div>
                <div>
                  <dt>Zona</dt>
                  <dd>{site.zone}</dd>
                </div>
              </dl>
            </div>
            <div className="contact__form" data-reveal>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* ======================= FOOTER ======================= */}
      <footer className="footer">
        <div className="container footer__row">
          <Logo inverted />
          <nav aria-label="Pie de página">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
          </nav>
        </div>
        <div className="container footer__legal">
          <span>© {new Date().getFullYear()} {site.legalName}</span>
          <span>Montaje de frío industrial · Argentina</span>
        </div>
      </footer>

      <a className="wa-float" href={waLink()} target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">
        <WhatsAppIcon width="26" height="26" />
      </a>
    </>
  );
}
