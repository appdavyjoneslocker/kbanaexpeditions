import { BRAND_COPY, BRAND_IMAGES } from '../config/brand';
import { EditorialBanner } from './EditorialBanner';
import { MinimalArrow } from './MinimalArrow';
import { Reveal } from './Reveal';

interface FeaturedExpeditionProps {
  onRegisterClick: () => void;
}

export function AboutManifesto() {
  return (
    <section
      id="quienes-somos"
      className="relative scroll-mt-16 bg-[#000000] text-[#F4F4F0]"
    >
      <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-18 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5 min-w-0 space-y-4 sm:space-y-5">
            <h2 className="kbana-type text-[#F4F4F0] text-[clamp(1.85rem,4vw,3.35rem)] leading-[1.04] [text-wrap:balance]">
              ¿Quiénes somos?
            </h2>
            <p className="kbana-script text-xl sm:text-2xl text-[#A3A39E]">
              {BRAND_COPY.manifestoTagline}
            </p>
          </Reveal>

          <Reveal
            delayMs={80}
            className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6 text-base sm:text-lg leading-relaxed text-[#F4F4F0]/88"
          >
            <p className="text-lg sm:text-xl font-medium leading-snug text-[#F4F4F0]">
              {BRAND_COPY.manifestoIntro}
            </p>
            <p className="kbana-script text-2xl sm:text-[1.75rem] leading-snug text-[#F4F4F0]/80">
              {BRAND_COPY.manifestoScript}
            </p>
            <p className="text-[#A3A39E]">{BRAND_COPY.manifestoCommunity}</p>
            <p>{BRAND_COPY.manifestoExpeditions}</p>
            <p>{BRAND_COPY.manifestoMix}</p>
            <p className="pt-4 border-t border-white/[0.12] kbana-type text-base sm:text-xl leading-snug text-[#FFFFFF]">
              {BRAND_COPY.manifestoClosing}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function FeaturedExpedition({ onRegisterClick }: FeaturedExpeditionProps) {
  return (
    <section
      id="ex-01"
      className="relative scroll-mt-16 bg-[#000000] text-[#F4F4F0]"
    >
      {/* Panoramic Dolphin Photo Divider */}
      <EditorialBanner
        image={BRAND_IMAGES.dolphinBanner}
        alt="Delfín nadando bajo el agua en el Mar Rojo — KBANA Expeditions"
        objectPosition="object-[50%_42%]"
        heightClass="h-[240px] sm:h-[360px] lg:h-[440px]"
        gentleParallax
      />

      {/* Featured Logbook — Ex-01 Mar Rojo */}
      <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-18 lg:py-22">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <div className="lg:col-span-6 min-w-0 space-y-3 sm:space-y-4">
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

          <div className="lg:col-span-6 min-w-0 space-y-4">
            <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
              Nuestra primera expedición no podía haber empezado mejor. Dejamos tierra firme para adentrarnos en el corazón del Mar Rojo, entre paredes verticales cubiertas de coral, encuentros con delfines en libertad y pecios históricos que esconden décadas de historia bajo aguas con más de 30 metros de visibilidad.
            </p>
            <p className="text-sm sm:text-base text-[#F4F4F0]/88 leading-relaxed">
              Siete días explorando un auténtico paraíso submarino, compartiendo aventuras y creando recuerdos difíciles de superar.
            </p>
            <p className="kbana-script text-xl sm:text-2xl text-[#F4F4F0]/85 pt-1">
              La primera de muchas.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onRegisterClick}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#000000] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-3.5 transition-colors cursor-pointer"
              >
                <span>¡Me apunto a la próxima!</span>
                <MinimalArrow />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
