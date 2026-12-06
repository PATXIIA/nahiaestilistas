import { useEffect, useState } from 'react'
import './App.css'

const phone = '948570094'
const whatsapp = '34679135667'
const instagram = 'https://www.instagram.com/nsestilistas/'
const mapLink = 'https://www.google.com/maps/search/?api=1&query=Avenida+de+P%C3%ADo+XII+16+31008+Pamplona+Navarra'
const imageUrl = (name: string) => `${import.meta.env.BASE_URL}images/${name}`

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.12 },
    )

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="header">
        <a className="brand" href="#inicio" aria-label="Nahia Serna Estilistas, inicio">
          NAHIA SERNA <small>ESTILISTAS</small>
        </a>
        <button
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'nav is-open' : 'nav'} aria-label="Navegación principal">
          <a href="#salon" onClick={closeMenu}>El salón</a>
          <a href="#servicios" onClick={closeMenu}>Servicios</a>
          <a href="#filosofia" onClick={closeMenu}>Nuestra filosofía</a>
          <a href="#contacto" onClick={closeMenu}>Contacto</a>
          <a className="nav-cta" href={`tel:+34${phone}`} onClick={closeMenu}>
            Reservar cita
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow reveal">Peluquería &amp; belleza · Pamplona</p>
            <h1 className="reveal">
              Tu esencia.<br />
              <em>Tu estilo.</em><br />
              Tu mejor versión.
            </h1>
            <p className="hero-text reveal">
              Un espacio donde la belleza se trabaja desde el detalle,
              el conocimiento y el asesoramiento personalizado.
            </p>
            <div className="hero-actions reveal">
              <a className="button button-dark" href={`tel:+34${phone}`}>
                Reservar cita <Arrow />
              </a>
              <a className="text-link" href="#salon">
                Descubrir el salón <Arrow />
              </a>
            </div>
          </div>
          <div className="hero-image reveal">
            <img src={imageUrl('portrait.jpg')} alt="Retrato de belleza con cabello trabajado" />
            <span className="image-caption">Beauty, in your own way</span>
          </div>
          <a className="scroll-note" href="#salon" aria-label="Ir a la siguiente sección">
            <span>Scroll</span>
            <i />
          </a>
        </section>

        <section className="philosophy" id="salon">
          <div className="section-index reveal">01 / El salón</div>
          <div className="philosophy-copy">
            <p className="eyebrow reveal">Nuestra manera de entender la belleza</p>
            <h2 className="reveal">
              La belleza no sigue reglas.<br />
              <em>Encuentra su propia forma.</em>
            </h2>
            <div className="philosophy-text reveal" id="filosofia">
              <p>
                En Nahia Serna Estilistas entendemos la belleza como algo personal.
                Cada cabello, cada estilo y cada persona son diferentes.
              </p>
              <p>
                Por eso, nuestro trabajo comienza escuchándote, conociendo lo que buscas
                y asesorándote para encontrar aquello que mejor encaja contigo.
              </p>
              <p>
                Creemos en la importancia de los detalles, en la técnica y en el cuidado.
                Porque un buen resultado no consiste únicamente en cambiar un look,
                sino en conseguir que te sientas tú misma.
              </p>
            </div>
          </div>
          <figure className="philosophy-image reveal">
            <img src={imageUrl('salon.jpg')} alt="Interior y ambiente profesional de una peluquería" />
            <figcaption>Un espacio pensado para cuidarte</figcaption>
          </figure>
        </section>

        <section className="services" id="servicios">
          <header className="services-heading reveal">
            <p className="eyebrow">Nuestros servicios</p>
            <h2>El arte de cuidar<br /><em>cada detalle.</em></h2>
            <p>Servicios pensados para ti, tu cabello y tu bienestar.</p>
          </header>

          <article className="service-feature service-hair">
            <div className="service-number reveal">01</div>
            <div className="service-content reveal">
              <p className="eyebrow">Color · corte · estilo</p>
              <h3>Cabello y estilismo</h3>
              <ul>
                <li><span>Estilismo capilar</span><i /></li>
                <li><span>Coloración capilar</span><i /></li>
                <li><span>Balayage</span><i /></li>
                <li><span>Babylights</span><i /></li>
                <li><span>Extensiones de cabello</span><i /></li>
                <li><span>Método Curly</span><i /></li>
                <li><span>Keratina</span><i /></li>
              </ul>
            </div>
            <img className="service-image reveal" src={imageUrl('color.jpg')} alt="Cabello rubio trabajado con coloración profesional" />
          </article>

          <article className="service-feature service-care">
            <img className="service-image reveal" src={imageUrl('beauty.jpg')} alt="Tratamiento profesional de belleza" />
            <div className="service-number reveal">02</div>
            <div className="service-content reveal">
              <p className="eyebrow">Cuidado consciente</p>
              <h3>Tratamientos capilares</h3>
              <ul>
                <li><span>Tratamientos personalizados</span><i /></li>
                <li><span>Productos orgánicos</span><i /></li>
                <li><span>Goa Organics</span><i /></li>
              </ul>
            </div>
          </article>

          <article className="service-feature service-beauty">
            <div className="service-number reveal">03</div>
            <div className="service-content reveal">
              <p className="eyebrow">Belleza integral</p>
              <h3>Belleza y bienestar</h3>
              <ul>
                <li><span>Maquillaje profesional</span><i /></li>
                <li><span>Tratamientos faciales</span><i /></li>
                <li><span>Tratamientos corporales</span><i /></li>
                <li><span>Depilación láser</span><i /></li>
              </ul>
            </div>
            <img className="service-image reveal" src={imageUrl('portrait.jpg')} alt="Retrato de maquillaje profesional" />
          </article>
        </section>

        <section className="consultation">
          <div className="consultation-image reveal">
            <img src={imageUrl('stylist.jpg')} alt="Estilista trabajando sobre el cabello de una clienta" />
          </div>
          <div className="consultation-copy reveal">
            <p className="eyebrow">Asesoramiento personalizado</p>
            <h2>No se trata de cambiarte.<br /><em>Se trata de encontrar lo que mejor va contigo.</em></h2>
            <p>
              Cada persona tiene un estilo propio. Nuestro objetivo es escucharte,
              asesorarte y encontrar el color, el corte o el tratamiento que mejor encaje contigo.
            </p>
            <p className="quote">Porque los mejores resultados empiezan con una buena conversación.</p>
            <a className="button button-dark" href={`tel:+34${phone}`}>
              Cuéntanos qué buscas <Arrow />
            </a>
          </div>
        </section>

        <section className="brands">
          <p className="eyebrow reveal">Marcas y productos</p>
          <div className="brand-list reveal" aria-label="Marcas relacionadas">
            <span>GHD</span>
            <span>GOA<br />ORGANICS</span>
            <span>INDIVA</span>
          </div>
        </section>

        <section className="gallery" id="inspiracion">
          <header className="gallery-heading reveal">
            <div>
              <p className="eyebrow">Galería · inspiración</p>
              <h2>La belleza,<br /><em>desde cerca.</em></h2>
            </div>
            <a className="text-link" href={instagram} target="_blank" rel="noreferrer">
              @nsestilistas <Arrow diagonal />
            </a>
          </header>
          <div className="gallery-grid">
            <figure className="gallery-a reveal">
              <img src={imageUrl('hair.jpg')} alt="Cabello trabajado y peinado" />
            </figure>
            <figure className="gallery-b reveal">
              <img src={imageUrl('detail.jpg')} alt="Detalle profesional de belleza" />
            </figure>
            <figure className="gallery-c reveal">
              <img src={imageUrl('portrait.jpg')} alt="Retrato de belleza" />
            </figure>
            <figure className="gallery-d reveal">
              <img src={imageUrl('salon.jpg')} alt="Espacio del salón" />
            </figure>
          </div>
        </section>

        <section className="reviews">
          <div className="review-score reveal">
            <p className="eyebrow">Opiniones en Google</p>
            <strong>4,9</strong>
            <div>
              <span aria-label="5 estrellas">★★★★★</span>
              <p>93 reseñas</p>
            </div>
          </div>
          <div className="review-quote reveal">
            <span>“</span>
            <blockquote>Tiene muy buen criterio y sabe aconsejarte según lo que mejor te puede quedar.</blockquote>
            <blockquote>Te aconsejan y asesoran en todo momento.</blockquote>
          </div>
          <a
            className="text-link reveal"
            href={mapLink}
            target="_blank"
            rel="noreferrer"
          >
            Consultar reseñas <Arrow diagonal />
          </a>
        </section>

        <section className="contact" id="contacto">
          <div className="contact-heading reveal">
            <p className="eyebrow">Visítanos</p>
            <h2>Tu próximo cambio<br /><em>empieza aquí.</em></h2>
          </div>
          <div className="contact-info reveal">
            <p className="contact-name">NAHIA SERNA ESTILISTAS</p>
            <address>
              Av. de Pío XII, 16<br />
              31008 Pamplona, Navarra, España
            </address>
            <p><a href={`tel:+34${phone}`}>948 57 00 94</a></p>
            <p><a href={`tel:+34679135667`}>679 13 56 67</a></p>
            <p><a href={instagram} target="_blank" rel="noreferrer">@nsestilistas</a></p>
            <div className="contact-actions">
              <a className="button button-dark" href={`tel:+34${phone}`}>Llamar <Arrow /></a>
              <a className="button button-outline" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp <Arrow diagonal /></a>
            </div>
          </div>
          <div className="contact-map reveal">
            <a href={mapLink} target="_blank" rel="noreferrer" aria-label="Abrir ubicación en Google Maps">
              <span>Avenida de Pío XII, 16</span>
              <strong>How to find us</strong>
              <b><Arrow diagonal /></b>
            </a>
          </div>
          <p className="opening-note reveal">Horarios de apertura disponibles próximamente.</p>
        </section>
      </main>

      <footer className="footer">
        <a className="footer-brand" href="#inicio">NAHIA SERNA ESTILISTAS</a>
        <p>Pamplona · Navarra</p>
        <div>
          <a href={instagram} target="_blank" rel="noreferrer">Instagram</a>
          <a href={`tel:+34${phone}`}>948 57 00 94</a>
        </div>
        <nav aria-label="Información legal">
          <a href="#privacidad">Privacidad</a>
          <a href="#aviso">Aviso legal</a>
          <a href="#cookies">Cookies</a>
        </nav>
      </footer>
    </>
  )
}

export default App
