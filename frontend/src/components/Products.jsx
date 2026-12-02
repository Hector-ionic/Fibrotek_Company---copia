import './Products.css'

const products = [
  {
    emoji: '🏊',
    title: 'Piscinas',
    desc: 'Piscinas residenciales y comerciales en fibra de vidrio. Duraderas, fáciles de mantener y con acabados premium.',
    tag: '⚡ Entrega rápida',
    gradient: 'linear-gradient(135deg,#0a2040,#0d5c6e)',
  },
  {
    emoji: '🛢️',
    title: 'Tanques',
    desc: 'Tanques para agua potable, agua caliente, combustibles y químicos. Certificados para uso industrial y domiciliario.',
    tag: '🛡️ Certificado',
    gradient: 'linear-gradient(135deg,#1a0a0a,#6b1a0a)',
  },
  {
    emoji: '🎠',
    title: 'Juegos Infantiles',
    desc: 'Equipamiento de juegos y mobiliario urbano en fibra de vidrio. Colores vivos, resistente a la intemperie y seguros.',
    tag: '🌈 Full color',
    gradient: 'linear-gradient(135deg,#0a1a0a,#2a6b1a)',
  },
]

export default function Products() {
  return (
    <section id="products">
      <div className="container">
        <div className="header reveal" style={{ marginBottom:'56px' }}>
          <div className="section-eyebrow">Catálogo</div>
          <h2 className="section-h2">Nuestros Productos</h2>
          <p className="section-sub">Fabricados con los mejores materiales para máxima durabilidad.</p>
        </div>

        <div className="prod-grid">
          {products.map((p) => (
            <div className="prod-card reveal" key={p.title}>
              <div className="prod-img" style={{ background: p.gradient }}>
                <span className="prod-emoji">{p.emoji}</span>
              </div>
              <div className="prod-body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <span className="prod-tag">{p.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
