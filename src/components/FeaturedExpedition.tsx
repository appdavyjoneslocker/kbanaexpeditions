import { motion } from 'motion/react';
import { BRAND_COPY, BRAND_IMAGES } from '../config/brand';
import { EXPEDITION_SPECS, ITINERARY_STAGES } from '../config/expeditions';
import { EditorialBanner } from './EditorialBanner';
import { MinimalArrow } from './MinimalArrow';

interface FeaturedExpeditionProps {
  onRegisterClick: () => void;
}

export function FeaturedExpedition({ onRegisterClick }: FeaturedExpeditionProps) {
  return (
    <section
      id="expediciones"
      className="relative scroll-mt-16 bg-[#000000] text-[#F4F4F0]"
    >
      {/* Part 1: Manifesto — ¿Qué es KBANA? */}
      <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-18 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 min-w-0 space-y-4 sm:space-y-5"
          >
            <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#A3A39E]">
              Manifiesto · Movimiento
            </p>
            <h2 className="kbana-type text-[#F4F4F0] text-[clamp(1.85rem,4vw,3.35rem)] leading-[1.04] [text-wrap:balance]">
              ¿Qué es KBANA?
            </h2>
            <p className="kbana-script text-xl sm:text-2xl text-[#A3A39E]">
              {BRAND_COPY.manifestoTagline}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#A3A39E]/80">
              {BRAND_COPY.vowelLessTokens.map((token, idx) => (
                <span key={token} className="inline-flex items-center gap-4">
                  <span>{token}</span>
                  {idx < BRAND_COPY.vowelLessTokens.length - 1 && (
                    <span aria-hidden="true" className="opacity-40">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6 text-base sm:text-lg leading-relaxed text-[#F4F4F0]/88"
          >
            <p>{BRAND_COPY.manifestoIntro}</p>
            <p className="text-[#A3A39E]">{BRAND_COPY.manifestoActions}</p>
            <p>{BRAND_COPY.manifestoMix}</p>
            <p className="pt-2 border-t border-white/[0.12] text-[#F4F4F0] font-medium">
              {BRAND_COPY.manifestoClosing}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Panoramic Alpine Clouds Photo Divider */}
      <EditorialBanner
        image={BRAND_IMAGES.alpineClouds}
        alt="Cumbre alpina entre nubes — KBANA Expeditions"
        objectPosition="object-center"
      />

      {/* Part 2: Featured Logbook — Ex-01 Mar Rojo */}
      <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-18 lg:py-22">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end pb-8 sm:pb-12"
        >
          <div className="lg:col-span-7 min-w-0 space-y-3 sm:space-y-4">
            <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#A3A39E]">
              Bitácora · Expedición Inaugural
            </p>
            <h2 className="kbana-type text-[#FFFFFF] text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.04] [text-wrap:balance]">
              Ex-01 · Mar Rojo
            </h2>
            <p className="kbana-script text-xl sm:text-2xl text-[#A3A39E]">
              Delfines, pecios históricos y azul infinito
            </p>
          </div>

          <div className="lg:col-span-5 min-w-0 space-y-5">
            <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
              Nuestra primera expedición dejó tierra firme para explorar paredes verticales, delfines en libertad y el mítico SS Thistlegorm en una semana intensa de vida a bordo.
            </p>
            <button
              type="button"
              onClick={onRegisterClick}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#000000] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-3.5 transition-colors cursor-pointer"
            >
              <span>Sumarme a la próxima</span>
              <MinimalArrow />
            </button>
          </div>
        </motion.div>

        {/* Animated Divider + Spec Strip */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="h-[1px] bg-white/[0.14] origin-left"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.12] border-b border-white/[0.12]">
          {EXPEDITION_SPECS.map((spec) => (
            <div key={spec.label} className="py-5 sm:py-6 px-0 lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <p className="font-mono uppercase tracking-[0.16em] text-[11px] text-[#A3A39E] mb-1.5">
                {spec.label}
              </p>
              <p className="font-body text-sm sm:text-base font-medium text-[#F4F4F0]">
                {spec.value}
              </p>
            </div>
          ))}
        </div>

        {/* Itinerary Stages */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.12] border-b border-white/[0.12]">
          {ITINERARY_STAGES.map((stage, idx) => (
            <motion.div
              key={stage.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="py-7 sm:py-10 md:px-7 first:md:pl-0 last:md:pr-0 space-y-3"
            >
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A39E]">
                <span className="tabular-nums">{stage.index}</span>
                <span>{stage.location}</span>
              </div>
              <h3 className="kbana-type text-base sm:text-lg text-[#F4F4F0] leading-snug">
                {stage.title}
              </h3>
              <p className="text-sm text-[#A3A39E] leading-relaxed">
                {stage.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
