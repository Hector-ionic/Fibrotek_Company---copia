import { useState, useEffect, useRef, useCallback } from 'react'
import { MdChevronLeft, MdChevronRight } from 'react-icons/md'
import './Projects.css'

const slides = [
  { emoji:'🏊', title:'Piscina Club Hípico',        sub:'La Paz · 18m × 6m',       year:'2024', gradient:'linear-gradient(135deg,#001a40,#003a5c)' },
  { emoji:'🏗️', title:'Tanques Industriales',       sub:'Santa Cruz · 10,000 L c/u',year:'2024', gradient:'linear-gradient(135deg,#1a0a00,#4a2000)' },
  { emoji:'🎠', title:'Parque Infantil Municipal',  sub:'Cochabamba · Zona norte',   year:'2023', gradient:'linear-gradient(135deg,#0a0d1f,#160040)' },
  { emoji:'🏊', title:'Piscina Hotel Dreams',       sub:'Santa Cruz · Olímpica',     year:'2023', gradient:'linear-gradient(135deg,#001a12,#004a30)' },
  { emoji:'🛢️', title:'Reservorios Comunales',      sub:'Oruro · 5 comunidades',     year:'2022', gradient:'linear-gradient(135deg,#1f0a0a,#4a0020)' },
]

const perView = () => (window.innerWidth < 900 ? 1 : 3)

export default function Projects() {
  const [cur, setCur] = useState(0)
  const trackRef = useRef(null)

  const goTo = useCallback((n) => {
    const pv  = perView()
    const max = slides.length - pv
    const next = Math.max(0, Math.min(n, max))
    setCur(next)

    const track = trackRef.current
    if (!track) return
    const w    = track.parentElement.offsetWidth
    const gap  = 24
    const sw   = (w - (pv - 1) * gap) / pv
    track.style.transform = `translateX(-${next * (sw + gap)}px)`
  }, [])

  // Auto-slide
  useEffect(() => {
    const id = setInterval(() => {
      setCur((c) => {
        const pv  = perView()
        const max = slides.length - pv
        const next = c + 1 > max ? 0 : c + 1
        goTo(next)
        return next
      })
    }, 4000)
    return () => clearInterval(id)
  }, [goTo])

  useEffect(() => {
    const handler = () => goTo(cur)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [cur, goTo])

  return (
    <section id="projects">
      <div className="container">
        <div className="proj-header reveal">
          <div className="section-eyebrow">Portafolio</div>
          <h2 className="section-h2">Proyectos Realizados</h2>
          <p className="section-sub">Algunos de los trabajos que nos enorgullece haber completado en todo Bolivia.</p>
        </div>

        <div className="slider-outer reveal">
          <div className="slider-viewport">
            <div className="slider-track" ref={trackRef}>
              {slides.map((s, i) => (
                <div className="proj-slide" key={i}>
                  <div className="proj-slide-img" style={{ background: s.gradient }}>
                    {s.emoji}
                    <span className="proj-slide-year">{s.year}</span>
                  </div>
                  <div className="proj-slide-body">
                    <h3>{s.title}</h3>
                    <p>{s.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="slider-controls">
            <button className="sl-btn" onClick={() => goTo(cur - 1)}>
              <MdChevronLeft size={22} />
            </button>
            <button className="sl-btn" onClick={() => goTo(cur + 1)}>
              <MdChevronRight size={22} />
            </button>
            <div className="sl-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`sl-dot ${i === cur ? 'active' : ''}`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
