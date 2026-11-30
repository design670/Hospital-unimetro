import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { usePage, PageHero, BtnCita, Btn, Ph } from '../components/ui.jsx'
import { SITE } from '../site.js'
import TarjetaColor from '../components/TarjetaColor.jsx'

// TEXTOS DE MUESTRA (2026-11-30): misión, visión, valores, política de calidad, certificaciones, NIT y naturaleza jurídica
// son INVENTADOS para el prototipo. Reemplazar por los textos oficiales del HUM antes de publicar.
export default function Quienes() {
  usePage('Quiénes somos | HUM Hospital Regional Universitario Metropolitano', 'Conoce al Hospital Regional Universitario Metropolitano (HUM) de Barranquilla: servicios, misión, visión, la alianza con la Universidad Metropolitana y el compromiso con la calidad y la seguridad del paciente.')
  return (
    <>
      <PageHero img="/img/banners/hero-quienes.jpg" title="Quiénes somos" />

      <section className="section">
        <div className="wrap split">
          <img className="split-photo" src="/img/banners/hero-fachada.jpg" alt="Fachada del Hospital Regional Universitario Metropolitano en Barranquilla" loading="lazy" />
          <div>
            <p className="lead" style={{ color: 'var(--ink)', fontSize: 'clamp(1.15rem,1.8vw,1.4rem)', lineHeight: 1.55 }}>El Hospital Regional Universitario Metropolitano (HUM) es una institución de salud de Barranquilla.</p>
            <p>Atendemos urgencias, partos, hospitalización de adultos y niños, cuidado intensivo e intermedio, cirugía, consulta con especialistas, apoyo diagnóstico, terapias, rehabilitación y vacunación. Trabajamos de la mano con la Universidad Metropolitana.</p>
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="section-head"><h2>Nuestra forma <em>de cuidar</em></h2></div>
          <div className="talk-grid g3">
            {[
              { to: '/pacientes', img: '/img/banners/hero-pacientes.jpg', title: 'Atención humana.', body: 'Te escuchamos, te explicamos y te acompañamos a ti y a tu familia.' },
              { to: '/servicios', img: '/img/banners/hero-servicios.jpg', title: 'Atención segura.', body: 'Cuidamos tu seguridad en cada servicio y en cada procedimiento.', blue: true },
              { to: '/quienes-somos#hospital-universitario', img: '/img/banners/docencia-alianza.jpg', title: 'Atención con formación.', body: 'Aprendemos y mejoramos junto con la Universidad Metropolitana, siempre con supervisión.' },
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
        <div className="wrap grid g-3">
          <div className="panel"><h3>Misión</h3><p>Brindar atención en salud humana, segura y oportuna a las personas de Barranquilla y la región Caribe, integrando la docencia y la investigación de la mano de la Universidad Metropolitana.</p></div>
          <div className="panel"><h3>Visión</h3><p>En 2030 seremos reconocidos como el hospital universitario de referencia del Caribe colombiano por la calidad de nuestra atención, la formación de profesionales de la salud y el trato cercano a cada paciente y su familia.</p></div>
          <div className="panel"><h3>Principios y valores</h3><p>Humanidad, seguridad, respeto, ética, compromiso y trabajo en equipo.</p></div>
        </div>
      </section>

      {/* Hospital universitario (antes era una página aparte) */}
      <section className="section" id="hospital-universitario">
        <div className="wrap">
          <div className="section-head">
            <h2>Hospital <em>universitario</em></h2>
            <p className="lead">El HUM y la Universidad Metropolitana trabajan juntos para cuidar la salud de las personas y formar a los profesionales que la cuidarán mañana.</p>
          </div>
          <div className="split">
            <div>
              <h3 className="split-title">Una alianza para <em>cuidarte y para formar</em></h3>
              <p className="lead">La Universidad Metropolitana aporta formación, investigación y talento académico. El HUM aporta los escenarios clínicos donde se aprende con la práctica.</p>
              <p>Juntos desarrollamos la docencia, la atención, la investigación, la extensión y la proyección social, cada institución dentro de sus competencias.</p>
            </div>
            <img className="split-photo" src="/img/banners/docencia-alianza.jpg" alt="Docente revisando un caso en una tableta con estudiantes de medicina en el hospital" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <div className="band blue on-blue has-person">
            <div className="band-text">
              <h2>Atención supervisada, <em>siempre</em></h2>
              <p className="lead">En el HUM, los estudiantes de pregrado y posgrado del área de la salud hacen sus prácticas acompañados y supervisados por profesionales de la salud. La formación nunca está por encima de tu seguridad ni de tu bienestar. Aquí no hay experimentación ni atención sin supervisión.</p>
            </div>
            <img className="band-person" src="/img/banners/docencia.webp" alt="" width="760" height="1007" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid g-3">
          <TarjetaColor tono="marino" icon="graduation" title="¿Quiénes hacen prácticas en el HUM?">
            <p>Estudiantes y residentes de programas de salud, como medicina y especialidades médico-quirúrgicas, enfermería, trabajo social, psicología, fisioterapia y nutrición.</p>
          </TarjetaColor>
          <TarjetaColor tono="cielo" icon="chat" title="Si tienes preguntas" href={`mailto:${SITE.siau}`} linkLabel={`Escribir a ${SITE.siau}`}>
            <p>Si quieres saber cómo participan los estudiantes en tu atención, pregúntale al profesional que te atiende o escríbenos a <a href={`mailto:${SITE.siau}`}>{SITE.siau}</a>.</p>
          </TarjetaColor>
          <TarjetaColor tono="niebla" icon="flask" title="Investigación con respeto">
            <p>La investigación en el HUM se realiza con respeto por la ética médica, la privacidad y el consentimiento de las personas.</p>
          </TarjetaColor>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap content-grid">
          <div className="panel">
            <h2 style={{ fontSize: 'clamp(1.5rem,2.4vw,2rem)' }}>Calidad y seguridad del paciente</h2>
            <p>En el HUM trabajamos para que cada atención sea segura. Si ves algo que pueda poner en riesgo a un paciente, avísale a nuestro personal o escríbenos a <a href={`mailto:${SITE.siau}`} style={{ color: 'var(--blue)', fontWeight: 600 }}>{SITE.siau}</a>.</p>
            <p><strong>Política de calidad y seguridad del paciente:</strong> nos comprometemos a prestar servicios de salud seguros, oportunos y centrados en el paciente, a gestionar los riesgos de la atención, a aprender de cada evento y a mejorar de forma continua con la participación de pacientes, familias y colaboradores.</p>
            <p><strong>Certificaciones y acreditaciones:</strong> servicios habilitados ante la Secretaría Distrital de Salud de Barranquilla · convenio docencia-servicio con la Universidad Metropolitana.</p>
          </div>
          <div className="panel">
            <h2 style={{ fontSize: 'clamp(1.5rem,2.4vw,2rem)' }}>Datos del hospital</h2>
            <ul className="kv">
              <li><span>Nombre oficial</span><span>HOSPITAL REGIONAL UNIVERSITARIO METROPOLITANO HUM</span></li>
              <li><span>NIT</span><span>800.123.456-7</span></li>
              <li><span>Naturaleza jurídica</span><span>Institución prestadora de servicios de salud (IPS) privada, sin ánimo de lucro</span></li>
              <li><span>Dirección</span><span>{SITE.address}</span></li>
            </ul>
          </div>
        </div>
      </section>

    </>
  )
}
