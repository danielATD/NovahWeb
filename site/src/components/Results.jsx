import { Search, Smartphone, Zap, MessageCircle } from 'lucide-react'

const feats = [
  { icon: <Search size={18} />, title: 'SEO integrado', desc: 'Listo para aparecer en Google desde el día uno.' },
  { icon: <Smartphone size={18} />, title: '100% Responsive', desc: 'Desktop, tablet, móvil — perfecto en cualquier pantalla.' },
  { icon: <Zap size={18} />, title: 'Carga rápida', desc: 'Menos de 3 segundos. Velocidad que convierte.' },
  { icon: <MessageCircle size={18} />, title: 'WhatsApp directo', desc: 'Botón integrado para que te contacten al instante.' },
]

export default function Results() {
  return (
    <section className="sec results" id="resultados">
      <div className="container">
        <div className="sec-head">
          <div className="sec-num rv">[05] Resultados</div>
          <h2 className="sec-title rv rv-d1">Sitios optimizados para <span className="a">resultados reales.</span></h2>
        </div>
        <div className="res-nums">
          <div className="res-num rv"><div className="big">50<span>+</span></div><div className="desc">Proyectos entregados</div></div>
          <div className="res-num rv rv-d1"><div className="big">98<span>%</span></div><div className="desc">Clientes satisfechos</div></div>
          <div className="res-num rv rv-d2"><div className="big">3<span>días</span></div><div className="desc">Entrega promedio</div></div>
        </div>
        <div className="res-feats">
          {feats.map((f, i) => (
            <div key={i} className={`res-feat rv rv-d${i}`}>
              <div className="res-feat-icon">{f.icon}</div>
              <div><h4>{f.title}</h4><p>{f.desc}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
