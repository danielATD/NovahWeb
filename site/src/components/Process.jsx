const steps = [
  { num: '01', title: 'Briefing', desc: 'Cuéntanos sobre tu negocio por WhatsApp. Un audio de 2 minutos basta.', tags: ['Consulta gratis', 'Audio o texto', 'Sin compromiso'] },
  { num: '02', title: 'Propuesta', desc: 'Recibes propuesta clara con precio, alcance y timeline en horas.', tags: ['Precio fijo', 'Alcance definido', 'Pago 50/50'] },
  { num: '03', title: 'Diseño & Build', desc: 'Diseñamos y construimos tu sitio. Preview para aprobar antes de publicar.', tags: ['Diseño a medida', 'Revisiones', 'Mobile-first'] },
  { num: '04', title: 'Lanzamiento', desc: 'Publicamos con hosting, dominio y SSL. Tu negocio visible al mundo.', tags: ['Go-Live', 'Hosting incluido', 'Soporte'] },
]

export default function Process() {
  return (
    <section className="sec" id="proceso">
      <div className="container">
        <div className="sec-head">
          <div className="sec-num rv">[04] Proceso / Cómo trabajamos</div>
          <h2 className="sec-title rv rv-d1">De la conversación al lanzamiento en <span className="a">días, no semanas.</span></h2>
        </div>
        <div className="proc-grid">
          {steps.map((s, i) => (
            <div key={i} className={`proc-card rv rv-d${i}`}>
              <div className="proc-num">{s.num}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <div className="proc-tags">{s.tags.map(t => <span key={t}>{t}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
