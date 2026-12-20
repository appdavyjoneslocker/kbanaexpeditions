import { EXPERIENCE_PILLARS } from '../config/expeditions';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section
      id="experiencia"
      className="relative scroll-mt-16 bg-[#000000] border-t border-white/[0.12] px-6 py-10 sm:px-8 sm:py-18 lg:py-22"
    >
      <div className="max-w-[1360px] mx-auto space-y-10 sm:space-y-14">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-end">
          <div className="lg:col-span-7 min-w-0 space-y-3 sm:space-y-4">
            <p className="font-mono uppercase tracking-[0.15em] text-xs text-[#A3A39E]">
              La experiencia KBANA · Cómo viajamos
            </p>
            <h2 className="kbana-type text-[#F4F4F0] text-[clamp(1.65rem,3.4vw,2.75rem)] leading-[1.08] [text-wrap:balance]">
              Buceo real, ritmo de barco y cero fricción logística.
            </h2>
          </div>
          <div className="lg:col-span-5 min-w-0">
            <p className="kbana-script text-xl sm:text-2xl text-[#A3A39E]">
              Salir · Explorar · Competir · Bailar · Conocer gente
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.12] border-t border-b border-white/[0.12]">
          {EXPERIENCE_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.number}
              delayMs={idx * 80}
              className="py-6 sm:py-9 md:px-7 first:md:pl-0 last:md:pr-0 space-y-3"
            >
              <div className="font-mono uppercase tracking-[0.15em] text-xs text-[#A3A39E] tabular-nums">
                Pilar {pillar.number}
              </div>
              <h3 className="kbana-type text-base sm:text-xl leading-[1.18] text-[#F4F4F0]">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
                {pillar.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
