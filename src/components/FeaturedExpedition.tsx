import { motion, useReducedMotion } from 'motion/react';
import { BRAND_COPY, BRAND_IMAGES } from '../config/brand';
import { EXPEDITION_SPECS, ITINERARY_STAGES } from '../config/expeditions';
import { EditorialBanner } from './EditorialBanner';

interface FeaturedExpeditionProps {
  onNavigateToForm: () => void;
}

export function FeaturedExpedition({ onNavigateToForm }: FeaturedExpeditionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="expediciones"
      className="relative scroll-mt-16 bg-[#000000] border-t border-white/[0.12]"
    >
      {/* ¿Qué es KBANA? — Brand Manifesto (full-width editorial typography) */}
      <div className="max-w-[1360px] mx-auto px-6 py-8 sm:px-8 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-5 sm:space-y-8"
        >
          <div className="border-b border-white/[0.12] pb-3 space-y-1.5">
            <span className="block font-mono uppercase tracking-[0.16em] text-xs font-semibold text-[#F4F4F0]">
              ¿Qué es KBANA?
            </span>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[10px] sm:text-[11px] text-[#A3A39E]">
                Movimiento
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.2em] text-[#A3A39E] text-right">
                {BRAND_COPY.vowelLessTokens.join(' · ')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-start">
            <div className="lg:col-span-6 min-w-0 space-y-3 sm:space-y-5">
              <h2 className="kbana-type text-[#F4F4F0] text-[clamp(1.75rem,3.8vw,3rem)] leading-[1.06] [text-wrap:balance]">
                No seguimos rutas. Las creamos.
              </h2>
              <p className="kbana-script text-2xl sm:text-[28px] text-[#F4F4F0]/90 -rotate-1">
                {BRAND_COPY.manifestoTagline}
              </p>
            </div>

            <div className="lg:col-span-6 min-w-0 space-y-3 sm:space-y-4">
              <p className="text-base sm:text-lg text-[#F4F4F0]/90 leading-relaxed">
                {BRAND_COPY.manifestoIntro} {BRAND_COPY.manifestoActions}
              </p>
              <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
                {BRAND_COPY.manifestoMix}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.12] flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A3A39E]">
              {BRAND_COPY.actionWords.join(' ')}
            </span>
            <span className="kbana-script text-lg sm:text-xl text-[#F4F4F0]/75">
              Con el lugar. Con el cuerpo. Con otros.
            </span>
          </div>
        </motion.div>
      </div>

      {/* Horizontal Snowy Mountain Banner right between Manifesto & Ex-01 */}
      <EditorialBanner
        image={BRAND_IMAGES.alpineClouds}
        alt="Cumbre nevada emergiendo entre las nubes"
        metaLeft="MNTN · Movimiento sin fronteras"
        headline="Diseñado para perderse, no para encajar."
        handwrittenNote="Con el lugar. Con el cuerpo. Con otros."
        accentColor="#4A6B82"
        objectPosition="object-[center_62%]"
      />

      {/* Ex-01 Logbook */}
      <div className="max-w-[1360px] mx-auto px-6 py-8 sm:px-8 sm:py-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="pb-6 sm:pb-10 border-b border-white/[0.12]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono uppercase tracking-[0.15em] text-[11px] sm:text-xs text-[#A3A39E] mb-3 sm:mb-4">
              <span>Bitácora Ex-01 · Edición inaugural</span>
              <span>27°43&apos;N 34°15&apos;E · Mar Rojo, Egipto</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
              <div className="lg:col-span-7 min-w-0 space-y-4">
                <h2 className="kbana-type text-[#F4F4F0] text-[clamp(1.65rem,3.6vw,2.9rem)] leading-[1.08] [text-wrap:balance]">
                  Ex-01: Mar Rojo, pecios y azul infinito
                </h2>
                <p className="text-base sm:text-xl text-[#F4F4F0]/85 leading-relaxed max-w-2xl">
                  Nuestra primera gran aventura en el mar donde todo buceador quiere estar.
                </p>
              </div>

              <div className="lg:col-span-5 min-w-0">
                <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
                  Dejamos tierra firme para sumergirnos en uno de los ecosistemas marinos más vivos del planeta: paredes verticales cubiertas de coral blando, delfines en libertad y pecios históricos con más de 30 metros de visibilidad.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Animated hairline divider */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="h-px bg-white/[0.12] origin-left -mt-px"
          />

          {/* 4-Column Spec Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.12] border-b border-white/[0.12]">
            {EXPEDITION_SPECS.map((spec, idx) => (
              <motion.div
                key={spec.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-[#000000] py-4 sm:p-5 lg:first:pl-0 lg:last:pr-0 min-w-0"
              >
                <div className="font-mono uppercase tracking-[0.15em] text-[11px] sm:text-xs text-[#A3A39E] mb-1.5">
                  {spec.label}
                </div>
                <div className="text-sm sm:text-base font-medium text-[#F4F4F0] tabular-nums">
                  {spec.value}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Itinerary */}
          <div className="pt-7 sm:pt-10">
            <div className="font-mono uppercase tracking-[0.15em] text-xs text-[#A3A39E] pb-3.5">
              Itinerario de ruta · Ex-01
            </div>
            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="h-px bg-white/[0.12] origin-left"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.12] border-b border-white/[0.12]">
              {ITINERARY_STAGES.map((stage, idx) => (
                <motion.div
                  key={stage.index}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-5 sm:py-7 lg:py-9 lg:px-8 lg:first:pl-0 lg:last:pr-0 min-w-0 flex flex-col justify-between space-y-3 sm:space-y-4"
                >
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono uppercase tracking-[0.15em] text-xs text-[#F4F4F0]/60 tabular-nums">
                        Punto {stage.index}
                      </span>
                      <span className="font-mono uppercase tracking-[0.15em] text-[11px] text-[#A3A39E]">
                        {stage.location}
                      </span>
                    </div>
                    <h3 className="kbana-type text-base sm:text-lg text-[#F4F4F0] leading-[1.18]">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
                    {stage.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
              <p className="font-mono uppercase tracking-[0.14em] text-xs text-[#A3A39E] leading-relaxed">
                Una semana de buceo intenso y vida a bordo en grupo reducido
              </p>
              <button
                type="button"
                onClick={onNavigateToForm}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#000000] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-6 sm:px-8 py-4 transition-colors duration-150 cursor-pointer shrink-0"
              >
                <span>Apuntarme a la próxima</span>
                <span
                  aria-hidden="true"
                  className="leading-none transition-transform duration-150 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
