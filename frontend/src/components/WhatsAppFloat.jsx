import { FaWhatsapp } from 'react-icons/fa'
import './WhatsAppFloat.css'

export default function WhatsAppFloat() {
  return (
    <div className="wa-float">
      <div className="wa-bubble">¡Hola! ¿Tienes alguna consulta? Escríbenos 👋</div>
      <a
        className="wa-btn"
        href="https://wa.me/591XXXXXXXX"
        target="_blank"
        rel="noreferrer"
        title="WhatsApp"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp size={28} />
      </a>
    </div>
  )
}
