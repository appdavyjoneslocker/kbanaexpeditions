import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const FAQ_ITEMS = [
  {
    index: '01',
    question: '¿Qué titulación de buceo necesito para venir a una expedición?',
    answer:
      'Para la mayoría de nuestras expediciones pedimos al menos certificación Open Water Diver (de cualquier certificadora reconocida: SSI, PADI, FEDAS, etc.) y seguro de buceo en vigor. En rutas con inmersiones más profundas o con corriente recomendamos tener el Advanced (o sacártelo con nosotros durante el viaje). Si tienes dudas sobre tu nivel o llevas tiempo sin bucear, escríbenos y lo vemos juntos.',
  },
  {
    index: '02',
    question: '¿Puedo apuntarme si viajo solo o sola?',
    answer:
      '¡Totalmente! De hecho, más de la mitad de la gente que se suma a KBANA viene por su cuenta. El espíritu de estas expediciones es justamente crear grupo desde el primer día, compartir barco, inmersiones y cenas, y volver con amigos nuevos para el siguiente viaje.',
  },
  {
    index: '03',
    question: '¿El viaje incluye el alquiler del equipo de buceo?',
    answer:
      'Cada expedición tiene su ficha detallada, pero por defecto el paquete base cubre el alojamiento/barco, traslados internos, botellas, plomos y todas las inmersiones guiadas. Si no tienes equipo propio o prefieres viajar ligero, puedes alquilar el equipo completo o piezas sueltas en destino a precio cerrado para el grupo.',
  },
  {
    index: '04',
    question: '¿Están incluidos los vuelos en el precio de la expedición?',
    answer:
      'Normalmente los vuelos internacionales no están incluidos para que cada viajero tenga libertad de salir desde su ciudad o alargar días por su cuenta. Eso sí, te pasamos los vuelos recomendados en los que viaja el grupo y coordinamos la llegada para que todos coincidamos en el traslado al barco o al alojamiento.',
  },
  {
    index: '05',
    question: '¿Cómo funciona la reserva a través del formulario?',
    answer:
      'Rellenar el formulario aquí mismo en la página («En la valija van las aletas») no te compromete a pagar nada en el momento. Sirve para reservar tu lugar en la lista de interesados, saber si apuntás a Mar Rojo o Raja Ampat en 2027 y escribirte por WhatsApp, Mail o Instagram con fechas, itinerario detallado y pasos para confirmar tu plaza.',
  },
  {
    index: '06',
    question: 'No soy buceador/a o mi pareja no bucea, ¿puede venir?',
    answer:
      'Dependiendo del destino y del barco, en varias expediciones tenemos plazas para acompañantes que quieran hacer snorkel, disfrutar de los fondeos, playas y la vida a bordo sin necesidad de bajar con botella. Indícalo en el formulario y te confirmamos disponibilidad para la ruta elegida.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative bg-[#000000] border-t border-white/[0.12] px-6 py-24 sm:px-8 sm:py-32"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 min-w-0 space-y-5"
          >
            <p className="font-mono uppercase tracking-widest text-xs text-[#A3A39E]">
              PREGUNTAS FRECUENTES
            </p>
            <h2 className="kbana-type tracking-[-0.01em] text-[#F4F4F0] text-[clamp(1.7rem,3.4vw,2.75rem)] leading-[1.08] [text-wrap:balance]">
              Antes de embarcar.
            </h2>
            <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
              Resolvemos las dudas habituales sobre titulaciones, vuelos, equipo y cómo funcionan nuestras plazas en grupo.
            </p>
          </motion.div>

          <div className="lg:col-span-8 min-w-0 divide-y divide-white/[0.12] border-t border-b border-white/[0.12]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.index}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-7 sm:py-8 flex items-start justify-between gap-5 sm:gap-6 text-left cursor-pointer group focus-visible:outline-none"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                      <span className="font-mono text-xs tracking-widest text-[#A3A39E] tabular-nums shrink-0">
                        {item.index}
                      </span>
                      <span className="font-display text-base sm:text-xl font-medium text-[#F4F4F0] group-hover:opacity-75 transition-opacity leading-snug">
                        {item.question}
                      </span>
                    </div>
                    <span className="w-8 h-8 border border-white/[0.18] flex items-center justify-center text-[#F4F4F0] group-hover:bg-[#F4F4F0] group-hover:text-[#000000] transition-colors shrink-0 mt-0.5">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pl-8 sm:pl-11 pr-2 sm:pr-6 text-sm sm:text-base text-[#A3A39E] leading-relaxed">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
