import { Layout, Building2, ShoppingCart, Cog, Bot, BarChart3, Scale, Stethoscope, Home, UtensilsCrossed, GraduationCap, CalendarDays, Monitor, Database, Users, Truck, PackageSearch, RefreshCw } from 'lucide-react'

const WA = 'https://wa.me/5215512345678?text=Hola%2C%20quiero%20cotizar%20'

const mainServices = [
  { icon: <Layout size={20} />, name: 'Landing pages', desc: 'Páginas de captación para campañas, WhatsApp, formularios y ofertas específicas.', price: '$150', link: WA + 'una%20landing%20page' },
  { icon: <Building2 size={20} />, name: 'Webs corporativas', desc: 'Sitios con servicios, equipo, proyectos y contacto profesional para empresas.', price: '$349', link: WA + 'una%20web%20corporativa' },
  { icon: <ShoppingCart size={20} />, name: 'Tiendas online', desc: 'Ecommerce y catálogos digitales con productos, categorías, carrito o WhatsApp.', price: '$499', link: WA + 'una%20tienda%20online' },
  { icon: <Cog size={20} />, name: 'Software a medida', desc: 'Sistemas para casilleros, reservas, inventarios, reportes y panel administrativo.', price: '$699', link: WA + 'software%20a%20medida' },
  { icon: <Bot size={20} />, name: 'Automatizaciones', desc: 'Flujos digitales para formularios, notificaciones, reportes y tareas repetitivas.', price: '$399', link: WA + 'automatizaciones' },
  { icon: <BarChart3 size={20} />, name: 'SEO + Mantenimiento', desc: 'Posicionamiento en Google, backups, actualizaciones y soporte mensual.', price: '$99/mes', link: WA + 'SEO%20y%20mantenimiento' },
]

const industryServices = [
  { icon: <Scale size={16} />, name: 'Webs para abogados', desc: 'Landing y webs legales con áreas de práctica, perfil profesional y confianza.', link: WA + 'web%20para%20abogados' },
  { icon: <Stethoscope size={16} />, name: 'Webs para clínicas', desc: 'Sitios para clínicas y consultorios con citas, servicios y confianza visual.', link: WA + 'web%20para%20clínica' },
  { icon: <Home size={16} />, name: 'Webs para inmobiliarias', desc: 'Catálogos de propiedades, filtros, contacto y presencia profesional.', link: WA + 'web%20para%20inmobiliaria' },
  { icon: <UtensilsCrossed size={16} />, name: 'Restaurantes y gastronomía', desc: 'Menú digital, reservas, presencia local y pedidos por WhatsApp.', link: WA + 'web%20para%20restaurante' },
  { icon: <GraduationCap size={16} />, name: 'Academias y educación', desc: 'Webs para cursos, diplomados y centros de capacitación.', link: WA + 'web%20para%20academia' },
  { icon: <CalendarDays size={16} />, name: 'Eventos y congresos', desc: 'Landing para fecha, sede, agenda, participantes y formularios.', link: WA + 'web%20para%20evento' },
  { icon: <RefreshCw size={16} />, name: 'Rediseño web', desc: 'Para quienes ya tienen sitio pero necesitan verse más profesionales.', link: WA + 'rediseño%20web' },
]

const softwareServices = [
  { icon: <Monitor size={16} />, name: 'Software POS', desc: 'Ventas, inventario, empleados, reportes y control operativo.', link: WA + 'software%20POS' },
  { icon: <CalendarDays size={16} />, name: 'Sistemas de reservas', desc: 'Disponibilidad, solicitudes, aprobaciones, correos y citas.', link: WA + 'sistema%20de%20reservas' },
  { icon: <Database size={16} />, name: 'Inventario y operación', desc: 'Productos, insumos, entradas, salidas, reportes y control.', link: WA + 'sistema%20de%20inventario' },
  { icon: <Users size={16} />, name: 'CRM y seguimiento', desc: 'Clientes, prospectos, estados, notas y oportunidades de venta.', link: WA + 'CRM' },
  { icon: <Truck size={16} />, name: 'Logística y envíos', desc: 'Envíos, estados, documentos, comprobantes y reportes.', link: WA + 'software%20logística' },
  { icon: <PackageSearch size={16} />, name: 'Software para casilleros', desc: 'Clientes, casilleros, estados, facturación y panel admin.', link: WA + 'software%20casilleros' },
]

function SolutionCard({ s }) {
  return (
    <div className="sol-card">
      <div className="sol-icon">{s.icon}</div>
      <div className="sol-body">
        <h3>{s.name}</h3>
        <p>{s.desc}</p>
      </div>
      {s.price && <div className="sol-price"><span className="from">Desde</span><span className="amt">{s.price}</span></div>}
      <div className="sol-foot">
        <span className="sol-tag">A medida · claro · listo para crecer</span>
        <a href={s.link} className="sol-cta" target="_blank" rel="noopener noreferrer">Cotizar por WhatsApp →</a>
      </div>
    </div>
  )
}

function IndustryCard({ s }) {
  return (
    <a href={s.link} className="ind-card" target="_blank" rel="noopener noreferrer">
      <div className="ind-icon">{s.icon}</div>
      <div>
        <h4>{s.name}</h4>
        <p>{s.desc}</p>
      </div>
    </a>
  )
}

export default function Services() {
  return (
    <section className="sec" id="soluciones">
      <div className="container">
        {/* Main solutions with pricing */}
        <div className="sec-head">
          <div className="sec-num rv">[03] Soluciones / Lo que construimos</div>
          <h2 className="sec-title rv rv-d1">Soluciones digitales con claridad comercial y <span className="a">ejecución profesional.</span></h2>
          <p className="sec-desc rv rv-d2">El precio final depende del alcance, contenido, integraciones y funcionalidades requeridas.</p>
        </div>
        <div className="sol-grid rv">
          {mainServices.map((s, i) => <SolutionCard key={i} s={s} />)}
        </div>

        {/* Services by industry */}
        <div className="sec-head sec-head-sub">
          <div className="sec-num rv">[03.1] Webs por industria</div>
          <h2 className="sec-title sec-title-sm rv rv-d1">Páginas enfocadas en sectores donde el cliente necesita <span className="a">confianza y contacto directo.</span></h2>
        </div>
        <div className="ind-grid rv">
          {industryServices.map((s, i) => <IndustryCard key={i} s={s} />)}
        </div>

        {/* Software & automation */}
        <div className="sec-head sec-head-sub">
          <div className="sec-num rv">[03.2] Software y automatización</div>
          <h2 className="sec-title sec-title-sm rv rv-d1">Soluciones para negocios que necesitan <span className="a">paneles, reservas y control operativo.</span></h2>
        </div>
        <div className="ind-grid rv">
          {softwareServices.map((s, i) => <IndustryCard key={i} s={s} />)}
        </div>
      </div>
    </section>
  )
}
