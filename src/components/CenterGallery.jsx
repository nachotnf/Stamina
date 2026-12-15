import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const images = import.meta.glob('../assets/centro/*.webp', { eager: true, import: 'default' })

const photos = [
  ['fuerza', 'Zona de fuerza', 'Banco y soporte de pesas bajo el logotipo naranja de STAMINA'],
  ['sala', 'Sala de entrenamiento', 'Vista general de la sala con bancos, pesas rusas y pista central'],
  ['funcional', 'Zona funcional', 'Bicicleta de aire, espejo iluminado y cintas de suspensión'],
].filter(([file]) => images[`../assets/centro/${file}.webp`])

export default function CenterGallery() {
  const [index, setIndex] = useState(0)
  if (!photos.length) return <img className="hidden md:block w-full invert" alt="STAMINA" src="/logo-principal.jpg" />
  const [file, title, alt] = photos[index]
  const move = step => setIndex(current => (current + step + photos.length) % photos.length)

  return (
    <figure aria-label="Instalaciones de STAMINA" className="relative overflow-hidden rounded-xl bg-dark-200">
      <img className="w-full aspect-[16/9] md:aspect-[4/3] object-cover" src={images[`../assets/centro/${file}.webp`]} alt={alt} />
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent px-3 pt-8 pb-2" style={{ color: '#fff' }}>
        <span aria-live="polite" className="text-xs sm:text-sm font-medium">
          <span className="mr-2 text-xs tabular-nums">0{index + 1} / 0{photos.length}</span>{title}
        </span>
        <span className="flex">
          <button type="button" className="p-2 hover:text-gold" aria-label="Foto anterior" onClick={() => move(-1)}><ChevronLeft /></button>
          <button type="button" className="p-2 hover:text-gold" aria-label="Foto siguiente" onClick={() => move(1)}><ChevronRight /></button>
        </span>
      </figcaption>
    </figure>
  )
}
