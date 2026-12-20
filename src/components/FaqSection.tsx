import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../config/expeditions';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative scroll-mt-16 bg-[#000000] border-t border-white/[0.12] px-6 py-10 sm:px-8 sm:py-18 lg:py-22"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 min-w-0 space-y-3 sm:space-y-5"
          >
            <p className="font-mono uppercase tracking-widest text-xs text-[#A3A39E]">
              PREGUNTAS FRECUENTES
            </p>
            <h2 className="kbana-type tracking-[-0.01em] text-[#F4F4F0] text-[clamp(1.7rem,3.4vw,2.75rem)] leading-[1.08] [text-wrap:balance]">
              Antes de embarcar.
            </h2>
            <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
              Resolvemos las dudas habituales sobre certificaciones, vuelos, equipo y cómo funcionan nuestros cupos en grupo.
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
                      className="w-full py-4 sm:py-6 flex items-start justify-between gap-4 sm:gap-6 text-left cursor-pointer group focus-visible:outline-none"
                    >
                      <div className="flex items-baseline gap-3.5 sm:gap-6 min-w-0">
                        <span className="font-mono text-xs tracking-widest text-[#A3A39E] tabular-nums shrink-0">
                          {item.index}
                        </span>
                        <span className="font-body text-base sm:text-xl font-semibold text-[#F4F4F0] group-hover:opacity-75 transition-opacity leading-snug">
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
                          <div className="pb-5 sm:pb-7 pl-7 sm:pl-11 pr-2 sm:pr-6 text-sm sm:text-base text-[#A3A39E] leading-relaxed">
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
