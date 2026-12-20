import { UPCOMING_EXPEDITIONS } from '../config/expeditions';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config/media';
import type { Destination2027 } from './RegistrationSection';
import { InstagramIcon } from './InstagramIcon';
import { MinimalArrow } from './MinimalArrow';
import { Reveal } from './Reveal';

interface UpcomingExpeditionsBlockProps {
  onSelectDestination: (destination: Destination2027) => void;
}

interface CommunityBandProps {
  onRegisterClick: () => void;
}

export function UpcomingExpeditionsBlock({
  onSelectDestination,
}: UpcomingExpeditionsBlockProps) {
  return (
    <section
      id="expediciones"
      className="relative scroll-mt-16 bg-[#000000] text-[#F4F4F0] border-t border-white/[0.12]"
    >
      <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-18 lg:py-22">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 sm:pb-12 border-b border-white/[0.12]">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#A3A39E]">
              Próximas salidas · Radar 2027
            </p>
            <h2 className="kbana-type text-[#FFFFFF] text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.06] [text-wrap:balance]">
              Próximas expediciones
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A3A39E] max-w-md leading-relaxed">
            Los cupos de cada expedición se abren primero para quienes están anotados en el formulario antes de publicarse en Instagram.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.12]">
          {UPCOMING_EXPEDITIONS.map((expedition, idx) => (
            <Reveal
              key={expedition.code}
              delayMs={idx * 80}
              className="py-8 sm:py-12 lg:px-10 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-7"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono uppercase tracking-[0.14em] text-[11px] text-[#A3A39E]">
                  <span>{expedition.code}</span>
                  <span>{expedition.status}</span>
                </div>

                <h3 className="kbana-type text-xl sm:text-2xl text-[#FFFFFF] leading-[1.12]">
                  {expedition.title}
                </h3>

                <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#A3A39E]">
                  {expedition.subtitle}
                </p>

                <p className="text-sm sm:text-base text-[#F4F4F0]/80 leading-relaxed">
                  {expedition.description}
                </p>
              </div>

              <div className="space-y-6">
                <div className="divide-y divide-white/[0.1] border-t border-b border-white/[0.1]">
                  {expedition.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3 flex items-center justify-between gap-4 text-xs sm:text-sm"
                    >
                      <span className="font-mono uppercase tracking-[0.12em] text-[#A3A39E]">
                        {spec.label}
                      </span>
                      <span className="text-[#F4F4F0] font-medium text-right">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDestination(expedition.targetDestination)}
                  aria-label={`${expedition.ctaLabel} sobre ${expedition.title}`}
                  className="group w-full min-h-[52px] flex items-center justify-between gap-4 bg-[#F4F4F0] hover:bg-[#FFFFFF] active:scale-[0.99] text-[#000000] border border-[#F4F4F0] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] px-5 sm:px-6 py-4 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#000000]"
                >
                  <span>{expedition.ctaLabel}</span>
                  <MinimalArrow className="text-[#000000]" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CommunityBand({ onRegisterClick }: CommunityBandProps) {
  return (
    <section
      id="comunidad"
      className="relative scroll-mt-16 border-t border-white/[0.12] bg-[#070707] text-[#F4F4F0]"
    >
      <div className="max-w-[1360px] mx-auto px-6 py-12 sm:px-8 sm:py-18">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#A3A39E]">
              Comunidad · {INSTAGRAM_HANDLE}
            </p>
            <h2 className="kbana-type text-[#FFFFFF] text-[clamp(1.6rem,3.4vw,2.65rem)] leading-[1.08] [text-wrap:balance]">
              Seguí el diario de a bordo en tiempo real.
            </h2>
            <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
              Crónicas de viaje, videos bajo el agua y adelantos de las próximas rutas antes de abrir la lista pública.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-white/30 hover:border-white hover:bg-white hover:text-[#000000] text-[#F4F4F0] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors whitespace-nowrap"
            >
              <span>Seguí a {INSTAGRAM_HANDLE}</span>
              <InstagramIcon className="w-4 h-4 shrink-0" />
            </a>

            <button
              type="button"
              onClick={onRegisterClick}
              className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#A3A39E] hover:text-[#F4F4F0] underline underline-offset-8 decoration-white/25 hover:decoration-white transition-colors py-2 cursor-pointer whitespace-nowrap"
            >
              <span>Preinscripción directa ↓</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
