'use client'

import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import Image from 'next/image'

// Todos los patrocinadores (excluyendo escudo y escola-futbol)
const sponsors = [
  'caja-rural.webp',
  'ayuntamiento-onda.webp',
  'Diputacion-Castellon.webp',
  '3d-creative.webp',
  'AITAPI.webp',
  'angeli.webp',
  'Curto.webp',
  'entrepistes.webp',
  'ESPORTS-LIZONDO.webp',
  'GALAXY-TILES.webp',
  'Globeenergy.webp',
  'J.P.E.webp',
  'MOZ-TILES.webp',
  'tiles-cut.webp',
  'rotulos.webp',
  'vipecons.webp',
  'arnau-asesoria.webp',
  'azulfer.webp',
  'beltran-roig.webp',
  'collazos.webp',
  'crg.webp',
  'deli.webp',
  'disco-movil.webp',
  'elogo.webp',
  'ferris.webp',
  'foro-futbol-onda.webp',
  'mapfre.webp',
  'molino.webp',
  'personas-tecnologia.webp',
  'pladur.webp',
  'ramon-segura.webp',
  'rider-design.webp',
  'sergio-ruiz.webp',
  'vernis.webp',
]

export function SponsorsBanner() {
  const pathname = usePathname()
  
  // Mostrar solo en la landing page
  if (pathname !== '/') {
    return null
  }

  // Duplicar los sponsors para crear el efecto infinito
  const duplicatedSponsors = [...sponsors, ...sponsors, ...sponsors]

  return (
    <div className="fixed top-16 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200 overflow-hidden py-1.5 sm:py-2 shadow-sm">
      <div className="relative">
        {/* Gradientes de fade en los extremos */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-16 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-16 bg-gradient-to-l from-white to-transparent z-10" />

        {/* Carrusel infinito compacto */}
        <motion.div
          className="flex gap-6 sm:gap-8 items-center"
          animate={{
            x: [0, -1920],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {duplicatedSponsors.map((logo, index) => (
            <div
              key={`${logo}-${index}`}
              className="flex-shrink-0 flex items-center h-10 sm:h-12 md:h-14 w-28 sm:w-32 md:w-40 opacity-70 hover:opacity-100 transition-opacity px-1.5 sm:px-2"
            >
              <div className="relative w-full h-full">
                <Image
                  src={`/images/logos/${logo}`}
                  alt={logo.replace(/\.(jpg|png|jpeg|tif|webp)$/i, '').replace(/-/g, ' ')}
                  fill
                  className="h-full w-full object-contain"
                  loading="lazy"
                  sizes="128px"
                  quality={75}
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

