import { useEffect, useRef } from 'react'
import './Hero.css'

const stats = [
  { target: 15,  label: 'Años de exp.' },
  { target: 500, label: 'Proyectos'    },
  { target: 9,   label: 'Departamentos'},
]

const miniCards = [
  { icon: '🏊', label: 'Piscinas',    sub: 'Residencial & comercial' },
  { icon: '🛢️', label: 'Tanques',     sub: 'Agua & químicos'         },
  { icon: '🎠', label: 'Juegos',      sub: 'Infantiles & parques'    },
  { icon: '🏗️', label: 'Estructuras', sub: 'Industrial & civil'      },
]

export default function Hero() {
  const statsRef = useRef(null)
  const numsRef  = useRef([])

  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  // Counter animation
  useEffect(() => {
    const animCount = (el, target) => {
      let n = 0
      const step = Math.ceil(target / 60)
      const t = setInterval(() => {
        n = Math.min(n + step, target)
        el.textContent = n + (target >= 100 ? '+' : '')
        if (n >= target) clearInterval(t)
      }, 30)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            numsRef.current.forEach((el, i) => {
              if (el) animCount(el, stats[i].target)
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.5 }
    )
    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="hero">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />

      <div className="hero-inner">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <div className="hero-tag">
            🏭 Industria boliviana · Desde 2010
          </div>

          <h1 className="hero-h1">
            <span className="line1">Fibrotek</span>
            <span className="line2">Company</span>
          </h1>

          <p className="hero-sub">
            Fabricamos productos en fibra de vidrio con calidad industrial premium.
            Durabilidad, diseño y precisión para proyectos que perduran.
          </p>

          <div className="hero-btns">
            <button className="btn-glow" onClick={() => scrollTo('#products')}>
              Ver Productos
            </button>
            <button className="btn-ghost" onClick={() => scrollTo('#contact')}>
              Solicitar Cotización
            </button>
          </div>

          <div className="hero-stats" ref={statsRef}>
            {stats.map((s, i) => (
              <div className="stat" key={s.label}>
                <div
                  className="stat-n"
                  ref={(el) => (numsRef.current[i] = el)}
                >
                  0
                </div>
                <div className="stat-l">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="hero-visual">
          <div className="hero-panel">
            <div className="panel-title">Nuestros productos principales</div>
            <div className="product-mini-grid">
              {miniCards.map((c) => (
                <div className="mini-card" key={c.label}>
                  <div className="mini-icon">{c.icon}</div>
                  <div className="mini-label">{c.label}</div>
                  <div className="mini-sub">{c.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-ind">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
