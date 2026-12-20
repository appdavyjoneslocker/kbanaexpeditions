import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BRAND_COPY } from '../config/brand';
import { MEDIA_ASSETS } from '../config/media';
import { MinimalArrow } from './MinimalArrow';

interface HeroSectionProps {
  onRegisterClick: () => void;
  onExploreClick: () => void;
}

export function HeroSection({
  onRegisterClick,
  onExploreClick,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [videoReady, setVideoReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.15]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.72], [0, -28]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const { startTime, endTime, isTrimmedStream } = MEDIA_ASSETS.heroVideo;
    video.muted = true;

    const seekToStart = () => {
      if (!isTrimmedStream && video.currentTime < startTime) {
        try {
          video.currentTime = startTime;
        } catch {
          // Ignore seek errors before metadata is loaded
        }
      }
      video.play().catch(() => {});
    };

    const handleTimeUpdate = () => {
      if (!isTrimmedStream && video.currentTime >= endTime) {
        try {
          video.currentTime = startTime;
        } catch {
          // Ignore seek errors
        }
        video.play().catch(() => {});
      }
    };

    const handleEnded = () => {
      if (!isTrimmedStream) {
        try {
          video.currentTime = startTime;
        } catch {
          // Ignore seek errors
        }
      }
      video.play().catch(() => {});
    };

    video.addEventListener('loadedmetadata', seekToStart);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    if (video.readyState >= 1) {
      seekToStart();
    }

    return () => {
      video.removeEventListener('loadedmetadata', seekToStart);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#000000]"
    >
      {/* Background Poster + Video Loop */}
      <motion.div
        style={prefersReducedMotion ? undefined : { scale: mediaScale }}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <img
          src={MEDIA_ASSETS.heroVideo.poster}
          alt=""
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
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          aria-hidden="true"
          className={`relative z-[1] w-full h-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#000000]/70 via-[#000000]/30 to-[#000000]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#000000]/72 via-[#000000]/22 to-transparent"
        />
      </motion.div>

      {/* Top Tagline below Navbar */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-8 pt-24 sm:pt-28">
        <p className="kbana-script text-lg sm:text-xl text-[#F4F4F0]/80 tracking-wide">
          Se escribe KBANA · se pronuncia Cabana
        </p>
      </div>

      {/* Main Hero Copy */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { opacity: copyOpacity, y: copyY }
        }
        className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-8 pb-12 sm:pb-16 lg:pb-20 pt-16 sm:pt-24 will-change-transform"
      >
        <div className="max-w-3xl">
          <p className="font-mono uppercase tracking-[0.18em] text-[11px] sm:text-xs text-[#F4F4F0]/75 mb-4 sm:mb-5">
            EX-01 · MAR ROJO · COMUNIDAD DE BUCEO
          </p>

          <h1 className="kbana-type text-[#FFFFFF] text-[clamp(2.25rem,6.2vw,5rem)] leading-[0.98] [text-wrap:balance] mb-5 sm:mb-6">
            {BRAND_COPY.heroHeadline}
          </h1>

          <p className="font-body text-base sm:text-xl text-[#F4F4F0]/88 leading-relaxed max-w-xl mb-8 sm:mb-10">
            {BRAND_COPY.heroSubheadline}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <button
              type="button"
              onClick={onRegisterClick}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#000000] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 sm:px-8 py-4 transition-colors duration-150 cursor-pointer"
            >
              <span>¿Te sumás a la próxima?</span>
              <MinimalArrow />
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#F4F4F0]/85 hover:text-[#FFFFFF] underline underline-offset-8 decoration-white/35 hover:decoration-white transition-colors py-2 cursor-pointer"
            >
              <span>Ver Ex-01 y Manifiesto ↓</span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
