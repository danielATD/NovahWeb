import { useState } from 'react'
import { Send, MessageCircle, Mail, MapPin, ArrowRight, CheckCircle } from 'lucide-react'

const WA = 'https://wa.me/5215512345678'

export default function ContactForm() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '',
    type: '', budget: '', timeline: '', brief: ''
  })
  const [sent, setSent] = useState(false)
  const u = (k, v) => setForm({ ...form, [k]: v })

  const projectTypes = [
    'Landing page', 'Web corporativa', 'Tienda online / Ecommerce',
    'Software a medida', 'Automatización', 'Branding + Web', 'Rediseño web', 'Otro'
  ]
  const budgets = ['< $200 USD', '$200 – $500 USD', '$500 – $1,000 USD', '$1,000+ USD', 'No lo tengo claro']
  const timelines = ['Lo antes posible', '2–4 semanas', '1–2 meses', 'Sin prisa, quiero hacerlo bien']

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Hola Novah, soy ${form.name}${form.company ? ` de ${form.company}` : ''}.\n\nProyecto: ${form.type}\nPresupuesto: ${form.budget}\nTimeline: ${form.timeline}\n\n${form.brief}\n\nContacto: ${form.email}${form.phone ? ' / ' + form.phone : ''}`
    window.open(`${WA}?text=${encodeURIComponent(msg)}`, '_blank')
    setSent(true)
  }

  const next = () => setStep(Math.min(step + 1, 2))
  const prev = () => setStep(Math.max(step - 1, 0))

  const canNext = () => {
    if (step === 0) return form.name && form.email
    if (step === 1) return form.type && form.budget
    return true
  }

  return (
    <section className="sec contact-sec" id="cotizar">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-left">
            <div className="sec-num rv">[08] Briefing</div>
            <h2 className="contact-title rv rv-d1">Empezar <span className="a">proyecto.</span></h2>
            <p className="contact-desc rv rv-d2">
              Línea directa — sin intermediarios. Cuéntanos sobre tu próximo proyecto y te respondemos en menos de 24 horas con pasos concretos.
            </p>

            <div className="contact-info rv rv-d3">
              <a href="mailto:hola@novahweb.com" className="contact-info-item">
                <Mail size={16} />
                <span>hola@novahweb.com</span>
              </a>
              <a href={WA} className="contact-info-item" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} />
                <span>WhatsApp directo</span>
              </a>
              <div className="contact-info-item">
                <MapPin size={16} />
                <span>Remote — LATAM</span>
              </div>
            </div>

            <div className="contact-process rv rv-d4">
              <div className="cp-step"><span className="cp-letter">A</span><div><strong>Briefing</strong><span>Inicio</span></div></div>
              <div className="cp-line" />
              <div className="cp-step"><span className="cp-letter">B</span><div><strong>Propuesta</strong><span>Alcance</span></div></div>
              <div className="cp-line" />
              <div className="cp-step"><span className="cp-letter">C</span><div><strong>Diseño</strong><span>Look</span></div></div>
              <div className="cp-line" />
              <div className="cp-step"><span className="cp-letter">D</span><div><strong>Build</strong><span>Código</span></div></div>
              <div className="cp-line" />
              <div className="cp-step"><span className="cp-letter">Z</span><div><strong>Lanzamiento</strong><span>Live</span></div></div>
            </div>

            <p className="contact-note rv rv-d4">
              Briefing · Envíanos un briefing corto.
            </p>
          </div>

          <div className="contact-right rv rv-d2">
            <div className="form-card">
              {sent ? (
                <div className="form-success">
                  <CheckCircle size={32} />
                  <h3>Briefing enviado</h3>
                  <p>Te contactaremos en menos de 24 horas con pasos concretos para tu proyecto.</p>
                </div>
              ) : (
                <>
                  <div className="form-progress">
                    <div className="form-progress-bar" style={{ width: `${((step + 1) / 3) * 100}%` }} />
                  </div>
                  <div className="form-step-label">{['01 — Datos de contacto', '02 — Sobre el proyecto', '03 — Briefing'][step]}</div>
                  <form onSubmit={handleSubmit}>
                    {step === 0 && (
                      <div className="form-step">
                        <div className="form-group">
                          <label>Nombre *</label>
                          <input type="text" placeholder="Tu nombre completo" required value={form.name} onChange={e => u('name', e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label>Empresa (opcional)</label>
                          <input type="text" placeholder="Nombre de tu negocio" value={form.company} onChange={e => u('company', e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label>Email *</label>
                          <input type="email" placeholder="tu@email.com" required value={form.email} onChange={e => u('email', e.target.value)} />
                        </div>
                        <div className="form-group">
                          <label>Teléfono (opcional)</label>
                          <input type="tel" placeholder="+52 55 1234 5678" value={form.phone} onChange={e => u('phone', e.target.value)} />
                        </div>
                      </div>
                    )}
                    {step === 1 && (
                      <div className="form-step">
                        <div className="form-group">
                          <label>Tipo de proyecto *</label>
                          <div className="form-chips">
                            {projectTypes.map(t => (
                              <button key={t} type="button" className={`form-chip ${form.type === t ? 'sel' : ''}`} onClick={() => u('type', t)}>{t}</button>
                            ))}
                          </div>
                        </div>
                        <div className="form-group">
                          <label>Presupuesto estimado *</label>
                          <div className="form-chips">
                            {budgets.map(b => (
                              <button key={b} type="button" className={`form-chip ${form.budget === b ? 'sel' : ''}`} onClick={() => u('budget', b)}>{b}</button>
                            ))}
                          </div>
                        </div>
                        <div className="form-group">
                          <label>Timeline</label>
                          <div className="form-chips">
                            {timelines.map(t => (
                              <button key={t} type="button" className={`form-chip ${form.timeline === t ? 'sel' : ''}`} onClick={() => u('timeline', t)}>{t}</button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    {step === 2 && (
                      <div className="form-step">
                        <div className="form-group">
                          <label>Cuéntanos sobre tu proyecto</label>
                          <textarea rows={6} placeholder="Describe tu negocio, qué necesitas y qué esperas lograr con este proyecto..." value={form.brief} onChange={e => u('brief', e.target.value)} />
                        </div>
                        <div className="form-summary">
                          <div className="fs-row"><span>Proyecto:</span><strong>{form.type || '—'}</strong></div>
                          <div className="fs-row"><span>Presupuesto:</span><strong>{form.budget || '—'}</strong></div>
                          <div className="fs-row"><span>Timeline:</span><strong>{form.timeline || '—'}</strong></div>
                        </div>
                      </div>
                    )}
                    <div className="form-nav">
                      {step > 0 && <button type="button" className="form-back" onClick={prev}>← Atrás</button>}
                      {step < 2 ? (
                        <button type="button" className="form-next" disabled={!canNext()} onClick={next}>
                          Siguiente <ArrowRight size={14} />
                        </button>
                      ) : (
                        <button type="submit" className="form-submit">
                          Enviar briefing <Send size={14} />
                        </button>
                      )}
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
