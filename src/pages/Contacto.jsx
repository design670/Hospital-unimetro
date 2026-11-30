import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { usePage, PageHero, BtnCita, BtnLlegar, Dato, TelUrgencias, AvisoUrgencia } from '../components/ui.jsx'
import { SITE } from '../site.js'

export default function Contacto() {
  usePage('Contacto y cómo llegar | HUM Hospital Regional Universitario Metropolitano', 'Dirección, teléfonos, correos, horarios y cómo llegar al Hospital Regional Universitario Metropolitano (HUM), en Barranquilla.')
  return (
    <>
      <PageHero img="/img/banners/hero-fachada.jpg" title="Contacto y ubicación" lead="Estamos en Barranquilla. Aquí encuentras cómo llegar y cómo comunicarte con nosotros.">
        <AvisoUrgencia />
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Dónde <em>estamos</em></h2>
            <ul className="info-list">
              <li><Icon name="pin" /><strong>{SITE.address}</strong></li>
              <li><Icon name="info" /><span>Cómo llegar: <Dato>indicaciones en carro, en bus y en taxi; parqueadero; entrada de Urgencias y entrada principal</Dato></span></li>
            </ul>
            <div className="btn-row"><BtnLlegar variant="primary" /></div>
          </div>
          <div className="map-wrap"><iframe title="Mapa del HUM" src={SITE.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head"><h2>¿Con quién quieres <em>hablar</em>?</h2></div>
          <div className="talk-grid">
            {[
              { to: '/solicitar-cita', img: '/img/banners/hero-cita.jpg', title: 'Citas', body: <>WhatsApp {SITE.whatsapp}<br /><a href={`mailto:${SITE.citas}`}>{SITE.citas}</a></> },
              { to: '/urgencias', img: '/img/banners/hero-urgencias.jpg', title: 'Urgencias', body: <><TelUrgencias /><br />Abierta las 24 horas</>, blue: true },
              { to: '/atencion-al-usuario', img: '/img/banners/hero-atencion.jpg', title: 'Atención al usuario (SIAU)', body: <a href={`mailto:${SITE.siau}`}>{SITE.siau}</a> },
              { to: '/aliados', img: '/img/banners/hero-aliados.jpg', title: 'EPS, empresas y médicos remitentes', body: <Dato>correo y teléfono comercial</Dato>, blue: true },
            ].map((c) => (
              <article key={c.to} className={`talk-card ${c.blue ? 'blue on-blue' : ''}`}>
                <div className="talk-media">
                  <img src={c.img} alt="" loading="lazy" />
                </div>
                <div className="talk-body">
                  <h3><Link to={c.to} className="talk-link">{c.title}</Link></h3>
                  <p>{c.body}</p>
                  <span className="talk-more" aria-hidden="true">Ver más<span className="talk-arrow"><Icon name="arrow" /></span></span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap content-grid">
          <div className="panel">
            <h2 style={{ fontSize: 'clamp(1.5rem,2.4vw,2rem)' }}>Horarios de atención</h2>
            <ul className="kv">
              <li><span>Urgencias, hospitalización, cirugía y cuidado intensivo</span><span>Las 24 horas, todos los días.</span></li>
              <li><span>Consulta externa</span><span>Lunes a viernes, de 7:00 a. m. a 7:00 p. m.</span></li>
              <li><span>Servicio de citas</span><span><Dato>horario del servicio de citas</Dato></span></li>
              <li><span>Atención al usuario (SIAU)</span><span><Dato>horario</Dato></span></li>
            </ul>
          </div>
          <div className="panel">
            <h2 style={{ fontSize: 'clamp(1.5rem,2.4vw,2rem)' }}>Redes sociales</h2>
            <p>Síguenos en <Dato>Instagram</Dato> · <Dato>Facebook</Dato> · <Dato>otras redes</Dato></p>
            <BtnCita />
          </div>
        </div>
      </section>
    </>
  )
}
