import './Services.css'

const services = [
  { num:'01', icon:'🏭', title:'Fabricación',       desc:'Producción personalizada de piezas y estructuras en fibra de vidrio con moldes propios y control de calidad riguroso.',      tag:'Proceso industrial'  },
  { num:'02', icon:'🔧', title:'Instalación',       desc:'Equipo técnico especializado para instalación y montaje en sitio, con protocolos de seguridad certificados.',               tag:'Equipo experto'       },
  { num:'03', icon:'🚚', title:'Entrega nacional',  desc:'Logística propia para entrega segura a los 9 departamentos de Bolivia. Embalaje especial para cada producto.',             tag:'Todo Bolivia'         },
  { num:'04', icon:'📐', title:'Diseño a medida',   desc:'Diseñamos y fabricamos piezas personalizadas según tus especificaciones. Traemos tu visión a la realidad.',               tag:'100% personalizable'  },
  { num:'05', icon:'🛠️', title:'Mantenimiento',     desc:'Servicio de mantenimiento preventivo y correctivo para todos nuestros productos instalados.',                              tag:'Soporte continuo'     },
  { num:'06', icon:'📋', title:'Asesoría técnica',  desc:'Consultamos contigo desde la etapa de proyecto para elegir la solución óptima en materiales y diseño.',                   tag:'Gratis'               },
]

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="header reveal" style={{ textAlign:'center', marginBottom:'56px' }}>
          <div className="section-eyebrow" style={{ justifyContent:'center' }}>Lo que hacemos</div>
          <h2 className="section-h2">Nuestros Servicios</h2>
          <p className="section-sub" style={{ margin:'0 auto' }}>
            Ofrecemos soluciones integrales desde el diseño hasta la instalación final.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s) => (
            <div className="srv-card reveal" key={s.num}>
              <div className="srv-num">{s.num}</div>
              <div className="srv-icon-wrap">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="srv-tag">{s.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
