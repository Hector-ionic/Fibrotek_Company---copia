import { useEffect, useRef } from 'react'
import './Process.css'

const steps = [
  {
    icon: '📞',
    step: 'Paso 01',
    title: 'Consulta inicial',
    desc: 'Nos contactas por WhatsApp, llamada o formulario. Evaluamos tu proyecto sin costo y te brindamos asesoría técnica especializada.',
  },
  {
    icon: '📐',
    step: 'Paso 02',
    title: 'Diseño y cotización',
    desc: 'Preparamos planos, especificaciones técnicas y una cotización detallada en 24 horas. Sin sorpresas ni costos ocultos.',
  },
  {
    icon: '🏭',
    step: 'Paso 03',
    title: 'Fabricación',
    desc: 'Iniciamos producción con los mejores materiales. Recibirás actualizaciones del avance de tu pedido en tiempo real.',
  },
  {
    icon: '🚚',
    step: 'Paso 04',
    title: 'Entrega e instalación',
    desc: 'Entregamos e instalamos en tu ubicación. Nuestro equipo técnico se asegura de que todo quede perfecto antes de retirarse.',
  },
  {
    icon: '✅',
    step: 'Paso 05',
    title: 'Garantía y soporte',
    desc: 'Tu producto queda cubierto con garantía de fabricación y soporte técnico continuo para cualquier consulta o servicio.',
  },
]

export default function Process() {
  const itemsRef = useRef([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 120)
          }
        })
      },
      { threshold: 0.1 }
    )
    itemsRef.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="process">
      <div className="container">
        <div className="header reveal" style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div className="section-eyebrow" style={{ justifyContent: 'center' }}>
            Cómo trabajamos
          </div>
          <h2 className="section-h2">Nuestro Proceso</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            De tu idea a la entrega final en pasos claros y transparentes.
          </p>
        </div>

        <div className="timeline">
          {steps.map((s, i) => (
            <div
              className="tl-item"
              key={s.step}
              ref={(el) => (itemsRef.current[i] = el)}
            >
              <div className="tl-dot">{s.icon}</div>
              <div className="tl-content">
                <span className="tl-step">{s.step}</span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
