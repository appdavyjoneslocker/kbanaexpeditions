import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { MEDIA_ASSETS } from '../config/media';

interface HeroSectionProps {
  onNavigateToForm: () => void;
}

export function HeroSection({ onNavigateToForm }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoReady, setIsVideoReady] = useState(false);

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
      id="hero"
      className="relative flex flex-col justify-end min-h-[100svh] w-full pb-12 px-6 sm:pb-16 sm:px-8 pt-28 overflow-hidden bg-[#000000]"
    >
      {/* Instant Hero poster frame (prevents black screen while video buffers/seeks) */}
      <img
        src={MEDIA_ASSETS.heroVideo.poster}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Full-bleed background video */}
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

      {/* Editorial contrast gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#000000]/35 via-[#000000]/25 to-[#000000]/95"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#000000]/70 via-[#000000]/20 to-transparent"
      />

      {/* Lower-third content block */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl min-w-0"
        >
          <p className="font-mono uppercase tracking-widest text-[11px] sm:text-xs text-[#F4F4F0]/80 mb-4">
            <span>EXPEDICIÓN · EX-01</span>
            <span aria-hidden="true" className="mx-2 sm:mx-3 text-white/30">|</span>
            <span>MAR ROJO — EGIPTO</span>
          </p>

          <h1 className="kbana-type tracking-[-0.01em] text-[#F4F4F0] text-[clamp(2rem,8.4vw,2.45rem)] sm:text-[clamp(2.85rem,5.8vw,4.75rem)] leading-[1.06] sm:leading-[1.02] [text-wrap:balance] mb-4">
            No sabemos quedarnos quietos.
          </h1>

          <p className="text-base sm:text-xl text-white/80 max-w-[32ch] sm:max-w-xl leading-relaxed mb-8">
            Expediciones de buceo diseñadas para explorar los mejores fondos marinos en grupo.
          </p>

          <div className="flex flex-col items-start">
            <button
              type="button"
              onClick={onNavigateToForm}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white hover:bg-[#F4F4F0] text-[#000000] font-mono uppercase tracking-widest text-xs sm:text-sm font-medium px-6 sm:px-8 py-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              <span>¿Te vienes a la próxima?</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-1"
              >
                →
              </span>
            </button>

            <a
              href="#expediciones"
              className="group inline-flex items-center gap-2 mt-4 py-1.5 font-mono uppercase tracking-widest text-xs text-white/75 hover:text-white transition-colors duration-150"
            >
              <span>Ver Ex-01</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
