import { useState } from 'react'
import { MdPhone, MdEmail, MdLocationOn, MdAccessTime } from 'react-icons/md'
import './Contact.css'

const contactItems = [
  { icon: <MdPhone size={20} />,      label: 'WhatsApp',   value: '+591 XXX XXXXX' },
  { icon: <MdEmail size={20} />,      label: 'Email',      value: 'info@fibrotek.bo' },
  { icon: <MdLocationOn size={20} />, label: 'Ubicación',  value: 'La Paz, Bolivia' },
  { icon: <MdAccessTime size={20} />, label: 'Horario',    value: 'Lun–Vie 8:00–18:00 · Sáb 9:00–13:00' },
]

const productOptions = [
  'Piscina residencial',
  'Piscina comercial',
  'Tanque de agua',
  'Tanque industrial',
  'Juegos infantiles',
  'Estructuras a medida',
  'Otro',
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', product: '', msg: '' })

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const submit = () => {
    if (!form.name.trim() || !form.email.trim()) {
      alert('Por favor completa al menos tu nombre y email.')
      return
    }
    setSent(true)
  }

  return (
    <section id="contact">
      <div className="container">
        {/* LEFT INFO */}
        <div className="contact-info reveal">
          <div className="section-eyebrow">Contáctanos</div>
          <h2 className="section-h2">¿Listo para<br />tu proyecto?</h2>
          <p className="section-sub">
            Escríbenos y recibe una cotización gratuita en menos de 24 horas. Estamos en toda Bolivia.
          </p>
          <div className="contact-items">
            {contactItems.map((ci) => (
              <div className="ci" key={ci.label}>
                <div className="ci-icon">{ci.icon}</div>
                <div className="ci-text">
                  <strong>{ci.label}</strong>
                  {ci.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-form reveal">
          {!sent ? (
            <>
              <h3 className="form-title">Solicitar Cotización</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Tu nombre completo"
                    value={form.name}
                    onChange={onChange}
                  />
                </div>
                <div className="form-group">
                  <label>Teléfono</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+591 XXX XXXXX"
                    value={form.phone}
                    onChange={onChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="tu@email.com"
                  value={form.email}
                  onChange={onChange}
                />
              </div>

              <div className="form-group">
                <label>Producto de interés</label>
                <select name="product" value={form.product} onChange={onChange}>
                  <option value="">Selecciona un producto…</option>
                  {productOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Mensaje</label>
                <textarea
                  name="msg"
                  placeholder="Cuéntanos sobre tu proyecto, dimensiones, ubicación…"
                  value={form.msg}
                  onChange={onChange}
                />
              </div>

              <button className="btn-submit" onClick={submit}>
                <span>Enviar solicitud</span> →
              </button>
            </>
          ) : (
            <div className="form-success">
              <div className="check">✅</div>
              <h3>¡Mensaje enviado!</h3>
              <p>Te contactaremos en menos de 24 horas. Gracias por confiar en Fibrotek.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
