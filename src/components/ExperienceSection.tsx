import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/media';

const PILLARS = [
  {
    number: '01',
    title: 'Grupos con buena vibra',
    description:
      'Viajamos en grupos reducidos de buceadores con ganas de compartir mar, charlas de cubierta y cero postureo. Tanto si vienes por tu cuenta como en pareja o con amigos, encajas desde el primer briefing.',
  },
  {
    number: '02',
    title: 'Inmersiones seleccionadas',
    description:
      'Diseñamos cada ruta buscando la mejor ventana del día en cada punto: paredes de coral vivo, pecios históricos, nocturnas y zonas de paso de delfines y pelágicos.',
  },
  {
    number: '03',
    title: 'Todo organizado para que solo te preocupes de bucear',
    description:
      'Barco vida a bordo, pensión completa, traslados locales, botellas, plomos y logística del grupo coordinados de principio a fin. Tú te encargas de ajustar el chaleco.',
  },
];

export function ExperienceSection() {
  const [selectedReelIndex, setSelectedReelIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [readyReels, setReadyReels] = useState<Record<number, boolean>>({});

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isNearViewport) return;

    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      video.muted = isMuted;
      if (idx === selectedReelIndex) {
        if (isPlaying) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      } else {
        video.pause();
      }
    });
  }, [selectedReelIndex, isMuted, isPlaying, isNearViewport]);

  const scrollToReel = (index: number) => {
    const clamped = Math.max(0, Math.min(MEDIA_ASSETS.reels.length - 1, index));
    const track = trackRef.current;
    if (track) {
      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: 'smooth',
      });
    }
    setSelectedReelIndex(clamped);
    setIsPlaying(true);
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const nextIndex = Math.round(track.scrollLeft / track.clientWidth);
    if (
      nextIndex !== selectedReelIndex &&
      nextIndex >= 0 &&
      nextIndex < MEDIA_ASSETS.reels.length
    ) {
      setSelectedReelIndex(nextIndex);
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    const activeVideo = videoRefs.current[selectedReelIndex];
    if (!activeVideo) return;
    if (activeVideo.paused) {
      activeVideo
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      activeVideo.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <section
      ref={sectionRef}
      id="experiencia"
      className="relative bg-[#000000] border-t border-white/[0.12] px-6 py-24 sm:px-8 sm:py-32"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Horizontal Touch-Swipeable 9:16 Vertical Cinema Carousel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 min-w-0 w-full max-w-[430px] mx-auto lg:mx-0"
          >
            {/* Minimalist Reel Selector Tabs */}
            <div className="flex items-center justify-between gap-2 border-b border-white/[0.12] pb-3">
              <span className="font-mono uppercase tracking-widest text-[10px] sm:text-xs text-[#A3A39E] shrink-0">
                CÁPSULAS
              </span>
              <div className="flex items-center gap-3 sm:gap-4">
                {MEDIA_ASSETS.reels.map((reel, idx) => (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => scrollToReel(idx)}
                    className={`font-mono text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-widest transition-colors cursor-pointer py-1 whitespace-nowrap ${
                      idx === selectedReelIndex
                        ? 'text-[#F4F4F0] border-b border-[#F4F4F0]'
                        : 'text-[#A3A39E] hover:text-[#F4F4F0]'
                    }`}
                  >
                    {reel.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Swipe Hint Row Right Below Selector Pills */}
            <div className="flex items-center justify-between py-2.5 mb-2 font-mono uppercase tracking-widest text-[11px] text-[#A3A39E]">
              <span>DESLIZA</span>
              <span className="tabular-nums">
                0{selectedReelIndex + 1} / 0{MEDIA_ASSETS.reels.length}
              </span>
            </div>

            {/* Clean Unobstructed Horizontal Swipe Track */}
            <div className="relative w-full overflow-hidden bg-[#080808]">
              <div
                ref={trackRef}
                onScroll={handleTrackScroll}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    scrollToReel(selectedReelIndex + 1);
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    scrollToReel(selectedReelIndex - 1);
                  }
                }}
                tabIndex={0}
                aria-roledescription="carousel"
                aria-label="Cápsulas de vídeo KBANA"
                className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x touch-pan-y focus:outline-none"
              >
                {MEDIA_ASSETS.reels.map((reel, idx) => {
                  const shouldAttachSrc =
                    isNearViewport &&
                    (idx === selectedReelIndex ||
                      Math.abs(idx - selectedReelIndex) <= 1 ||
                      Boolean(readyReels[idx]));
                  const isActiveReady = Boolean(readyReels[idx]);

                  return (
                    <div
                      key={reel.id}
                      className="relative w-full shrink-0 snap-center snap-always aspect-[9/16] bg-[#080808] overflow-hidden"
                    >
                      <img
                        src={reel.poster}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover"
                      />

                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        src={shouldAttachSrc ? reel.src : undefined}
                        poster={reel.poster}
                        autoPlay={isNearViewport && idx === selectedReelIndex}
                        loop
                        muted={isMuted}
                        playsInline
                        preload={
                          !shouldAttachSrc
                            ? 'none'
                            : idx === selectedReelIndex
                              ? 'auto'
                              : 'metadata'
                        }
                        onLoadedData={() => {
                          setReadyReels((prev) =>
                            prev[idx] ? prev : { ...prev, [idx]: true }
                          );
                        }}
                        onPlaying={() => {
                          setReadyReels((prev) =>
                            prev[idx] ? prev : { ...prev, [idx]: true }
                          );
                        }}
                        onClick={togglePlay}
                        aria-label={reel.title}
                        className={`relative z-[1] w-full h-full object-cover cursor-pointer transition-opacity duration-300 ${
                          isActiveReady ? 'opacity-100' : 'opacity-0'
                        }`}
                      />

                    {/* Subtle Centered Play Indicator Only When Paused */}
                    {idx === selectedReelIndex && !isPlaying && (
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label="Reanudar vídeo"
                        className="absolute inset-0 z-10 m-auto w-14 h-14 bg-[#000000]/70 backdrop-blur-sm border border-white/30 flex items-center justify-center text-[#F4F4F0] cursor-pointer transition-transform duration-150 hover:scale-105"
                      >
                        <Play className="w-5 h-5 fill-current" />
                      </button>
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 z-[2] h-44 bg-gradient-to-t from-[#000000]/90 via-[#000000]/35 to-transparent pointer-events-none"
                    />

                    <div className="absolute bottom-0 inset-x-0 z-[3] p-5 sm:p-6 pointer-events-none">
                      <p className="font-mono uppercase tracking-widest text-[11px] text-[#F4F4F0]/75 mb-1.5">
                        REEL 0{idx + 1} · {reel.title}
                      </p>
                      <p className="text-sm sm:text-base text-[#F4F4F0] leading-snug">
                        {reel.caption}
                      </p>
                    </div>
                  </div>
                  );
                })}
              </div>

              {/* Clean Top-Right Play & Sound Controls */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pausar vídeo' : 'Reproducir vídeo'}
                  className="w-11 h-11 bg-[#000000]/70 backdrop-blur-sm border border-white/[0.2] flex items-center justify-center text-[#F4F4F0] hover:bg-[#F4F4F0] hover:text-[#000000] transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Activar sonido' : 'Silenciar vídeo'}
                  className="w-11 h-11 bg-[#000000]/70 backdrop-blur-sm border border-white/[0.2] flex items-center justify-center text-[#F4F4F0] hover:bg-[#F4F4F0] hover:text-[#000000] transition-colors cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Bottom Interactive Indicators Strip */}
            <div className="flex items-center justify-center border-t border-b border-white/[0.12] mt-3 py-2">
              <div className="flex items-center gap-2">
                {MEDIA_ASSETS.reels.map((reel, idx) => (
                  <button
                    key={reel.id}
                    type="button"
                    aria-label={`Ir a ${reel.title}`}
                    onClick={() => scrollToReel(idx)}
                    className="py-3 px-1 cursor-pointer"
                  >
                    <span
                      className={`block h-[2px] transition-all duration-200 ${
                        idx === selectedReelIndex ? 'w-7 bg-[#F4F4F0]' : 'w-3.5 bg-white/25'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Open Editorial Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-w-0 lg:pt-2"
          >
            <p className="font-mono uppercase tracking-widest text-xs text-[#A3A39E] mb-4">
              LA EXPERIENCIA KBANA · CÓMO VIAJAMOS
            </p>
            <h2 className="kbana-type tracking-[-0.01em] text-[#F4F4F0] text-[clamp(1.7rem,3.6vw,2.85rem)] leading-[1.08] [text-wrap:balance] mb-10 sm:mb-12">
              Buceo real, ritmo de barco y cero fricción logística.
            </h2>

            <div className="divide-y divide-white/[0.12] border-t border-b border-white/[0.12]">
              {PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-8 sm:py-10 space-y-4">
                  <div className="font-mono uppercase tracking-widest text-xs text-[#A3A39E] tabular-nums">
                    PILAR {pillar.number}
                  </div>
                  <h3 className="kbana-type text-lg sm:text-2xl tracking-[-0.005em] leading-[1.14] text-[#F4F4F0]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed max-w-2xl">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
