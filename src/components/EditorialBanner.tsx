import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface EditorialBannerProps {
  image: string;
  alt: string;
  headline?: string;
  handwrittenNote?: string;
  metaLeft?: string;
  accentColor?: string;
  objectPosition?: string;
}

/**
 * Compact panoramic full-width photo divider sourced from the KBANA brand manual.
 * Uses GPU-composited scroll parallax (translateY) and respects reduced-motion.
 */
export function EditorialBanner({
  image,
  alt,
  objectPosition = 'object-center',
}: EditorialBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-9%', '9%']);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[135px] sm:h-[190px] lg:h-[225px] overflow-hidden bg-[#0A0A0A] select-none"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0.78, scale: 1.05 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-full will-change-transform"
      >
        <motion.img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          style={prefersReducedMotion ? undefined : { y: parallaxY }}
          className={`w-full h-full object-cover scale-[1.22] will-change-transform ${objectPosition}`}
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/25"
      />
    </div>
  );
}
