import { ArrowRight, CheckCircle, Smartphone, Globe } from 'lucide-react'

const WA = 'https://wa.me/5215512345678?text=Hola%20Novah%2C%20quiero%20cotizar%20una%20p%C3%A1gina%20web'

export default function Hero() {
  return (
    <header className="hero" id="inicio">
      <div className="hero-bg">
        <img src="/tech-bg.png" alt="" />
        <div className="hero-overlay" />
      </div>
      <div className="container">
        <div className="hero-label rv">[01] Agencia de Desarrollo Web</div>
        <h1 className="rv rv-d1">
          Diseño web profesional para negocios que quieren <span className="a">convertir más.</span>
        </h1>
        <p className="hero-sub rv rv-d2">
          Landing pages, webs corporativas y sistemas digitales. Diseño a medida, estructura clara y una ruta de contacto que funciona.
        </p>
        <div className="hero-ctas rv rv-d3">
          <a href="#cotizar" className="btn btn-p" onClick={e => { e.preventDefault(); document.querySelector('#cotizar')?.scrollIntoView({ behavior: 'smooth' }) }}>
            Empezar proyecto <ArrowRight size={14} />
          </a>
          <a href={WA} className="btn btn-g" target="_blank" rel="noopener noreferrer">
            Hablar por WhatsApp
          </a>
        </div>
        <div className="hero-points rv rv-d4">
          <div className="hero-point"><CheckCircle size={16} /> <span>Diseño premium a medida</span></div>
          <div className="hero-point"><Smartphone size={16} /> <span>100% responsive</span></div>
          <div className="hero-point"><Globe size={16} /> <span>Hosting + dominio incluido</span></div>
        </div>
        <div className="hero-stats rv rv-d4">
          <div className="stat"><div className="val">50<span>+</span></div><div className="lbl">Proyectos entregados</div></div>
          <div className="stat"><div className="val">3–5 <span>días</span></div><div className="lbl">Tiempo de entrega</div></div>
          <div className="stat"><div className="val"><span>$</span>150</div><div className="lbl">Desde USD</div></div>
        </div>
      </div>
    </header>
  )
}
