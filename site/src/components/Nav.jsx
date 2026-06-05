import { useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [glow, setGlow] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn, { passive: true })
    // Pulse glow effect every 4 seconds
    const interval = setInterval(() => {
      setGlow(true)
      setTimeout(() => setGlow(false), 1200)
    }, 4000)
    return () => { window.removeEventListener('scroll', fn); clearInterval(interval) }
  }, [])

  return (
    <nav className="nav">
      <div className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="#" className="logo" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            Novah<span className="logo-sub">Web</span>
          </a>
          <a
            href="#cotizar"
            className={`nav-start ${glow ? 'glow' : ''}`}
            onClick={e => { e.preventDefault(); document.querySelector('#cotizar')?.scrollIntoView({ behavior: 'smooth' }) }}
          >
            <span className="nav-start-dot" />
            <span className="nav-start-text">Empezar proyecto</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </nav>
  )
}
