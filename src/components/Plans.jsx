const plans = [
  {
    name: 'STAMINA BASE',
    price: '85',
    credits: '4 créditos',
  },
  {
    name: 'STAMINA',
    price: '139',
    credits: '8 créditos',
  },
  {
    name: 'STAMINA+',
    price: '179',
    credits: '12 créditos (8 de entrenamiento personal + 4 de funcional)',
  },
  {
    name: 'Funcional',
    price: '89',
    credits: '8 créditos',
  },
  {
    name: 'Funcional+',
    price: '109',
    credits: '12 créditos',
  },
]

export default function Plans() {
  return (
    <section id="planes" className="bg-dark-100 py-10 md:py-14">
      <div className="max-w-5xl mx-auto px-5 md:grid md:grid-cols-[1fr_2fr] gap-10">
        <div>
          <h2 className="font-display text-4xl uppercase tracking-wide">Tarifas <span className="text-gold">2027</span></h2>
          <p className="mt-2 text-sm text-white/70">Nuevas altas · Créditos y precio por 4 semanas</p>
          <p className="mt-2 mb-5 text-sm text-white/70">Elige un plan para consultar plazas por WhatsApp.</p>
        </div>
        <div className="divide-y divide-white/10">
          {plans.map(plan => (
            <a key={plan.name} href="https://wa.me/34614694322" target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 py-3 hover:text-gold">
              <span className="flex flex-col lg:grid lg:grid-cols-[140px_1fr] lg:items-center">
                <strong>{plan.name}</strong>
                <span className="text-sm text-white/70">{plan.credits}</span>
              </span>
              <span className="whitespace-nowrap text-xl font-semibold tabular-nums">{plan.price} € <span className="text-gold" aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
