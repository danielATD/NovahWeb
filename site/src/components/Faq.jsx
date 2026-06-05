import { useState } from 'react'
import { Plus } from 'lucide-react'

const items = [
  { q: '¿Cuánto tarda la entrega?', a: 'Plan Básico en 3–5 días, Pro en 5–7 días, Premium en 7–10 días hábiles. Timeline concreto después de recibir tu contenido.' },
  { q: '¿Qué incluye el precio?', a: 'Diseño a medida, desarrollo responsive, hosting por 1 año, dominio .com, certificado SSL, botón de WhatsApp y SEO básico. Sin costos ocultos.' },
  { q: '¿Necesito saber algo técnico?', a: 'No. Solo cuéntanos sobre tu negocio por WhatsApp — un audio de 2 minutos o mensaje de texto. Nosotros nos encargamos de todo lo técnico.' },
  { q: '¿Puedo pagar en cuotas?', a: 'Sí. 50% para iniciar, 50% cuando apruebas la primera versión. No necesitas pagar todo de una vez.' },
  { q: '¿Qué pasa después de la entrega?', a: 'Tu sitio queda publicado y funcionando. Ofrecemos planes de mantenimiento desde $29/mes con actualizaciones, backups y soporte por WhatsApp.' },
  { q: '¿Qué pasa si no me gusta el diseño?', a: 'Antes de publicar recibes un preview para aprobar. Cada plan incluye rondas de revisiones. Si no estás satisfecho, te devolvemos tu dinero.' },
]

export default function Faq() {
  const [open, setOpen] = useState(null)
  const toggle = (i) => setOpen(open === i ? null : i)

  return (
    <section className="sec" id="faq">
      <div className="container">
        <div className="sec-head">
          <div className="sec-num rv">[07] FAQ</div>
          <h2 className="sec-title rv rv-d1">Preguntas frecuentes.</h2>
          <p className="sec-desc rv rv-d2">Respuestas directas para que la conversación sea más corta.</p>
        </div>
        <div className="faq-list rv rv-d3">
          {items.map((item, i) => (
            <div key={i} className={`faq-item ${open === i ? 'on' : ''}`}>
              <button className="faq-q" onClick={() => toggle(i)}>
                <span className="faq-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="faq-txt">{item.q}</span>
                <span className="faq-ico"><Plus size={16} /></span>
              </button>
              <div className="faq-a" style={{ maxHeight: open === i ? 200 : 0 }}>
                <div className="faq-a-in">{item.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
