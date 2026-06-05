export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="ft-grid">
          <div className="ft-brand">
            <div className="logo">Novah<span className="logo-sub">Web</span></div>
            <p>Diseñamos sitios web profesionales que impulsan negocios locales. Desde $150 USD.</p>
          </div>
          <div className="ft-col">
            <h4>Servicios</h4>
            <a href="#precios">Landing Page</a>
            <a href="#precios">Web Corporativa</a>
            <a href="#precios">Sistema Digital</a>
            <a href="#precios">Mantenimiento</a>
          </div>
          <div className="ft-col">
            <h4>Sitemap</h4>
            <a href="#work">Proyectos</a>
            <a href="#servicios">Servicios</a>
            <a href="#precios">Precios</a>
            <a href="#faq">FAQ</a>
          </div>
          <div className="ft-col">
            <h4>Contacto</h4>
            <a href="https://wa.me/5215512345678" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href="mailto:hola@novahweb.com">hola@novahweb.com</a>
            <a href="https://instagram.com/novahweb" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
          </div>
        </div>
        <div className="ft-bottom">
          <span>© 2026 Novah Web</span>
          <span>Websites that grow local businesses.</span>
        </div>
      </div>
    </footer>
  )
}
