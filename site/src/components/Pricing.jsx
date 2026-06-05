import { Check } from 'lucide-react'

const WA = 'https://wa.me/5215512345678?text=Hola%2C%20me%20interesa%20el%20plan%20'
const plans = [
  { name: 'Presencia Digital', sub: 'Para negocios que empiezan', price: '$150', time: 'Entrega en 3–5 días', featured: false,
    feats: ['Landing page de 4–5 secciones', 'Diseño responsive mobile-first', 'Botón de WhatsApp integrado', 'Hosting + dominio + SSL (1 año)', 'SEO básico configurado', '1 ronda de revisiones'],
    btn: 'Comenzar →', link: WA + 'Básico' },
  { name: 'Conversión', sub: 'Para negocios que quieren crecer', price: '$349', time: 'Entrega en 5–7 días', featured: true,
    feats: ['Hasta 3 páginas con navegación', 'Diseño premium con animaciones', 'Galería de fotos optimizada', 'Google Analytics + Meta Pixel', 'Formulario + Google Maps', 'SEO completo con schema markup', '2 rondas de revisiones'],
    btn: 'Elegir plan Pro →', link: WA + 'Pro' },
  { name: 'Sistema Completo', sub: 'Solución digital integral', price: '$699', time: 'Entrega en 7–10 días', featured: false,
    feats: ['Hasta 6 páginas con diseño custom', 'Motion design y microinteracciones', 'Sistema de reservas o citas', 'WhatsApp widget avanzado', 'Chatbot básico integrado', 'SEO avanzado + Open Graph', '3 rondas de revisiones'],
    btn: 'Comenzar →', link: WA + 'Premium' },
]

export default function Pricing() {
  return (
    <section className="sec" id="precios">
      <div className="container">
        <div className="sec-head">
          <div className="sec-num rv">[06] Precios / Inversión</div>
          <h2 className="sec-title rv rv-d1">Precio fijo, sin costos ocultos.</h2>
          <p className="sec-desc rv rv-d2">Todos los paquetes incluyen hosting, dominio .com y SSL por 1 año.</p>
        </div>
        <div className="pr-grid">
          {plans.map((p, i) => (
            <div key={i} className={`pr-card ${p.featured ? 'feat' : ''} rv rv-d${i}`}>
              {p.featured && <div className="pr-badge">Más elegido</div>}
              <h3>{p.name}</h3>
              <p className="sub">{p.sub}</p>
              <div className="amt">{p.price} <small>USD</small></div>
              <p className="del">{p.time}</p>
              <ul className="pr-feats">
                {p.feats.map(f => <li key={f}><Check size={14} />{f}</li>)}
              </ul>
              <a href={p.link} className={`pr-btn ${p.featured ? 'fill' : 'ghost'}`} target="_blank" rel="noopener noreferrer">{p.btn}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
