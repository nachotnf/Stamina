import { useEffect } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Method from './components/Method'
import Trainer from './components/Trainer'
import Plans from './components/Plans'
import Facilities from './components/Facilities'
import SeniorTraining from './components/SeniorTraining'
import StaminaClub from './components/StaminaClub'
import ForWho from './components/ForWho'
import InitialAssessment from './components/InitialAssessment'
import CTA from './components/CTA'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

const topics = [
  ['Método y seguimiento', Method],
  ['Tu entrenador', Trainer],
  ['Valoración inicial', InitialAssessment],
  ['Instalaciones', Facilities],
  ['¿Para quién es?', ForWho],
  ['Mayores de 50', SeniorTraining],
  ['STAMINA Club', StaminaClub],
  ['Preguntas frecuentes', FAQ],
]

export default function App() {
  useEffect(() => {
    function revealTarget() {
      const id = location.hash.slice(1) || location.pathname.slice(1)
      const target = document.getElementById(id === 'problema' ? 'metodo' : id)
      if (!target) return
      let panel = target.closest('details')
      while (panel) {
        panel.open = true
        panel = panel.parentElement.closest('details')
      }
      target.scrollIntoView({ behavior: 'instant' })
    }
    revealTarget()
    window.addEventListener('hashchange', revealTarget)
    return () => window.removeEventListener('hashchange', revealTarget)
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Plans />
        <section id="centro" className="max-w-5xl mx-auto px-5 py-10 md:py-14">
          <div className="grid md:grid-cols-2 gap-8">
            <div id="ubicacion">
              <h2 className="font-display text-3xl tracking-wide uppercase mb-3">Ven a entrenar</h2>
              <a className="text-gold underline underline-offset-4" href="https://maps.google.com/?q=Rambla+de+Santa+Cruz+34+Santa+Cruz+de+Tenerife">Rambla de Santa Cruz, 34 ↗</a>
              <p className="mt-3 text-sm text-white/70">Lunes a jueves de 06:30 a 21:00<br />Viernes de 06:30 a 20:00</p>
            </div>
            <div id="contacto">
              <h2 className="font-display text-3xl tracking-wide uppercase mb-3">Reserva tu plaza</h2>
              <div className="flex items-center flex-wrap gap-4">
                <a className="btn-primary" href="https://wa.me/34614694322">WhatsApp</a>
                <a href="tel:+34614694322">614 694 322</a>
              </div>
              <details className="mt-4 text-sm">
                <summary className="cursor-pointer underline underline-offset-4">Prefiero que me llaméis</summary>
                <CTA />
              </details>
            </div>
          </div>
          <details className="mt-8 border-t border-white/10 pt-5">
            <summary className="cursor-pointer font-semibold">Conoce el centro y resuelve tus dudas</summary>
            {topics.map(([title, Content]) => (
              <details key={title} className="mt-4">
                <summary className="cursor-pointer text-gold">{title}</summary>
                <Content />
              </details>
            ))}
          </details>
        </section>
      </main>
      <Footer />
    </>
  )
}
