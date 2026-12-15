export default function Trainer() {
  return (
    <section id="entrenador" aria-labelledby="nombre-entrenador"
      className="max-w-5xl mx-auto px-5 pt-9 md:pt-12">
      <div className="grid md:grid-cols-[1fr_2fr] gap-4 md:gap-10 border-b border-gold/25 pb-8 md:pb-10">
        <div>
          <p className="section-tag">Tu entrenador</p>
          <h2 id="nombre-entrenador" className="mt-1 font-display text-3xl tracking-wide uppercase">
            Nacho <span className="gold-gradient-text">Fernández</span>
          </h2>
        </div>
        <div className="space-y-3 text-sm sm:text-base leading-relaxed text-white/80">
          <p>
            Soy el fundador de STAMINA y llevo dos años como entrenador personal. He entrenado a más de 50 alumnos.
            Trabajo con grupos de hasta cuatro personas para poder corregir tu técnica y ajustar las cargas a tu nivel.
          </p>
          <p>
            Me gradué en Ciencias de la Actividad Física y del Deporte en la Universidad Europea
            de Canarias. También soy técnico superior en Animación Sociodeportiva y tengo un
            máster en Formación del Profesorado.
          </p>
        </div>
      </div>
    </section>
  )
}
