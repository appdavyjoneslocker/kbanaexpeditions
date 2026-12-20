import { useEffect, useRef, useState } from 'react';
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
  const mediaRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (!connection?.saveData) {
      let cancelled = false;
      let cleanupTimer = () => {};
      const rafId = window.requestAnimationFrame(() => {
        const timer = window.setTimeout(() => {
          if (!cancelled) setShouldLoadVideo(true);
        }, 120);
        cleanupTimer = () => window.clearTimeout(timer);
      });

      const onUnload = () => {
        cancelled = true;
        window.cancelAnimationFrame(rafId);
        cleanupTimer();
      };

      let scrollRaf = 0;
      const updateParallax = () => {
        scrollRaf = 0;
        const section = sectionRef.current;
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const height = Math.max(rect.height, 1);
        const progress = Math.max(0, Math.min(1, -rect.top / height));

        if (mediaRef.current) {
          const scale = 1.08 + progress * 0.07;
          mediaRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        }
        if (copyRef.current) {
          const fade = Math.max(0, 1 - progress / 0.72);
          const y = -(progress / 0.72) * 28;
          copyRef.current.style.opacity = fade.toFixed(3);
          copyRef.current.style.transform = `translate3d(0, ${Math.max(-28, y).toFixed(1)}px, 0)`;
        }
      };

      const onScroll = () => {
        if (!scrollRaf) scrollRaf = window.requestAnimationFrame(updateParallax);
      };

      updateParallax();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });

      return () => {
        onUnload();
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      };
    }

    let scrollRaf = 0;
    const updateParallax = () => {
      scrollRaf = 0;
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(rect.height, 1)));
      if (mediaRef.current) {
        mediaRef.current.style.transform = `scale(${(1.08 + progress * 0.07).toFixed(4)})`;
      }
      if (copyRef.current) {
        const fade = Math.max(0, 1 - progress / 0.72);
        const y = -(progress / 0.72) * 28;
        copyRef.current.style.opacity = fade.toFixed(3);
        copyRef.current.style.transform = `translate3d(0, ${Math.max(-28, y).toFixed(1)}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!scrollRaf) scrollRaf = window.requestAnimationFrame(updateParallax);
    };
    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
    };
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo) return;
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
  }, [shouldLoadVideo]);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#000000]"
    >
      {/* Background Poster + Video Loop */}
      <div
        ref={mediaRef}
        className="absolute inset-0 w-full h-full will-change-transform scale-[1.08]"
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
          src={shouldLoadVideo ? MEDIA_ASSETS.heroVideo.src : undefined}
          poster={MEDIA_ASSETS.heroVideo.poster}
          autoPlay={shouldLoadVideo}
          muted
          loop
          playsInline
          preload={shouldLoadVideo ? 'metadata' : 'none'}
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
      </div>

      {/* Top Tagline below Navbar */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-8 pt-24 sm:pt-28">
        <p className="kbana-script text-lg sm:text-xl text-[#F4F4F0]/80 tracking-wide">
          Se escribe KBANA · se pronuncia Cabana
        </p>
      </div>

      {/* Main Hero Copy */}
      <div
        ref={copyRef}
        className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-8 pb-12 sm:pb-16 lg:pb-20 pt-16 sm:pt-24 will-change-transform"
      >
        <div className="max-w-3xl">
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
              className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#F4F4F0]/85 hover:text-[#FFFFFF] underline underline-offset-8 decoration-white/35 hover:decoration-white transition-colors py-3 cursor-pointer"
            >
              <span>Ver próximas expediciones ↓</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
