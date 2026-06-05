import { ExternalLink } from 'lucide-react'

const WA = 'https://wa.me/5215512345678?text=Hola%2C%20quiero%20cotizar%20un%20proyecto%20similar'

const projects = [
  { type: 'Landing page', name: 'Steel & Stone Barbershop', desc: 'Landing page para barbería premium con reservas, galería y WhatsApp directo.', img: '/portfolio-barberia.png' },
  { type: 'Web corporativa', name: 'Aurora Restaurante', desc: 'Sitio corporativo con menú digital, galería, ubicación y sistema de reservas online.', img: '/portfolio-restaurante.png' },
  { type: 'Landing page', name: 'Aesthetic Dental Care', desc: 'Landing premium para clínica dental con enfoque en confianza visual y solicitudes de cita.', img: '/portfolio-clinica.png' },
]

export default function Work() {
  return (
    <section className="sec" id="portafolio">
      <div className="container">
        <div className="sec-head">
          <div className="sec-num rv">[02] Portafolio / Proyectos reales</div>
          <h2 className="sec-title rv rv-d1">Proyectos reales desarrollados por <span className="a">Novah Web.</span></h2>
          <p className="sec-desc rv rv-d2">Una selección de trabajos para negocios locales. Diseño, estructura comercial y experiencia responsive.</p>
        </div>
        <div className="portfolio-grid">
          {projects.map((p, i) => (
            <div key={i} className={`portfolio-card rv rv-d${i}`}>
              <div className="portfolio-img">
                <img src={p.img} alt={p.name} />
                <span className="portfolio-type">{p.type}</span>
              </div>
              <div className="portfolio-info">
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="portfolio-actions">
                  <a href={WA} className="btn btn-p btn-sm" target="_blank" rel="noopener noreferrer">Cotizar similar</a>
                  <a href="#" className="portfolio-link"><ExternalLink size={14} /> Ver proyecto</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
