import CenterGallery from "./CenterGallery"

export default function Hero() {
  return (
    <section id="hero" className="bg-black pt-24 pb-6 md:pt-28 md:pb-12" style={{backgroundImage:'radial-gradient(ellipse at 85% 50%, #e8651a14, transparent 65%)'}}>
      <div className="max-w-5xl mx-auto px-5 grid grid-cols-1 md:grid-cols-[1fr_1fr] items-center gap-5">
        <div>
          <p className="section-tag">Santa Cruz de Tenerife</p>
          <h1 className="font-display uppercase text-[clamp(1.75rem,9vw,2.25rem)] sm:text-5xl lg:text-6xl tracking-wide mt-4">
            Entrenamiento personal<br /><span className="gold-gradient-text">en grupos de hasta 4</span>
          </h1>
          <p className="text-white/70 mt-4 max-w-md">Entrena fuerza y movilidad con un entrenador que adapta cada sesión a tu nivel y sigue tu progreso.</p>
          <div className="flex flex-wrap gap-5 items-center mt-6">
            <a className="btn-primary" href="#planes">Ver tarifas</a>
            <a className="text-sm underline underline-offset-4" href="#contacto">Contactar</a>
          </div>
        </div>
        <CenterGallery />
      </div>
    </section>
  )
}
