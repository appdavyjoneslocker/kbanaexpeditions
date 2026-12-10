import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BRAND_COPY } from '../config/brand';
import { MEDIA_ASSETS } from '../config/media';

interface HeroSectionProps {
  onNavigateToForm: () => void;
}

export function HeroSection({ onNavigateToForm }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.15]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.12]);

  const handleLoadedMetadata = () => {
    if (MEDIA_ASSETS.heroVideo.isTrimmedStream) return;
    const video = videoRef.current;
    if (video && video.currentTime < MEDIA_ASSETS.heroVideo.startTime) {
      video.currentTime = MEDIA_ASSETS.heroVideo.startTime;
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!MEDIA_ASSETS.heroVideo.isTrimmedStream) {
      if (
        video.currentTime >= MEDIA_ASSETS.heroVideo.endTime ||
        video.currentTime < MEDIA_ASSETS.heroVideo.startTime - 0.5
      ) {
        video.currentTime = MEDIA_ASSETS.heroVideo.startTime;
      }
      if (!isVideoReady && video.currentTime >= MEDIA_ASSETS.heroVideo.startTime) {
        setIsVideoReady(true);
      }
    } else if (!isVideoReady && video.currentTime > 0.05) {
      setIsVideoReady(true);
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex flex-col justify-between min-h-[100svh] w-full pt-24 pb-10 px-6 sm:pt-28 sm:pb-16 sm:px-8 overflow-hidden bg-[#000000]"
    >
      <motion.div
        aria-hidden="true"
        style={
          prefersReducedMotion
            ? { scale: 1.08 }
            : { y: mediaY, scale: mediaScale }
        }
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={MEDIA_ASSETS.heroVideo.poster}
          alt="Expedición KBANA bajo el mar"
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <video
          ref={videoRef}
          src={MEDIA_ASSETS.heroVideo.src}
          poster={MEDIA_ASSETS.heroVideo.poster}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onTimeUpdate={handleTimeUpdate}
          onPlaying={() => {
            if (
              MEDIA_ASSETS.heroVideo.isTrimmedStream ||
              (videoRef.current &&
                videoRef.current.currentTime >= MEDIA_ASSETS.heroVideo.startTime - 0.1)
            ) {
              setIsVideoReady(true);
            }
          }}
          aria-label="Vídeo submarino de la expedición Ex-01 en el Mar Rojo"
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            isVideoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#000000]/65 via-[#000000]/20 to-[#000000]/95"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#000000]/75 via-[#000000]/25 to-transparent"
      />

      {/* Top phonetic signature cue directly under navbar */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: copyOpacity }}
        className="relative z-10 w-full max-w-[1360px] mx-auto"
      >
        <p className="kbana-script text-xl sm:text-2xl text-[#F4F4F0]/95 -rotate-1 inline-block">
          Se escribe KBANA · se pronuncia Cabana
        </p>
      </motion.div>

      <motion.div
        style={prefersReducedMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative z-10 w-full max-w-[1360px] mx-auto mt-10 will-change-transform"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl min-w-0"
        >
          <h1 className="kbana-type text-[#F4F4F0] text-[clamp(1.9rem,7.2vw,2.6rem)] sm:text-[clamp(2.75rem,5.2vw,4.35rem)] leading-[1.06] [text-wrap:balance] mb-5">
            {BRAND_COPY.heroHeadline}
          </h1>

          <p className="text-base sm:text-xl text-[#F4F4F0]/85 max-w-[44ch] leading-relaxed mb-8">
            {BRAND_COPY.heroSubheadline}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <button
              type="button"
              onClick={onNavigateToForm}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#000000] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-6 sm:px-8 py-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              <span>¿Te vienes a la próxima?</span>
              <span
                aria-hidden="true"
                className="leading-none transition-transform duration-150 group-hover:translate-x-0.5"
              >
                →
              </span>
            </button>

            <a
              href="#expediciones"
              className="group inline-flex items-center gap-2 py-2 text-xs uppercase tracking-[0.16em] text-white/80 hover:text-white transition-colors duration-150"
            >
              <span>Ver Ex-01 y Manifiesto</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
