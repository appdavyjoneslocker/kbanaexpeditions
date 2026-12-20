import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Minus, Pause, Play, Plus, Volume2, VolumeX, X } from 'lucide-react';
import { BRAND_COPY, BRAND_IMAGES } from '../config/brand';
import {
  EXPEDITION_SPECS,
  EXPERIENCE_PILLARS,
  FAQ_ITEMS,
  ITINERARY_STAGES,
  UPCOMING_EXPEDITIONS,
} from '../config/expeditions';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, MEDIA_ASSETS } from '../config/media';
import { EditorialBanner } from '../components/EditorialBanner';
import { InstagramIcon } from '../components/InstagramIcon';
import { KbanaLogo } from '../components/KbanaLogo';
import { MinimalArrow } from '../components/MinimalArrow';
import {
  RegistrationSection,
  type Destination2027,
} from '../components/RegistrationSection';
import { ThemeToggle, type ThemeMode } from '../components/ThemeToggle';

interface ProposalEditorialBWProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Expediciones', href: '#expediciones' },
  { label: 'La Experiencia', href: '#experiencia' },
  { label: 'Comunidad', href: '#comunidad' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Inscripción', href: '#inscripcion' },
];

export function ProposalEditorialBW({
  theme,
  onToggleTheme,
}: ProposalEditorialBWProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [selectedDestination, setSelectedDestination] =
    useState<Destination2027>('Mar Rojo');
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Capsule reels state (single active reel on mobile to save bandwidth/battery)
  const [isReelsNearViewport, setIsReelsNearViewport] = useState(false);
  const [activeMobileReel, setActiveMobileReel] = useState(0);
  const [pausedReels, setPausedReels] = useState<Record<number, boolean>>({});
  const [mutedReels, setMutedReels] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
  });
  const [readyReels, setReadyReels] = useState<Record<number, boolean>>({});

  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const reelsSectionRef = useRef<HTMLElement>(null);
  const reelTrackRef = useRef<HTMLDivElement>(null);
  const reelVideoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    const { startTime, endTime, isTrimmedStream } = MEDIA_ASSETS.heroVideo;
    video.muted = true;

    const startPlayback = () => {
      if (!isTrimmedStream && video.currentTime < startTime) {
        try {
          video.currentTime = startTime;
        } catch {
          // Ignore seek errors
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

    video.addEventListener('loadedmetadata', startPlayback);
    video.addEventListener('timeupdate', handleTimeUpdate);
    if (video.readyState >= 1) startPlayback();

    return () => {
      video.removeEventListener('loadedmetadata', startPlayback);
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);

  useEffect(() => {
    const sectionEl = reelsSectionRef.current;
    if (!sectionEl) return;

    if (typeof IntersectionObserver === 'undefined') {
      setIsReelsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsReelsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isReelsNearViewport) return;

    const syncPlayback = () => {
      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
      reelVideoRefs.current.forEach((video, idx) => {
        if (!video) return;
        video.muted = mutedReels[idx] ?? true;
        const shouldPauseOnMobile = isMobile && idx !== activeMobileReel;
        const isUserPaused = Boolean(pausedReels[idx]);

        if (shouldPauseOnMobile || isUserPaused) {
          video.pause();
        } else {
          video.play().catch(() => {});
        }
      });
    };

    syncPlayback();
    window.addEventListener('resize', syncPlayback);
    return () => window.removeEventListener('resize', syncPlayback);
  }, [activeMobileReel, isReelsNearViewport, mutedReels, pausedReels]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToRegistration = (destination?: Destination2027) => {
    if (destination) setSelectedDestination(destination);
    scrollToSection('inscripcion');
    setFocusTrigger((prev) => prev + 1);
  };

  const handleReelTrackScroll = () => {
    const track = reelTrackRef.current;
    if (!track || track.clientWidth === 0) return;
    const nextIdx = Math.round(track.scrollLeft / track.clientWidth);
    if (
      nextIdx !== activeMobileReel &&
      nextIdx >= 0 &&
      nextIdx < MEDIA_ASSETS.reels.length
    ) {
      setActiveMobileReel(nextIdx);
    }
  };

  const scrollToReel = (index: number) => {
    const clamped = Math.max(0, Math.min(MEDIA_ASSETS.reels.length - 1, index));
    const track = reelTrackRef.current;
    if (track) {
      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: 'smooth',
      });
    }
    setActiveMobileReel(clamped);
  };

  const toggleReelPlay = (idx: number) => {
    const video = reelVideoRefs.current[idx];
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPausedReels((prev) => ({ ...prev, [idx]: false }));
    } else {
      video.pause();
      setPausedReels((prev) => ({ ...prev, [idx]: true }));
    }
  };

  const toggleReelMute = (idx: number) => {
    setMutedReels((prev) => ({ ...prev, [idx]: !(prev[idx] ?? true) }));
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] theme-light selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      {/* Header */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-black/10'
            : 'bg-gradient-to-b from-[#000000]/65 via-[#000000]/20 to-transparent'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-8 h-[68px] sm:h-[72px] flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }}
            aria-label="KBANA Expeditions — Inicio"
            className="inline-flex items-center shrink-0 focus-visible:outline-none"
          >
            <KbanaLogo
              size="sm"
              variant={scrolled || mobileMenuOpen ? 'outline-black' : 'outline-white'}
            />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollToSection(link.href.replace('#', ''))}
                className={`text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled
                    ? 'text-[#0A0A0A]/75 hover:text-[#0A0A0A]'
                    : 'text-[#FFFFFF]/85 hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="hidden lg:flex items-center">
              <ThemeToggle
                theme={scrolled ? theme : 'dark'}
                onToggle={onToggleTheme}
                variant="icon"
              />
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] px-4 py-2 border transition-colors whitespace-nowrap ${
                scrolled
                  ? 'border-black/25 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF] hover:border-[#0A0A0A]'
                  : 'border-white/35 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0A]'
              }`}
            >
              <span>Instagram</span>
              <InstagramIcon className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 border transition-colors cursor-pointer ${
                scrolled || mobileMenuOpen
                  ? 'border-black/25 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF]'
                  : 'border-white/35 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0A]'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden overflow-hidden bg-[#FFFFFF] border-b border-black/10"
            >
              <nav
                aria-label="Navegación móvil"
                className="px-6 py-4 flex flex-col divide-y divide-black/[0.08]"
              >
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => scrollToSection(link.href.replace('#', ''))}
                    className="py-3.5 text-left text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0A] hover:opacity-65 transition-opacity cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 inline-flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0A] hover:opacity-65 transition-opacity"
                >
                  <span>Instagram</span>
                  <InstagramIcon className="w-4 h-4" />
                </a>

                <ThemeToggle
                  theme={theme}
                  onToggle={() => {
                    onToggleTheme();
                    setMobileMenuOpen(false);
                  }}
                  variant="menu-row"
                />
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero */}
        <section
          id="inicio"
          className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0A0A0A]"
        >
          <div className="absolute inset-0 w-full h-full">
            <img
              src={MEDIA_ASSETS.heroVideo.poster}
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <video
              ref={heroVideoRef}
              src={MEDIA_ASSETS.heroVideo.src}
              poster={MEDIA_ASSETS.heroVideo.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              onLoadedData={() => setHeroReady(true)}
              onPlaying={() => setHeroReady(true)}
              aria-hidden="true"
              className={`relative z-[1] w-full h-full object-cover object-center transition-opacity duration-700 ${
                heroReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/60 via-black/25 to-black/85"
            />
          </div>

          <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-8 pt-24 sm:pt-28">
            <p className="kbana-script text-lg sm:text-xl text-white/85">
              Se escribe KBANA · se pronuncia Cabana
            </p>
          </div>

          <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-8 pb-12 sm:pb-16 lg:pb-20 pt-16 sm:pt-24">
            <div className="max-w-3xl">
              <p className="font-mono uppercase tracking-[0.18em] text-[11px] sm:text-xs text-white/75 mb-4 sm:mb-5">
                EX-01 · MAR ROJO · COMUNIDAD DE BUCEO
              </p>
              <h1 className="kbana-type text-white text-[clamp(2.25rem,6.2vw,5rem)] leading-[0.98] [text-wrap:balance] mb-5 sm:mb-6">
                {BRAND_COPY.heroHeadline}
              </h1>
              <p className="font-body text-base sm:text-xl text-white/90 leading-relaxed max-w-xl mb-8 sm:mb-10">
                {BRAND_COPY.heroSubheadline}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
                <button
                  type="button"
                  onClick={() => scrollToRegistration('Mar Rojo')}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#0A0A0A] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 sm:px-8 py-4 transition-colors cursor-pointer"
                >
                  <span>¿Te sumás a la próxima?</span>
                  <MinimalArrow />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('expediciones')}
                  className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-white/85 hover:text-white underline underline-offset-8 decoration-white/40 hover:decoration-white transition-colors py-2 cursor-pointer"
                >
                  <span>Ver Ex-01 y Manifiesto ↓</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Manifesto */}
        <section
          id="expediciones"
          className="scroll-mt-16 bg-[#FFFFFF] text-[#0A0A0A]"
        >
          <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-18 lg:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
              <div className="lg:col-span-5 min-w-0 space-y-4 sm:space-y-5">
                <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#636360]">
                  Manifiesto · Movimiento
                </p>
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.85rem,4vw,3.35rem)] leading-[1.04] [text-wrap:balance]">
                  ¿Qué es KBANA?
                </h2>
                <p className="kbana-script text-xl sm:text-2xl text-[#636360]">
                  {BRAND_COPY.manifestoTagline}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#636360]">
                  {BRAND_COPY.vowelLessTokens.map((token, idx) => (
                    <span key={token} className="inline-flex items-center gap-4">
                      <span>{token}</span>
                      {idx < BRAND_COPY.vowelLessTokens.length - 1 && (
                        <span aria-hidden="true" className="opacity-40">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6 text-base sm:text-lg leading-relaxed text-[#262626]">
                <p>{BRAND_COPY.manifestoIntro}</p>
                <p className="text-[#525252]">{BRAND_COPY.manifestoActions}</p>
                <p>{BRAND_COPY.manifestoMix}</p>
                <p className="pt-2 border-t border-black/10 text-[#0A0A0A] font-medium">
                  {BRAND_COPY.manifestoClosing}
                </p>
              </div>
            </div>
          </div>

          <EditorialBanner
            image={BRAND_IMAGES.alpineClouds}
            alt="Cumbre alpina entre nubes — KBANA Expeditions"
            objectPosition="object-center"
          />

          {/* Ex-01 Mar Rojo */}
          <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-18 lg:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end pb-8 sm:pb-12 border-b border-black/12">
              <div className="lg:col-span-7 min-w-0 space-y-3 sm:space-y-4">
                <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#636360]">
                  Bitácora · Expedición Inaugural
                </p>
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.04] [text-wrap:balance]">
                  Ex-01 · Mar Rojo
                </h2>
                <p className="kbana-script text-xl sm:text-2xl text-[#636360]">
                  Delfines, pecios históricos y azul infinito
                </p>
              </div>

              <div className="lg:col-span-5 min-w-0 space-y-5">
                <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                  Nuestra primera expedición dejó tierra firme para explorar paredes verticales, delfines en libertad y el mítico SS Thistlegorm en una semana intensa de vida a bordo.
                </p>
                <button
                  type="button"
                  onClick={() => scrollToRegistration('Mar Rojo')}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#0A0A0A] hover:bg-[#262626] text-[#FFFFFF] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-3.5 transition-colors cursor-pointer"
                >
                  <span>Sumarme a la próxima</span>
                  <MinimalArrow />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-black/10 border-b border-black/12">
              {EXPEDITION_SPECS.map((spec) => (
                <div key={spec.label} className="py-5 sm:py-6 px-0 lg:px-6 first:lg:pl-0 last:lg:pr-0">
                  <p className="font-mono uppercase tracking-[0.16em] text-[11px] text-[#636360] mb-1.5">
                    {spec.label}
                  </p>
                  <p className="font-body text-sm sm:text-base font-medium text-[#0A0A0A]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10 border-b border-black/12">
              {ITINERARY_STAGES.map((stage) => (
                <div key={stage.index} className="py-7 sm:py-10 md:px-7 first:md:pl-0 last:md:pr-0 space-y-3">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#636360]">
                    <span className="tabular-nums">{stage.index}</span>
                    <span>{stage.location}</span>
                  </div>
                  <h3 className="kbana-type text-base sm:text-lg text-[#0A0A0A] leading-snug">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#525252] leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <EditorialBanner
          image={BRAND_IMAGES.snowboardPeak}
          alt="Snowboarder en cumbre nevada — KBANA Expeditions"
          objectPosition="object-[50%_22%]"
        />

        {/* Experience Section + 9:16 Reels */}
        <section
          ref={reelsSectionRef}
          id="experiencia"
          className="scroll-mt-16 bg-[#F6F6F3] border-t border-black/10 px-6 py-10 sm:px-8 sm:py-18 lg:py-22"
        >
          <div className="max-w-[1360px] mx-auto space-y-10 sm:space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-end">
              <div className="lg:col-span-6 space-y-3">
                <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#636360]">
                  La experiencia KBANA · Cápsulas
                </p>
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.65rem,3.4vw,2.75rem)] leading-[1.08] [text-wrap:balance]">
                  Buceo real, ritmo de barco y cero fricción logística.
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="kbana-script text-xl sm:text-2xl text-[#636360]">
                  Salir · Explorar · Competir · Bailar · Conocer gente
                </p>
              </div>
            </div>

            {/* Reels Track: horizontal snap on mobile, 3-column grid on md+ */}
            <div>
              <div className="flex md:hidden items-center justify-between pb-2.5 font-mono uppercase tracking-widest text-[11px] text-[#636360]">
                <span>DESLIZÁ</span>
                <span className="tabular-nums">
                  0{activeMobileReel + 1} / 0{MEDIA_ASSETS.reels.length}
                </span>
              </div>

              <div
                ref={reelTrackRef}
                onScroll={handleReelTrackScroll}
                className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {MEDIA_ASSETS.reels.map((reel, idx) => {
                  const shouldAttachSrc =
                    isReelsNearViewport &&
                    (idx === activeMobileReel ||
                      typeof window === 'undefined' ||
                      window.innerWidth >= 768 ||
                      Boolean(readyReels[idx]));
                  const isPaused = Boolean(pausedReels[idx]);
                  const isMuted = mutedReels[idx] ?? true;

                  return (
                    <div
                      key={reel.id}
                      className="relative w-full shrink-0 snap-center aspect-[9/16] bg-[#0A0A0A] overflow-hidden"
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
                          reelVideoRefs.current[idx] = el;
                        }}
                        src={shouldAttachSrc ? reel.src : undefined}
                        poster={reel.poster}
                        autoPlay={isReelsNearViewport}
                        loop
                        muted={isMuted}
                        playsInline
                        preload={shouldAttachSrc ? 'metadata' : 'none'}
                        onLoadedData={() =>
                          setReadyReels((prev) =>
                            prev[idx] ? prev : { ...prev, [idx]: true }
                          )
                        }
                        onClick={() => toggleReelPlay(idx)}
                        aria-label={reel.title}
                        className={`relative z-[1] w-full h-full object-cover cursor-pointer transition-opacity duration-300 ${
                          readyReels[idx] ? 'opacity-100' : 'opacity-0'
                        }`}
                      />

                      <div className="absolute top-3.5 right-3.5 z-10 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleReelPlay(idx)}
                          aria-label={isPaused ? 'Reproducir video' : 'Pausar video'}
                          className="w-10 h-10 bg-black/65 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
                        >
                          {isPaused ? (
                            <Play className="w-4 h-4" />
                          ) : (
                            <Pause className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleReelMute(idx)}
                          aria-label={isMuted ? 'Activar sonido' : 'Silenciar video'}
                          className="w-10 h-10 bg-black/65 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
                        >
                          {isMuted ? (
                            <VolumeX className="w-4 h-4" />
                          ) : (
                            <Volume2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 z-[2] h-36 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none"
                      />
                      <div className="absolute bottom-0 inset-x-0 z-[3] p-5 pointer-events-none">
                        <p className="font-mono uppercase tracking-widest text-[11px] text-white/75 mb-1">
                          {reel.shortLabel}
                        </p>
                        <p className="text-sm text-white leading-snug">{reel.caption}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex md:hidden items-center justify-center gap-2 pt-3">
                {MEDIA_ASSETS.reels.map((reel, idx) => (
                  <button
                    key={reel.id}
                    type="button"
                    aria-label={`Ir a ${reel.title}`}
                    onClick={() => scrollToReel(idx)}
                    className="py-2 px-1 cursor-pointer"
                  >
                    <span
                      className={`block h-[2px] transition-all duration-200 ${
                        idx === activeMobileReel ? 'w-7 bg-[#0A0A0A]' : 'w-3.5 bg-black/25'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10 border-t border-b border-black/12">
              {EXPERIENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-6 sm:py-8 md:px-7 first:md:pl-0 last:md:pr-0 space-y-2.5"
                >
                  <p className="font-mono uppercase tracking-[0.15em] text-xs text-[#636360] tabular-nums">
                    Pilar {pillar.number}
                  </p>
                  <h3 className="kbana-type text-base sm:text-lg leading-[1.2] text-[#0A0A0A]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#525252] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <EditorialBanner
          image={BRAND_IMAGES.desertDunes}
          alt="Explorando dunas al atardecer — KBANA Expeditions"
          objectPosition="object-[50%_40%]"
        />

        {/* Upcoming Destinations + Community */}
        <section
          id="comunidad"
          className="scroll-mt-16 bg-[#FFFFFF] text-[#0A0A0A] border-t border-black/10"
        >
          <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-18 lg:py-22">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 sm:pb-12 border-b border-black/12">
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#636360]">
                  Próximas salidas · Radar 2027
                </p>
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.06] [text-wrap:balance]">
                  Próximas expediciones
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#525252] max-w-md leading-relaxed">
                Los cupos se abren primero para quienes están anotados en la lista prioritaria antes de publicarlos en Instagram.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-black/10 border-b border-black/12">
              {UPCOMING_EXPEDITIONS.map((expedition) => (
                <article
                  key={expedition.code}
                  className="py-8 sm:py-12 lg:px-10 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-7"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono uppercase tracking-[0.14em] text-[11px] text-[#636360]">
                      <span>{expedition.code}</span>
                      <span>{expedition.status}</span>
                    </div>
                    <h3 className="kbana-type text-xl sm:text-2xl text-[#0A0A0A] leading-[1.12]">
                      {expedition.title}
                    </h3>
                    <p className="kbana-script text-lg sm:text-xl text-[#636360]">
                      {expedition.subtitle}
                    </p>
                    <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                      {expedition.description}
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="divide-y divide-black/[0.08] border-t border-b border-black/10">
                      {expedition.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="py-3 flex items-center justify-between gap-4 text-xs sm:text-sm"
                        >
                          <span className="font-mono uppercase tracking-[0.12em] text-[#636360]">
                            {spec.label}
                          </span>
                          <span className="text-[#0A0A0A] font-medium text-right">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToRegistration(expedition.targetDestination)}
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#0A0A0A] hover:bg-[#262626] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors cursor-pointer"
                    >
                      <span>{expedition.ctaLabel}</span>
                      <MinimalArrow />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="border-t border-black/10 bg-[#F6F6F3]">
            <div className="max-w-[1360px] mx-auto px-6 py-12 sm:px-8 sm:py-18">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-2xl">
                  <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#636360]">
                    Comunidad · {INSTAGRAM_HANDLE}
                  </p>
                  <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.6rem,3.4vw,2.65rem)] leading-[1.08] [text-wrap:balance]">
                    Seguí el diario de a bordo en tiempo real.
                  </h2>
                  <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                    Crónicas de viaje, videos bajo el agua y adelantos de las próximas rutas antes de abrir la lista pública.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-black/25 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors whitespace-nowrap"
                  >
                    <span>Seguí a {INSTAGRAM_HANDLE}</span>
                    <InstagramIcon className="w-4 h-4 shrink-0" />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToRegistration()}
                    className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#525252] hover:text-[#0A0A0A] underline underline-offset-8 decoration-black/25 hover:decoration-black transition-colors py-2 cursor-pointer whitespace-nowrap"
                  >
                    <span>Preinscripción directa ↓</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="scroll-mt-16 bg-[#FFFFFF] border-t border-black/10 px-6 py-10 sm:px-8 sm:py-18 lg:py-22"
        >
          <div className="max-w-[1360px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16">
              <div className="lg:col-span-4 min-w-0 space-y-3 sm:space-y-5">
                <p className="font-mono uppercase tracking-widest text-xs text-[#636360]">
                  PREGUNTAS FRECUENTES
                </p>
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.7rem,3.4vw,2.75rem)] leading-[1.08] [text-wrap:balance]">
                  Antes de embarcar.
                </h2>
                <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                  Resolvemos las dudas habituales sobre certificaciones, vuelos, equipo y cómo funcionan nuestros cupos en grupo.
                </p>
              </div>

              <div className="lg:col-span-8 min-w-0 divide-y divide-black/10 border-t border-b border-black/12">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.index}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-4 sm:py-6 flex items-start justify-between gap-4 sm:gap-6 text-left cursor-pointer group focus-visible:outline-none"
                      >
                        <div className="flex items-baseline gap-3.5 sm:gap-6 min-w-0">
                          <span className="font-mono text-xs tracking-widest text-[#636360] tabular-nums shrink-0">
                            {item.index}
                          </span>
                          <span className="font-body text-base sm:text-xl font-semibold text-[#0A0A0A] group-hover:opacity-65 transition-opacity leading-snug">
                            {item.question}
                          </span>
                        </div>
                        <span className="w-8 h-8 border border-black/20 flex items-center justify-center text-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-[#FFFFFF] transition-colors shrink-0 mt-0.5">
                          {isOpen ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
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
                            <div className="pb-5 sm:pb-7 pl-7 sm:pl-11 pr-2 sm:pr-6 text-sm sm:text-base text-[#525252] leading-relaxed">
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

        <RegistrationSection
          selectedDestination={selectedDestination}
          focusTrigger={focusTrigger}
          theme="light"
        />
      </main>

      {/* High-contrast dark footer */}
      <footer className="bg-[#0A0A0A] text-[#F4F4F0] border-t border-black/15">
        <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/[0.12]">
            <div className="space-y-3">
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label="KBANA Expeditions — Volver arriba"
                className="inline-flex items-center"
              >
                <KbanaLogo size="sm" variant="outline-white" />
              </a>
              <p className="text-sm text-[#A3A39E] max-w-sm leading-relaxed">
                No seguimos rutas. Las creamos. Expediciones de buceo, deporte y comunidad.
              </p>
            </div>

            <nav
              aria-label="Navegación del pie de página"
              className="flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollToSection(link.href.replace('#', ''))}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-[#A3A39E] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F4F4F0] hover:opacity-75 transition-opacity whitespace-nowrap"
              >
                <span>{INSTAGRAM_HANDLE}</span>
                <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A39E]">
            <p>© {new Date().getFullYear()} KBANA Expeditions</p>
            <p>Se escribe KBANA · Se pronuncia Cabana</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
