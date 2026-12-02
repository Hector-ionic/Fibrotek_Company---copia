import { useState, useEffect } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import './Navbar.css'

const links = [
  { href: '#about',    label: 'Nosotros'  },
  { href: '#services', label: 'Servicios' },
  { href: '#products', label: 'Productos' },
  { href: '#projects', label: 'Proyectos' },
  { href: '#contact',  label: 'Contacto'  },
]

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false)
  const [mobileOpen,  setMobileOpen]  = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <>
      <header id="navbar" className={scrolled ? 'scrolled' : ''}>
        <a href="#hero" className="logo-wrap" onClick={e => { e.preventDefault(); scrollTo('#hero') }}>
          <span className="logo-img">F</span>
          <span className="logo-text">Fibro<span>tek</span></span>
        </a>

        <ul className="nav-links">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={e => { e.preventDefault(); scrollTo(l.href) }}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button className="nav-cta" onClick={() => scrollTo('#contact')}>
          Cotizar
        </button>

        <button className="menu-toggle" onClick={() => setMobileOpen(true)}>
          <HiMenuAlt3 size={26} />
        </button>
      </header>

      {/* Mobile nav overlay */}
      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <button className="mobile-close" onClick={() => setMobileOpen(false)}>
          <HiX size={28} />
        </button>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={e => { e.preventDefault(); scrollTo(l.href) }}>
            {l.label}
          </a>
        ))}
      </div>
    </>
  )
}
