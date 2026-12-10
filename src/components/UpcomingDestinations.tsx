import { motion } from 'motion/react';
import { UPCOMING_EXPEDITIONS } from '../config/expeditions';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config/media';
import type { Destination2027 } from './RegistrationSection';

interface UpcomingDestinationsProps {
  onNavigateToForm: (destination: Destination2027) => void;
}

export function UpcomingDestinations({
  onNavigateToForm,
}: UpcomingDestinationsProps) {
  return (
    <section
      id="comunidad"
      className="relative scroll-mt-16 bg-[#000000] border-t border-white/[0.12] px-6 py-10 sm:px-8 sm:py-18"
    >
      <div className="max-w-[1360px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pb-6 sm:pb-8 border-b border-white/[0.12] flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8"
        >
          <div className="min-w-0 space-y-2.5 sm:space-y-4">
            <p className="font-mono uppercase tracking-[0.15em] text-xs text-[#A3A39E]">
              Próximos destinos · Lista prioritaria
            </p>
            <h2 className="kbana-type text-[#F4F4F0] text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.08] [text-wrap:balance] max-w-2xl">
              Lo siguiente que estamos trazando en el mapa.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#A3A39E] max-w-md leading-relaxed">
            Las plazas de cada expedición se abren primero para quienes están apuntados en el formulario antes de publicarse en Instagram.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-white/[0.12] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.12]">
          {UPCOMING_EXPEDITIONS.map((dest, idx) => (
            <motion.article
              key={dest.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="py-7 sm:py-10 lg:py-14 lg:first:pr-12 lg:last:pl-12 min-w-0 flex flex-col justify-between space-y-5 sm:space-y-8"
            >
              <div className="space-y-3.5 sm:space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-mono uppercase tracking-[0.14em] text-[11px] sm:text-xs text-[#A3A39E]">
                  <span className="text-[#F4F4F0]">{dest.code}</span>
                  <span>{dest.status}</span>
                </div>

                <h3 className="kbana-type text-lg sm:text-xl leading-[1.15] text-[#F4F4F0] [text-wrap:balance]">
                  {dest.title}
                </h3>

                <p className="text-base sm:text-lg text-[#F4F4F0]/85 leading-relaxed">
                  {dest.subtitle}
                </p>

                <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
                  {dest.description}
                </p>
              </div>

              <div className="space-y-8">
                <dl className="divide-y divide-white/[0.12] border-t border-b border-white/[0.12]">
                  {dest.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-4 flex items-center justify-between gap-4 text-xs sm:text-sm"
                    >
                      <dt className="font-mono uppercase tracking-[0.14em] text-[11px] sm:text-xs text-[#A3A39E] shrink-0">
                        {spec.label}
                      </dt>
                      <dd className="text-[#F4F4F0] font-medium text-right min-w-0">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div>
                  <button
                    type="button"
                    onClick={() => onNavigateToForm(dest.targetDestination)}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#F4F4F0]/50 hover:border-[#F4F4F0] hover:bg-[#F4F4F0] text-[#F4F4F0] hover:text-[#000000] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-5 sm:px-6 py-4 transition-colors duration-150 cursor-pointer"
                  >
                    <span>{dest.ctaLabel}</span>
                    <span
                      aria-hidden="true"
                      className="leading-none transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pt-8 sm:pt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8"
        >
          <div className="min-w-0 max-w-2xl space-y-4">
            <p className="font-mono uppercase tracking-[0.15em] text-xs text-[#A3A39E]">
              Comunidad · {INSTAGRAM_HANDLE}
            </p>
            <h3 className="kbana-type text-xl sm:text-2xl leading-[1.12] text-[#F4F4F0] [text-wrap:balance]">
              Sigue el diario de a bordo en tiempo real.
            </h3>
            <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
              En Instagram compartimos las inmersiones de cada jornada, los momentos en cubierta, las fechas exactas antes del lanzamiento y el día a día de cada grupo.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 shrink-0">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#000000] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-5 sm:px-6 py-4 transition-colors duration-150"
            >
              <span>Seguir a {INSTAGRAM_HANDLE}</span>
              <span
                aria-hidden="true"
                className="leading-none transition-transform duration-150 group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>

            <button
              type="button"
              onClick={() => onNavigateToForm('Puedo ir a los dos')}
              className="inline-flex items-center justify-center gap-2 border border-[#F4F4F0]/40 hover:border-[#F4F4F0] hover:bg-[#F4F4F0] text-[#F4F4F0] hover:text-[#000000] text-xs sm:text-sm font-medium uppercase tracking-[0.14em] px-5 sm:px-6 py-4 transition-colors duration-150 cursor-pointer"
            >
              <span>Preinscripción directa</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
