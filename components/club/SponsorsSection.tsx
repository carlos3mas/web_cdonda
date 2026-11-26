'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useI18n } from '@/lib/i18n/context'

// Otros patrocinadores (excluyendo principales, escudo y escola-futbol)
const otherSponsors = [
  '3d-creative.webp',
  'AITAPI.webp',
  'angeli.webp',
  'arnau-asesoria.webp',
  'azulfer.webp',
  'beltran-roig.webp',
  'collazos.webp',
  'crg.webp',
  'Curto.webp',
  'deli.webp',
  'disco-movil.webp',
  'elogo.webp',
  'entrepistes.webp',
  'ferris.webp',
  'foro-futbol-onda.webp',
  'GALAXY-TILES.webp',
  'Globeenergy.webp',
  'J.P.E.webp',
  'mapfre.webp',
  'molino.webp',
  'MOZ-TILES.webp',
  'personas-tecnologia.webp',
  'pladur.webp',
  'ramon-segura.webp',
  'rider-design.webp',
  'rotulos.webp',
  'sergio-ruiz.webp',
  'tiles-cut.webp',
  'vernis.webp',
  'vipecons.webp',
]

export function SponsorsSection() {
  const { t } = useI18n()
  const duplicatedSponsors = [...otherSponsors, ...otherSponsors]

  return (
    <section id="patrocinadores" className="py-12 sm:py-16 bg-white">
      <div className="container mx-auto px-3 sm:px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-12"
        >
          <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 px-2">
            <span className="text-blue-600">{t('sponsors.nuestrosPatrocinadoresTitle')}</span>{' '}
            <span className="text-red-600">{t('sponsors.nuestrosPatrocinadoresSubtitle')}</span>
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto px-3">
            {t('sponsors.descripcion')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h4 className="text-[10px] xs:text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] md:tracking-[0.35em] text-blue-600 mb-4 sm:mb-5 md:mb-6 px-2">
            {t('sponsors.patrocinadoresPrincipales')}
          </h4>
          
          {/* Ayuntamiento - Arriba */}
          <div className="flex justify-center mb-4 sm:mb-5 md:mb-6">
            <div className="rounded-xl sm:rounded-2xl border border-red-100 bg-white w-full max-w-md sm:max-w-lg md:max-w-xl h-[120px] sm:h-[150px] md:h-[180px] lg:h-[210px] aspect-[4/3] sm:aspect-[5/3] md:aspect-[6/3] flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-shadow p-4 sm:p-5 md:p-6">
              <div className="relative w-full h-full">
                <Image
                  src="/images/logos/ayuntamiento-onda.webp"
                  alt="Ayuntamiento de Onda"
                  fill
                  className="object-contain"
                  loading="lazy"
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 60vw, 500px"
                  quality={75}
                />
              </div>
            </div>
          </div>

          {/* Los otros 3 - Debajo en una sola card */}
          <div className="max-w-6xl mx-auto mb-8 sm:mb-10 md:mb-12">
            <div className="rounded-xl sm:rounded-2xl border border-red-100 bg-white shadow-sm hover:shadow-md transition-shadow p-4 sm:p-5 md:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 md:gap-6 items-center">
                {/* Caja Rural */}
                <div className="h-[110px] sm:h-[140px] md:h-[170px] lg:h-[200px] flex flex-col items-center justify-center">
                  <div className="relative w-full h-full">
                    <Image
                      src="/images/logos/caja-rural.webp"
                      alt="Caja Rural"
                      fill
                      className="object-contain"
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 300px"
                      quality={75}
                    />
                  </div>
                </div>
                {/* Diputación */}
                <div className="h-[110px] sm:h-[140px] md:h-[170px] lg:h-[200px] flex flex-col items-center justify-center">
                  <div className="relative w-full h-full">
                    <Image
                      src="/images/logos/Diputacion-Castellon.webp"
                      alt="Diputación de Castellón"
                      fill
                      className="object-contain"
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 300px"
                      quality={75}
                    />
                  </div>
                </div>
                {/* Esports Lizondo */}
                <div className="h-[110px] sm:h-[140px] md:h-[170px] lg:h-[200px] flex flex-col items-center justify-center">
                  <div className="relative w-full h-full">
                    <Image
                      src="/images/logos/ESPORTS-LIZONDO.webp"
                      alt="Esports Lizondo"
                      fill
                      className="object-contain"
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 300px"
                      quality={75}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="relative mt-8 sm:mt-10 md:mt-12 overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-r from-white via-white/70 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-24 md:w-32 bg-gradient-to-l from-white via-white/70 to-transparent z-10" />
          <motion.div
            className="flex gap-8 sm:gap-12 md:gap-16"
            animate={{ x: [0, -1920] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear'
              }
            }}
          >
            {duplicatedSponsors.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="flex-shrink-0 w-48 sm:w-56 md:w-64 lg:w-72 h-28 sm:h-32 md:h-36 lg:h-40 flex flex-col items-center justify-center rounded-xl sm:rounded-2xl border border-red-100 bg-white p-4 sm:p-5 shadow-sm"
              >
                <div className="relative w-full h-full">
                  <Image
                    src={`/images/logos/${logo}`}
                    alt={logo.replace(/\.(jpg|png|jpeg|tif|webp)$/i, '').replace(/-/g, ' ')}
                    fill
                    className="object-contain"
                    loading="lazy"
                    sizes="(max-width: 640px) 200px, (max-width: 1024px) 250px, 300px"
                    quality={75}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10 sm:mt-12 md:mt-16"
        >
          <div className="rounded-2xl sm:rounded-3xl border border-red-100 bg-white/90 px-4 py-4 sm:px-6 sm:py-5 text-center shadow-sm">
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed px-2">
              {t('sponsors.quieresColaborar')}
              <a href="#contacto" className="ml-1 font-semibold text-red-600 hover:text-red-500 transition-colors">
                {t('sponsors.escribenos')}
              </a>
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 sm:mt-12 md:mt-16"
        >
          <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#b10c0c] via-[#d02121] to-[#8f0909] px-5 py-6 sm:px-6 sm:py-8 md:px-10 text-white shadow-[0_18px_45px_rgba(139,0,0,0.35)]">
            <div className="flex flex-col items-center gap-3 sm:gap-4 text-center">
              <div className="relative h-16 w-24 sm:h-20 sm:w-32 md:h-24 md:w-40">
                <Image
                  src="/images/logos/ayuntamiento-onda.webp"
                  alt="Ayuntamiento de Onda"
                  fill
                  className="object-contain"
                  loading="lazy"
                  sizes="(max-width: 640px) 120px, 160px"
                />
              </div>
              <p className="text-[10px] xs:text-xs uppercase tracking-[0.3em] sm:tracking-[0.4em] text-white/70 px-2">{t('sponsors.agradecimientoEspecial')}</p>
              <p className="text-xs sm:text-sm text-white/85 max-w-2xl px-3 leading-relaxed">
                {t('sponsors.agradecimientoTexto')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


