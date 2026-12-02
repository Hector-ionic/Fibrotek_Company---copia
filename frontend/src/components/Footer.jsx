import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import './Footer.css'

const navLinks = [
  { href: '#about',    label: 'Sobre Nosotros' },
  { href: '#services', label: 'Servicios'       },
  { href: '#products', label: 'Productos'       },
  { href: '#projects', label: 'Proyectos'       },
  { href: '#contact',  label: 'Contacto'        },
]

const productLinks = [
  { href: '#products', label: 'Piscinas'          },
  { href: '#products', label: 'Tanques'           },
  { href: '#products', label: 'Juegos infantiles' },
  { href: '#products', label: 'Estructuras'       },
]

const scrollTo = (id) =>
  document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          {/* BRAND */}
          <div className="footer-brand">
            <a
              href="#hero"
              className="logo-wrap"
              onClick={(e) => { e.preventDefault(); scrollTo('#hero') }}
            >
              <span className="logo-img">F</span>
              <span className="logo-text">Fibro<span>tek</span></span>
            </a>
            <p>
              Fabricación de productos en fibra de vidrio con calidad industrial
              para proyectos modernos y duraderos en toda Bolivia.
            </p>
          </div>

          {/* NAV COL */}
          <div className="footer-col">
            <h4>Navegación</h4>
            <ul>
              {navLinks.map((l) => (
                <li key={l.href + l.label}>
                  <a href={l.href} onClick={(e) => { e.preventDefault(); scrollTo(l.href) }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* PRODUCTS COL */}
          <div className="footer-col">
            <h4>Productos</h4>
            <ul>
              {productLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} onClick={(e) => { e.preventDefault(); scrollTo(l.href) }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Fibrotek Company · Todos los derechos reservados</p>
          <div className="footer-socials">
            <a className="soc-btn" href="#" title="Facebook"   aria-label="Facebook">
              <FaFacebookF size={16} />
            </a>
            <a className="soc-btn" href="#" title="Instagram"  aria-label="Instagram">
              <FaInstagram size={16} />
            </a>
            <a className="soc-btn" href="https://wa.me/591XXXXXXXX" title="WhatsApp" aria-label="WhatsApp">
              <FaWhatsapp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
