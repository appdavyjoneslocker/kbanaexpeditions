import { motion } from 'motion/react';

interface FeaturedExpeditionProps {
  onNavigateToForm: () => void;
}

const ITINERARY_STAGES = [
  {
    index: '01',
    location: 'RAS MOHAMMED · TIRAN',
    title: 'Arrecifes verticales y coral blando',
    description:
      'Paredes verticales cubiertas de coral blando, jardines someros y aguas cristalinas con más de 30 metros de visibilidad en los puntos más vivos del Mar Rojo.',
  },
  {
    index: '02',
    location: 'VIDA A BORDO · 7 DÍAS',
    title: 'Inmersiones desde el amanecer hasta la noche',
    description:
      'Dejamos tierra firme para vivir una semana de buceo intenso, vida a bordo y grupo reducido, exprimiendo cada inmersión desde las primeras luces hasta las nocturnas.',
  },
  {
    index: '03',
    location: 'SS THISTLEGORM · SATAYA',
    title: 'Delfines en libertad y pecios históricos',
    description:
      'Encuentros cercanos con delfines en libertad, tortugas, vida pelágica e inmersiones míticas en pecios cargados de historia submarina.',
  },
];

const EXPEDITION_SPECS = [
  { label: 'DESTINO', value: 'Mar Rojo, Egipto 🇪🇬' },
  { label: 'FORMATO', value: 'Expedición & Vida a bordo' },
  { label: 'NIVEL', value: 'Open Water / Advanced (mín. recomendado)' },
  { label: 'PLAZAS', value: 'Grupo reducido' },
];

export function FeaturedExpedition({ onNavigateToForm }: FeaturedExpeditionProps) {
  return (
    <section
      id="expediciones"
      className="relative bg-[#000000] border-t border-white/[0.12] px-6 py-24 sm:px-8 sm:py-32"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Nautical Logbook Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12 border-b border-white/[0.12]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono uppercase tracking-widest text-[11px] sm:text-xs text-[#A3A39E] mb-6">
            <span>BITÁCORA EX-01 · EN MARCHA — EDICIÓN INAUGURAL</span>
            <span>COORD: 27°43&apos;N 34°15&apos;E · MAR ROJO — EGIPTO</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 min-w-0 space-y-5">
              <h2 className="kbana-type tracking-[-0.01em] text-[#F4F4F0] text-[clamp(1.7rem,4vw,3.2rem)] leading-[1.08] [text-wrap:balance]">
                Ex-01: Mar Rojo — Arrecifes, Pecios y Azul Infinito
              </h2>
              <p className="text-base sm:text-xl text-[#F4F4F0]/85 leading-relaxed max-w-2xl">
                Nuestra primera gran aventura en el mar donde todo buceador quiere estar.
              </p>
            </div>

            <div className="lg:col-span-5 min-w-0">
              <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
                Dejamos tierra firme para sumergirnos en uno de los ecosistemas marinos más vivos del planeta. Paredes verticales cubiertas de coral blando, encuentros cercanos con delfines en libertad, pecios históricos y aguas cristalinas con más de 30 metros de visibilidad.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Minimalist 4-Column Spec Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.12] border-b border-white/[0.12]">
          {EXPEDITION_SPECS.map((spec) => (
            <div
              key={spec.label}
              className="bg-[#000000] py-5 sm:p-6 lg:first:pl-0 lg:last:pr-0 min-w-0"
            >
              <div className="font-mono uppercase tracking-widest text-[11px] sm:text-xs text-[#A3A39E] mb-2">
                {spec.label}
              </div>
              <div className="text-sm sm:text-base font-medium text-[#F4F4F0] tabular-nums">
                {spec.value}
              </div>
            </div>
          ))}
        </div>

        {/* Open Scannable Itinerary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pt-14 sm:pt-16"
        >
          <div className="font-mono uppercase tracking-widest text-xs text-[#A3A39E] pb-5 border-b border-white/[0.12]">
            ITINERARIO DE RUTA · EX-01
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.12] border-b border-white/[0.12]">
            {ITINERARY_STAGES.map((stage) => (
              <div
                key={stage.index}
                className="py-10 lg:py-12 lg:px-8 lg:first:pl-0 lg:last:pr-0 min-w-0 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono uppercase tracking-widest text-xs text-[#F4F4F0]/60 tabular-nums">
                      PUNTO {stage.index}
                    </span>
                    <span className="font-mono uppercase tracking-widest text-[11px] text-[#A3A39E]">
                      {stage.location}
                    </span>
                  </div>
                  <h3 className="kbana-type text-lg sm:text-xl tracking-[-0.005em] text-[#F4F4F0] leading-[1.14]">
                    {stage.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>

          {/* Single Clear Rectangular CTA */}
          <div className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-mono uppercase tracking-widest text-xs text-[#A3A39E] leading-relaxed">
              UNA SEMANA DE BUCEO INTENSO Y VIDA A BORDO EN GRUPO REDUCIDO
            </p>
            <button
              type="button"
              onClick={onNavigateToForm}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white hover:bg-[#F4F4F0] text-[#000000] font-mono uppercase tracking-widest text-xs sm:text-sm font-medium px-6 sm:px-8 py-4 transition-colors duration-150 cursor-pointer shrink-0"
            >
              <span>Apuntarme a la próxima</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-1"
              >
                →
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
