import './App.css'
import { useReveal } from './components/useReveal'

import Cursor       from './components/Cursor'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import About        from './components/About'
import Services     from './components/Services'
import Products     from './components/Products'
import Projects     from './components/Projects'
import Process      from './components/Process'
import Contact      from './components/Contact'
import Footer       from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import BackToTop    from './components/BackToTop'

export default function App() {
  // Activa animaciones reveal en toda la app
  useReveal()

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <Projects />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <BackToTop />
    </>
  )
}
