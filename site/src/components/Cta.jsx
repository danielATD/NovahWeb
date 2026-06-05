import { ArrowRight } from 'lucide-react'

const WA = 'https://wa.me/5215512345678?text=Hola%20Novah%2C%20quiero%20cotizar%20una%20p%C3%A1gina%20web'

export default function Cta() {
  return (
    <section className="sec cta">
      <div className="container">
        <h2 className="rv">Hablemos.</h2>
        <p className="rv rv-d1">Línea directa por WhatsApp — sin intermediarios. Cuéntanos tu proyecto y recibe una propuesta en horas.</p>
        <a href={WA} className="btn btn-p rv rv-d2" target="_blank" rel="noopener noreferrer">
          Solicitar propuesta gratis <ArrowRight size={14} />
        </a>
      </div>
    </section>
  )
}
