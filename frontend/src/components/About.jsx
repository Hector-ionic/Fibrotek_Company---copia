import './About.css'

const items = [
  {
    icon: '🔬',
    title: 'Materiales premium',
    desc: 'Usamos resinas y fibras de la más alta calidad para garantizar productos que superan los estándares industriales.',
  },
  {
    icon: '⚡',
    title: 'Producción eficiente',
    desc: 'Nuestros procesos optimizados nos permiten entregar proyectos en tiempo y forma, sin comprometer la calidad.',
  },
  {
    icon: '🛡️',
    title: 'Garantía total',
    desc: 'Respaldamos cada producto con garantía de fabricación y soporte técnico post-venta.',
  },
]

const miniStats = [
  { n: '+15',  l: 'Años en el mercado'      },
  { n: '9',    l: 'Depts. cubiertos'        },
  { n: '100%', l: 'Clientes satisfechos'    },
  { n: '24h',  l: 'Tiempo de respuesta'     },
]

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-text reveal">
          <div className="section-eyebrow">Sobre Nosotros</div>
          <h2 className="section-h2">Expertos en fibra<br />de vidrio</h2>
          <p className="section-sub">
            Somos una empresa boliviana con más de 15 años fabricando soluciones en fibra de vidrio de alta calidad.
            Nuestro compromiso: durabilidad, innovación y servicio excepcional.
          </p>
          <div className="about-list">
            {items.map((it) => (
              <div className="about-item" key={it.title}>
                <div className="about-icon">{it.icon}</div>
                <div>
                  <h4>{it.title}</h4>
                  <p>{it.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-visual reveal">
          <div className="about-big-card">
            <div className="big-stat">
              <div className="big-num">+500</div>
              <div className="big-lbl">Proyectos completados</div>
            </div>
            <div className="mini-stats">
              {miniStats.map((s) => (
                <div className="ms-card" key={s.l}>
                  <div className="ms-n">{s.n}</div>
                  <div className="ms-l">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
