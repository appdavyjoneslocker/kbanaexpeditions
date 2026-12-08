import { motion } from 'motion/react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from '../config/media';
import type { Destination2027 } from './RegistrationSection';

interface UpcomingDestinationsProps {
  onNavigateToForm: (destination: Destination2027) => void;
}

const UPCOMING: Array<{
  code: string;
  status: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  targetDestination: Destination2027;
  specs: Array<{ label: string; value: string }>;
}> = [
  {
    code: 'EXPEDICIÓN · EX-02 · PRÓXIMO DESTINO 🌍',
    status: 'PRÓXIMAMENTE · LISTA PRIORITARIA',
    title: 'Ex-02: Nuevo destino en preparación',
    subtitle: 'No sabemos quedarnos quietos y ya estamos trazando la siguiente ruta.',
    description:
      'Estamos cerrando fechas, barco y los mejores puntos de inmersión para la segunda expedición KBANA. Si quieres enterarte antes de que abramos plazas públicas en Instagram —y asegurar tu sitio antes de que vuelen—, déjanos tus datos en el formulario de preinscripción.',
    ctaLabel: 'Unirme a la lista prioritaria',
    targetDestination: 'Raja Ampat',
    specs: [
      { label: 'DESTINO', value: 'Raja Ampat / Por confirmar' },
      { label: 'FECHAS', value: 'Primera mitad 2027' },
      { label: 'ACCESO', value: 'Prioridad para inscritos en lista' },
    ],
  },
  {
    code: 'EXPEDICIÓN · EX-03 · EDICIÓN ESPECIAL 🦈',
    status: 'EN RADAR · EXPEDICIÓN AVANZADA',
    title: 'Ex-03: Ruta Pelágica & Corrientes',
    subtitle: 'Para los que buscan azul profundo, corrientes y encuentros inolvidables.',
    description:
      'Una expedición pensada para buceadores con ganas de dar un paso más: inmersiones a la deriva, bajadas en el azul y puntos remotos lejos de las rutas masificadas. Muy pronto compartiremos el itinerario completo con quienes formen parte de la comunidad.',
    ctaLabel: 'Quiero que me avisen',
    targetDestination: 'Puedo ir a los dos',
    specs: [
      { label: 'NIVEL', value: 'Advanced / Especialidad Profunda' },
      { label: 'ESTILO', value: 'Aventura & Vida pelágica' },
      { label: 'ESTADO', value: 'Abriendo interés' },
    ],
  },
];

export function UpcomingDestinations({
  onNavigateToForm,
}: UpcomingDestinationsProps) {
  return (
    <section
      id="comunidad"
      className="relative bg-[#000000] border-t border-white/[0.12] px-6 py-24 sm:px-8 sm:py-32"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12 border-b border-white/[0.12] flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="min-w-0 space-y-4">
            <p className="font-mono uppercase tracking-widest text-xs text-[#A3A39E]">
              PRÓXIMOS DESTINOS · LISTA PRIORITARIA
            </p>
            <h2 className="kbana-type tracking-[-0.01em] text-[#F4F4F0] text-[clamp(1.7rem,3.6vw,2.85rem)] leading-[1.08] [text-wrap:balance] max-w-2xl">
              Lo siguiente que estamos trazando en el mapa.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#A3A39E] max-w-md leading-relaxed">
            Las plazas de cada expedición se abren primero para quienes están apuntados en el formulario antes de publicarse en Instagram.
          </p>
        </motion.div>

        {/* Open 2-Column Editorial Grid Separated by 1px Hairlines */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-white/[0.12] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.12]">
          {UPCOMING.map((dest, idx) => (
            <motion.article
              key={dest.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="py-12 lg:py-16 lg:first:pr-12 lg:last:pl-12 min-w-0 flex flex-col justify-between space-y-8"
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-mono uppercase tracking-widest text-[11px] sm:text-xs text-[#A3A39E]">
                  <span className="text-[#F4F4F0]">{dest.code}</span>
                  <span>{dest.status}</span>
                </div>

                <h3 className="kbana-type text-xl sm:text-2xl tracking-[-0.005em] leading-[1.12] text-[#F4F4F0] [text-wrap:balance]">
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
                      <dt className="font-mono uppercase tracking-widest text-[11px] sm:text-xs text-[#A3A39E] shrink-0">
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
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-[#F4F4F0]/50 hover:border-[#F4F4F0] hover:bg-[#F4F4F0] text-[#F4F4F0] hover:text-[#000000] font-mono uppercase tracking-widest text-xs sm:text-sm font-medium px-5 sm:px-6 py-4 transition-colors duration-150 cursor-pointer"
                  >
                    <span>{dest.ctaLabel}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* @kbanaexpeditions Editorial Community Band */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pt-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="min-w-0 max-w-2xl space-y-4">
            <p className="font-mono uppercase tracking-widest text-xs text-[#A3A39E]">
              COMUNIDAD · {INSTAGRAM_HANDLE}
            </p>
            <h3 className="kbana-type text-2xl sm:text-3xl tracking-[-0.01em] leading-[1.1] text-[#F4F4F0] [text-wrap:balance]">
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
              className="group inline-flex items-center justify-center gap-3 bg-white hover:bg-[#F4F4F0] text-[#000000] font-mono uppercase tracking-widest text-xs sm:text-sm font-medium px-5 sm:px-6 py-4 transition-colors duration-150"
            >
              <span>Seguir a {INSTAGRAM_HANDLE}</span>
              <span aria-hidden="true">→</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigateToForm('Puedo ir a los dos')}
              className="inline-flex items-center justify-center gap-2 border border-[#F4F4F0]/40 hover:border-[#F4F4F0] hover:bg-[#F4F4F0] text-[#F4F4F0] hover:text-[#000000] font-mono uppercase tracking-widest text-xs sm:text-sm px-5 sm:px-6 py-4 transition-colors duration-150 cursor-pointer"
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
